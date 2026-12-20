import { ensureSeeded, getDb } from "@/db/client";
import { getCourseRelevanceAudit } from "@/db/relevance-audit";
import { getCourseYouTube, getLessonEnhancement } from "@/db/youtube-catalog";
import { parseYouTubeUrl } from "@/lib/youtube";
import { safeJsonParse, sanitizeUrl, slugify } from "@/lib/security";
import type {
  CategoryRecord,
  ContentOrigin,
  ContentStatus,
  CourseCardItem,
  CourseDetailItem,
  DifficultyLevel,
  LearningPathSummary,
  LessonNavItem,
  LessonResourceRecord,
  LessonStructuredContent,
  ModuleWithLessons,
  ProjectItem,
  QuizItem,
  QuizQuestionView,
  RoleName,
  SourceReferenceRecord,
} from "@/types/lms";

export interface CourseFilterOptions {
  q?: string;
  category?: string;
  tech?: string;
  difficulty?: string;
  duration?: string; // short | medium | long
  sort?: string; // recommended | newest | duration_asc | duration_desc | title
  status?: string; // admin filter
  page?: number;
  pageSize?: number;
  includeUnpublished?: boolean;
}

export function getPlatformStats() {
  ensureSeeded();
  const db = getDb();
  const courses = (
    db.prepare("SELECT COUNT(*) as c FROM courses WHERE status = 'published'").get() as { c: number }
  ).c;
  const lessons = (
    db.prepare("SELECT COUNT(*) as c FROM lessons WHERE status = 'published'").get() as { c: number }
  ).c;
  const paths = (
    db.prepare("SELECT COUNT(*) as c FROM learning_paths WHERE status = 'published'").get() as {
      c: number;
    }
  ).c;
  const categories = (
    db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }
  ).c;
  const sources = (
    db.prepare("SELECT COUNT(*) as c FROM source_references").get() as { c: number }
  ).c;
  const quizzes = (
    db.prepare("SELECT COUNT(*) as c FROM quizzes WHERE status = 'published'").get() as { c: number }
  ).c;
  const projects = (
    db.prepare("SELECT COUNT(*) as c FROM projects WHERE status = 'published'").get() as { c: number }
  ).c;
  const totalMinutes = (
    db
      .prepare("SELECT COALESCE(SUM(estimated_minutes), 0) as m FROM courses WHERE status = 'published'")
      .get() as { m: number }
  ).m;

  return {
    courses,
    lessons,
    paths,
    categories,
    sources,
    quizzes,
    projects,
    totalHours: Math.round((totalMinutes / 60) * 10) / 10,
  };
}

export function listCategories(): CategoryRecord[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT cat.id, cat.track_number, cat.name, cat.slug, cat.description, cat.icon, cat.sort_order,
              COUNT(CASE WHEN c.status = 'published' THEN c.id END) AS course_count
       FROM categories cat
       LEFT JOIN courses c ON c.category_id = cat.id
       GROUP BY cat.id
       ORDER BY cat.sort_order ASC, cat.track_number ASC`
    )
    .all() as Array<{
    id: number;
    track_number: number;
    name: string;
    slug: string;
    description: string;
    icon: string;
    sort_order: number;
    course_count: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    trackNumber: r.track_number,
    name: r.name,
    slug: r.slug,
    description: r.description,
    icon: r.icon,
    sortOrder: r.sort_order,
    courseCount: r.course_count,
  }));
}

export function listTechnologies(): string[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT stack_json FROM courses WHERE status = 'published'")
    .all() as Array<{ stack_json: string }>;
  const techSet = new Set<string>();
  for (const r of rows) {
    for (const item of safeJsonParse<string[]>(r.stack_json, [])) {
      techSet.add(item);
    }
  }
  return Array.from(techSet).sort((a, b) => a.localeCompare(b));
}

export function listCourses(
  options: CourseFilterOptions = {},
  userId?: number | null
): {
  items: CourseCardItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
} {
  ensureSeeded();
  const db = getDb();

  const conditions: string[] = [];
  const params: Array<string | number> = [];

  if (!options.includeUnpublished) {
    conditions.push("c.status = 'published'");
  } else if (options.status && options.status !== "all") {
    conditions.push("c.status = ?");
    params.push(options.status);
  }

  if (options.category && options.category !== "all") {
    conditions.push("cat.slug = ?");
    params.push(options.category);
  }

  if (options.difficulty && options.difficulty !== "all") {
    conditions.push("c.difficulty = ?");
    params.push(options.difficulty);
  }

  if (options.duration && options.duration !== "all") {
    if (options.duration === "short") {
      conditions.push("c.estimated_minutes <= 60");
    } else if (options.duration === "medium") {
      conditions.push("c.estimated_minutes > 60 AND c.estimated_minutes <= 85");
    } else if (options.duration === "long") {
      conditions.push("c.estimated_minutes > 85");
    }
  }

  if (options.q && options.q.trim()) {
    const like = `%${options.q.trim().toLowerCase()}%`;
    conditions.push(
      "(LOWER(c.title) LIKE ? OR LOWER(c.summary) LIKE ? OR LOWER(c.description) LIKE ? OR LOWER(c.stack_json) LIKE ? OR LOWER(cat.name) LIKE ?)"
    );
    params.push(like, like, like, like, like);
  }

  if (options.tech && options.tech !== "all") {
    const likeTech = `%"${options.tech.toLowerCase()}"%`;
    conditions.push("LOWER(c.stack_json) LIKE ?");
    params.push(likeTech);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  let orderBy = "cat.track_number ASC, c.id ASC";
  switch (options.sort) {
    case "newest":
      orderBy = "c.created_at DESC, c.id DESC";
      break;
    case "duration_asc":
      orderBy = "c.estimated_minutes ASC, c.id ASC";
      break;
    case "duration_desc":
      orderBy = "c.estimated_minutes DESC, c.id ASC";
      break;
    case "title":
      orderBy = "c.title ASC";
      break;
    default:
      orderBy = "cat.track_number ASC, c.id ASC";
  }

  const countRow = db
    .prepare(
      `SELECT COUNT(*) as total
       FROM courses c
       JOIN categories cat ON cat.id = c.category_id
       ${whereClause}`
    )
    .get(...params) as { total: number };

  const pageSize = Math.min(50, Math.max(1, Number(options.pageSize ?? 9)));
  const total = countRow.total;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(totalPages, Math.max(1, Number(options.page ?? 1)));
  const offset = (page - 1) * pageSize;

  const rows = db
    .prepare(
      `SELECT c.id, c.category_id, cat.name AS category_name, cat.slug AS category_slug, cat.track_number,
              c.title, c.slug, c.summary, c.description, c.thumbnail_style, c.difficulty,
              c.estimated_minutes, c.stack_json, c.youtube_playlist_url, c.youtube_playlist_title, c.youtube_channel,
              c.content_origin, c.status,
              (SELECT COUNT(*) FROM modules m WHERE m.course_id = c.id) AS module_count,
              (SELECT COUNT(*) FROM lessons l JOIN modules m2 ON m2.id = l.module_id
               WHERE m2.course_id = c.id AND l.status = 'published') AS lesson_count,
              (SELECT l3.slug FROM lessons l3 JOIN modules m3 ON m3.id = l3.module_id
               WHERE m3.course_id = c.id AND l3.status = 'published'
               ORDER BY m3.sort_order ASC, l3.sort_order ASC LIMIT 1) AS first_lesson_slug
       FROM courses c
       JOIN categories cat ON cat.id = c.category_id
       ${whereClause}
       ORDER BY ${orderBy}
       LIMIT ? OFFSET ?`
    )
    .all(...params, pageSize, offset) as Array<{
    id: number;
    category_id: number;
    category_name: string;
    category_slug: string;
    track_number: number;
    title: string;
    slug: string;
    summary: string;
    description: string;
    thumbnail_style: string;
    difficulty: DifficultyLevel;
    estimated_minutes: number;
    stack_json: string;
    youtube_playlist_url: string;
    youtube_playlist_title: string;
    youtube_channel: string;
    content_origin: ContentOrigin;
    status: ContentStatus;
    module_count: number;
    lesson_count: number;
    first_lesson_slug: string | null;
  }>;

  const courseIds = rows.map((r) => r.id);
  const tagsByCourse = new Map<number, string[]>();
  const enrolledSet = new Set<number>();
  const completedCountByCourse = new Map<number, number>();

  if (courseIds.length > 0) {
    const placeholders = courseIds.map(() => "?").join(",");
    const tagRows = db
      .prepare(
        `SELECT ct.course_id, t.name
         FROM course_tags ct
         JOIN tags t ON t.id = ct.tag_id
         WHERE ct.course_id IN (${placeholders})`
      )
      .all(...courseIds) as Array<{ course_id: number; name: string }>;

    for (const tr of tagRows) {
      const list = tagsByCourse.get(tr.course_id) ?? [];
      list.push(tr.name);
      tagsByCourse.set(tr.course_id, list);
    }

    if (userId) {
      const enrollRows = db
        .prepare(
          `SELECT course_id FROM course_enrollments WHERE user_id = ? AND course_id IN (${placeholders})`
        )
        .all(userId, ...courseIds) as Array<{ course_id: number }>;
      for (const er of enrollRows) enrolledSet.add(er.course_id);

      const progRows = db
        .prepare(
          `SELECT course_id, COUNT(*) as completed_count
           FROM lesson_progress
           WHERE user_id = ? AND completed = 1 AND course_id IN (${placeholders})
           GROUP BY course_id`
        )
        .all(userId, ...courseIds) as Array<{ course_id: number; completed_count: number }>;
      for (const pr of progRows) {
        completedCountByCourse.set(pr.course_id, pr.completed_count);
      }
    }
  }

  const items: CourseCardItem[] = rows.map((r) => {
    const completed = completedCountByCourse.get(r.id) ?? 0;
    const progressPercent =
      r.lesson_count > 0 ? Math.min(100, Math.round((completed / r.lesson_count) * 100)) : 0;

    return {
      id: r.id,
      categoryId: r.category_id,
      categoryName: r.category_name,
      categorySlug: r.category_slug,
      trackNumber: r.track_number,
      title: r.title,
      slug: r.slug,
      summary: r.summary,
      description: r.description,
      thumbnailStyle: r.thumbnail_style,
      difficulty: r.difficulty,
      estimatedMinutes: r.estimated_minutes,
      stack: safeJsonParse<string[]>(r.stack_json, []),
      tags: tagsByCourse.get(r.id) ?? [],
      moduleCount: r.module_count,
      lessonCount: r.lesson_count,
      youtubePlaylistUrl: r.youtube_playlist_url || undefined,
      youtubePlaylistTitle: r.youtube_playlist_title || undefined,
      youtubeChannel: r.youtube_channel || undefined,
      audit2026: getCourseRelevanceAudit(r.slug),
      contentOrigin: r.content_origin,
      status: r.status,
      enrolled: userId ? enrolledSet.has(r.id) : false,
      completedLessons: userId ? completed : 0,
      progressPercent: userId ? progressPercent : 0,
      firstLessonSlug: r.first_lesson_slug,
    };
  });

  return { items, total, page, pageSize, totalPages };
}

export function getCourseBySlug(
  slug: string,
  userId?: number | null,
  includeUnpublished = false
): CourseDetailItem | null {
  ensureSeeded();
  const db = getDb();

  const statusFilter = includeUnpublished ? "" : "AND c.status = 'published'";
  const row = db
    .prepare(
      `SELECT c.*, cat.name AS category_name, cat.slug AS category_slug, cat.track_number
       FROM courses c
       JOIN categories cat ON cat.id = c.category_id
       WHERE c.slug = ? ${statusFilter}`
    )
    .get(slug) as
    | {
        id: number;
        category_id: number;
        category_name: string;
        category_slug: string;
        track_number: number;
        title: string;
        slug: string;
        summary: string;
        description: string;
        thumbnail_style: string;
        difficulty: DifficultyLevel;
        estimated_minutes: number;
        prerequisites_json: string;
        outcomes_json: string;
        stack_json: string;
        final_project_summary: string;
        youtube_playlist_url: string;
        youtube_playlist_title: string;
        youtube_channel: string;
        content_origin: ContentOrigin;
        status: ContentStatus;
      }
    | undefined;

  if (!row) return null;

  const moduleRows = db
    .prepare(
      `SELECT id, course_id, title, description, sort_order
       FROM modules WHERE course_id = ? ORDER BY sort_order ASC, id ASC`
    )
    .all(row.id) as Array<{
    id: number;
    course_id: number;
    title: string;
    description: string;
    sort_order: number;
  }>;

  const lessonStatusFilter = includeUnpublished ? "" : "AND l.status = 'published'";
  const lessonRows = db
    .prepare(
      `SELECT l.id, l.module_id, l.title, l.slug, l.summary, l.estimated_minutes,
              l.youtube_url, l.youtube_title, l.youtube_channel, l.youtube_duration,
              l.is_preview, l.sort_order, l.status
       FROM lessons l
       JOIN modules m ON m.id = l.module_id
       WHERE m.course_id = ? ${lessonStatusFilter}
       ORDER BY m.sort_order ASC, l.sort_order ASC, l.id ASC`
    )
    .all(row.id) as Array<{
    id: number;
    module_id: number;
    title: string;
    slug: string;
    summary: string;
    estimated_minutes: number;
    youtube_url: string;
    youtube_title: string;
    youtube_channel: string;
    youtube_duration: string;
    is_preview: number;
    sort_order: number;
    status: ContentStatus;
  }>;

  const completedSet = new Set<number>();
  let enrolled = false;
  if (userId) {
    enrolled = Boolean(
      db
        .prepare("SELECT id FROM course_enrollments WHERE user_id = ? AND course_id = ?")
        .get(userId, row.id)
    );
    const prog = db
      .prepare(
        "SELECT lesson_id FROM lesson_progress WHERE user_id = ? AND course_id = ? AND completed = 1"
      )
      .all(userId, row.id) as Array<{ lesson_id: number }>;
    for (const p of prog) completedSet.add(p.lesson_id);
  }

  const lessonsByModule = new Map<number, LessonNavItem[]>();
  for (const l of lessonRows) {
    const arr = lessonsByModule.get(l.module_id) ?? [];
    arr.push({
      id: l.id,
      moduleId: l.module_id,
      title: l.title,
      slug: l.slug,
      summary: l.summary,
      estimatedMinutes: l.estimated_minutes,
      youtubeUrl: l.youtube_url || undefined,
      youtubeTitle: l.youtube_title || undefined,
      youtubeChannel: l.youtube_channel || undefined,
      youtubeDuration: l.youtube_duration || undefined,
      isPreview: l.is_preview === 1,
      sortOrder: l.sort_order,
      status: l.status,
      completed: completedSet.has(l.id),
    });
    lessonsByModule.set(l.module_id, arr);
  }

  const modules: ModuleWithLessons[] = moduleRows.map((m) => ({
    id: m.id,
    courseId: m.course_id,
    title: m.title,
    description: m.description,
    sortOrder: m.sort_order,
    lessons: lessonsByModule.get(m.id) ?? [],
  }));

  const tagRows = db
    .prepare(
      `SELECT t.name FROM course_tags ct JOIN tags t ON t.id = ct.tag_id WHERE ct.course_id = ?`
    )
    .all(row.id) as Array<{ name: string }>;

  const resRows = db
    .prepare(
      `SELECT DISTINCT lr.id, lr.lesson_id, lr.source_reference_id, lr.resource_type, lr.title, lr.resource_url,
              lr.attribution, sr.license, sr.verification_status
       FROM lesson_resources lr
       JOIN lessons l ON l.id = lr.lesson_id
       JOIN modules m ON m.id = l.module_id
       LEFT JOIN source_references sr ON sr.id = lr.source_reference_id
       WHERE m.course_id = ?`
    )
    .all(row.id) as Array<{
    id: number;
    lesson_id: number;
    source_reference_id: number | null;
    resource_type: string;
    title: string;
    resource_url: string;
    attribution: string;
    license?: string;
    verification_status?: string;
  }>;

  // Deduplicate resources by resource_url
  const seenUrls = new Set<string>();
  const resources: LessonResourceRecord[] = [];
  for (const r of resRows) {
    if (seenUrls.has(r.resource_url)) continue;
    seenUrls.add(r.resource_url);
    resources.push({
      id: r.id,
      lessonId: r.lesson_id,
      sourceReferenceId: r.source_reference_id,
      resourceType: r.resource_type,
      title: r.title,
      resourceUrl: r.resource_url,
      attribution: r.attribution,
      license: r.license,
      verificationStatus: r.verification_status,
    });
  }

  const quizCount = (
    db
      .prepare("SELECT COUNT(*) as c FROM quizzes WHERE course_id = ? AND status = 'published'")
      .get(row.id) as { c: number }
  ).c;

  const projectRow = db
    .prepare("SELECT slug FROM projects WHERE course_id = ? AND status = 'published' LIMIT 1")
    .get(row.id) as { slug: string } | undefined;

  const lessonCount = lessonRows.length;
  const completedLessons = completedSet.size;
  const progressPercent =
    lessonCount > 0 ? Math.min(100, Math.round((completedLessons / lessonCount) * 100)) : 0;

  return {
    id: row.id,
    categoryId: row.category_id,
    categoryName: row.category_name,
    categorySlug: row.category_slug,
    trackNumber: row.track_number,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    description: row.description,
    thumbnailStyle: row.thumbnail_style,
    difficulty: row.difficulty,
    estimatedMinutes: row.estimated_minutes,
    stack: safeJsonParse<string[]>(row.stack_json, []),
    tags: tagRows.map((t) => t.name),
    moduleCount: modules.length,
    lessonCount,
    youtubePlaylistUrl: row.youtube_playlist_url || undefined,
    youtubePlaylistTitle: row.youtube_playlist_title || undefined,
    youtubeChannel: row.youtube_channel || undefined,
    audit2026: getCourseRelevanceAudit(row.slug),
    contentOrigin: row.content_origin,
    status: row.status,
    enrolled,
    completedLessons,
    progressPercent,
    firstLessonSlug: lessonRows[0]?.slug ?? null,
    prerequisites: safeJsonParse<string[]>(row.prerequisites_json, []),
    outcomes: safeJsonParse<string[]>(row.outcomes_json, []),
    finalProjectSummary: row.final_project_summary,
    modules,
    resources,
    quizCount,
    projectSlug: projectRow?.slug ?? null,
  };
}

export function listLearningPaths(userId?: number | null): LearningPathSummary[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT lp.*, COUNT(lpc.course_id) AS course_count
       FROM learning_paths lp
       LEFT JOIN learning_path_courses lpc ON lpc.learning_path_id = lp.id
       WHERE lp.status = 'published'
       GROUP BY lp.id
       ORDER BY lp.sort_order ASC`
    )
    .all() as Array<{
    id: number;
    title: string;
    slug: string;
    tagline: string;
    description: string;
    target_role: string;
    estimated_hours: number;
    difficulty: DifficultyLevel;
    status: ContentStatus;
    sort_order: number;
    course_count: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    slug: r.slug,
    tagline: r.tagline,
    description: r.description,
    targetRole: r.target_role,
    estimatedHours: r.estimated_hours,
    difficulty: r.difficulty,
    status: r.status,
    sortOrder: r.sort_order,
    courseCount: r.course_count,
    courses: getPathCourses(r.id, userId),
  }));
}

function getPathCourses(pathId: number, userId?: number | null): CourseCardItem[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT c.slug
       FROM learning_path_courses lpc
       JOIN courses c ON c.id = lpc.course_id
       WHERE lpc.learning_path_id = ? AND c.status = 'published'
       ORDER BY lpc.sort_order ASC`
    )
    .all(pathId) as Array<{ slug: string }>;

  const all = listCourses({ pageSize: 50 }, userId).items;
  const bySlug = new Map(all.map((c) => [c.slug, c]));
  return rows
    .map((r) => bySlug.get(r.slug))
    .filter((item): item is CourseCardItem => Boolean(item));
}

export function getLearningPathBySlug(
  slug: string,
  userId?: number | null
): LearningPathSummary | null {
  const all = listLearningPaths(userId);
  return all.find((p) => p.slug === slug) ?? null;
}

export function listSourceReferences(
  q?: string,
  verificationStatus?: string
): SourceReferenceRecord[] {
  ensureSeeded();
  const db = getDb();
  const conds: string[] = [];
  const params: string[] = [];

  if (q && q.trim()) {
    const like = `%${q.trim().toLowerCase()}%`;
    conds.push(
      "(LOWER(title) LIKE ? OR LOWER(publisher) LIKE ? OR LOWER(technology) LIKE ? OR LOWER(license) LIKE ?)"
    );
    params.push(like, like, like, like);
  }
  if (verificationStatus && verificationStatus !== "all") {
    conds.push("verification_status = ?");
    params.push(verificationStatus);
  }

  const where = conds.length > 0 ? `WHERE ${conds.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM source_references ${where} ORDER BY title ASC`)
    .all(...params) as Array<{
    id: number;
    title: string;
    publisher: string;
    url: string;
    technology: string;
    content_category: string;
    license: string;
    access_type: string;
    allowed_usage: string;
    attribution: string;
    verification_status: SourceReferenceRecord["verificationStatus"];
    date_accessed: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    publisher: r.publisher,
    url: r.url,
    technology: r.technology,
    contentCategory: r.content_category,
    license: r.license,
    accessType: r.access_type,
    allowedUsage: r.allowed_usage,
    attribution: r.attribution,
    verificationStatus: r.verification_status,
    dateAccessed: r.date_accessed,
  }));
}

export function enrollUserInCourse(userId: number, courseId: number): { ok: boolean } {
  ensureSeeded();
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM courses WHERE id = ? AND status = 'published'")
    .get(courseId) as { id: number } | undefined;
  if (!exists) return { ok: false };

  db.prepare(
    `INSERT INTO course_enrollments (user_id, course_id, enrolled_at, last_accessed_at)
     VALUES (?, ?, datetime('now'), datetime('now'))
     ON CONFLICT(user_id, course_id) DO UPDATE SET last_accessed_at = datetime('now')`
  ).run(userId, courseId);

  return { ok: true };
}

export function getLessonWorkspaceData(
  courseSlug: string,
  lessonSlug: string,
  userId?: number | null
) {
  ensureSeeded();
  const db = getDb();
  const course = getCourseBySlug(courseSlug, userId);
  if (!course) return null;

  const flatLessons: Array<LessonNavItem & { moduleTitle: string }> = [];
  for (const mod of course.modules) {
    for (const les of mod.lessons) {
      flatLessons.push({ ...les, moduleTitle: mod.title });
    }
  }

  const activeIdx = flatLessons.findIndex((l) => l.slug === lessonSlug);
  if (activeIdx === -1) return null;

  const activeNav = flatLessons[activeIdx];
  const lessonRow = db
    .prepare("SELECT * FROM lessons WHERE id = ?")
    .get(activeNav.id) as {
    id: number;
    module_id: number;
    title: string;
    slug: string;
    summary: string;
    content_json: string;
    estimated_minutes: number;
    video_embed_url: string | null;
    youtube_url: string;
    youtube_title: string;
    youtube_channel: string;
    youtube_duration: string;
    is_preview: number;
    content_origin: ContentOrigin;
    status: ContentStatus;
    updated_at: string;
  };

  const canRead = true; // Personal Local Studio: open direct reading & practice without login friction

  // Auto-enroll authenticated learner if they open a course lesson directly, and record reading history
  let isBookmarked = false;
  let noteContent = "";
  if (userId) {
    enrollUserInCourse(userId, course.id);
    course.enrolled = true;

    db.prepare(
      `INSERT INTO reading_history (user_id, lesson_id, course_id, visited_at)
       VALUES (?, ?, ?, datetime('now'))`
    ).run(userId, lessonRow.id, course.id);

    isBookmarked = Boolean(
      db
        .prepare("SELECT id FROM bookmarks WHERE user_id = ? AND lesson_id = ?")
        .get(userId, lessonRow.id)
    );

    const noteRow = db
      .prepare("SELECT content FROM notes WHERE user_id = ? AND lesson_id = ?")
      .get(userId, lessonRow.id) as { content: string } | undefined;
    noteContent = noteRow?.content ?? "";
  }

  const resources = db
    .prepare(
      `SELECT lr.id, lr.lesson_id, lr.source_reference_id, lr.resource_type, lr.title,
              lr.resource_url, lr.attribution, sr.license, sr.verification_status
       FROM lesson_resources lr
       LEFT JOIN source_references sr ON sr.id = lr.source_reference_id
       WHERE lr.lesson_id = ?`
    )
    .all(lessonRow.id) as Array<{
    id: number;
    lesson_id: number;
    source_reference_id: number | null;
    resource_type: string;
    title: string;
    resource_url: string;
    attribution: string;
    license?: string;
    verification_status?: string;
  }>;

  const content = safeJsonParse<LessonStructuredContent>(lessonRow.content_json, {
    learningObjective: "",
    introduction: lessonRow.summary,
    mainExplanation: "",
    conceptBreakdown: [],
    practicalExample: "",
    codeExample: { language: "text", filename: "example.txt", code: "", explanation: "" },
    stepByStep: [],
    commonMistakes: [],
    bestPractices: [],
    exercise: { prompt: "", hint: "", expectedOutcome: "" },
    summary: "",
    furtherReading: [],
  });

  const enhancement = getLessonEnhancement(lessonRow.slug);
  const courseYt = getCourseYouTube(course.slug);
  const resolvedYtUrl = lessonRow.youtube_url || enhancement?.youtubeUrl || "";
  const parsedYt = parseYouTubeUrl(resolvedYtUrl);
  const embedUrl = sanitizeUrl(lessonRow.video_embed_url) || parsedYt.embedUrl || "";

  return {
    course,
    courseSecondaryPlaylists: courseYt?.secondaryPlaylists ?? [],
    canRead,
    lesson: {
      id: lessonRow.id,
      moduleId: lessonRow.module_id,
      moduleTitle: activeNav.moduleTitle,
      title: lessonRow.title,
      slug: lessonRow.slug,
      summary: lessonRow.summary,
      estimatedMinutes: lessonRow.estimated_minutes,
      videoEmbedUrl: embedUrl,
      youtubeUrl: parsedYt.watchUrl || resolvedYtUrl,
      youtubeTitle: lessonRow.youtube_title || enhancement?.youtubeTitle || lessonRow.title,
      youtubeChannel:
        lessonRow.youtube_channel ||
        enhancement?.youtubeChannel ||
        course.youtubeChannel ||
        "YouTube",
      youtubeDuration:
        lessonRow.youtube_duration ||
        enhancement?.youtubeDuration ||
        `${lessonRow.estimated_minutes} mnt`,
      intuition: enhancement?.intuition ?? "",
      miniGlossary: enhancement?.miniGlossary ?? [],
      deepNotes: enhancement?.deepNotes ?? "",
      workbench: enhancement?.workbench ?? null,
      isPreview: lessonRow.is_preview === 1,
      contentOrigin: lessonRow.content_origin,
      completed: Boolean(activeNav.completed),
      updatedAt: lessonRow.updated_at,
      content,
    },
    resources: resources.map((r) => ({
      id: r.id,
      lessonId: r.lesson_id,
      sourceReferenceId: r.source_reference_id,
      resourceType: r.resource_type,
      title: r.title,
      resourceUrl: r.resource_url,
      attribution: r.attribution,
      license: r.license,
      verificationStatus: r.verification_status,
    })),
    prevLesson: activeIdx > 0 ? flatLessons[activeIdx - 1] : null,
    nextLesson: activeIdx < flatLessons.length - 1 ? flatLessons[activeIdx + 1] : null,
    isBookmarked,
    noteContent,
    lessonIndex: activeIdx + 1,
    totalLessons: flatLessons.length,
  };
}

export function setLessonCompleted(
  userId: number,
  lessonId: number,
  completed: boolean
): { ok: boolean; courseId?: number; completedCount?: number; totalLessons?: number; progressPercent?: number } {
  ensureSeeded();
  const db = getDb();

  const row = db
    .prepare(
      `SELECT l.id, m.course_id
       FROM lessons l JOIN modules m ON m.id = l.module_id
       WHERE l.id = ?`
    )
    .get(lessonId) as { id: number; course_id: number } | undefined;
  if (!row) return { ok: false };

  enrollUserInCourse(userId, row.course_id);

  db.prepare(
    `INSERT INTO lesson_progress (user_id, lesson_id, course_id, completed, completed_at, updated_at)
     VALUES (?, ?, ?, ?, ?, datetime('now'))
     ON CONFLICT(user_id, lesson_id)
     DO UPDATE SET completed = excluded.completed,
                   completed_at = CASE WHEN excluded.completed = 1 THEN datetime('now') ELSE NULL END,
                   updated_at = datetime('now')`
  ).run(userId, lessonId, row.course_id, completed ? 1 : 0, completed ? new Date().toISOString() : null);

  const completedCount = (
    db
      .prepare(
        "SELECT COUNT(*) as c FROM lesson_progress WHERE user_id = ? AND course_id = ? AND completed = 1"
      )
      .get(userId, row.course_id) as { c: number }
  ).c;

  const totalLessons = (
    db
      .prepare(
        `SELECT COUNT(*) as c FROM lessons l JOIN modules m ON m.id = l.module_id
         WHERE m.course_id = ? AND l.status = 'published'`
      )
      .get(row.course_id) as { c: number }
  ).c;

  const progressPercent =
    totalLessons > 0 ? Math.min(100, Math.round((completedCount / totalLessons) * 100)) : 0;

  return { ok: true, courseId: row.course_id, completedCount, totalLessons, progressPercent };
}

export function toggleBookmark(userId: number, lessonId: number): { ok: boolean; bookmarked: boolean } {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare(
      `SELECT l.id, m.course_id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE l.id = ?`
    )
    .get(lessonId) as { id: number; course_id: number } | undefined;
  if (!row) return { ok: false, bookmarked: false };

  const existing = db
    .prepare("SELECT id FROM bookmarks WHERE user_id = ? AND lesson_id = ?")
    .get(userId, lessonId) as { id: number } | undefined;

  if (existing) {
    db.prepare("DELETE FROM bookmarks WHERE id = ?").run(existing.id);
    return { ok: true, bookmarked: false };
  }

  db.prepare(
    "INSERT INTO bookmarks (user_id, lesson_id, course_id) VALUES (?, ?, ?)"
  ).run(userId, lessonId, row.course_id);
  return { ok: true, bookmarked: true };
}

export function upsertLessonNote(
  userId: number,
  lessonId: number,
  content: string
): { ok: boolean; updatedAt?: string } {
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare(
      `SELECT l.id, m.course_id FROM lessons l JOIN modules m ON m.id = l.module_id WHERE l.id = ?`
    )
    .get(lessonId) as { id: number; course_id: number } | undefined;
  if (!row) return { ok: false };

  const trimmed = content.slice(0, 15000);
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO notes (user_id, lesson_id, course_id, content, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(user_id, lesson_id)
     DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at`
  ).run(userId, lessonId, row.course_id, trimmed, now, now);

  return { ok: true, updatedAt: now };
}

export function deleteLessonNote(userId: number, noteId: number): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db
    .prepare("DELETE FROM notes WHERE id = ? AND user_id = ?")
    .run(noteId, userId);
  return Number(res.changes) > 0;
}

export function recordSearchHistory(userId: number, query: string): void {
  const cleaned = query.trim().slice(0, 120);
  if (!cleaned) return;
  ensureSeeded();
  const db = getDb();
  db.prepare("INSERT INTO search_history (user_id, query) VALUES (?, ?)").run(userId, cleaned);
}

export function getStudentDashboard(userId: number) {
  ensureSeeded();
  const db = getDb();

  const userRow = db
    .prepare("SELECT daily_goal_minutes, active_path_id FROM users WHERE id = ?")
    .get(userId) as { daily_goal_minutes: number; active_path_id: number | null };

  const allCourses = listCourses({ pageSize: 50 }, userId).items;
  const enrolledCourses = allCourses.filter((c) => c.enrolled);

  const totalCompletedLessons = (
    db
      .prepare("SELECT COUNT(*) as c FROM lesson_progress WHERE user_id = ? AND completed = 1")
      .get(userId) as { c: number }
  ).c;

  const totalCompletedMinutes = (
    db
      .prepare(
        `SELECT COALESCE(SUM(l.estimated_minutes), 0) as m
         FROM lesson_progress lp
         JOIN lessons l ON l.id = lp.lesson_id
         WHERE lp.user_id = ? AND lp.completed = 1`
      )
      .get(userId) as { m: number }
  ).m;

  // Continue learning: most recent reading history or first incomplete lesson of first enrolled course
  const lastRead = db
    .prepare(
      `SELECT c.slug AS course_slug, c.title AS course_title, l.slug AS lesson_slug, l.title AS lesson_title, rh.visited_at
       FROM reading_history rh
       JOIN courses c ON c.id = rh.course_id
       JOIN lessons l ON l.id = rh.lesson_id
       WHERE rh.user_id = ?
       ORDER BY rh.visited_at DESC LIMIT 1`
    )
    .get(userId) as
    | {
        course_slug: string;
        course_title: string;
        lesson_slug: string;
        lesson_title: string;
        visited_at: string;
      }
    | undefined;

  let continueTarget = lastRead
    ? {
        courseSlug: lastRead.course_slug,
        courseTitle: lastRead.course_title,
        lessonSlug: lastRead.lesson_slug,
        lessonTitle: lastRead.lesson_title,
      }
    : null;

  if (!continueTarget && enrolledCourses.length > 0) {
    const first = enrolledCourses[0];
    if (first.firstLessonSlug) {
      continueTarget = {
        courseSlug: first.slug,
        courseTitle: first.title,
        lessonSlug: first.firstLessonSlug,
        lessonTitle: "Mulai dari Lesson Pertama",
      };
    }
  }

  const bookmarks = db
    .prepare(
      `SELECT b.id, b.lesson_id, l.title AS lesson_title, l.slug AS lesson_slug,
              c.title AS course_title, c.slug AS course_slug, b.created_at
       FROM bookmarks b
       JOIN lessons l ON l.id = b.lesson_id
       JOIN courses c ON c.id = b.course_id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC LIMIT 20`
    )
    .all(userId) as Array<{
    id: number;
    lesson_id: number;
    lesson_title: string;
    lesson_slug: string;
    course_title: string;
    course_slug: string;
    created_at: string;
  }>;

  const notes = db
    .prepare(
      `SELECT n.id, n.lesson_id, n.content, n.updated_at,
              l.title AS lesson_title, l.slug AS lesson_slug,
              c.title AS course_title, c.slug AS course_slug
       FROM notes n
       JOIN lessons l ON l.id = n.lesson_id
       JOIN courses c ON c.id = n.course_id
       WHERE n.user_id = ? AND TRIM(n.content) != ''
       ORDER BY n.updated_at DESC LIMIT 20`
    )
    .all(userId) as Array<{
    id: number;
    lesson_id: number;
    content: string;
    updated_at: string;
    lesson_title: string;
    lesson_slug: string;
    course_title: string;
    course_slug: string;
  }>;

  const recentActivity = db
    .prepare(
      `SELECT rh.id, l.title AS lesson_title, l.slug AS lesson_slug,
              c.title AS course_title, c.slug AS course_slug, rh.visited_at
       FROM reading_history rh
       JOIN lessons l ON l.id = rh.lesson_id
       JOIN courses c ON c.id = rh.course_id
       WHERE rh.user_id = ?
       ORDER BY rh.visited_at DESC LIMIT 8`
    )
    .all(userId) as Array<{
    id: number;
    lesson_title: string;
    lesson_slug: string;
    course_title: string;
    course_slug: string;
    visited_at: string;
  }>;

  const goals = db
    .prepare(
      `SELECT id, title, target_date, completed, created_at
       FROM learning_goals WHERE user_id = ? ORDER BY completed ASC, id DESC`
    )
    .all(userId) as Array<{
    id: number;
    title: string;
    target_date: string | null;
    completed: number;
    created_at: string;
  }>;

  const quizStats = db
    .prepare(
      `SELECT COUNT(*) as attempts, COUNT(CASE WHEN passed = 1 THEN 1 END) as passed
       FROM quiz_attempts WHERE user_id = ?`
    )
    .get(userId) as { attempts: number; passed: number };

  const allPaths = listLearningPaths(userId);
  const activePath =
    allPaths.find((p) => p.id === userRow.active_path_id) ?? allPaths[0] ?? null;

  return {
    dailyGoalMinutes: userRow.daily_goal_minutes,
    activePath,
    allPaths: allPaths.map((p) => ({ id: p.id, title: p.title, slug: p.slug })),
    continueTarget,
    enrolledCourses,
    stats: {
      enrolledCount: enrolledCourses.length,
      completedLessons: totalCompletedLessons,
      completedMinutes: totalCompletedMinutes,
      bookmarksCount: bookmarks.length,
      notesCount: notes.length,
      quizAttempts: quizStats.attempts,
      quizzesPassed: quizStats.passed,
    },
    bookmarks: bookmarks.map((b) => ({
      id: b.id,
      lessonId: b.lesson_id,
      lessonTitle: b.lesson_title,
      lessonSlug: b.lesson_slug,
      courseTitle: b.course_title,
      courseSlug: b.course_slug,
      createdAt: b.created_at,
    })),
    notes: notes.map((n) => ({
      id: n.id,
      lessonId: n.lesson_id,
      content: n.content,
      updatedAt: n.updated_at,
      lessonTitle: n.lesson_title,
      lessonSlug: n.lesson_slug,
      courseTitle: n.course_title,
      courseSlug: n.course_slug,
    })),
    recentActivity: recentActivity.map((a) => ({
      id: a.id,
      lessonTitle: a.lesson_title,
      lessonSlug: a.lesson_slug,
      courseTitle: a.course_title,
      courseSlug: a.course_slug,
      visitedAt: a.visited_at,
    })),
    goals: goals.map((g) => ({
      id: g.id,
      title: g.title,
      targetDate: g.target_date,
      completed: g.completed === 1,
      createdAt: g.created_at,
    })),
  };
}

export function updateUserPreferences(
  userId: number,
  input: { dailyGoalMinutes?: number; activePathId?: number }
): void {
  ensureSeeded();
  const db = getDb();
  if (typeof input.dailyGoalMinutes === "number") {
    const clamped = Math.min(480, Math.max(15, Math.round(input.dailyGoalMinutes)));
    db.prepare(
      "UPDATE users SET daily_goal_minutes = ?, updated_at = datetime('now') WHERE id = ?"
    ).run(clamped, userId);
  }
  if (typeof input.activePathId === "number") {
    const exists = db
      .prepare("SELECT id FROM learning_paths WHERE id = ?")
      .get(input.activePathId);
    if (exists) {
      db.prepare(
        "UPDATE users SET active_path_id = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(input.activePathId, userId);
    }
  }
}

export function createLearningGoal(
  userId: number,
  title: string,
  targetDate?: string | null
): { id: number } {
  ensureSeeded();
  const db = getDb();
  const res = db
    .prepare("INSERT INTO learning_goals (user_id, title, target_date) VALUES (?, ?, ?)")
    .run(userId, title.trim().slice(0, 200), targetDate?.trim() || null);
  return { id: Number(res.lastInsertRowid) };
}

export function toggleLearningGoal(userId: number, goalId: number, completed: boolean): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db
    .prepare("UPDATE learning_goals SET completed = ? WHERE id = ? AND user_id = ?")
    .run(completed ? 1 : 0, goalId, userId);
  return Number(res.changes) > 0;
}

export function deleteLearningGoal(userId: number, goalId: number): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db
    .prepare("DELETE FROM learning_goals WHERE id = ? AND user_id = ?")
    .run(goalId, userId);
  return Number(res.changes) > 0;
}

export function listQuizzes(userId?: number | null): QuizItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT q.*, c.title AS course_title, c.slug AS course_slug,
              (SELECT COUNT(*) FROM questions qu WHERE qu.quiz_id = q.id) AS question_count
       FROM quizzes q
       JOIN courses c ON c.id = q.course_id
       WHERE q.status = 'published'
       ORDER BY q.id ASC`
    )
    .all() as Array<{
    id: number;
    course_id: number;
    course_title: string;
    course_slug: string;
    title: string;
    slug: string;
    description: string;
    difficulty: DifficultyLevel;
    quiz_type: "quiz" | "coding_exercise";
    starter_code: string | null;
    solution_code: string | null;
    evaluation_rubric_json: string;
    passing_score: number;
    status: ContentStatus;
    question_count: number;
  }>;

  const attemptStats = new Map<number, { bestScore: number; count: number }>();
  if (userId) {
    const aRows = db
      .prepare(
        `SELECT quiz_id, MAX(score) as best_score, COUNT(*) as count
         FROM quiz_attempts WHERE user_id = ? GROUP BY quiz_id`
      )
      .all(userId) as Array<{ quiz_id: number; best_score: number; count: number }>;
    for (const a of aRows) {
      attemptStats.set(a.quiz_id, { bestScore: a.best_score, count: a.count });
    }
  }

  return rows.map((r) => {
    const questions = getQuizQuestions(r.id, false);
    const stat = attemptStats.get(r.id);
    return {
      id: r.id,
      courseId: r.course_id,
      courseTitle: r.course_title,
      courseSlug: r.course_slug,
      title: r.title,
      slug: r.slug,
      description: r.description,
      difficulty: r.difficulty,
      quizType: r.quiz_type,
      starterCode: r.starter_code,
      solutionCode: r.solution_code,
      evaluationRubric: safeJsonParse<string[]>(r.evaluation_rubric_json, []),
      passingScore: r.passing_score,
      status: r.status,
      questionCount: r.question_count,
      questions,
      bestScore: stat ? stat.bestScore : null,
      attemptCount: stat ? stat.count : 0,
    };
  });
}

function getQuizQuestions(quizId: number, includeSolutions: boolean): QuizQuestionView[] {
  const db = getDb();
  const qRows = db
    .prepare(
      `SELECT id, question_type, prompt, code_snippet, explanation, sort_order
       FROM questions WHERE quiz_id = ? ORDER BY sort_order ASC`
    )
    .all(quizId) as Array<{
    id: number;
    question_type: "mcq" | "short_answer";
    prompt: string;
    code_snippet: string | null;
    explanation: string;
    sort_order: number;
  }>;

  return qRows.map((q) => {
    const aRows = db
      .prepare(
        `SELECT id, answer_text, is_correct FROM answers WHERE question_id = ? ORDER BY sort_order ASC`
      )
      .all(q.id) as Array<{ id: number; answer_text: string; is_correct: number }>;

    return {
      id: q.id,
      questionType: q.question_type,
      prompt: q.prompt,
      codeSnippet: q.code_snippet,
      explanation: includeSolutions ? q.explanation : undefined,
      sortOrder: q.sort_order,
      answers: aRows.map((a) => ({
        id: a.id,
        answerText: a.answer_text,
        isCorrect: includeSolutions ? a.is_correct === 1 : undefined,
      })),
    };
  });
}

export function listUserQuizAttempts(userId: number) {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT qa.id, qa.quiz_id, q.title AS quiz_title, q.quiz_type, qa.score, qa.max_score, qa.passed, qa.created_at
       FROM quiz_attempts qa
       JOIN quizzes q ON q.id = qa.quiz_id
       WHERE qa.user_id = ?
       ORDER BY qa.created_at DESC LIMIT 20`
    )
    .all(userId) as Array<{
    id: number;
    quiz_id: number;
    quiz_title: string;
    quiz_type: string;
    score: number;
    max_score: number;
    passed: number;
    created_at: string;
  }>;

  return rows.map((r) => ({
    id: r.id,
    quizId: r.quiz_id,
    quizTitle: r.quiz_title,
    quizType: r.quiz_type,
    score: r.score,
    maxScore: r.max_score,
    passed: r.passed === 1,
    createdAt: r.created_at,
  }));
}

export function submitQuizAttempt(
  userId: number,
  quizId: number,
  payload: {
    answers?: Record<string, string | number>;
    submittedCode?: string;
    checkedRubricIndices?: number[];
  }
) {
  ensureSeeded();
  const db = getDb();
  const quiz = db
    .prepare("SELECT * FROM quizzes WHERE id = ? AND status = 'published'")
    .get(quizId) as
    | {
        id: number;
        quiz_type: "quiz" | "coding_exercise";
        passing_score: number;
        evaluation_rubric_json: string;
        solution_code: string | null;
      }
    | undefined;

  if (!quiz) return { error: "Kuis atau latihan tidak ditemukan." };

  if (quiz.quiz_type === "coding_exercise") {
    const code = (payload.submittedCode ?? "").trim();
    if (code.length < 15) {
      return { error: "Tuliskan implementasi kodemu minimal 15 karakter sebelum submit." };
    }
    const rubric = safeJsonParse<string[]>(quiz.evaluation_rubric_json, []);
    const checked = new Set(payload.checkedRubricIndices ?? []);
    const metCount = rubric.filter((_, idx) => checked.has(idx)).length;
    const percent = rubric.length > 0 ? Math.round((metCount / rubric.length) * 100) : 100;
    const passed = percent >= quiz.passing_score;

    const feedback = rubric.map((criterion, idx) => ({
      criterion,
      met: checked.has(idx),
    }));

    db.prepare(
      `INSERT INTO quiz_attempts (user_id, quiz_id, score, max_score, passed, submitted_payload_json, feedback_json)
       VALUES (?, ?, ?, 100, ?, ?, ?)`
    ).run(
      userId,
      quiz.id,
      percent,
      passed ? 1 : 0,
      JSON.stringify({ submittedCode: code.slice(0, 12000), checkedRubricIndices: Array.from(checked) }),
      JSON.stringify(feedback)
    );

    return {
      quizType: "coding_exercise" as const,
      score: percent,
      maxScore: 100,
      passed,
      feedback,
      solutionCode: quiz.solution_code,
    };
  }

  // Standard MCQ & short_answer deterministic server grading
  const questions = getQuizQuestions(quiz.id, true);
  if (questions.length === 0) {
    return { error: "Kuis ini belum memiliki soal." };
  }

  const submitted = payload.answers ?? {};
  let correctCount = 0;
  const feedback = questions.map((q) => {
    const userRaw = submitted[String(q.id)];
    let isCorrect = false;
    let correctDisplay = "";

    if (q.questionType === "mcq") {
      const selectedId = Number(userRaw);
      const correctOpt = q.answers.find((a) => a.isCorrect);
      correctDisplay = correctOpt?.answerText ?? "";
      isCorrect = Boolean(correctOpt && selectedId === correctOpt.id);
    } else {
      const normalized = String(userRaw ?? "").trim().toLowerCase();
      const validAnswers = q.answers.filter((a) => a.isCorrect);
      correctDisplay = validAnswers.map((a) => a.answerText).join(" / ");
      isCorrect = validAnswers.some((a) => a.answerText.trim().toLowerCase() === normalized);
    }

    if (isCorrect) correctCount += 1;

    return {
      questionId: q.id,
      prompt: q.prompt,
      isCorrect,
      userAnswer: String(userRaw ?? ""),
      correctAnswer: correctDisplay,
      explanation: q.explanation ?? "",
    };
  });

  const scorePercent = Math.round((correctCount / questions.length) * 100);
  const passed = scorePercent >= quiz.passing_score;

  db.prepare(
    `INSERT INTO quiz_attempts (user_id, quiz_id, score, max_score, passed, submitted_payload_json, feedback_json)
     VALUES (?, ?, ?, 100, ?, ?, ?)`
  ).run(
    userId,
    quiz.id,
    scorePercent,
    passed ? 1 : 0,
    JSON.stringify(submitted),
    JSON.stringify(feedback)
  );

  return {
    quizType: "quiz" as const,
    score: scorePercent,
    maxScore: 100,
    correctCount,
    totalQuestions: questions.length,
    passed,
    feedback,
  };
}

export function listProjects(userId?: number | null): ProjectItem[] {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT p.*, c.title AS course_title, c.slug AS course_slug
       FROM projects p
       JOIN courses c ON c.id = p.course_id
       WHERE p.status = 'published'
       ORDER BY p.id ASC`
    )
    .all() as Array<{
    id: number;
    course_id: number;
    course_title: string;
    course_slug: string;
    title: string;
    slug: string;
    difficulty: DifficultyLevel;
    problem_statement: string;
    requirements_json: string;
    architecture_notes: string;
    database_design_notes: string;
    milestones_json: string;
    expected_output: string;
    testing_guide: string;
    deployment_guide: string;
    portfolio_guide: string;
    stack_json: string;
    status: ContentStatus;
  }>;

  const subByProject = new Map<
    number,
    {
      repoUrl: string;
      demoUrl: string;
      completedMilestones: string[];
      reflectionNotes: string;
      status: string;
      updatedAt: string;
    }
  >();

  if (userId) {
    const sRows = db
      .prepare("SELECT * FROM project_submissions WHERE user_id = ?")
      .all(userId) as Array<{
      project_id: number;
      repo_url: string;
      demo_url: string;
      completed_milestones_json: string;
      reflection_notes: string;
      status: string;
      updated_at: string;
    }>;

    for (const s of sRows) {
      subByProject.set(s.project_id, {
        repoUrl: s.repo_url,
        demoUrl: s.demo_url,
        completedMilestones: safeJsonParse<string[]>(s.completed_milestones_json, []),
        reflectionNotes: s.reflection_notes,
        status: s.status,
        updatedAt: s.updated_at,
      });
    }
  }

  return rows.map((r) => ({
    id: r.id,
    courseId: r.course_id,
    courseTitle: r.course_title,
    courseSlug: r.course_slug,
    title: r.title,
    slug: r.slug,
    difficulty: r.difficulty,
    problemStatement: r.problem_statement,
    requirements: safeJsonParse<string[]>(r.requirements_json, []),
    architectureNotes: r.architecture_notes,
    databaseDesignNotes: r.database_design_notes,
    milestones: safeJsonParse<Array<{ id: string; title: string; tasks: string[] }>>(
      r.milestones_json,
      []
    ),
    expectedOutput: r.expected_output,
    testingGuide: r.testing_guide,
    deploymentGuide: r.deployment_guide,
    portfolioGuide: r.portfolio_guide,
    stack: safeJsonParse<string[]>(r.stack_json, []),
    status: r.status,
    submission: subByProject.get(r.id) ?? null,
  }));
}

export function upsertProjectSubmission(
  userId: number,
  projectId: number,
  input: {
    repoUrl?: string;
    demoUrl?: string;
    completedMilestones?: string[];
    reflectionNotes?: string;
    submitFinal?: boolean;
  }
): { ok: boolean; error?: string } {
  ensureSeeded();
  const db = getDb();
  const exists = db
    .prepare("SELECT id FROM projects WHERE id = ?")
    .get(projectId);
  if (!exists) return { ok: false, error: "Proyek tidak ditemukan." };

  const repoUrl = input.repoUrl?.trim() ? sanitizeUrl(input.repoUrl) : "";
  const demoUrl = input.demoUrl?.trim() ? sanitizeUrl(input.demoUrl) : "";
  if (input.repoUrl?.trim() && !repoUrl) {
    return { ok: false, error: "URL Repository harus berupa link https:// atau http:// yang valid." };
  }
  if (input.demoUrl?.trim() && !demoUrl) {
    return { ok: false, error: "URL Demo harus berupa link https:// atau http:// yang valid." };
  }

  const milestones = Array.isArray(input.completedMilestones)
    ? input.completedMilestones.map(String)
    : [];
  const status = input.submitFinal && repoUrl ? "submitted" : "in_progress";

  db.prepare(
    `INSERT INTO project_submissions
     (user_id, project_id, repo_url, demo_url, completed_milestones_json, reflection_notes, status, submitted_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
     ON CONFLICT(user_id, project_id)
     DO UPDATE SET repo_url = excluded.repo_url,
                   demo_url = excluded.demo_url,
                   completed_milestones_json = excluded.completed_milestones_json,
                   reflection_notes = excluded.reflection_notes,
                   status = excluded.status,
                   updated_at = datetime('now')`
  ).run(
    userId,
    projectId,
    repoUrl,
    demoUrl,
    JSON.stringify(milestones),
    (input.reflectionNotes ?? "").slice(0, 5000),
    status
  );

  return { ok: true };
}

// ==================== ADMIN & INSTRUCTOR CMS ====================

export function getAdminOverview() {
  ensureSeeded();
  const db = getDb();

  const courseCounts = db
    .prepare(
      `SELECT
         COUNT(*) as total,
         COUNT(CASE WHEN status = 'published' THEN 1 END) as published,
         COUNT(CASE WHEN status = 'draft' THEN 1 END) as draft,
         COUNT(CASE WHEN status = 'review' THEN 1 END) as review,
         COUNT(CASE WHEN status = 'archived' THEN 1 END) as archived
       FROM courses`
    )
    .get() as Record<string, number>;

  const lessonsTotal = (db.prepare("SELECT COUNT(*) as c FROM lessons").get() as { c: number }).c;
  const usersTotal = (db.prepare("SELECT COUNT(*) as c FROM users").get() as { c: number }).c;
  const enrollmentsTotal = (
    db.prepare("SELECT COUNT(*) as c FROM course_enrollments").get() as { c: number }
  ).c;
  const sourcesTotal = (
    db.prepare("SELECT COUNT(*) as c FROM source_references").get() as { c: number }
  ).c;
  const attemptsTotal = (
    db.prepare("SELECT COUNT(*) as c FROM quiz_attempts").get() as { c: number }
  ).c;
  const progressTotal = (
    db.prepare("SELECT COUNT(*) as c FROM lesson_progress WHERE completed = 1").get() as { c: number }
  ).c;

  return {
    courseCounts: {
      total: Number(courseCounts.total ?? 0),
      published: Number(courseCounts.published ?? 0),
      draft: Number(courseCounts.draft ?? 0),
      review: Number(courseCounts.review ?? 0),
      archived: Number(courseCounts.archived ?? 0),
    },
    lessonsTotal: Number(lessonsTotal),
    usersTotal: Number(usersTotal),
    enrollmentsTotal: Number(enrollmentsTotal),
    sourcesTotal: Number(sourcesTotal),
    attemptsTotal: Number(attemptsTotal),
    progressTotal: Number(progressTotal),
  };
}

export function createCourseAdmin(
  actorId: number,
  input: {
    categoryId: number;
    title: string;
    slug?: string;
    summary: string;
    description: string;
    difficulty: DifficultyLevel;
    estimatedMinutes?: number;
    stack?: string[];
    prerequisites?: string[];
    outcomes?: string[];
    finalProjectSummary?: string;
    status?: ContentStatus;
    contentOrigin?: ContentOrigin;
  }
): { id?: number; slug?: string; error?: string } {
  ensureSeeded();
  const db = getDb();
  const title = input.title.trim();
  if (title.length < 3) return { error: "Judul kursus minimal 3 karakter." };

  const slug = slugify(input.slug?.trim() || title);
  if (!slug) return { error: "Slug kursus tidak valid." };

  const existing = db.prepare("SELECT id FROM courses WHERE slug = ?").get(slug);
  if (existing) return { error: `Slug '${slug}' sudah digunakan kursus lain.` };

  const catExists = db.prepare("SELECT id FROM categories WHERE id = ?").get(input.categoryId);
  if (!catExists) return { error: "Kategori track tidak ditemukan." };

  const status: ContentStatus = input.status ?? "draft";
  const contentOrigin: ContentOrigin = input.contentOrigin ?? "ai_original_needs_review";
  const minutes = Math.max(10, Number(input.estimatedMinutes ?? 60));

  const res = db
    .prepare(
      `INSERT INTO courses
       (category_id, title, slug, summary, description, difficulty, estimated_minutes,
        prerequisites_json, outcomes_json, stack_json, final_project_summary, content_origin, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.categoryId,
      title,
      slug,
      input.summary.trim(),
      input.description.trim(),
      input.difficulty,
      minutes,
      JSON.stringify(input.prerequisites ?? []),
      JSON.stringify(input.outcomes ?? []),
      JSON.stringify(input.stack ?? []),
      (input.finalProjectSummary ?? "").trim(),
      contentOrigin,
      status,
      actorId
    );

  return { id: Number(res.lastInsertRowid), slug };
}

export function updateCourseAdmin(
  courseId: number,
  input: {
    title?: string;
    summary?: string;
    description?: string;
    categoryId?: number;
    difficulty?: DifficultyLevel;
    estimatedMinutes?: number;
    status?: ContentStatus;
    stack?: string[];
  }
): { ok: boolean; error?: string } {
  ensureSeeded();
  const db = getDb();
  const existing = db.prepare("SELECT * FROM courses WHERE id = ?").get(courseId) as
    | {
        title: string;
        summary: string;
        description: string;
        category_id: number;
        difficulty: string;
        estimated_minutes: number;
        status: string;
        stack_json: string;
      }
    | undefined;
  if (!existing) return { ok: false, error: "Kursus tidak ditemukan." };

  db.prepare(
    `UPDATE courses
     SET title = ?, summary = ?, description = ?, category_id = ?, difficulty = ?,
         estimated_minutes = ?, status = ?, stack_json = ?, updated_at = datetime('now')
     WHERE id = ?`
  ).run(
    input.title?.trim() ?? existing.title,
    input.summary?.trim() ?? existing.summary,
    input.description?.trim() ?? existing.description,
    input.categoryId ?? existing.category_id,
    input.difficulty ?? existing.difficulty,
    input.estimatedMinutes ?? existing.estimated_minutes,
    input.status ?? existing.status,
    input.stack ? JSON.stringify(input.stack) : existing.stack_json,
    courseId
  );

  return { ok: true };
}

export function deleteCourseAdmin(courseId: number): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db.prepare("DELETE FROM courses WHERE id = ?").run(courseId);
  return Number(res.changes) > 0;
}

export function listModulesWithLessonsAdmin(courseId?: number) {
  ensureSeeded();
  const db = getDb();
  const where = courseId ? "WHERE m.course_id = ?" : "";
  const params = courseId ? [courseId] : [];
  const mods = db
    .prepare(
      `SELECT m.id, m.course_id, c.title AS course_title, m.title, m.description, m.sort_order
       FROM modules m JOIN courses c ON c.id = m.course_id
       ${where}
       ORDER BY c.id ASC, m.sort_order ASC`
    )
    .all(...params) as Array<{
    id: number;
    course_id: number;
    course_title: string;
    title: string;
    description: string;
    sort_order: number;
  }>;

  const lessons = db
    .prepare(
      `SELECT l.id, l.module_id, l.title, l.slug, l.summary, l.estimated_minutes, l.status, l.is_preview, l.content_origin, l.sort_order
       FROM lessons l ORDER BY l.sort_order ASC, l.id ASC`
    )
    .all() as Array<{
    id: number;
    module_id: number;
    title: string;
    slug: string;
    summary: string;
    estimated_minutes: number;
    status: ContentStatus;
    is_preview: number;
    content_origin: ContentOrigin;
    sort_order: number;
  }>;

  const byMod = new Map<number, typeof lessons>();
  for (const l of lessons) {
    const arr = byMod.get(l.module_id) ?? [];
    arr.push(l);
    byMod.set(l.module_id, arr);
  }

  return mods.map((m) => ({
    id: m.id,
    courseId: m.course_id,
    courseTitle: m.course_title,
    title: m.title,
    description: m.description,
    sortOrder: m.sort_order,
    lessons: (byMod.get(m.id) ?? []).map((l) => ({
      id: l.id,
      moduleId: l.module_id,
      title: l.title,
      slug: l.slug,
      summary: l.summary,
      estimatedMinutes: l.estimated_minutes,
      status: l.status,
      isPreview: l.is_preview === 1,
      contentOrigin: l.content_origin,
      sortOrder: l.sort_order,
    })),
  }));
}

export function createModuleAdmin(input: {
  courseId: number;
  title: string;
  description?: string;
}): { id?: number; error?: string } {
  ensureSeeded();
  const db = getDb();
  if (!input.title.trim()) return { error: "Judul modul wajib diisi." };
  const c = db.prepare("SELECT id FROM courses WHERE id = ?").get(input.courseId);
  if (!c) return { error: "Kursus tidak ditemukan." };

  const maxOrder = (
    db
      .prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM modules WHERE course_id = ?")
      .get(input.courseId) as { m: number }
  ).m;

  const res = db
    .prepare("INSERT INTO modules (course_id, title, description, sort_order) VALUES (?, ?, ?, ?)")
    .run(input.courseId, input.title.trim(), (input.description ?? "").trim(), maxOrder + 1);
  return { id: Number(res.lastInsertRowid) };
}

export function createLessonAdmin(input: {
  moduleId: number;
  title: string;
  slug?: string;
  summary: string;
  estimatedMinutes?: number;
  isPreview?: boolean;
  status?: ContentStatus;
  contentOrigin?: ContentOrigin;
  content: Partial<LessonStructuredContent>;
  sourceReferenceId?: number | null;
}): { id?: number; slug?: string; error?: string } {
  ensureSeeded();
  const db = getDb();
  const title = input.title.trim();
  if (title.length < 3) return { error: "Judul lesson minimal 3 karakter." };

  const mod = db
    .prepare("SELECT id, course_id FROM modules WHERE id = ?")
    .get(input.moduleId) as { id: number; course_id: number } | undefined;
  if (!mod) return { error: "Modul tidak ditemukan." };

  const slug = slugify(input.slug?.trim() || title);
  const exists = db
    .prepare("SELECT id FROM lessons WHERE module_id = ? AND slug = ?")
    .get(input.moduleId, slug);
  if (exists) return { error: `Slug lesson '${slug}' sudah ada di modul ini.` };

  const maxOrder = (
    db
      .prepare("SELECT COALESCE(MAX(sort_order), 0) as m FROM lessons WHERE module_id = ?")
      .get(input.moduleId) as { m: number }
  ).m;

  const structured: LessonStructuredContent = {
    learningObjective: input.content.learningObjective?.trim() || `Memahami konsep inti ${title}.`,
    introduction: input.content.introduction?.trim() || input.summary.trim(),
    mainExplanation: input.content.mainExplanation?.trim() || input.summary.trim(),
    conceptBreakdown: input.content.conceptBreakdown ?? [],
    practicalExample: input.content.practicalExample?.trim() || "",
    codeExample: input.content.codeExample ?? {
      language: "typescript",
      filename: "example.ts",
      code: "// Tambahkan contoh kode di sini",
      explanation: "",
    },
    stepByStep: input.content.stepByStep ?? [],
    commonMistakes: input.content.commonMistakes ?? [],
    bestPractices: input.content.bestPractices ?? [],
    exercise: input.content.exercise ?? { prompt: "", hint: "", expectedOutcome: "" },
    summary: input.content.summary?.trim() || input.summary.trim(),
    furtherReading: input.content.furtherReading ?? [],
  };

  const res = db
    .prepare(
      `INSERT INTO lessons
       (module_id, title, slug, summary, content_json, estimated_minutes, is_preview, content_origin, sort_order, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      input.moduleId,
      title,
      slug,
      input.summary.trim(),
      JSON.stringify(structured),
      Math.max(5, Number(input.estimatedMinutes ?? 20)),
      input.isPreview ? 1 : 0,
      input.contentOrigin ?? "ai_original_needs_review",
      maxOrder + 1,
      input.status ?? "draft"
    );

  const lessonId = Number(res.lastInsertRowid);

  if (input.sourceReferenceId) {
    const src = db
      .prepare("SELECT * FROM source_references WHERE id = ?")
      .get(input.sourceReferenceId) as
      | { id: number; title: string; url: string; content_category: string; attribution: string }
      | undefined;
    if (src) {
      db.prepare(
        `INSERT INTO lesson_resources (lesson_id, source_reference_id, resource_type, title, resource_url, attribution)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(lessonId, src.id, src.content_category, src.title, src.url, src.attribution);
    }
  }

  return { id: lessonId, slug };
}

export function updateLessonStatusAdmin(lessonId: number, status: ContentStatus): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db
    .prepare("UPDATE lessons SET status = ?, updated_at = datetime('now') WHERE id = ?")
    .run(status, lessonId);
  return Number(res.changes) > 0;
}

export function deleteLessonAdmin(lessonId: number): boolean {
  ensureSeeded();
  const db = getDb();
  const res = db.prepare("DELETE FROM lessons WHERE id = ?").run(lessonId);
  return Number(res.changes) > 0;
}

export function createSourceReferenceAdmin(input: {
  title: string;
  publisher: string;
  url: string;
  technology: string;
  contentCategory: string;
  license: string;
  allowedUsage: string;
  attribution: string;
  verificationStatus?: SourceReferenceRecord["verificationStatus"];
}): { id?: number; error?: string } {
  ensureSeeded();
  const db = getDb();
  const cleanUrl = sanitizeUrl(input.url);
  if (!cleanUrl) return { error: "URL sumber tidak valid (wajib https:// atau http://)." };
  if (!input.title.trim() || !input.publisher.trim() || !input.license.trim()) {
    return { error: "Judul, publisher, dan lisensi wajib diisi." };
  }

  const existing = db.prepare("SELECT id FROM source_references WHERE url = ?").get(cleanUrl);
  if (existing) return { error: "URL sumber referensi sudah terdaftar." };

  const res = db
    .prepare(
      `INSERT INTO source_references
       (title, publisher, url, technology, content_category, license, allowed_usage, attribution, verification_status, date_accessed)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, date('now'))`
    )
    .run(
      input.title.trim(),
      input.publisher.trim(),
      cleanUrl,
      input.technology.trim() || "Web",
      input.contentCategory.trim() || "Official Documentation",
      input.license.trim(),
      input.allowedUsage.trim() || "External reference with attribution",
      input.attribution.trim() || `${input.title.trim()} — ${input.publisher.trim()}`,
      input.verificationStatus ?? "unverified"
    );

  return { id: Number(res.lastInsertRowid) };
}

export function createCategoryAdmin(input: {
  trackNumber: number;
  name: string;
  description: string;
  icon?: string;
}): { id?: number; error?: string } {
  ensureSeeded();
  const db = getDb();
  const slug = slugify(input.name);
  if (!slug) return { error: "Nama kategori tidak valid." };
  const exists = db.prepare("SELECT id FROM categories WHERE slug = ?").get(slug);
  if (exists) return { error: "Kategori dengan nama serupa sudah ada." };

  const res = db
    .prepare(
      `INSERT INTO categories (track_number, name, slug, description, icon, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    )
    .run(
      Math.max(1, Number(input.trackNumber || 14)),
      input.name.trim(),
      slug,
      input.description.trim(),
      input.icon?.trim() || "layers",
      Math.max(1, Number(input.trackNumber || 14))
    );
  return { id: Number(res.lastInsertRowid) };
}

export function listUsersAdmin() {
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT u.id, u.name, u.email, r.name AS role, u.daily_goal_minutes, u.created_at,
              (SELECT COUNT(*) FROM course_enrollments ce WHERE ce.user_id = u.id) AS enrolled_count,
              (SELECT COUNT(*) FROM lesson_progress lp WHERE lp.user_id = u.id AND lp.completed = 1) AS completed_lessons
       FROM users u
       JOIN roles r ON r.id = u.role_id
       ORDER BY u.id ASC`
    )
    .all() as Array<{
    id: number;
    name: string;
    email: string;
    role: RoleName;
    daily_goal_minutes: number;
    created_at: string;
    enrolled_count: number;
    completed_lessons: number;
  }>;

  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    email: r.email,
    role: r.role,
    dailyGoalMinutes: r.daily_goal_minutes,
    createdAt: r.created_at,
    enrolledCount: r.enrolled_count,
    completedLessons: r.completed_lessons,
  }));
}

export function updateUserRoleAdmin(targetUserId: number, roleName: RoleName): { ok: boolean; error?: string } {
  ensureSeeded();
  const db = getDb();
  const role = db.prepare("SELECT id FROM roles WHERE name = ?").get(roleName) as
    | { id: number }
    | undefined;
  if (!role) return { ok: false, error: "Role tidak valid." };

  const res = db
    .prepare("UPDATE users SET role_id = ?, updated_at = datetime('now') WHERE id = ?")
    .run(role.id, targetUserId);
  return { ok: Number(res.changes) > 0 };
}

export function createQuizAdmin(input: {
  courseId: number;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  passingScore?: number;
  questions: Array<{
    questionType: "mcq" | "short_answer";
    prompt: string;
    explanation: string;
    answers: Array<{ answerText: string; isCorrect: boolean }>;
  }>;
}): { id?: number; error?: string } {
  ensureSeeded();
  const db = getDb();
  const slug = slugify(input.title);
  if (!slug || input.title.trim().length < 3) return { error: "Judul kuis minimal 3 karakter." };
  const courseExists = db.prepare("SELECT id FROM courses WHERE id = ?").get(input.courseId);
  if (!courseExists) return { error: "Kursus tidak ditemukan." };
  if (db.prepare("SELECT id FROM quizzes WHERE slug = ?").get(slug)) {
    return { error: "Slug kuis sudah digunakan." };
  }

  db.exec("BEGIN");
  try {
    const qRes = db
      .prepare(
        `INSERT INTO quizzes (course_id, title, slug, description, difficulty, quiz_type, passing_score, status)
         VALUES (?, ?, ?, ?, ?, 'quiz', ?, 'published')`
      )
      .run(
        input.courseId,
        input.title.trim(),
        slug,
        input.description.trim(),
        input.difficulty,
        Math.min(100, Math.max(40, Number(input.passingScore ?? 70)))
      );
    const quizId = Number(qRes.lastInsertRowid);

    const insQ = db.prepare(
      `INSERT INTO questions (quiz_id, question_type, prompt, explanation, sort_order) VALUES (?, ?, ?, ?, ?)`
    );
    const insA = db.prepare(
      `INSERT INTO answers (question_id, answer_text, is_correct, sort_order) VALUES (?, ?, ?, ?)`
    );

    input.questions.forEach((item, idx) => {
      const qr = insQ.run(
        quizId,
        item.questionType,
        item.prompt.trim(),
        item.explanation.trim(),
        idx + 1
      );
      const questionId = Number(qr.lastInsertRowid);
      item.answers.forEach((ans, aIdx) => {
        insA.run(questionId, ans.answerText.trim(), ans.isCorrect ? 1 : 0, aIdx + 1);
      });
    });

    db.exec("COMMIT");
    return { id: quizId };
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}
