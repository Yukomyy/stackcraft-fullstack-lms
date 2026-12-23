"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  ExternalLink,
  FastForward,
  Github,
  Layers,
  LayoutGrid,
  Lightbulb,
  ListTree,
  MessageCircleHeart,
  NotebookPen,
  Play,
  PlaySquare,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Timer,
  X,
} from "lucide-react";
import {
  BEDAH_REACT19_CHAPTERS,
  BEDAH_REACT19_META,
  BEDAH_REACT19_MODULES,
  formatSecondsToTimestamp,
  parseTimestampToSeconds,
  type BedahChapter,
} from "@/db/bedah-full-course";
import { CodeBlock } from "@/components/CodeBlock";
import { FullstackCodeWorkbench } from "@/components/FullstackCodeWorkbench";
import { InlineRichText } from "@/components/MarkdownProse";

const STORAGE_KEY = "stackcraft_bedah_react19_v1";

export interface BedahProgressState {
  completedSlugs: string[];
  bookmarkedSlugs: string[];
  notes: Record<string, string>;
  savedTimestamps: Record<string, number>;
  lastChapterSlug: string;
  dailyHours: 1 | 2 | 4;
}

const DEFAULT_STATE: BedahProgressState = {
  completedSlugs: [],
  bookmarkedSlugs: [],
  notes: {},
  savedTimestamps: {},
  lastChapterSlug: BEDAH_REACT19_CHAPTERS[0].slug,
  dailyHours: 2,
};

export function loadBedahProgress(): BedahProgressState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<BedahProgressState>;
    return {
      completedSlugs: Array.isArray(parsed.completedSlugs) ? parsed.completedSlugs : [],
      bookmarkedSlugs: Array.isArray(parsed.bookmarkedSlugs) ? parsed.bookmarkedSlugs : [],
      notes: parsed.notes && typeof parsed.notes === "object" ? parsed.notes : {},
      savedTimestamps:
        parsed.savedTimestamps && typeof parsed.savedTimestamps === "object"
          ? parsed.savedTimestamps
          : {},
      lastChapterSlug:
        typeof parsed.lastChapterSlug === "string" &&
        BEDAH_REACT19_CHAPTERS.some((c) => c.slug === parsed.lastChapterSlug)
          ? parsed.lastChapterSlug
          : BEDAH_REACT19_CHAPTERS[0].slug,
      dailyHours: parsed.dailyHours === 1 || parsed.dailyHours === 4 ? parsed.dailyHours : 2,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveBedahProgress(next: BedahProgressState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota error
  }
}

export function BedahCourseWorkspace({ initialSlug }: { initialSlug?: string }) {
  const [state, setState] = useState<BedahProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [viewMode, setViewMode] = useState<"learn" | "overview">("learn");
  const [activeSlug, setActiveSlug] = useState<string>(
    initialSlug && BEDAH_REACT19_CHAPTERS.some((c) => c.slug === initialSlug)
      ? initialSlug
      : BEDAH_REACT19_CHAPTERS[0].slug
  );
  const [activePlaySeconds, setActivePlaySeconds] = useState<number>(0);
  const [resumeInput, setResumeInput] = useState<string>("");
  const [resumeFeedback, setResumeFeedback] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState<string>("");
  const [noteSavedMsg, setNoteSavedMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterMode, setFilterMode] = useState<"all" | "todo" | "done" | "bookmarked">("all");
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Hydrate persisted state once on mount
  useEffect(() => {
    const loaded = loadBedahProgress();
    setState(loaded);
    const chosenSlug =
      initialSlug && BEDAH_REACT19_CHAPTERS.some((c) => c.slug === initialSlug)
        ? initialSlug
        : loaded.lastChapterSlug;
    const chapter =
      BEDAH_REACT19_CHAPTERS.find((c) => c.slug === chosenSlug) ?? BEDAH_REACT19_CHAPTERS[0];
    setActiveSlug(chapter.slug);
    const savedSec = loaded.savedTimestamps[chapter.slug];
    const startSec = typeof savedSec === "number" ? savedSec : chapter.startSeconds;
    setActivePlaySeconds(startSec);
    setResumeInput(formatSecondsToTimestamp(startSec));
    setNoteDraft(loaded.notes[chapter.slug] ?? "");
    setHydrated(true);
  }, [initialSlug]);

  const activeIndex = useMemo(
    () => Math.max(0, BEDAH_REACT19_CHAPTERS.findIndex((c) => c.slug === activeSlug)),
    [activeSlug]
  );
  const activeChapter = BEDAH_REACT19_CHAPTERS[activeIndex] ?? BEDAH_REACT19_CHAPTERS[0];
  const activeModule =
    BEDAH_REACT19_MODULES.find((m) => m.id === activeChapter.moduleId) ?? BEDAH_REACT19_MODULES[0];
  const prevChapter = activeIndex > 0 ? BEDAH_REACT19_CHAPTERS[activeIndex - 1] : null;
  const nextChapter =
    activeIndex < BEDAH_REACT19_CHAPTERS.length - 1
      ? BEDAH_REACT19_CHAPTERS[activeIndex + 1]
      : null;

  function updateState(updater: (prev: BedahProgressState) => BedahProgressState) {
    setState((prev) => {
      const next = updater(prev);
      saveBedahProgress(next);
      return next;
    });
  }

  function selectChapter(chapter: BedahChapter, switchToLearn = true) {
    setActiveSlug(chapter.slug);
    const savedSec = state.savedTimestamps[chapter.slug];
    const startSec = typeof savedSec === "number" ? savedSec : chapter.startSeconds;
    setActivePlaySeconds(startSec);
    setResumeInput(formatSecondsToTimestamp(startSec));
    setResumeFeedback(null);
    setNoteDraft(state.notes[chapter.slug] ?? "");
    setNoteSavedMsg(null);
    setMobileDrawerOpen(false);
    if (switchToLearn) setViewMode("learn");
    updateState((prev) => ({ ...prev, lastChapterSlug: chapter.slug }));

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("bab", chapter.slug);
      window.history.replaceState({}, "", url.toString());
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function toggleComplete(slug: string, forceVal?: boolean) {
    updateState((prev) => {
      const has = prev.completedSlugs.includes(slug);
      const shouldAdd = typeof forceVal === "boolean" ? forceVal : !has;
      const nextCompleted = shouldAdd
        ? has
          ? prev.completedSlugs
          : [...prev.completedSlugs, slug]
        : prev.completedSlugs.filter((s) => s !== slug);
      return { ...prev, completedSlugs: nextCompleted };
    });
  }

  function toggleBookmark(slug: string) {
    updateState((prev) => {
      const has = prev.bookmarkedSlugs.includes(slug);
      return {
        ...prev,
        bookmarkedSlugs: has
          ? prev.bookmarkedSlugs.filter((s) => s !== slug)
          : [...prev.bookmarkedSlugs, slug],
      };
    });
  }

  function handleSaveResumeTimestamp(e: React.FormEvent) {
    e.preventDefault();
    const parsed = parseTimestampToSeconds(resumeInput);
    if (parsed === null || parsed < 0 || parsed > BEDAH_REACT19_META.totalSeconds) {
      setResumeFeedback("Format waktu tidak valid. Contoh: 14:25:10 atau 45:30.");
      return;
    }
    setActivePlaySeconds(parsed);
    setResumeInput(formatSecondsToTimestamp(parsed));
    updateState((prev) => ({
      ...prev,
      savedTimestamps: { ...prev.savedTimestamps, [activeChapter.slug]: parsed },
    }));
    setResumeFeedback(`Posisi ${formatSecondsToTimestamp(parsed)} disimpan & video dipindahkan!`);
  }

  function jumpToSeconds(sec: number) {
    setActivePlaySeconds(sec);
    setResumeInput(formatSecondsToTimestamp(sec));
    setResumeFeedback(`Loncat ke ${formatSecondsToTimestamp(sec)}.`);
  }

  function handleSaveNote(e: React.FormEvent) {
    e.preventDefault();
    updateState((prev) => ({
      ...prev,
      notes: { ...prev.notes, [activeChapter.slug]: noteDraft },
    }));
    setNoteSavedMsg("Catatan bab ini tersimpan di browser lokal.");
    setTimeout(() => setNoteSavedMsg(null), 2600);
  }

  // Stats & Pacing
  const completedSet = useMemo(() => new Set(state.completedSlugs), [state.completedSlugs]);
  const bookmarkedSet = useMemo(() => new Set(state.bookmarkedSlugs), [state.bookmarkedSlugs]);
  const completedCount = state.completedSlugs.length;
  const totalChapters = BEDAH_REACT19_CHAPTERS.length;
  const progressPercent = Math.round((completedCount / totalChapters) * 100);

  const completedMinutes = useMemo(
    () =>
      BEDAH_REACT19_CHAPTERS.filter((c) => completedSet.has(c.slug)).reduce(
        (sum, c) => sum + c.estimatedMinutes,
        0
      ),
    [completedSet]
  );
  const totalMinutes = useMemo(
    () => BEDAH_REACT19_CHAPTERS.reduce((sum, c) => sum + c.estimatedMinutes, 0),
    []
  );
  const remainingMinutes = Math.max(0, totalMinutes - completedMinutes);
  const estimatedDaysLeft =
    remainingMinutes === 0 ? 0 : Math.ceil(remainingMinutes / (state.dailyHours * 60));

  // Sub-jump checkpoints for long chapters (> 60 minutes)
  const subCheckpoints = useMemo(() => {
    const durationSec = activeChapter.endSeconds - activeChapter.startSeconds;
    const points: Array<{ label: string; sec: number }> = [
      { label: `Awal (${activeChapter.startLabel})`, sec: activeChapter.startSeconds },
    ];
    if (durationSec >= 3600) {
      const step = durationSec >= 14400 ? 3600 : 1800; // 1h steps for >=4h, 30m steps for 1-4h
      for (let offset = step; offset < durationSec - 600; offset += step) {
        const target = activeChapter.startSeconds + offset;
        const hrs = Math.floor(offset / 3600);
        const mins = Math.floor((offset % 3600) / 60);
        const offsetText = hrs > 0 && mins > 0 ? `+${hrs}j ${mins}m` : hrs > 0 ? `+${hrs} jam` : `+${mins} mnt`;
        points.push({ label: `${offsetText} (${formatSecondsToTimestamp(target)})`, sec: target });
      }
    }
    return points;
  }, [activeChapter]);

  // Filtered chapters for sidebar
  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BEDAH_REACT19_MODULES.map((mod) => {
      const chapters = BEDAH_REACT19_CHAPTERS.filter((ch) => {
        if (ch.moduleId !== mod.id) return false;
        if (filterMode === "done" && !completedSet.has(ch.slug)) return false;
        if (filterMode === "todo" && completedSet.has(ch.slug)) return false;
        if (filterMode === "bookmarked" && !bookmarkedSet.has(ch.slug)) return false;
        if (!q) return true;
        return (
          ch.title.toLowerCase().includes(q) ||
          ch.indonesianSubtitle.toLowerCase().includes(q) ||
          ch.startLabel.toLowerCase().includes(q) ||
          mod.title.toLowerCase().includes(q)
        );
      });
      return { mod, chapters };
    }).filter((entry) => entry.chapters.length > 0);
  }, [searchQuery, filterMode, completedSet, bookmarkedSet]);

  const isCompleted = completedSet.has(activeChapter.slug);
  const isBookmarked = bookmarkedSet.has(activeChapter.slug);
  const embedSrc = `https://www.youtube.com/embed/${BEDAH_REACT19_META.videoId}?start=${activePlaySeconds}&rel=0`;
  const youtubeAtTimestampUrl = `https://www.youtube.com/watch?v=${BEDAH_REACT19_META.videoId}&t=${activePlaySeconds}s`;

  const difficultyColor = (diff: BedahChapter["difficulty"]) =>
    diff === "Beginner"
      ? { bg: "var(--status-success-soft)", fg: "var(--status-success)" }
      : diff === "Intermediate"
      ? { bg: "var(--accent-primary-soft)", fg: "var(--accent-primary)" }
      : { bg: "var(--status-warning-soft)", fg: "var(--status-warning)" };

  const sidebarContent = (
    <div className="space-y-4">
      {/* Search + Filter */}
      <div className="space-y-2">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--fg-muted)" }}
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari bab: Hooks, Zustand, Testing..."
            className="input-field pl-9 text-xs h-9"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: "all", label: `Semua (${totalChapters})` },
              { id: "todo", label: `Belum (${totalChapters - completedCount})` },
              { id: "done", label: `Selesai (${completedCount})` },
              { id: "bookmarked", label: `Simpan (${state.bookmarkedSlugs.length})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilterMode(f.id)}
              className="rounded-lg border px-2 py-1 text-[11px] font-semibold cursor-pointer transition-colors"
              style={
                filterMode === f.id
                  ? {
                      backgroundColor: "var(--accent-primary-soft)",
                      borderColor: "var(--accent-primary)",
                      color: "var(--accent-primary)",
                    }
                  : {
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--fg-muted)",
                    }
              }
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* 6 Modules & 24 Chapters */}
      <div className="space-y-4 max-h-[calc(100vh-260px)] overflow-y-auto pr-1">
        {filteredModules.length === 0 ? (
          <p className="rounded-xl border border-dashed p-4 text-center text-xs" style={{ color: "var(--fg-muted)", borderColor: "var(--border-subtle)" }}>
            Tidak ada bab yang cocok dengan filter ini.
          </p>
        ) : (
          filteredModules.map(({ mod, chapters }) => {
            const modTotal = BEDAH_REACT19_CHAPTERS.filter((c) => c.moduleId === mod.id).length;
            const modDone = BEDAH_REACT19_CHAPTERS.filter(
              (c) => c.moduleId === mod.id && completedSet.has(c.slug)
            ).length;

            return (
              <div key={mod.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 px-1">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
                    {mod.badge} · {mod.title}
                  </div>
                  <span className="font-mono text-[10px] shrink-0" style={{ color: "var(--fg-muted)" }}>
                    {modDone}/{modTotal}
                  </span>
                </div>

                <ul className="space-y-1">
                  {chapters.map((ch) => {
                    const active = ch.slug === activeChapter.slug;
                    const done = completedSet.has(ch.slug);
                    const bm = bookmarkedSet.has(ch.slug);
                    return (
                      <li key={ch.slug}>
                        <button
                          type="button"
                          onClick={() => selectChapter(ch, true)}
                          className="flex w-full items-start gap-2.5 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer"
                          style={
                            active
                              ? {
                                  backgroundColor: "var(--accent-primary-soft)",
                                  borderColor: "var(--accent-primary)",
                                }
                              : {
                                  backgroundColor: "var(--bg-canvas)",
                                  borderColor: "var(--border-subtle)",
                                }
                          }
                        >
                          {done ? (
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: "var(--status-success)" }}
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="mt-0.5 h-4 w-4 shrink-0 opacity-45"
                              style={{ color: "var(--fg-muted)" }}
                              aria-hidden="true"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1.5">
                              <span
                                className="truncate text-xs font-bold"
                                style={{
                                  color: active ? "var(--accent-primary)" : "var(--fg-primary)",
                                }}
                              >
                                {String(ch.chapterNumber).padStart(2, "0")}. {ch.title}
                              </span>
                              {bm && (
                                <Bookmark
                                  className="h-3 w-3 shrink-0 fill-current"
                                  style={{ color: "var(--accent-primary)" }}
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                            <div
                              className="mt-0.5 flex items-center gap-2 font-mono text-[10px]"
                              style={{ color: "var(--fg-muted)" }}
                            >
                              <span>{ch.startLabel}</span>
                              <span>·</span>
                              <span>{ch.durationLabel}</span>
                            </div>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      {/* Top Studio Header + Live Progress + Pacing Calculator */}
      <section className="surface-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider">
              <span
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1"
                style={{
                  backgroundColor: "var(--accent-primary-soft)",
                  color: "var(--accent-primary)",
                }}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Bedah Full Course · 6 Modul · 24 Bab Asli
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-md px-2 py-1"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  color: "var(--fg-secondary)",
                }}
              >
                <PlaySquare className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                {BEDAH_REACT19_META.channel} · {BEDAH_REACT19_META.totalDurationLabel}
              </span>
              <span
                className="rounded-md px-2 py-1"
                style={{
                  backgroundColor: "var(--status-success-soft)",
                  color: "var(--status-success)",
                }}
              >
                Rilis {BEDAH_REACT19_META.publishedAt}
              </span>
            </div>

            <h1
              className="text-2xl font-extrabold tracking-tight sm:text-3xl"
              style={{ color: "var(--fg-primary)" }}
            >
              {BEDAH_REACT19_META.title}
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
              {BEDAH_REACT19_META.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={BEDAH_REACT19_META.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-9 px-3 text-xs"
            >
              <PlaySquare className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              Video Penuh YouTube
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
            <a
              href={BEDAH_REACT19_META.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-9 px-3 text-xs"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub HuXn
              <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Live Progress Strip + Pacing Switcher + View Mode Tabs */}
        <div
          className="flex flex-col gap-4 border-t pt-4 lg:flex-row lg:items-center lg:justify-between"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {/* Progress Bar */}
          <div className="flex-1 min-w-[240px] space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold" style={{ color: "var(--fg-primary)" }}>
                Progress Bedah:{" "}
                <span className="font-mono" style={{ color: "var(--accent-primary)" }}>
                  {hydrated ? completedCount : 0}/{totalChapters} Bab ({hydrated ? progressPercent : 0}%)
                </span>
              </span>
              <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                {(completedMinutes / 60).toFixed(1)} / {(totalMinutes / 60).toFixed(1)} jam ·{" "}
                {estimatedDaysLeft === 0
                  ? "Tamat 100%!"
                  : `~${estimatedDaysLeft} hari lagi (${state.dailyHours} jam/hari)`}
              </span>
            </div>
            <div
              className="h-2.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--bg-elevated)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${hydrated ? progressPercent : 0}%`,
                  backgroundColor: "var(--accent-primary)",
                }}
              />
            </div>
          </div>

          {/* Daily Pacing Pills + View Switch */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border p-1" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}>
              <span className="px-2 font-mono text-[10px] font-bold uppercase" style={{ color: "var(--fg-muted)" }}>
                Ritme:
              </span>
              {([1, 2, 4] as const).map((hrs) => (
                <button
                  key={hrs}
                  type="button"
                  onClick={() => updateState((prev) => ({ ...prev, dailyHours: hrs }))}
                  className="rounded-lg px-2 py-1 font-mono text-[11px] font-bold cursor-pointer transition-colors"
                  style={
                    state.dailyHours === hrs
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-fg)",
                        }
                      : { color: "var(--fg-secondary)" }
                  }
                >
                  {hrs}j/hari
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 rounded-xl border p-1" style={{ borderColor: "var(--border-subtle)", backgroundColor: "var(--bg-canvas)" }}>
              <button
                type="button"
                onClick={() => setViewMode("learn")}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors"
                style={
                  viewMode === "learn"
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-primary-fg)",
                      }
                    : { color: "var(--fg-secondary)" }
                }
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Ruang Belajar
              </button>
              <button
                type="button"
                onClick={() => setViewMode("overview")}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors"
                style={
                  viewMode === "overview"
                    ? {
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-primary-fg)",
                      }
                    : { color: "var(--fg-secondary)" }
                }
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                Peta 24 Bab
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================= */}
      {/* VIEW 1: PETA 24 BAB (6 MODUL OVERVIEW GRID)                   */}
      {/* ============================================================= */}
      {viewMode === "overview" ? (
        <div className="space-y-8">
          {BEDAH_REACT19_MODULES.map((mod) => {
            const modChapters = BEDAH_REACT19_CHAPTERS.filter((c) => c.moduleId === mod.id);
            const modDone = modChapters.filter((c) => completedSet.has(c.slug)).length;

            return (
              <section key={mod.id} className="space-y-4">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase">
                      <span style={{ color: "var(--accent-primary)" }}>{mod.badge}</span>
                      <span style={{ color: "var(--fg-muted)" }}>·</span>
                      <span style={{ color: "var(--fg-muted)" }}>{mod.rangeLabel}</span>
                      <span style={{ color: "var(--fg-muted)" }}>·</span>
                      <span style={{ color: "var(--fg-muted)" }}>{mod.durationLabel}</span>
                    </div>
                    <h2 className="mt-1 text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
                      {mod.title}
                    </h2>
                    <p className="text-sm" style={{ color: "var(--fg-secondary)" }}>
                      {mod.description}
                    </p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1.5 self-start rounded-lg border px-3 py-1 font-mono text-xs font-bold sm:self-auto"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--fg-primary)",
                    }}
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5"
                      style={{ color: modDone === modChapters.length ? "var(--status-success)" : "var(--accent-primary)" }}
                      aria-hidden="true"
                    />
                    {modDone}/{modChapters.length} Bab Selesai
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {modChapters.map((ch) => {
                    const done = completedSet.has(ch.slug);
                    const isCurrent = ch.slug === activeChapter.slug;
                    const diffStyle = difficultyColor(ch.difficulty);

                    return (
                      <article
                        key={ch.slug}
                        className="surface-card flex flex-col justify-between p-5 transition-colors hover:border-[var(--accent-primary)]"
                        style={
                          isCurrent
                            ? { borderColor: "var(--accent-primary)" }
                            : done
                            ? { borderColor: "color-mix(in srgb, var(--status-success) 45%, transparent)" }
                            : undefined
                        }
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                              style={{
                                backgroundColor: "var(--bg-elevated)",
                                color: "var(--fg-primary)",
                              }}
                            >
                              BAB {String(ch.chapterNumber).padStart(2, "0")} · {ch.startLabel}
                            </span>
                            <span
                              className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
                              style={{ backgroundColor: diffStyle.bg, color: diffStyle.fg }}
                            >
                              {ch.difficulty}
                            </span>
                          </div>

                          <div>
                            <h3 className="text-base font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                              {ch.title}
                            </h3>
                            <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                              <InlineRichText text={ch.indonesianSubtitle} />
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              {ch.durationLabel}
                            </span>
                            <span>·</span>
                            <span>{ch.studySessions}</span>
                          </div>
                        </div>

                        <div
                          className="mt-4 flex items-center justify-between gap-2 border-t pt-3.5"
                          style={{ borderColor: "var(--border-subtle)" }}
                        >
                          <button
                            type="button"
                            onClick={() => toggleComplete(ch.slug)}
                            className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                            style={
                              done
                                ? {
                                    backgroundColor: "var(--status-success-soft)",
                                    borderColor: "var(--status-success)",
                                    color: "var(--status-success)",
                                  }
                                : {
                                    backgroundColor: "var(--bg-canvas)",
                                    borderColor: "var(--border-subtle)",
                                    color: "var(--fg-muted)",
                                  }
                            }
                          >
                            {done ? (
                              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            {done ? "Selesai" : "Tandai"}
                          </button>

                          <button
                            type="button"
                            onClick={() => selectChapter(ch, true)}
                            className="btn-primary h-9 px-3.5 text-xs"
                          >
                            Tonton &amp; Bedah
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        /* ============================================================= */
        /* VIEW 2: RUANG BELAJAR & VIDEO (SPLIT SIDEBAR + CHAPTER STAGE) */
        /* ============================================================= */
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Mobile Syllabus Trigger */}
          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              className="btn-secondary w-full justify-between px-4 text-xs"
            >
              <span className="inline-flex items-center gap-2">
                <ListTree className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                Daftar 24 Bab ({completedCount}/{totalChapters} selesai)
              </span>
              <span className="font-mono text-[11px]" style={{ color: "var(--accent-primary)" }}>
                Bab {activeChapter.chapterNumber} ▾
              </span>
            </button>
          </div>

          {/* Mobile Drawer */}
          {mobileDrawerOpen && (
            <div
              className="fixed inset-0 z-50 flex bg-black/55 lg:hidden"
              onClick={() => setMobileDrawerOpen(false)}
            >
              <div
                className="h-full w-[88%] max-w-sm overflow-y-auto p-4 space-y-4"
                style={{ backgroundColor: "var(--bg-surface)" }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
                  <span className="text-sm font-extrabold">Daftar 6 Modul · 24 Bab</span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border cursor-pointer"
                    style={{ borderColor: "var(--border-subtle)" }}
                    aria-label="Tutup daftar bab"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {sidebarContent}
              </div>
            </div>
          )}

          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20">
            <div className="surface-card p-4">{sidebarContent}</div>
          </aside>

          {/* Right Main Chapter Learning Workspace */}
          <main className="lg:col-span-8 xl:col-span-9 space-y-6 min-w-0">
            {/* Chapter Header + Complete/Bookmark Actions */}
            <section className="surface-card p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold">
                  <span
                    className="rounded-md px-2.5 py-1 uppercase"
                    style={{
                      backgroundColor: "var(--accent-primary-soft)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {activeModule.badge} · Bab {activeChapter.chapterNumber} dari {totalChapters}
                  </span>
                  <span
                    className="rounded-md px-2 py-1"
                    style={{
                      backgroundColor: difficultyColor(activeChapter.difficulty).bg,
                      color: difficultyColor(activeChapter.difficulty).fg,
                    }}
                  >
                    {activeChapter.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1" style={{ color: "var(--fg-muted)" }}>
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {activeChapter.startLabel} – {activeChapter.endLabel} ({activeChapter.durationLabel})
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeChapter.slug)}
                    className="btn-secondary h-9 px-3 text-xs"
                    style={
                      isBookmarked
                        ? {
                            borderColor: "var(--accent-primary)",
                            color: "var(--accent-primary)",
                            backgroundColor: "var(--accent-primary-soft)",
                          }
                        : undefined
                    }
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${isBookmarked ? "fill-current" : ""}`}
                      aria-hidden="true"
                    />
                    {isBookmarked ? "Disimpan" : "Simpan"}
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleComplete(activeChapter.slug)}
                    className={isCompleted ? "btn-secondary h-9 px-3.5 text-xs" : "btn-primary h-9 px-3.5 text-xs"}
                    style={
                      isCompleted
                        ? {
                            backgroundColor: "var(--status-success-soft)",
                            borderColor: "var(--status-success)",
                            color: "var(--status-success)",
                          }
                        : undefined
                    }
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {isCompleted ? "Bab Selesai" : "Tandai Selesai"}
                  </button>
                </div>
              </div>

              <div>
                <h2
                  className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                  style={{ color: "var(--fg-primary)" }}
                >
                  {String(activeChapter.chapterNumber).padStart(2, "0")}. {activeChapter.title}
                </h2>
                <p className="mt-1 text-sm sm:text-base" style={{ color: "var(--fg-secondary)" }}>
                  <InlineRichText text={activeChapter.indonesianSubtitle} />
                </p>
              </div>

              {/* YouTube Video Embed Directly at Chapter Start Timestamp */}
              <div className="overflow-hidden rounded-2xl border bg-slate-950" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="aspect-video w-full">
                  <iframe
                    key={`${activeChapter.slug}-${activePlaySeconds}`}
                    src={embedSrc}
                    title={`${activeChapter.title} — ${BEDAH_REACT19_META.title}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>

                {/* Smart Timestamp Controls Bar */}
                <div
                  className="flex flex-col gap-3 border-t p-3.5 sm:p-4"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                        <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                        Mulai di {formatSecondsToTimestamp(activePlaySeconds)}
                      </span>
                      <span style={{ color: "var(--fg-muted)" }}>·</span>
                      <span style={{ color: "var(--fg-secondary)" }}>
                        Saran ritme: <strong>{activeChapter.studySessions}</strong>
                      </span>
                    </div>

                    <a
                      href={youtubeAtTimestampUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold hover:bg-[var(--bg-surface)]"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--fg-primary)",
                      }}
                    >
                      <PlaySquare className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                      Buka di YouTube ({formatSecondsToTimestamp(activePlaySeconds)})
                      <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </a>
                  </div>

                  {/* Quick Sub-Checkpoints for Long Chapters */}
                  {subCheckpoints.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold mr-1" style={{ color: "var(--fg-muted)" }}>
                        <FastForward className="h-3 w-3" aria-hidden="true" />
                        Lompat cepat:
                      </span>
                      {subCheckpoints.map((pt) => (
                        <button
                          key={pt.sec}
                          type="button"
                          onClick={() => jumpToSeconds(pt.sec)}
                          className="rounded-lg border px-2 py-1 font-mono text-[11px] font-semibold cursor-pointer transition-colors"
                          style={
                            activePlaySeconds === pt.sec
                              ? {
                                  backgroundColor: "var(--accent-primary)",
                                  borderColor: "var(--accent-primary)",
                                  color: "var(--accent-primary-fg)",
                                }
                              : {
                                  backgroundColor: "var(--bg-surface)",
                                  borderColor: "var(--border-subtle)",
                                  color: "var(--fg-secondary)",
                                }
                          }
                        >
                          {pt.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Save Exact Resume Timestamp */}
                  <form onSubmit={handleSaveResumeTimestamp} className="flex flex-wrap items-center gap-2">
                    <label htmlFor="resume-ts" className="text-xs font-semibold" style={{ color: "var(--fg-secondary)" }}>
                      Menit terakhir saya:
                    </label>
                    <input
                      id="resume-ts"
                      type="text"
                      value={resumeInput}
                      onChange={(e) => setResumeInput(e.target.value)}
                      placeholder="misal 14:25:10"
                      className="input-field h-8 w-32 font-mono text-xs"
                    />
                    <button type="submit" className="btn-secondary h-8 min-h-0 px-3 text-xs">
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      Simpan &amp; Loncat
                    </button>
                    {resumeFeedback && (
                      <span className="text-xs font-semibold" style={{ color: "var(--accent-primary)" }}>
                        {resumeFeedback}
                      </span>
                    )}
                  </form>
                </div>
              </div>
            </section>

            {/* Target + Intuition + 2026 Relevance Audit */}
            <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div
                className="rounded-2xl border p-5 space-y-2.5"
                style={{
                  backgroundColor: "var(--accent-primary-soft)",
                  borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                }}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                  <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                  Pahami Logikanya Dulu
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-primary)" }}>
                  <InlineRichText text={activeChapter.intuition} />
                </p>
              </div>

              <div className="surface-card p-5 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase" style={{ color: "var(--status-success)" }}>
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Audit Relevansi 2026 &amp; Target Bab
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-primary)" }}>
                  <strong>Target:</strong> <InlineRichText text={activeChapter.learningGoal} />
                </p>
                <p
                  className="rounded-xl border p-3 text-xs leading-relaxed"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-secondary)",
                  }}
                >
                  <InlineRichText text={activeChapter.relevance2026} />
                </p>
              </div>
            </section>

            {/* Key Points + Common Mistakes + Mini Glossary */}
            <section className="surface-card p-5 sm:p-6 space-y-6">
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 text-base font-extrabold" style={{ color: "var(--fg-primary)" }}>
                  <Sparkles className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                  Poin Kunci &amp; Checklist Praktik Bab Ini
                </h3>
                <ul className="space-y-2">
                  {activeChapter.keyPoints.map((pt, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border p-3 text-sm leading-relaxed"
                      style={{
                        backgroundColor: "var(--bg-canvas)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--fg-secondary)",
                      }}
                    >
                      <span
                        className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold"
                        style={{
                          backgroundColor: "var(--accent-primary-soft)",
                          color: "var(--accent-primary)",
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span>
                        <InlineRichText text={pt} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Mini Glossary */}
              <div className="space-y-2.5">
                <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase font-mono" style={{ color: "var(--fg-muted)" }}>
                  <Lightbulb className="h-4 w-4" style={{ color: "var(--status-warning)" }} aria-hidden="true" />
                  Kamus Mini Istilah Bab Ini
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeChapter.miniGlossary.map((g) => (
                    <div
                      key={g.term}
                      className="rounded-xl border p-3.5"
                      style={{
                        backgroundColor: "var(--bg-canvas)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div className="font-mono text-xs font-extrabold" style={{ color: "var(--accent-primary)" }}>
                        {g.term}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                        <InlineRichText text={g.meaning} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Common Mistakes */}
              <div
                className="rounded-xl border p-4 space-y-2"
                style={{
                  backgroundColor: "var(--status-warning-soft)",
                  borderColor: "color-mix(in srgb, var(--status-warning) 30%, transparent)",
                }}
              >
                <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase" style={{ color: "var(--status-warning)" }}>
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Kesalahan Umum yang Sering Terjadi
                </div>
                <ul className="space-y-1 text-xs leading-relaxed" style={{ color: "var(--fg-primary)" }}>
                  {activeChapter.commonMistakes.map((m, idx) => (
                    <li key={idx}>
                      • <InlineRichText text={m} />
                    </li>
                  ))}
                </ul>
              </div>

              {/* Reference Code Example */}
              <div className="space-y-2">
                <h3 className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                  Contoh Kode Inti ({activeChapter.codeExample.filename})
                </h3>
                <CodeBlock
                  code={activeChapter.codeExample.code}
                  language={activeChapter.codeExample.language}
                  filename={activeChapter.codeExample.filename}
                />
              </div>
            </section>

            {/* Live Interactive Code Workbench */}
            <FullstackCodeWorkbench
              config={activeChapter.workbench}
              onPassed={() => {
                if (!completedSet.has(activeChapter.slug)) {
                  toggleComplete(activeChapter.slug, true);
                }
              }}
            />

            {/* Personal Notes + Official Docs */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <form
                onSubmit={handleSaveNote}
                className="surface-card p-5 space-y-3 md:col-span-8"
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="bedah-note"
                    className="flex items-center gap-2 text-sm font-extrabold"
                    style={{ color: "var(--fg-primary)" }}
                  >
                    <NotebookPen className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                    Catatan Pribadi Bab {activeChapter.chapterNumber}
                  </label>
                  {noteSavedMsg && (
                    <span className="text-xs font-semibold" style={{ color: "var(--status-success)" }}>
                      {noteSavedMsg}
                    </span>
                  )}
                </div>
                <textarea
                  id="bedah-note"
                  rows={4}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Tulis rangkuman versimu sendiri, kode penting, atau pertanyaan yang mau dicek lagi..."
                  className="input-field w-full text-sm"
                />
                <div className="flex justify-end">
                  <button type="submit" className="btn-primary h-9 px-4 text-xs">
                    <Save className="h-3.5 w-3.5" aria-hidden="true" />
                    Simpan Catatan Bab
                  </button>
                </div>
              </form>

              <div className="surface-card p-5 space-y-3 md:col-span-4">
                <h3 className="flex items-center gap-2 text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                  <BookOpen className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                  Dokumentasi Resmi
                </h3>
                <ul className="space-y-2">
                  {activeChapter.officialDocs.map((doc) => (
                    <li key={doc.url}>
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)]"
                        style={{
                          backgroundColor: "var(--bg-canvas)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--fg-primary)",
                        }}
                      >
                        <span className="truncate">{doc.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Bottom Previous / Next Chapter Navigation */}
            <nav
              aria-label="Navigasi antar bab"
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
            >
              {prevChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(prevChapter, true)}
                  className="btn-secondary justify-start px-4 py-3 text-left text-xs"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase opacity-70">Bab Sebelumnya</div>
                    <div className="truncate font-bold">
                      {String(prevChapter.chapterNumber).padStart(2, "0")}. {prevChapter.title}
                    </div>
                  </div>
                </button>
              ) : (
                <div />
              )}

              {nextChapter ? (
                <button
                  type="button"
                  onClick={() => selectChapter(nextChapter, true)}
                  className="btn-primary justify-end px-4 py-3 text-right text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase opacity-80">Bab Berikutnya</div>
                    <div className="truncate font-bold">
                      {String(nextChapter.chapterNumber).padStart(2, "0")}. {nextChapter.title}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setViewMode("overview")}
                  className="btn-primary px-4 py-3 text-xs"
                >
                  Lihat Peta 24 Bab Selesai
                  <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </nav>
          </main>
        </div>
      )}
    </div>
  );
}
