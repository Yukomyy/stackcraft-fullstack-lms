import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "stackcraft-test-"));
const tempDbPath = path.join(tempDir, "test.db");
process.env.DATABASE_PATH = tempDbPath;

import { closeDb, ensureSeeded, getDb } from "../db/client";
import {
  authenticateUser,
  canManageContent,
  completePasswordReset,
  createSessionForUser,
  getUserBySessionToken,
  registerStudent,
  requestPasswordReset,
} from "../lib/auth";
import {
  createCourseAdmin,
  createLessonAdmin,
  createModuleAdmin,
  deleteCourseAdmin,
  deleteLessonNote,
  enrollUserInCourse,
  getAdminOverview,
  getCourseBySlug,
  getLessonWorkspaceData,
  getPlatformStats,
  getStudentDashboard,
  listCourses,
  listProjects,
  listQuizzes,
  setLessonCompleted,
  submitQuizAttempt,
  toggleBookmark,
  updateCourseAdmin,
  upsertLessonNote,
  upsertProjectSubmission,
} from "../lib/lms-service";
import { importCoursesCsv, importStructuredJson } from "../lib/content-importer";
import { parseYouTubeUrl } from "../lib/youtube";
import { ULTIMATE_SEGMENTS } from "../db/ultimate-courses";
import { TIPS_VAULT_ITEMS } from "../db/tips-vault";
import {
  BEDAH_REACT19_CHAPTERS,
  BEDAH_REACT19_META,
  BEDAH_REACT19_MODULES,
  formatSecondsToTimestamp,
  parseTimestampToSeconds,
} from "../db/bedah-full-course";
import {
  checkRateLimit,
  hashPassword,
  sanitizeUrl,
  verifyPassword,
} from "../lib/security";

test.after(() => {
  closeDb();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test("1. Database bootstraps and seeds verified complete fullstack curriculum (17 courses, 70 lessons)", () => {
  ensureSeeded();
  const stats = getPlatformStats();
  assert.equal(stats.categories, 13);
  assert.equal(stats.paths, 4);
  assert.ok(stats.courses >= 17, `Expected >= 17 courses, got ${stats.courses}`);
  assert.ok(stats.lessons >= 70, `Expected >= 70 lessons, got ${stats.lessons}`);
  assert.ok(stats.sources >= 33, `Expected >= 33 sources, got ${stats.sources}`);
  assert.ok(stats.quizzes >= 14, `Expected >= 14 quizzes, got ${stats.quizzes}`);
  assert.ok(stats.projects >= 10, `Expected >= 10 projects, got ${stats.projects}`);
});

test("2. Security utilities: salted scrypt hashing, URL sanitization, rate limiter", () => {
  const h1 = hashPassword("StrongPass123!");
  const h2 = hashPassword("StrongPass123!");
  assert.notEqual(h1, h2);
  assert.equal(verifyPassword("StrongPass123!", h1), true);
  assert.equal(verifyPassword("WrongPass!", h1), false);

  assert.equal(sanitizeUrl("https://github.com/user/repo"), "https://github.com/user/repo");
  assert.equal(sanitizeUrl("javascript:alert(1)"), "");
  assert.equal(sanitizeUrl("data:text/html,<script>alert(1)</script>"), "");
  assert.equal(sanitizeUrl("/courses/html"), "/courses/html");

  const key = `test-rl-${Date.now()}`;
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, true);
  assert.equal(checkRateLimit(key, 2, 10_000).allowed, false);
});

test("3. Authentication, DB sessions, RBAC, and password reset revoke old sessions", () => {
  const reg = registerStudent({
    name: "Test Learner",
    email: "learner.test@example.com",
    password: "MyPassword123!",
    dailyGoalMinutes: 120,
  });
  assert.ok(reg.user);
  assert.equal(reg.user.role, "student");
  assert.equal(canManageContent(reg.user), false);

  // Duplicate email rejected
  const dup = registerStudent({
    name: "Dup User",
    email: "learner.test@example.com",
    password: "MyPassword123!",
  });
  assert.ok(dup.error);

  // Login & session
  const authOk = authenticateUser("learner.test@example.com", "MyPassword123!");
  assert.ok(authOk.user);
  const authBad = authenticateUser("learner.test@example.com", "WrongPassword!");
  assert.ok(authBad.error);

  const session = createSessionForUser(authOk.user.id);
  const resolved = getUserBySessionToken(session.rawToken);
  assert.equal(resolved?.email, "learner.test@example.com");

  // Password reset revokes prior session
  const resetReq = requestPasswordReset("learner.test@example.com");
  assert.equal(resetReq.found, true);
  assert.ok(resetReq.token);
  const done = completePasswordReset(resetReq.token!, "NewPassword456!");
  assert.equal(done.ok, true);

  assert.equal(getUserBySessionToken(session.rawToken), null);
  assert.ok(authenticateUser("learner.test@example.com", "NewPassword456!").user);

  // Admin role check
  const admin = authenticateUser("admin@stackcraft.local", "Admin123!").user;
  assert.ok(admin);
  assert.equal(canManageContent(admin), true);
});

test("4. Catalog search, category, tech, difficulty, duration, sort & pagination", () => {
  const all = listCourses({ pageSize: 5, page: 1 });
  assert.equal(all.items.length, 5);
  assert.ok(all.totalPages >= 3);

  const laravel = listCourses({ q: "laravel" });
  assert.ok(laravel.items.some((c) => c.slug === "backend-php8-laravel-fullstack"));

  const byCat = listCourses({ category: "typescript" });
  assert.equal(byCat.items.length, 1);
  assert.equal(byCat.items[0].slug, "typescript-praktis-fullstack");

  const adv = listCourses({ difficulty: "advanced" });
  assert.ok(adv.items.every((c) => c.difficulty === "advanced"));
});

test("5. Enrollment, Lesson Progress, Bookmarks, Notes & IDOR protection", () => {
  const studentA = authenticateUser("learner.test@example.com", "NewPassword456!").user!;
  const studentB = authenticateUser("student@stackcraft.local", "Student123!").user!;

  const course = getCourseBySlug("typescript-praktis-fullstack", studentA.id);
  assert.ok(course);
  const firstLesson = course.modules[0].lessons[0];

  assert.equal(enrollUserInCourse(studentA.id, course.id).ok, true);
  const prog = setLessonCompleted(studentA.id, firstLesson.id, true);
  assert.equal(prog.ok, true);
  assert.equal(prog.completedCount, 1);
  assert.ok((prog.progressPercent ?? 0) > 0);

  const bm1 = toggleBookmark(studentA.id, firstLesson.id);
  assert.equal(bm1.bookmarked, true);
  const bm2 = toggleBookmark(studentA.id, firstLesson.id);
  assert.equal(bm2.bookmarked, false);
  toggleBookmark(studentA.id, firstLesson.id);

  const noteRes = upsertLessonNote(studentA.id, firstLesson.id, "Catatan TypeScript strict mode.");
  assert.equal(noteRes.ok, true);

  const ws = getLessonWorkspaceData(course.slug, firstLesson.slug, studentA.id);
  assert.ok(ws);
  assert.equal(ws.lesson.completed, true);
  assert.equal(ws.isBookmarked, true);
  assert.equal(ws.noteContent, "Catatan TypeScript strict mode.");

  const dash = getStudentDashboard(studentA.id);
  assert.ok(dash.notes.length >= 1);
  const noteId = dash.notes[0].id;

  // IDOR check: Student B cannot delete Student A's note
  assert.equal(deleteLessonNote(studentB.id, noteId), false);
  // Owner can delete their own note
  assert.equal(deleteLessonNote(studentA.id, noteId), true);
});

test("6. Practice quizzes deterministic grading & Project Lab safe submission", () => {
  const student = authenticateUser("learner.test@example.com", "NewPassword456!").user!;
  const quizzes = listQuizzes(student.id);
  const httpQuiz = quizzes.find((q) => q.slug === "kuis-fundamental-http-dns-bigo");
  assert.ok(httpQuiz && httpQuiz.questions && httpQuiz.questions.length === 3);

  const q1 = httpQuiz.questions[0];
  const q2 = httpQuiz.questions[1];
  const q3 = httpQuiz.questions[2];
  const ans1 = q1.answers.find((a) => a.answerText.includes("403 Forbidden"))!;
  const ans2 = q2.answers.find((a) => a.answerText.includes("GPU Composite"))!;

  const graded = submitQuizAttempt(student.id, httpQuiz.id, {
    answers: {
      [String(q1.id)]: ans1.id,
      [String(q2.id)]: ans2.id,
      [String(q3.id)]: "set",
    },
  });
  assert.ok(!("error" in graded));
  assert.equal(graded.score, 100);
  assert.equal(graded.passed, true);

  const projects = listProjects(student.id);
  const proj = projects[0];
  // Reject javascript: XSS repoUrl
  const badSub = upsertProjectSubmission(student.id, proj.id, {
    repoUrl: "javascript:alert(1)",
  });
  assert.equal(badSub.ok, false);

  const goodSub = upsertProjectSubmission(student.id, proj.id, {
    repoUrl: "https://github.com/learner/portfolio-demo",
    completedMilestones: ["m1", "m2"],
    reflectionNotes: "Selesai milestone 1 & 2.",
    submitFinal: true,
  });
  assert.equal(goodSub.ok, true);
});

test("7. Admin CMS workflow (draft -> published -> delete) & JSON/CSV Importer", () => {
  const admin = authenticateUser("admin@stackcraft.local", "Admin123!").user!;
  const db = getDb();
  const cat = db.prepare("SELECT id FROM categories LIMIT 1").get() as { id: number };

  const created = createCourseAdmin(admin.id, {
    categoryId: cat.id,
    title: "Kursus Uji CMS Draft",
    summary: "Ringkasan uji",
    description: "Deskripsi uji",
    difficulty: "beginner",
    status: "draft",
  });
  assert.ok(created.id && created.slug);

  // Draft course must NOT appear in public catalog
  assert.equal(getCourseBySlug(created.slug!, null, false), null);

  // Publish course -> now visible publicly
  assert.equal(updateCourseAdmin(created.id!, { status: "published" }).ok, true);
  assert.ok(getCourseBySlug(created.slug!, null, false));

  // Add module & lesson
  const mod = createModuleAdmin({ courseId: created.id!, title: "Modul Uji 1" });
  assert.ok(mod.id);
  const les = createLessonAdmin({
    moduleId: mod.id!,
    title: "Lesson Uji 1",
    summary: "Ringkasan lesson",
    status: "published",
    content: { learningObjective: "Tujuan uji", mainExplanation: "Isi uji" },
  });
  assert.ok(les.id);

  assert.equal(deleteCourseAdmin(created.id!), true);

  // JSON Import test
  const jsonReport = importStructuredJson(
    admin.id,
    JSON.stringify({
      courses: [
        {
          title: "Imported JSON Course",
          categorySlug: "frontend-development",
          difficulty: "intermediate",
          summary: "Imported via test",
          status: "draft",
          modules: [
            {
              title: "Mod 1",
              lessons: [{ title: "Lesson A", summary: "Desc A" }],
            },
          ],
        },
      ],
    })
  );
  assert.equal(jsonReport.coursesInserted, 1);
  assert.equal(jsonReport.modulesInserted, 1);
  assert.equal(jsonReport.lessonsInserted, 1);
  assert.equal(jsonReport.errors.length, 0);

  // CSV Import test (1 valid row + 1 invalid row reported)
  const csvReport = importCoursesCsv(
    admin.id,
    [
      "title,category_slug,difficulty,estimated_minutes,summary,stack,status",
      "Imported CSV Course,backend-development,beginner,50,Ringkasan CSV,Node|SQL,draft",
      "Invalid Row,unknown-track,beginner,30,Bad track,SQL,draft",
    ].join("\n")
  );
  assert.equal(csvReport.coursesInserted, 1);
  assert.equal(csvReport.errors.length, 1);

  // Regression guard: ensure getAdminOverview returns plain RSC-serializable object (not null-prototype SQLite row)
  const overview = getAdminOverview();
  assert.equal(Object.getPrototypeOf(overview.courseCounts), Object.prototype);
  assert.ok(overview.courseCounts.total >= 14);
});

test("8. YouTube URL parser & verified YouTube metadata across seeded courses and lessons", () => {
  const watch = parseYouTubeUrl("https://www.youtube.com/watch?v=NBZ9Ro6UKV8");
  assert.equal(watch.videoId, "NBZ9Ro6UKV8");
  assert.equal(watch.embedUrl, "https://www.youtube-nocookie.com/embed/NBZ9Ro6UKV8?rel=0");

  const shortLink = parseYouTubeUrl("https://youtu.be/VklI5-WvCCc");
  assert.equal(shortLink.videoId, "VklI5-WvCCc");

  const unsafe = parseYouTubeUrl("https://evil.example/watch?v=NBZ9Ro6UKV8");
  assert.equal(unsafe.embedUrl, null);

  const ws = getLessonWorkspaceData(
    "html-semantik-modern-css-tailwind",
    "utility-first-design-tokens-tailwind",
    null
  );
  assert.ok(ws);
  assert.equal(ws.canRead, true);
  assert.ok(ws.lesson.videoEmbedUrl.includes("youtube-nocookie.com/embed/VklI5-WvCCc"));
  assert.ok(ws.lesson.intuition.length > 50);
  assert.ok(ws.lesson.workbench && ws.lesson.workbench.mode === "web");
});

test("9. 2026 Relevance Audit metadata and 100% upgraded 2025-2026 YouTube videos across all 70 lessons", () => {
  const allCourses = listCourses({ pageSize: 50 }).items;
  assert.ok(allCourses.length >= 17);
  for (const c of allCourses) {
    assert.ok(c.audit2026, `Missing audit2026 on ${c.slug}`);
    assert.ok(c.audit2026.badgeLabel.length > 5);
    assert.ok(c.audit2026.targetVersion.length > 3);
  }

  // Every seeded published lesson (all 70) must carry a verified 2025/2026 YouTube video + runnable workbench
  const db = getDb();
  const lessonRows = db
    .prepare(
      `SELECT c.slug as cslug, l.slug, l.youtube_url, l.youtube_duration
       FROM lessons l
       JOIN modules m ON m.id = l.module_id
       JOIN courses c ON c.id = m.course_id
       WHERE l.status = 'published' AND l.slug NOT LIKE 'lesson-uji-%'`
    )
    .all() as Array<{ cslug: string; slug: string; youtube_url: string; youtube_duration: string }>;
  assert.ok(lessonRows.length >= 70, `Expected >= 70 lessons, got ${lessonRows.length}`);
  for (const row of lessonRows) {
    assert.ok(
      row.youtube_url.startsWith("https://www.youtube.com/watch?v="),
      `Missing YouTube URL on ${row.slug}`
    );
    assert.ok(
      row.youtube_duration.includes("Rilis 2025") || row.youtube_duration.includes("Rilis 2026"),
      `Expected 2025/2026 release tag on ${row.slug}, got: ${row.youtube_duration}`
    );
    const ws = getLessonWorkspaceData(row.cslug, row.slug, null);
    assert.ok(ws?.lesson.intuition && ws.lesson.intuition.length > 40, `Missing intuition on ${row.slug}`);
    assert.ok(ws?.lesson.workbench, `Missing live workbench on ${row.slug}`);
  }

  const reactWs = getLessonWorkspaceData(
    "frontend-react-nextjs-app-router",
    "thinking-in-react-derived-state",
    null
  );
  assert.ok(reactWs?.lesson.videoEmbedUrl.includes("youtube-nocookie.com/embed/dCLhUialKPQ"));
  assert.equal(reactWs?.course.audit2026?.status, "fresh_2025_2026");

  const realtimeWs = getLessonWorkspaceData(
    "backend-realtime-storage-oauth-graphql",
    "websockets-sse-realtime-architecture",
    null
  );
  assert.ok(realtimeWs?.lesson.videoEmbedUrl.includes("youtube-nocookie.com/embed/pbOXOY78dNA"));

  const awsWs = getLessonWorkspaceData(
    "cloud-aws-terraform-ansible-monitoring",
    "aws-iam-vpc-ec2-fundamentals",
    null
  );
  assert.ok(awsWs?.lesson.videoEmbedUrl.includes("youtube-nocookie.com/embed/KmsfUenqK4w"));
});

test("10. Full Course Ultimate segments follow roadmap.sh PDF & include verified user playlists + Excel", () => {
  assert.equal(ULTIMATE_SEGMENTS.length, 8);
  const allNodes = ULTIMATE_SEGMENTS.flatMap((s) => s.pdfNodes);
  for (const requiredNode of [
    "HTML",
    "CSS",
    "JavaScript",
    "npm",
    "Git",
    "GitHub",
    "Tailwind CSS",
    "React",
    "Node.js",
    "PostgreSQL",
    "RESTful APIs",
    "JWT Auth",
    "Redis",
    "Linux Basics",
    "EC2",
    "VPC",
    "S3",
    "Route53",
    "SES",
    "Monit",
    "GitHub Actions",
    "Ansible",
    "Terraform",
    "Excel",
  ]) {
    assert.ok(allNodes.includes(requiredNode), `Missing roadmap PDF node: ${requiredNode}`);
  }

  const allItems = ULTIMATE_SEGMENTS.flatMap((s) => s.items);
  assert.ok(allItems.length >= 30);
  const fromUser = allItems.filter((i) => i.fromUserPlaylist);
  assert.ok(fromUser.length >= 12);
  for (const item of allItems) {
    assert.ok(
      item.url.startsWith("https://www.youtube.com/"),
      `Invalid YouTube URL in ultimate catalog: ${item.id}`
    );
  }
});

test("11. Tips, Trik & Fun Facts vault covers all 50 curated entries cleanly", () => {
  assert.equal(TIPS_VAULT_ITEMS.length, 50);
  const seenNumbers = new Set<number>();
  const publicDir = path.join(process.cwd(), "public");
  const hasLocalVaultImages = fs.existsSync(path.join(publicDir, "tips-vault", "ref-01.jpg"));
  for (const item of TIPS_VAULT_ITEMS) {
    assert.ok(item.title.length > 5, `Short title on ${item.id}`);
    assert.ok(item.explanation.length > 30, `Short explanation on ${item.id}`);
    assert.ok(!seenNumbers.has(item.refNumber), `Duplicate refNumber ${item.refNumber}`);
    seenNumbers.add(item.refNumber);
    if (hasLocalVaultImages) {
      const fullImgPath = path.join(publicDir, item.imagePath.replace(/^\//, ""));
      assert.ok(fs.existsSync(fullImgPath), `Missing image asset on disk: ${fullImgPath}`);
    }
  }
  for (let n = 1; n <= 50; n++) {
    assert.ok(seenNumbers.has(n), `Missing reference number #${n}`);
  }
});

test("12. Bedah Full Course breaks down all 24 verified chapters of HuXn React 19 (M9O5AjEFzKw)", () => {
  assert.equal(BEDAH_REACT19_META.videoId, "M9O5AjEFzKw");
  assert.equal(BEDAH_REACT19_MODULES.length, 6);
  assert.equal(BEDAH_REACT19_CHAPTERS.length, 24);
  const modIds = new Set(BEDAH_REACT19_MODULES.map((m) => m.id));
  for (let i = 0; i < BEDAH_REACT19_CHAPTERS.length; i++) {
    const ch = BEDAH_REACT19_CHAPTERS[i];
    assert.equal(ch.chapterNumber, i + 1);
    assert.ok(modIds.has(ch.moduleId), `Invalid moduleId on ${ch.slug}`);
    assert.ok(ch.endSeconds > ch.startSeconds, `Non-positive duration on ${ch.slug}`);
    if (i > 0) {
      assert.equal(
        ch.startSeconds,
        BEDAH_REACT19_CHAPTERS[i - 1].endSeconds,
        `Gap or overlap between chapter ${i} and ${i + 1}`
      );
    }
    assert.ok(ch.intuition.length > 40, `Short intuition on ${ch.slug}`);
    assert.ok(ch.keyPoints.length >= 3, `Too few keyPoints on ${ch.slug}`);
    assert.ok(ch.miniGlossary.length === 3, `Expected 3 glossary terms on ${ch.slug}`);
    assert.ok(ch.workbench && ch.workbench.starterCode.length > 20, `Missing workbench on ${ch.slug}`);
    assert.ok(ch.officialDocs.length >= 1, `Missing officialDocs on ${ch.slug}`);
  }
  assert.equal(BEDAH_REACT19_CHAPTERS[0].startSeconds, 0);
  assert.equal(BEDAH_REACT19_CHAPTERS[23].endSeconds, BEDAH_REACT19_META.totalSeconds);
  assert.equal(parseTimestampToSeconds("12:13:17"), 43997);
  assert.equal(formatSecondsToTimestamp(43997), "12:13:17");
});
