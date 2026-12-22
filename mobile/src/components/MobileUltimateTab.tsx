import { useMemo, useState } from "react";
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderHeart,
  ListVideo,
  Play,
  PlaySquare,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { UltimateCourseItem } from "@/db/ultimate-courses";
import { MOBILE_ULTIMATE_SEGMENTS } from "@mobile/lib/data";
import type { MobileUserState } from "@mobile/lib/storage";
import { parseYouTubeUrl } from "@/lib/youtube";

export function MobileUltimateTab({
  state,
  onUpdateState,
}: {
  state: MobileUserState;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [activeSeg, setActiveSeg] = useState("all");
  const [onlyMine, setOnlyMine] = useState(false);
  const [query, setQuery] = useState("");
  const [playing, setPlaying] = useState<{
    title: string;
    channel: string;
    embedUrl: string;
    url: string;
  } | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [fSeg, setFSeg] = useState(MOBILE_ULTIMATE_SEGMENTS[0].id);
  const [fTitle, setFTitle] = useState("");
  const [fUrl, setFUrl] = useState("");
  const [fSummary, setFSummary] = useState("");

  const merged = useMemo(() => {
    return MOBILE_ULTIMATE_SEGMENTS.map((seg) => {
      const extras: UltimateCourseItem[] = state.ultimateCustom
        .filter((c) => c.segmentId === seg.id)
        .map((c) => {
          const parsed = parseYouTubeUrl(c.url);
          const isPl = c.url.includes("playlist?list=");
          return {
            id: c.id,
            title: c.title,
            channel: c.channel,
            url: c.url,
            embedUrl: parsed.embedUrl ?? undefined,
            kind: (isPl ? "playlist" : "full_course") as "playlist" | "full_course",
            durationOrCount: isPl ? "Playlist" : "Full Video",
            fromUserPlaylist: true,
            userPlaylistLabel: "Tambahan Manual",
            summary: c.summary,
            topics: ["Koleksi HP"],
          };
        });
      return { ...seg, items: [...extras, ...seg.items] };
    });
  }, [state.ultimateCustom]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return merged
      .filter((s) => activeSeg === "all" || s.id === activeSeg)
      .map((s) => ({
        ...s,
        items: s.items.filter((i) => {
          if (onlyMine && !i.fromUserPlaylist) return false;
          if (!q) return true;
          return [i.title, i.channel, i.summary, ...i.topics, s.title, ...s.pdfNodes]
            .join(" ")
            .toLowerCase()
            .includes(q);
        }),
      }))
      .filter((s) => s.items.length > 0);
  }, [merged, activeSeg, onlyMine, query]);

  function toggleDone(id: string) {
    onUpdateState((prev) => ({
      ...prev,
      ultimateDone: { ...prev.ultimateDone, [id]: !prev.ultimateDone[id] },
    }));
  }

  function addCustom(e: React.FormEvent) {
    e.preventDefault();
    if (!fUrl.trim().startsWith("http")) return;
    onUpdateState((prev) => ({
      ...prev,
      ultimateCustom: [
        {
          id: `custom-${Date.now()}`,
          segmentId: fSeg,
          title: fTitle.trim() || "Playlist Pribadi",
          channel: "YouTube",
          url: fUrl.trim(),
          summary: fSummary.trim() || "Tambahan dari HP.",
        },
        ...prev.ultimateCustom,
      ],
    }));
    setFTitle("");
    setFUrl("");
    setFSummary("");
    setShowAdd(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
            Roadmap.sh PDF + Playlist Kamu
          </div>
          <h1 className="text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
            Full Course Ultimate
          </h1>
        </div>
        <button type="button" onClick={() => setShowAdd((v) => !v)} className="btn-primary h-9 min-h-0 px-3 text-xs">
          <Plus className="h-4 w-4" />
          Tambah
        </button>
      </div>

      {showAdd && (
        <form onSubmit={addCustom} className="surface-card p-3.5 space-y-2.5">
          <select value={fSeg} onChange={(e) => setFSeg(e.target.value)} className="input-field text-xs">
            {MOBILE_ULTIMATE_SEGMENTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.badge} — {s.title}
              </option>
            ))}
          </select>
          <input
            type="url"
            required
            value={fUrl}
            onChange={(e) => setFUrl(e.target.value)}
            placeholder="https://www.youtube.com/playlist?list=... atau watch?v=..."
            className="input-field font-mono text-xs"
          />
          <input
            required
            value={fTitle}
            onChange={(e) => setFTitle(e.target.value)}
            placeholder="Judul Course / Playlist"
            className="input-field text-xs"
          />
          <input
            value={fSummary}
            onChange={(e) => setFSummary(e.target.value)}
            placeholder="Penjelasan singkat..."
            className="input-field text-xs"
          />
          <button type="submit" className="btn-primary w-full h-9 text-xs">
            Simpan ke Daftar
          </button>
        </form>
      )}

      <div className="surface-card p-3.5 space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
            style={{ color: "var(--fg-muted)" }}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari AWS, Terraform, Excel, HuXn, SQL, PHP..."
            className="input-field pl-9 text-sm"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOnlyMine((v) => !v)}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold cursor-pointer"
            style={
              onlyMine
                ? {
                    backgroundColor: "var(--accent-primary)",
                    borderColor: "var(--accent-primary)",
                    color: "var(--accent-primary-fg)",
                  }
                : {
                    backgroundColor: "var(--bg-canvas)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-primary)",
                  }
            }
          >
            <FolderHeart className="h-3.5 w-3.5" />
            Playlist Kamu Saja
          </button>
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            type="button"
            onClick={() => setActiveSeg("all")}
            className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer"
            style={
              activeSeg === "all"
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
            Semua ({merged.length})
          </button>
          {merged.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveSeg(s.id)}
              className="shrink-0 rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer"
              style={
                activeSeg === s.id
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
              {s.badge.split("·")[0].trim()} · {s.pdfNodes[0]}
            </button>
          ))}
        </div>
      </div>

      {playing && (
        <section className="surface-card overflow-hidden" style={{ borderColor: "var(--accent-primary)" }}>
          <div className="flex items-center justify-between gap-2 border-b px-3.5 py-2.5" style={{ backgroundColor: "var(--bg-elevated)", borderColor: "var(--border-subtle)" }}>
            <div className="min-w-0">
              <div className="text-xs font-extrabold truncate">{playing.title}</div>
              <div className="text-[11px]" style={{ color: "var(--fg-muted)" }}>{playing.channel}</div>
            </div>
            <button type="button" onClick={() => setPlaying(null)} className="btn-secondary h-8 w-8 min-h-0 p-0">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              src={playing.embedUrl}
              title={playing.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {visible.map((seg) => (
        <section key={seg.id} className="space-y-2.5">
          <div className="px-0.5 space-y-1">
            <span
              className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
              style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
            >
              {seg.badge}
            </span>
            <h2 className="text-base font-extrabold" style={{ color: "var(--fg-primary)" }}>
              {seg.title}
            </h2>
            <div className="flex flex-wrap gap-1">
              {seg.pdfNodes.map((n) => (
                <span
                  key={n}
                  className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold"
                  style={{
                    backgroundColor: "var(--status-warning-soft)",
                    borderColor: "color-mix(in srgb, var(--status-warning) 30%, transparent)",
                    color: "var(--status-warning)",
                  }}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {seg.items.map((item) => {
              const done = Boolean(state.ultimateDone[item.id]);
              const isCustom = item.id.startsWith("custom-");
              return (
                <article
                  key={item.id}
                  className="surface-card p-3.5 space-y-2.5"
                  style={done ? { borderColor: "var(--status-success)" } : undefined}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                        style={{ backgroundColor: "var(--bg-elevated)" }}
                      >
                        {item.kind === "playlist" ? (
                          <ListVideo className="h-3 w-3 text-red-600" />
                        ) : (
                          <PlaySquare className="h-3 w-3 text-red-600" />
                        )}
                        {item.durationOrCount}
                      </span>
                      {item.fromUserPlaylist && (
                        <span
                          className="rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                          style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
                        >
                          Playlist Kamu
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      {isCustom && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateState((p) => ({
                              ...p,
                              ultimateCustom: p.ultimateCustom.filter((x) => x.id !== item.id),
                            }))
                          }
                          className="p-1.5 opacity-60 cursor-pointer"
                          aria-label="Hapus item"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => toggleDone(item.id)}
                        className="inline-flex h-7 items-center gap-1 rounded-lg border px-2 text-[11px] font-bold cursor-pointer"
                        style={
                          done
                            ? {
                                backgroundColor: "var(--status-success-soft)",
                                borderColor: "var(--status-success)",
                                color: "var(--status-success)",
                              }
                            : {
                                backgroundColor: "var(--bg-canvas)",
                                borderColor: "var(--border-subtle)",
                                color: "var(--fg-muted)",
                              }
                        }
                      >
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Circle className="h-3.5 w-3.5" />}
                        {done ? "Selesai" : "Tandai"}
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold leading-snug" style={{ color: "var(--fg-primary)" }}>
                      {item.title}
                    </h3>
                    <div className="text-[11px] font-semibold" style={{ color: "var(--fg-muted)" }}>
                      {item.channel}
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                    {item.summary}
                  </p>

                  {item.extraLinks && item.extraLinks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.extraLinks.map((ex) => (
                        <a
                          key={ex.url}
                          href={ex.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold"
                          style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
                        >
                          {ex.label}
                          <ExternalLink className="h-2.5 w-2.5 opacity-70" />
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-1">
                    {item.embedUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setPlaying({
                            title: item.title,
                            channel: item.channel,
                            embedUrl: item.embedUrl!,
                            url: item.url,
                          });
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="btn-secondary flex-1 h-9 min-h-0 text-xs"
                      >
                        <Play className="h-3.5 w-3.5" />
                        Putar di Sini
                      </button>
                    )}
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 h-9 min-h-0 text-xs"
                    >
                      Buka YouTube
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
