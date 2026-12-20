import { NextResponse } from "next/server";
import { DatabaseSync } from "node:sqlite";

export const runtime = "nodejs";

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

const SANDBOX_TABLES = [
  {
    name: "students",
    columns: ["id", "name", "email", "track_focus"],
  },
  {
    name: "courses",
    columns: ["id", "track", "title", "level", "hours"],
  },
  {
    name: "enrollments",
    columns: ["id", "student_id", "course_id", "completed", "enrolled_at"],
  },
  {
    name: "orders",
    columns: ["id", "student_id", "course_title", "amount_idr", "status", "created_at"],
  },
];

export async function GET() {
  return NextResponse.json({ tables: SANDBOX_TABLES });
}

/**
 * Isolated ephemeral in-memory SQLite sandbox (never touches data/stackcraft.db).
 * Allows learners to run live SELECT, JOIN, CTE, Window Functions, EXPLAIN, or practice DML safely.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Format JSON tidak valid." }, { status: 400 });
  }

  const sql = String(body.sql ?? "").trim();
  if (!sql) {
    return NextResponse.json({ error: "Tulis query SQL terlebih dahulu." }, { status: 400 });
  }
  if (sql.length > 8000) {
    return NextResponse.json({ error: "Query SQL melebihi batas 8000 karakter." }, { status: 400 });
  }

  // Block ATTACH / PRAGMA file operations inside sandbox
  if (/\b(attach|detach|load_extension)\b/i.test(sql)) {
    return NextResponse.json(
      { error: "Perintah ATTACH/extension tidak diizinkan di SQL Sandbox." },
      { status: 400 }
    );
  }

  const started = performance.now();
  const memDb = new DatabaseSync(":memory:");
  try {
    memDb.exec("PRAGMA foreign_keys = ON;");
    memDb.exec(SANDBOX_SCHEMA_AND_SEED);

    const isReadQuery = /^(select|with|explain|pragma)\b/i.test(sql);
    if (isReadQuery) {
      const stmt = memDb.prepare(sql);
      const rawRows = stmt.all().slice(0, 200) as Array<Record<string, unknown>>;
      const rows = rawRows.map((r) => ({ ...r }));
      const columns = rows.length > 0 ? Object.keys(rows[0]) : [];
      const durationMs = Math.round((performance.now() - started) * 100) / 100;
      return NextResponse.json({
        ok: true,
        columns,
        rows,
        rowCount: rows.length,
        durationMs,
      });
    } else {
      memDb.exec(sql);
      const durationMs = Math.round((performance.now() - started) * 100) / 100;
      return NextResponse.json({
        ok: true,
        columns: ["status"],
        rows: [{ status: "Perintah SQL berhasil dieksekusi di sandbox sementara." }],
        rowCount: 1,
        durationMs,
      });
    }
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : "Query SQL gagal dijalankan.";
    let friendlyHint = "Periksa sintaks SQL, nama tabel, atau tanda koma di query-mu.";
    if (/no such table/i.test(rawMsg)) {
      friendlyHint = "Tabel tidak ditemukan. Tabel tersedia di sandbox: students, courses, enrollments, orders.";
    } else if (/no such column/i.test(rawMsg)) {
      friendlyHint = "Nama kolom tidak cocok — cek daftar kolom pada panel Skema Tabel.";
    } else if (/syntax error/i.test(rawMsg)) {
      friendlyHint = "Ada kesalahan penulisan sintaks (cek tanda koma, kurung, atau keyword SELECT/FROM/WHERE).";
    }
    return NextResponse.json(
      { ok: false, error: rawMsg, hint: friendlyHint },
      { status: 400 }
    );
  } finally {
    memDb.close();
  }
}
