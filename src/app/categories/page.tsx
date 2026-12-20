import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { listCategories } from "@/lib/lms-service";

export const metadata: Metadata = {
  title: "13 Track Kurikulum Fullstack",
  description:
    "Jelajahi seluruh 13 track kurikulum Fullstack Web Development mulai dari Computer Science Fundamentals hingga Capstone Project-Based Learning.",
};

export default function CategoriesPage() {
  const categories = listCategories();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Curriculum Tracks
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          13 Track Modular Fullstack Development
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Disusun berurutan berdasarkan dependensi konseptual agar setiap materi berdiri di atas
          fondasi yang benar.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <article key={cat.id} className="surface-card flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded bg-[var(--color-muted)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--color-heading)]">
                  TRACK {String(cat.trackNumber).padStart(2, "0")}
                </span>
                <span className="font-mono text-xs text-[var(--color-muted-foreground)] tabular-nums">
                  {cat.courseCount} Kursus Aktif
                </span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-[var(--color-heading)]">{cat.name}</h2>
              <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
                {cat.description}
              </p>
            </div>
            <div className="mt-5 border-t border-[var(--color-border)] pt-3">
              <Link
                href={`/courses?category=${cat.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] hover:underline"
              >
                Lihat Kursus di Track Ini
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
