"use client";

import { useState } from "react";
import { Code2, Database, Globe } from "lucide-react";
import {
  FullstackCodeWorkbench,
  type WorkbenchConfig,
} from "@/components/FullstackCodeWorkbench";

const PRESETS: Record<string, WorkbenchConfig> = {
  web: {
    mode: "web",
    title: "HTML + CSS + JS Live Sandbox",
    instructions:
      "Tulis HTML, CSS, dan JavaScript di sebelah kiri lalu tekan `Ctrl+Enter` atau tombol **Jalankan** untuk melihat preview browser secara real-time.",
    starterCode: `<main class="card">
  <span class="pill">Live Playground</span>
  <h1>Halo, Fullstack Developer!</h1>
  <p>Edit HTML/CSS/JS di kiri dan lihat perubahan langsung di sini.</p>
  <button id="btn">Klik Counter: 0</button>
</main>`,
    starterCss: `body { font-family: system-ui, sans-serif; padding: 24px; background: #f5f7f9; color: #0f172a; }
.card { background: #fff; border: 1px solid #d8e0e8; border-radius: 16px; padding: 22px; max-width: 380px; }
.pill { display: inline-block; font-size: 11px; font-weight: 700; color: #0f766e; background: #e6f4f1; padding: 4px 10px; border-radius: 99px; }
h1 { margin: 10px 0 8px; font-size: 21px; }
p { font-size: 14px; color: #475569; margin-bottom: 16px; }
button { background: #0f766e; color: #fff; border: 0; padding: 10px 16px; border-radius: 10px; font-weight: 700; cursor: pointer; }`,
    starterJs: `let count = 0;
const btn = document.getElementById("btn");
btn.addEventListener("click", () => {
  count++;
  btn.textContent = "Klik Counter: " + count;
  console.log("Tombol diklik:", count);
});`,
    solutionCode: `// Bebas bereksperimen membangun komponen UI & interaksi DOM!`,
  },
  js: {
    mode: "js",
    title: "JavaScript / Algorithm & Async Sandbox",
    instructions:
      "Eksperimen bebas dengan array methods, async/await, Fetch wrapper, atau algoritma — output `console.log` tampil instan di kanan.",
    starterCode: `const roadmap = [
  { track: "HTML/CSS", hours: 8, done: true },
  { track: "JavaScript", hours: 14, done: true },
  { track: "React & Next.js", hours: 18, done: false },
  { track: "Backend & SQL", hours: 20, done: false },
];

const totalHours = roadmap.reduce((s, t) => s + t.hours, 0);
const doneHours = roadmap.filter((t) => t.done).reduce((s, t) => s + t.hours, 0);

console.log(\`Progress Belajar: \${doneHours}/\${totalHours} jam (\${Math.round((doneHours / totalHours) * 100)}%)\`);`,
    solutionCode: `// Coba tulis fungsi filter/reduce atau async Promise.all versimu sendiri.`,
  },
  sql: {
    mode: "sql",
    title: "SQL Relational Sandbox (DataCraft Mode)",
    instructions:
      "Jalankan query `SELECT`, `JOIN`, `GROUP BY`, `CTE`, `Window Functions`, hingga `EXPLAIN QUERY PLAN` pada database sandbox in-memory.",
    starterCode: `SELECT
  s.name AS student_name,
  s.track_focus,
  COUNT(e.id) AS total_courses,
  SUM(CASE WHEN e.completed = 1 THEN 1 ELSE 0 END) AS completed_courses,
  COALESCE(SUM(o.amount_idr), 0) AS total_paid_idr
FROM students s
LEFT JOIN enrollments e ON e.student_id = s.id
LEFT JOIN orders o ON o.student_id = s.id AND o.status = 'paid'
GROUP BY s.id
ORDER BY completed_courses DESC;`,
    solutionCode: `SELECT * FROM students;`,
  },
};

export function StandalonePlayground() {
  const [presetKey, setPresetKey] = useState<"web" | "js" | "sql">("web");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setPresetKey("web")}
          className={presetKey === "web" ? "btn-primary" : "btn-secondary"}
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          HTML + CSS + JS Preview
        </button>
        <button
          type="button"
          onClick={() => setPresetKey("js")}
          className={presetKey === "js" ? "btn-primary" : "btn-secondary"}
        >
          <Code2 className="h-4 w-4" aria-hidden="true" />
          JavaScript Sandbox
        </button>
        <button
          type="button"
          onClick={() => setPresetKey("sql")}
          className={presetKey === "sql" ? "btn-primary" : "btn-secondary"}
        >
          <Database className="h-4 w-4" aria-hidden="true" />
          SQL Sandbox (DataCraft)
        </button>
      </div>

      <FullstackCodeWorkbench key={presetKey} config={PRESETS[presetKey]} />
    </div>
  );
}
