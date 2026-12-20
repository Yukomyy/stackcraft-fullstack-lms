import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  ExternalLink,
  FolderKanban,
  Layers,
  ListChecks,
  PlaySquare,
  ShieldCheck,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getCourseBySlug } from "@/lib/lms-service";
import { getCourseYouTube } from "@/db/youtube-catalog";
import { DifficultyBadge, RelevanceBadge } from "@/components/StatusBadge";
import { EnrollActionButton, SyllabusAccordion } from "@/components/CourseDetailActions";
import { InlineRichText } from "@/components/MarkdownProse";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  const course = getCourseBySlug(slug, user?.id);

  if (!course) notFound();
  const ytMeta = getCourseYouTube(course.slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
        style={{ color: "var(--accent-primary)" }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Kembali ke Materi &amp; Video
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        {/* Left Main Detail Column */}
        <div className="space-y-8 min-w-0">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/courses?category=${course.categorySlug}`}
                className="font-mono text-xs font-bold uppercase tracking-wider hover:underline"
                style={{ color: "var(--accent-primary)" }}
              >
                Track {String(course.trackNumber).padStart(2, "0")} · {course.categoryName}
              </Link>
              <DifficultyBadge level={course.difficulty} />
              {course.audit2026 && (
                <RelevanceBadge
                  status={course.audit2026.status}
                  label={course.audit2026.badgeLabel}
                />
              )}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: "var(--fg-primary)" }}>
              {course.title}
            </h1>
            <p className="text-base leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
              <InlineRichText text={course.description} />
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {course.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border px-2.5 py-1 font-mono text-xs font-semibold"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-primary)",
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          </header>

          {/* Prominent YouTube Playlist Hub for This Course */}
          {course.youtubePlaylistUrl && (
            <section
              className="rounded-2xl border p-5 sm:p-6 space-y-4"
              style={{
                backgroundColor: "var(--accent-primary-soft)",
                borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase font-mono" style={{ color: "var(--accent-primary)" }}>
                    <PlaySquare className="h-4 w-4 text-red-600" aria-hidden="true" />
                    <span>Sumber Video YouTube Utama</span>
                  </div>
                  <h2 className="text-lg font-bold" style={{ color: "var(--fg-primary)" }}>
                    {course.youtubePlaylistTitle || course.title}
                  </h2>
                  <p className="text-sm" style={{ color: "var(--fg-secondary)" }}>
                    Creator / Channel: <strong>{course.youtubeChannel}</strong> — setiap lesson di
                    bawah sudah tertaut langsung ke video YouTube spesifik + live code editor!
                  </p>
                </div>

                <a
                  href={course.youtubePlaylistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary h-10 px-4 text-xs shrink-0"
                >
                  Buka Playlist di YouTube
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {ytMeta?.secondaryPlaylists && ytMeta.secondaryPlaylists.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-bold" style={{ color: "var(--fg-muted)" }}>
                    Playlist Pendamping:
                  </span>
                  {ytMeta.secondaryPlaylists.map((pl) => (
                    <a
                      key={pl.url}
                      href={pl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold hover:bg-[var(--bg-elevated)]"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--fg-primary)",
                      }}
                    >
                      {pl.title} ({pl.channel})
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}

              {course.audit2026 && (
                <div
                  className="rounded-xl border p-4 space-y-2.5"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wide" style={{ color: "var(--fg-primary)" }}>
                      <ShieldCheck
                        className="h-4 w-4 shrink-0"
                        style={{
                          color:
                            course.audit2026.status === "concept_valid_with_updates"
                              ? "var(--status-warning)"
                              : "var(--accent-primary)",
                        }}
                        aria-hidden="true"
                      />
                      <span>Audit Relevansi 2026 · {course.audit2026.targetVersion}</span>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    <InlineRichText text={course.audit2026.summary} />
                  </p>

                  {course.audit2026.updates2026.length > 0 && (
                    <ul className="space-y-1 text-sm" style={{ color: "var(--fg-primary)" }}>
                      {course.audit2026.updates2026.map((u, idx) => (
                        <li key={idx} className="flex items-start gap-2 leading-relaxed">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: "var(--accent-primary)" }}
                          />
                          <span>
                            <InlineRichText text={u} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {course.audit2026.modernAlternative && (
                    <div className="pt-1">
                      <a
                        href={course.audit2026.modernAlternative.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
                        style={{ color: "var(--accent-primary)" }}
                      >
                        Video Versi Terbaru ({course.audit2026.modernAlternative.year}):{" "}
                        {course.audit2026.modernAlternative.title} —{" "}
                        {course.audit2026.modernAlternative.channel}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {/* Syllabus Accordion with Per-Lesson YouTube Video Links */}
          <section aria-labelledby="syllabus-heading">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 id="syllabus-heading" className="text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
                Daftar Video YouTube &amp; Live Lab per Modul
              </h2>
              <span className="font-mono text-xs tabular-nums" style={{ color: "var(--fg-muted)" }}>
                {course.moduleCount} Modul · {course.lessonCount} Materi
              </span>
            </div>
            <SyllabusAccordion courseSlug={course.slug} modules={course.modules} />
          </section>

          {/* Learning Outcomes & Prerequisites */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <section className="surface-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--fg-primary)" }}>
                <CheckCircle2 className="h-4 w-4" style={{ color: "var(--status-success)" }} aria-hidden="true" />
                Yang Akan Kamu Kuasai
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--fg-secondary)" }}>
                {course.outcomes.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--accent-primary)" }}
                    />
                    <span>
                      <InlineRichText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="surface-card p-5">
              <h2 className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--fg-primary)" }}>
                <ListChecks className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                Prasyarat
              </h2>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: "var(--fg-secondary)" }}>
                {course.prerequisites.length > 0 ? (
                  course.prerequisites.map((pre, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--fg-muted)" }}
                      />
                      <span>{pre}</span>
                    </li>
                  ))
                ) : (
                  <li>Ramah pemula — bisa langsung mulai!</li>
                )}
              </ul>
            </section>
          </div>

          {/* Final Project Summary */}
          {course.finalProjectSummary && (
            <section className="surface-card p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-base font-bold" style={{ color: "var(--fg-primary)" }}>
                  <FolderKanban className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                  Target Praktik / Mini Project
                </h2>
                <Link
                  href="/projects"
                  className="text-xs font-bold hover:underline"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Buka Project Lab
                </Link>
              </div>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                {course.finalProjectSummary}
              </p>
            </section>
          )}
        </div>

        {/* Right Sticky Action Card */}
        <aside className="lg:sticky lg:top-24 h-fit space-y-4">
          <div className="surface-card p-6 space-y-5">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2" style={{ color: "var(--fg-muted)" }}>
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  Modul
                </span>
                <span className="font-mono font-bold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                  {course.moduleCount} Modul
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2" style={{ color: "var(--fg-muted)" }}>
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Video &amp; Lab
                </span>
                <span className="font-mono font-bold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                  {course.lessonCount} Materi
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2" style={{ color: "var(--fg-muted)" }}>
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Waktu Baca Ringkasan
                </span>
                <span className="font-mono font-bold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                  {course.estimatedMinutes} mnt
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2" style={{ color: "var(--fg-muted)" }}>
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  Evaluasi Kuis
                </span>
                <span className="font-mono font-bold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                  {course.quizCount} Kuis
                </span>
              </div>
            </div>

            <div className="rounded-xl p-3.5" style={{ backgroundColor: "var(--bg-elevated)" }}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold" style={{ color: "var(--fg-primary)" }}>Progress Kamu</span>
                <span className="font-mono font-bold tabular-nums" style={{ color: "var(--accent-primary)" }}>
                  {course.progressPercent ?? 0}%
                </span>
              </div>
              <div
                className="mt-2 h-2 w-full overflow-hidden rounded-full"
                style={{ backgroundColor: "var(--border-subtle)" }}
              >
                <div
                  className="h-full"
                  style={{
                    width: `${course.progressPercent ?? 0}%`,
                    backgroundColor: "var(--accent-primary)",
                  }}
                />
              </div>
              <p className="mt-1.5 text-[11px]" style={{ color: "var(--fg-muted)" }}>
                {course.completedLessons ?? 0} dari {course.lessonCount} materi selesai
              </p>
            </div>

            <EnrollActionButton
              courseSlug={course.slug}
              firstLessonSlug={course.firstLessonSlug ?? null}
            />

            <Link href="/playground" className="btn-secondary w-full">
              Buka Live Code Playground
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
