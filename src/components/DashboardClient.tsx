"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Clock,
  Compass,
  Layers,
  NotebookPen,
  PlayCircle,
  Plus,
  Trash2,
} from "lucide-react";
import type { AuthUser, CourseCardItem, LearningPathSummary } from "@/types/lms";
import {
  FullStackVisualRoadmap,
  type RoadmapCourseProgress,
} from "@/components/FullStackVisualRoadmap";
import { BEDAH_REACT19_CHAPTERS } from "@/db/bedah-full-course";
import { loadBedahProgress } from "@/components/BedahCourseWorkspace";

interface DashboardProps {
  user: AuthUser;
  progressByCourse: Record<string, RoadmapCourseProgress>;
  totalLessons: number;
  data: {
    dailyGoalMinutes: number;
    activePath: LearningPathSummary | null;
    allPaths: Array<{ id: number; title: string; slug: string }>;
    continueTarget: {
      courseSlug: string;
      courseTitle: string;
      lessonSlug: string;
      lessonTitle: string;
    } | null;
    enrolledCourses: CourseCardItem[];
    stats: {
      enrolledCount: number;
      completedLessons: number;
      completedMinutes: number;
      bookmarksCount: number;
      notesCount: number;
      quizAttempts: number;
      quizzesPassed: number;
    };
    bookmarks: Array<{
      id: number;
      lessonId: number;
      lessonTitle: string;
      lessonSlug: string;
      courseTitle: string;
      courseSlug: string;
      createdAt: string;
    }>;
    notes: Array<{
      id: number;
      lessonId: number;
      content: string;
      updatedAt: string;
      lessonTitle: string;
      lessonSlug: string;
      courseTitle: string;
      courseSlug: string;
    }>;
    recentActivity: Array<{
      id: number;
      lessonTitle: string;
      lessonSlug: string;
      courseTitle: string;
      courseSlug: string;
      visitedAt: string;
    }>;
    goals: Array<{
      id: number;
      title: string;
      targetDate: string | null;
      completed: boolean;
    }>;
  };
}

export function DashboardClient({
  user,
  data,
  progressByCourse,
  totalLessons,
}: DashboardProps) {
  const router = useRouter();
  const [goalMinutes, setGoalMinutes] = useState(data.dailyGoalMinutes);
  const [activePathId, setActivePathId] = useState<number>(data.activePath?.id ?? 0);
  const [newGoalTitle, setNewGoalTitle] = useState("");
  const [newGoalDate, setNewGoalDate] = useState("");
  const [savingPref, setSavingPref] = useState(false);
  const [prefSavedMsg, setPrefSavedMsg] = useState<string | null>(null);
  const [bedahDoneCount, setBedahDoneCount] = useState(0);
  const [bedahLastSlug, setBedahLastSlug] = useState(BEDAH_REACT19_CHAPTERS[0].slug);

  useEffect(() => {
    const bp = loadBedahProgress();
    setBedahDoneCount(bp.completedSlugs.length);
    setBedahLastSlug(bp.lastChapterSlug);
  }, []);

  async function savePreferences(nextMinutes: number, nextPathId: number) {
    setSavingPref(true);
    setPrefSavedMsg(null);
    try {
      await fetch("/api/auth/me", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dailyGoalMinutes: nextMinutes, activePathId: nextPathId }),
      });
      setPrefSavedMsg("Preferensi belajar disimpan.");
      router.refresh();
    } finally {
      setSavingPref(false);
    }
  }

  async function addGoal(e: React.FormEvent) {
    e.preventDefault();
    if (newGoalTitle.trim().length < 3) return;
    await fetch("/api/goals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newGoalTitle, targetDate: newGoalDate }),
    });
    setNewGoalTitle("");
    setNewGoalDate("");
    router.refresh();
  }

  async function toggleGoal(id: number, completed: boolean) {
    await fetch("/api/goals", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completed }),
    });
    router.refresh();
  }

  async function removeGoal(id: number) {
    await fetch(`/api/goals?id=${id}`, { method: "DELETE" });
    router.refresh();
  }

  async function removeNote(noteId: number) {
    await fetch(`/api/learn/notes?id=${noteId}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Welcome & Continue Learning Banner */}
      <section className="surface-card p-6 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
            Ruang Belajar Pribadi · Tanpa Login
          </p>
          <h1 className="mt-1 text-2xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
            Progress Belajar Fullstack Kamu
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
            Target harian aktif:{" "}
            <strong className="font-mono text-[var(--color-heading)]">
              {goalMinutes} menit/hari
            </strong>{" "}
            — fokus tuntaskan 1 lesson atau 1 milestone kecil hari ini.
          </p>
        </div>

        {data.continueTarget ? (
          <div className="rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-soft)] p-4 sm:min-w-[320px]">
            <p className="font-mono text-[11px] uppercase text-[var(--color-accent)]">
              Lanjutkan Belajar
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--color-heading)] truncate">
              {data.continueTarget.courseTitle}
            </p>
            <p className="text-xs text-[var(--color-muted-foreground)] truncate">
              {data.continueTarget.lessonTitle}
            </p>
            <Link
              href={`/learn/${data.continueTarget.courseSlug}/${data.continueTarget.lessonSlug}`}
              className="btn-primary mt-3 w-full h-9 text-xs"
            >
              <PlayCircle className="h-4 w-4" aria-hidden="true" />
              Buka Learning Player
            </Link>
          </div>
        ) : (
          <Link href="/courses" className="btn-primary shrink-0">
            Pilih Kursus Pertama
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </section>

      {/* Bedah Full Course Spotlight Card (50+ Hours React 19) */}
      <section className="surface-card p-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3.5 min-w-0">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
            style={{
              backgroundColor: "var(--accent-primary-soft)",
              color: "var(--accent-primary)",
            }}
          >
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase">
              <span style={{ color: "var(--accent-primary)" }}>Bedah Full Course · HuXn WebDev</span>
              <span style={{ color: "var(--fg-muted)" }}>·</span>
              <span style={{ color: "var(--fg-muted)" }}>
                {bedahDoneCount}/{BEDAH_REACT19_CHAPTERS.length} Bab Selesai (50+ Jam)
              </span>
            </div>
            <h2 className="mt-0.5 text-base font-extrabold truncate" style={{ color: "var(--fg-primary)" }}>
              50+ Hours React.js 19 Monster Class — Pecah 6 Modul &amp; 24 Bab
            </h2>
            <p className="text-xs" style={{ color: "var(--fg-secondary)" }}>
              Lanjut tonton langsung di timestamp bab terakhir lengkap dengan intuisi, Live Workbench, dan pelacak menit terakhir.
            </p>
          </div>
        </div>

        <Link
          href={`/bedah-course?bab=${bedahLastSlug}`}
          className="btn-primary h-10 shrink-0 px-4 text-xs"
        >
          Buka Bedah Full Course
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </section>

      {/* Interactive Visual Fullstack Roadmap at Top of Dashboard */}
      <FullStackVisualRoadmap
        progressByCourse={progressByCourse}
        totalLessons={totalLessons}
        completedLessons={data.stats.completedLessons}
        headingTitle="Peta Visual Roadmap Fullstack & Progress Live Kamu"
      />

      {/* Actionable Real KPI Strip */}
      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="surface-card p-4">
          <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
            Kursus Diikuti
          </dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
            {data.stats.enrolledCount}
          </dd>
        </div>
        <div className="surface-card p-4">
          <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
            Lesson Selesai
          </dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-success)]">
            {data.stats.completedLessons}
            <span className="ml-1.5 text-xs font-normal text-[var(--color-muted-foreground)]">
              ({data.stats.completedMinutes} mnt)
            </span>
          </dd>
        </div>
        <div className="surface-card p-4">
          <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
            Kuis Lulus / Coba
          </dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
            {data.stats.quizzesPassed} / {data.stats.quizAttempts}
          </dd>
        </div>
        <div className="surface-card p-4">
          <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
            Catatan & Bookmark
          </dt>
          <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
            {data.stats.notesCount} · {data.stats.bookmarksCount}
          </dd>
        </div>
      </dl>

      {/* Main 2-Column Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Enrolled Courses + Active Learning Path + Notes */}
        <div className="lg:col-span-2 space-y-6">
          {/* Enrolled Courses */}
          <section className="surface-card p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-semibold text-[var(--color-heading)]">
                Kursus yang Sedang Diikuti
              </h2>
              <Link href="/courses" className="text-xs font-semibold text-[var(--color-accent)] hover:underline">
                + Tambah Kursus
              </Link>
            </div>

            {data.enrolledCourses.length === 0 ? (
              <div className="mt-4 rounded-lg border border-dashed border-[var(--color-border)] p-6 text-center">
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Kamu belum mendaftar kursus apa pun.
                </p>
                <Link href="/courses" className="btn-primary mt-3 h-9 text-xs">
                  Jelajahi Katalog Kursus
                </Link>
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-[var(--color-border)]">
                {data.enrolledCourses.map((course) => (
                  <li key={course.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                          Track {String(course.trackNumber).padStart(2, "0")} · {course.categoryName}
                        </p>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="text-sm font-semibold text-[var(--color-heading)] hover:text-[var(--color-accent)]"
                        >
                          {course.title}
                        </Link>
                        <div className="mt-2 flex items-center gap-3">
                          <div className="h-2 w-40 overflow-hidden rounded-full bg-[var(--color-border)]">
                            <div
                              className="h-full bg-[var(--color-accent)]"
                              style={{ width: `${course.progressPercent ?? 0}%` }}
                            />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[var(--color-muted-foreground)]">
                            {course.progressPercent ?? 0}% ({course.completedLessons ?? 0}/
                            {course.lessonCount} lesson)
                          </span>
                        </div>
                      </div>
                      {course.firstLessonSlug && (
                        <Link
                          href={`/learn/${course.slug}/${course.firstLessonSlug}`}
                          className="btn-secondary h-9 text-xs shrink-0"
                        >
                          Buka Materi
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Personal Notes */}
          <section className="surface-card p-6">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-heading)]">
              <NotebookPen className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              Catatan Pribadi Tersimpan
            </h2>
            {data.notes.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--color-muted-foreground)]">
                Belum ada catatan. Tulis ringkasan pribadimu langsung di panel Notes pada halaman
                Learning Player.
              </p>
            ) : (
              <ul className="mt-4 space-y-3">
                {data.notes.map((n) => (
                  <li
                    key={n.id}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/learn/${n.courseSlug}/${n.lessonSlug}`}
                          className="text-sm font-semibold text-[var(--color-accent)] hover:underline"
                        >
                          {n.lessonTitle}
                        </Link>
                        <p className="text-xs text-[var(--color-muted-foreground)]">
                          {n.courseTitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeNote(n.id)}
                        aria-label={`Hapus catatan ${n.lessonTitle}`}
                        className="rounded p-1.5 text-[var(--color-muted-foreground)] hover:bg-[var(--color-destructive-soft)] hover:text-[var(--color-destructive)] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--color-foreground)]">
                      {n.content}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        {/* Right Sidebar Column: Path & Study Rhythm + Goals + Bookmarks + History */}
        <div className="space-y-6">
          {/* Active Learning Path & Daily Rhythm */}
          <section className="surface-card p-5 space-y-4">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[var(--color-heading)]">
              <Compass className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              Roadmap Aktif & Target Harian
            </h2>

            <div className="space-y-3">
              <div>
                <label
                  htmlFor="dash-path"
                  className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
                >
                  Learning Path Utama
                </label>
                <select
                  id="dash-path"
                  value={activePathId}
                  onChange={(e) => {
                    const nextId = Number(e.target.value);
                    setActivePathId(nextId);
                    void savePreferences(goalMinutes, nextId);
                  }}
                  disabled={savingPref}
                  className="input-field"
                >
                  {data.allPaths.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="dash-goal-min"
                  className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
                >
                  Durasi Belajar / Hari
                </label>
                <select
                  id="dash-goal-min"
                  value={goalMinutes}
                  onChange={(e) => {
                    const nextMin = Number(e.target.value);
                    setGoalMinutes(nextMin);
                    void savePreferences(nextMin, activePathId);
                  }}
                  disabled={savingPref}
                  className="input-field"
                >
                  <option value={60}>60 menit (1 jam — hari sibuk)</option>
                  <option value={90}>90 menit (1,5 jam — konsisten)</option>
                  <option value={120}>120 menit (2 jam — intensif)</option>
                  <option value={240}>240 menit (4 jam — fokus penuh)</option>
                </select>
              </div>

              {prefSavedMsg && (
                <p role="status" className="text-xs text-[var(--color-success)]">
                  {prefSavedMsg}
                </p>
              )}

              {data.activePath && (
                <Link
                  href={`/learning-paths/${data.activePath.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                >
                  Buka urutan {data.activePath.title}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          </section>

          {/* Learning Goals Checklist */}
          <section className="surface-card p-5 space-y-3">
            <h2 className="text-base font-semibold text-[var(--color-heading)]">
              Target Belajar Pribadi
            </h2>
            <form onSubmit={addGoal} className="space-y-2">
              <label htmlFor="new-goal-input" className="sr-only">
                Tambah target belajar
              </label>
              <input
                id="new-goal-input"
                type="text"
                value={newGoalTitle}
                onChange={(e) => setNewGoalTitle(e.target.value)}
                placeholder="Contoh: Tuntaskan modul Async JS minggu ini"
                className="input-field text-xs"
              />
              <div className="flex gap-2">
                <input
                  aria-label="Tanggal target"
                  type="date"
                  value={newGoalDate}
                  onChange={(e) => setNewGoalDate(e.target.value)}
                  className="input-field text-xs flex-1"
                />
                <button type="submit" className="btn-primary h-10 px-3 text-xs shrink-0">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Tambah
                </button>
              </div>
            </form>

            <ul className="space-y-2 pt-1">
              {data.goals.map((g) => (
                <li
                  key={g.id}
                  className="flex items-start gap-2 rounded-md border border-[var(--color-border)] p-2.5 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleGoal(g.id, !g.completed)}
                    aria-label={g.completed ? "Tandai belum selesai" : "Tandai selesai"}
                    className="mt-0.5 shrink-0 cursor-pointer text-[var(--color-accent)]"
                  >
                    {g.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4 text-[var(--color-muted-foreground)]" aria-hidden="true" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <p
                      className={
                        g.completed
                          ? "line-through text-[var(--color-muted-foreground)]"
                          : "text-[var(--color-heading)]"
                      }
                    >
                      {g.title}
                    </p>
                    {g.targetDate && (
                      <p className="mt-0.5 font-mono text-[10px] text-[var(--color-muted-foreground)]">
                        Target: {g.targetDate}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeGoal(g.id)}
                    aria-label="Hapus target"
                    className="text-[var(--color-muted-foreground)] hover:text-[var(--color-destructive)] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Saved Bookmarks */}
          <section className="surface-card p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[var(--color-heading)]">
              <Bookmark className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
              Lesson Tersimpan (Bookmark)
            </h2>
            {data.bookmarks.length === 0 ? (
              <p className="text-xs text-[var(--color-muted-foreground)]">
                Belum ada lesson di-bookmark.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {data.bookmarks.map((b) => (
                  <li key={b.id} className="border-b border-[var(--color-border)] pb-2 last:border-0 last:pb-0">
                    <Link
                      href={`/learn/${b.courseSlug}/${b.lessonSlug}`}
                      className="font-medium text-[var(--color-heading)] hover:text-[var(--color-accent)]"
                    >
                      {b.lessonTitle}
                    </Link>
                    <p className="text-[11px] text-[var(--color-muted-foreground)]">
                      {b.courseTitle}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Recent Activity */}
          <section className="surface-card p-5 space-y-3">
            <h2 className="flex items-center gap-2 text-base font-semibold text-[var(--color-heading)]">
              <Clock className="h-4 w-4 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              Aktivitas Membaca Terakhir
            </h2>
            {data.recentActivity.length === 0 ? (
              <p className="text-xs text-[var(--color-muted-foreground)]">
                Belum ada riwayat membaca lesson.
              </p>
            ) : (
              <ul className="space-y-2 text-xs">
                {data.recentActivity.slice(0, 5).map((a) => (
                  <li key={a.id} className="flex flex-col">
                    <Link
                      href={`/learn/${a.courseSlug}/${a.lessonSlug}`}
                      className="font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)] truncate"
                    >
                      {a.lessonTitle}
                    </Link>
                    <span className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                      {a.courseTitle}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
