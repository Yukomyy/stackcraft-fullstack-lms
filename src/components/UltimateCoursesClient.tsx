"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ExternalLink,
  FolderHeart,
  Layers,
  ListVideo,
  Play,
  PlaySquare,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import type { UltimateCourseItem, UltimateSegment } from "@/db/ultimate-courses";
import { parseYouTubeUrl } from "@/lib/youtube";

const DONE_STORAGE_KEY = "stackcraft_ultimate_done_v1";
const CUSTOM_STORAGE_KEY = "stackcraft_ultimate_custom_v1";

interface CustomSavedItem {
  id: string;
  segmentId: string;
  title: string;
  channel: string;
  url: string;
  summary: string;
}

export function UltimateCoursesClient({ segments }: { segments: UltimateSegment[] }) {
  const [activeSegment, setActiveSegment] = useState<string>("all");
  const [onlyMyPlaylists, setOnlyMyPlaylists] = useState(false);
  const [query, setQuery] = useState("");
  const [doneIds, setDoneIds] = useState<Record<string, boolean>>({});
  const [playingItem, setPlayingItem] = useState<{
    title: string;
    channel: string;
    embedUrl: string;
    watchUrl: string;
  } | null>(null);

  const [customItems, setCustomItems] = useState<CustomSavedItem[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formSeg, setFormSeg] = useState(segments[0]?.id ?? "mega-fullstack");
  const [formTitle, setFormTitle] = useState("");
  const [formChannel, setFormChannel] = useState("");
  const [formUrl, setFormUrl] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedDone = window.localStorage.getItem(DONE_STORAGE_KEY);
      if (savedDone) setDoneIds(JSON.parse(savedDone));
      const savedCustom = window.localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (savedCustom) setCustomItems(JSON.parse(savedCustom));
    } catch {
      // ignore corrupted storage
    }
  }, []);

  function toggleDone(id: string) {
    setDoneIds((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(DONE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  }

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    const trimmedUrl = formUrl.trim();
    if (!trimmedUrl.startsWith("https://") && !trimmedUrl.startsWith("http://")) {
      setFormError("Masukkan link YouTube yang valid (diawali https://).");
      return;
    }
    const parsed = parseYouTubeUrl(trimmedUrl);
    const isYtPlaylist =
      trimmedUrl.includes("youtube.com/playlist?list=") || trimmedUrl.includes("youtu.be/");
    if (!parsed.embedUrl && !isYtPlaylist) {
      setFormError("Link harus berupa video atau playlist YouTube yang valid.");
      return;
    }

    const nextItem: CustomSavedItem = {
      id: `custom-${Date.now()}`,
      segmentId: formSeg,
      title: formTitle.trim() || "Playlist / Full Course Pribadi",
      channel: formChannel.trim() || "YouTube",
      url: trimmedUrl,
      summary: formSummary.trim() || "Tambahan koleksi pribadi di Full Course Ultimate.",
    };

    const nextList = [nextItem, ...customItems];
    setCustomItems(nextList);
    try {
      window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }
    setFormTitle("");
    setFormChannel("");
    setFormUrl("");
    setFormSummary("");
    setShowAddForm(false);
  }

  function removeCustom(id: string) {
    const nextList = customItems.filter((item) => item.id !== id);
    setCustomItems(nextList);
    try {
      window.localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(nextList));
    } catch {
      // ignore
    }
  }

  const mergedSegments = useMemo(() => {
    return segments.map((seg) => {
      const extras: UltimateCourseItem[] = customItems
        .filter((c) => c.segmentId === seg.id)
        .map((c) => {
          const parsed = parseYouTubeUrl(c.url);
          const isPlaylist = c.url.includes("/playlist?list=");
          return {
            id: c.id,
            title: c.title,
            channel: c.channel,
            url: c.url,
            embedUrl: parsed.embedUrl ?? undefined,
            kind: isPlaylist ? "playlist" : "full_course",
            durationOrCount: isPlaylist ? "Playlist Pribadi" : "Full Video",
            fromUserPlaylist: true,
            userPlaylistLabel: "Ditambahkan Manual",
            summary: c.summary,
            topics: ["Koleksi Pribadi"],
          };
        });
      return {
        ...seg,
        items: [...extras, ...seg.items],
      };
    });
  }, [segments, customItems]);

  const totalItems = useMemo(
    () => mergedSegments.reduce((sum, seg) => sum + seg.items.length, 0),
    [mergedSegments]
  );
  const completedCount = useMemo(
    () =>
      mergedSegments.reduce(
        (sum, seg) => sum + seg.items.filter((item) => Boolean(doneIds[item.id])).length,
        0
      ),
    [mergedSegments, doneIds]
  );
  const userPlaylistCount = useMemo(
    () =>
      mergedSegments.reduce(
        (sum, seg) => sum + seg.items.filter((item) => item.fromUserPlaylist).length,
        0
      ),
    [mergedSegments]
  );

  const visibleSegments = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mergedSegments
      .filter((seg) => activeSegment === "all" || seg.id === activeSegment)
      .map((seg) => ({
        ...seg,
        items: seg.items.filter((item) => {
          if (onlyMyPlaylists && !item.fromUserPlaylist) return false;
          if (!q) return true;
          const haystack = [
            item.title,
            item.channel,
            item.summary,
            ...item.topics,
            seg.title,
            ...seg.pdfNodes,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(q);
        }),
      }))
      .filter((seg) => seg.items.length > 0);
  }, [mergedSegments, activeSegment, onlyMyPlaylists, query]);

  return (
    <div className="space-y-8">
      {/* Compact Top Summary & Quick Controls */}
      <div className="surface-card p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-bold"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
                color: "var(--fg-primary)",
              }}
            >
              <ListVideo className="h-3.5 w-3.5" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
              {totalItems} Playlist &amp; Full Course
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-bold"
              style={{
                backgroundColor: "var(--accent-primary-soft)",
                borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                color: "var(--accent-primary)",
              }}
            >
              <FolderHeart className="h-3.5 w-3.5" aria-hidden="true" />
              {userPlaylistCount} Dari Playlist YouTube Kamu
            </span>
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-bold"
              style={{
                backgroundColor: "var(--status-success-soft)",
                borderColor: "color-mix(in srgb, var(--status-success) 25%, transparent)",
                color: "var(--status-success)",
              }}
            >
              <BookmarkCheck className="h-3.5 w-3.5" aria-hidden="true" />
              {completedCount}/{totalItems} Ditandai Selesai
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="btn-primary h-10 px-4 text-xs"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {showAddForm ? "Tutup Form" : "Tambah Playlist / Full Course"}
          </button>
        </div>

        {/* Inline Add Personal Playlist / Full Video Form */}
        {showAddForm && (
          <form
            onSubmit={handleAddCustom}
            className="grid grid-cols-1 gap-3 rounded-xl border p-4 sm:grid-cols-2"
            style={{
              backgroundColor: "var(--bg-canvas)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div>
              <label htmlFor="u-seg" className="mb-1 block text-xs font-bold">
                Pilih Segmen Roadmap
              </label>
              <select
                id="u-seg"
                value={formSeg}
                onChange={(e) => setFormSeg(e.target.value)}
                className="input-field text-xs"
              >
                {segments.map((seg) => (
                  <option key={seg.id} value={seg.id}>
                    {seg.badge} — {seg.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="u-url" className="mb-1 block text-xs font-bold">
                Link Video / Playlist YouTube
              </label>
              <input
                id="u-url"
                type="url"
                required
                value={formUrl}
                onChange={(e) => setFormUrl(e.target.value)}
                placeholder="https://www.youtube.com/playlist?list=... atau watch?v=..."
                className="input-field font-mono text-xs"
              />
            </div>
            <div>
              <label htmlFor="u-title" className="mb-1 block text-xs font-bold">
                Judul Course / Playlist
              </label>
              <input
                id="u-title"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="Contoh: Excel Power Query Full Course"
                className="input-field text-xs"
              />
            </div>
            <div>
              <label htmlFor="u-channel" className="mb-1 block text-xs font-bold">
                Channel / Pembuat
              </label>
              <input
                id="u-channel"
                value={formChannel}
                onChange={(e) => setFormChannel(e.target.value)}
                placeholder="Contoh: freeCodeCamp / HuXn / Ignasius Ryan"
                className="input-field text-xs"
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="u-summary" className="mb-1 block text-xs font-bold">
                Penjelasan Singkat (1 kalimat)
              </label>
              <input
                id="u-summary"
                value={formSummary}
                onChange={(e) => setFormSummary(e.target.value)}
                placeholder="Isi singkat video atau playlist ini..."
                className="input-field text-xs"
              />
            </div>
            {formError && (
              <p className="sm:col-span-2 text-xs font-semibold" style={{ color: "var(--status-danger)" }}>
                {formError}
              </p>
            )}
            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="btn-secondary h-9 px-3.5 text-xs"
              >
                Batal
              </button>
              <button type="submit" className="btn-primary h-9 px-4 text-xs">
                Simpan ke Daftar
              </button>
            </div>
          </form>
        )}

        {/* Search + Filter Bar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: "var(--fg-muted)" }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari course, playlist, AWS, Terraform, Excel, HuXn, SQL, PHP..."
              aria-label="Cari di Full Course Ultimate"
              className="input-field pl-10 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlyMyPlaylists((v) => !v)}
            aria-pressed={onlyMyPlaylists}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border px-4 text-xs font-bold cursor-pointer transition-colors"
            style={
              onlyMyPlaylists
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
            <FolderHeart className="h-4 w-4" aria-hidden="true" />
            <span>Hanya dari Playlist Kamu</span>
          </button>
        </div>

        {/* Segment Pills Following roadmap.sh Full Stack PDF Order */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveSegment("all")}
            className="rounded-xl border px-3 py-1.5 text-xs font-bold cursor-pointer transition-colors"
            style={
              activeSegment === "all"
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
            Semua Segmen ({mergedSegments.length})
          </button>
          {mergedSegments.map((seg) => (
            <button
              key={seg.id}
              type="button"
              onClick={() => setActiveSegment(seg.id)}
              className="rounded-xl border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors"
              style={
                activeSegment === seg.id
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
              {seg.badge.split("·")[0].trim()} · {seg.pdfNodes.slice(0, 3).join(" / ")}
            </button>
          ))}
        </div>
      </div>

      {/* Inline Lightweight Video Player Drawer when User Clicks "Tonton di Sini" */}
      {playingItem && (
        <section
          className="surface-card overflow-hidden"
          style={{ borderColor: "var(--accent-primary)" }}
        >
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"
            style={{
              backgroundColor: "var(--bg-elevated)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div className="min-w-0">
              <div className="text-sm font-bold truncate" style={{ color: "var(--fg-primary)" }}>
                {playingItem.title}
              </div>
              <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
                Channel: <strong>{playingItem.channel}</strong>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={playingItem.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary h-9 px-3 text-xs"
              >
                Buka di YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setPlayingItem(null)}
                aria-label="Tutup pemutar video"
                className="btn-secondary h-9 w-9 p-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="aspect-video w-full bg-slate-950">
            <iframe
              src={playingItem.embedUrl}
              title={playingItem.title}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* Segmented Course & Playlist Directory */}
      {visibleSegments.length === 0 ? (
        <div className="surface-card p-10 text-center space-y-2">
          <p className="text-base font-bold" style={{ color: "var(--fg-primary)" }}>
            Tidak ada playlist atau full course yang cocok dengan filter ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveSegment("all");
              setOnlyMyPlaylists(false);
            }}
            className="btn-secondary h-9 px-4 text-xs"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {visibleSegments.map((seg) => (
            <section key={seg.id} id={seg.id} className="space-y-4">
              {/* Segment Header mirroring Roadmap PDF nodes & checkpoints */}
              <div className="flex flex-col gap-2 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-md px-2.5 py-0.5 font-mono text-xs font-bold uppercase"
                    style={{
                      backgroundColor: "var(--accent-primary-soft)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {seg.badge}
                  </span>
                  {seg.checkpoints.map((cp) => (
                    <span
                      key={cp}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--bg-elevated)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--fg-secondary)",
                      }}
                    >
                      {cp}
                    </span>
                  ))}
                </div>

                <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl" style={{ color: "var(--fg-primary)" }}>
                  {seg.title}
                </h2>
                <p className="text-sm leading-relaxed max-w-3xl" style={{ color: "var(--fg-secondary)" }}>
                  {seg.subtitle}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {seg.pdfNodes.map((node) => (
                    <span
                      key={node}
                      className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold"
                      style={{
                        backgroundColor: "var(--status-warning-soft)",
                        borderColor: "color-mix(in srgb, var(--status-warning) 28%, transparent)",
                        color: "var(--status-warning)",
                      }}
                    >
                      {node}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean Compact Cards: Short Explanation + Direct Video/Playlist Links */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {seg.items.map((item) => {
                  const isDone = Boolean(doneIds[item.id]);
                  const isCustom = item.id.startsWith("custom-");

                  return (
                    <article
                      key={item.id}
                      className="surface-card flex flex-col justify-between p-5 transition-colors hover:border-[var(--accent-primary)]"
                      style={
                        isDone
                          ? { borderColor: "color-mix(in srgb, var(--status-success) 45%, transparent)" }
                          : undefined
                      }
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                              style={{
                                backgroundColor: "var(--bg-elevated)",
                                color: "var(--fg-primary)",
                              }}
                            >
                              {item.kind === "playlist" ? (
                                <ListVideo className="h-3 w-3 text-red-600" aria-hidden="true" />
                              ) : (
                                <PlaySquare className="h-3 w-3 text-red-600" aria-hidden="true" />
                              )}
                              {item.kind === "playlist" ? "Playlist" : "Full Course"} · {item.durationOrCount}
                              {item.year ? ` · ${item.year}` : ""}
                            </span>

                            {item.fromUserPlaylist && (
                              <span
                                className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold"
                                style={{
                                  backgroundColor: "var(--accent-primary-soft)",
                                  color: "var(--accent-primary)",
                                }}
                              >
                                <FolderHeart className="h-3 w-3" aria-hidden="true" />
                                {item.userPlaylistLabel || "Playlist Kamu"}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1">
                            {isCustom && (
                              <button
                                type="button"
                                onClick={() => removeCustom(item.id)}
                                title="Hapus item tambahan ini"
                                aria-label="Hapus item"
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-[var(--bg-elevated)] cursor-pointer"
                                style={{ color: "var(--fg-muted)" }}
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => toggleDone(item.id)}
                              aria-pressed={isDone}
                              title={isDone ? "Sudah ditonton" : "Tandai sudah ditonton"}
                              className="inline-flex h-8 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold cursor-pointer transition-colors"
                              style={
                                isDone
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
                              {isDone ? (
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Circle className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{isDone ? "Selesai" : "Tandai"}</span>
                            </button>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-base font-bold leading-snug" style={{ color: "var(--fg-primary)" }}>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline"
                            >
                              {item.title}
                            </a>
                          </h3>
                          <p className="mt-0.5 text-xs font-semibold" style={{ color: "var(--fg-muted)" }}>
                            {item.channel}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                          {item.summary}
                        </p>

                        {item.extraLinks && item.extraLinks.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {item.extraLinks.map((extra) => (
                              <a
                                key={extra.url}
                                href={extra.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold hover:bg-[var(--bg-elevated)]"
                                style={{
                                  backgroundColor: "var(--bg-canvas)",
                                  borderColor: "var(--border-subtle)",
                                  color: "var(--fg-secondary)",
                                }}
                              >
                                {extra.label}
                                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>

                      <div
                        className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5"
                        style={{ borderColor: "var(--border-subtle)" }}
                      >
                        <div className="flex flex-wrap gap-1.5">
                          {item.topics.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded px-2 py-0.5 font-mono text-[11px]"
                              style={{
                                backgroundColor: "var(--bg-elevated)",
                                color: "var(--fg-muted)",
                              }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {item.url.includes("M9O5AjEFzKw") && (
                            <Link
                              href="/bedah-course"
                              className="btn-primary h-8 px-3 text-xs"
                            >
                              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                              Bedah 24 Bab
                            </Link>
                          )}
                          {item.embedUrl && (
                            <button
                              type="button"
                              onClick={() => {
                                setPlayingItem({
                                  title: item.title,
                                  channel: item.channel,
                                  embedUrl: item.embedUrl!,
                                  watchUrl: item.url,
                                });
                                window.scrollTo({ top: 180, behavior: "smooth" });
                              }}
                              className="btn-secondary h-8 px-3 text-xs"
                            >
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                              Putar di Sini
                            </button>
                          )}
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary h-8 px-3 text-xs"
                          >
                            Buka YouTube
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
