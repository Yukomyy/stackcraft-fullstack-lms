import { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Code2,
  ExternalLink,
  FolderKanban,
  Swords,
} from "lucide-react";
import {
  MOBILE_PROJECTS,
  MOBILE_QUIZZES,
  MOBILE_SOURCES,
} from "@mobile/lib/data";
import type { MobileUserState } from "@mobile/lib/storage";
import { MobileCodeWorkbench } from "@mobile/components/MobileCodeWorkbench";
import { InlineRichText } from "@mobile/components/RichText";

const PLAYGROUND_PRESETS = {
  web: {
    mode: "web" as const,
    title: "Playground HTML + CSS + JS (100% Offline)",
    instructions: "Edit kode HTML/CSS/JS di bawah lalu tekan Jalankan untuk melihat hasil langsung.",
    starterCode: `<div class="card">
  <span class="tag">StackCraft Mobile</span>
  <h2>Live HTML/CSS Preview</h2>
  <p>Edit teks atau warna di bawah lalu klik Jalankan!</p>
  <button id="btn">Klik Aku (0)</button>
</div>`,
    starterCss: `body { font-family: system-ui, sans-serif; padding: 16px; background: #f5f7f9; }
.card { background: #fff; border: 1px solid #d8e0e8; border-radius: 16px; padding: 18px; }
.tag { font-size: 11px; font-weight: 700; color: #0f766e; text-transform: uppercase; }
button { margin-top: 8px; background: #0f766e; color: #fff; border: 0; padding: 10px 16px; border-radius: 10px; font-weight: 700; }`,
    starterJs: `let count = 0;
document.getElementById('btn').addEventListener('click', (e) => {
  count++;
  e.target.textContent = 'Klik Aku (' + count + ')';
});`,
    solutionCode: "",
  },
  js: {
    mode: "js" as const,
    title: "JavaScript Sandbox Offline",
    instructions: "Uji logika JS, array methods, async/await, dan algoritma langsung di HP.",
    starterCode: `const tracks = [
  { name: "Frontend React 19", hours: 12 },
  { name: "Node & Express", hours: 10 },
  { name: "PostgreSQL & Redis", hours: 8 },
];

const totalHours = tracks.reduce((sum, t) => sum + t.hours, 0);
console.log("Total jam belajar:", totalHours, "jam");
console.log("Track >= 10 jam:", tracks.filter((t) => t.hours >= 10).map((t) => t.name));`,
    solutionCode: "",
  },
  sql: {
    mode: "sql" as const,
    title: "SQLite WebAssembly Sandbox (100% Offline)",
    instructions:
      "Ketik query SELECT, JOIN, GROUP BY, CTE, atau EXPLAIN QUERY PLAN pada tabel `students`, `courses`, `enrollments`, dan `orders`!",
    starterCode: `SELECT s.name, s.track_focus, COUNT(e.id) AS total_enrolled, SUM(e.completed) AS selesai
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
GROUP BY s.id
ORDER BY selesai DESC;`,
    solutionCode: "",
  },
};

export function MobileLabTab({
  state,
  onUpdateState,
}: {
  state: MobileUserState;
  onUpdateState: (updater: (prev: MobileUserState) => MobileUserState) => void;
}) {
  const [subTab, setSubTab] = useState<"playground" | "quizzes" | "projects" | "sources">("playground");
  const [pgMode, setPgMode] = useState<"web" | "js" | "sql">("sql");
  const [activeQuizSlug, setActiveQuizSlug] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [quizResult, setQuizResult] = useState<{ score: number; passed: boolean } | null>(null);

  const activeQuiz = activeQuizSlug
    ? MOBILE_QUIZZES.find((q) => q.slug === activeQuizSlug) ?? null
    : null;

  function gradeQuiz() {
    if (!activeQuiz) return;
    if (activeQuiz.questions.length === 0) {
      setQuizResult({ score: 100, passed: true });
      onUpdateState((prev) => ({
        ...prev,
        quizBestScores: { ...prev.quizBestScores, [activeQuiz.slug]: 100 },
      }));
      return;
    }
    let correct = 0;
    activeQuiz.questions.forEach((q, idx) => {
      const userAns = (answers[idx] ?? "").trim().toLowerCase();
      if (q.questionType === "mcq") {
        const right = q.answers.find((a) => a.isCorrect)?.answerText.trim().toLowerCase();
        if (userAns && userAns === right) correct++;
      } else {
        const accepted = q.answers.filter((a) => a.isCorrect).map((a) => a.answerText.trim().toLowerCase());
        if (accepted.some((a) => userAns.includes(a))) correct++;
      }
    });
    const score = Math.round((correct / activeQuiz.questions.length) * 100);
    const passed = score >= activeQuiz.passingScore;
    setQuizResult({ score, passed });
    onUpdateState((prev) => ({
      ...prev,
      quizBestScores: {
        ...prev.quizBestScores,
        [activeQuiz.slug]: Math.max(prev.quizBestScores[activeQuiz.slug] ?? 0, score),
      },
    }));
  }

  function toggleProjectMilestone(projSlug: string, milestoneId: string) {
    onUpdateState((prev) => {
      const current = new Set(prev.projectMilestones[projSlug] ?? []);
      if (current.has(milestoneId)) current.delete(milestoneId);
      else current.add(milestoneId);
      return {
        ...prev,
        projectMilestones: {
          ...prev.projectMilestones,
          [projSlug]: Array.from(current),
        },
      };
    });
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="font-mono text-[11px] font-bold uppercase" style={{ color: "var(--accent-primary)" }}>
          Praktik Offline di HP
        </div>
        <h1 className="text-xl font-extrabold" style={{ color: "var(--fg-primary)" }}>
          Lab, Kuis &amp; Proyek
        </h1>
      </div>

      {/* Sub-Tabs */}
      <div className="grid grid-cols-4 gap-1.5 rounded-2xl border p-1.5" style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}>
        {(
          [
            { id: "playground", label: "Code Lab", icon: Code2 },
            { id: "quizzes", label: "Kuis (14)", icon: Swords },
            { id: "projects", label: "Proyek (10)", icon: FolderKanban },
            { id: "sources", label: "Docs (33)", icon: BookOpen },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSubTab(t.id);
              setActiveQuizSlug(null);
            }}
            className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-2 text-[11px] font-bold cursor-pointer"
            style={
              subTab === t.id
                ? { backgroundColor: "var(--accent-primary)", color: "var(--accent-primary-fg)" }
                : { color: "var(--fg-secondary)" }
            }
          >
            <t.icon className="h-4 w-4" />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* 1. LIVE PLAYGROUND */}
      {subTab === "playground" && (
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "sql", label: "SQL Sandbox" },
                { id: "web", label: "HTML / CSS / JS" },
                { id: "js", label: "JS Console" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPgMode(m.id)}
                className="rounded-xl border py-2 text-xs font-bold cursor-pointer"
                style={
                  pgMode === m.id
                    ? {
                        backgroundColor: "var(--accent-primary-soft)",
                        borderColor: "var(--accent-primary)",
                        color: "var(--accent-primary)",
                      }
                    : {
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-subtle)",
                        color: "var(--fg-secondary)",
                      }
                }
              >
                {m.label}
              </button>
            ))}
          </div>
          <MobileCodeWorkbench config={PLAYGROUND_PRESETS[pgMode]} />
        </div>
      )}

      {/* 2. INTERACTIVE QUIZZES (14) */}
      {subTab === "quizzes" && !activeQuiz && (
        <div className="space-y-2.5">
          {MOBILE_QUIZZES.map((q) => {
            const best = state.quizBestScores[q.slug];
            return (
              <article key={q.slug} className="surface-card p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                    style={{ backgroundColor: "var(--bg-elevated)" }}
                  >
                    {q.quizType === "coding_exercise" ? "Code Review" : `${q.questions.length} Soal`}
                  </span>
                  {best !== undefined && (
                    <span
                      className="rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                      style={{
                        backgroundColor: best >= q.passingScore ? "var(--status-success-soft)" : "var(--status-warning-soft)",
                        color: best >= q.passingScore ? "var(--status-success)" : "var(--status-warning)",
                      }}
                    >
                      Skor Terbaik: {best}%
                    </span>
                  )}
                </div>
                <h2 className="text-sm font-extrabold">{q.title}</h2>
                <p className="text-xs" style={{ color: "var(--fg-secondary)" }}>
                  {q.description}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveQuizSlug(q.slug);
                    setAnswers({});
                    setQuizResult(null);
                  }}
                  className="btn-primary w-full h-9 text-xs"
                >
                  Kerjakan Evaluasi
                </button>
              </article>
            );
          })}
        </div>
      )}

      {subTab === "quizzes" && activeQuiz && (
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setActiveQuizSlug(null)}
            className="text-xs font-bold cursor-pointer"
            style={{ color: "var(--accent-primary)" }}
          >
            ← Kembali ke 14 Kuis
          </button>

          <div className="surface-card p-4 space-y-4">
            <div>
              <h2 className="text-base font-extrabold">{activeQuiz.title}</h2>
              <p className="text-xs mt-1" style={{ color: "var(--fg-secondary)" }}>
                {activeQuiz.description}
              </p>
            </div>

            {activeQuiz.quizType === "coding_exercise" ? (
              <div className="space-y-3">
                {activeQuiz.starterCode && (
                  <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-slate-100">
                    {activeQuiz.starterCode}
                  </pre>
                )}
                {activeQuiz.evaluationRubric && (
                  <div className="space-y-1 text-xs">
                    <div className="font-bold">Rubrik Evaluasi:</div>
                    {activeQuiz.evaluationRubric.map((r, i) => (
                      <div key={i}>
                        • <InlineRichText text={r} />
                      </div>
                    ))}
                  </div>
                )}
                {quizResult && activeQuiz.solutionCode && (
                  <div className="space-y-1">
                    <div className="text-xs font-bold" style={{ color: "var(--status-success)" }}>
                      Solusi Model:
                    </div>
                    <pre className="overflow-x-auto rounded-xl bg-slate-900 p-3 font-mono text-xs text-emerald-300">
                      {activeQuiz.solutionCode}
                    </pre>
                  </div>
                )}
                <button type="button" onClick={gradeQuiz} className="btn-primary w-full text-xs">
                  Buka Solusi &amp; Tandai Selesai
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeQuiz.questions.map((q, qIdx) => (
                  <div
                    key={qIdx}
                    className="rounded-xl border p-3.5 space-y-2.5"
                    style={{ backgroundColor: "var(--bg-canvas)", borderColor: "var(--border-subtle)" }}
                  >
                    <div className="text-xs font-bold leading-relaxed">
                      {qIdx + 1}. <InlineRichText text={q.prompt} />
                    </div>
                    {q.questionType === "mcq" ? (
                      <div className="space-y-1.5">
                        {q.answers.map((ans) => {
                          const picked = answers[qIdx] === ans.answerText;
                          return (
                            <button
                              key={ans.answerText}
                              type="button"
                              onClick={() => setAnswers((p) => ({ ...p, [qIdx]: ans.answerText }))}
                              className="flex w-full items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs cursor-pointer"
                              style={
                                picked
                                  ? {
                                      backgroundColor: "var(--accent-primary-soft)",
                                      borderColor: "var(--accent-primary)",
                                      fontWeight: 700,
                                    }
                                  : {
                                      backgroundColor: "var(--bg-surface)",
                                      borderColor: "var(--border-subtle)",
                                    }
                              }
                            >
                              <InlineRichText text={ans.answerText} />
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <input
                        value={answers[qIdx] ?? ""}
                        onChange={(e) => setAnswers((p) => ({ ...p, [qIdx]: e.target.value }))}
                        placeholder="Ketik jawaban singkat..."
                        className="input-field font-mono text-xs"
                      />
                    )}

                    {quizResult && (
                      <div
                        className="rounded-lg p-2.5 text-xs"
                        style={{ backgroundColor: "var(--bg-elevated)", color: "var(--fg-secondary)" }}
                      >
                        <strong>Pembahasan:</strong> <InlineRichText text={q.explanation} />
                      </div>
                    )}
                  </div>
                ))}

                {quizResult && (
                  <div
                    className="rounded-xl border p-3 text-center text-sm font-extrabold"
                    style={
                      quizResult.passed
                        ? {
                            backgroundColor: "var(--status-success-soft)",
                            borderColor: "var(--status-success)",
                            color: "var(--status-success)",
                          }
                        : {
                            backgroundColor: "var(--status-warning-soft)",
                            borderColor: "var(--status-warning)",
                            color: "var(--status-warning)",
                          }
                    }
                  >
                    Skor Kamu: {quizResult.score}% ({quizResult.passed ? "LULUS!" : "Coba Lagi"})
                  </div>
                )}

                <button type="button" onClick={gradeQuiz} className="btn-primary w-full text-xs">
                  Periksa Jawaban
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. PROJECT LAB (10) */}
      {subTab === "projects" && (
        <div className="space-y-3">
          {MOBILE_PROJECTS.map((proj) => {
            const doneSet = new Set(state.projectMilestones[proj.slug] ?? []);
            return (
              <article key={proj.slug} className="surface-card p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded px-2 py-0.5 font-mono text-[10px] font-bold capitalize"
                    style={{ backgroundColor: "var(--accent-primary-soft)", color: "var(--accent-primary)" }}
                  >
                    {proj.difficulty}
                  </span>
                  <span className="font-mono text-[11px]" style={{ color: "var(--fg-muted)" }}>
                    {doneSet.size}/{proj.milestones.length} Milestone
                  </span>
                </div>
                <h2 className="text-sm font-extrabold">{proj.title}</h2>
                <p className="text-xs leading-relaxed" style={{ color: "var(--fg-secondary)" }}>
                  <InlineRichText text={proj.problemStatement} />
                </p>

                <div className="space-y-1.5">
                  {proj.milestones.map((m) => {
                    const checked = doneSet.has(m.id);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => toggleProjectMilestone(proj.slug, m.id)}
                        className="flex w-full items-start gap-2 rounded-xl border p-2.5 text-left text-xs cursor-pointer"
                        style={{
                          backgroundColor: "var(--bg-canvas)",
                          borderColor: checked ? "var(--status-success)" : "var(--border-subtle)",
                        }}
                      >
                        {checked ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--status-success)" }} />
                        ) : (
                          <Circle className="mt-0.5 h-4 w-4 shrink-0 opacity-45" />
                        )}
                        <div>
                          <div className="font-bold">
                            <InlineRichText text={m.title} />
                          </div>
                          <div className="text-[11px]" style={{ color: "var(--fg-muted)" }}>
                            <InlineRichText text={m.tasks.join(" · ")} />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* 4. VERIFIED OFFICIAL SOURCES (33) */}
      {subTab === "sources" && (
        <div className="space-y-2">
          {MOBILE_SOURCES.map((s) => (
            <a
              key={s.key}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card flex items-center justify-between gap-3 p-3.5"
            >
              <div className="min-w-0">
                <div className="text-sm font-bold truncate">{s.title}</div>
                <div className="text-[11px] truncate" style={{ color: "var(--fg-muted)" }}>
                  {s.technology} · {s.license}
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0" style={{ color: "var(--accent-primary)" }} />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
