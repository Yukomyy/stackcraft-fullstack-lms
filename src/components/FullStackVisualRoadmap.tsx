"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowDown,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Flag,
  Lightbulb,
  Map as MapIcon,
  Maximize2,
  PlaySquare,
  X,
} from "lucide-react";

export interface RoadmapCourseProgress {
  progressPercent: number;
  completedLessons: number;
  lessonCount: number;
  firstLessonSlug: string | null;
}

interface RoadmapNode {
  label: string;
  sublabel: string;
  courseSlug: string;
  lessonSlug?: string;
  accent?: "core" | "alt";
}

interface RoadmapStage {
  id: string;
  step: string;
  title: string;
  phaseNote: string;
  nodes: RoadmapNode[];
  checkpoints: Array<{ label: string; href: string }>;
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: "stage-1",
    step: "Tahap 1",
    title: "Web & Frontend Core + Version Control",
    phaseNote: "Mulai dari sini — pondasi cara kerja web, HTML/CSS, JavaScript, npm & Git",
    nodes: [
      {
        label: "Internet, DNS & HTTP",
        sublabel: "Track 01",
        courseSlug: "fundamental-ilmu-komputer-web",
        lessonSlug: "siklus-client-server-dns-http",
      },
      {
        label: "HTML5 Semantik",
        sublabel: "Track 02",
        courseSlug: "html-semantik-modern-css-tailwind",
        lessonSlug: "semantic-html5-aksesibilitas",
      },
      {
        label: "CSS Flexbox, Grid & Subgrid",
        sublabel: "Track 02",
        courseSlug: "html-semantik-modern-css-tailwind",
        lessonSlug: "box-model-flexbox-css-grid",
      },
      {
        label: "JavaScript, DOM & Async",
        sublabel: "Track 03",
        courseSlug: "javascript-modern-dom-async",
        lessonSlug: "scope-closure-array-methods",
      },
      {
        label: "npm, ES Modules & Vite",
        sublabel: "Track 03",
        courseSlug: "javascript-modern-dom-async",
        lessonSlug: "es-modules-npm-vite-tooling",
      },
      {
        label: "Git & GitHub Flow",
        sublabel: "Track 08",
        courseSlug: "software-engineering-git-clean-code-testing",
        lessonSlug: "git-branching-conventional-commits",
      },
    ],
    checkpoints: [
      { label: "Checkpoint — Static Webpages", href: "/projects" },
      { label: "Checkpoint — Interactivity", href: "/playground" },
      { label: "Checkpoint — Collaborative Work", href: "/full-courses#npm-git-github" },
    ],
  },
  {
    id: "stage-2",
    step: "Tahap 2",
    title: "Modern Frontend UI & TypeScript",
    phaseNote: "Styling utility-first, static typing, komponen React 19 & Next.js App Router",
    nodes: [
      {
        label: "Tailwind CSS v4",
        sublabel: "Track 02",
        courseSlug: "html-semantik-modern-css-tailwind",
        lessonSlug: "utility-first-design-tokens-tailwind",
      },
      {
        label: "TypeScript Strict",
        sublabel: "Track 04",
        courseSlug: "typescript-praktis-fullstack",
        lessonSlug: "type-system-interfaces-unions",
      },
      {
        label: "React 19 & Hooks",
        sublabel: "Track 05",
        courseSlug: "frontend-react-nextjs-app-router",
        lessonSlug: "thinking-in-react-derived-state",
      },
      {
        label: "Next.js 15/16 App Router",
        sublabel: "Track 05",
        courseSlug: "frontend-react-nextjs-app-router",
        lessonSlug: "server-vs-client-components-nextjs",
      },
      {
        label: "State, TanStack & CWV",
        sublabel: "Track 05",
        courseSlug: "frontend-react-nextjs-app-router",
        lessonSlug: "state-management-tanstack-query-abortcontroller",
      },
      {
        label: "UI/UX & Figma Handoff",
        sublabel: "Track 10",
        courseSlug: "ui-ux-design-system-figma-handoff",
        lessonSlug: "ia-user-flow-hierarki-visual",
        accent: "alt",
      },
    ],
    checkpoints: [{ label: "Checkpoint — Frontend Apps", href: "/projects" }],
  },
  {
    id: "stage-3",
    step: "Tahap 3",
    title: "Backend, Database, Auth & Real-Time APIs",
    phaseNote: "Backend starts here — pilih Node.js/Express atau PHP 8/Laravel + SQL, Redis & S3",
    nodes: [
      {
        label: "Node.js & Express REST API",
        sublabel: "Track 06",
        courseSlug: "backend-nodejs-express-rest-api",
        lessonSlug: "rest-api-middleware-error-handling",
      },
      {
        label: "PHP 8 & Laravel 12",
        sublabel: "Track 06 · Alt",
        courseSlug: "backend-php8-laravel-fullstack",
        lessonSlug: "laravel-mvc-form-request-resources",
        accent: "alt",
      },
      {
        label: "PostgreSQL, ERD & SQL Joins",
        sublabel: "Track 07",
        courseSlug: "database-engineering-sql-postgresql",
        lessonSlug: "erd-normalisasi-foreign-key",
      },
      {
        label: "ORM Prisma & MongoDB",
        sublabel: "Track 07",
        courseSlug: "database-engineering-sql-postgresql",
        lessonSlug: "orm-prisma-drizzle-migrations-pooling",
      },
      {
        label: "JWT, OAuth 2.0 & Redis",
        sublabel: "Track 06–07",
        courseSlug: "backend-realtime-storage-oauth-graphql",
        lessonSlug: "oauth2-refresh-token-rate-limiting",
      },
      {
        label: "WebSockets, S3 & Webhooks",
        sublabel: "Track 06",
        courseSlug: "backend-realtime-storage-oauth-graphql",
        lessonSlug: "websockets-sse-realtime-architecture",
      },
    ],
    checkpoints: [
      { label: "Checkpoint — Simple CRUD Apps", href: "/projects" },
      { label: "Checkpoint — Complete Fullstack App", href: "/full-courses#backend-database" },
    ],
  },
  {
    id: "stage-4",
    step: "Tahap 4",
    title: "System Design, DevOps, AWS Cloud & IaC",
    phaseNote: "DevOps starts here — Linux, Docker, AWS (EC2/VPC/S3/Route53/SES), Monitoring, CI/CD & Terraform",
    nodes: [
      {
        label: "System Design (20 Konsep)",
        sublabel: "Track 08",
        courseSlug: "system-design-scalability-architecture",
        lessonSlug: "monolith-microservices-load-balancing",
      },
      {
        label: "Linux CLI & VPS SSH",
        sublabel: "Track 09",
        courseSlug: "devops-linux-docker-nginx-security",
        lessonSlug: "linux-cli-ssh-key-vps",
      },
      {
        label: "Docker, NGINX & OWASP",
        sublabel: "Track 09",
        courseSlug: "devops-linux-docker-nginx-security",
        lessonSlug: "docker-multistage-nginx-ssl",
      },
      {
        label: "AWS (EC2·VPC·S3·Route53·SES)",
        sublabel: "Track 09",
        courseSlug: "cloud-aws-terraform-ansible-monitoring",
        lessonSlug: "aws-iam-vpc-ec2-fundamentals",
      },
      {
        label: "Monit, Grafana & Backup 3-2-1",
        sublabel: "Track 09",
        courseSlug: "cloud-aws-terraform-ansible-monitoring",
        lessonSlug: "server-monitoring-monit-prometheus-backup321",
      },
      {
        label: "GitHub Actions, Ansible & Terraform",
        sublabel: "Track 09",
        courseSlug: "cloud-aws-terraform-ansible-monitoring",
        lessonSlug: "iac-terraform-ansible-automation",
      },
    ],
    checkpoints: [
      { label: "Checkpoint — Deployment & Monitoring", href: "/projects" },
      { label: "Checkpoint — CI/CD & Infrastructure", href: "/full-courses#monitoring-cicd-iac" },
    ],
  },
  {
    id: "stage-5",
    step: "Tahap 5",
    title: "Data Analytics, AI Engineering & Capstone Production",
    phaseNote: "Bonus pembeda 2026 — SQL Analytics, AI Agent/RAG & proyek portofolio siap kerja/magang",
    nodes: [
      {
        label: "Python ETL & SQL Analytics",
        sublabel: "Track 11",
        courseSlug: "data-engineering-analytics-python-sql",
        lessonSlug: "cte-sql-window-functions",
        accent: "alt",
      },
      {
        label: "AI Coding Agent & RAG",
        sublabel: "Track 12",
        courseSlug: "ai-assisted-development-rag-apps",
        lessonSlug: "workflow-ai-coding-verifikasi",
        accent: "alt",
      },
      {
        label: "Testing Trophy & Clean Code",
        sublabel: "Track 08",
        courseSlug: "software-engineering-git-clean-code-testing",
        lessonSlug: "testing-trophy-unit-integration-playwright",
      },
      {
        label: "Capstone SaaS & Interview",
        sublabel: "Track 13",
        courseSlug: "capstone-fullstack-production",
        lessonSlug: "strategi-vertical-slice-1-4-jam",
      },
    ],
    checkpoints: [{ label: "Checkpoint — Portfolio & Siap Magang / Kerja", href: "/projects" }],
  },
];

interface Props {
  progressByCourse: Record<string, RoadmapCourseProgress>;
  totalLessons: number;
  completedLessons: number;
  compactDefault?: boolean;
  headingTitle?: string;
}

export function FullStackVisualRoadmap({
  progressByCourse,
  totalLessons,
  completedLessons,
  compactDefault = false,
  headingTitle = "Peta Visual Roadmap Fullstack (Interaktif · Gaya roadmap.sh)",
}: Props) {
  const [expanded, setExpanded] = useState(!compactDefault);
  const [modalOpen, setModalOpen] = useState(false);

  const overallPercent =
    totalLessons > 0 ? Math.min(100, Math.round((completedLessons / totalLessons) * 100)) : 0;

  function renderDiagramBody() {
    return (
      <div className="space-y-4">
        {/* Legend Bar */}
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs"
          style={{
            backgroundColor: "var(--bg-canvas)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex flex-wrap items-center gap-3 font-medium">
            <span className="inline-flex items-center gap-1.5" style={{ color: "var(--fg-primary)" }}>
              <span
                className="h-3 w-3 rounded border"
                style={{
                  backgroundColor: "var(--status-warning-soft)",
                  borderColor: "var(--status-warning)",
                }}
              />
              Topik Inti (Klik = Langsung Belajar)
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: "var(--fg-primary)" }}>
              <span
                className="h-3 w-3 rounded border"
                style={{
                  backgroundColor: "var(--accent-primary-soft)",
                  borderColor: "var(--accent-primary)",
                }}
              />
              Sedang Dipelajari / Jalur Alt
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: "var(--fg-primary)" }}>
              <span
                className="h-3 w-3 rounded border"
                style={{
                  backgroundColor: "var(--status-success-soft)",
                  borderColor: "var(--status-success)",
                }}
              />
              Selesai 100%
            </span>
            <span className="inline-flex items-center gap-1.5" style={{ color: "var(--fg-primary)" }}>
              <span className="h-3 w-3 rounded bg-slate-800 dark:bg-slate-200" />
              Checkpoint Proyek
            </span>
          </div>

          <span className="font-mono font-bold tabular-nums" style={{ color: "var(--accent-primary)" }}>
            Progress Total: {completedLessons}/{totalLessons} ({overallPercent}%)
          </span>
        </div>

        {/* Connected Flowchart Stages */}
        <div className="relative space-y-3">
          {ROADMAP_STAGES.map((stage, stageIdx) => (
            <div key={stage.id}>
              <div
                className="rounded-2xl border p-4 sm:p-5 space-y-3.5"
                style={{
                  backgroundColor: "var(--bg-canvas)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                {/* Stage Header Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded-lg px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase"
                      style={{
                        backgroundColor: "var(--accent-primary)",
                        color: "var(--accent-primary-fg)",
                      }}
                    >
                      {stage.step}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold" style={{ color: "var(--fg-primary)" }}>
                      {stage.title}
                    </h3>
                  </div>
                  <span className="text-xs" style={{ color: "var(--fg-muted)" }}>
                    {stage.phaseNote}
                  </span>
                </div>

                {/* Flowchart Topic Nodes Grid (connected left-to-right visually) */}
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                  {stage.nodes.map((node, nIdx) => {
                    const prog = progressByCourse[node.courseSlug];
                    const pct = prog?.progressPercent ?? 0;
                    const isDone = pct >= 100;
                    const isStarted = pct > 0 && pct < 100;
                    const targetSlug = node.lessonSlug || prog?.firstLessonSlug;
                    const href = targetSlug
                      ? `/learn/${node.courseSlug}/${targetSlug}`
                      : `/courses/${node.courseSlug}`;

                    let bg = "var(--status-warning-soft)";
                    let border = "color-mix(in srgb, var(--status-warning) 50%, transparent)";
                    let textCol = "var(--fg-primary)";

                    if (isDone) {
                      bg = "var(--status-success-soft)";
                      border = "var(--status-success)";
                    } else if (isStarted) {
                      bg = "var(--accent-primary-soft)";
                      border = "var(--accent-primary)";
                    } else if (node.accent === "alt") {
                      bg = "var(--bg-surface)";
                      border = "var(--border-strong)";
                    }

                    return (
                      <Link
                        key={`${stage.id}-${nIdx}`}
                        href={href}
                        onClick={() => setModalOpen(false)}
                        className="group relative flex flex-col justify-between rounded-xl border-2 px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:shadow-sm"
                        style={{
                          backgroundColor: bg,
                          borderColor: border,
                          color: textCol,
                        }}
                      >
                        <div className="flex items-start justify-between gap-1">
                          <span className="font-mono text-[10px] font-bold uppercase opacity-75">
                            {node.sublabel}
                          </span>
                          {isDone ? (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: "var(--status-success)" }}
                              aria-hidden="true"
                            />
                          ) : isStarted ? (
                            <span
                              className="rounded px-1 py-0.2 font-mono text-[10px] font-bold"
                              style={{
                                backgroundColor: "var(--accent-primary)",
                                color: "var(--accent-primary-fg)",
                              }}
                            >
                              {pct}%
                            </span>
                          ) : null}
                        </div>
                        <div className="mt-1 text-xs font-extrabold leading-snug group-hover:underline">
                          {node.label}
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Dark Checkpoint Milestone Pills (roadmap.sh visual grammar) */}
                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                  {stage.checkpoints.map((cp) => (
                    <Link
                      key={cp.label}
                      href={cp.href}
                      onClick={() => setModalOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1 font-mono text-[11px] font-bold text-white transition-opacity hover:opacity-90"
                    >
                      <Flag className="h-3 w-3 text-amber-400" aria-hidden="true" />
                      <span>{cp.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Vertical Connector Arrow Between Stages */}
              {stageIdx < ROADMAP_STAGES.length - 1 && (
                <div className="flex justify-center py-1" aria-hidden="true">
                  <div
                    className="flex h-6 w-6 items-center justify-center rounded-full border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--accent-primary)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Shortcut Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
            Terinspirasi dari struktur jalur{" "}
            <a
              href="https://roadmap.sh/full-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
              style={{ color: "var(--accent-primary)" }}
            >
              roadmap.sh/full-stack
            </a>{" "}
            — setiap kotak langsung tertaut ke video 2025–2026 &amp; live code editor di StackCraft.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <Link href="/full-courses" className="btn-secondary h-8 px-3 text-xs">
              <PlaySquare className="h-3.5 w-3.5 text-red-600" aria-hidden="true" />
              Full Course Ultimate
            </Link>
            <Link href="/tips-tricks" className="btn-secondary h-8 px-3 text-xs">
              <Lightbulb className="h-3.5 w-3.5" style={{ color: "var(--status-warning)" }} aria-hidden="true" />
              Tips &amp; Vault (50)
            </Link>
            <a
              href="https://roadmap.sh/full-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-8 px-3 text-xs"
            >
              Peta Resmi roadmap.sh
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="surface-card overflow-hidden">
        <div
          className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
          style={{
            backgroundColor: "var(--bg-elevated)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--accent-primary-soft)",
                color: "var(--accent-primary)",
              }}
            >
              <MapIcon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold" style={{ color: "var(--fg-primary)" }}>
                  {headingTitle}
                </h2>
                <span
                  className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                  style={{
                    backgroundColor: "var(--accent-primary-soft)",
                    color: "var(--accent-primary)",
                  }}
                >
                  5 Tahap · 28 Node Klik-Langsung
                </span>
              </div>
              <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
                Gambaran besar perjalanan Fullstack dari HTML/CSS sampai AWS, Terraform &amp; AI — klik kotak mana saja untuk langsung belajar.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="btn-secondary h-9 px-3 text-xs"
              title="Buka tampilan layar penuh"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Perbesar Peta
            </button>
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              aria-expanded={expanded}
              className="btn-secondary h-9 px-3 text-xs"
            >
              {expanded ? (
                <>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  Ringkas
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  Buka Peta
                </>
              )}
            </button>
          </div>
        </div>

        {expanded && <div className="p-5">{renderDiagramBody()}</div>}
      </section>

      {/* Fullscreen Visual Roadmap Lightbox Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Peta Visual Roadmap Fullstack Layar Penuh"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-popover)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center justify-between gap-3 border-b px-5 py-3.5"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="flex items-center gap-2 text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                <Compass className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
                <span>Peta Lengkap Fullstack Developer (Mode Layar Penuh)</span>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup peta layar penuh"
                className="btn-secondary h-8 w-8 p-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-y-auto p-5">{renderDiagramBody()}</div>
          </div>
        </div>
      )}
    </>
  );
}
