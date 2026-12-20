"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Code2, FileCheck2, HelpCircle, History, XCircle } from "lucide-react";
import type { QuizItem } from "@/types/lms";
import { DifficultyBadge } from "@/components/StatusBadge";
import { CodeBlock } from "@/components/CodeBlock";

interface AttemptRow {
  id: number;
  quizId: number;
  quizTitle: string;
  quizType: string;
  score: number;
  maxScore: number;
  passed: boolean;
  createdAt: string;
}

export function PracticeHub({
  isAuthenticated,
  quizzes,
  attempts,
}: {
  isAuthenticated: boolean;
  quizzes: QuizItem[];
  attempts: AttemptRow[];
}) {
  const router = useRouter();
  const [filterType, setFilterType] = useState<"all" | "quiz" | "coding_exercise">("all");
  const [selectedId, setSelectedId] = useState<number>(quizzes[0]?.id ?? 0);

  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [codeInput, setCodeInput] = useState<string>(quizzes[0]?.starterCode ?? "");
  const [checkedRubric, setCheckedRubric] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    quizType: "quiz" | "coding_exercise";
    score: number;
    passed: boolean;
    correctCount?: number;
    totalQuestions?: number;
    solutionCode?: string | null;
    feedback: Array<{
      questionId?: number;
      prompt?: string;
      isCorrect?: boolean;
      correctAnswer?: string;
      explanation?: string;
      criterion?: string;
      met?: boolean;
    }>;
  } | null>(null);

  const filteredQuizzes = quizzes.filter(
    (q) => filterType === "all" || q.quizType === filterType
  );
  const activeQuiz = quizzes.find((q) => q.id === selectedId) ?? filteredQuizzes[0] ?? null;

  function selectQuiz(q: QuizItem) {
    setSelectedId(q.id);
    setAnswers({});
    setCodeInput(q.starterCode ?? "");
    setCheckedRubric([]);
    setResult(null);
    setError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeQuiz) return;
    if (!isAuthenticated) {
      router.push("/login?next=/practice");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/practice/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          quizId: activeQuiz.id,
          answers,
          submittedCode: codeInput,
          checkedRubricIndices: checkedRubric,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Gagal menilai jawaban.");
      setResult(data);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { key: "all", label: `Semua (${quizzes.length})` },
            {
              key: "quiz",
              label: `Kuis & Evaluasi (${quizzes.filter((q) => q.quizType === "quiz").length})`,
            },
            {
              key: "coding_exercise",
              label: `Latihan Kode & Review (${
                quizzes.filter((q) => q.quizType === "coding_exercise").length
              })`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilterType(tab.key)}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold cursor-pointer transition-colors ${
              filterType === tab.key
                ? "bg-[var(--color-accent)] text-white"
                : "border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-foreground)] hover:bg-[var(--color-muted)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        {/* Quiz & Exercise List */}
        <aside className="space-y-3">
          {filteredQuizzes.map((q) => {
            const isSelected = activeQuiz?.id === q.id;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => selectQuiz(q)}
                className={`surface-card w-full p-4 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]/50"
                    : "hover:border-[var(--color-accent)]/40"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[var(--color-accent)]">
                    {q.quizType === "coding_exercise" ? (
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {q.quizType === "coding_exercise" ? "Code Challenge" : "Quiz"}
                  </span>
                  <DifficultyBadge level={q.difficulty} />
                </div>
                <h2 className="mt-2 text-sm font-semibold text-[var(--color-heading)]">
                  {q.title}
                </h2>
                <p className="mt-1 text-xs text-[var(--color-muted-foreground)] truncate">
                  {q.courseTitle}
                </p>
                {q.bestScore !== null && q.bestScore !== undefined && (
                  <p className="mt-2 font-mono text-[11px] text-[var(--color-success)]">
                    Skor Terbaik: {q.bestScore}% ({q.attemptCount}x percobaan)
                  </p>
                )}
              </button>
            );
          })}
        </aside>

        {/* Active Quiz / Coding Exercise Panel */}
        <section className="space-y-6 min-w-0">
          {activeQuiz ? (
            <div className="surface-card p-6 sm:p-8 space-y-6">
              <header className="border-b border-[var(--color-border)] pb-4 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/courses/${activeQuiz.courseSlug}`}
                    className="font-mono text-xs text-[var(--color-accent)] hover:underline"
                  >
                    {activeQuiz.courseTitle}
                  </Link>
                  <DifficultyBadge level={activeQuiz.difficulty} />
                  <span className="font-mono text-xs text-[var(--color-muted-foreground)]">
                    Passing Score: {activeQuiz.passingScore}%
                  </span>
                </div>
                <h2 className="text-xl font-bold text-[var(--color-heading)]">
                  {activeQuiz.title}
                </h2>
                <p className="text-sm text-[var(--color-muted-foreground)]">
                  {activeQuiz.description}
                </p>
              </header>

              {error && (
                <div role="alert" className="rounded-md bg-[var(--color-destructive-soft)] p-3 text-sm text-[var(--color-destructive)]">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {activeQuiz.quizType === "quiz" ? (
                  (activeQuiz.questions ?? []).map((q, idx) => (
                    <fieldset
                      key={q.id}
                      className="rounded-lg border border-[var(--color-border)] bg-[var(--color-background)] p-4 space-y-3"
                    >
                      <legend className="text-sm font-semibold text-[var(--color-heading)]">
                        {idx + 1}. {q.prompt}
                      </legend>
                      {q.codeSnippet && (
                        <CodeBlock code={q.codeSnippet} language="typescript" />
                      )}

                      {q.questionType === "mcq" ? (
                        <div className="space-y-2 pt-1">
                          {q.answers.map((ans) => (
                            <label
                              key={ans.id}
                              className="flex items-start gap-2.5 rounded-md border border-[var(--color-border)] bg-[var(--color-card)] p-3 text-sm cursor-pointer hover:border-[var(--color-accent)]/60"
                            >
                              <input
                                type="radio"
                                name={`q-${q.id}`}
                                value={ans.id}
                                checked={Number(answers[String(q.id)]) === ans.id}
                                onChange={() =>
                                  setAnswers((prev) => ({ ...prev, [String(q.id)]: ans.id }))
                                }
                                className="mt-1"
                              />
                              <span>{ans.answerText}</span>
                            </label>
                          ))}
                        </div>
                      ) : (
                        <div>
                          <label htmlFor={`short-${q.id}`} className="sr-only">
                            Jawaban singkat soal {idx + 1}
                          </label>
                          <input
                            id={`short-${q.id}`}
                            type="text"
                            value={String(answers[String(q.id)] ?? "")}
                            onChange={(e) =>
                              setAnswers((prev) => ({
                                ...prev,
                                [String(q.id)]: e.target.value,
                              }))
                            }
                            placeholder="Ketik jawaban singkatmu di sini..."
                            className="input-field font-mono text-sm"
                          />
                        </div>
                      )}
                    </fieldset>
                  ))
                ) : (
                  <div className="space-y-5">
                    <div className="rounded-lg border border-[var(--color-accent)]/25 bg-[var(--color-accent-soft)] p-3.5 text-xs text-[var(--color-heading)]">
                      <strong>Keamanan Sandbox:</strong> Latihan kode di StackCraft menggunakan
                      mode <em>Code Review & Self-Assessment</em> aman (kode pengguna tidak
                      dieksekusi secara arbitrer di server aplikasi).
                    </div>

                    <div>
                      <label
                        htmlFor="code-challenge-editor"
                        className="mb-1.5 block font-mono text-xs font-semibold uppercase text-[var(--color-heading)]"
                      >
                        Implementasi Kodemu
                      </label>
                      <textarea
                        id="code-challenge-editor"
                        rows={14}
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        className="input-field font-mono text-xs leading-relaxed bg-[var(--color-code-bg)] text-[var(--color-code-fg)]"
                      />
                    </div>

                    <fieldset className="space-y-2">
                      <legend className="font-mono text-xs font-semibold uppercase text-[var(--color-heading)]">
                        Rubrik Evaluasi Mandiri (Centang kriteria yang sudah kamu penuhi)
                      </legend>
                      {activeQuiz.evaluationRubric.map((item, idx) => (
                        <label
                          key={idx}
                          className="flex items-start gap-2.5 rounded-md border border-[var(--color-border)] p-3 text-sm cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={checkedRubric.includes(idx)}
                            onChange={(e) =>
                              setCheckedRubric((prev) =>
                                e.target.checked
                                  ? [...prev, idx]
                                  : prev.filter((x) => x !== idx)
                              )
                            }
                            className="mt-1"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </fieldset>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  {!isAuthenticated && (
                    <p className="text-xs text-[var(--color-muted-foreground)]">
                      Masuk untuk menyimpan skor dan riwayat percobaan ke database.
                    </p>
                  )}
                  <button type="submit" disabled={submitting} className="btn-primary ml-auto">
                    <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                    {submitting
                      ? "Menilai..."
                      : activeQuiz.quizType === "coding_exercise"
                      ? "Submit & Bandingkan Solusi Model"
                      : "Kirim Jawaban & Cek Skor"}
                  </button>
                </div>
              </form>

              {/* Grading Result & Explanations */}
              {result && (
                <div className="border-t border-[var(--color-border)] pt-6 space-y-4">
                  <div
                    className={`rounded-lg p-4 flex items-center justify-between ${
                      result.passed
                        ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                        : "bg-[var(--color-warning-soft)] text-[var(--color-warning)]"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-semibold">
                      {result.passed ? (
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-5 w-5" aria-hidden="true" />
                      )}
                      <span>
                        {result.passed
                          ? "Lulus Evaluasi!"
                          : "Belum mencapai passing score — tinjau pembahasan dan coba lagi."}
                      </span>
                    </div>
                    <span className="font-mono text-lg font-bold tabular-nums">
                      {result.score}%
                    </span>
                  </div>

                  {result.quizType === "quiz" ? (
                    <ul className="space-y-3">
                      {result.feedback.map((fb, idx) => (
                        <li
                          key={idx}
                          className="rounded-lg border border-[var(--color-border)] p-4 text-sm space-y-1"
                        >
                          <div className="flex items-center gap-2 font-semibold">
                            {fb.isCorrect ? (
                              <CheckCircle2 className="h-4 w-4 text-[var(--color-success)]" aria-hidden="true" />
                            ) : (
                              <XCircle className="h-4 w-4 text-[var(--color-destructive)]" aria-hidden="true" />
                            )}
                            <span>Soal {idx + 1}</span>
                          </div>
                          <p className="text-xs text-[var(--color-muted-foreground)]">
                            Jawaban tepat: <strong className="text-[var(--color-heading)]">{fb.correctAnswer}</strong>
                          </p>
                          <p className="text-xs text-[var(--color-foreground)]">{fb.explanation}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    result.solutionCode && (
                      <div>
                        <h3 className="text-sm font-semibold text-[var(--color-heading)]">
                          Referensi Solusi Model (Bandingkan dengan Kodemu)
                        </h3>
                        <CodeBlock
                          code={result.solutionCode}
                          language="typescript"
                          filename="model-solution"
                        />
                      </div>
                    )
                  )}
                </div>
              )}
            </div>
          ) : null}

          {/* Submission History */}
          {isAuthenticated && attempts.length > 0 && (
            <div className="surface-card p-6">
              <h3 className="flex items-center gap-2 text-base font-semibold text-[var(--color-heading)]">
                <History className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                Riwayat Percobaan Terakhir
              </h3>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] font-mono uppercase text-[var(--color-muted-foreground)]">
                      <th className="py-2 pr-4">Evaluasi</th>
                      <th className="py-2 pr-4">Tipe</th>
                      <th className="py-2 pr-4">Skor</th>
                      <th className="py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--color-border)]">
                    {attempts.map((att) => (
                      <tr key={att.id}>
                        <td className="py-2.5 pr-4 font-medium text-[var(--color-heading)]">
                          {att.quizTitle}
                        </td>
                        <td className="py-2.5 pr-4 font-mono text-[var(--color-muted-foreground)]">
                          {att.quizType}
                        </td>
                        <td className="py-2.5 pr-4 font-mono font-semibold tabular-nums">
                          {att.score}%
                        </td>
                        <td className="py-2.5">
                          <span
                            className={`rounded px-2 py-0.5 font-mono text-[10px] ${
                              att.passed
                                ? "bg-[var(--color-success-soft)] text-[var(--color-success)]"
                                : "bg-[var(--color-warning-soft)] text-[var(--color-warning)]"
                            }`}
                          >
                            {att.passed ? "Lulus" : "Ulangi"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
