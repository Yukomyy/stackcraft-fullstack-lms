"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  FolderKanban,
  GraduationCap,
  Home,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Menu,
  Moon,
  PlaySquare,
  Settings2,
  Sun,
  Swords,
  Type,
  X,
} from "lucide-react";
import type { AuthUser } from "@/types/lms";

export function SiteHeader({ user: _user }: { user: AuthUser | null }) {
  const pathname = usePathname();
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [textScale, setTextScale] = useState<"normal" | "large" | "xlarge">("normal");
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("stackcraft_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    }
    const savedScale = window.localStorage.getItem("stackcraft_text_scale");
    if (savedScale === "normal" || savedScale === "large" || savedScale === "xlarge") {
      setTextScale(savedScale);
      document.documentElement.setAttribute("data-text-scale", savedScale);
    }
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("stackcraft_theme", next);
  }

  function cycleTextScale() {
    const order: Array<"normal" | "large" | "xlarge"> = ["normal", "large", "xlarge"];
    const next = order[(order.indexOf(textScale) + 1) % order.length];
    setTextScale(next);
    document.documentElement.setAttribute("data-text-scale", next);
    window.localStorage.setItem("stackcraft_text_scale", next);
  }

  const primaryNav = [
    { href: "/", label: "Beranda", icon: Home, active: pathname === "/" },
    {
      href: "/courses",
      label: "Materi & Video",
      icon: GraduationCap,
      active:
        pathname.startsWith("/courses") ||
        pathname.startsWith("/learn") ||
        pathname.startsWith("/categories"),
    },
    {
      href: "/bedah-course",
      label: "Bedah Full Course",
      icon: Layers,
      active: pathname.startsWith("/bedah-course"),
    },
    {
      href: "/playground",
      label: "Live Playground",
      icon: Code2,
      active: pathname.startsWith("/playground"),
    },
  ];

  const toolLinks = [
    {
      href: "/full-courses",
      label: "Full Course Ultimate",
      desc: "Kumpulan playlist pribadi & full video course per segmen roadmap",
      icon: PlaySquare,
      featured: true,
      badge: "Ultimate",
    },
    {
      href: "/tips-tricks",
      label: "Tips, Trik & Fun Facts",
      desc: "Arsip lengkap 50 referensi pribadi: cheat sheet, gotcha, tools & karir",
      icon: Lightbulb,
      featured: true,
      badge: "50 Vault",
    },
    {
      href: "/learning-paths",
      label: "Roadmap Belajar",
      desc: "4 jalur Fullstack terstruktur (1–4 jam/hari)",
      icon: Compass,
      featured: false,
      badge: "",
    },
    {
      href: "/dashboard",
      label: "Dashboard Progress",
      desc: "Catatan pribadi, bookmark, dan target harian",
      icon: LayoutDashboard,
      featured: false,
      badge: "",
    },
    {
      href: "/practice",
      label: "Latihan & Kuis",
      desc: "Evaluasi konsep dan tantangan kode",
      icon: Swords,
      featured: false,
      badge: "",
    },
    {
      href: "/projects",
      label: "Project Lab",
      desc: "10 proyek portofolio bertahap per milestone",
      icon: FolderKanban,
      featured: false,
      badge: "",
    },
    {
      href: "/resources",
      label: "Pustaka Referensi",
      desc: "33 dokumentasi resmi & lisensi sumber",
      icon: BookOpen,
      featured: false,
      badge: "",
    },
    {
      href: "/admin",
      label: "Kelola Materi & Video",
      desc: "Tambah kursus, lesson, link YouTube, impor JSON/CSV",
      icon: Settings2,
      featured: false,
      badge: "",
    },
  ];

  const isToolsActive = toolLinks.some((item) => pathname.startsWith(item.href));
  const scaleLabel = textScale === "normal" ? "A" : textScale === "large" ? "A+" : "A++";

  return (
    <header
      className="sticky top-0 z-40 border-b"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <div className="mx-auto flex min-h-[70px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Clean Brand Identity matching DataCraft */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5 rounded-xl py-1 pr-1">
          <span
            className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl font-mono text-sm font-bold"
            style={{
              backgroundColor: "var(--accent-primary)",
              color: "var(--accent-primary-fg)",
            }}
          >
            FS
          </span>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-tight whitespace-nowrap" style={{ color: "var(--fg-primary)" }}>
              StackCraft
            </div>
            <div className="hidden sm:block text-xs font-medium whitespace-nowrap" style={{ color: "var(--fg-muted)" }}>
              Ruang Belajar Fullstack
            </div>
          </div>
        </Link>

        {/* Calm 5-Item Primary Navigation (Zero Login Clutter) */}
        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-2.5 xl:px-3.5 py-2 text-sm xl:text-[15px] font-semibold whitespace-nowrap transition-colors"
              style={
                item.active
                  ? {
                      backgroundColor: "var(--accent-primary-soft)",
                      color: "var(--accent-primary)",
                    }
                  : { color: "var(--fg-secondary)" }
              }
            >
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </Link>
          ))}

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setToolsOpen((o) => !o)}
              aria-expanded={toolsOpen}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-2.5 xl:px-3.5 py-2 text-sm xl:text-[15px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
              style={
                isToolsActive || toolsOpen
                  ? {
                      backgroundColor: "var(--accent-primary-soft)",
                      color: "var(--accent-primary)",
                    }
                  : { color: "var(--fg-secondary)" }
              }
            >
              <span>Alat &amp; Roadmap</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
            </button>

            {toolsOpen && (
              <div
                className="absolute right-0 top-13 z-50 w-80 rounded-2xl border p-2"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                  boxShadow: "var(--shadow-popover)",
                }}
              >
                {toolLinks.map((item) => {
                  const active = pathname.startsWith(item.href);
                  const isFeatured = Boolean(item.featured);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setToolsOpen(false)}
                      className={`flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[var(--bg-elevated)] ${
                        isFeatured ? "mb-1.5 border" : ""
                      }`}
                      style={
                        active
                          ? {
                              backgroundColor: "var(--accent-primary-soft)",
                              borderColor: "color-mix(in srgb, var(--accent-primary) 35%, transparent)",
                            }
                          : isFeatured
                          ? {
                              backgroundColor: "var(--accent-primary-soft)",
                              borderColor: "color-mix(in srgb, var(--accent-primary) 28%, transparent)",
                            }
                          : undefined
                      }
                    >
                      <item.icon
                        className="mt-0.5 h-5 w-5 shrink-0"
                        style={{
                          color:
                            item.href === "/full-courses"
                              ? "#dc2626"
                              : item.href === "/tips-tricks"
                              ? "var(--status-warning)"
                              : "var(--accent-primary)",
                        }}
                        aria-hidden="true"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 text-sm font-bold" style={{ color: "var(--fg-primary)" }}>
                          <span>{item.label}</span>
                          {item.badge && (
                            <span
                              className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase"
                              style={{
                                backgroundColor: "var(--accent-primary)",
                                color: "var(--accent-primary-fg)",
                              }}
                            >
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs leading-snug" style={{ color: "var(--fg-muted)" }}>
                          {item.desc}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right Comfort Controls (DataCraft Style: Text Scale + Light/Dark) */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={cycleTextScale}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border px-2.5 sm:px-3 text-sm font-semibold transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--fg-primary)",
            }}
            title="Ubah ukuran huruf baca (Normal / Besar / Sangat Besar)"
            aria-label="Ubah ukuran huruf"
          >
            <Type className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
            <span>{scaleLabel}</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 text-sm font-semibold transition-colors hover:bg-[var(--bg-elevated)] cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--fg-primary)",
            }}
            aria-label={theme === "light" ? "Aktifkan mode gelap" : "Aktifkan mode terang"}
          >
            {theme === "light" ? (
              <>
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Gelap</span>
              </>
            ) : (
              <>
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Terang</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border lg:hidden cursor-pointer"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
            }}
            aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Spacious Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="border-t px-4 py-4 lg:hidden"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <nav aria-label="Navigasi mobile" className="space-y-1.5">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[46px] items-center gap-3 rounded-xl px-4 text-base font-semibold"
                style={
                  item.active
                    ? {
                        backgroundColor: "var(--accent-primary-soft)",
                        color: "var(--accent-primary)",
                      }
                    : { color: "var(--fg-primary)" }
                }
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            ))}

            <div className="my-2 border-t" style={{ borderColor: "var(--border-subtle)" }} />

            {toolLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center gap-3 rounded-xl px-4 text-sm font-semibold"
                style={{ color: "var(--fg-secondary)" }}
              >
                <item.icon
                  className="h-4 w-4 shrink-0"
                  style={{ color: "var(--accent-primary)" }}
                  aria-hidden="true"
                />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
