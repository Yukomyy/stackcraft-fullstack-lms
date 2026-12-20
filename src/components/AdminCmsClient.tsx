"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  FileUp,
  HelpCircle,
  Layers,
  LayoutDashboard,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import type {
  AuthUser,
  CategoryRecord,
  ContentStatus,
  CourseCardItem,
  DifficultyLevel,
  RoleName,
  SourceReferenceRecord,
} from "@/types/lms";
import { DifficultyBadge, StatusBadge } from "@/components/StatusBadge";

interface AdminModuleRow {
  id: number;
  courseId: number;
  courseTitle: string;
  title: string;
  description: string;
  sortOrder: number;
  lessons: Array<{
    id: number;
    moduleId: number;
    title: string;
    slug: string;
    summary: string;
    estimatedMinutes: number;
    status: ContentStatus;
    isPreview: boolean;
    sortOrder: number;
  }>;
}

interface AdminUserRow {
  id: number;
  name: string;
  email: string;
  role: RoleName;
  dailyGoalMinutes: number;
  createdAt: string;
  enrolledCount: number;
  completedLessons: number;
}

interface AdminProps {
  user: AuthUser;
  overview: {
    courseCounts: Record<string, number>;
    lessonsTotal: number;
    usersTotal: number;
    enrollmentsTotal: number;
    sourcesTotal: number;
    attemptsTotal: number;
    progressTotal: number;
  };
  courses: CourseCardItem[];
  categories: CategoryRecord[];
  modules: AdminModuleRow[];
  sources: SourceReferenceRecord[];
  users: AdminUserRow[];
}

type AdminTab = "overview" | "courses" | "lessons" | "quizzes" | "sources" | "import" | "users";

const SAMPLE_JSON_IMPORT = JSON.stringify(
  {
    sources: [
      {
        title: "Vite Official Guide",
        publisher: "Vite Contributors",
        url: "https://vite.dev/guide/",
        technology: "Vite",
        contentCategory: "Official Documentation",
        license: "MIT License",
        attribution: "Vite Official Guide (MIT)",
      },
    ],
    courses: [
      {
        title: "Modern Build Tooling dengan Vite & Bundling",
        categorySlug: "frontend-development",
        difficulty: "intermediate",
        estimatedMinutes: 45,
        summary: "Pahami ESM dev server, HMR cepat, optimasi produksi, dan env variables dengan Vite.",
        stack: ["Vite", "TypeScript", "ESM"],
        status: "draft",
        modules: [
          {
            title: "Arsitektur Bundler Modern",
            description: "Dasar ESM & optimasi build",
            lessons: [
              {
                title: "Mengapa Vite Cepat di Development & Production",
                summary: "Membedakan native ESM dev server dengan Rollup production bundle.",
                estimatedMinutes: 20,
                isPreview: true,
                mainExplanation:
                  "Vite menyajikan modul ES langsung ke browser saat development sehingga startup instan, lalu menggabungkan bundle teroptimasi saat production build.",
              },
            ],
          },
        ],
      },
    ],
  },
  null,
  2
);

const SAMPLE_CSV_IMPORT = `title,category_slug,difficulty,estimated_minutes,summary,stack,status
Pengantar GraphQL & Schema Design,backend-development,intermediate,60,"Memahami schema, query, mutation, dan perbandingan GraphQL vs REST API.",GraphQL|Node.js|TypeScript,draft`;

export function AdminCmsClient({
  user,
  overview,
  courses,
  categories,
  modules,
  sources,
  users,
}: AdminProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Course creation state
  const [cTitle, setCTitle] = useState("");
  const [cCatId, setCCatId] = useState(categories[0]?.id ?? 1);
  const [cDiff, setCDiff] = useState<DifficultyLevel>("beginner");
  const [cMinutes, setCMinutes] = useState(60);
  const [cSummary, setCSummary] = useState("");
  const [cStack, setCStack] = useState("TypeScript, Next.js");
  const [cStatus, setCStatus] = useState<ContentStatus>("draft");

  // Module & Lesson creation state
  const [mCourseId, setMCourseId] = useState(courses[0]?.id ?? 1);
  const [mTitle, setMTitle] = useState("");
  const [mDesc, setMDesc] = useState("");

  const [lModuleId, setLModuleId] = useState(modules[0]?.id ?? 1);
  const [lTitle, setLTitle] = useState("");
  const [lSummary, setLSummary] = useState("");
  const [lObjective, setLObjective] = useState("");
  const [lBody, setLBody] = useState("");
  const [lCode, setLCode] = useState("");
  const [lMinutes, setLMinutes] = useState(20);
  const [lStatus, setLStatus] = useState<ContentStatus>("draft");
  const [lSourceId, setLSourceId] = useState<string>(String(sources[0]?.id ?? ""));

  // Category & Quiz creation state
  const [catNum, setCatNum] = useState(categories.length + 1);
  const [catName, setCatName] = useState("");
  const [catDesc, setCatDesc] = useState("");

  const [qCourseId, setQCourseId] = useState(courses[0]?.id ?? 1);
  const [qTitle, setQTitle] = useState("");
  const [qDesc, setQDesc] = useState("");
  const [qPrompt, setQPrompt] = useState("");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qCorrect, setQCorrect] = useState<"A" | "B" | "C">("A");
  const [qExplain, setQExplain] = useState("");

  // Source creation state
  const [sTitle, setSTitle] = useState("");
  const [sPublisher, setSPublisher] = useState("");
  const [sUrl, setSUrl] = useState("");
  const [sTech, setSTech] = useState("");
  const [sLicense, setSLicense] = useState("MIT License");
  const [sVerify, setSVerify] = useState<"verified" | "reference_only" | "unverified">("verified");

  // Importer state
  const [importFormat, setImportFormat] = useState<"json" | "csv">("json");
  const [importPayload, setImportPayload] = useState(SAMPLE_JSON_IMPORT);
  const [importReport, setImportReport] = useState<Record<string, unknown> | null>(null);

  async function callApi(url: string, init: RequestInit, okMessage: string) {
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch(url, {
        ...init,
        headers: { "Content-Type": "application/json", ...(init.headers ?? {}) },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Operasi gagal.");
      setFeedback({ type: "ok", text: okMessage });
      router.refresh();
      return data;
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Terjadi kesalahan.",
      });
      return null;
    } finally {
      setBusy(false);
    }
  }

  async function handleCreateCourse(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/courses",
      {
        method: "POST",
        body: JSON.stringify({
          categoryId: cCatId,
          title: cTitle,
          summary: cSummary,
          description: cSummary,
          difficulty: cDiff,
          estimatedMinutes: cMinutes,
          stack: cStack,
          status: cStatus,
        }),
      },
      `Kursus "${cTitle}" berhasil dibuat (${cStatus}).`
    );
    if (res) {
      setCTitle("");
      setCSummary("");
    }
  }

  async function handleCourseStatusChange(id: number, status: ContentStatus) {
    await callApi(
      "/api/admin/courses",
      { method: "PATCH", body: JSON.stringify({ id, status }) },
      `Status kursus #${id} diperbarui menjadi ${status}.`
    );
  }

  async function handleDeleteCourse(id: number, title: string) {
    if (!window.confirm(`Hapus kursus "${title}" beserta seluruh modul & lesson-nya?`)) return;
    await callApi(
      `/api/admin/courses?id=${id}`,
      { method: "DELETE" },
      `Kursus "${title}" dihapus.`
    );
  }

  async function handleCreateModule(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/modules",
      {
        method: "POST",
        body: JSON.stringify({ courseId: mCourseId, title: mTitle, description: mDesc }),
      },
      `Modul "${mTitle}" berhasil ditambahkan.`
    );
    if (res) {
      setMTitle("");
      setMDesc("");
    }
  }

  async function handleCreateLesson(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/lessons",
      {
        method: "POST",
        body: JSON.stringify({
          moduleId: lModuleId,
          title: lTitle,
          summary: lSummary,
          learningObjective: lObjective,
          mainExplanation: lBody,
          codeSnippet: lCode,
          estimatedMinutes: lMinutes,
          status: lStatus,
          sourceReferenceId: lSourceId ? Number(lSourceId) : null,
        }),
      },
      `Lesson "${lTitle}" berhasil disimpan (${lStatus}).`
    );
    if (res) {
      setLTitle("");
      setLSummary("");
      setLObjective("");
      setLBody("");
      setLCode("");
    }
  }

  async function handleCreateCategory(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/categories",
      {
        method: "POST",
        body: JSON.stringify({ trackNumber: catNum, name: catName, description: catDesc }),
      },
      `Kategori Track "${catName}" berhasil dibuat.`
    );
    if (res) {
      setCatName("");
      setCatDesc("");
    }
  }

  async function handleCreateQuiz(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/quizzes",
      {
        method: "POST",
        body: JSON.stringify({
          courseId: qCourseId,
          title: qTitle,
          description: qDesc,
          difficulty: "beginner",
          passingScore: 70,
          questions: [
            {
              questionType: "mcq",
              prompt: qPrompt,
              explanation: qExplain,
              answers: [
                { answerText: qOptA, isCorrect: qCorrect === "A" },
                { answerText: qOptB, isCorrect: qCorrect === "B" },
                { answerText: qOptC, isCorrect: qCorrect === "C" },
              ],
            },
          ],
        }),
      },
      `Kuis "${qTitle}" berhasil dipublikasikan.`
    );
    if (res) {
      setQTitle("");
      setQDesc("");
      setQPrompt("");
      setQOptA("");
      setQOptB("");
      setQOptC("");
      setQExplain("");
    }
  }

  async function handleCreateSource(e: React.FormEvent) {
    e.preventDefault();
    const res = await callApi(
      "/api/admin/sources",
      {
        method: "POST",
        body: JSON.stringify({
          title: sTitle,
          publisher: sPublisher,
          url: sUrl,
          technology: sTech,
          license: sLicense,
          verificationStatus: sVerify,
        }),
      },
      `Sumber referensi "${sTitle}" ditambahkan ke registry.`
    );
    if (res) {
      setSTitle("");
      setSPublisher("");
      setSUrl("");
      setSTech("");
    }
  }

  async function handleRunImport(e: React.FormEvent) {
    e.preventDefault();
    setImportReport(null);
    const data = await callApi(
      "/api/admin/import",
      {
        method: "POST",
        body: JSON.stringify({ format: importFormat, payload: importPayload }),
      },
      `Impor ${importFormat.toUpperCase()} selesai diproses.`
    );
    if (data?.report) setImportReport(data.report);
  }

  async function handleRoleChange(targetUserId: number, role: RoleName) {
    await callApi(
      "/api/admin/users",
      { method: "PATCH", body: JSON.stringify({ userId: targetUserId, role }) },
      `Role pengguna #${targetUserId} diubah menjadi ${role}.`
    );
  }

  const tabs: Array<{ id: AdminTab; label: string; icon: React.ReactNode }> = [
    { id: "overview", label: "Overview", icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: "courses", label: `Courses (${courses.length})`, icon: <BookOpen className="h-4 w-4" /> },
    { id: "lessons", label: `Modules & Lessons (${overview.lessonsTotal})`, icon: <Layers className="h-4 w-4" /> },
    { id: "quizzes", label: "Quizzes & Tracks", icon: <HelpCircle className="h-4 w-4" /> },
    { id: "sources", label: `Sources (${sources.length})`, icon: <ShieldCheck className="h-4 w-4" /> },
    { id: "import", label: "JSON / CSV Import", icon: <FileUp className="h-4 w-4" /> },
    ...(user.role === "admin"
      ? [{ id: "users" as AdminTab, label: `Users & RBAC (${users.length})`, icon: <Users className="h-4 w-4" /> }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
            Admin & Instructor CMS · Role: {user.role}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[var(--color-heading)]">
            Manajemen Kurikulum, Konten & Atribusi
          </h1>
          <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
            Kelola kursus, modul, lesson, kuis, sumber referensi, dan impor massal langsung ke
            database SQLite tanpa mengedit source code.
          </p>
        </div>
        <Link href="/courses" className="btn-secondary h-9 text-xs shrink-0">
          Lihat Katalog Publik
        </Link>
      </header>

      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={`rounded-md p-3 text-sm ${
            feedback.type === "err"
              ? "bg-[var(--color-destructive-soft)] text-[var(--color-destructive)]"
              : "bg-[var(--color-success-soft)] text-[var(--color-success)]"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* App Shell: Left Sidebar Navigation + Main Operational Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <nav aria-label="Menu Admin CMS" className="surface-card p-2 h-fit space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setFeedback(null);
              }}
              className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-left text-xs font-medium cursor-pointer transition-colors ${
                activeTab === tab.id
                  ? "bg-[var(--color-accent-soft)] text-[var(--color-accent)] font-semibold"
                  : "text-[var(--color-foreground)] hover:bg-[var(--color-muted)]"
              }`}
            >
              <span aria-hidden="true">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>

        <div className="min-w-0 space-y-6">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="surface-card p-4">
                  <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    Total Courses
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
                    {overview.courseCounts.total}
                  </dd>
                  <p className="mt-1 text-[11px] text-[var(--color-muted-foreground)]">
                    {overview.courseCounts.published} pub · {overview.courseCounts.draft} draft ·{" "}
                    {overview.courseCounts.review} review
                  </p>
                </div>
                <div className="surface-card p-4">
                  <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    Total Lessons
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
                    {overview.lessonsTotal}
                  </dd>
                </div>
                <div className="surface-card p-4">
                  <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    Users / Enrollments
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
                    {overview.usersTotal} / {overview.enrollmentsTotal}
                  </dd>
                </div>
                <div className="surface-card p-4">
                  <dt className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    Sources / Attempts
                  </dt>
                  <dd className="mt-1 font-mono text-2xl font-bold tabular-nums text-[var(--color-heading)]">
                    {overview.sourcesTotal} / {overview.attemptsTotal}
                  </dd>
                </div>
              </dl>

              <div className="surface-card p-6 space-y-3">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Alur Editorial & Kontrol Kualitas
                </h2>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  Semua konten baru yang dibuat melalui CMS atau diimpor lewat JSON/CSV mendukung
                  siklus status <code>draft</code> → <code>review</code> → <code>published</code> →{" "}
                  <code>archived</code>. Hanya item berstatus <code>published</code> yang muncul di
                  katalog publik pelajar.
                </p>
              </div>
            </div>
          )}

          {/* COURSES CRUD */}
          {activeTab === "courses" && (
            <div className="space-y-6">
              <form onSubmit={handleCreateCourse} className="surface-card p-5 space-y-4">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Tambah Kursus Baru
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="cms-c-title" className="mb-1 block text-xs font-medium">
                      Judul Kursus
                    </label>
                    <input
                      id="cms-c-title"
                      required
                      value={cTitle}
                      onChange={(e) => setCTitle(e.target.value)}
                      placeholder="Contoh: Arsitektur Microservices Dasar"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-c-cat" className="mb-1 block text-xs font-medium">
                      Track / Kategori
                    </label>
                    <select
                      id="cms-c-cat"
                      value={cCatId}
                      onChange={(e) => setCCatId(Number(e.target.value))}
                      className="input-field"
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          Track {String(cat.trackNumber).padStart(2, "0")} — {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cms-c-diff" className="mb-1 block text-xs font-medium">
                      Tingkat Kesulitan
                    </label>
                    <select
                      id="cms-c-diff"
                      value={cDiff}
                      onChange={(e) => setCDiff(e.target.value as DifficultyLevel)}
                      className="input-field"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label htmlFor="cms-c-min" className="mb-1 block text-xs font-medium">
                        Durasi (menit)
                      </label>
                      <input
                        id="cms-c-min"
                        type="number"
                        min={10}
                        value={cMinutes}
                        onChange={(e) => setCMinutes(Number(e.target.value))}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label htmlFor="cms-c-status" className="mb-1 block text-xs font-medium">
                        Status Awal
                      </label>
                      <select
                        id="cms-c-status"
                        value={cStatus}
                        onChange={(e) => setCStatus(e.target.value as ContentStatus)}
                        className="input-field"
                      >
                        <option value="draft">Draft</option>
                        <option value="review">Review</option>
                        <option value="published">Published</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div>
                  <label htmlFor="cms-c-stack" className="mb-1 block text-xs font-medium">
                    Technology Stack (pisahkan koma)
                  </label>
                  <input
                    id="cms-c-stack"
                    value={cStack}
                    onChange={(e) => setCStack(e.target.value)}
                    className="input-field"
                  />
                </div>
                <div>
                  <label htmlFor="cms-c-sum" className="mb-1 block text-xs font-medium">
                    Ringkasan & Deskripsi Kursus
                  </label>
                  <textarea
                    id="cms-c-sum"
                    required
                    rows={2}
                    value={cSummary}
                    onChange={(e) => setCSummary(e.target.value)}
                    className="input-field"
                  />
                </div>
                <button type="submit" disabled={busy} className="btn-primary h-9 text-xs">
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Simpan Kursus ke Database
                </button>
              </form>

              <div className="surface-card overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/50 font-mono uppercase text-[var(--color-muted-foreground)]">
                    <tr>
                      <th className="px-4 py-3">Kursus</th>
                      <th className="px-4 py-3">Level</th>
                      <th className="px-4 py-3">Modul/Lesson</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {courses.map((c) => (
                      <tr key={c.id}>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[var(--color-heading)]">{c.title}</p>
                          <p className="font-mono text-[10px] text-[var(--color-muted-foreground)]">
                            /{c.slug} · {c.categoryName}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <DifficultyBadge level={c.difficulty} />
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums">
                          {c.moduleCount}M / {c.lessonCount}L
                        </td>
                        <td className="px-4 py-3">
                          <select
                            aria-label={`Ubah status ${c.title}`}
                            value={c.status}
                            onChange={(e) =>
                              handleCourseStatusChange(c.id, e.target.value as ContentStatus)
                            }
                            className="input-field h-8 py-1 text-xs w-32"
                          >
                            <option value="draft">draft</option>
                            <option value="review">review</option>
                            <option value="published">published</option>
                            <option value="archived">archived</option>
                          </select>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteCourse(c.id, c.title)}
                            aria-label={`Hapus ${c.title}`}
                            className="rounded p-1.5 text-[var(--color-muted-foreground)] hover:bg-[var(--color-destructive-soft)] hover:text-[var(--color-destructive)] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* MODULES & LESSONS */}
          {activeTab === "lessons" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <form onSubmit={handleCreateModule} className="surface-card p-5 space-y-3">
                  <h2 className="text-base font-semibold text-[var(--color-heading)]">
                    1. Tambah Modul Baru
                  </h2>
                  <div>
                    <label htmlFor="cms-m-course" className="mb-1 block text-xs font-medium">
                      Pilih Kursus
                    </label>
                    <select
                      id="cms-m-course"
                      value={mCourseId}
                      onChange={(e) => setMCourseId(Number(e.target.value))}
                      className="input-field"
                    >
                      {courses.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="cms-m-title" className="mb-1 block text-xs font-medium">
                      Judul Modul
                    </label>
                    <input
                      id="cms-m-title"
                      required
                      value={mTitle}
                      onChange={(e) => setMTitle(e.target.value)}
                      placeholder="Contoh: Optimasi Query & Indexing"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-m-desc" className="mb-1 block text-xs font-medium">
                      Deskripsi Singkat
                    </label>
                    <input
                      id="cms-m-desc"
                      value={mDesc}
                      onChange={(e) => setMDesc(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <button type="submit" disabled={busy} className="btn-secondary h-9 text-xs">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Tambah Modul
                  </button>
                </form>

                <form onSubmit={handleCreateLesson} className="surface-card p-5 space-y-3">
                  <h2 className="text-base font-semibold text-[var(--color-heading)]">
                    2. Authoring Lesson Baru
                  </h2>
                  <div>
                    <label htmlFor="cms-l-mod" className="mb-1 block text-xs font-medium">
                      Target Modul
                    </label>
                    <select
                      id="cms-l-mod"
                      value={lModuleId}
                      onChange={(e) => setLModuleId(Number(e.target.value))}
                      className="input-field"
                    >
                      {modules.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.courseTitle} → {m.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cms-l-title" className="mb-1 block text-xs font-medium">
                        Judul Lesson
                      </label>
                      <input
                        id="cms-l-title"
                        required
                        value={lTitle}
                        onChange={(e) => setLTitle(e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label htmlFor="cms-l-min" className="mb-1 block text-xs font-medium">
                          Menit
                        </label>
                        <input
                          id="cms-l-min"
                          type="number"
                          min={5}
                          value={lMinutes}
                          onChange={(e) => setLMinutes(Number(e.target.value))}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label htmlFor="cms-l-status" className="mb-1 block text-xs font-medium">
                          Status
                        </label>
                        <select
                          id="cms-l-status"
                          value={lStatus}
                          onChange={(e) => setLStatus(e.target.value as ContentStatus)}
                          className="input-field"
                        >
                          <option value="draft">draft</option>
                          <option value="review">review</option>
                          <option value="published">published</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cms-l-sum" className="mb-1 block text-xs font-medium">
                      Ringkasan Lesson
                    </label>
                    <input
                      id="cms-l-sum"
                      required
                      value={lSummary}
                      onChange={(e) => setLSummary(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-l-obj" className="mb-1 block text-xs font-medium">
                      Learning Objective
                    </label>
                    <input
                      id="cms-l-obj"
                      value={lObjective}
                      onChange={(e) => setLObjective(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-l-body" className="mb-1 block text-xs font-medium">
                      Penjelasan Utama
                    </label>
                    <textarea
                      id="cms-l-body"
                      rows={3}
                      value={lBody}
                      onChange={(e) => setLBody(e.target.value)}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-l-code" className="mb-1 block text-xs font-medium">
                      Contoh Kode (Opsional)
                    </label>
                    <textarea
                      id="cms-l-code"
                      rows={2}
                      value={lCode}
                      onChange={(e) => setLCode(e.target.value)}
                      className="input-field font-mono text-xs"
                    />
                  </div>
                  <div>
                    <label htmlFor="cms-l-src" className="mb-1 block text-xs font-medium">
                      Tautkan Atribusi Sumber
                    </label>
                    <select
                      id="cms-l-src"
                      value={lSourceId}
                      onChange={(e) => setLSourceId(e.target.value)}
                      className="input-field"
                    >
                      <option value="">— Tanpa sumber tambahan —</option>
                      {sources.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title} ({s.license})
                        </option>
                      ))}
                    </select>
                  </div>
                  <button type="submit" disabled={busy} className="btn-primary h-9 text-xs">
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Simpan Lesson
                  </button>
                </form>
              </div>

              <div className="surface-card p-5 space-y-4">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Daftar Modul & Status Lesson ({modules.length} Modul)
                </h2>
                <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
                  {modules.map((m) => (
                    <div key={m.id} className="rounded-lg border border-[var(--color-border)] p-3.5">
                      <p className="font-mono text-[10px] uppercase text-[var(--color-muted-foreground)]">
                        {m.courseTitle}
                      </p>
                      <h3 className="text-sm font-semibold text-[var(--color-heading)]">{m.title}</h3>
                      <ul className="mt-2 divide-y divide-[var(--color-border)] text-xs">
                        {m.lessons.map((l) => (
                          <li key={l.id} className="flex items-center justify-between gap-2 py-2">
                            <span className="truncate">{l.title}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <StatusBadge status={l.status} />
                              <select
                                aria-label={`Status lesson ${l.title}`}
                                value={l.status}
                                onChange={(e) =>
                                  callApi(
                                    "/api/admin/lessons",
                                    {
                                      method: "PATCH",
                                      body: JSON.stringify({ id: l.id, status: e.target.value }),
                                    },
                                    `Status lesson "${l.title}" diperbarui.`
                                  )
                                }
                                className="input-field h-7 py-0 text-[11px] w-28"
                              >
                                <option value="draft">draft</option>
                                <option value="review">review</option>
                                <option value="published">published</option>
                                <option value="archived">archived</option>
                              </select>
                              <button
                                type="button"
                                onClick={() =>
                                  callApi(
                                    `/api/admin/lessons?id=${l.id}`,
                                    { method: "DELETE" },
                                    `Lesson "${l.title}" dihapus.`
                                  )
                                }
                                aria-label={`Hapus lesson ${l.title}`}
                                className="text-[var(--color-muted-foreground)] hover:text-[var(--color-destructive)] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* QUIZZES & CATEGORIES */}
          {activeTab === "quizzes" && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <form onSubmit={handleCreateQuiz} className="surface-card p-5 space-y-3">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Buat Kuis Evaluasi Baru
                </h2>
                <div>
                  <label htmlFor="cms-q-course" className="mb-1 block text-xs font-medium">
                    Kursus Terkait
                  </label>
                  <select
                    id="cms-q-course"
                    value={qCourseId}
                    onChange={(e) => setQCourseId(Number(e.target.value))}
                    className="input-field"
                  >
                    {courses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  required
                  value={qTitle}
                  onChange={(e) => setQTitle(e.target.value)}
                  placeholder="Judul Kuis"
                  className="input-field"
                />
                <input
                  value={qDesc}
                  onChange={(e) => setQDesc(e.target.value)}
                  placeholder="Deskripsi singkat kuis"
                  className="input-field"
                />
                <textarea
                  required
                  rows={2}
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="Pertanyaan MCQ #1"
                  className="input-field"
                />
                <div className="grid grid-cols-1 gap-2">
                  <input required value={qOptA} onChange={(e) => setQOptA(e.target.value)} placeholder="Opsi A" className="input-field" />
                  <input required value={qOptB} onChange={(e) => setQOptB(e.target.value)} placeholder="Opsi B" className="input-field" />
                  <input required value={qOptC} onChange={(e) => setQOptC(e.target.value)} placeholder="Opsi C" className="input-field" />
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span>Jawaban Benar:</span>
                  {(["A", "B", "C"] as const).map((opt) => (
                    <label key={opt} className="inline-flex items-center gap-1 cursor-pointer">
                      <input
                        type="radio"
                        checked={qCorrect === opt}
                        onChange={() => setQCorrect(opt)}
                      />
                      Opsi {opt}
                    </label>
                  ))}
                </div>
                <input
                  required
                  value={qExplain}
                  onChange={(e) => setQExplain(e.target.value)}
                  placeholder="Pembahasan jawaban benar"
                  className="input-field"
                />
                <button type="submit" disabled={busy} className="btn-primary h-9 text-xs">
                  Publikasikan Kuis
                </button>
              </form>

              <form onSubmit={handleCreateCategory} className="surface-card p-5 space-y-3 h-fit">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Tambah Kategori Track Baru
                </h2>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label htmlFor="cms-cat-num" className="mb-1 block text-xs font-medium">
                      Nomor Track
                    </label>
                    <input
                      id="cms-cat-num"
                      type="number"
                      min={1}
                      value={catNum}
                      onChange={(e) => setCatNum(Number(e.target.value))}
                      className="input-field"
                    />
                  </div>
                  <div className="col-span-2">
                    <label htmlFor="cms-cat-name" className="mb-1 block text-xs font-medium">
                      Nama Kategori
                    </label>
                    <input
                      id="cms-cat-name"
                      required
                      value={catName}
                      onChange={(e) => setCatName(e.target.value)}
                      placeholder="Contoh: Mobile & Cross-Platform"
                      className="input-field"
                    />
                  </div>
                </div>
                <textarea
                  required
                  rows={3}
                  value={catDesc}
                  onChange={(e) => setCatDesc(e.target.value)}
                  placeholder="Deskripsi cakupan track..."
                  className="input-field"
                />
                <button type="submit" disabled={busy} className="btn-secondary h-9 text-xs">
                  Simpan Kategori Track
                </button>
              </form>
            </div>
          )}

          {/* SOURCE ATTRIBUTION MANAGEMENT */}
          {activeTab === "sources" && (
            <div className="space-y-6">
              <form onSubmit={handleCreateSource} className="surface-card p-5 space-y-3">
                <h2 className="text-base font-semibold text-[var(--color-heading)]">
                  Daftarkan Sumber Referensi & Lisensi Baru
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required value={sTitle} onChange={(e) => setSTitle(e.target.value)} placeholder="Nama Sumber (misal: Redis Docs)" className="input-field" />
                  <input required value={sPublisher} onChange={(e) => setSPublisher(e.target.value)} placeholder="Publisher (misal: Redis Ltd)" className="input-field" />
                  <input required type="url" value={sUrl} onChange={(e) => setSUrl(e.target.value)} placeholder="https://redis.io/docs/latest/" className="input-field" />
                  <input required value={sTech} onChange={(e) => setSTech(e.target.value)} placeholder="Teknologi (misal: Redis, Caching)" className="input-field" />
                  <input required value={sLicense} onChange={(e) => setSLicense(e.target.value)} placeholder="Lisensi (misal: MIT / CC BY 4.0)" className="input-field" />
                  <select value={sVerify} onChange={(e) => setSVerify(e.target.value as "verified" | "reference_only" | "unverified")} className="input-field">
                    <option value="verified">verified (Open Permissive)</option>
                    <option value="reference_only">reference_only (Link Only)</option>
                    <option value="unverified">unverified (Pending Review)</option>
                  </select>
                </div>
                <button type="submit" disabled={busy} className="btn-primary h-9 text-xs">
                  Tambah ke Source Registry
                </button>
              </form>

              <div className="surface-card overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/50 font-mono uppercase text-[var(--color-muted-foreground)]">
                    <tr>
                      <th className="px-4 py-3">Sumber</th>
                      <th className="px-4 py-3">Teknologi</th>
                      <th className="px-4 py-3">Lisensi</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {sources.map((s) => (
                      <tr key={s.id}>
                        <td className="px-4 py-2.5">
                          <a href={s.url} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-accent)] hover:underline">
                            {s.title}
                          </a>
                          <p className="text-[11px] text-[var(--color-muted-foreground)]">{s.publisher}</p>
                        </td>
                        <td className="px-4 py-2.5">{s.technology}</td>
                        <td className="px-4 py-2.5 font-mono text-[11px]">{s.license}</td>
                        <td className="px-4 py-2.5 font-mono text-[11px]">{s.verificationStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* JSON & CSV CONTENT IMPORTER */}
          {activeTab === "import" && (
            <div className="surface-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-[var(--color-heading)]">
                    Bulk Content Importer (JSON & CSV)
                  </h2>
                  <p className="text-xs text-[var(--color-muted-foreground)]">
                    Validasi skema otomatis + transaksi SQL atomik. Materi impor diset default ke{" "}
                    <code>draft</code> agar melewati tinjauan sebelum publikasi.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setImportFormat("json");
                      setImportPayload(SAMPLE_JSON_IMPORT);
                    }}
                    className={importFormat === "json" ? "btn-primary h-8 text-xs" : "btn-secondary h-8 text-xs"}
                  >
                    Template JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setImportFormat("csv");
                      setImportPayload(SAMPLE_CSV_IMPORT);
                    }}
                    className={importFormat === "csv" ? "btn-primary h-8 text-xs" : "btn-secondary h-8 text-xs"}
                  >
                    Template CSV
                  </button>
                </div>
              </div>

              <form onSubmit={handleRunImport} className="space-y-3">
                <label htmlFor="cms-import-textarea" className="sr-only">
                  Payload impor JSON atau CSV
                </label>
                <textarea
                  id="cms-import-textarea"
                  rows={14}
                  value={importPayload}
                  onChange={(e) => setImportPayload(e.target.value)}
                  className="input-field font-mono text-xs leading-relaxed"
                />
                <button type="submit" disabled={busy} className="btn-primary">
                  <FileUp className="h-4 w-4" aria-hidden="true" />
                  Validasi & Impor ({importFormat.toUpperCase()})
                </button>
              </form>

              {importReport && (
                <pre className="overflow-x-auto rounded-lg bg-[var(--color-code-bg)] p-4 font-mono text-xs text-[var(--color-code-fg)]">
                  {JSON.stringify(importReport, null, 2)}
                </pre>
              )}
            </div>
          )}

          {/* USERS & RBAC (ADMIN ONLY) */}
          {activeTab === "users" && user.role === "admin" && (
            <div className="surface-card overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-muted)]/50 font-mono uppercase text-[var(--color-muted-foreground)]">
                  <tr>
                    <th className="px-4 py-3">Pengguna</th>
                    <th className="px-4 py-3">Target/Hari</th>
                    <th className="px-4 py-3">Enroll / Selesai</th>
                    <th className="px-4 py-3">Role (RBAC)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[var(--color-heading)]">{u.name}</p>
                        <p className="font-mono text-[11px] text-[var(--color-muted-foreground)]">
                          {u.email}
                        </p>
                      </td>
                      <td className="px-4 py-3 font-mono tabular-nums">{u.dailyGoalMinutes} mnt</td>
                      <td className="px-4 py-3 font-mono tabular-nums">
                        {u.enrolledCount} kursus · {u.completedLessons} lesson
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Ubah role ${u.email}`}
                          value={u.role}
                          disabled={u.id === user.id}
                          onChange={(e) => handleRoleChange(u.id, e.target.value as RoleName)}
                          className="input-field h-8 py-1 text-xs w-32"
                        >
                          <option value="student">student</option>
                          <option value="instructor">instructor</option>
                          <option value="admin">admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
