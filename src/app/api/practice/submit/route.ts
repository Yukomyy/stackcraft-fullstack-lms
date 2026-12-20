import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { submitQuizAttempt } from "@/lib/lms-service";
import { checkRateLimit, verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan masuk untuk menyimpan hasil kuis & latihan." },
      { status: 401 }
    );
  }
  const rl = checkRateLimit(`quiz:${user.id}`, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json({ error: "Terlalu banyak percobaan submit." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const quizId = Number(body.quizId);
  if (!Number.isInteger(quizId) || quizId <= 0) {
    return NextResponse.json({ error: "quizId tidak valid." }, { status: 400 });
  }

  const result = submitQuizAttempt(user.id, quizId, {
    answers: (body.answers as Record<string, string | number>) ?? {},
    submittedCode: typeof body.submittedCode === "string" ? body.submittedCode : undefined,
    checkedRubricIndices: Array.isArray(body.checkedRubricIndices)
      ? body.checkedRubricIndices.map(Number)
      : undefined,
  });

  if ("error" in result && result.error) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json(result);
}
