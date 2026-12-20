import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      className="mt-16 border-t"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 font-bold" style={{ color: "var(--fg-primary)" }}>
            <span
              className="inline-flex h-6 w-6 items-center justify-center rounded-md font-mono text-[11px] font-bold"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--accent-primary-fg)",
              }}
            >
              FS
            </span>
            <span>StackCraft Personal Studio</span>
          </div>
          <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
            Ruang belajar Fullstack mandiri: YouTube terkurasi (WPU, Programmer Zaman Now,
            freeCodeCamp) + Live Code Playground + SQLite lokal tanpa login.
          </p>
        </div>

        <nav aria-label="Tautan footer" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold">
          <Link href="/courses" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Materi &amp; Video
          </Link>
          <Link href="/playground" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Live Playground
          </Link>
          <Link href="/learning-paths" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Roadmap
          </Link>
          <Link href="/dashboard" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Dashboard
          </Link>
          <Link href="/resources" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Referensi
          </Link>
          <Link href="/admin" className="hover:underline" style={{ color: "var(--fg-secondary)" }}>
            Kelola Materi
          </Link>
        </nav>
      </div>
    </footer>
  );
}
