import Link from "next/link";
import { ArrowRight, PlaySquare } from "lucide-react";
import { ULTIMATE_SEGMENTS } from "@/db/ultimate-courses";
import { UltimateCoursesClient } from "@/components/UltimateCoursesClient";

export const metadata = {
  title: "Full Course Ultimate — StackCraft Personal Studio",
  description:
    "Kumpulan playlist YouTube pribadi dan full video course Full Stack, DevOps/AWS, hingga Excel & Data Analytics terbagi rapi per segmen roadmap.",
};

export default function FullCoursesUltimatePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-3xl">
          <div
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--accent-primary)" }}
          >
            <PlaySquare className="h-4 w-4 text-red-600" aria-hidden="true" />
            <span>Full Course Ultimate · Roadmap.sh + Playlist YouTube Pribadi</span>
          </div>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "var(--fg-primary)" }}
          >
            Full Course Ultimate
          </h1>
          <p className="text-base leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            Kumpulan playlist pribadi kamu &amp; full video course panjang (tanpa dibedah berbelit) —
            langsung dibagi per segmen mengikuti roadmap Full Stack dari HTML/CSS/JS, npm/Git,
            Tailwind/React, Node.js/PostgreSQL/API/JWT/Redis, Linux/AWS, Monitoring/CI-CD/Ansible/Terraform,
            sampai Excel &amp; Data Analytics.
          </p>
        </div>

        <Link
          href="/courses"
          className="btn-secondary h-10 shrink-0 px-4 text-xs"
        >
          Lihat Materi Terstruktur + Live Lab
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </header>

      <UltimateCoursesClient segments={ULTIMATE_SEGMENTS} />
    </div>
  );
}
