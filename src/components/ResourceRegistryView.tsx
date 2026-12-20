"use client";

import { useState } from "react";
import { ExternalLink, Search, ShieldCheck } from "lucide-react";
import type { SourceReferenceRecord } from "@/types/lms";

const VERIFY_BADGE: Record<string, { label: string; cls: string }> = {
  verified: {
    label: "Verified Open Source",
    cls: "bg-[var(--color-success-soft)] text-[var(--color-success)] border border-[var(--color-success)]/25",
  },
  reference_only: {
    label: "Link Reference Only",
    cls: "bg-[var(--color-accent-soft)] text-[var(--color-accent)] border border-[var(--color-accent)]/25",
  },
  original_draft: {
    label: "Original AI Draft",
    cls: "bg-[var(--color-warning-soft)] text-[var(--color-warning)] border border-[var(--color-warning)]/25",
  },
  unverified: {
    label: "Pending Review",
    cls: "bg-[var(--color-muted)] text-[var(--color-muted-foreground)] border border-[var(--color-border)]",
  },
};

export function ResourceRegistryView({
  sources,
}: {
  sources: SourceReferenceRecord[];
}) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = sources.filter((s) => {
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.publisher.toLowerCase().includes(q) ||
      s.technology.toLowerCase().includes(q) ||
      s.license.toLowerCase().includes(q);
    const matchStatus = status === "all" || s.verificationStatus === status;
    return matchQ && matchStatus;
  });

  return (
    <div className="space-y-5">
      <div className="surface-card flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1">
          <label htmlFor="res-search" className="sr-only">
            Cari sumber dokumentasi
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]"
            aria-hidden="true"
          />
          <input
            id="res-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari MDN, React, Laravel, PostgreSQL, OWASP, lisensi MIT/CC-BY..."
            className="input-field pl-9"
          />
        </div>
        <select
          aria-label="Filter status verifikasi"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="input-field sm:w-56"
        >
          <option value="all">Semua Status ({sources.length})</option>
          <option value="verified">Verified Open Source</option>
          <option value="reference_only">Link Reference Only</option>
          <option value="unverified">Pending Review</option>
        </select>
      </div>

      <p className="text-xs text-[var(--color-muted-foreground)] font-mono tabular-nums">
        Menampilkan {filtered.length} dari {sources.length} sumber tercatat di database `source_references`.
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {filtered.map((src) => {
          const badge = VERIFY_BADGE[src.verificationStatus] ?? VERIFY_BADGE.unverified;
          return (
            <article key={src.id} className="surface-card p-5 flex flex-col justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]">
                    {src.contentCategory} · {src.publisher}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-medium ${badge.cls}`}
                  >
                    <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                    {badge.label}
                  </span>
                </div>

                <h2 className="mt-2 text-base font-semibold text-[var(--color-heading)]">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent)]"
                  >
                    {src.title}
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </h2>

                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                  <strong className="text-[var(--color-foreground)]">Teknologi:</strong>{" "}
                  {src.technology}
                </p>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                  <strong className="text-[var(--color-foreground)]">Lisensi:</strong> {src.license}
                </p>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)]">
                  <strong className="text-[var(--color-foreground)]">Penggunaan:</strong>{" "}
                  {src.allowedUsage}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--color-border)] pt-2.5 font-mono text-[11px] text-[var(--color-muted-foreground)]">
                <span className="truncate">{src.attribution}</span>
                <span className="shrink-0 ml-2">Akses: {src.dateAccessed}</span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
