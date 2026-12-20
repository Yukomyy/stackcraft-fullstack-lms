import type { Metadata } from "next";
import { Suspense } from "react";
import { getCurrentUser } from "@/lib/auth";
import { listCategories, listCourses, listTechnologies } from "@/lib/lms-service";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Katalog Kursus Fullstack",
  description:
    "Cari dan filter katalog kursus Fullstack Web Development berdasarkan track, teknologi, level kesulitan, dan estimasi durasi.",
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const user = await getCurrentUser();

  const initialFilters = {
    q: typeof sp.q === "string" ? sp.q : "",
    category: typeof sp.category === "string" ? sp.category : "all",
    tech: typeof sp.tech === "string" ? sp.tech : "all",
    difficulty: typeof sp.difficulty === "string" ? sp.difficulty : "all",
    duration: typeof sp.duration === "string" ? sp.duration : "all",
    sort: typeof sp.sort === "string" ? sp.sort : "recommended",
    page: Math.max(1, Number(typeof sp.page === "string" ? sp.page : 1)),
  };

  const [initialData, categories, technologies] = [
    listCourses({ ...initialFilters, pageSize: 9 }, user?.id),
    listCategories(),
    listTechnologies(),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Course Catalog
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Katalog Kursus Fullstack Engineering
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Seluruh jumlah kursus, modul, dan durasi di bawah ini dihitung langsung dari database
          kurikulum aktif—tanpa data palsu atau kelas kosong.
        </p>
      </div>

      <Suspense fallback={<div className="surface-card p-8 text-sm">Memuat katalog...</div>}>
        <CatalogBrowser
          initialData={initialData}
          categories={categories}
          technologies={technologies}
          initialFilters={initialFilters}
        />
      </Suspense>
    </div>
  );
}
