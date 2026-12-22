import { useMemo, useState } from "react";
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
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  MOBILE_CATEGORIES,
  MOBILE_COURSE_BY_SLUG,
  MOBILE_COURSES,
  MOBILE_SOURCE_BY_KEY,
  type MobileCourse,
  type MobileLesson,
} from "@mobile/lib/data";
import type { MobileUserState } from "@mobile/lib/storage";
import { parseYouTubeUrl } from "@/lib/youtube";
import { InlineRichText, MarkdownProse } from "@mobile/components/RichText";
import { MobileCodeWorkbench } from "@mobile/components/MobileCodeWorkbench";

export function MobileCoursesTab({
  state,
  selectedCourseSlug,
  selectedLessonSlug,
  onSelectCourse,
  onOpenLesson,
  onBackToCatalog,
  onUpdateState,
}: {
  state: MobileUserState;
  selectedCourseSlug: string | null;
  selectedLessonSlug: string | null;
  onSelectCourse: (courseSlug: string) => void;
  onOpenLesson: (courseSlug: string, lessonSlug: string) => void;
  onBackToCatalog: () => void;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [search, setSearch] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");

  const activeCourse = selectedCourseSlug
    ? MOBILE_COURSE_BY_SLUG.get(selectedCourseSlug) ?? null
    : null;
  const activeLesson =
    activeCourse && selectedLessonSlug
      ? activeCourse.flatLessons.find((l) => l.slug === selectedLessonSlug) ?? null
      : null;

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MOBILE_COURSES.filter((c) => {
      if (trackFilter !== "all" && c.categorySlug !== trackFilter) return false;
      if (!q) return true;
      return [c.title, c.summary, c.categoryName, ...c.stack, ...c.tags]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [search, trackFilter]);

  if (activeCourse && activeLesson) {
    return (
      <MobileLessonPlayer
        course={activeCourse}
        lesson={activeLesson}
        state={state}
        onBackToCourse={() => onSelectCourse(activeCourse.slug)}
        onOpenLesson={(lSlug) => onOpenLesson(activeCourse.slug, lSlug)}
        onUpdateState={onUpdateState}
      />
    );
  }

  if (activeCourse) {
    const doneCount = activeCourse.flatLessons.filter((l) =>
      Boolean(state.completedLessons[l.slug])
    ).length;
    const pct = Math.round((doneCount / Math.max(1, activeCourse.lessonCount)) * 100);

    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer"
          style={{ color: "var(--accent-primary)" }}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Semua 17 Kursus
        </button>

        <section className="surface-card p-4 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
              Track {String(activeCourse.trackNumber).padStart(2, "0")} · {activeCourse.categoryName}
            </span>
            <span
              className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
              style={{
                backgroundColor: "var(--accent-primary-soft)",
                color: "var(--accent-primary)",
              }}
            >
              {activeCourse.audit2026.badgeLabel}
            </span>
          </div>

          <h1 className="text-xl font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
            {activeCourse.title}
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            <InlineRichText text={activeCourse.description} />
          </p>

          <div className="rounded-xl p-3" style={{ backgroundColor: "var(--bg-elevated)" }}>
            <div className="flex justify-between text-xs font-bold">
              <span>Progress Kamu</span>
              <span className="font-mono" style={{ color: "var(--accent-primary)" }}>
                {doneCount}/{activeCourse.lessonCount} ({pct}%)
              </span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--border-subtle)" }}>
              <div className="h-full" style={{ width: `${pct}%`, backgroundColor: "var(--accent-primary)" }} />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenLesson(activeCourse.slug, activeCourse.flatLessons[0].slug)}
              className="btn-primary flex-1 text-xs"
            >
              Mulai Tonton &amp; Ngoding
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            {activeCourse.youtube?.playlistUrl && (
              <a
                href={activeCourse.youtube.playlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs"
              >
                Playlist YT
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>

        {/* Audit 2026 Card */}
        <section
          className="surface-card p-4 space-y-2"
          style={{
            backgroundColor:
              activeCourse.audit2026.status === "concept_valid_with_updates"
                ? "var(--status-warning-soft)"
                : "var(--bg-surface)",
          }}
        >
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase" style={{ color: "var(--fg-primary)" }}>
            <ShieldCheck className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
            <span>Audit 2026 · {activeCourse.audit2026.targetVersion}</span>
          </div>
          <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            <InlineRichText text={activeCourse.audit2026.summary} />
          </p>
          {activeCourse.audit2026.updates2026.length > 0 && (
            <ul className="space-y-1 text-xs" style={{ color: "var(--fg-primary)" }}>
              {activeCourse.audit2026.updates2026.map((u, i) => (
                <li key={i}>
                  • <InlineRichText text={u} />
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Modules & Lessons */}
        <section className="space-y-3">
          {activeCourse.modules.map((mod, mIdx) => (
            <div key={mod.title} className="surface-card p-4 space-y-2.5">
              <div>
                <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                  Modul {mIdx + 1}
                </div>
                <h2 className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                  {mod.title}
                </h2>
              </div>

              <div className="space-y-2">
                {mod.lessons.map((les) => {
                  const isDone = Boolean(state.completedLessons[les.slug]);
                  return (
                    <button
                      key={les.slug}
                      type="button"
                      onClick={() => onOpenLesson(activeCourse.slug, les.slug)}
                      className="flex w-full items-start gap-2.5 rounded-xl border p-3 text-left active:scale-[0.99] cursor-pointer"
                      style={{
                        backgroundColor: "var(--bg-canvas)",
                        borderColor: isDone ? "var(--status-success)" : "var(--border-subtle)",
                      }}
                    >
                      {isDone ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--status-success)" }} />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-45" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold leading-snug" style={{ color: "var(--fg-primary)" }}>
                          {les.title}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: "var(--fg-muted)" }}>
                          <PlaySquare className="h-3 w-3 text-red-600" />
                          <span>
                            {les.youtubeChannel} · {les.youtubeDuration}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 opacity-60" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
          17 Kursus · 70 Video &amp; Live Code Lab
        </div>
        <h1 className="text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
          Materi &amp; Video Fullstack
        </h1>
      </div>

      <div className="surface-card p-3.5 space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--fg-muted)" }}
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari HTML, React 19, Laravel 12, AWS, SQL..."
            className="input-field pl-9 text-sm"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setTrackFilter("all")}
            className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer"
            style={
              trackFilter === "all"
                ? {
                    backgroundColor: "var(--accent-primary)",
                    borderColor: "var(--accent-primary)",
                    color: "var(--accent-primary-fg)",
                  }
                : {
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-secondary)",
                  }
            }
          >
            Semua ({MOBILE_COURSES.length})
          </button>
          {MOBILE_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setTrackFilter(cat.slug)}
              className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={
                trackFilter === cat.slug
                  ? {
                      backgroundColor: "var(--accent-primary)",
                      borderColor: "var(--accent-primary)",
                      color: "var(--accent-primary-fg)",
                    }
                  : {
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--fg-secondary)",
                    }
              }
            >
              T{String(cat.trackNumber).padStart(2, "0")} · {cat.name.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredCourses.map((course) => {
          const done = course.flatLessons.filter((l) => Boolean(state.completedLessons[l.slug])).length;
          const pct = Math.round((done / Math.max(1, course.lessonCount)) * 100);
          return (
            <article key={course.slug} className="surface-card p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-bold uppercase truncate" style={{ color: "var(--accent-primary)" }}>
                  Track {String(course.trackNumber).padStart(2, "0")} · {course.categoryName}
                </span>
                <span
                  className="rounded px-2 py-0.5 font-mono text-[10px] font-bold capitalize"
                  style={{ backgroundColor: "var(--bg-elevated)", color: "var(--fg-secondary)" }}
                >
                  {course.difficulty}
                </span>
              </div>

              <h2 className="text-base font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                {course.title}
              </h2>
              <p className="text-xs leading-relaxed line-clamp-2" style={{ color: "var(--fg-secondary)" }}>
                <InlineRichText text={course.summary} />
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
                >
                  {course.audit2026.badgeLabel}
                </span>
                <span className="font-mono text-[10px]" style={{ color: "var(--fg-muted)" }}>
                  · {course.lessonCount} Video + Lab
                </span>
              </div>

              {pct > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-mono">
                    <span style={{ color: "var(--accent-primary)" }}>Progress</span>
                    <span>
                      {done}/{course.lessonCount} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--border-subtle)" }}>
                    <div className="h-full" style={{ width: `${pct}%`, backgroundColor: "var(--accent-primary)" }} />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <button
                  type="button"
                  onClick={() => onSelectCourse(course.slug)}
                  className="text-xs font-bold cursor-pointer"
                  style={{ color: "var(--fg-secondary)" }}
                >
                  Silabus ({course.moduleCount} Modul)
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLesson(course.slug, course.flatLessons[0].slug)}
                  className="btn-primary h-9 min-h-0 px-3 text-xs"
                >
                  Tonton &amp; Ngoding
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function MobileLessonPlayer({
  course,
  lesson,
  state,
  onBackToCourse,
  onOpenLesson,
  onUpdateState,
}: {
  course: MobileCourse;
  lesson: MobileLesson;
  state: MobileUserState;
  onBackToCourse: () => void;
  onOpenLesson: (lessonSlug: string) => void;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingYt, setEditingYt] = useState(false);
  const [auditOpen, setAuditOpen] = useState(true);
  const [detailTab, setDetailTab] = useState<"notes" | "mistakes" | "code">("notes");
  const [noteInput, setNoteInput] = useState(state.notes[lesson.slug] ?? "");
  const [noteSaved, setNoteSaved] = useState(false);

  const override = state.customYoutube[lesson.slug];
  const activeEmbed = override?.embedUrl || lesson.videoEmbedUrl;
  const activeWatch = override?.url || lesson.youtubeUrl;
  const activeYtTitle = override?.title || lesson.youtubeTitle;
  const activeYtChannel = override?.channel || lesson.youtubeChannel;

  const [ytUrlIn, setYtUrlIn] = useState(activeWatch);
  const [ytTitleIn, setYtTitleIn] = useState(activeYtTitle);
  const [ytErr, setYtErr] = useState<string | null>(null);

  const isDone = Boolean(state.completedLessons[lesson.slug]);
  const isBookmarked = Boolean(state.bookmarks[lesson.slug]);
  const idx = course.flatLessons.findIndex((l) => l.slug === lesson.slug);
  const prevLesson = idx > 0 ? course.flatLessons[idx - 1] : null;
  const nextLesson = idx < course.flatLessons.length - 1 ? course.flatLessons[idx + 1] : null;

  function toggleDone(forceVal?: boolean) {
    onUpdateState((prev) => ({
      ...prev,
      completedLessons: {
        ...prev.completedLessons,
        [lesson.slug]: typeof forceVal === "boolean" ? forceVal : !prev.completedLessons[lesson.slug],
      },
    }));
  }

  function toggleBookmark() {
    onUpdateState((prev) => ({
      ...prev,
      bookmarks: {
        ...prev.bookmarks,
        [lesson.slug]: !prev.bookmarks[lesson.slug],
      },
    }));
  }

  function saveNote(e: React.FormEvent) {
    e.preventDefault();
    onUpdateState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [lesson.slug]: noteInput },
    }));
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 1800);
  }

  function saveCustomYoutube(url: string, title: string, channel: string) {
    const parsed = parseYouTubeUrl(url);
    if (!parsed.embedUrl || !parsed.watchUrl) {
      setYtErr("Masukkan link YouTube yang valid (watch?v=... atau youtu.be/...)");
      return;
    }
    setYtErr(null);
    onUpdateState((prev) => ({
      ...prev,
      customYoutube: {
        ...prev.customYoutube,
        [lesson.slug]: {
          url: parsed.watchUrl!,
          embedUrl: parsed.embedUrl!,
          title: title.trim() || activeYtTitle,
          channel: channel.trim() || "YouTube Pilihanmu",
        },
      },
    }));
    setEditingYt(false);
  }

  const c = lesson.content;
  const enh = lesson.enhancement;

  return (
    <div className="space-y-4">
      {/* Top Action Strip */}
      <div className="surface-card flex flex-wrap items-center justify-between gap-2 p-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToCourse}
            className="btn-secondary h-9 min-h-0 px-2.5 text-xs"
            aria-label="Kembali ke kursus"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            className="btn-secondary h-9 min-h-0 px-3 text-xs"
          >
            <ListTree className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
            <span>
              Materi {idx + 1}/{course.lessonCount}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleBookmark}
            className="btn-secondary h-9 min-h-0 px-2.5 text-xs"
            style={
              isBookmarked
                ? { borderColor: "var(--accent-primary)", color: "var(--accent-primary)" }
                : undefined
            }
            aria-label="Simpan bookmark"
          >
            <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleDone()}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl px-3 text-xs font-bold cursor-pointer"
            style={
              isDone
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
            <CheckCircle2 className="h-4 w-4" />
            <span>{isDone ? "Selesai" : "Tandai Selesai"}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Syllabus Drawer */}
      {drawerOpen && (
        <div className="surface-card p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold">{course.title}</h2>
            <button type="button" onClick={() => setDrawerOpen(false)} className="btn-secondary h-8 w-8 min-h-0 p-0">
              <X className="h-4 w-4" />
            </button>
          </div>
          {course.modules.map((mod, mIdx) => (
            <div key={mod.title} className="space-y-1.5">
              <div className="font-mono text-[10px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                Modul {mIdx + 1}: {mod.title}
              </div>
              {mod.lessons.map((item) => {
                const cur = item.slug === lesson.slug;
                const done = Boolean(state.completedLessons[item.slug]);
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenLesson(item.slug);
                    }}
                    className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs cursor-pointer"
                    style={
                      cur
                        ? {
                            backgroundColor: "var(--accent-primary-soft)",
                            color: "var(--accent-primary)",
                            fontWeight: 700,
                          }
                        : { color: "var(--fg-secondary)" }
                    }
                  >
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--status-success)" }} />
                    ) : (
                      <Circle className="h-3.5 w-3.5 shrink-0 opacity-45" />
                    )}
                    <span className="truncate">{item.title}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {/* Title */}
      <header className="space-y-1.5 px-0.5">
        <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
          {lesson.moduleTitle}
        </div>
        <h1 className="text-xl font-extrabold leading-tight" style={{ color: "var(--fg-primary)" }}>
          {lesson.title}
        </h1>
        <p className="text-sm" style={{ color: "var(--fg-secondary)" }}>
          <InlineRichText text={lesson.summary} />
        </p>
      </header>

      {/* YouTube Player Card */}
      <section className="surface-card overflow-hidden">
        <div
          className="border-b px-4 py-3 space-y-2"
          style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
        >
          <div className="flex items-start gap-2">
            <PlaySquare className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                {activeYtTitle}
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: "var(--fg-muted)" }}>
                <strong>{activeYtChannel}</strong> · {lesson.youtubeDuration}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {activeWatch && (
              <a
                href={activeWatch}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary h-8 min-h-0 px-3 text-xs"
              >
                Buka App YouTube
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setEditingYt((v) => !v)}
              className="btn-secondary h-8 min-h-0 px-3 text-xs"
            >
              <Link2 className="h-3 w-3" />
              {editingYt ? "Batal" : "Ganti Video"}
            </button>
          </div>
        </div>

        {editingYt && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveCustomYoutube(ytUrlIn, ytTitleIn, "YouTube Pilihanmu");
            }}
            className="border-b p-3.5 space-y-2"
            style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
          >
            <input
              type="url"
              required
              value={ytUrlIn}
              onChange={(e) => setYtUrlIn(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="input-field font-mono text-xs"
            />
            <input
              value={ytTitleIn}
              onChange={(e) => setYtTitleIn(e.target.value)}
              placeholder="Judul video (opsional)"
              className="input-field text-xs"
            />
            {ytErr && (
              <p className="text-xs font-semibold" style={{ color: "var(--status-danger)" }}>
                {ytErr}
              </p>
            )}
            <button type="submit" className="btn-primary w-full h-9 text-xs">
              <Save className="h-3.5 w-3.5" />
              Simpan Video di HP
            </button>
          </form>
        )}

        {activeEmbed && (
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              src={activeEmbed}
              title={activeYtTitle}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        )}

        {/* 2026 Relevance Audit Box */}
        <div
          className="border-t px-4 py-3"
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
            className="flex w-full items-center justify-between gap-2 text-left cursor-pointer"
          >
            <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase">
              <ShieldCheck className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
              Catatan Update 2026
            </span>
            {auditOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {auditOpen && (
            <div className="mt-2 space-y-2 text-xs">
              <p style={{ color: "var(--fg-secondary)" }}>
                <InlineRichText text={course.audit2026.summary} />
              </p>
              {course.audit2026.updates2026.map((u, i) => (
                <div key={i} style={{ color: "var(--fg-primary)" }}>
                  • <InlineRichText text={u} />
                </div>
              ))}
              {course.audit2026.modernAlternative && (
                <button
                  type="button"
                  onClick={() =>
                    saveCustomYoutube(
                      course.audit2026.modernAlternative!.url,
                      course.audit2026.modernAlternative!.title,
                      course.audit2026.modernAlternative!.channel
                    )
                  }
                  className="btn-secondary h-8 min-h-0 px-3 text-xs mt-1"
                >
                  Putar Video Alternatif ({course.audit2026.modernAlternative.year})
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Plain-Indonesian Intuition + Mini Glossary */}
      {enh && (
        <section
          className="rounded-2xl border p-4 space-y-3"
          style={{
            backgroundColor: "var(--accent-primary-soft)",
            borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
          }}
        >
          <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: "var(--accent-primary)" }}>
            <MessageCircleHeart className="h-4 w-4 shrink-0" />
            <span>Pahami Logikanya Dulu</span>
          </div>
          <MarkdownProse content={enh.intuition} />
          {enh.miniGlossary.length > 0 && (
            <div
              className="rounded-xl border p-3 space-y-2"
              style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
            >
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <Lightbulb className="h-3.5 w-3.5" style={{ color: "var(--status-warning)" }} />
                <span>Kamus Mini</span>
              </div>
              {enh.miniGlossary.map((g) => (
                <div key={g.term} className="text-xs">
                  <span className="font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                    {g.term}:
                  </span>{" "}
                  <span style={{ color: "var(--fg-secondary)" }}>
                    <InlineRichText text={g.meaning} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Embedded Live Interactive Code Workbench (Offline HTML/CSS/JS + SQLite WASM!) */}
      {enh?.workbench && (
        <MobileCodeWorkbench
          config={enh.workbench}
          onPassed={() => {
            if (!isDone) toggleDone(true);
          }}
        />
      )}

      {/* Deep-Dive Tabs */}
      <section className="surface-card overflow-hidden">
        <div
          className="flex gap-1 border-b p-2 overflow-x-auto no-scrollbar"
          style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
        >
          {(
            [
              { id: "notes", label: "Penjelasan" },
              { id: "mistakes", label: "Jebakan & Tips" },
              { id: "code", label: "Kode & Sumber" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDetailTab(tab.id)}
              className="shrink-0 rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer"
              style={
                detailTab === tab.id
                  ? { backgroundColor: "var(--accent-primary)", color: "var(--accent-primary-fg)" }
                  : { color: "var(--fg-secondary)" }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 space-y-4">
          {detailTab === "notes" && (
            <>
              {enh?.deepNotes && <MarkdownProse content={enh.deepNotes} />}
              {c.mainExplanation && <MarkdownProse content={c.mainExplanation} />}
              {c.conceptBreakdown.length > 0 && (
                <div className="space-y-2">
                  {c.conceptBreakdown.map((b, i) => (
                    <div
                      key={i}
                      className="rounded-xl border p-3 text-xs space-y-1"
                      style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
                    >
                      <div className="font-bold" style={{ color: "var(--fg-primary)" }}>
                        <InlineRichText text={b.title} />
                      </div>
                      <div style={{ color: "var(--fg-secondary)" }}>
                        <InlineRichText text={b.detail} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {c.stepByStep.length > 0 && (
                <ol className="space-y-1.5 text-xs" style={{ color: "var(--fg-secondary)" }}>
                  {c.stepByStep.map((s, i) => (
                    <li key={i}>
                      <strong style={{ color: "var(--accent-primary)" }}>{i + 1}.</strong>{" "}
                      <InlineRichText text={s} />
                    </li>
                  ))}
                </ol>
              )}
            </>
          )}

          {detailTab === "mistakes" && (
            <div className="space-y-3">
              <div
                className="rounded-xl border p-3.5 space-y-1.5"
                style={{ backgroundColor: "var(--status-warning-soft)", borderColor: "var(--status-warning)" }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--status-warning)" }}>
                  <AlertTriangle className="h-4 w-4" />
                  Jebakan Umum
                </div>
                {c.commonMistakes.map((m, i) => (
                  <p key={i} className="text-xs">
                    • <InlineRichText text={m} />
                  </p>
                ))}
              </div>
              <div
                className="rounded-xl border p-3.5 space-y-1.5"
                style={{ backgroundColor: "var(--status-success-soft)", borderColor: "var(--status-success)" }}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: "var(--status-success)" }}>
                  <Sparkles className="h-4 w-4" />
                  Best Practices
                </div>
                {c.bestPractices.map((b, i) => (
                  <p key={i} className="text-xs">
                    • <InlineRichText text={b} />
                  </p>
                ))}
              </div>
            </div>
          )}

          {detailTab === "code" && (
            <div className="space-y-3">
              {c.codeExample?.code && (
                <div className="space-y-1.5">
                  <div className="font-mono text-[11px] font-bold" style={{ color: "var(--fg-muted)" }}>
                    {c.codeExample.filename}
                  </div>
                  <pre
                    className="overflow-x-auto rounded-xl border p-3 font-mono text-xs"
                    style={{ backgroundColor: "#0f172a", color: "#e2e8f0", borderColor: "var(--border-subtle)" }}
                  >
                    {c.codeExample.code}
                  </pre>
                  <p className="text-xs" style={{ color: "var(--fg-secondary)" }}>
                    <InlineRichText text={c.codeExample.explanation} />
                  </p>
                </div>
              )}

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <BookOpen className="h-3.5 w-3.5" style={{ color: "var(--accent-primary)" }} />
                  Referensi Resmi Terverifikasi
                </div>
                {lesson.sourceKeys.map((k) => {
                  const src = MOBILE_SOURCE_BY_KEY.get(k);
                  if (!src) return null;
                  return (
                    <a
                      key={k}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border px-3 py-2 text-xs"
                      style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
                    >
                      <span className="font-semibold truncate">{src.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" style={{ color: "var(--accent-primary)" }} />
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Personal Note Card */}
      <form onSubmit={saveNote} className="surface-card p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-extrabold">
            <NotebookPen className="h-4 w-4" style={{ color: "var(--accent-primary)" }} />
            Catatan Pribadi Lesson Ini
          </span>
          {noteSaved && (
            <span className="text-xs font-bold" style={{ color: "var(--status-success)" }}>
              Tersimpan di HP!
            </span>
          )}
        </div>
        <textarea
          value={noteInput}
          onChange={(e) => setNoteInput(e.target.value)}
          rows={3}
          placeholder="Tulis ringkasan atau pertanyaanmu di sini..."
          className="input-field text-xs"
        />
        <button type="submit" className="btn-secondary w-full h-9 text-xs">
          <Save className="h-3.5 w-3.5" />
          Simpan Catatan
        </button>
      </form>

      {/* Prev / Next Navigation */}
      <div className="grid grid-cols-2 gap-2.5 pt-1">
        {prevLesson ? (
          <button
            type="button"
            onClick={() => onOpenLesson(prevLesson.slug)}
            className="btn-secondary h-11 text-xs justify-start"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span className="truncate">{prevLesson.title}</span>
          </button>
        ) : (
          <div />
        )}
        {nextLesson ? (
          <button
            type="button"
            onClick={() => onOpenLesson(nextLesson.slug)}
            className="btn-primary h-11 text-xs justify-end"
          >
            <span className="truncate">{nextLesson.title}</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
        ) : (
          <button type="button" onClick={onBackToCourse} className="btn-primary h-11 text-xs">
            Selesai Kursus
          </button>
        )}
      </div>
    </div>
  );
}
