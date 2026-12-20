import Link from "next/link";
import { ArrowRight, Lightbulb } from "lucide-react";
import { TIPS_VAULT_ITEMS } from "@/db/tips-vault";
import { TipsVaultClient } from "@/components/TipsVaultClient";

export const metadata = {
  title: "Tips, Trik & Fun Facts — StackCraft Personal Studio",
  description:
    "Arsip lengkap 50 tips, trik, cheat sheet, gotcha coding, tools gratis, Excel, dan info karir dari koleksi referensi pribadi.",
};

export default function TipsTricksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2 max-w-3xl">
          <div
            className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider"
            style={{ color: "var(--accent-primary)" }}
          >
            <Lightbulb className="h-4 w-4" style={{ color: "var(--status-warning)" }} aria-hidden="true" />
            <span>Personal Dev Vault · 50/50 Referensi Terindeks</span>
          </div>
          <h1
            className="text-3xl font-extrabold tracking-tight sm:text-4xl"
            style={{ color: "var(--fg-primary)" }}
          >
            Tips, Trik &amp; Fun Facts
          </h1>
          <p className="text-base leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
            Seluruh 50 tangkapan layar referensi dari folder pribadimu — sudah dirangkum jadi kartu
            pencarian cepat lengkap dengan rumus/snippet siap salin, penjelasan teknis, dan tombol{" "}
            <strong>Zoom Gambar Asli</strong> untuk membaca infografik aslinya kapan saja.
          </p>
        </div>

        <Link href="/full-courses" className="btn-secondary h-10 shrink-0 px-4 text-xs">
          Ke Full Course Ultimate
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </header>

      <TipsVaultClient items={TIPS_VAULT_ITEMS} />
    </div>
  );
}
