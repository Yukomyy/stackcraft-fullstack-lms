import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import { createQuizAdmin } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";
import type { DifficultyLevel } from "@/types/lms";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const questions = Array.isArray(body.questions)
    ? (body.questions as Array<{
        questionType: "mcq" | "short_answer";
        prompt: string;
        explanation: string;
        answers: Array<{ answerText: string; isCorrect: boolean }>;
      }>)
    : [];

  if (questions.length === 0) {
    return NextResponse.json({ error: "Minimal 1 pertanyaan kuis diperlukan." }, { status: 400 });
  }

  const res = createQuizAdmin({
    courseId: Number(body.courseId),
    title: String(body.title ?? ""),
    description: String(body.description ?? ""),
    difficulty: (String(body.difficulty ?? "beginner") as DifficultyLevel),
    passingScore: Number(body.passingScore ?? 70),
    questions,
  });

  if (res.error) return NextResponse.json({ error: res.error }, { status: 400 });
  return NextResponse.json(res, { status: 201 });
}
