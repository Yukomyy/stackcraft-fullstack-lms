import type { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { listProjects } from "@/lib/lms-service";
import { ProjectLabClient } from "@/components/ProjectLabClient";

export const metadata: Metadata = {
  title: "Project Lab — Proyek Portofolio Fullstack",
  description:
    "Bangun 6 proyek portofolio fullstack nyata dengan spesifikasi teknis, desain database, milestone bertahap, dan pelacakan submission.",
};

export default async function ProjectsPage() {
  const user = await getCurrentUser();
  const projects = listProjects(user?.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--color-accent)]">
          Project-Based Learning
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--color-heading)]">
          Project Lab: Dari Materi ke Portofolio Nyata
        </h1>
        <p className="mt-2 text-sm text-[var(--color-muted-foreground)] sm:text-base">
          Setiap proyek dipecah ke dalam milestone terukur yang cocok dikerjakan pada sesi fokus
          2–4 jam. Simpan tautan repository, demo, dan refleksi teksmu langsung di sini.
        </p>
      </div>

      <ProjectLabClient isAuthenticated={Boolean(user)} projects={projects} />
    </div>
  );
}
