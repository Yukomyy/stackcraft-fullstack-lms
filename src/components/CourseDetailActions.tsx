"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  PlayCircle,
  PlaySquare,
} from "lucide-react";
import type { ModuleWithLessons } from "@/types/lms";
import { InlineRichText } from "@/components/MarkdownProse";

export function EnrollActionButton({
  courseSlug,
  firstLessonSlug,
}: {
  courseSlug: string;
  firstLessonSlug: string | null;
  enrolled?: boolean;
  isAuthenticated?: boolean;
}) {
  if (!firstLessonSlug) return null;

  return (
    <Link href={`/learn/${courseSlug}/${firstLessonSlug}`} className="btn-primary w-full">
      <PlayCircle className="h-4 w-4" aria-hidden="true" />
      Mulai Tonton &amp; Praktik
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export function SyllabusAccordion({
  courseSlug,
  modules,
}: {
  courseSlug: string;
  modules: ModuleWithLessons[];
  isAuthenticated?: boolean;
}) {
  const [openIds, setOpenIds] = useState<number[]>(() => modules.map((m) => m.id));

  function toggle(id: number) {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <div className="space-y-3.5">
      {modules.map((mod, idx) => {
        const isOpen = openIds.includes(mod.id);
        return (
          <div key={mod.id} className="surface-card overflow-hidden">
            <button
              type="button"
              onClick={() => toggle(mod.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[var(--bg-elevated)]/50 cursor-pointer"
            >
              <div>
                <p
                  className="font-mono text-xs font-bold uppercase"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Modul {idx + 1} · {mod.lessons.length} Video + Live Lab
                </p>
                <h3 className="mt-0.5 text-base font-bold" style={{ color: "var(--fg-primary)" }}>
                  {mod.title}
                </h3>
                {mod.description && (
                  <p className="mt-0.5 text-xs" style={{ color: "var(--fg-muted)" }}>
                    {mod.description}
                  </p>
                )}
              </div>
              {isOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0" style={{ color: "var(--fg-muted)" }} aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0" style={{ color: "var(--fg-muted)" }} aria-hidden="true" />
              )}
            </button>

            {isOpen && (
              <ul className="divide-y border-t" style={{ borderColor: "var(--border-subtle)" }}>
                {mod.lessons.map((lesson, lIdx) => (
                  <li
                    key={lesson.id}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      {lesson.completed ? (
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: "var(--status-success)" }}
                          aria-hidden="true"
                        />
                      ) : (
                        <PlayCircle
                          className="mt-0.5 h-5 w-5 shrink-0"
                          style={{ color: "var(--accent-primary)" }}
                          aria-hidden="true"
                        />
                      )}
                      <div className="min-w-0 space-y-1">
                        <Link
                          href={`/learn/${courseSlug}/${lesson.slug}`}
                          className="text-sm font-bold hover:underline block"
                          style={{ color: "var(--fg-primary)" }}
                        >
                          {idx + 1}.{lIdx + 1} {lesson.title}
                        </Link>
                        <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                          <InlineRichText text={lesson.summary} />
                        </p>
                        {lesson.youtubeUrl && (
                          <div className="flex flex-wrap items-center gap-2 pt-0.5">
                            <a
                              href={lesson.youtubeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold hover:bg-[var(--bg-elevated)]"
                              style={{
                                backgroundColor: "var(--bg-canvas)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--fg-primary)",
                              }}
                            >
                              <PlaySquare className="h-3.5 w-3.5 text-red-600 shrink-0" aria-hidden="true" />
                              <span className="truncate max-w-[260px]">
                                {lesson.youtubeTitle || "Tonton di YouTube"}
                              </span>
                              {lesson.youtubeChannel && (
                                <span style={{ color: "var(--fg-muted)" }}>
                                  · {lesson.youtubeChannel}
                                </span>
                              )}
                              <ExternalLink className="h-3 w-3 shrink-0 opacity-65" aria-hidden="true" />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pl-8 sm:pl-0">
                      {lesson.youtubeDuration && (
                        <span className="font-mono text-xs tabular-nums" style={{ color: "var(--fg-muted)" }}>
                          {lesson.youtubeDuration}
                        </span>
                      )}
                      <Link
                        href={`/learn/${courseSlug}/${lesson.slug}`}
                        className="btn-secondary h-9 px-3 text-xs"
                      >
                        Buka Lab
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
