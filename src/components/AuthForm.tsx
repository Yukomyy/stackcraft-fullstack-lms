"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowRight, KeyRound, Lock, Mail, User } from "lucide-react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal masuk.");
      const safeNext = nextUrl.startsWith("/") && !nextUrl.startsWith("//") ? nextUrl : "/dashboard";
      router.push(safeNext);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  function fillDemo(demoEmail: string, demoPassword: string) {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError(null);
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="surface-card p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
          Authentication
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[var(--color-heading)]">Masuk ke StackCraft</h1>
        <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
          Lanjutkan progress belajar, catatan pribadi, bookmark, dan latihanmu.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-md border border-[var(--color-destructive)]/30 bg-[var(--color-destructive-soft)] p-3 text-sm text-[var(--color-destructive)]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              <input
                id="login-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="input-field pl-9"
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="login-password" className="text-sm font-medium text-[var(--color-heading)]">
                Password
              </label>
              <Link href="/forgot-password" className="text-xs text-[var(--color-accent)] hover:underline">
                Lupa password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              <input
                id="login-password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="input-field pl-9"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Memverifikasi..." : "Masuk"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        {/* Local Dev Seeded Account Quick-Fill */}
        <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-muted)]/50 p-4 space-y-2">
          <p className="font-mono text-[11px] font-semibold uppercase text-[var(--color-muted-foreground)]">
            Akun Uji Lokal (Seeded DB)
          </p>
          <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => fillDemo("student@stackcraft.local", "Student123!")}
              className="btn-secondary h-8 px-2 text-xs"
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => fillDemo("instructor@stackcraft.local", "Instructor123!")}
              className="btn-secondary h-8 px-2 text-xs"
            >
              Instructor
            </button>
            <button
              type="button"
              onClick={() => fillDemo("admin@stackcraft.local", "Admin123!")}
              className="btn-secondary h-8 px-2 text-xs"
            >
              Admin
            </button>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-[var(--color-muted-foreground)]">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-[var(--color-accent)] hover:underline">
            Daftar sekarang
          </Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState(90);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, dailyGoalMinutes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Pendaftaran gagal.");
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="surface-card p-6 sm:p-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
          Create Account
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[var(--color-heading)]">
          Mulai Belajar Mandiri
        </h1>
        <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
          Progress, catatan, bookmark, dan riwayat latihan tersimpan aman di akunmu.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-md border border-[var(--color-destructive)]/30 bg-[var(--color-destructive-soft)] p-3 text-sm text-[var(--color-destructive)]"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="reg-name" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
              Nama Lengkap
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              <input
                id="reg-name"
                type="text"
                required
                minLength={2}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu"
                className="input-field pl-9"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-email" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
              Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              <input
                id="reg-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="input-field pl-9"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-password" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
              Password
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted-foreground)]" aria-hidden="true" />
              <input
                id="reg-password"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="input-field pl-9"
              />
            </div>
          </div>

          <div>
            <label htmlFor="reg-goal" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
              Target Ritme Belajar Harian
            </label>
            <select
              id="reg-goal"
              value={dailyGoalMinutes}
              onChange={(e) => setDailyGoalMinutes(Number(e.target.value))}
              className="input-field"
            >
              <option value={60}>1 Jam / hari (Santai & Konsisten)</option>
              <option value={90}>1,5 Jam / hari (Seimbang)</option>
              <option value={120}>2 Jam / hari (Intensif)</option>
              <option value={240}>4 Jam / hari (Fokus Penuh)</option>
            </select>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? "Membuat akun..." : "Buat Akun & Masuk"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-[var(--color-muted-foreground)]">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-[var(--color-accent)] hover:underline">
            Masuk di sini
          </Link>
        </p>
      </div>
    </div>
  );
}

export function ResetPasswordForm() {
  const [step, setStep] = useState<"request" | "confirm">("request");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [devToken, setDevToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "request", email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Permintaan gagal.");
      setMessage(data.message);
      if (data.devResetToken) {
        setDevToken(data.devResetToken);
        setToken(data.devResetToken);
      }
      setStep("confirm");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirm(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "confirm", token, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Reset gagal.");
      setMessage(data.message);
      setDevToken(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="surface-card p-6 sm:p-8 space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-accent)]">
            Password Recovery
          </p>
          <h1 className="mt-1 text-2xl font-bold text-[var(--color-heading)]">Reset Password</h1>
          <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">
            Semua sesi aktif lama otomatis dicabut saat password baru disimpan.
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-md bg-[var(--color-destructive-soft)] p-3 text-sm text-[var(--color-destructive)]">
            {error}
          </div>
        )}
        {message && (
          <div role="status" className="rounded-md bg-[var(--color-success-soft)] p-3 text-sm text-[var(--color-success)]">
            {message}
          </div>
        )}
        {devToken && (
          <div className="rounded-md border border-[var(--color-border)] bg-[var(--color-muted)] p-3 text-xs">
            <p className="font-semibold text-[var(--color-heading)]">
              Local Dev Token (tanpa SMTP eksternal):
            </p>
            <code className="mt-1 block break-all font-mono text-[var(--color-accent)]">
              {devToken}
            </code>
          </div>
        )}

        {step === "request" ? (
          <form onSubmit={handleRequest} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
                Email Terdaftar
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@stackcraft.local"
                className="input-field"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              {loading ? "Membuat Token..." : "Buat Token Reset"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-4">
            <div>
              <label htmlFor="reset-token" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
                Token Reset
              </label>
              <input
                id="reset-token"
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="input-field font-mono text-xs"
              />
            </div>
            <div>
              <label htmlFor="reset-new-pw" className="mb-1 block text-sm font-medium text-[var(--color-heading)]">
                Password Baru
              </label>
              <input
                id="reset-new-pw"
                type="password"
                required
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="input-field"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? "Menyimpan..." : "Simpan Password Baru"}
            </button>
          </form>
        )}

        <p className="text-center text-sm text-[var(--color-muted-foreground)]">
          <Link href="/login" className="text-[var(--color-accent)] hover:underline">
            Kembali ke halaman Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
