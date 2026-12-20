import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import {
  createLearningGoal,
  deleteLearningGoal,
  toggleLearningGoal,
} from "@/lib/lms-service";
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
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const title = String(body.title ?? "").trim();
  if (title.length < 3) {
    return NextResponse.json({ error: "Target belajar minimal 3 karakter." }, { status: 400 });
  }
  const res = createLearningGoal(user.id, title, String(body.targetDate ?? ""));
  return NextResponse.json({ id: res.id, ok: true }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const id = Number(body.id);
  const completed = Boolean(body.completed);
  const ok = toggleLearningGoal(user.id, id, completed);
  return NextResponse.json({ ok });
}

export async function DELETE(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  const ok = deleteLearningGoal(user.id, id);
  return NextResponse.json({ ok });
}
