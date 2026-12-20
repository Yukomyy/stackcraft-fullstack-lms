import Link from "next/link";
import { ArrowRight, BookOpen, Clock, PlaySquare } from "lucide-react";
import type { CourseCardItem } from "@/types/lms";
import { DifficultyBadge, RelevanceBadge } from "@/components/StatusBadge";
import { InlineRichText } from "@/components/MarkdownProse";

export function CourseCard({ course }: { course: CourseCardItem }) {
  const targetUrl = course.firstLessonSlug
    ? `/learn/${course.slug}/${course.firstLessonSlug}`
    : `/courses/${course.slug}`;

  return (
    <article className="surface-card flex flex-col justify-between overflow-hidden transition-colors hover:border-[var(--accent-primary)]">
      <div className="p-5 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono text-[11px] font-bold uppercase tracking-wider truncate"
            style={{ color: "var(--accent-primary)" }}
          >
            Track {String(course.trackNumber).padStart(2, "0")} · {course.categoryName}
          </span>
          <DifficultyBadge level={course.difficulty} />
        </div>

        <h3 className="text-lg font-bold leading-snug" style={{ color: "var(--fg-primary)" }}>
          <Link href={`/courses/${course.slug}`} className="hover:underline">
            {course.title}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed line-clamp-3" style={{ color: "var(--fg-secondary)" }}>
          <InlineRichText text={course.summary} />
        </p>

        {/* YouTube Primary Source Pill + 2026 Relevance Badge */}
        {course.youtubeChannel && (
          <div className="space-y-2">
            <div
              className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <PlaySquare className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span className="truncate font-medium" style={{ color: "var(--fg-primary)" }}>
                YouTube: {course.youtubeChannel}
              </span>
            </div>
            {course.audit2026 && (
              <div>
                <RelevanceBadge
                  status={course.audit2026.status}
                  label={course.audit2026.badgeLabel}
                />
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {course.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap"
              style={{
                backgroundColor: "var(--bg-elevated)",
                color: "var(--fg-secondary)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div
        className="border-t px-5 py-3.5 space-y-3"
        style={{
          borderColor: "var(--border-subtle)",
          backgroundColor: "var(--bg-canvas)",
        }}
      >
        <div
          className="flex items-center justify-between text-xs font-mono tabular-nums"
          style={{ color: "var(--fg-muted)" }}
        >
          <span className="inline-flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {course.lessonCount} Video + Lab
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {course.estimatedMinutes} mnt baca
          </span>
        </div>

        {(course.progressPercent ?? 0) > 0 && (
          <div>
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span style={{ color: "var(--accent-primary)" }}>Progress</span>
              <span className="font-mono tabular-nums" style={{ color: "var(--fg-primary)" }}>
                {course.progressPercent}% ({course.completedLessons}/{course.lessonCount})
              </span>
            </div>
            <div
              className="mt-1 h-1.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--border-subtle)" }}
            >
              <div
                className="h-full"
                style={{
                  width: `${course.progressPercent}%`,
                  backgroundColor: "var(--accent-primary)",
                }}
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 pt-0.5">
          <Link
            href={`/courses/${course.slug}`}
            className="text-xs font-semibold hover:underline"
            style={{ color: "var(--fg-secondary)" }}
          >
            Silabus &amp; Playlist
          </Link>
          <Link
            href={targetUrl}
            className="inline-flex items-center gap-1 text-xs font-bold hover:underline"
            style={{ color: "var(--accent-primary)" }}
          >
            Tonton &amp; Ngoding
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
