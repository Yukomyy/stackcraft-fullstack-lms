import { NextResponse } from "next/server";
import { createSessionForUser, registerStudent, setSessionCookie } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  isValidEmail,
  verifySameOrigin,
} from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }
  const rl = checkRateLimit(`register:${getClientIp(request)}`, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak percobaan. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Format payload JSON tidak valid." }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const password = String(body.password ?? "");
  const dailyGoalMinutes = Number(body.dailyGoalMinutes ?? 90);

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json({ error: "Nama lengkap harus 2–80 karakter." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Format email tidak valid." }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password minimal 8 karakter." }, { status: 400 });
  }

  const { user, error } = registerStudent({ name, email, password, dailyGoalMinutes });
  if (error || !user) {
    return NextResponse.json({ error: error ?? "Registrasi gagal." }, { status: 409 });
  }

  const { rawToken, expiresAt } = createSessionForUser(user.id);
  await setSessionCookie(rawToken, expiresAt);

  return NextResponse.json({ user }, { status: 201 });
}
