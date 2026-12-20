import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { upsertProjectSubmission } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan masuk untuk menyimpan progress & submission proyek." },
      { status: 401 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const projectId = Number(body.projectId);
  if (!Number.isInteger(projectId) || projectId <= 0) {
    return NextResponse.json({ error: "projectId tidak valid." }, { status: 400 });
  }

  const result = upsertProjectSubmission(user.id, projectId, {
    repoUrl: typeof body.repoUrl === "string" ? body.repoUrl : "",
    demoUrl: typeof body.demoUrl === "string" ? body.demoUrl : "",
    completedMilestones: Array.isArray(body.completedMilestones)
      ? body.completedMilestones.map(String)
      : [],
    reflectionNotes: typeof body.reflectionNotes === "string" ? body.reflectionNotes : "",
    submitFinal: Boolean(body.submitFinal),
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error ?? "Gagal menyimpan proyek." }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
