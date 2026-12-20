import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import { createSourceReferenceAdmin, listSourceReferences } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";
import type { SourceReferenceRecord } from "@/types/lms";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  return NextResponse.json({ items: listSourceReferences() });
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const res = createSourceReferenceAdmin({
    title: String(body.title ?? ""),
    publisher: String(body.publisher ?? ""),
    url: String(body.url ?? ""),
    technology: String(body.technology ?? "Web"),
    contentCategory: String(body.contentCategory ?? "Official Documentation"),
    license: String(body.license ?? ""),
    allowedUsage: String(body.allowedUsage ?? ""),
    attribution: String(body.attribution ?? ""),
    verificationStatus: (String(
      body.verificationStatus ?? "verified"
    ) as SourceReferenceRecord["verificationStatus"]),
  });

  if (res.error) return NextResponse.json({ error: res.error }, { status: 400 });
  return NextResponse.json(res, { status: 201 });
}
