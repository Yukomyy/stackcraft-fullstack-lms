import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SCHEMA_SQL } from "@/db/schema";

declare global {
  var __stackcraftDb: DatabaseSync | undefined;
  var __stackcraftDbPath: string | undefined;
  var __stackcraftSeeded: boolean | undefined;
}

export function resolveDbPath(): string {
  const configured = process.env.DATABASE_PATH;
  if (configured) {
    return path.isAbsolute(configured)
      ? configured
      : path.join(process.cwd(), configured);
  }
  return path.join(process.cwd(), "data", "stackcraft.db");
}

export function getDb(): DatabaseSync {
  const dbPath = resolveDbPath();

  if (globalThis.__stackcraftDb && globalThis.__stackcraftDbPath === dbPath) {
    return globalThis.__stackcraftDb;
  }

  if (globalThis.__stackcraftDb) {
    try {
      globalThis.__stackcraftDb.close();
    } catch {
      // ignore
    }
  }

  if (dbPath !== ":memory:") {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }

  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA foreign_keys = ON;");
  db.exec("PRAGMA journal_mode = WAL;");
  db.exec("PRAGMA busy_timeout = 5000;");
  db.exec(SCHEMA_SQL);
  ensureYouTubeColumns(db);

  globalThis.__stackcraftDb = db;
  globalThis.__stackcraftDbPath = dbPath;
  globalThis.__stackcraftSeeded = false;

  return db;
}

function ensureYouTubeColumns(db: DatabaseSync): void {
  const courseCols = new Set(
    (db.prepare("PRAGMA table_info(courses)").all() as Array<{ name: string }>).map((c) => c.name)
  );
  if (!courseCols.has("youtube_playlist_url")) {
    db.exec("ALTER TABLE courses ADD COLUMN youtube_playlist_url TEXT NOT NULL DEFAULT '';");
  }
  if (!courseCols.has("youtube_playlist_title")) {
    db.exec("ALTER TABLE courses ADD COLUMN youtube_playlist_title TEXT NOT NULL DEFAULT '';");
  }
  if (!courseCols.has("youtube_channel")) {
    db.exec("ALTER TABLE courses ADD COLUMN youtube_channel TEXT NOT NULL DEFAULT '';");
  }

  const lessonCols = new Set(
    (db.prepare("PRAGMA table_info(lessons)").all() as Array<{ name: string }>).map((c) => c.name)
  );
  if (!lessonCols.has("youtube_url")) {
    db.exec("ALTER TABLE lessons ADD COLUMN youtube_url TEXT NOT NULL DEFAULT '';");
  }
  if (!lessonCols.has("youtube_title")) {
    db.exec("ALTER TABLE lessons ADD COLUMN youtube_title TEXT NOT NULL DEFAULT '';");
  }
  if (!lessonCols.has("youtube_channel")) {
    db.exec("ALTER TABLE lessons ADD COLUMN youtube_channel TEXT NOT NULL DEFAULT '';");
  }
  if (!lessonCols.has("youtube_duration")) {
    db.exec("ALTER TABLE lessons ADD COLUMN youtube_duration TEXT NOT NULL DEFAULT '';");
  }
}

export function closeDb(): void {
  if (globalThis.__stackcraftDb) {
    try {
      globalThis.__stackcraftDb.close();
    } catch {
      // ignore
    }
    globalThis.__stackcraftDb = undefined;
    globalThis.__stackcraftDbPath = undefined;
    globalThis.__stackcraftSeeded = false;
  }
}

export function ensureSeeded(): void {
  const db = getDb();
  if (globalThis.__stackcraftSeeded) return;
  const row = db.prepare("SELECT COUNT(*) as count FROM roles").get() as { count: number };
  if (row.count === 0) {
    // Lazy-import seed to avoid circular initialization during build
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { seedDatabase } = require("@/db/seed-runner") as {
      seedDatabase: (database: DatabaseSync) => void;
    };
    seedDatabase(db);
  }
  globalThis.__stackcraftSeeded = true;
}
