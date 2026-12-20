import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { enrollUserInCourse, getCourseBySlug } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu untuk mendaftar kursus." },
      { status: 401 }
    );
  }

  const { slug } = await context.params;
  const course = getCourseBySlug(slug, user.id);
  if (!course) {
    return NextResponse.json({ error: "Kursus tidak ditemukan." }, { status: 404 });
  }

  enrollUserInCourse(user.id, course.id);
  return NextResponse.json(
    {
      enrolled: true,
      courseSlug: course.slug,
      firstLessonSlug: course.firstLessonSlug,
    },
    { status: 201 }
  );
}
