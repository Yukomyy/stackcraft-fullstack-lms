import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Compass,
  LayoutDashboard,
  Lightbulb,
  PlaySquare,
  Search,
} from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import {
  getPlatformStats,
  getStudentDashboard,
  listCategories,
  listCourses,
  listLearningPaths,
} from "@/lib/lms-service";
import { CourseCard } from "@/components/CourseCard";
import {
  FullStackVisualRoadmap,
  type RoadmapCourseProgress,
} from "@/components/FullStackVisualRoadmap";

export default async function HomePage() {
  const user = await getCurrentUser();
  const stats = getPlatformStats();
  const paths = listLearningPaths(user?.id);
  const categories = listCategories();
  const allCourses = listCourses({ pageSize: 50, sort: "recommended" }, user?.id).items;
  const featuredCourses = allCourses.slice(0, 6);
  const progressByCourse: Record<string, RoadmapCourseProgress> = {};
  for (const c of allCourses) {
    progressByCourse[c.slug] = {
      progressPercent: c.progressPercent ?? 0,
      completedLessons: c.completedLessons ?? 0,
      lessonCount: c.lessonCount,
      firstLessonSlug: c.firstLessonSlug ?? null,
    };
  }
  const dash = user ? getStudentDashboard(user.id) : null;

  return (
    <div>
      {/* Calm Personal Studio Hero (DataCraft Philosophy — Zero Login / Marketing Slop) */}
      <section
        className="border-b"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center">
            <div className="space-y-5">
              <div
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold"
                style={{
                  backgroundColor: "var(--accent-primary-soft)",
                  borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                  color: "var(--accent-primary)",
                }}
              >
                <PlaySquare className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
                <span>YouTube-First Personal Studio · Tanpa Login · Live Code Lab</span>
              </div>

              <h1
                className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
                style={{ color: "var(--fg-primary)" }}
              >
                Tonton Tutorial YouTube Terbaik, Langsung Praktik Kode di Satu Tempat
              </h1>

              <p className="max-w-2xl text-base leading-relaxed sm:text-lg" style={{ color: "var(--fg-secondary)" }}>
                Dirancang khusus buat belajar Fullstack mandiri <strong>1–4 jam/hari</strong>:
                <strong> {stats.lessons} video YouTube 2025–2026</strong> terverifikasi lintas{" "}
                <strong>{stats.courses} kursus</strong> lengkap dengan penjelasan bahasa
                sehari-hari, peta visual roadmap interaktif, dan editor live HTML/CSS/JS &amp; SQL.
              </p>

              {/* Quick Catalog Search */}
              <form
                action="/courses"
                method="GET"
                className="flex flex-col gap-2 sm:flex-row sm:max-w-xl"
                role="search"
              >
                <label htmlFor="home-course-search" className="sr-only">
                  Cari materi atau video YouTube
                </label>
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: "var(--fg-muted)" }}
                    aria-hidden="true"
                  />
                  <input
                    id="home-course-search"
                    name="q"
                    type="search"
                    placeholder="Cari topik: Flexbox, TypeScript, React 19, Laravel 12, AWS, SQL..."
                    className="input-field pl-9"
                  />
                </div>
                <button type="submit" className="btn-primary shrink-0">
                  Cari Materi
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <Link href="/playground" className="btn-secondary">
                  <Code2 className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                  Live Playground
                </Link>
                <Link href="/full-courses" className="btn-secondary">
                  <PlaySquare className="h-4 w-4 text-red-600" aria-hidden="true" />
                  Full Course Ultimate
                </Link>
                <Link href="/tips-tricks" className="btn-secondary">
                  <Lightbulb className="h-4 w-4" style={{ color: "var(--status-warning)" }} aria-hidden="true" />
                  Tips &amp; Vault (50)
                </Link>
              </div>
            </div>

            {/* Right Personal Quick-Resume Card */}
            <aside className="surface-card p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--accent-primary)" }}
                >
                  Sesi Belajarmu
                </span>
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                  style={{ color: "var(--fg-muted)" }}
                >
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  Dashboard
                </Link>
              </div>

              {dash?.continueTarget ? (
                <div
                  className="rounded-xl border p-4 space-y-2"
                  style={{
                    backgroundColor: "var(--accent-primary-soft)",
                    borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                  }}
                >
                  <div className="text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                    Lanjutkan Terakhir Dibuka
                  </div>
                  <div className="text-sm font-bold leading-snug" style={{ color: "var(--fg-primary)" }}>
                    {dash.continueTarget.courseTitle}
                  </div>
                  <div className="text-xs truncate" style={{ color: "var(--fg-secondary)" }}>
                    {dash.continueTarget.lessonTitle}
                  </div>
                  <Link
                    href={`/learn/${dash.continueTarget.courseSlug}/${dash.continueTarget.lessonSlug}`}
                    className="btn-primary mt-2 w-full h-9 text-xs"
                  >
                    Tonton &amp; Lanjut Ngoding
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              ) : null}

              <dl className="grid grid-cols-2 gap-2.5 text-center">
                <div
                  className="rounded-xl border p-3"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <dt className="text-[11px] font-medium" style={{ color: "var(--fg-muted)" }}>
                    Video &amp; Lab
                  </dt>
                  <dd className="mt-0.5 font-mono text-xl font-extrabold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                    {stats.lessons}
                  </dd>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <dt className="text-[11px] font-medium" style={{ color: "var(--fg-muted)" }}>
                    Selesai Kamu
                  </dt>
                  <dd className="mt-0.5 font-mono text-xl font-extrabold tabular-nums" style={{ color: "var(--status-success)" }}>
                    {dash?.stats.completedLessons ?? 0}
                  </dd>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <dt className="text-[11px] font-medium" style={{ color: "var(--fg-muted)" }}>
                    Kursus Aktif
                  </dt>
                  <dd className="mt-0.5 font-mono text-xl font-extrabold tabular-nums" style={{ color: "var(--fg-primary)" }}>
                    {stats.courses}
                  </dd>
                </div>
                <div
                  className="rounded-xl border p-3"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <dt className="text-[11px] font-medium" style={{ color: "var(--fg-muted)" }}>
                    Target Harian
                  </dt>
                  <dd className="mt-0.5 font-mono text-xl font-extrabold tabular-nums" style={{ color: "var(--accent-primary)" }}>
                    {dash?.dailyGoalMinutes ?? 90}m
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Visual Fullstack Roadmap Flowchart (Interactive roadmap.sh-style Map) */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <FullStackVisualRoadmap
          progressByCourse={progressByCourse}
          totalLessons={stats.lessons}
          completedLessons={dash?.stats.completedLessons ?? 0}
        />
      </section>

      {/* Featured Courses */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
              Mulai Dari Sini
            </p>
            <h2 className="mt-1 text-2xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
              Kursus Inti dengan Video YouTube + Live Code Lab
            </h2>
            <p className="mt-1 text-sm" style={{ color: "var(--fg-secondary)" }}>
              Klik langsung materi mana saja — tonton videonya, pahami analoginya, lalu coba kodenya
              di editor interaktif di bawah video.
            </p>
          </div>
          <Link href="/courses" className="btn-secondary shrink-0">
            Lihat Semua {stats.courses} Kursus
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* 4 Career Learning Paths */}
      <section
        className="border-y"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
                Roadmap Terarah
              </p>
              <h2 className="mt-1 text-2xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
                4 Jalur Belajar — Pilih Satu Biar Nggak Nyasar
              </h2>
            </div>
            <Link
              href="/learning-paths"
              className="inline-flex items-center gap-1 text-sm font-bold hover:underline"
              style={{ color: "var(--accent-primary)" }}
            >
              Detail 4 Jalur
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {paths.map((path) => (
              <article key={path.id} className="surface-card flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                      {path.targetRole}
                    </span>
                    <span className="font-mono text-xs tabular-nums" style={{ color: "var(--fg-muted)" }}>
                      {path.courseCount} Kursus · ~{path.estimatedHours} Jam
                    </span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold" style={{ color: "var(--fg-primary)" }}>
                    <Link href={`/learning-paths/${path.slug}`} className="hover:underline">
                      {path.title}
                    </Link>
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    {path.tagline}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t pt-3.5" style={{ borderColor: "var(--border-subtle)" }}>
                  <span className="text-xs" style={{ color: "var(--fg-muted)" }}>
                    Ritme 1–2 jam/hari: ~{Math.ceil(path.estimatedHours / 1.5)} hari aktif
                  </span>
                  <Link
                    href={`/learning-paths/${path.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-bold hover:underline"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    Buka Roadmap
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 13 Tracks Map */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
              Peta 13 Track
            </p>
            <h2 className="mt-1 text-2xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
              Urutan Topik dari Track 01 sampai Track 13
            </h2>
          </div>
          <Link href="/categories" className="text-sm font-bold hover:underline" style={{ color: "var(--accent-primary)" }}>
            Lihat Semua
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/courses?category=${cat.slug}`}
              className="surface-card flex items-start gap-3 p-4 transition-colors hover:border-[var(--accent-primary)]"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold"
                style={{
                  backgroundColor: "var(--accent-primary-soft)",
                  color: "var(--accent-primary)",
                }}
              >
                {String(cat.trackNumber).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-bold truncate" style={{ color: "var(--fg-primary)" }}>
                  {cat.name}
                </h3>
                <p className="mt-1 text-xs line-clamp-2" style={{ color: "var(--fg-muted)" }}>
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
