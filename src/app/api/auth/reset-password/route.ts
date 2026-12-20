import { NextResponse } from "next/server";
import { completePasswordReset, requestPasswordReset } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  isValidEmail,
  verifySameOrigin,
} from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const rl = checkRateLimit(`reset:${getClientIp(request)}`, 10, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak permintaan reset. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const action = String(body.action ?? "request");

  if (action === "request") {
    const email = String(body.email ?? "").trim();
    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400 });
    }
    const result = requestPasswordReset(email);
    // In local development without external SMTP, expose token only in non-production for self-hosted testing
    return NextResponse.json({
      ok: true,
      message:
        "Jika email terdaftar, token reset password berlaku 30 menit telah dibuat.",
      devResetToken:
        process.env.NODE_ENV !== "production" && result.found ? result.token : undefined,
    });
  }

  if (action === "confirm") {
    const token = String(body.token ?? "").trim();
    const newPassword = String(body.newPassword ?? "");
    if (!token || newPassword.length < 8) {
      return NextResponse.json(
        { error: "Token wajib diisi dan password baru minimal 8 karakter." },
        { status: 400 }
      );
    }
    const res = completePasswordReset(token, newPassword);
    if (!res.ok) {
      return NextResponse.json({ error: res.error }, { status: 400 });
    }
    return NextResponse.json({
      ok: true,
      message: "Password berhasil diperbarui. Silakan masuk dengan password baru.",
    });
  }

  return NextResponse.json({ error: "Aksi tidak dikenali." }, { status: 400 });
}
