import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import { importCoursesCsv, importStructuredJson } from "@/lib/content-importer";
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
  const format = String(body.format ?? "json").toLowerCase();
  const payload = String(body.payload ?? "");

  if (!payload.trim()) {
    return NextResponse.json({ error: "Payload impor tidak boleh kosong." }, { status: 400 });
  }

  const report =
    format === "csv"
      ? importCoursesCsv(user.id, payload)
      : importStructuredJson(user.id, payload);

  return NextResponse.json({ report }, { status: 200 });
}
