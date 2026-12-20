import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock, Layers } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { listLearningPaths } from "@/lib/lms-service";
import { DifficultyBadge } from "@/components/StatusBadge";

export const metadata: Metadata = {
  title: "Learning Paths & Roadmap Fullstack",
  description:
    "Empat jalur terstruktur belajar Fullstack Web Development: TypeScript & Next.js, PHP 8 & Laravel, Frontend & UI/UX, serta Data & AI.",
};

export default async function LearningPathsPage() {
  const user = await getCurrentUser();
  const paths = listLearningPaths(user?.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Learning Roadmaps
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Pilih Satu Roadmap Belajar yang Fokus
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Jangan mencoba mempelajari 4 framework backend sekaligus. Pilih 1 jalur sesuai target
          kariermu, kerjakan rutin 1–4 jam/hari, dan tuntaskan proyek akhirnya.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {paths.map((path) => {
          const courses = path.courses ?? [];
          const totalLessons = courses.reduce((s, c) => s + c.lessonCount, 0);
          const completedLessons = courses.reduce((s, c) => s + (c.completedLessons ?? 0), 0);
          const pct = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

          return (
            <article key={path.id} className="surface-card flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase text-[var(--color-accent)]">
                    {path.targetRole}
                  </span>
                  <DifficultyBadge level={path.difficulty} />
                </div>

                <h2 className="mt-3 text-xl font-bold text-[var(--color-heading)]">
                  <Link href={`/learning-paths/${path.slug}`} className="hover:text-[var(--color-accent)]">
                    {path.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
                  {path.description}
                </p>

                <div className="mt-5 space-y-2">
                  <p className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    Urutan Kursus ({courses.length} Tahap):
                  </p>
                  <ol className="space-y-1.5 text-sm">
                    {courses.slice(0, 5).map((c, i) => (
                      <li key={c.id} className="flex items-center gap-2 text-[var(--color-foreground)]">
                        <span className="font-mono text-xs text-[var(--color-muted-foreground)] w-5">
                          {i + 1}.
                        </span>
                        <span className="truncate">{c.title}</span>
                      </li>
                    ))}
                    {courses.length > 5 && (
                      <li className="pl-7 text-xs text-[var(--color-muted-foreground)]">
                        + {courses.length - 5} kursus lanjutan hingga Capstone Production
                      </li>
                    )}
                  </ol>
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--color-border)] pt-4 space-y-3">
                {user && (
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-[var(--color-muted-foreground)]">Progress Jalur</span>
                      <span className="font-mono font-semibold text-[var(--color-heading)] tabular-nums">
                        {pct}% ({completedLessons}/{totalLessons} lesson)
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                      <div className="h-full bg-[var(--color-accent)]" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-[var(--color-muted-foreground)] font-mono tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      {path.courseCount} Kursus
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      ~{path.estimatedHours} Jam
                    </span>
                  </div>
                  <Link href={`/learning-paths/${path.slug}`} className="btn-primary h-9 text-xs">
                    Lihat Urutan Lengkap
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
