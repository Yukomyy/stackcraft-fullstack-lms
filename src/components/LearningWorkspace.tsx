"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  ExternalLink,
  Lightbulb,
  Link2,
  ListTree,
  MessageCircleHeart,
  NotebookPen,
  PlaySquare,
  Save,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { RelevanceBadge } from "@/components/StatusBadge";
import type {
  ContentOrigin,
  CourseDetailItem,
  LessonNavItem,
  LessonResourceRecord,
  LessonStructuredContent,
} from "@/types/lms";
import { CodeBlock } from "@/components/CodeBlock";
import { InlineRichText, MarkdownProse } from "@/components/MarkdownProse";
import {
  FullstackCodeWorkbench,
  type WorkbenchConfig,
} from "@/components/FullstackCodeWorkbench";

interface WorkspaceProps {
  course: CourseDetailItem;
  courseSecondaryPlaylists: Array<{ title: string; channel: string; url: string }>;
  lesson: {
    id: number;
    moduleTitle: string;
    title: string;
    slug: string;
    summary: string;
    estimatedMinutes: number;
    videoEmbedUrl: string;
    youtubeUrl: string;
    youtubeTitle: string;
    youtubeChannel: string;
    youtubeDuration: string;
    intuition: string;
    miniGlossary: Array<{ term: string; meaning: string }>;
    deepNotes: string;
    workbench: WorkbenchConfig | null;
    isPreview: boolean;
    contentOrigin: ContentOrigin;
    completed: boolean;
    content: LessonStructuredContent;
  };
  resources: LessonResourceRecord[];
  prevLesson: LessonNavItem | null;
  nextLesson: LessonNavItem | null;
  initialBookmarked: boolean;
  initialNoteContent: string;
  lessonIndex: number;
  totalLessons: number;
}

export function LearningWorkspace({
  course,
  courseSecondaryPlaylists,
  lesson,
  resources,
  prevLesson,
  nextLesson,
  initialBookmarked,
  initialNoteContent,
  lessonIndex,
  totalLessons,
}: WorkspaceProps) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [completed, setCompleted] = useState(lesson.completed);
  const [progressPercent, setProgressPercent] = useState(course.progressPercent ?? 0);
  const [completedCount, setCompletedCount] = useState(course.completedLessons ?? 0);
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [note, setNote] = useState(initialNoteContent);
  const [noteStatus, setNoteStatus] = useState<string | null>(null);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Inline Personal YouTube Link Customizer
  const [editingYt, setEditingYt] = useState(false);
  const [ytEmbed, setYtEmbed] = useState(lesson.videoEmbedUrl);
  const [ytWatch, setYtWatch] = useState(lesson.youtubeUrl);
  const [ytTitle, setYtTitle] = useState(lesson.youtubeTitle);
  const [ytChannel, setYtChannel] = useState(lesson.youtubeChannel);
  const [ytInputUrl, setYtInputUrl] = useState(lesson.youtubeUrl);
  const [ytInputTitle, setYtInputTitle] = useState(lesson.youtubeTitle);
  const [ytInputChannel, setYtInputChannel] = useState(lesson.youtubeChannel);
  const [ytSavedMsg, setYtSavedMsg] = useState<string | null>(null);
  const [auditOpen, setAuditOpen] = useState(true);

  const [detailTab, setDetailTab] = useState<"notes" | "mistakes" | "code">("notes");

  async function handleToggleComplete(forceVal?: boolean) {
    setBusyAction("complete");
    setErrorMsg(null);
    try {
      const nextVal = typeof forceVal === "boolean" ? forceVal : !completed;
      const res = await fetch("/api/learn/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, completed: nextVal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan progress.");
      setCompleted(nextVal);
      if (typeof data.progressPercent === "number") setProgressPercent(data.progressPercent);
      if (typeof data.completedCount === "number") setCompletedCount(data.completedCount);
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memperbarui progress.");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleToggleBookmark() {
    setBusyAction("bookmark");
    try {
      const res = await fetch("/api/learn/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id }),
      });
      const data = await res.json();
      if (res.ok) setBookmarked(Boolean(data.bookmarked));
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveNote(e: React.FormEvent) {
    e.preventDefault();
    setBusyAction("note");
    setNoteStatus(null);
    try {
      const res = await fetch("/api/learn/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonId: lesson.id, content: note }),
      });
      if (res.ok) setNoteStatus("Catatan tersimpan di database lokal.");
    } finally {
      setBusyAction(null);
    }
  }

  async function handleSaveCustomYoutube(e: React.FormEvent) {
    e.preventDefault();
    await applyYoutubeVideo(ytInputUrl, ytInputTitle, ytInputChannel);
  }

  async function applyYoutubeVideo(url: string, title: string, channel: string) {
    setBusyAction("yt");
    setYtSavedMsg(null);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/learn/youtube", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lessonId: lesson.id,
          youtubeUrl: url,
          youtubeTitle: title,
          youtubeChannel: channel,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Link YouTube tidak valid.");
      setYtEmbed(data.embedUrl);
      setYtWatch(data.watchUrl);
      setYtInputUrl(data.watchUrl);
      if (title.trim()) {
        setYtTitle(title.trim());
        setYtInputTitle(title.trim());
      }
      if (channel.trim()) {
        setYtChannel(channel.trim());
        setYtInputChannel(channel.trim());
      }
      setEditingYt(false);
      setYtSavedMsg("Video YouTube untuk materi ini berhasil diperbarui.");
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Gagal memperbarui link YouTube.");
    } finally {
      setBusyAction(null);
    }
  }

  const c = lesson.content;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Calm DataCraft-Style Top Breadcrumb & Lesson Switcher */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={`/courses/${course.slug}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold hover:underline"
            style={{ color: "var(--accent-primary)" }}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="max-w-[220px] truncate">{course.title}</span>
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((s) => !s)}
            className="btn-secondary h-10 px-3.5 text-xs"
            aria-expanded={drawerOpen}
          >
            <ListTree className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
            <span>
              Daftar Materi ({lessonIndex}/{totalLessons}) · {progressPercent}%
            </span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleToggleBookmark}
            disabled={busyAction === "bookmark"}
            aria-pressed={bookmarked}
            className="btn-secondary h-10 px-3 text-xs"
            style={
              bookmarked
                ? { borderColor: "var(--accent-primary)", color: "var(--accent-primary)" }
                : undefined
            }
          >
            <Bookmark
              className={`h-4 w-4 ${bookmarked ? "fill-current" : ""}`}
              aria-hidden="true"
            />
            {bookmarked ? "Tersimpan" : "Simpan"}
          </button>

          <button
            type="button"
            onClick={() => void handleToggleComplete()}
            disabled={busyAction === "complete"}
            aria-pressed={completed}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 text-xs font-bold cursor-pointer transition-colors"
            style={
              completed
                ? {
                    backgroundColor: "var(--status-success-soft)",
                    border: "1px solid var(--status-success)",
                    color: "var(--status-success)",
                  }
                : {
                    backgroundColor: "var(--accent-primary)",
                    color: "var(--accent-primary-fg)",
                  }
            }
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>{completed ? "Sudah Dipahami" : "Tandai Selesai"}</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl border p-3.5 text-sm font-medium"
          style={{
            backgroundColor: "var(--status-danger-soft)",
            borderColor: "color-mix(in srgb, var(--status-danger) 35%, transparent)",
            color: "var(--status-danger)",
          }}
        >
          {errorMsg}
        </div>
      )}

      {/* Collapsible Full-Width Curriculum Drawer (DataCraft Pattern) */}
      {drawerOpen && (
        <div
          className="rounded-2xl border p-6"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-strong)",
            boxShadow: "var(--shadow-popover)",
          }}
        >
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold" style={{ color: "var(--fg-primary)" }}>
                {course.title}
              </h2>
              <p className="text-xs font-mono" style={{ color: "var(--fg-muted)" }}>
                {completedCount}/{course.lessonCount} selesai ({progressPercent}%)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup daftar materi"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-[var(--bg-elevated)] cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {course.modules.map((mod, mIdx) => (
              <div key={mod.id} className="space-y-2">
                <div className="text-xs font-mono font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                  Modul {mIdx + 1}: {mod.title}
                </div>
                {mod.lessons.map((item) => {
                  const isCurrent = item.slug === lesson.slug;
                  const isDone = isCurrent ? completed : item.completed;
                  return (
                    <Link
                      key={item.id}
                      href={`/learn/${course.slug}/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-[var(--bg-elevated)]"
                      style={
                        isCurrent
                          ? {
                              backgroundColor: "var(--accent-primary-soft)",
                              color: "var(--accent-primary)",
                              fontWeight: 700,
                            }
                          : { color: "var(--fg-secondary)" }
                      }
                    >
                      {isDone ? (
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0"
                          style={{ color: "var(--status-success)" }}
                          aria-hidden="true"
                        />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-45" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="leading-snug">{item.title}</div>
                        {item.youtubeChannel && (
                          <div className="mt-0.5 text-[11px] font-normal" style={{ color: "var(--fg-muted)" }}>
                            YouTube · {item.youtubeChannel} {item.youtubeDuration ? `(${item.youtubeDuration})` : ""}
                          </div>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lesson Title Header */}
      <header className="max-w-4xl space-y-2.5">
        <p className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
          {lesson.moduleTitle} · Lesson {lessonIndex} dari {totalLessons}
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "var(--fg-primary)" }}>
          {lesson.title}
        </h1>
        <p className="text-base leading-relaxed sm:text-lg" style={{ color: "var(--fg-secondary)" }}>
          <InlineRichText text={lesson.summary} />
        </p>
      </header>

      {/* HERO #1: YOUTUBE VIDEO PLAYER FIRST! */}
      <section className="surface-card overflow-hidden">
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <PlaySquare className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-sm font-bold truncate" style={{ color: "var(--fg-primary)" }}>
                {ytTitle}
              </div>
              <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs font-medium" style={{ color: "var(--fg-muted)" }}>
                <span>
                  Channel: <strong>{ytChannel}</strong> · Durasi: {lesson.youtubeDuration}
                </span>
                {course.audit2026 && (
                  <RelevanceBadge
                    status={course.audit2026.status}
                    label={course.audit2026.badgeLabel}
                  />
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ytWatch && (
              <a
                href={ytWatch}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary h-9 px-3 text-xs"
              >
                Buka di YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setEditingYt((v) => !v)}
              className="btn-secondary h-9 px-3 text-xs"
            >
              <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
              {editingYt ? "Batal" : "Ganti Video YouTube"}
            </button>
          </div>
        </div>

        {ytSavedMsg && (
          <div
            role="status"
            className="border-b px-5 py-2.5 text-xs font-semibold"
            style={{
              backgroundColor: "var(--status-success-soft)",
              borderColor: "var(--border-subtle)",
              color: "var(--status-success)",
            }}
          >
            {ytSavedMsg}
          </div>
        )}

        {editingYt && (
          <form
            onSubmit={handleSaveCustomYoutube}
            className="grid grid-cols-1 gap-3 border-b p-5 sm:grid-cols-3"
            style={{
              backgroundColor: "var(--bg-canvas)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="sm:col-span-3">
              <label htmlFor="custom-yt-url" className="mb-1 block text-xs font-bold">
                Tempel Link YouTube Pribadi (watch?v=... atau youtu.be/...)
              </label>
              <input
                id="custom-yt-url"
                type="url"
                required
                value={ytInputUrl}
                onChange={(e) => setYtInputUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="input-field font-mono text-xs"
              />
            </div>
            <div>
              <label htmlFor="custom-yt-title" className="mb-1 block text-xs font-bold">
                Judul Video (Opsional)
              </label>
              <input
                id="custom-yt-title"
                value={ytInputTitle}
                onChange={(e) => setYtInputTitle(e.target.value)}
                className="input-field text-xs"
              />
            </div>
            <div>
              <label htmlFor="custom-yt-ch" className="mb-1 block text-xs font-bold">
                Nama Channel (Opsional)
              </label>
              <input
                id="custom-yt-ch"
                value={ytInputChannel}
                onChange={(e) => setYtInputChannel(e.target.value)}
                className="input-field text-xs"
              />
            </div>
            <div className="flex items-end">
              <button type="submit" disabled={busyAction === "yt"} className="btn-primary h-10 w-full text-xs">
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                Simpan Video ke Lesson Ini
              </button>
            </div>
          </form>
        )}

        {ytEmbed ? (
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              src={ytEmbed}
              title={ytTitle}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="p-8 text-center text-sm" style={{ color: "var(--fg-muted)" }}>
            Belum ada link video YouTube pada materi ini — klik <strong>Ganti Video YouTube</strong>{" "}
            di atas untuk menempel video favoritmu.
          </div>
        )}

        {(course.youtubePlaylistUrl || courseSecondaryPlaylists.length > 0) && (
          <div
            className="flex flex-wrap items-center gap-2 border-t px-5 py-3 text-xs"
            style={{
              backgroundColor: "var(--bg-canvas)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <span className="font-bold" style={{ color: "var(--fg-muted)" }}>
              Playlist Terkait:
            </span>
            {course.youtubePlaylistUrl && (
              <a
                href={course.youtubePlaylistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-semibold hover:bg-[var(--bg-elevated)]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--accent-primary)",
                }}
              >
                {course.youtubePlaylistTitle || "Playlist Utama"}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {courseSecondaryPlaylists.map((pl) => (
              <a
                key={pl.url}
                href={pl.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-medium hover:bg-[var(--bg-elevated)]"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--fg-secondary)",
                }}
              >
                {pl.title}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {/* 2026 Relevance Audit & Version-Delta Guidance Card */}
        {course.audit2026 && (
          <div
            className="border-t px-5 py-4"
            style={{
              backgroundColor:
                course.audit2026.status === "concept_valid_with_updates"
                  ? "var(--status-warning-soft)"
                  : "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <button
              type="button"
              onClick={() => setAuditOpen((o) => !o)}
              aria-expanded={auditOpen}
              className="flex w-full items-center justify-between gap-3 text-left cursor-pointer"
            >
              <div className="flex flex-wrap items-center gap-2">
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
                <span className="text-xs font-extrabold uppercase tracking-wide" style={{ color: "var(--fg-primary)" }}>
                  Catatan Update 2026 (Perbedaan dari Video)
                </span>
                <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                  · Standar: {course.audit2026.targetVersion}
                </span>
              </div>
              {auditOpen ? (
                <ChevronUp className="h-4 w-4 shrink-0" style={{ color: "var(--fg-muted)" }} aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0" style={{ color: "var(--fg-muted)" }} aria-hidden="true" />
              )}
            </button>

            {auditOpen && (
              <div className="mt-3 space-y-3 text-sm">
                <p className="leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                  <InlineRichText text={course.audit2026.summary} />
                </p>

                {course.audit2026.updates2026.length > 0 && (
                  <ul className="space-y-1.5 text-sm" style={{ color: "var(--fg-primary)" }}>
                    {course.audit2026.updates2026.map((noteItem, idx) => (
                      <li key={idx} className="flex items-start gap-2 leading-relaxed">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{
                            backgroundColor:
                              course.audit2026?.status === "concept_valid_with_updates"
                                ? "var(--status-warning)"
                                : "var(--accent-primary)",
                          }}
                        />
                        <span>
                          <InlineRichText text={noteItem} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}

                {course.audit2026.modernAlternative && (
                  <div
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs"
                    style={{
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                        Video Versi Terbaru ({course.audit2026.modernAlternative.year})
                      </div>
                      <div className="font-semibold" style={{ color: "var(--fg-primary)" }}>
                        {course.audit2026.modernAlternative.title} — {course.audit2026.modernAlternative.channel}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {!ytWatch.includes(course.audit2026.modernAlternative.url.split("v=")[1] ?? "___") && (
                        <button
                          type="button"
                          disabled={busyAction === "yt"}
                          onClick={() =>
                            void applyYoutubeVideo(
                              course.audit2026!.modernAlternative!.url,
                              course.audit2026!.modernAlternative!.title,
                              course.audit2026!.modernAlternative!.channel
                            )
                          }
                          className="btn-primary h-8 px-3 text-xs"
                        >
                          Putar Video Ini di Player
                        </button>
                      )}
                      <a
                        href={course.audit2026.modernAlternative.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-8 px-3 text-xs"
                      >
                        Buka di YouTube
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* HERO #2: DATACRAFT PLAIN-LANGUAGE INTUITION + MINI GLOSSARY */}
      {(lesson.intuition || lesson.miniGlossary.length > 0) && (
        <section
          className="space-y-4 rounded-2xl border p-6 sm:p-7"
          style={{
            backgroundColor: "var(--accent-primary-soft)",
            borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
          }}
        >
          <div
            className="flex items-center gap-2.5 text-lg font-bold"
            style={{ color: "var(--accent-primary)" }}
          >
            <MessageCircleHeart className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Pahami Logikanya Dulu (Bahasa Sehari-hari)</span>
          </div>

          {lesson.intuition && <MarkdownProse content={lesson.intuition} />}

          {lesson.miniGlossary.length > 0 && (
            <div
              className="rounded-xl border p-4 sm:p-5"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div
                className="mb-3 flex items-center gap-2 text-sm font-bold"
                style={{ color: "var(--fg-primary)" }}
              >
                <Lightbulb
                  className="h-4 w-4"
                  style={{ color: "var(--status-warning)" }}
                  aria-hidden="true"
                />
                <span>Kamus Mini Istilah di Materi Ini</span>
              </div>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {lesson.miniGlossary.map((g) => (
                  <div
                    key={g.term}
                    className="rounded-xl border px-3.5 py-2.5 text-sm"
                    style={{
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    <dt className="font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                      {g.term}
                    </dt>
                    <dd className="mt-0.5 leading-snug" style={{ color: "var(--fg-secondary)" }}>
                      <InlineRichText text={g.meaning} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </section>
      )}

      {/* HERO #3: LIVE INTERACTIVE CODE WORKBENCH RIGHT INSIDE THE LESSON */}
      {lesson.workbench && (
        <FullstackCodeWorkbench
          config={lesson.workbench}
          onPassed={() => {
            if (!completed) {
              void handleToggleComplete(true);
            }
          }}
        />
      )}

      {/* HERO #4: CLEAN DEEP-DIVE EXPLANATION TABS (ZERO NUMBERED TEMPLATE SLOP & ZERO RAW BACKTICKS) */}
      <section className="surface-card overflow-hidden">
        <div
          className="flex flex-wrap items-center gap-2 border-b px-5 py-3"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {(
            [
              { id: "notes", label: "Penjelasan & Bedah Konsep" },
              { id: "mistakes", label: "Jebakan Umum & Best Practices" },
              { id: "code", label: "Contoh Kode Referensi" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDetailTab(tab.id)}
              className="rounded-xl px-3.5 py-2 text-xs font-bold cursor-pointer transition-colors"
              style={
                detailTab === tab.id
                  ? {
                      backgroundColor: "var(--accent-primary)",
                      color: "var(--accent-primary-fg)",
                    }
                  : { color: "var(--fg-secondary)" }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {detailTab === "notes" && (
            <div className="space-y-6">
              {lesson.deepNotes && <MarkdownProse content={lesson.deepNotes} />}

              {c.mainExplanation && (
                <div className="space-y-2">
                  <h2 className="text-lg font-bold" style={{ color: "var(--fg-primary)" }}>
                    Cara Kerja di Balik Layar
                  </h2>
                  <MarkdownProse content={c.mainExplanation} />
                </div>
              )}

              {c.conceptBreakdown.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {c.conceptBreakdown.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border p-4"
                      style={{
                        backgroundColor: "var(--bg-canvas)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <h3 className="text-sm font-bold" style={{ color: "var(--fg-primary)" }}>
                        <InlineRichText text={item.title} />
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                        <InlineRichText text={item.detail} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {c.practicalExample && (
                <div
                  className="rounded-xl border p-4 space-y-1"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <p className="font-mono text-xs font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                    Penerapan di Proyek Nyata
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    <InlineRichText text={c.practicalExample} />
                  </p>
                </div>
              )}

              {c.stepByStep.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-base font-bold" style={{ color: "var(--fg-primary)" }}>
                    Urutan Praktik Mandiri
                  </h3>
                  <ol className="space-y-2">
                    {c.stepByStep.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm" style={{ color: "var(--fg-secondary)" }}>
                        <span
                          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold"
                          style={{
                            backgroundColor: "var(--accent-primary-soft)",
                            color: "var(--accent-primary)",
                          }}
                        >
                          {idx + 1}
                        </span>
                        <span className="pt-0.5">
                          <InlineRichText text={step} />
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}

          {detailTab === "mistakes" && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div
                className="rounded-xl border p-5 space-y-3"
                style={{
                  backgroundColor: "var(--status-warning-soft)",
                  borderColor: "color-mix(in srgb, var(--status-warning) 30%, transparent)",
                }}
              >
                <h2 className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--status-warning)" }}>
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Jebakan yang Sering Terjadi
                </h2>
                <ul className="space-y-2 text-sm" style={{ color: "var(--fg-primary)" }}>
                  {c.commonMistakes.map((m, idx) => (
                    <li key={idx}>
                      • <InlineRichText text={m} />
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="rounded-xl border p-5 space-y-3"
                style={{
                  backgroundColor: "var(--status-success-soft)",
                  borderColor: "color-mix(in srgb, var(--status-success) 30%, transparent)",
                }}
              >
                <h2 className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--status-success)" }}>
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Kebiasaan Engineer Profesional
                </h2>
                <ul className="space-y-2 text-sm" style={{ color: "var(--fg-primary)" }}>
                  {c.bestPractices.map((b, idx) => (
                    <li key={idx}>
                      • <InlineRichText text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {detailTab === "code" && (
            <div className="space-y-3">
              {c.codeExample?.code && (
                <>
                  <CodeBlock
                    code={c.codeExample.code}
                    language={c.codeExample.language}
                    filename={c.codeExample.filename}
                  />
                  {c.codeExample.explanation && (
                    <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                      <InlineRichText text={c.codeExample.explanation} />
                    </p>
                  )}
                </>
              )}
              {c.summary && (
                <div
                  className="rounded-xl border p-4 text-sm"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-secondary)",
                  }}
                >
                  <strong style={{ color: "var(--fg-primary)" }}>Intisari: </strong>
                  <InlineRichText text={c.summary} />
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Personal Notes + Official References (2-Column Calm Grid) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="surface-card p-6 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold" style={{ color: "var(--fg-primary)" }}>
              <NotebookPen className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
              Catatan Belajar Pribadi
            </h2>
            {noteStatus && (
              <span role="status" className="text-xs font-semibold" style={{ color: "var(--status-success)" }}>
                {noteStatus}
              </span>
            )}
          </div>
          <form onSubmit={handleSaveNote} className="space-y-3">
            <label htmlFor="lesson-note-textarea" className="sr-only">
              Catatan pribadi lesson
            </label>
            <textarea
              id="lesson-note-textarea"
              rows={4}
              value={note}
              onChange={(e) => {
                setNote(e.target.value);
                setNoteStatus(null);
              }}
              placeholder="Catat timestamp YouTube penting (misal 14:20 tentang Flexbox), rangkuman, atau rencana praktik besok..."
              className="input-field min-h-[115px] resize-y"
            />
            <div className="flex justify-end">
              <button type="submit" disabled={busyAction === "note"} className="btn-secondary h-9 text-xs">
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
                {busyAction === "note" ? "Menyimpan..." : "Simpan Catatan"}
              </button>
            </div>
          </form>
        </section>

        <section className="surface-card p-6 space-y-3">
          <h2 className="flex items-center gap-2 text-base font-bold" style={{ color: "var(--fg-primary)" }}>
            <BookOpen className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
            Dokumentasi Resmi &amp; Bacaan Lanjutan
          </h2>
          <ul className="space-y-2.5 text-sm">
            {c.furtherReading.map((fr, idx) => (
              <li key={`fr-${idx}`} className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold" style={{ color: "var(--fg-primary)" }}>
                    {fr.title}
                  </div>
                  <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
                    {fr.note}
                  </div>
                </div>
                <a
                  href={fr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-8 px-2.5 text-xs shrink-0"
                >
                  Buka
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
            {resources.map((res) => (
              <li key={`db-${res.id}`} className="text-xs" style={{ color: "var(--fg-muted)" }}>
                <a
                  href={res.resourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline"
                  style={{ color: "var(--accent-primary)" }}
                >
                  {res.title}
                </a>{" "}
                — {res.attribution}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Spacious Bottom Prev/Next Navigation */}
      <nav
        aria-label="Navigasi antar materi"
        className="flex flex-col gap-3 border-t pt-6 sm:flex-row sm:items-center sm:justify-between"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        {prevLesson ? (
          <Link href={`/learn/${course.slug}/${prevLesson.slug}`} className="btn-secondary justify-start">
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[260px]">{prevLesson.title}</span>
          </Link>
        ) : (
          <div />
        )}

        {nextLesson ? (
          <Link href={`/learn/${course.slug}/${nextLesson.slug}`} className="btn-primary justify-end">
            <span className="truncate max-w-[260px]">Lanjut: {nextLesson.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <Link href="/practice" className="btn-primary">
            Lanjut Uji Pemahaman di Latihan
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
