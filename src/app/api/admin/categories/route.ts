import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import { createCategoryAdmin } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const res = createCategoryAdmin({
    trackNumber: Number(body.trackNumber ?? 14),
    name: String(body.name ?? ""),
    description: String(body.description ?? ""),
    icon: String(body.icon ?? "layers"),
  });
  if (res.error) return NextResponse.json({ error: res.error }, { status: 400 });
  return NextResponse.json(res, { status: 201 });
}
