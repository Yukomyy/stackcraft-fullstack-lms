import { useEffect, useState } from "react";
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  Eye,
  Play,
  RotateCcw,
  Terminal,
} from "lucide-react";
import type { LessonEnhancement } from "@/db/youtube-catalog";
import { InlineRichText } from "@mobile/components/RichText";
import {
  runOfflineSql,
  SANDBOX_SCHEMA_TABLES,
  type SqlExecutionResult,
} from "@mobile/lib/sql-sandbox";

type WorkbenchConfig = LessonEnhancement["workbench"];

export function MobileCodeWorkbench({
  config,
  onPassed,
}: {
  config: WorkbenchConfig;
  onPassed?: () => void;
}) {
  const [code, setCode] = useState(config.starterCode);
  const [cssCode, setCssCode] = useState(config.starterCss ?? "");
  const [jsCode, setJsCode] = useState(config.starterJs ?? "");
  const [webTab, setWebTab] = useState<"html" | "css" | "js">("html");
  const [webSrcDoc, setWebSrcDoc] = useState("");
  const [jsLogs, setJsLogs] = useState<string[]>([]);
  const [jsError, setJsError] = useState<string | null>(null);
  const [sqlResult, setSqlResult] = useState<SqlExecutionResult | null>(null);
  const [running, setRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [passed, setPassed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSchema, setShowSchema] = useState(false);

  useEffect(() => {
    setCode(config.starterCode);
    setCssCode(config.starterCss ?? "");
    setJsCode(config.starterJs ?? "");
    setJsLogs([]);
    setJsError(null);
    setSqlResult(null);
    setShowSolution(false);
    setPassed(false);
    if (config.mode === "web") {
      setWebSrcDoc(buildWebDoc(config.starterCode, config.starterCss ?? "", config.starterJs ?? ""));
    }
  }, [config]);

  function buildWebDoc(html: string, css: string, js: string): string {
    return `<!doctype html><html><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><style>${css}</style></head><body>${html}<script>try{${js}}catch(e){document.body.insertAdjacentHTML('beforeend','<pre style="color:#b91c1c;background:#fef2f2;padding:8px;border-radius:8px;font-size:12px;">'+String(e)+'</pre>');}</script></body></html>`;
  }

  async function handleRun() {
    setRunning(true);
    setJsError(null);

    try {
      if (config.mode === "web") {
        setWebSrcDoc(buildWebDoc(code, cssCode, jsCode));
        setPassed(true);
        onPassed?.();
      } else if (config.mode === "js") {
        const logs: string[] = [];
        const safeConsole = {
          log: (...args: unknown[]) =>
            logs.push(
              args
                .map((a) => (typeof a === "object" ? JSON.stringify(a) : String(a)))
                .join(" ")
            ),
          error: (...args: unknown[]) => logs.push("ERROR: " + args.map(String).join(" ")),
          warn: (...args: unknown[]) => logs.push("WARN: " + args.map(String).join(" ")),
        };

        try {
          const AsyncFn = Object.getPrototypeOf(async function () {}).constructor;
          const fn = new AsyncFn("console", code);
          await fn(safeConsole);
          // Allow short microtask/timeout logs to flush
          await new Promise((r) => setTimeout(r, 180));
          setJsLogs(logs.length > 0 ? logs : ["(Kode berhasil dijalankan tanpa output console.log)"]);
          const joined = logs.join("\n");
          const ok =
            !config.expectedChecks ||
            config.expectedChecks.every((needle) => joined.includes(needle));
          setPassed(ok);
          if (ok) onPassed?.();
        } catch (err) {
          setJsError(err instanceof Error ? err.message : String(err));
          setJsLogs(logs);
        }
      } else if (config.mode === "sql") {
        const res = await runOfflineSql(code);
        setSqlResult(res);
        if (res.ok) {
          setPassed(true);
          onPassed?.();
        }
      }
    } finally {
      setRunning(false);
    }
  }

  function handleReset() {
    setCode(config.starterCode);
    setCssCode(config.starterCss ?? "");
    setJsCode(config.starterJs ?? "");
    setJsLogs([]);
    setJsError(null);
    setSqlResult(null);
    setPassed(false);
    if (config.mode === "web") {
      setWebSrcDoc(buildWebDoc(config.starterCode, config.starterCss ?? "", config.starterJs ?? ""));
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  }

  const modeLabel =
    config.mode === "web"
      ? "HTML / CSS / JS Live"
      : config.mode === "js"
      ? "JavaScript Sandbox"
      : config.mode === "sql"
      ? "Offline SQLite WASM"
      : "Code & Pattern Review";

  return (
    <section className="surface-card overflow-hidden">
      <div
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        style={{
          backgroundColor: "var(--bg-elevated)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
            {config.mode === "sql" ? (
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{modeLabel}</span>
          </div>
          <h3 className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
            <InlineRichText text={config.title} />
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          {config.mode === "sql" && (
            <button
              type="button"
              onClick={() => setShowSchema((s) => !s)}
              className="btn-secondary h-8 min-h-0 px-2.5 text-xs"
            >
              Schema
            </button>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="btn-secondary h-8 min-h-0 px-2.5 text-xs"
            aria-label="Reset kode"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => void handleCopy()}
            className="btn-secondary h-8 min-h-0 px-2.5 text-xs"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          {config.mode !== "code" && (
            <button
              type="button"
              disabled={running}
              onClick={() => void handleRun()}
              className="btn-primary h-8 min-h-0 shrink-0 whitespace-nowrap px-3 text-xs"
            >
              <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {running ? "Memproses..." : "Jalankan"}
            </button>
          )}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
          <InlineRichText text={config.instructions} />
        </p>

        {config.mode === "sql" && showSchema && (
          <div
            className="grid grid-cols-1 gap-2 rounded-xl border p-3 text-xs sm:grid-cols-2"
            style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
          >
            {SANDBOX_SCHEMA_TABLES.map((t) => (
              <div key={t.name}>
                <div className="font-mono font-bold" style={{ color: "var(--accent-primary)" }}>
                  {t.name}
                </div>
                <div className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                  {t.columns.join(", ")}
                </div>
              </div>
            ))}
          </div>
        )}

        {config.mode === "web" && (
          <div className="flex gap-1.5">
            {(["html", "css", "js"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setWebTab(tab)}
                className="rounded-lg px-3 py-1 font-mono text-xs font-bold uppercase cursor-pointer"
                style={
                  webTab === tab
                    ? { backgroundColor: "var(--accent-primary)", color: "var(--accent-primary-fg)" }
                    : { backgroundColor: "var(--bg-elevated)", color: "var(--fg-secondary)" }
                }
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        <textarea
          value={config.mode === "web" ? (webTab === "html" ? code : webTab === "css" ? cssCode : jsCode) : code}
          onChange={(e) => {
            if (config.mode === "web") {
              if (webTab === "html") setCode(e.target.value);
              else if (webTab === "css") setCssCode(e.target.value);
              else setJsCode(e.target.value);
            } else {
              setCode(e.target.value);
            }
          }}
          spellCheck={false}
          rows={9}
          className="w-full rounded-xl border p-3 font-mono text-xs leading-relaxed outline-none"
          style={{
            backgroundColor: "var(--bg-code)",
            borderColor: "var(--border-subtle)",
            color: "var(--fg-primary)",
          }}
        />

        {/* WEB LIVE PREVIEW */}
        {config.mode === "web" && (
          <div className="overflow-hidden rounded-xl border" style={{ borderColor: "var(--border-subtle)" }}>
            <div
              className="flex items-center gap-1.5 border-b px-3 py-1.5 font-mono text-[11px] font-bold"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--border-subtle)",
                color: "var(--fg-muted)",
              }}
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Preview Hasil Live</span>
            </div>
            <iframe
              srcDoc={webSrcDoc}
              title="Live HTML Preview"
              sandbox="allow-scripts"
              className="h-56 w-full bg-white"
            />
          </div>
        )}

        {/* JS CONSOLE OUTPUT */}
        {config.mode === "js" && (jsLogs.length > 0 || jsError) && (
          <div
            className="rounded-xl border p-3 font-mono text-xs space-y-1"
            style={{
              backgroundColor: "#0f172a",
              borderColor: "var(--border-subtle)",
              color: "#e2e8f0",
            }}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-400">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Output Console</span>
            </div>
            {jsLogs.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap break-words">
                &gt; {line}
              </div>
            ))}
            {jsError && <div className="text-red-400">Error: {jsError}</div>}
          </div>
        )}

        {/* SQL RESULT TABLE */}
        {config.mode === "sql" && sqlResult && (
          <div className="space-y-2">
            {sqlResult.error ? (
              <div
                className="rounded-xl border p-3 text-xs font-mono"
                style={{
                  backgroundColor: "var(--status-danger-soft)",
                  borderColor: "var(--status-danger)",
                  color: "var(--status-danger)",
                }}
              >
                {sqlResult.error}
              </div>
            ) : (
              <div
                className="overflow-hidden rounded-xl border"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div
                  className="flex items-center justify-between border-b px-3 py-1.5 font-mono text-[11px]"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--fg-muted)",
                  }}
                >
                  <span>
                    {sqlResult.rowCount} baris · {sqlResult.elapsedMs}ms (SQLite WASM Offline)
                  </span>
                </div>
                {sqlResult.columns.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs">
                      <thead>
                        <tr style={{ backgroundColor: "var(--bg-canvas)" }}>
                          {sqlResult.columns.map((col) => (
                            <th
                              key={col}
                              className="border-b px-3 py-2 font-bold whitespace-nowrap"
                              style={{ borderColor: "var(--border-subtle)", color: "var(--fg-primary)" }}
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlResult.rows.map((r, ri) => (
                          <tr key={ri} className="border-b last:border-b-0" style={{ borderColor: "var(--border-subtle)" }}>
                            {r.map((cell, ci) => (
                              <td
                                key={ci}
                                className="px-3 py-1.5 whitespace-nowrap"
                                style={{ color: "var(--fg-secondary)" }}
                              >
                                {cell === null ? "NULL" : String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-3 text-xs" style={{ color: "var(--fg-secondary)" }}>
                    {sqlResult.message}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {passed && (
          <div
            className="flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold"
            style={{
              backgroundColor: "var(--status-success-soft)",
              borderColor: "var(--status-success)",
              color: "var(--status-success)",
            }}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Berhasil dijalankan! Lanjut eksplorasi atau tandai materi selesai.</span>
          </div>
        )}

        {config.solutionCode && (
          <div>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="text-xs font-bold hover:underline cursor-pointer"
              style={{ color: "var(--accent-primary)" }}
            >
              {showSolution ? "Sembunyikan Solusi Referensi" : "Lihat Solusi Referensi"}
            </button>
            {showSolution && (
              <pre
                className="mt-2 overflow-x-auto rounded-xl border p-3 font-mono text-xs whitespace-pre-wrap"
                style={{
                  backgroundColor: "var(--bg-canvas)",
                  borderColor: "var(--border-subtle)",
                  color: "var(--fg-primary)",
                }}
              >
                {config.solutionCode}
              </pre>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
