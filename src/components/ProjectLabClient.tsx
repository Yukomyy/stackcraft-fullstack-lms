"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, FolderKanban, GitBranch, Globe, Save } from "lucide-react";
import type { ProjectItem } from "@/types/lms";
import { DifficultyBadge } from "@/components/StatusBadge";

export function ProjectLabClient({
  isAuthenticated,
  projects,
}: {
  isAuthenticated: boolean;
  projects: ProjectItem[];
}) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<number>(projects[0]?.id ?? 0);
  const active = projects.find((p) => p.id === selectedId) ?? projects[0] ?? null;

  const [repoUrl, setRepoUrl] = useState(active?.submission?.repoUrl ?? "");
  const [demoUrl, setDemoUrl] = useState(active?.submission?.demoUrl ?? "");
  const [reflectionNotes, setReflectionNotes] = useState(active?.submission?.reflectionNotes ?? "");
  const [completedMilestones, setCompletedMilestones] = useState<string[]>(
    active?.submission?.completedMilestones ?? []
  );
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function selectProject(p: ProjectItem) {
    setSelectedId(p.id);
    setRepoUrl(p.submission?.repoUrl ?? "");
    setDemoUrl(p.submission?.demoUrl ?? "");
    setReflectionNotes(p.submission?.reflectionNotes ?? "");
    setCompletedMilestones(p.submission?.completedMilestones ?? []);
    setStatusMsg(null);
    setErrorMsg(null);
  }

  function toggleMilestone(mId: string) {
    setCompletedMilestones((prev) =>
      prev.includes(mId) ? prev.filter((x) => x !== mId) : [...prev, mId]
    );
  }

  async function saveSubmission(submitFinal: boolean) {
    if (!active) return;
    if (!isAuthenticated) {
      router.push("/login?next=/projects");
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/projects/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          projectId: active.id,
          repoUrl,
          demoUrl,
          completedMilestones,
          reflectionNotes,
          submitFinal,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menyimpan progress proyek.");
      setStatusMsg(
        submitFinal
          ? "Submission proyek berhasil disimpan dan ditandai terkirim."
          : "Progress milestone tersimpan di database."
      );
      router.refresh();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
      {/* Project List */}
      <aside className="space-y-3">
        {projects.map((p) => {
          const isSelected = active?.id === p.id;
          const doneCount = p.submission?.completedMilestones.length ?? 0;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => selectProject(p)}
              className={`surface-card w-full p-4 text-left cursor-pointer transition-colors ${
                isSelected
                  ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50"
                  : "hover:border-[var(--color-accent)]/40"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[var(--color-accent)]">
                  <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                  Project Lab
                </span>
                <DifficultyBadge level={p.difficulty} />
              </div>
              <h2 className="mt-2 text-sm font-semibold text-[var(--color-heading)]">{p.title}</h2>
              <p className="mt-1 text-xs text-[var(--color-muted-foreground)] truncate">
                {p.courseTitle}
              </p>
              <p className="mt-2 font-mono text-[11px] text-[var(--color-muted-foreground)] tabular-nums">
                Milestone: {doneCount}/{p.milestones.length}
                {p.submission?.status === "submitted" && (
                  <span className="ml-2 text-[var(--color-success)]">· Submitted</span>
                )}
              </p>
            </button>
          );
        })}
      </aside>

      {/* Selected Project Spec & Tracker */}
      {active && (
        <article className="surface-card p-6 sm:p-8 space-y-6 min-w-0">
          <header className="border-b border-[var(--color-border)] pb-5 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/courses/${active.courseSlug}`}
                className="font-mono text-xs text-[var(--color-accent)] hover:underline"
              >
                Terkait: {active.courseTitle}
              </Link>
              <DifficultyBadge level={active.difficulty} />
            </div>
            <h2 className="text-2xl font-bold text-[var(--color-heading)]">{active.title}</h2>
            <p className="text-sm text-[var(--color-foreground)] leading-relaxed">
              {active.problemStatement}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {active.stack.map((s) => (
                <span
                  key={s}
                  className="rounded bg-[var(--color-muted)] px-2 py-0.5 font-mono text-[11px] text-[var(--color-heading)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </header>

          {/* Requirements & Architecture */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4">
              <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                Persyaratan Fungsional (Requirements)
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-foreground)]">
                {active.requirements.map((r, i) => (
                  <li key={i}>• {r}</li>
                ))}
              </ul>
            </section>
            <section className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4 space-y-2.5">
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                  Arsitektur Teknis
                </h3>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                  {active.architectureNotes}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                  Desain Database
                </h3>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                  {active.databaseDesignNotes}
                </p>
              </div>
            </section>
          </div>

          {/* Interactive Milestones */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-[var(--color-heading)]">
              Milestones & Task Checklist
            </h3>
            <div className="space-y-3">
              {active.milestones.map((m, idx) => {
                const checked = completedMilestones.includes(m.id);
                return (
                  <label
                    key={m.id}
                    className={`block rounded-lg border p-4 cursor-pointer transition-colors ${
                      checked
                        ? "border-[var(--color-success)]/40 bg-[var(--color-success-soft)]/50"
                        : "border-[var(--color-border)] bg-[var(--color-background)]"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleMilestone(m.id)}
                        className="mt-1"
                      />
                      <div className="space-y-1.5">
                        <span className="text-sm font-semibold text-[var(--color-heading)]">
                          Milestone {idx + 1}: {m.title}
                        </span>
                        <ul className="space-y-1 text-xs text-[var(--color-muted-foreground)]">
                          {m.tasks.map((t, ti) => (
                            <li key={ti}>— {t}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>

          {/* Expected Output, Testing, Deployment & Portfolio */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="font-semibold text-[var(--color-heading)]">Expected Output</h3>
              <p className="mt-1 text-[var(--color-muted-foreground)]">{active.expectedOutput}</p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="font-semibold text-[var(--color-heading)]">Panduan Pengujian</h3>
              <p className="mt-1 text-[var(--color-muted-foreground)]">{active.testingGuide}</p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="font-semibold text-[var(--color-heading)]">Deployment</h3>
              <p className="mt-1 text-[var(--color-muted-foreground)]">{active.deploymentGuide}</p>
            </div>
            <div className="rounded-lg border border-[var(--color-border)] p-4">
              <h3 className="font-semibold text-[var(--color-heading)]">Presentasi Portofolio</h3>
              <p className="mt-1 text-[var(--color-muted-foreground)]">{active.portfolioGuide}</p>
            </div>
          </div>

          {/* Submission Form */}
          <section className="border-t border-[var(--color-border)] pt-6 space-y-4">
            <h3 className="text-base font-bold text-[var(--color-heading)]">
              Simpan Progress & Submission Proyek
            </h3>

            {errorMsg && (
              <div role="alert" className="rounded-md bg-[var(--color-destructive-soft)] p-3 text-sm text-[var(--color-destructive)]">
                {errorMsg}
              </div>
            )}
            {statusMsg && (
              <div role="status" className="rounded-md bg-[var(--color-success-soft)] p-3 text-sm text-[var(--color-success)]">
                {statusMsg}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="proj-repo" className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--color-heading)]">
                  <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
                  URL Repository GitHub
                </label>
                <input
                  id="proj-repo"
                  type="url"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/username/project-name"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="proj-demo" className="mb-1 flex items-center gap-1.5 text-xs font-medium text-[var(--color-heading)]">
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  URL Live Demo (Opsional)
                </label>
                <input
                  id="proj-demo"
                  type="url"
                  value={demoUrl}
                  onChange={(e) => setDemoUrl(e.target.value)}
                  placeholder="https://project-demo.vercel.app"
                  className="input-field"
                />
              </div>
            </div>

            <div>
              <label htmlFor="proj-notes" className="mb-1 block text-xs font-medium text-[var(--color-heading)]">
                Catatan Arsitektur & Refleksi Pembelajaran
              </label>
              <textarea
                id="proj-notes"
                rows={3}
                value={reflectionNotes}
                onChange={(e) => setReflectionNotes(e.target.value)}
                placeholder="Catat keputusan teknis, kendala yang berhasil dipecahkan, dan hasil test..."
                className="input-field min-h-[90px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={() => saveSubmission(false)}
                className="btn-secondary"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Simpan Progress Milestone
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => saveSubmission(true)}
                className="btn-primary"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Tandai Proyek Selesai & Submit
              </button>
            </div>
          </section>
        </article>
      )}
    </div>
  );
}
