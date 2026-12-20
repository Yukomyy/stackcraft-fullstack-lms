import { NextResponse } from "next/server";
import { authenticateUser, createSessionForUser, setSessionCookie } from "@/lib/auth";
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
  const rl = checkRateLimit(`login:${getClientIp(request)}`, 20, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak percobaan masuk. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Format JSON tidak valid." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim();
  const password = String(body.password ?? "");

  if (!isValidEmail(email) || !password) {
    return NextResponse.json({ error: "Email dan password wajib diisi." }, { status: 400 });
  }

  const { user, error } = authenticateUser(email, password);
  if (error || !user) {
    return NextResponse.json({ error: error ?? "Autentikasi gagal." }, { status: 401 });
  }

  const { rawToken, expiresAt } = createSessionForUser(user.id);
  await setSessionCookie(rawToken, expiresAt);

  return NextResponse.json({ user }, { status: 200 });
}
