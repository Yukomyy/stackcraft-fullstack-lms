import type { Metadata } from "next";
import { StandalonePlayground } from "@/components/StandalonePlayground";

export const metadata: Metadata = {
  title: "Live Code Playground (HTML/CSS/JS/SQL)",
  description:
    "Ruang eksperimen langsung kode HTML/CSS/Tailwind, JavaScript, dan SQL Sandbox seperti DataCraft tanpa perlu setup lokal tambahan.",
};

export default function PlaygroundPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-6">
      <div className="max-w-3xl space-y-2">
        <p
          className="font-mono text-xs font-bold uppercase tracking-wider"
          style={{ color: "var(--accent-primary)" }}
        >
          Interactive Coding Workbench
        </p>
        <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: "var(--fg-primary)" }}>
          Live Playground: Praktik HTML, CSS, JS & SQL Langsung di Sini
        </h1>
        <p className="text-base" style={{ color: "var(--fg-secondary)" }}>
          Sambil menonton video tutorial YouTube, kamu bisa langsung menulis kode dan melihat hasil
          render HTML/CSS, output JavaScript, atau tabel hasil query SQL dalam satu layar.
        </p>
      </div>

      <StandalonePlayground />
    </div>
  );
}
