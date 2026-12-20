import type {
  ContentOrigin,
  ContentStatus,
  DifficultyLevel,
  RelevanceStatus,
} from "@/types/lms";

const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; className: string }
> = {
  beginner: {
    label: "Beginner",
    className:
      "bg-[var(--color-success-soft)] text-[var(--color-success)] border border-[var(--color-success)]/25",
  },
  intermediate: {
    label: "Intermediate",
    className:
      "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]/25",
  },
  advanced: {
    label: "Advanced",
    className:
      "bg-[var(--color-warning-soft)] text-[var(--color-warning)] border border-[var(--color-warning)]/25",
  },
};

const STATUS_META: Record<ContentStatus, { label: string; className: string }> = {
  published: {
    label: "Published",
    className:
      "bg-[var(--color-success-soft)] text-[var(--color-success)] border border-[var(--color-success)]/25",
  },
  review: {
    label: "In Review",
    className:
      "bg-[var(--color-warning-soft)] text-[var(--color-warning)] border border-[var(--color-warning)]/25",
  },
  draft: {
    label: "Draft",
    className:
      "bg-[var(--color-muted)] text-[var(--color-muted-foreground)] border border-[var(--color-border)]",
  },
  archived: {
    label: "Archived",
    className:
      "bg-[var(--color-destructive-soft)] text-[var(--color-destructive)] border border-[var(--color-destructive)]/25",
  },
};

const ORIGIN_LABEL: Record<ContentOrigin, string> = {
  ai_original_needs_review: "Materi Orisinal (AI-Assisted · Perlu Review)",
  verified_official_doc: "Dokumentasi Resmi Terverifikasi",
  open_educational_resource: "Open Educational Resource (OER)",
  community_reviewed: "Materi Orisinal Terverifikasi",
};

export function DifficultyBadge({ level }: { level: DifficultyLevel }) {
  const meta = DIFFICULTY_META[level] ?? DIFFICULTY_META.beginner;
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}

export function StatusBadge({ status }: { status: ContentStatus }) {
  const meta = STATUS_META[status] ?? STATUS_META.draft;
  return (
    <span
      className={`inline-flex items-center rounded px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${meta.className}`}
    >
      {meta.label}
    </span>
  );
}

export function ContentOriginBadge({ origin }: { origin: ContentOrigin }) {
  return (
    <span className="inline-flex items-center rounded border border-[var(--color-border)] bg-[var(--color-muted)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-muted-foreground)]">
      {ORIGIN_LABEL[origin] ?? origin}
    </span>
  );
}

const RELEVANCE_STYLE: Record<RelevanceStatus, string> = {
  evergreen:
    "bg-[var(--status-success-soft)] text-[var(--status-success)] border border-[var(--status-success)]/25",
  fresh_2025_2026:
    "bg-[var(--accent-primary-soft)] text-[var(--accent-primary)] border border-[var(--accent-primary)]/25",
  concept_valid_with_updates:
    "bg-[var(--status-warning-soft)] text-[var(--status-warning)] border border-[var(--status-warning)]/25",
};

export function RelevanceBadge({
  status,
  label,
}: {
  status: RelevanceStatus;
  label: string;
}) {
  const cls = RELEVANCE_STYLE[status] ?? RELEVANCE_STYLE.evergreen;
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold leading-tight ${cls}`}
    >
      {label}
    </span>
  );
}
