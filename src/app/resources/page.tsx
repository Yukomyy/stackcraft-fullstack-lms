import type { Metadata } from "next";
import { listSourceReferences } from "@/lib/lms-service";
import { ResourceRegistryView } from "@/components/ResourceRegistryView";

export const metadata: Metadata = {
  title: "Referensi Belajar & Source Attribution Registry",
  description:
    "Daftar dokumentasi resmi dan sumber edukasi terbuka yang diverifikasi lisensi serta atribusinya untuk kurikulum StackCraft LMS.",
};

export default function ResourcesPage() {
  const sources = listSourceReferences();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Learning Resources & Attribution
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Registri Sumber Resmi & Open Educational Resources
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Seluruh materi bacaan di StackCraft ditulis secara orisinal dalam Bahasa Indonesia dan
          merujuk langsung dokumentasi resmi di bawah ini sesuai lisensi masing-masing. Sumber yang
          membatasi redistribusi (seperti CC BY-NC-SA atau proprietary roadmap) hanya ditautkan
          sebagai referensi eksternal tanpa penyalinan konten.
        </p>
      </div>

      <div className="mt-8">
        <ResourceRegistryView sources={sources} />
      </div>
    </div>
  );
}
