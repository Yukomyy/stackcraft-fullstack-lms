import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="surface-card p-8">
        <Compass
          className="mx-auto h-10 w-10 text-[var(--color-muted-foreground)]"
          aria-hidden="true"
        />
        <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--color-muted-foreground)]">
          404 · Tidak Ditemukan
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--color-heading)]">
          Halaman atau Materi Tidak Tersedia
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)]">
          URL yang kamu tuju mungkin sudah dipindahkan, masih berstatus draft, atau tidak valid.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/courses" className="btn-primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Kembali ke Katalog Kursus
          </Link>
          <Link href="/" className="btn-secondary">
            Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
