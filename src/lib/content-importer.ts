import { ensureSeeded, getDb } from "@/db/client";
import { sanitizeUrl, slugify } from "@/lib/security";
import type { ContentStatus, DifficultyLevel } from "@/types/lms";

export interface ImportReport {
  format: "json" | "csv";
  coursesInserted: number;
  modulesInserted: number;
  lessonsInserted: number;
  sourcesInserted: number;
  skipped: number;
  errors: string[];
}

const VALID_DIFFICULTIES = new Set<DifficultyLevel>(["beginner", "intermediate", "advanced"]);
const VALID_STATUSES = new Set<ContentStatus>(["draft", "review", "published", "archived"]);

/**
 * RFC-4180 minimal CSV parser supporting quoted fields and escaped quotes ("").
 */
export function parseCsv(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && next === "\n") i++;
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  return rows;
}

export function importStructuredJson(actorId: number, rawJson: string): ImportReport {
  ensureSeeded();
  const db = getDb();
  const report: ImportReport = {
    format: "json",
    coursesInserted: 0,
    modulesInserted: 0,
    lessonsInserted: 0,
    sourcesInserted: 0,
    skipped: 0,
    errors: [],
  };

  let parsed: {
    sources?: Array<Record<string, unknown>>;
    courses?: Array<Record<string, unknown>>;
  };
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    report.errors.push("JSON tidak valid. Periksa sintaks koma/tanda kutip.");
    return report;
  }

  db.exec("BEGIN");
  try {
    // 1. Optional source references
    if (Array.isArray(parsed.sources)) {
      for (const [idx, s] of parsed.sources.entries()) {
        const title = String(s.title ?? "").trim();
        const publisher = String(s.publisher ?? "").trim();
        const url = sanitizeUrl(String(s.url ?? ""));
        const license = String(s.license ?? "").trim();
        if (!title || !publisher || !url || !license) {
          report.errors.push(`Source #${idx + 1}: title, publisher, url (https), dan license wajib diisi.`);
          continue;
        }
        const exists = db.prepare("SELECT id FROM source_references WHERE url = ?").get(url);
        if (exists) {
          report.skipped += 1;
          continue;
        }
        db.prepare(
          `INSERT INTO source_references
           (title, publisher, url, technology, content_category, license, allowed_usage, attribution, verification_status, date_accessed)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, date('now'))`
        ).run(
          title,
          publisher,
          url,
          String(s.technology ?? "Web").trim(),
          String(s.contentCategory ?? "Official Documentation").trim(),
          license,
          String(s.allowedUsage ?? "External reference link with attribution").trim(),
          String(s.attribution ?? `${title} — ${publisher}`).trim(),
          "unverified" // Requires admin review before verification
        );
        report.sourcesInserted += 1;
      }
    }

    // 2. Courses + nested modules & lessons (default status = draft for editorial safety)
    if (Array.isArray(parsed.courses)) {
      for (const [idx, c] of parsed.courses.entries()) {
        const title = String(c.title ?? "").trim();
        const categorySlug = String(c.categorySlug ?? "").trim();
        const difficulty = String(c.difficulty ?? "beginner").toLowerCase() as DifficultyLevel;
        const requestedStatus = String(c.status ?? "draft").toLowerCase() as ContentStatus;

        if (title.length < 3) {
          report.errors.push(`Course #${idx + 1}: judul minimal 3 karakter.`);
          continue;
        }
        if (!VALID_DIFFICULTIES.has(difficulty)) {
          report.errors.push(`Course #${idx + 1}: difficulty '${difficulty}' tidak valid.`);
          continue;
        }
        const status: ContentStatus = VALID_STATUSES.has(requestedStatus)
          ? requestedStatus
          : "draft";

        const cat = db
          .prepare("SELECT id FROM categories WHERE slug = ?")
          .get(categorySlug) as { id: number } | undefined;
        if (!cat) {
          report.errors.push(`Course #${idx + 1}: categorySlug '${categorySlug}' tidak ditemukan.`);
          continue;
        }

        const slug = slugify(String(c.slug ?? title));
        if (db.prepare("SELECT id FROM courses WHERE slug = ?").get(slug)) {
          report.skipped += 1;
          continue;
        }

        const stack = Array.isArray(c.stack) ? c.stack.map(String) : [];
        const cRes = db
          .prepare(
            `INSERT INTO courses
             (category_id, title, slug, summary, description, difficulty, estimated_minutes,
              prerequisites_json, outcomes_json, stack_json, final_project_summary, content_origin, status, created_by)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ai_original_needs_review', ?, ?)`
          )
          .run(
            cat.id,
            title,
            slug,
            String(c.summary ?? "").trim(),
            String(c.description ?? c.summary ?? "").trim(),
            difficulty,
            Math.max(10, Number(c.estimatedMinutes ?? 45)),
            JSON.stringify(Array.isArray(c.prerequisites) ? c.prerequisites.map(String) : []),
            JSON.stringify(Array.isArray(c.outcomes) ? c.outcomes.map(String) : []),
            JSON.stringify(stack),
            String(c.finalProjectSummary ?? "").trim(),
            status,
            actorId
          );
        const courseId = Number(cRes.lastInsertRowid);
        report.coursesInserted += 1;

        if (Array.isArray(c.modules)) {
          c.modules.forEach((mRaw: Record<string, unknown>, mIdx: number) => {
            const modTitle = String(mRaw.title ?? "").trim();
            if (!modTitle) return;
            const mRes = db
              .prepare(
                "INSERT INTO modules (course_id, title, description, sort_order) VALUES (?, ?, ?, ?)"
              )
              .run(courseId, modTitle, String(mRaw.description ?? "").trim(), mIdx + 1);
            const moduleId = Number(mRes.lastInsertRowid);
            report.modulesInserted += 1;

            if (Array.isArray(mRaw.lessons)) {
              mRaw.lessons.forEach((lRaw: Record<string, unknown>, lIdx: number) => {
                const lTitle = String(lRaw.title ?? "").trim();
                if (!lTitle) return;
                const lSlug = slugify(String(lRaw.slug ?? lTitle));
                const contentObj = {
                  learningObjective: String(lRaw.learningObjective ?? `Memahami ${lTitle}`),
                  introduction: String(lRaw.summary ?? ""),
                  mainExplanation: String(lRaw.mainExplanation ?? lRaw.summary ?? ""),
                  conceptBreakdown: [],
                  practicalExample: String(lRaw.practicalExample ?? ""),
                  codeExample: {
                    language: "typescript",
                    filename: "snippet.ts",
                    code: String(lRaw.codeExample ?? ""),
                    explanation: "",
                  },
                  stepByStep: [],
                  commonMistakes: [],
                  bestPractices: [],
                  exercise: { prompt: String(lRaw.exercise ?? ""), hint: "", expectedOutcome: "" },
                  summary: String(lRaw.summary ?? ""),
                  furtherReading: [],
                };

                db.prepare(
                  `INSERT OR IGNORE INTO lessons
                   (module_id, title, slug, summary, content_json, estimated_minutes, is_preview, content_origin, sort_order, status)
                   VALUES (?, ?, ?, ?, ?, ?, ?, 'ai_original_needs_review', ?, ?)`
                ).run(
                  moduleId,
                  lTitle,
                  lSlug,
                  String(lRaw.summary ?? "").trim(),
                  JSON.stringify(contentObj),
                  Math.max(5, Number(lRaw.estimatedMinutes ?? 20)),
                  lRaw.isPreview ? 1 : 0,
                  lIdx + 1,
                  status
                );
                report.lessonsInserted += 1;
              });
            }
          });
        }
      }
    }

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    report.errors.push(err instanceof Error ? err.message : "Gagal melakukan impor JSON.");
  }

  return report;
}

/**
 * CSV columns expected:
 * title,category_slug,difficulty,estimated_minutes,summary,stack_pipe_separated,status
 */
export function importCoursesCsv(actorId: number, rawCsv: string): ImportReport {
  ensureSeeded();
  const db = getDb();
  const report: ImportReport = {
    format: "csv",
    coursesInserted: 0,
    modulesInserted: 0,
    lessonsInserted: 0,
    sourcesInserted: 0,
    skipped: 0,
    errors: [],
  };

  const rows = parseCsv(rawCsv);
  if (rows.length < 2) {
    report.errors.push("CSV harus memiliki header dan minimal 1 baris data.");
    return report;
  }

  const headers = rows[0].map((h) => h.toLowerCase());
  const col = (r: string[], name: string) => {
    const idx = headers.indexOf(name);
    return idx >= 0 ? (r[idx] ?? "").trim() : "";
  };

  db.exec("BEGIN");
  try {
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const title = col(r, "title");
      const categorySlug = col(r, "category_slug");
      const difficulty = (col(r, "difficulty") || "beginner").toLowerCase() as DifficultyLevel;
      const estimatedMinutes = Math.max(10, Number(col(r, "estimated_minutes") || 45));
      const summary = col(r, "summary");
      const stack = col(r, "stack")
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      const reqStatus = (col(r, "status") || "draft").toLowerCase() as ContentStatus;
      const status: ContentStatus = VALID_STATUSES.has(reqStatus) ? reqStatus : "draft";

      if (title.length < 3 || !categorySlug) {
        report.errors.push(`Baris ${i + 1}: kolom 'title' dan 'category_slug' wajib valid.`);
        continue;
      }
      if (!VALID_DIFFICULTIES.has(difficulty)) {
        report.errors.push(`Baris ${i + 1}: difficulty '${difficulty}' tidak valid.`);
        continue;
      }
      const cat = db
        .prepare("SELECT id FROM categories WHERE slug = ?")
        .get(categorySlug) as { id: number } | undefined;
      if (!cat) {
        report.errors.push(`Baris ${i + 1}: category_slug '${categorySlug}' tidak ditemukan.`);
        continue;
      }

      const slug = slugify(title);
      if (db.prepare("SELECT id FROM courses WHERE slug = ?").get(slug)) {
        report.skipped += 1;
        continue;
      }

      db.prepare(
        `INSERT INTO courses
         (category_id, title, slug, summary, description, difficulty, estimated_minutes,
          prerequisites_json, outcomes_json, stack_json, content_origin, status, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, '[]', '[]', ?, 'ai_original_needs_review', ?, ?)`
      ).run(
        cat.id,
        title,
        slug,
        summary,
        summary,
        difficulty,
        estimatedMinutes,
        JSON.stringify(stack),
        status,
        actorId
      );
      report.coursesInserted += 1;
    }

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    report.errors.push(err instanceof Error ? err.message : "Gagal memproses CSV.");
  }

  return report;
}
