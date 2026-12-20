import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getLearningPathBySlug } from "@/lib/lms-service";
import { DifficultyBadge } from "@/components/StatusBadge";

export default async function LearningPathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const path = getLearningPathBySlug(slug, user?.id);
  if (!path) notFound();

  const courses = path.courses ?? [];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/learning-paths"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--color-muted-foreground)] hover:text-[var(--color-heading)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Semua Learning Paths
      </Link>

      <header className="mt-6 surface-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold uppercase text-[var(--color-accent)]">
            {path.targetRole}
          </span>
          <DifficultyBadge level={path.difficulty} />
        </div>
        <h1 className="mt-2 text-3xl font-bold text-[var(--color-heading)]">{path.title}</h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          {path.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-5 font-mono text-xs text-[var(--color-muted-foreground)] tabular-nums">
          <span>{courses.length} Kursus Berurutan</span>
          <span>Estimasi ~{path.estimatedHours} Jam Praktik & Proyek</span>
          <span>Target 1–2 Jam/Hari ≈ {Math.ceil(path.estimatedHours / 1.5)} Hari Aktif</span>
        </div>
      </header>

      <ol className="mt-8 space-y-4">
        {courses.map((course, idx) => (
          <li key={course.id} className="surface-card p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-4 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-muted)] font-mono text-sm font-bold text-[var(--color-heading)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                      Track {String(course.trackNumber).padStart(2, "0")} · {course.categoryName}
                    </span>
                    <DifficultyBadge level={course.difficulty} />
                    {course.progressPercent === 100 && (
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-success)]">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Tuntas
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1 text-base font-semibold text-[var(--color-heading)]">
                    <Link href={`/courses/${course.slug}`} className="hover:text-[var(--color-accent)]">
                      {course.title}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
                    {course.summary}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end shrink-0">
                <span className="inline-flex items-center gap-1 font-mono text-xs text-[var(--color-muted-foreground)] tabular-nums">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {course.lessonCount} Lesson · {course.estimatedMinutes} mnt
                </span>
                <Link href={`/courses/${course.slug}`} className="btn-secondary h-9 text-xs">
                  Buka Kursus
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
