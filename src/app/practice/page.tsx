import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { listQuizzes, listUserQuizAttempts } from "@/lib/lms-service";
import { PracticeHub } from "@/components/PracticeHub";

export const metadata: Metadata = {
  title: "Practice — Kuis & Latihan Kode",
  description:
    "Uji pemahaman fullstack melalui kuis pilihan ganda, jawaban singkat, dan latihan code-review dengan pembahasan lengkap.",
};

export default async function PracticePage() {
  const user = await getCurrentUser();
  const quizzes = listQuizzes(user?.id);
  const attempts = user ? listUserQuizAttempts(user.id) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Practice & Assessment
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Kuis Konseptual & Latihan Kode Praktis
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Gunakan sesi 15–30 menit di hari sibuk untuk menguji penguasaan konsep inti lengkap
          dengan pembahasan otomatis dan riwayat skor di database.
        </p>
      </div>

      <PracticeHub isAuthenticated={Boolean(user)} quizzes={quizzes} attempts={attempts} />
    </div>
  );
}
