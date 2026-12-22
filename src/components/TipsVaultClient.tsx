"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  Image as ImageIcon,
  Search,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import {
  TIP_CATEGORIES,
  type TipCategory,
  type TipKind,
  type TipVaultItem,
} from "@/db/tips-vault";
import { InlineRichText } from "@/components/MarkdownProse";

const FAVORITE_STORAGE_KEY = "stackcraft_tips_vault_favs_v1";

const KIND_OPTIONS: Array<"all" | TipKind> = [
  "all",
  "Tip & Trik",
  "Fun Fact / Gotcha",
  "Cheat Sheet",
  "Tool Gratis",
  "Info Karir / Magang",
  "Bonus Galeri",
];

function kindBadgeStyle(kind: TipKind): { backgroundColor: string; color: string; borderColor: string } {
  switch (kind) {
    case "Fun Fact / Gotcha":
      return {
        backgroundColor: "var(--status-warning-soft)",
        color: "var(--status-warning)",
        borderColor: "color-mix(in srgb, var(--status-warning) 28%, transparent)",
      };
    case "Cheat Sheet":
      return {
        backgroundColor: "var(--status-info-soft)",
        color: "var(--status-info)",
        borderColor: "color-mix(in srgb, var(--status-info) 28%, transparent)",
      };
    case "Tool Gratis":
      return {
        backgroundColor: "var(--status-success-soft)",
        color: "var(--status-success)",
        borderColor: "color-mix(in srgb, var(--status-success) 28%, transparent)",
      };
    case "Info Karir / Magang":
      return {
        backgroundColor: "var(--accent-primary-soft)",
        color: "var(--accent-primary)",
        borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
      };
    case "Bonus Galeri":
      return {
        backgroundColor: "var(--bg-elevated)",
        color: "var(--fg-muted)",
        borderColor: "var(--border-subtle)",
      };
    default:
      return {
        backgroundColor: "var(--accent-primary-soft)",
        color: "var(--accent-primary)",
        borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
      };
  }
}

export function TipsVaultClient({ items }: { items: TipVaultItem[] }) {
  const [activeCategory, setActiveCategory] = useState<"all" | TipCategory>("all");
  const [activeKind, setActiveKind] = useState<"all" | TipKind>("all");
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [query, setQuery] = useState("");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FAVORITE_STORAGE_KEY);
      if (saved) setFavorites(JSON.parse(saved));
    } catch {
      // ignore corrupted storage
    }
  }, []);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const favoriteCount = useMemo(
    () => items.filter((item) => Boolean(favorites[item.id])).length,
    [items, favorites]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (activeCategory !== "all" && item.category !== activeCategory) return false;
      if (activeKind !== "all" && item.kind !== activeKind) return false;
      if (onlyFavorites && !favorites[item.id]) return false;
      if (!q) return true;
      const hay = [
        `#${item.refNumber}`,
        item.title,
        item.summary,
        item.explanation,
        item.sourceNote,
        item.codeOrFormula ?? "",
        item.category,
        item.kind,
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, activeCategory, activeKind, onlyFavorites, favorites, query]);

  const spotlightItem = useMemo(
    () => items.find((i) => i.id === spotlightId) ?? null,
    [items, spotlightId]
  );

  const lightboxIndex = useMemo(
    () => (lightboxId ? filteredItems.findIndex((i) => i.id === lightboxId) : -1),
    [filteredItems, lightboxId]
  );
  const lightboxItem =
    lightboxIndex >= 0
      ? filteredItems[lightboxIndex]
      : lightboxId
      ? items.find((i) => i.id === lightboxId) ?? null
      : null;

  useEffect(() => {
    if (!lightboxId) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxId(null);
      } else if (e.key === "ArrowRight" && filteredItems.length > 1 && lightboxIndex >= 0) {
        const next = filteredItems[(lightboxIndex + 1) % filteredItems.length];
        setLightboxId(next.id);
      } else if (e.key === "ArrowLeft" && filteredItems.length > 1 && lightboxIndex >= 0) {
        const prev =
          filteredItems[(lightboxIndex - 1 + filteredItems.length) % filteredItems.length];
        setLightboxId(prev.id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxId, lightboxIndex, filteredItems]);

  function toggleFavorite(id: string) {
    setFavorites((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(FAVORITE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  }

  async function handleCopy(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1800);
    } catch {
      // ignore clipboard errors
    }
  }

  function pickRandomTip() {
    const pool = filteredItems.length > 0 ? filteredItems : items;
    if (pool.length === 0) return;
    const candidates = pool.length > 1 ? pool.filter((i) => i.id !== spotlightId) : pool;
    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    if (chosen) setSpotlightId(chosen.id);
  }

  return (
    <div className="space-y-6">
      {/* Control Bar: Stats + Random Fun Fact Button + Search + Category/Kind Filters */}
      <div className="surface-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-bold"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
                color: "var(--fg-primary)",
              }}
            >
              <ImageIcon className="h-3.5 w-3.5" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
              {items.length}/{items.length} Referensi Masuk Lengkap
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-bold"
              style={{
                backgroundColor: "var(--accent-primary-soft)",
                borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                color: "var(--accent-primary)",
              }}
            >
              <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
              {favoriteCount} Favorit Tersimpan
            </span>
          </div>

          <button
            type="button"
            onClick={pickRandomTip}
            className="btn-primary h-10 px-4 text-xs"
          >
            <Shuffle className="h-4 w-4" aria-hidden="true" />
            Acak 1 Fun Fact / Tip Hari Ini
          </button>
        </div>

        {/* Search + Kind Dropdown + Favorites Toggle */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_210px_auto]">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: "var(--fg-muted)" }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tips, GROUPBY, setTimeout, System Design, GLPI, Figma, Astra, RealWorld..."
              aria-label="Cari di Tips, Trik & Fun Facts"
              className="input-field pl-10 text-sm"
            />
          </div>

          <select
            value={activeKind}
            onChange={(e) => setActiveKind(e.target.value as "all" | TipKind)}
            aria-label="Filter tipe konten"
            className="input-field text-xs font-semibold"
          >
            {KIND_OPTIONS.map((k) => (
              <option key={k} value={k}>
                {k === "all" ? "Semua Tipe Kartu" : k}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setOnlyFavorites((v) => !v)}
            aria-pressed={onlyFavorites}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border px-4 text-xs font-bold cursor-pointer transition-colors"
            style={
              onlyFavorites
                ? {
                    backgroundColor: "var(--accent-primary)",
                    borderColor: "var(--accent-primary)",
                    color: "var(--accent-primary-fg)",
                  }
                : {
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-primary)",
                  }
            }
          >
            <Bookmark className={`h-4 w-4 ${onlyFavorites ? "fill-current" : ""}`} aria-hidden="true" />
            <span>Hanya Favorit</span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className="rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors"
            style={
              activeCategory === "all"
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
            Semua ({items.length})
          </button>
          {TIP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
              style={
                activeCategory === cat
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
              {cat} ({categoryCounts[cat] ?? 0})
            </button>
          ))}
        </div>
      </div>

      {/* Random Spotlight Card */}
      {spotlightItem && (
        <section
          className="rounded-2xl border p-5 sm:p-6 space-y-3"
          style={{
            backgroundColor: "var(--accent-primary-soft)",
            borderColor: "color-mix(in srgb, var(--accent-primary) 35%, transparent)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>Spotlight Acak · Ref #{String(spotlightItem.refNumber).padStart(2, "0")} · {spotlightItem.category}</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={pickRandomTip}
                className="btn-secondary h-8 px-3 text-xs"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Acak Lagi
              </button>
              <button
                type="button"
                onClick={() => setLightboxId(spotlightItem.id)}
                className="btn-primary h-8 px-3 text-xs"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                Lihat Gambar Asli
              </button>
              <button
                type="button"
                onClick={() => setSpotlightId(null)}
                aria-label="Tutup spotlight"
                className="btn-secondary h-8 w-8 p-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <h2 className="text-lg font-extrabold" style={{ color: "var(--fg-primary)" }}>
            {spotlightItem.title}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            <InlineRichText text={spotlightItem.explanation} />
          </p>
        </section>
      )}

      {/* Result Count Bar */}
      <div className="flex items-center justify-between text-xs font-mono" style={{ color: "var(--fg-muted)" }}>
        <span>
          Menampilkan <strong style={{ color: "var(--fg-primary)" }}>{filteredItems.length}</strong> dari {items.length} referensi arsip pribadi
        </span>
        {(activeCategory !== "all" || activeKind !== "all" || onlyFavorites || query.trim()) && (
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setActiveKind("all");
              setOnlyFavorites(false);
              setQuery("");
            }}
            className="font-semibold hover:underline cursor-pointer"
            style={{ color: "var(--accent-primary)" }}
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-2">
          <p className="text-base font-bold" style={{ color: "var(--fg-primary)" }}>
            Tidak ada referensi yang cocok dengan pencarian/filter ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setActiveKind("all");
              setOnlyFavorites(false);
              setQuery("");
            }}
            className="btn-secondary h-9 px-4 text-xs"
          >
            Tampilkan Semua 50 Referensi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredItems.map((item) => {
            const isFav = Boolean(favorites[item.id]);
            const kStyle = kindBadgeStyle(item.kind);
            return (
              <article
                key={item.id}
                className="surface-card flex flex-col justify-between overflow-hidden transition-colors hover:border-[var(--accent-primary)]"
              >
                <div className="p-5 space-y-3.5">
                  {/* Top Meta Row */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          color: "var(--fg-primary)",
                        }}
                      >
                        #{String(item.refNumber).padStart(2, "0")}
                      </span>
                      <span
                        className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold"
                        style={kStyle}
                      >
                        {item.kind}
                      </span>
                      <span
                        className="font-mono text-[11px] font-semibold"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        · {item.category}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.id)}
                      aria-pressed={isFav}
                      aria-label={isFav ? "Hapus dari favorit" : "Simpan ke favorit"}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border cursor-pointer transition-colors hover:bg-[var(--bg-elevated)]"
                      style={
                        isFav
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
                      <Bookmark className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} aria-hidden="true" />
                    </button>
                  </div>

                  {/* Title + Thumbnail Preview Split */}
                  <div className="flex items-start gap-4">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="text-base font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                        {item.title}
                      </h3>
                      <p className="text-xs font-semibold leading-relaxed" style={{ color: "var(--accent-primary)" }}>
                        {item.summary}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setLightboxId(item.id)}
                      className="group relative h-24 w-20 shrink-0 overflow-hidden rounded-xl border cursor-pointer"
                      style={{
                        borderColor: "var(--border-subtle)",
                        backgroundColor: "var(--bg-elevated)",
                      }}
                      title="Klik untuk memperbesar screenshot asli"
                      aria-label={`Lihat gambar asli untuk ${item.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imagePath}
                        alt={item.title}
                        loading="lazy"
                        onError={(e) => {
                          const btn = e.currentTarget.parentElement;
                          if (btn) btn.style.display = "none";
                        }}
                        className="h-full w-full object-cover object-top transition-transform group-hover:scale-105"
                      />
                      <span
                        className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-0.5 text-[10px] font-bold text-white"
                        style={{ backgroundColor: "rgba(15, 23, 42, 0.72)" }}
                      >
                        <Eye className="h-2.5 w-2.5" aria-hidden="true" />
                        Zoom
                      </span>
                    </button>
                  </div>

                  {/* Actionable Explanation */}
                  <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    <InlineRichText text={item.explanation} />
                  </p>

                  {/* Optional Code / Formula / Checklist Box */}
                  {item.codeOrFormula && (
                    <div
                      className="overflow-hidden rounded-xl border"
                      style={{
                        backgroundColor: "var(--bg-canvas)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <div
                        className="flex items-center justify-between border-b px-3 py-1.5 text-[11px] font-mono font-bold"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--fg-muted)",
                        }}
                      >
                        <span>Rumus / Snippet / Ringkasan Cepat</span>
                        <button
                          type="button"
                          onClick={() => void handleCopy(item.id, item.codeOrFormula!)}
                          className="inline-flex items-center gap-1 cursor-pointer hover:underline"
                          style={{ color: "var(--accent-primary)" }}
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="h-3 w-3" aria-hidden="true" />
                              Tersalin
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" aria-hidden="true" />
                              Salin
                            </>
                          )}
                        </button>
                      </div>
                      <pre
                        className="overflow-x-auto p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap"
                        style={{ color: "var(--fg-primary)" }}
                      >
                        {item.codeOrFormula}
                      </pre>
                    </div>
                  )}

                  {/* Original Source Note */}
                  <p className="text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                    <strong>Sumber Arsip:</strong> <InlineRichText text={item.sourceNote} />
                  </p>
                </div>

                {/* Footer Tags + Actions */}
                <div
                  className="flex flex-wrap items-center justify-between gap-2 border-t px-5 py-3"
                  style={{
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setQuery(tag)}
                        className="rounded px-2 py-0.5 font-mono text-[11px] cursor-pointer hover:underline"
                        style={{
                          backgroundColor: "var(--bg-elevated)",
                          color: "var(--fg-secondary)",
                        }}
                      >
                        #{tag}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {item.externalUrl && (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary h-8 px-2.5 text-xs"
                      >
                        Buka Link
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxId(item.id)}
                      className="btn-primary h-8 px-3 text-xs"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      Gambar Asli
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full-Resolution Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Preview gambar asli: ${lightboxItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 sm:p-6"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border lg:flex-row"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              boxShadow: "var(--shadow-popover)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left: Crisp Full Original Screenshot */}
            <div className="relative flex flex-1 items-center justify-center bg-slate-950 p-3 min-h-[45vh] lg:min-h-[75vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxItem.imagePath}
                alt={lightboxItem.title}
                className="max-h-[82vh] max-w-full rounded-lg object-contain"
              />

              {filteredItems.length > 1 && lightboxIndex >= 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        filteredItems[
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                        ];
                      setLightboxId(prev.id);
                    }}
                    aria-label="Referensi sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = filteredItems[(lightboxIndex + 1) % filteredItems.length];
                      setLightboxId(next.id);
                    }}
                    aria-label="Referensi berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white hover:bg-slate-800 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Right: Notes & Actions Sidebar */}
            <div className="flex w-full flex-col justify-between overflow-y-auto p-5 lg:w-[360px] space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold" style={{ color: "var(--accent-primary)" }}>
                    REF #{String(lightboxItem.refNumber).padStart(2, "0")} · {lightboxItem.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxId(null)}
                    aria-label="Tutup preview"
                    className="btn-secondary h-8 w-8 p-0"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <h2 className="text-lg font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                  {lightboxItem.title}
                </h2>
                <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                  <InlineRichText text={lightboxItem.explanation} />
                </p>

                {lightboxItem.codeOrFormula && (
                  <pre
                    className="overflow-x-auto rounded-xl border p-3 font-mono text-xs leading-relaxed whitespace-pre-wrap"
                    style={{
                      backgroundColor: "var(--bg-canvas)",
                      borderColor: "var(--border-subtle)",
                      color: "var(--fg-primary)",
                    }}
                  >
                    {lightboxItem.codeOrFormula}
                  </pre>
                )}

                <p className="text-xs leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  <strong>Catatan Arsip:</strong> <InlineRichText text={lightboxItem.sourceNote} />
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3" style={{ borderColor: "var(--border-subtle)" }}>
                <a
                  href={lightboxItem.imagePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary h-9 px-3 text-xs"
                >
                  Buka Tab Penuh
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {lightboxItem.externalUrl && (
                  <a
                    href={lightboxItem.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary h-9 px-3 text-xs"
                  >
                    Kunjungi Repo / Situs
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
