import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import {
  createLessonAdmin,
  deleteLessonAdmin,
  updateLessonStatusAdmin,
} from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";
import type { ContentOrigin, ContentStatus } from "@/types/lms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const res = createLessonAdmin({
    moduleId: Number(body.moduleId),
    title: String(body.title ?? ""),
    slug: body.slug ? String(body.slug) : undefined,
    summary: String(body.summary ?? ""),
    estimatedMinutes: Number(body.estimatedMinutes ?? 20),
    isPreview: Boolean(body.isPreview),
    status: (String(body.status ?? "draft") as ContentStatus),
    contentOrigin: (String(body.contentOrigin ?? "ai_original_needs_review") as ContentOrigin),
    sourceReferenceId: body.sourceReferenceId ? Number(body.sourceReferenceId) : null,
    content: {
      learningObjective: String(body.learningObjective ?? ""),
      introduction: String(body.introduction ?? body.summary ?? ""),
      mainExplanation: String(body.mainExplanation ?? ""),
      practicalExample: String(body.practicalExample ?? ""),
      codeExample: {
        language: String(body.codeLanguage ?? "typescript"),
        filename: String(body.codeFilename ?? "example.ts"),
        code: String(body.codeSnippet ?? ""),
        explanation: String(body.codeExplanation ?? ""),
      },
      summary: String(body.lessonSummary ?? body.summary ?? ""),
      exercise: {
        prompt: String(body.exercisePrompt ?? ""),
        hint: String(body.exerciseHint ?? ""),
        expectedOutcome: String(body.exerciseOutcome ?? ""),
      },
    },
  });

  if (res.error) return NextResponse.json({ error: res.error }, { status: 400 });
  return NextResponse.json(res, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const ok = updateLessonStatusAdmin(Number(body.id), String(body.status ?? "draft") as ContentStatus);
  return NextResponse.json({ ok });
}

export async function DELETE(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const deleted = deleteLessonAdmin(Number(searchParams.get("id")));
  return NextResponse.json({ deleted });
}
