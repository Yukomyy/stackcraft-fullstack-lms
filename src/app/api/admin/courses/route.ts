import { NextResponse } from "next/server";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import {
  createCourseAdmin,
  deleteCourseAdmin,
  listCourses,
  updateCourseAdmin,
} from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";
import type { ContentOrigin, ContentStatus, DifficultyLevel } from "@/types/lms";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const courses = listCourses({ includeUnpublished: true, pageSize: 100 }, user.id);
  return NextResponse.json(courses);
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const res = createCourseAdmin(user.id, {
    categoryId: Number(body.categoryId),
    title: String(body.title ?? ""),
    slug: body.slug ? String(body.slug) : undefined,
    summary: String(body.summary ?? ""),
    description: String(body.description ?? body.summary ?? ""),
    difficulty: (String(body.difficulty ?? "beginner") as DifficultyLevel),
    estimatedMinutes: Number(body.estimatedMinutes ?? 60),
    stack: Array.isArray(body.stack)
      ? body.stack.map(String)
      : String(body.stack ?? "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
    prerequisites: Array.isArray(body.prerequisites) ? body.prerequisites.map(String) : [],
    outcomes: Array.isArray(body.outcomes) ? body.outcomes.map(String) : [],
    finalProjectSummary: String(body.finalProjectSummary ?? ""),
    status: (String(body.status ?? "draft") as ContentStatus),
    contentOrigin: (String(body.contentOrigin ?? "ai_original_needs_review") as ContentOrigin),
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
  const id = Number(body.id);
  if (!Number.isInteger(id) || id <= 0) {
    return NextResponse.json({ error: "ID kursus tidak valid." }, { status: 400 });
  }

  const res = updateCourseAdmin(id, {
    title: typeof body.title === "string" ? body.title : undefined,
    summary: typeof body.summary === "string" ? body.summary : undefined,
    description: typeof body.description === "string" ? body.description : undefined,
    categoryId: body.categoryId !== undefined ? Number(body.categoryId) : undefined,
    difficulty: typeof body.difficulty === "string" ? (body.difficulty as DifficultyLevel) : undefined,
    estimatedMinutes:
      body.estimatedMinutes !== undefined ? Number(body.estimatedMinutes) : undefined,
    status: typeof body.status === "string" ? (body.status as ContentStatus) : undefined,
    stack: Array.isArray(body.stack) ? body.stack.map(String) : undefined,
  });

  if (!res.ok) return NextResponse.json({ error: res.error }, { status: 404 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  if (!canManageContent(user)) return NextResponse.json({ error: "Akses ditolak." }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  const deleted = deleteCourseAdmin(id);
  return NextResponse.json({ deleted });
}
