import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import { getPlatformStats } from "@/lib/lms-service";

export const metadata: Metadata = {
  title: "Tentang Platform & Metodologi Belajar",
  description:
    "Mengenal arsitektur independen StackCraft LMS, transparansi konten, dan strategi belajar Fullstack 1–4 jam/hari.",
};

export default function AboutPage() {
  const stats = getPlatformStats();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <header className="space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          About StackCraft LMS
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Platform Belajar Fullstack Independen untuk Kemandirian Nyata
        </h1>
        <p className="text-base text-[var(--color-muted-foreground)] leading-relaxed">
          StackCraft dibangun sebagai Learning Management System (LMS) mandiri yang terinspirasi
          oleh struktur cakupan pembelajaran fullstack modern, namun dirancang ulang sepenuhnya
          dengan identitas, kurikulum modern, database relasional, serta panel CMS yang terus bisa
          dikembangkan sendiri.
        </p>
      </header>

      <section className="surface-card p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-heading)]">
          <Clock className="h-5 w-5 text-[var(--color-accent)]" aria-hidden="true" />
          Strategi Ritme Belajar 1–4 Jam/Hari
        </h2>
        <p className="text-sm text-[var(--color-muted-foreground)]">
          Tidak semua hari kita punya energi penuh 4 jam. Karena itu, struktur materi di StackCraft
          dipecah agar kamu tetap konsisten bahkan di hari paling sibuk:
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase text-[var(--color-heading)]">
              Hari Sibuk (1 Jam)
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--color-muted-foreground)]">
              <li>• Baca 1 lesson (15–25 menit) dengan Focus Mode</li>
              <li>• Catat 3 poin penting di panel Notes</li>
              <li>• Kerjakan 1 kuis singkat atau 1 latihan kode</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4">
            <h3 className="font-mono text-xs font-semibold uppercase text-[var(--color-heading)]">
              Hari Fokus (3–4 Jam)
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--color-muted-foreground)]">
              <li>• Tuntaskan 1 modul penuh (2–3 lesson)</li>
              <li>• Eksekusi 1 milestone nyata di Project Lab</li>
              <li>• Push commit ke GitHub & tulis refleksi progres</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="surface-card p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-[var(--color-heading)]">
          <ShieldCheck className="h-5 w-5 text-[var(--color-success)]" aria-hidden="true" />
          Komitmen Kejujuran Konten & Atribusi
        </h2>
        <ul className="space-y-2.5 text-sm text-[var(--color-foreground)]">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
            <span>
              <strong>Nol Konten Palsu:</strong> Angka {stats.courses} kursus, {stats.lessons}{" "}
              lesson, {stats.quizzes} evaluasi, dan {stats.projects} proyek semuanya berasal dari
              baris nyata di database SQLite.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
            <span>
              <strong>Label Asal Materi Jelas:</strong> Setiap lesson orisinal berbantuan AI
              ditandai secara eksplisit sebagai <em>Materi Orisinal (AI-Assisted · Perlu Review)</em>{" "}
              agar pelajar dan admin selalu dapat memverifikasi keakuratannya terhadap dokumentasi
              resmi.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" aria-hidden="true" />
            <span>
              <strong>Bebas Video Palsu & Pelanggaran Hak Cipta:</strong> Tidak ada penyalinan
              materi berbayar atau pemutar video fiktif; seluruh referensi eksternal dicatat lengkap
              lisensinya di halaman <Link href="/resources" className="text-[var(--color-accent)] underline">Resources</Link>.
            </span>
          </li>
        </ul>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/courses" className="btn-primary">
          Mulai Jelajahi Katalog
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/learning-paths" className="btn-secondary">
          Lihat 4 Learning Paths
        </Link>
      </div>
    </div>
  );
}
