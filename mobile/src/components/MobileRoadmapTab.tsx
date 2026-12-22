import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Flag,
  PlaySquare,
  Upload,
} from "lucide-react";
import {
  MOBILE_COURSES,
  MOBILE_TOTAL_LESSONS,
} from "@mobile/lib/data";
import {
  exportUserStateJson,
  parseImportedState,
  type MobileUserState,
} from "@mobile/lib/storage";

interface StageNode {
  label: string;
  sublabel: string;
  courseSlug: string;
  lessonSlug: string;
  alt?: boolean;
}

const STAGES: Array<{
  step: string;
  title: string;
  note: string;
  nodes: StageNode[];
  checkpoints: string[];
}> = [
  {
    step: "Tahap 1",
    title: "Web & Frontend Core + Git",
    note: "Mulai dari sini — pondasi web, HTML/CSS, JS, npm & Git",
    nodes: [
      { label: "Internet, DNS & HTTP", sublabel: "T01", courseSlug: "fundamental-ilmu-komputer-web", lessonSlug: "siklus-client-server-dns-http" },
      { label: "HTML5 Semantik", sublabel: "T02", courseSlug: "html-semantik-modern-css-tailwind", lessonSlug: "semantic-html5-aksesibilitas" },
      { label: "CSS Flexbox & Grid", sublabel: "T02", courseSlug: "html-semantik-modern-css-tailwind", lessonSlug: "box-model-flexbox-css-grid" },
      { label: "JavaScript & Async", sublabel: "T03", courseSlug: "javascript-modern-dom-async", lessonSlug: "scope-closure-array-methods" },
      { label: "npm & Vite Tooling", sublabel: "T03", courseSlug: "javascript-modern-dom-async", lessonSlug: "es-modules-npm-vite-tooling" },
      { label: "Git & GitHub Flow", sublabel: "T08", courseSlug: "software-engineering-git-clean-code-testing", lessonSlug: "git-branching-conventional-commits" },
    ],
    checkpoints: ["Static Webpages", "Interactivity", "Collaborative Work"],
  },
  {
    step: "Tahap 2",
    title: "Modern Frontend UI & TypeScript",
    note: "Tailwind v4, TypeScript Strict, React 19 & Next.js App Router",
    nodes: [
      { label: "Tailwind CSS v4", sublabel: "T02", courseSlug: "html-semantik-modern-css-tailwind", lessonSlug: "utility-first-design-tokens-tailwind" },
      { label: "TypeScript Strict", sublabel: "T04", courseSlug: "typescript-praktis-fullstack", lessonSlug: "type-system-interfaces-unions" },
      { label: "React 19 & Hooks", sublabel: "T05", courseSlug: "frontend-react-nextjs-app-router", lessonSlug: "thinking-in-react-derived-state" },
      { label: "Next.js App Router", sublabel: "T05", courseSlug: "frontend-react-nextjs-app-router", lessonSlug: "server-vs-client-components-nextjs" },
      { label: "State, TanStack & CWV", sublabel: "T05", courseSlug: "frontend-react-nextjs-app-router", lessonSlug: "state-management-tanstack-query-abortcontroller" },
      { label: "UI/UX & Figma", sublabel: "T10", courseSlug: "ui-ux-design-system-figma-handoff", lessonSlug: "ia-user-flow-hierarki-visual", alt: true },
    ],
    checkpoints: ["Frontend Apps"],
  },
  {
    step: "Tahap 3",
    title: "Backend, Database & Real-Time APIs",
    note: "Backend starts here — Node/Express atau Laravel + PostgreSQL, Redis & S3",
    nodes: [
      { label: "Node.js & Express", sublabel: "T06", courseSlug: "backend-nodejs-express-rest-api", lessonSlug: "rest-api-middleware-error-handling" },
      { label: "PHP 8 & Laravel 12", sublabel: "T06·Alt", courseSlug: "backend-php8-laravel-fullstack", lessonSlug: "laravel-mvc-form-request-resources", alt: true },
      { label: "PostgreSQL & Joins", sublabel: "T07", courseSlug: "database-engineering-sql-postgresql", lessonSlug: "erd-normalisasi-foreign-key" },
      { label: "Prisma & MongoDB", sublabel: "T07", courseSlug: "database-engineering-sql-postgresql", lessonSlug: "orm-prisma-drizzle-migrations-pooling" },
      { label: "JWT, OAuth & Redis", sublabel: "T06", courseSlug: "backend-realtime-storage-oauth-graphql", lessonSlug: "oauth2-refresh-token-rate-limiting" },
      { label: "WebSockets, S3 & Webhook", sublabel: "T06", courseSlug: "backend-realtime-storage-oauth-graphql", lessonSlug: "websockets-sse-realtime-architecture" },
    ],
    checkpoints: ["Simple CRUD Apps", "Complete Fullstack App"],
  },
  {
    step: "Tahap 4",
    title: "System Design, DevOps, AWS & IaC",
    note: "DevOps starts here — Linux, Docker, AWS (EC2/VPC/S3/Route53/SES), Monit, CI/CD & Terraform",
    nodes: [
      { label: "System Design (20)", sublabel: "T08", courseSlug: "system-design-scalability-architecture", lessonSlug: "monolith-microservices-load-balancing" },
      { label: "Linux CLI & SSH", sublabel: "T09", courseSlug: "devops-linux-docker-nginx-security", lessonSlug: "linux-cli-ssh-key-vps" },
      { label: "Docker, NGINX & OWASP", sublabel: "T09", courseSlug: "devops-linux-docker-nginx-security", lessonSlug: "docker-multistage-nginx-ssl" },
      { label: "AWS (EC2·VPC·S3·SES)", sublabel: "T09", courseSlug: "cloud-aws-terraform-ansible-monitoring", lessonSlug: "aws-iam-vpc-ec2-fundamentals" },
      { label: "Monit & Backup 3-2-1", sublabel: "T09", courseSlug: "cloud-aws-terraform-ansible-monitoring", lessonSlug: "server-monitoring-monit-prometheus-backup321" },
      { label: "CI/CD, Ansible & Terraform", sublabel: "T09", courseSlug: "cloud-aws-terraform-ansible-monitoring", lessonSlug: "iac-terraform-ansible-automation" },
    ],
    checkpoints: ["Deployment & Monitoring", "CI/CD & Infrastructure"],
  },
  {
    step: "Tahap 5",
    title: "Data, AI Engineering & Capstone",
    note: "Bonus pembeda 2026 — SQL Analytics, AI Agent/RAG & Capstone Production",
    nodes: [
      { label: "Python ETL & SQL", sublabel: "T11", courseSlug: "data-engineering-analytics-python-sql", lessonSlug: "cte-sql-window-functions", alt: true },
      { label: "AI Agent & RAG", sublabel: "T12", courseSlug: "ai-assisted-development-rag-apps", lessonSlug: "workflow-ai-coding-verifikasi", alt: true },
      { label: "Testing & Clean Code", sublabel: "T08", courseSlug: "software-engineering-git-clean-code-testing", lessonSlug: "testing-trophy-unit-integration-playwright" },
      { label: "Capstone SaaS Launch", sublabel: "T13", courseSlug: "capstone-fullstack-production", lessonSlug: "strategi-vertical-slice-1-4-jam" },
    ],
    checkpoints: ["Portfolio & Siap Kerja/Magang"],
  },
];

export function MobileRoadmapTab({
  state,
  onOpenLesson,
  onNavigateTab,
  onUpdateState,
}: {
  state: MobileUserState;
  onOpenLesson: (courseSlug: string, lessonSlug: string) => void;
  onNavigateTab: (tab: "roadmap" | "courses" | "ultimate" | "tips" | "lab") => void;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const completedCount = Object.values(state.completedLessons).filter(Boolean).length;
  const pctTotal = Math.round((completedCount / Math.max(1, MOBILE_TOTAL_LESSONS)) * 100);
  const quizzesPassed = Object.values(state.quizBestScores).filter((s) => s >= 70).length;

  function coursePct(courseSlug: string): number {
    const course = MOBILE_COURSES.find((c) => c.slug === courseSlug);
    if (!course || course.lessonCount === 0) return 0;
    const done = course.flatLessons.filter((l) => Boolean(state.completedLessons[l.slug])).length;
    return Math.round((done / course.lessonCount) * 100);
  }

  function handleExport() {
    const json = exportUserStateJson(state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `stackcraft-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupMsg("File backup JSON berhasil diunduh ke HP.");
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedState(String(reader.result ?? ""));
      if (!parsed) {
        setBackupMsg("File backup tidak valid.");
        return;
      }
      onUpdateState(() => parsed);
      setBackupMsg("Progress & catatan berhasil dipulihkan!");
    };
    reader.readAsText(file);
  }

  return (
    <div className="space-y-5">
      {/* Personal Welcome & Continue Card */}
      <section className="surface-card p-4 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
              StackCraft Android · Offline Studio
            </div>
            <h1 className="text-xl font-extrabold leading-tight mt-0.5" style={{ color: "var(--fg-primary)" }}>
              Peta Belajar Fullstack Kamu
            </h1>
          </div>
          <span
            className="rounded-lg px-2.5 py-1 font-mono text-xs font-extrabold"
            style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
          >
            {pctTotal}%
          </span>
        </div>

        {/* Continue Learning Shortcut */}
        {state.lastVisited && (
          <div
            className="rounded-xl border p-3.5 space-y-2"
            style={{
              backgroundColor: "var(--accent-primary-soft)",
              borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
            }}
          >
            <div className="text-[11px] font-bold uppercase font-mono" style={{ color: "var(--accent-primary)" }}>
              Lanjutkan Terakhir Dibuka
            </div>
            <div className="text-sm font-bold leading-snug" style={{ color: "var(--fg-primary)" }}>
              {state.lastVisited.courseTitle}
            </div>
            <div className="text-xs truncate" style={{ color: "var(--fg-secondary)" }}>
              {state.lastVisited.lessonTitle}
            </div>
            <button
              type="button"
              onClick={() =>
                onOpenLesson(state.lastVisited!.courseSlug, state.lastVisited!.lessonSlug)
              }
              className="btn-primary w-full h-10 text-xs"
            >
              Tonton &amp; Lanjut Ngoding
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Compact KPI Strip */}
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: "Materi", val: `${completedCount}/${MOBILE_TOTAL_LESSONS}`, col: "var(--status-success)" },
            { label: "Kursus", val: `${MOBILE_COURSES.length}`, col: "var(--fg-primary)" },
            { label: "Kuis Lulus", val: `${quizzesPassed}/14`, col: "var(--accent-primary)" },
            { label: "Tips Vault", val: "50", col: "var(--status-warning)" },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-xl border py-2 px-1"
              style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
            >
              <div className="font-mono text-sm font-extrabold tabular-nums" style={{ color: k.col }}>
                {k.val}
              </div>
              <div className="text-[10px] font-medium" style={{ color: "var(--fg-muted)" }}>
                {k.label}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Shortcuts */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onNavigateTab("ultimate")}
            className="btn-secondary h-10 text-xs"
          >
            <PlaySquare className="h-4 w-4 text-red-600" aria-hidden="true" />
            Full Course Ultimate
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab("tips")}
            className="btn-secondary h-10 text-xs"
          >
            Tips &amp; Vault (50)
          </button>
        </div>
      </section>

      {/* Interactive Visual Fullstack Roadmap Flowchart */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div>
            <h2 className="text-base font-extrabold" style={{ color: "var(--fg-primary)" }}>
              Roadmap Fullstack Interaktif
            </h2>
            <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
              Ketuk kotak mana saja untuk langsung masuk video &amp; live code lab
            </p>
          </div>
          <a
            href="https://roadmap.sh/full-stack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold"
            style={{ color: "var(--accent-primary)" }}
          >
            roadmap.sh
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        {STAGES.map((stage, sIdx) => (
          <div key={stage.step}>
            <div className="surface-card p-3.5 space-y-3">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase"
                    style={{
                      backgroundColor: "var(--accent-primary)",
                      color: "var(--accent-primary-fg)",
                    }}
                  >
                    {stage.step}
                  </span>
                  <h3 className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                    {stage.title}
                  </h3>
                </div>
                <p className="mt-1 text-[11px]" style={{ color: "var(--fg-muted)" }}>
                  {stage.note}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {stage.nodes.map((n) => {
                  const pct = coursePct(n.courseSlug);
                  const isDone = pct >= 100;
                  const isStarted = pct > 0 && pct < 100;
                  let bg = "var(--status-warning-soft)";
                  let border = "color-mix(in srgb, var(--status-warning) 50%, transparent)";
                  if (isDone) {
                    bg = "var(--status-success-soft)";
                    border = "var(--status-success)";
                  } else if (isStarted) {
                    bg = "var(--accent-primary-soft)";
                    border = "var(--accent-primary)";
                  } else if (n.alt) {
                    bg = "var(--bg-canvas)";
                    border = "var(--border-strong)";
                  }
                  return (
                    <button
                      key={n.label}
                      type="button"
                      onClick={() => onOpenLesson(n.courseSlug, n.lessonSlug)}
                      className="flex flex-col justify-between rounded-xl border-2 p-2.5 text-left active:scale-[0.98] transition-transform cursor-pointer"
                      style={{ backgroundColor: bg, borderColor: border }}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-mono text-[10px] font-bold opacity-70" style={{ color: "var(--fg-primary)" }}>
                          {n.sublabel}
                        </span>
                        {isDone ? (
                          <CheckCircle2 className="h-3.5 w-3.5" style={{ color: "var(--status-success)" }} />
                        ) : isStarted ? (
                          <span
                            className="rounded px-1 font-mono text-[10px] font-bold"
                            style={{ backgroundColor: "var(--accent-primary)", color: "var(--accent-primary-fg)" }}
                          >
                            {pct}%
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 text-xs font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                        {n.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {stage.checkpoints.map((cp) => (
                  <button
                    key={cp}
                    type="button"
                    onClick={() => onNavigateTab("lab")}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-[10px] font-bold text-white cursor-pointer"
                  >
                    <Flag className="h-2.5 w-2.5 text-amber-400" aria-hidden="true" />
                    {cp}
                  </button>
                ))}
              </div>
            </div>

            {sIdx < STAGES.length - 1 && (
              <div className="flex justify-center py-1" aria-hidden="true">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full border"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--accent-primary)",
                    color: "var(--accent-primary)",
                  }}
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </span>
              </div>
            )}
          </div>
        ))}
      </section>

      {/* Daily Goal + Offline JSON Backup / Restore */}
      <section className="surface-card p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
            Target Belajar &amp; Backup HP
          </h3>
          <span className="font-mono text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
            {state.dailyGoalMinutes} mnt/hari
          </span>
        </div>

        <div className="grid grid-cols-4 gap-2">
          {[60, 90, 120, 240].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => onUpdateState((prev) => ({ ...prev, dailyGoalMinutes: m }))}
              className="rounded-xl border py-2 font-mono text-xs font-bold cursor-pointer"
              style={
                state.dailyGoalMinutes === m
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
              {m / 60}j
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button type="button" onClick={handleExport} className="btn-secondary h-9 text-xs">
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export Backup
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="btn-secondary h-9 text-xs"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Restore JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {backupMsg && (
          <p className="text-xs font-semibold" style={{ color: "var(--status-success)" }}>
            {backupMsg}
          </p>
        )}
      </section>
    </div>
  );
}
