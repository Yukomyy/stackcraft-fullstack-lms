import { cookies } from "next/headers";
import { ensureSeeded, getDb } from "@/db/client";
import {
  generateSecureToken,
  hashPassword,
  sha256Hex,
  verifyPassword,
} from "@/lib/security";
import type { AuthUser, RoleName } from "@/types/lms";

export const SESSION_COOKIE_NAME = "stackcraft_session";
const SESSION_TTL_DAYS = Number(process.env.SESSION_TTL_DAYS ?? 14);

interface UserRow {
  id: number;
  name: string;
  email: string;
  role: RoleName;
  bio: string;
  daily_goal_minutes: number;
  active_path_id: number | null;
  created_at: string;
}

function mapUserRow(row: UserRow): AuthUser {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    bio: row.bio,
    dailyGoalMinutes: row.daily_goal_minutes,
    activePathId: row.active_path_id,
    createdAt: row.created_at,
  };
}

export function createSessionForUser(userId: number): {
  rawToken: string;
  expiresAt: Date;
} {
  ensureSeeded();
  const db = getDb();
  const rawToken = generateSecureToken(32);
  const tokenHash = sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);

  db.prepare(
    `INSERT INTO sessions (user_id, token_hash, expires_at) VALUES (?, ?, ?)`
  ).run(userId, tokenHash, expiresAt.toISOString());

  return { rawToken, expiresAt };
}

export async function setSessionCookie(rawToken: string, expiresAt: Date): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    ensureSeeded();
    const db = getDb();
    db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256Hex(rawToken));
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export function getUserBySessionToken(rawToken: string | undefined): AuthUser | null {
  if (!rawToken) return null;
  ensureSeeded();
  const db = getDb();
  const tokenHash = sha256Hex(rawToken);

  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, r.name AS role, u.bio, u.daily_goal_minutes, u.active_path_id, u.created_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       JOIN roles r ON r.id = u.role_id
       WHERE s.token_hash = ? AND s.expires_at > ?`
    )
    .get(tokenHash, new Date().toISOString()) as UserRow | undefined;

  return row ? mapUserRow(row) : null;
}

export function getPersonalOwnerUser(): AuthUser {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, r.name AS role, u.bio, u.daily_goal_minutes, u.active_path_id, u.created_at
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.email = 'admin@stackcraft.local'
       LIMIT 1`
    )
    .get() as UserRow | undefined;

  if (row) return mapUserRow(row);

  const fallback = db
    .prepare(
      `SELECT u.id, u.name, u.email, r.name AS role, u.bio, u.daily_goal_minutes, u.active_path_id, u.created_at
       FROM users u
       JOIN roles r ON r.id = u.role_id
       ORDER BY u.id ASC LIMIT 1`
    )
    .get() as unknown as UserRow;
  return mapUserRow(fallback);
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  const fromSession = getUserBySessionToken(rawToken);
  if (fromSession) return fromSession;

  // Personal Local Studio Mode (default): zero login friction for solo self-study
  if (process.env.REQUIRE_LOGIN !== "true") {
    return getPersonalOwnerUser();
  }
  return null;
}

export function registerStudent(input: {
  name: string;
  email: string;
  password: string;
  dailyGoalMinutes?: number;
}): { user?: AuthUser; error?: string } {
  ensureSeeded();
  const db = getDb();
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(normalizedEmail) as { id: number } | undefined;
  if (existing) {
    return { error: "Email sudah terdaftar. Silakan masuk atau reset password." };
  }

  const studentRole = db
    .prepare("SELECT id FROM roles WHERE name = 'student'")
    .get() as { id: number } | undefined;
  if (!studentRole) {
    return { error: "Konfigurasi role belum tersedia." };
  }

  const defaultPath = db
    .prepare("SELECT id FROM learning_paths ORDER BY sort_order ASC LIMIT 1")
    .get() as { id: number } | undefined;

  const passwordHash = hashPassword(input.password);
  const goalMinutes = Math.min(480, Math.max(15, Number(input.dailyGoalMinutes ?? 90)));

  const result = db
    .prepare(
      `INSERT INTO users (role_id, name, email, password_hash, daily_goal_minutes, active_path_id)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      studentRole.id,
      input.name.trim(),
      normalizedEmail,
      passwordHash,
      goalMinutes,
      defaultPath?.id ?? null
    );

  const created = db
    .prepare(
      `SELECT u.id, u.name, u.email, r.name AS role, u.bio, u.daily_goal_minutes, u.active_path_id, u.created_at
       FROM users u JOIN roles r ON r.id = u.role_id WHERE u.id = ?`
    )
    .get(Number(result.lastInsertRowid)) as unknown as UserRow;

  return { user: mapUserRow(created) };
}

export function authenticateUser(
  email: string,
  password: string
): { user?: AuthUser; error?: string } {
  ensureSeeded();
  const db = getDb();
  const normalizedEmail = email.trim().toLowerCase();

  const row = db
    .prepare(
      `SELECT u.id, u.name, u.email, u.password_hash, r.name AS role, u.bio, u.daily_goal_minutes, u.active_path_id, u.created_at
       FROM users u
       JOIN roles r ON r.id = u.role_id
       WHERE u.email = ?`
    )
    .get(normalizedEmail) as (UserRow & { password_hash: string }) | undefined;

  if (!row || !verifyPassword(password, row.password_hash)) {
    return { error: "Email atau password tidak sesuai." };
  }

  return { user: mapUserRow(row) };
}

export function requestPasswordReset(email: string): {
  token?: string;
  found: boolean;
} {
  ensureSeeded();
  const db = getDb();
  const normalizedEmail = email.trim().toLowerCase();
  const user = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(normalizedEmail) as { id: number } | undefined;

  if (!user) {
    return { found: false };
  }

  const rawToken = generateSecureToken(24);
  const tokenHash = sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();

  db.prepare(
    `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at) VALUES (?, ?, ?)`
  ).run(user.id, tokenHash, expiresAt);

  return { token: rawToken, found: true };
}

export function completePasswordReset(
  rawToken: string,
  newPassword: string
): { ok: boolean; error?: string } {
  ensureSeeded();
  const db = getDb();
  const tokenHash = sha256Hex(rawToken.trim());

  const tokenRow = db
    .prepare(
      `SELECT id, user_id, expires_at, used_at
       FROM password_reset_tokens
       WHERE token_hash = ?`
    )
    .get(tokenHash) as
    | { id: number; user_id: number; expires_at: string; used_at: string | null }
    | undefined;

  if (!tokenRow || tokenRow.used_at || tokenRow.expires_at <= new Date().toISOString()) {
    return { ok: false, error: "Token reset tidak valid atau sudah kedaluwarsa." };
  }

  const newHash = hashPassword(newPassword);
  db.exec("BEGIN");
  try {
    db.prepare(
      "UPDATE users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(newHash, tokenRow.user_id);
    db.prepare(
      "UPDATE password_reset_tokens SET used_at = datetime('now') WHERE id = ?"
    ).run(tokenRow.id);
    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(tokenRow.user_id);
    db.exec("COMMIT");
    return { ok: true };
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}

export function canManageContent(user: AuthUser | null): boolean {
  return !!user && (user.role === "admin" || user.role === "instructor");
}
