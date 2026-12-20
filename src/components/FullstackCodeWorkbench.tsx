"use client";

import { useCallback, useEffect, useId, useState } from "react";
import {
  CheckCircle2,
  Code2,
  Database,
  Eye,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import { CodeMirrorEditor, type EditorLanguage } from "@/components/CodeMirrorEditor";
import { InlineRichText } from "@/components/MarkdownProse";
import type { WorkbenchMode } from "@/db/youtube-catalog";

export interface WorkbenchConfig {
  mode: WorkbenchMode;
  title: string;
  instructions: string;
  starterCode: string;
  starterCss?: string;
  starterJs?: string;
  solutionCode: string;
  expectedChecks?: string[];
}

interface ConsoleEntry {
  level: "log" | "error";
  text: string;
}

interface SqlResultState {
  ok: boolean;
  columns: string[];
  rows: Array<Record<string, unknown>>;
  rowCount: number;
  durationMs?: number;
  error?: string;
  hint?: string;
}

const SANDBOX_SCHEMA = [
  { name: "students", cols: "id, name, email, track_focus" },
  { name: "courses", cols: "id, track, title, level, hours" },
  { name: "enrollments", cols: "id, student_id, course_id, completed, enrolled_at" },
  { name: "orders", cols: "id, student_id, course_title, amount_idr, status, created_at" },
];

export function FullstackCodeWorkbench({
  config,
  onPassed,
}: {
  config: WorkbenchConfig;
  onPassed?: () => void;
}) {
  const runnerId = useId();
  const [webTab, setWebTab] = useState<"html" | "css" | "js">("html");
  const [code, setCode] = useState(config.starterCode);
  const [cssCode, setCssCode] = useState(config.starterCss ?? "");
  const [jsCode, setJsCode] = useState(config.starterJs ?? "");

  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const [iframeSrcDoc, setIframeSrcDoc] = useState("");
  const [iframeKey, setIframeKey] = useState(0);
  const [consoleLogs, setConsoleLogs] = useState<ConsoleEntry[]>([]);
  const [sqlResult, setSqlResult] = useState<SqlResultState | null>(null);
  const [sqlRunning, setSqlRunning] = useState(false);
  const [schemaOpen, setSchemaOpen] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [checkResult, setCheckResult] = useState<{ passed: boolean; details: string[] } | null>(
    null
  );

  // Sync if user navigates to another lesson
  useEffect(() => {
    setCode(config.starterCode);
    setCssCode(config.starterCss ?? "");
    setJsCode(config.starterJs ?? "");
    setConsoleLogs([]);
    setSqlResult(null);
    setCheckResult(null);
    setShowSolution(false);
    setWebTab("html");
  }, [config]);

  // Listen to sandboxed JS runner postMessage logs
  useEffect(() => {
    function onMsg(event: MessageEvent) {
      if (!event.data || event.data.runnerId !== runnerId) return;
      if (event.data.type === "log" || event.data.type === "error") {
        setConsoleLogs((prev) => [
          ...prev,
          { level: event.data.type, text: String(event.data.text ?? "") },
        ]);
      }
      if (event.data.type === "done" && config.expectedChecks && config.expectedChecks.length > 0) {
        const allText = String(event.data.combined ?? "");
        const missing = config.expectedChecks.filter((c) => !allText.includes(c));
        const passed = missing.length === 0;
        setCheckResult({
          passed,
          details: passed
            ? ["Semua output yang diharapkan berhasil terpenuhi!"]
            : missing.map((m) => `Belum ditemukan di output: ${m}`),
        });
        if (passed) onPassed?.();
      }
    }
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
  }, [runnerId, config.expectedChecks, onPassed]);

  const buildWebDoc = useCallback(
    (htmlSrc: string, cssSrc: string, jsSrc: string) => `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${cssSrc}</style>
</head>
<body>
  ${htmlSrc}
  <script>
    (function(){
      const rid = ${JSON.stringify(runnerId)};
      const send = (type, args) => {
        const text = args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ');
        parent.postMessage({ runnerId: rid, type, text }, '*');
      };
      console.log = (...a) => send('log', a);
      console.error = (...a) => send('error', a);
      window.onerror = (msg) => send('error', [msg]);
      try {
        ${jsSrc}
      } catch (e) {
        send('error', [e && e.message ? e.message : String(e)]);
      }
    })();
  </script>
</body>
</html>`,
    [runnerId]
  );

  const buildJsRunnerDoc = useCallback(
    (source: string) => `<!DOCTYPE html>
<html><body><script>
(function(){
  const rid = ${JSON.stringify(runnerId)};
  const lines = [];
  const fmt = (v) => {
    if (typeof v === 'string') return v;
    try { return JSON.stringify(v); } catch { return String(v); }
  };
  const emit = (type, args) => {
    const text = args.map(fmt).join(' ');
    lines.push(text);
    parent.postMessage({ runnerId: rid, type, text }, '*');
  };
  console.log = (...a) => emit('log', a);
  console.warn = (...a) => emit('log', a);
  console.error = (...a) => emit('error', a);
  window.onerror = (m) => emit('error', [m]);
  try {
    ${source}
    setTimeout(() => {
      parent.postMessage({ runnerId: rid, type: 'done', combined: lines.join('\\n') }, '*');
    }, 350);
  } catch (e) {
    emit('error', [e && e.message ? e.message : String(e)]);
    parent.postMessage({ runnerId: rid, type: 'done', combined: lines.join('\\n') }, '*');
  }
})();
</script></body></html>`,
    [runnerId]
  );

  const runWorkbench = useCallback(async () => {
    setCheckResult(null);

    if (config.mode === "web") {
      setConsoleLogs([]);
      setIframeSrcDoc(buildWebDoc(code, cssCode, jsCode));
      setIframeKey((k) => k + 1);
      return;
    }

    if (config.mode === "js") {
      setConsoleLogs([]);
      setIframeSrcDoc(buildJsRunnerDoc(code));
      setIframeKey((k) => k + 1);
      return;
    }

    if (config.mode === "sql") {
      setSqlRunning(true);
      try {
        const res = await fetch("/api/playground/sql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sql: code }),
        });
        const data = (await res.json()) as SqlResultState;
        setSqlResult(data);
        if (data.ok) onPassed?.();
      } catch {
        setSqlResult({
          ok: false,
          columns: [],
          rows: [],
          rowCount: 0,
          error: "Gagal terhubung ke SQL Sandbox.",
        });
      } finally {
        setSqlRunning(false);
      }
      return;
    }

    // "code" pattern checklist validator (PHP / Laravel / NGINX / Docker / Architecture)
    const checks = config.expectedChecks ?? [];
    if (checks.length === 0) {
      setCheckResult({
        passed: true,
        details: ["Kode siap dibandingkan dengan referensi solusi model."],
      });
      return;
    }
    const missing = checks.filter((pattern) => !code.includes(pattern));
    const passed = missing.length === 0;
    setCheckResult({
      passed,
      details: passed
        ? ["Mantap! Semua pola kunci yang dianjurkan sudah ada di kodemu."]
        : missing.map((m) => `Perlu menyertakan pola: ${m}`),
    });
    if (passed) onPassed?.();
  }, [config, code, cssCode, jsCode, buildWebDoc, buildJsRunnerDoc, onPassed]);

  // Auto-run preview once on mount for "web" mode so user immediately sees live rendered output
  useEffect(() => {
    if (config.mode === "web") {
      setIframeSrcDoc(buildWebDoc(config.starterCode, config.starterCss ?? "", config.starterJs ?? ""));
      setIframeKey((k) => k + 1);
    }
  }, [config, buildWebDoc]);

  function handleReset() {
    setCode(config.starterCode);
    setCssCode(config.starterCss ?? "");
    setJsCode(config.starterJs ?? "");
    setConsoleLogs([]);
    setSqlResult(null);
    setCheckResult(null);
    if (config.mode === "web") {
      setIframeSrcDoc(buildWebDoc(config.starterCode, config.starterCss ?? "", config.starterJs ?? ""));
      setIframeKey((k) => k + 1);
    }
  }

  const editorLang: EditorLanguage =
    config.mode === "sql"
      ? "sql"
      : config.mode === "web"
        ? webTab === "html"
          ? "html"
          : webTab === "css"
            ? "css"
            : "javascript"
        : "javascript";

  const activeValue =
    config.mode === "web"
      ? webTab === "html"
        ? code
        : webTab === "css"
          ? cssCode
          : jsCode
      : code;

  const setActiveValue = (next: string) => {
    if (config.mode === "web") {
      if (webTab === "html") setCode(next);
      else if (webTab === "css") setCssCode(next);
      else setJsCode(next);
    } else {
      setCode(next);
    }
  };

  return (
    <section
      className="overflow-hidden rounded-2xl border"
      style={{
        backgroundColor: "var(--bg-surface)",
        borderColor: "var(--border-subtle)",
        boxShadow: "var(--shadow-card)",
      }}
    >
      {/* Workbench Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            {config.mode === "sql" ? (
              <Database className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
            ) : (
              <Code2 className="h-4 w-4" style={{ color: "var(--accent-primary)" }} aria-hidden="true" />
            )}
            <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent-primary)" }}>
              {config.mode === "web"
                ? "Live HTML/CSS/JS Preview Lab"
                : config.mode === "js"
                  ? "Live JavaScript Sandbox"
                  : config.mode === "sql"
                    ? "Live SQL Sandbox (DataCraft Engine)"
                    : "Interactive Code & Pattern Lab"}
            </span>
          </div>
          <h3 className="text-base font-bold" style={{ color: "var(--fg-primary)" }}>
            <InlineRichText text={config.title} />
          </h3>
          <p className="text-sm" style={{ color: "var(--fg-secondary)" }}>
            <InlineRichText text={config.instructions} />
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {config.mode === "sql" && (
            <button
              type="button"
              onClick={() => setSchemaOpen((s) => !s)}
              className="btn-secondary h-9 px-3 text-xs"
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              {schemaOpen ? "Tutup Skema" : "Skema Tabel"}
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowSolution((s) => !s)}
            className="btn-secondary h-9 px-3 text-xs"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            {showSolution ? "Tutup Solusi" : "Solusi"}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary h-9 px-3 text-xs"
            title="Reset ke kode awal"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => void runWorkbench()}
            disabled={sqlRunning}
            className="btn-primary h-9 px-4 text-xs"
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            {sqlRunning
              ? "Menjalankan..."
              : config.mode === "code"
                ? "Cek Pola Kode"
                : "Jalankan (Ctrl+Enter)"}
          </button>
        </div>
      </div>

      {/* Collapsible SQL Schema Explorer (like DataCraft) */}
      {config.mode === "sql" && schemaOpen && (
        <div
          className="grid grid-cols-1 gap-2 border-b p-4 sm:grid-cols-2 lg:grid-cols-4"
          style={{
            backgroundColor: "var(--bg-canvas)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {SANDBOX_SCHEMA.map((t) => (
            <div
              key={t.name}
              className="rounded-xl border p-3 text-xs"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-subtle)",
              }}
            >
              <div className="font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                {t.name}
              </div>
              <div className="mt-1 font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                {t.cols}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Split Pane: Left Editor | Right Live Output/Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x" style={{ borderColor: "var(--border-subtle)" }}>
        {/* Left: CodeMirror 6 Editor */}
        <div className="flex flex-col min-w-0">
          {config.mode === "web" && (
            <div
              className="flex items-center gap-1 border-b px-3 py-2"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
              }}
            >
              {(["html", "css", "js"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setWebTab(tab)}
                  className="rounded-lg px-3 py-1 font-mono text-xs font-semibold uppercase cursor-pointer"
                  style={
                    webTab === tab
                      ? {
                          backgroundColor: "var(--accent-primary)",
                          color: "var(--accent-primary-fg)",
                        }
                      : { color: "var(--fg-muted)" }
                  }
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          <div className="flex-1 min-h-[250px]">
            <CodeMirrorEditor
              value={activeValue}
              onChange={setActiveValue}
              language={editorLang}
              onRun={() => void runWorkbench()}
              minHeight="250px"
            />
          </div>
        </div>

        {/* Right: Live Preview / Console / SQL Table / Pattern Check */}
        <div className="flex flex-col min-w-0" style={{ backgroundColor: "var(--bg-canvas)" }}>
          <div
            className="flex items-center justify-between border-b px-4 py-2 text-xs font-mono"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-subtle)",
              color: "var(--fg-muted)",
            }}
          >
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              {config.mode === "web"
                ? "Live Preview"
                : config.mode === "sql"
                  ? "Hasil Query SQL"
                  : config.mode === "js"
                    ? "Console Output"
                    : "Hasil Validasi & Review"}
            </span>
            {config.mode === "web" && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewport("desktop")}
                  className="rounded p-1 cursor-pointer"
                  style={
                    viewport === "desktop"
                      ? { backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }
                      : undefined
                  }
                  aria-label="Preview Desktop"
                >
                  <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport("mobile")}
                  className="rounded p-1 cursor-pointer"
                  style={
                    viewport === "mobile"
                      ? { backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }
                      : undefined
                  }
                  aria-label="Preview Mobile 375px"
                >
                  <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 p-4 min-h-[250px] overflow-auto">
            {/* WEB MODE: Live Iframe */}
            {config.mode === "web" && (
              <div className="flex flex-col gap-3 h-full">
                <div
                  className={`mx-auto w-full overflow-hidden rounded-xl border bg-white ${
                    viewport === "mobile" ? "max-w-[375px]" : ""
                  }`}
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <iframe
                    key={iframeKey}
                    title="Live Web Preview"
                    sandbox="allow-scripts"
                    srcDoc={iframeSrcDoc}
                    className="h-[240px] w-full bg-white"
                  />
                </div>
                {consoleLogs.length > 0 && (
                  <div className="rounded-lg border p-2.5 font-mono text-xs space-y-1" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}>
                    {consoleLogs.map((l, idx) => (
                      <div
                        key={idx}
                        style={{
                          color:
                            l.level === "error"
                              ? "var(--status-danger)"
                              : "var(--fg-primary)",
                        }}
                      >
                        &gt; {l.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* JS MODE: Hidden sandbox iframe + Live Console */}
            {config.mode === "js" && (
              <div className="space-y-3">
                {iframeSrcDoc && (
                  <iframe
                    key={iframeKey}
                    title="JS Sandbox Runner"
                    sandbox="allow-scripts"
                    srcDoc={iframeSrcDoc}
                    className="hidden"
                  />
                )}
                {consoleLogs.length === 0 ? (
                  <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                    Tekan <strong>Jalankan (Ctrl+Enter)</strong> untuk mengeksekusi kode di sandbox
                    browser dan melihat output <code>console.log</code> di sini.
                  </p>
                ) : (
                  <div
                    className="rounded-xl border p-3.5 font-mono text-xs leading-relaxed space-y-1.5"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-subtle)",
                    }}
                  >
                    {consoleLogs.map((l, i) => (
                      <div
                        key={i}
                        className="break-words"
                        style={{
                          color:
                            l.level === "error"
                              ? "var(--status-danger)"
                              : "var(--fg-primary)",
                        }}
                      >
                        <span className="opacity-50 mr-2">&gt;</span>
                        {l.text}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SQL MODE: DataCraft QueryResultTable */}
            {config.mode === "sql" && (
              <div className="space-y-3">
                {!sqlResult ? (
                  <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                    Tekan <strong>Jalankan (Ctrl+Enter)</strong> untuk mengeksekusi query SQL pada
                    database sandbox in-memory (tabel: <code>students</code>, <code>courses</code>,{" "}
                    <code>enrollments</code>, <code>orders</code>).
                  </p>
                ) : !sqlResult.ok ? (
                  <div
                    className="rounded-xl border p-4 text-sm space-y-1.5"
                    style={{
                      backgroundColor: "var(--status-danger-soft)",
                      borderColor: "color-mix(in srgb, var(--status-danger) 35%, transparent)",
                    }}
                  >
                    <div className="font-semibold flex items-center gap-1.5" style={{ color: "var(--status-danger)" }}>
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      Query Error
                    </div>
                    <p className="font-mono text-xs" style={{ color: "var(--fg-primary)" }}>
                      {sqlResult.error}
                    </p>
                    {sqlResult.hint && (
                      <p className="text-xs" style={{ color: "var(--fg-secondary)" }}>
                        Tips: {sqlResult.hint}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-xs" style={{ color: "var(--status-success)" }}>
                      <span className="inline-flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {sqlResult.rowCount} baris ditemukan
                      </span>
                      <span style={{ color: "var(--fg-muted)" }}>{sqlResult.durationMs} ms</span>
                    </div>
                    <div
                      className="overflow-x-auto rounded-xl border"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                      }}
                    >
                      <table className="w-full border-collapse font-mono text-xs">
                        <thead>
                          <tr
                            className="border-b text-left"
                            style={{
                              backgroundColor: "var(--bg-elevated)",
                              borderColor: "var(--border-subtle)",
                            }}
                          >
                            {sqlResult.columns.map((col) => (
                              <th key={col} className="whitespace-nowrap px-3 py-2 font-bold">
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sqlResult.rows.map((row, idx) => (
                            <tr
                              key={idx}
                              className="border-b last:border-b-0"
                              style={{ borderColor: "var(--border-subtle)" }}
                            >
                              {sqlResult.columns.map((col) => (
                                <td key={col} className="whitespace-nowrap px-3 py-2">
                                  {row[col] === null || row[col] === undefined ? (
                                    <span className="italic opacity-50">NULL</span>
                                  ) : (
                                    String(row[col])
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CODE REVIEW / PATTERN MODE */}
            {config.mode === "code" && !checkResult && (
              <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
                Edit dan praktikkan pola kode backend/konfigurasi di sebelah kiri, lalu klik{" "}
                <strong>Cek Pola Kode</strong> untuk memverifikasi komponen wajib atau klik{" "}
                <strong>Solusi</strong> untuk membandingkan referensi terbaik.
              </p>
            )}

            {/* Automated Check Result Banner */}
            {checkResult && (
              <div
                className="mt-3 rounded-xl border p-3.5 text-xs space-y-1"
                style={
                  checkResult.passed
                    ? {
                        backgroundColor: "var(--status-success-soft)",
                        borderColor: "color-mix(in srgb, var(--status-success) 35%, transparent)",
                        color: "var(--status-success)",
                      }
                    : {
                        backgroundColor: "var(--status-warning-soft)",
                        borderColor: "color-mix(in srgb, var(--status-warning) 35%, transparent)",
                        color: "var(--status-warning)",
                      }
                }
              >
                <div className="font-bold flex items-center gap-1.5">
                  {checkResult.passed ? (
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{checkResult.passed ? "Latihan Lulus!" : "Masih Ada yang Perlu Dilengkapi"}</span>
                </div>
                {checkResult.details.map((d, idx) => (
                  <p key={idx} style={{ color: "var(--fg-primary)" }}>
                    • {d}
                  </p>
                ))}
              </div>
            )}

            {/* Optional Model Solution Reference */}
            {showSolution && (
              <div
                className="mt-3 rounded-xl border p-3"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-subtle)",
                }}
              >
                <p className="mb-1.5 font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
                  Referensi Solusi
                </p>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed">
                  <code>{config.solutionCode}</code>
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
