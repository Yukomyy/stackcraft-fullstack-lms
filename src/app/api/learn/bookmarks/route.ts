import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { toggleBookmark } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const lessonId = Number(body.lessonId);
  if (!Number.isInteger(lessonId) || lessonId <= 0) {
    return NextResponse.json({ error: "lessonId tidak valid." }, { status: 400 });
  }

  const result = toggleBookmark(user.id, lessonId);
  if (!result.ok) {
    return NextResponse.json({ error: "Lesson tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(result);
}
