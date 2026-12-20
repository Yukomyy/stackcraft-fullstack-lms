"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, RotateCcw, Search, SearchX, SlidersHorizontal } from "lucide-react";
import type { CategoryRecord, CourseCardItem } from "@/types/lms";
import { CourseCard } from "@/components/CourseCard";

interface CatalogResponse {
  items: CourseCardItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export function CatalogBrowser({
  initialData,
  categories,
  technologies,
  initialFilters,
}: {
  initialData: CatalogResponse;
  categories: CategoryRecord[];
  technologies: string[];
  initialFilters: {
    q: string;
    category: string;
    tech: string;
    difficulty: string;
    duration: string;
    sort: string;
    page: number;
  };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [q, setQ] = useState(initialFilters.q);
  const [category, setCategory] = useState(initialFilters.category);
  const [tech, setTech] = useState(initialFilters.tech);
  const [difficulty, setDifficulty] = useState(initialFilters.difficulty);
  const [duration, setDuration] = useState(initialFilters.duration);
  const [sort, setSort] = useState(initialFilters.sort);
  const [page, setPage] = useState(initialFilters.page);

  const [data, setData] = useState<CatalogResponse>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCatalog = useCallback(
    async (params: {
      q: string;
      category: string;
      tech: string;
      difficulty: string;
      duration: string;
      sort: string;
      page: number;
    }) => {
      setLoading(true);
      setError(null);
      try {
        const sp = new URLSearchParams();
        if (params.q.trim()) sp.set("q", params.q.trim());
        if (params.category !== "all") sp.set("category", params.category);
        if (params.tech !== "all") sp.set("tech", params.tech);
        if (params.difficulty !== "all") sp.set("difficulty", params.difficulty);
        if (params.duration !== "all") sp.set("duration", params.duration);
        if (params.sort !== "recommended") sp.set("sort", params.sort);
        if (params.page > 1) sp.set("page", String(params.page));

        const qs = sp.toString();
        router.replace(qs ? `/courses?${qs}` : "/courses", { scroll: false });

        const res = await fetch(`/api/courses?${qs}`);
        if (!res.ok) throw new Error("Gagal memuat katalog kursus.");
        const json = (await res.json()) as CatalogResponse;
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Terjadi kesalahan jaringan.");
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  // Sync if URL searchParams change externally (e.g. from clicking category link)
  useEffect(() => {
    const nextCat = searchParams.get("category") ?? "all";
    const nextQ = searchParams.get("q") ?? "";
    if (nextCat !== category && nextCat !== initialFilters.category) {
      setCategory(nextCat);
    }
    if (nextQ !== q && nextQ !== initialFilters.q) {
      setQ(nextQ);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  function applyFilters(overrides: Partial<typeof initialFilters>) {
    const next = {
      q,
      category,
      tech,
      difficulty,
      duration,
      sort,
      page: 1,
      ...overrides,
    };
    setQ(next.q);
    setCategory(next.category);
    setTech(next.tech);
    setDifficulty(next.difficulty);
    setDuration(next.duration);
    setSort(next.sort);
    setPage(next.page);
    void fetchCatalog(next);
  }

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    applyFilters({ page: 1 });
  }

  function resetAll() {
    applyFilters({
      q: "",
      category: "all",
      tech: "all",
      difficulty: "all",
      duration: "all",
      sort: "recommended",
      page: 1,
    });
  }

  const hasActiveFilter =
    Boolean(q.trim()) ||
    category !== "all" ||
    tech !== "all" ||
    difficulty !== "all" ||
    duration !== "all" ||
    sort !== "recommended";

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="surface-card p-4 sm:p-5">
        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="relative flex-1">
              <label htmlFor="catalog-search" className="sr-only">
                Cari kursus
              </label>
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]"
                aria-hidden="true"
              />
              <input
                id="catalog-search"
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari judul kursus, topik, atau teknologi (misal React, SQL, Laravel, Docker)..."
                className="input-field pl-9"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0">
              Cari Kursus
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label
                htmlFor="filter-category"
                className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
              >
                Kategori / Track
              </label>
              <select
                id="filter-category"
                value={category}
                onChange={(e) => applyFilters({ category: e.target.value })}
                className="input-field"
              >
                <option value="all">Semua 13 Track</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    Track {String(c.trackNumber).padStart(2, "0")} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-tech"
                className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
              >
                Teknologi
              </label>
              <select
                id="filter-tech"
                value={tech}
                onChange={(e) => applyFilters({ tech: e.target.value })}
                className="input-field"
              >
                <option value="all">Semua Teknologi</option>
                {technologies.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-difficulty"
                className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
              >
                Tingkat Kesulitan
              </label>
              <select
                id="filter-difficulty"
                value={difficulty}
                onChange={(e) => applyFilters({ difficulty: e.target.value })}
                className="input-field"
              >
                <option value="all">Semua Level</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-duration"
                className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
              >
                Estimasi Durasi
              </label>
              <select
                id="filter-duration"
                value={duration}
                onChange={(e) => applyFilters({ duration: e.target.value })}
                className="input-field"
              >
                <option value="all">Semua Durasi</option>
                <option value="short">Singkat (≤ 60 menit)</option>
                <option value="medium">Menengah (61–85 menit)</option>
                <option value="long">Mendalam (&gt; 85 menit)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1 block font-mono text-[11px] uppercase text-[var(--color-muted-foreground)]"
              >
                Urutkan
              </label>
              <select
                id="filter-sort"
                value={sort}
                onChange={(e) => applyFilters({ sort: e.target.value })}
                className="input-field"
              >
                <option value="recommended">Urutan Kurikulum (Track)</option>
                <option value="newest">Terbaru Ditambahkan</option>
                <option value="duration_asc">Durasi Tercepat</option>
                <option value="duration_desc">Durasi Terpanjang</option>
                <option value="title">Judul A–Z</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      {/* Results Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-[var(--color-muted-foreground)]">
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>
            Menampilkan{" "}
            <strong className="font-mono font-semibold text-[var(--color-heading)] tabular-nums">
              {data.items.length}
            </strong>{" "}
            dari{" "}
            <strong className="font-mono font-semibold text-[var(--color-heading)] tabular-nums">
              {data.total}
            </strong>{" "}
            kursus terpublikasi
          </span>
        </div>

        {hasActiveFilter && (
          <button type="button" onClick={resetAll} className="btn-secondary h-9 text-xs">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filter
          </button>
        )}
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-[var(--color-destructive)]/30 bg-[var(--color-destructive-soft)] p-4 text-sm text-[var(--color-destructive)]"
        >
          {error}
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div
          aria-busy="true"
          aria-label="Memuat daftar kursus"
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="surface-card h-64 animate-pulse p-5">
              <div className="h-3 w-28 rounded bg-[var(--color-muted)]" />
              <div className="mt-4 h-5 w-4/5 rounded bg-[var(--color-muted)]" />
              <div className="mt-3 h-14 w-full rounded bg-[var(--color-muted)]" />
              <div className="mt-6 flex gap-2">
                <div className="h-5 w-16 rounded bg-[var(--color-muted)]" />
                <div className="h-5 w-16 rounded bg-[var(--color-muted)]" />
              </div>
            </div>
          ))}
        </div>
      ) : data.items.length === 0 ? (
        /* Empty State */
        <div className="surface-card p-12 text-center">
          <SearchX
            className="mx-auto h-10 w-10 text-[var(--color-muted-foreground)]"
            aria-hidden="true"
          />
          <h2 className="mt-4 text-base font-semibold text-[var(--color-heading)]">
            Tidak ada kursus yang cocok dengan filter saat ini
          </h2>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
            Coba kata kunci lebih umum atau reset filter untuk melihat seluruh katalog kurikulum.
          </p>
          <button type="button" onClick={resetAll} className="btn-primary mt-5">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Tampilkan Semua Kursus
          </button>
        </div>
      ) : (
        /* Course Grid */
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>

          {/* Pagination */}
          {data.totalPages > 1 && (
            <nav
              aria-label="Navigasi halaman katalog"
              className="flex items-center justify-between border-t border-[var(--color-border)] pt-5"
            >
              <p className="font-mono text-xs text-[var(--color-muted-foreground)] tabular-nums">
                Halaman {data.page} dari {data.totalPages}
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={data.page <= 1}
                  onClick={() => applyFilters({ page: data.page - 1 })}
                  className="btn-secondary h-9 px-3 text-xs"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  Sebelumnya
                </button>
                <button
                  type="button"
                  disabled={data.page >= data.totalPages}
                  onClick={() => applyFilters({ page: data.page + 1 })}
                  className="btn-secondary h-9 px-3 text-xs"
                >
                  Berikutnya
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
