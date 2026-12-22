import { useMemo, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  Search,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import { MOBILE_TIP_CATEGORIES, MOBILE_TIPS_VAULT } from "@mobile/lib/data";
import type { MobileUserState } from "@mobile/lib/storage";
import { InlineRichText } from "@mobile/components/RichText";

export function MobileTipsTab({
  state,
  onUpdateState,
}: {
  state: MobileUserState;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [activeCat, setActiveCat] = useState("all");
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [spotlightId, setSpotlightId] = useState<string | null>(null);
  const [lightboxId, setLightboxId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOBILE_TIPS_VAULT.filter((item) => {
      if (activeCat !== "all" && item.category !== activeCat) return false;
      if (onlyFavs && !state.tipFavorites[item.id]) return false;
      if (!q) return true;
      return [
        `#${item.refNumber}`,
        item.title,
        item.summary,
        item.explanation,
        item.sourceNote,
        item.codeOrFormula ?? "",
        ...item.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [activeCat, onlyFavs, query, state.tipFavorites]);

  const spotlight = MOBILE_TIPS_VAULT.find((i) => i.id === spotlightId) ?? null;
  const lbIdx = lightboxId ? filtered.findIndex((i) => i.id === lightboxId) : -1;
  const lbItem =
    lbIdx >= 0
      ? filtered[lbIdx]
      : lightboxId
      ? MOBILE_TIPS_VAULT.find((i) => i.id === lightboxId) ?? null
      : null;

  function toggleFav(id: string) {
    onUpdateState((prev) => ({
      ...prev,
      tipFavorites: { ...prev.tipFavorites, [id]: !prev.tipFavorites[id] },
    }));
  }

  async function copySnippet(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((c) => (c === id ? null : c)), 1600);
    } catch {
      // ignore
    }
  }

  function shuffleTip() {
    const pool = filtered.length > 0 ? filtered : MOBILE_TIPS_VAULT;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) setSpotlightId(picked.id);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
            100% Offline di HP · 50/50 Arsip
          </div>
          <h1 className="text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
            Tips, Trik &amp; Fun Facts
          </h1>
        </div>
        <button type="button" onClick={shuffleTip} className="btn-primary h-9 min-h-0 px-3 text-xs">
          <Shuffle className="h-3.5 w-3.5" />
          Acak
        </button>
      </div>

      <div className="surface-card p-3.5 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: "var(--fg-muted)" }}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari GROUPBY, System Design, GLPI, Astra..."
              className="input-field pl-9 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={() => setOnlyFavs((v) => !v)}
            className="btn-secondary h-[42px] px-3 text-xs"
            style={
              onlyFavs
                ? {
                    backgroundColor: "var(--accent-primary)",
                    borderColor: "var(--accent-primary)",
                    color: "var(--accent-primary-fg)",
                  }
                : undefined
            }
            aria-label="Hanya favorit"
          >
            <Bookmark className={`h-4 w-4 ${onlyFavs ? "fill-current" : ""}`} />
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setActiveCat("all")}
            className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer"
            style={
              activeCat === "all"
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
            Semua (50)
          </button>
          {MOBILE_TIP_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={
                activeCat === cat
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
              {cat}
            </button>
          ))}
        </div>
      </div>

      {spotlight && (
        <section
          className="rounded-2xl border p-4 space-y-2"
          style={{
            backgroundColor: "var(--accent-primary-soft)",
            borderColor: "color-mix(in srgb, var(--accent-primary) 35%, transparent)",
          }}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
              <Sparkles className="h-3.5 w-3.5" />
              Spotlight #{String(spotlight.refNumber).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => setSpotlightId(null)} className="p-1 cursor-pointer">
              <X className="h-4 w-4" />
            </button>
          </div>
          <h2 className="text-sm font-extrabold">{spotlight.title}</h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            <InlineRichText text={spotlight.explanation} />
          </p>
          <button
            type="button"
            onClick={() => setLightboxId(spotlight.id)}
            className="btn-primary h-8 min-h-0 px-3 text-xs"
          >
            <Eye className="h-3.5 w-3.5" />
            Zoom Gambar Asli
          </button>
        </section>
      )}

      <div className="text-xs font-mono px-0.5" style={{ color: "var(--fg-muted)" }}>
        Menampilkan {filtered.length} dari 50 referensi
      </div>

      <div className="space-y-3">
        {filtered.map((item) => {
          const isFav = Boolean(state.tipFavorites[item.id]);
          return (
            <article key={item.id} className="surface-card p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    #{String(item.refNumber).padStart(2, "0")}
                  </span>
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
                  >
                    {item.kind}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFav(item.id)}
                  className="p-1.5 cursor-pointer"
                  style={{ color: isFav ? "var(--accent-primary)" : "var(--fg-muted)" }}
                  aria-label="Simpan favorit"
                >
                  <Bookmark className={`h-4 w-4 ${isFav ? "fill-current" : ""}`} />
                </button>
              </div>

              <div className="flex items-start gap-3">
                <div className="min-w-0 flex-1 space-y-1">
                  <h3 className="text-sm font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold" style={{ color: "var(--accent-primary)" }}>
                    {item.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxId(item.id)}
                  className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border cursor-pointer"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <img
                    src={item.imagePath}
                    alt={item.title}
                    loading="lazy"
                    onError={(e) => {
                      const btn = e.currentTarget.parentElement;
                      if (btn) btn.style.display = "none";
                    }}
                    className="h-full w-full object-cover object-top"
                  />
                  <span
                    className="absolute inset-x-0 bottom-0 py-0.5 text-center text-[9px] font-bold text-white"
                    style={{ backgroundColor: "rgba(15,23,42,0.72)" }}
                  >
                    Zoom
                  </span>
                </button>
              </div>

              <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                <InlineRichText text={item.explanation} />
              </p>

              {item.codeOrFormula && (
                <div
                  className="overflow-hidden rounded-xl border"
                  style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
                >
                  <div
                    className="flex items-center justify-between border-b px-3 py-1 text-[10px] font-mono font-bold"
                    style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}
                  >
                    <span>Snippet / Rumus</span>
                    <button
                      type="button"
                      onClick={() => void copySnippet(item.id, item.codeOrFormula!)}
                      className="inline-flex items-center gap-1 cursor-pointer"
                      style={{ color: "var(--accent-primary)" }}
                    >
                      {copiedId === item.id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                      {copiedId === item.id ? "Tersalin" : "Salin"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-2.5 font-mono text-[11px] whitespace-pre-wrap">
                    {item.codeOrFormula}
                  </pre>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 pt-1">
                <span className="font-mono text-[10px]" style={{ color: "var(--fg-muted)" }}>
                  {item.category}
                </span>
                <div className="flex items-center gap-1.5">
                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary h-8 min-h-0 px-2.5 text-xs"
                    >
                      Link
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setLightboxId(item.id)}
                    className="btn-primary h-8 min-h-0 px-3 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Gambar Asli
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Offline Full-Resolution Image Lightbox */}
      {lbItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 safe-top safe-bottom"
        >
          <div className="flex items-center justify-between gap-2 px-4 py-3 text-white border-b border-white/15">
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-teal-400 font-bold">
                REF #{String(lbItem.refNumber).padStart(2, "0")} · {lbItem.category}
              </div>
              <div className="text-xs font-bold truncate">{lbItem.title}</div>
            </div>
            <button
              type="button"
              onClick={() => setLightboxId(null)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white cursor-pointer"
              aria-label="Tutup gambar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center overflow-auto p-3">
            <img
              src={lbItem.imagePath}
              alt={lbItem.title}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
          </div>

          <div className="border-t border-white/15 bg-slate-900 px-4 py-3 space-y-2 text-white">
            <p className="text-xs leading-relaxed text-slate-200 line-clamp-3">
              {lbItem.summary} — {lbItem.sourceNote}
            </p>
            {filtered.length > 1 && lbIdx >= 0 && (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxId(filtered[(lbIdx - 1 + filtered.length) % filtered.length].id)
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-xl bg-white/10 px-3 text-xs font-bold cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Sebelumnya
                </button>
                <span className="font-mono text-xs text-slate-400">
                  {lbIdx + 1} / {filtered.length}
                </span>
                <button
                  type="button"
                  onClick={() => setLightboxId(filtered[(lbIdx + 1) % filtered.length].id)}
                  className="inline-flex h-9 items-center gap-1 rounded-xl bg-white/10 px-3 text-xs font-bold cursor-pointer"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
