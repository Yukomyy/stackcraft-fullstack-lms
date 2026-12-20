import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { listUsersAdmin, updateUserRoleAdmin } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";
import type { RoleName } from "@/types/lms";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (user.role !== "admin") {
    return NextResponse.json({ error: "Hanya admin yang dapat mengelola pengguna." }, { status: 403 });
  }

  return NextResponse.json({ items: listUsersAdmin() });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (user.role !== "admin") {
    return NextResponse.json({ error: "Hanya admin yang dapat mengubah role pengguna." }, { status: 403 });
  }

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const targetUserId = Number(body.userId);
  const role = String(body.role ?? "") as RoleName;
  if (targetUserId === user.id && role !== "admin") {
    return NextResponse.json(
      { error: "Tidak dapat menurunkan role akun admin Anda sendiri." },
      { status: 400 }
    );
  }

  const res = updateUserRoleAdmin(targetUserId, role);
  if (!res.ok) return NextResponse.json({ error: res.error ?? "Gagal mengubah role." }, { status: 400 });
  return NextResponse.json({ ok: true });
}
