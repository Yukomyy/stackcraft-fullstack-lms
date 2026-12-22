import initSqlJs, { type SqlJsStatic } from "sql.js";

const SANDBOX_SCHEMA_AND_SEED = `
CREATE TABLE students (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  track_focus TEXT NOT NULL
);

CREATE TABLE courses (
  id INTEGER PRIMARY KEY,
  track TEXT NOT NULL,
  title TEXT NOT NULL,
  level TEXT NOT NULL,
  hours INTEGER NOT NULL
);

CREATE TABLE enrollments (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_id INTEGER NOT NULL REFERENCES courses(id),
  completed INTEGER NOT NULL DEFAULT 0,
  enrolled_at TEXT NOT NULL
);

CREATE TABLE orders (
  id INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id),
  course_title TEXT NOT NULL,
  amount_idr INTEGER NOT NULL,
  status TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX idx_orders_student ON orders(student_id, status);
CREATE INDEX idx_enrollments_student ON enrollments(student_id, course_id);

INSERT INTO students VALUES
  (1, 'Fahmi', 'fahmi@local.dev', 'Fullstack TypeScript'),
  (2, 'Nadia', 'nadia@local.dev', 'Laravel Backend'),
  (3, 'Bima', 'bima@local.dev', 'Frontend UI/UX'),
  (4, 'Rina', 'rina@local.dev', 'Data & AI');

INSERT INTO courses VALUES
  (1, 'Track 01 CS', 'Fundamental HTTP & Web', 'beginner', 4),
  (2, 'Track 02 HTML/CSS', 'HTML Semantik & Tailwind v4', 'beginner', 6),
  (3, 'Track 03 JS', 'JavaScript Modern & Async', 'beginner', 10),
  (4, 'Track 05 Frontend', 'React 19 & Next.js App Router', 'intermediate', 12),
  (5, 'Track 06 Backend', 'Laravel 11 Fullstack & API', 'intermediate', 14),
  (6, 'Track 07 Database', 'PostgreSQL, Joins & Indexing', 'intermediate', 8);

INSERT INTO enrollments VALUES
  (1, 1, 1, 1, '2026-11-01'),
  (2, 1, 2, 1, '2026-11-05'),
  (3, 1, 3, 1, '2026-11-12'),
  (4, 1, 4, 0, '2026-11-25'),
  (5, 2, 1, 1, '2026-11-02'),
  (6, 2, 5, 1, '2026-11-14'),
  (7, 2, 6, 0, '2026-11-28'),
  (8, 3, 2, 1, '2026-11-10'),
  (9, 3, 4, 0, '2026-12-01'),
  (10, 4, 6, 1, '2026-12-03');

INSERT INTO orders VALUES
  (101, 1, 'React 19 & Next.js', 195000, 'paid', '2026-11-10'),
  (102, 1, 'PostgreSQL Mastery', 150000, 'paid', '2026-11-20'),
  (103, 2, 'Laravel 11 Fullstack', 245000, 'paid', '2026-11-15'),
  (104, 2, 'Docker & VPS', 175000, 'pending', '2026-12-01'),
  (105, 3, 'Tailwind Design System', 120000, 'paid', '2026-11-22'),
  (106, 4, 'SQL Analytics Bootcamp', 210000, 'paid', '2026-12-05');
`;

export const SANDBOX_SCHEMA_TABLES = [
  { name: "students", columns: ["id", "name", "email", "track_focus"] },
  { name: "courses", columns: ["id", "track", "title", "level", "hours"] },
  { name: "enrollments", columns: ["id", "student_id", "course_id", "completed", "enrolled_at"] },
  { name: "orders", columns: ["id", "student_id", "course_title", "amount_idr", "status", "created_at"] },
];

export interface SqlExecutionResult {
  ok: boolean;
  columns: string[];
  rows: Array<Array<string | number | null>>;
  rowCount: number;
  elapsedMs: number;
  message?: string;
  error?: string;
}

let sqlJsPromise: Promise<SqlJsStatic> | null = null;

function getSqlJs(): Promise<SqlJsStatic> {
  if (!sqlJsPromise) {
    sqlJsPromise = initSqlJs({
      locateFile: () => "./sql-wasm.wasm",
    });
  }
  return sqlJsPromise!;
}

export async function runOfflineSql(rawSql: string): Promise<SqlExecutionResult> {
  const sql = rawSql.trim();
  if (!sql) {
    return { ok: false, columns: [], rows: [], rowCount: 0, elapsedMs: 0, error: "Tulis query SQL terlebih dahulu." };
  }

  const start = performance.now();
  try {
    const SQL = await getSqlJs();
    const db = new SQL.Database();
    try {
      db.run(SANDBOX_SCHEMA_AND_SEED);
      const results = db.exec(sql);
      const elapsedMs = Math.max(1, Math.round(performance.now() - start));

      if (!results || results.length === 0) {
        return {
          ok: true,
          columns: [],
          rows: [],
          rowCount: 0,
          elapsedMs,
          message: "Perintah SQL berhasil dieksekusi di sandbox offline (0 baris dikembalikan).",
        };
      }

      const last = results[results.length - 1];
      const limitedRows = last.values.slice(0, 120).map((row) =>
        row.map((cell) => {
          if (cell === null || cell === undefined) return null;
          if (typeof cell === "number" || typeof cell === "string") return cell;
          return String(cell);
        })
      );

      return {
        ok: true,
        columns: last.columns,
        rows: limitedRows,
        rowCount: last.values.length,
        elapsedMs,
      };
    } finally {
      db.close();
    }
  } catch (err) {
    return {
      ok: false,
      columns: [],
      rows: [],
      rowCount: 0,
      elapsedMs: Math.round(performance.now() - start),
      error: err instanceof Error ? err.message : "Query SQL gagal dijalankan.",
    };
  }
}
