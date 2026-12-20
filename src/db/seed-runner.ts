import type { DatabaseSync } from "node:sqlite";
import { SEED_SOURCES } from "@/db/seed-sources";
import { SEED_CATEGORIES, SEED_COURSES_PART_A } from "@/db/seed-courses-a";
import { SEED_COURSES_PART_B } from "@/db/seed-courses-b";
import { EXTRA_COURSE_MODULES, SEED_COURSES_PART_C } from "@/db/seed-courses-c";
import {
  SEED_LEARNING_PATHS,
  SEED_PROJECTS,
  SEED_QUIZZES,
} from "@/db/seed-practice-projects";
import { getCourseYouTube, getLessonEnhancement } from "@/db/youtube-catalog";
import { parseYouTubeUrl } from "@/lib/youtube";
import { hashPassword, slugify } from "@/lib/security";

export function seedDatabase(
  db: DatabaseSync,
  options: { refreshYouTube?: boolean } = {}
): void {
  const refreshYouTube = Boolean(options.refreshYouTube);
  db.exec("BEGIN");
  try {
    // 1. Roles
    const insertRole = db.prepare(
      "INSERT OR IGNORE INTO roles (name, description) VALUES (?, ?)"
    );
    insertRole.run("student", "Pelajar yang dapat mengikuti kursus, menyimpan progress, catatan, bookmark, kuis, dan proyek.");
    insertRole.run("instructor", "Pengajar yang dapat menyusun dan meninjau kursus, modul, lesson, kuis, dan sumber referensi.");
    insertRole.run("admin", "Administrator penuh untuk manajemen kurikulum, pengguna, publikasi, dan impor konten.");

    const getRoleId = (name: string): number =>
      (db.prepare("SELECT id FROM roles WHERE name = ?").get(name) as { id: number }).id;

    // 2. Demo Users (real salted scrypt hashes, no secret bypasses)
    const insertUser = db.prepare(
      `INSERT OR IGNORE INTO users (role_id, name, email, password_hash, bio, daily_goal_minutes)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    insertUser.run(
      getRoleId("admin"),
      "Personal Fullstack Studio",
      "admin@stackcraft.local",
      hashPassword("Admin123!"),
      "Ruang belajar Fullstack mandiri 1–4 jam/hari (YouTube-first + Live Code Lab).",
      90
    );
    insertUser.run(
      getRoleId("instructor"),
      "Raka Pratama",
      "instructor@stackcraft.local",
      hashPassword("Instructor123!"),
      "Fullstack Software Architect & Curriculum Lead.",
      120
    );
    insertUser.run(
      getRoleId("student"),
      "Learner Mandiri",
      "student@stackcraft.local",
      hashPassword("Student123!"),
      "Belajar Fullstack Web Development mandiri 1–4 jam/hari.",
      90
    );

    const adminUser = db
      .prepare("SELECT id FROM users WHERE email = 'admin@stackcraft.local'")
      .get() as { id: number };
    const studentUser = db
      .prepare("SELECT id FROM users WHERE email = 'student@stackcraft.local'")
      .get() as { id: number };

    // 3. Verified Source References
    const sourceIdByKey = new Map<string, number>();
    const insertSource = db.prepare(
      `INSERT OR IGNORE INTO source_references
       (title, publisher, url, technology, content_category, license, access_type, allowed_usage, attribution, verification_status, date_accessed)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of SEED_SOURCES) {
      insertSource.run(
        s.title,
        s.publisher,
        s.url,
        s.technology,
        s.contentCategory,
        s.license,
        s.accessType,
        s.allowedUsage,
        s.attribution,
        s.verificationStatus,
        s.dateAccessed
      );
      const row = db
        .prepare("SELECT id FROM source_references WHERE url = ?")
        .get(s.url) as { id: number };
      sourceIdByKey.set(s.key, row.id);
    }

    // 4. Categories (13 Tracks)
    const categoryIdBySlug = new Map<string, number>();
    const insertCategory = db.prepare(
      `INSERT OR IGNORE INTO categories (track_number, name, slug, description, icon, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    for (const cat of SEED_CATEGORIES) {
      insertCategory.run(
        cat.trackNumber,
        cat.name,
        cat.slug,
        cat.description,
        cat.icon,
        cat.trackNumber
      );
      const row = db
        .prepare("SELECT id FROM categories WHERE slug = ?")
        .get(cat.slug) as { id: number };
      categoryIdBySlug.set(cat.slug, row.id);
    }

    // 5. Courses, Tags, Modules, Lessons, Lesson Resources
    const allCourses = [
      ...SEED_COURSES_PART_A,
      ...SEED_COURSES_PART_B,
      ...SEED_COURSES_PART_C,
    ].map((c) => {
      const extraMods = EXTRA_COURSE_MODULES[c.slug];
      return extraMods ? { ...c, modules: [...c.modules, ...extraMods] } : c;
    });
    const courseIdBySlug = new Map<string, number>();
    const firstLessonByCourseSlug = new Map<string, number>();

    const insertTag = db.prepare("INSERT OR IGNORE INTO tags (name, slug) VALUES (?, ?)");
    const getTag = db.prepare("SELECT id FROM tags WHERE slug = ?");
    const insertCourseTag = db.prepare(
      "INSERT OR IGNORE INTO course_tags (course_id, tag_id) VALUES (?, ?)"
    );
    const insertCourse = db.prepare(
      `INSERT OR IGNORE INTO courses
       (category_id, title, slug, summary, description, thumbnail_style, difficulty, estimated_minutes,
        prerequisites_json, outcomes_json, stack_json, final_project_summary,
        youtube_playlist_url, youtube_playlist_title, youtube_channel,
        content_origin, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ai_original_needs_review', 'published', ?)`
    );
    const updateCourseYt = db.prepare(
      refreshYouTube
        ? `UPDATE courses
           SET youtube_playlist_url = ?, youtube_playlist_title = ?, youtube_channel = ?
           WHERE slug = ?`
        : `UPDATE courses
           SET youtube_playlist_url = ?, youtube_playlist_title = ?, youtube_channel = ?
           WHERE slug = ? AND youtube_playlist_url = ''`
    );
    const insertModule = db.prepare(
      `INSERT INTO modules (course_id, title, description, sort_order) VALUES (?, ?, ?, ?)`
    );
    const insertLesson = db.prepare(
      `INSERT OR IGNORE INTO lessons
       (module_id, title, slug, summary, content_json, estimated_minutes,
        video_embed_url, youtube_url, youtube_title, youtube_channel, youtube_duration,
        is_preview, content_origin, sort_order, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'ai_original_needs_review', ?, 'published')`
    );
    const updateLessonYt = db.prepare(
      refreshYouTube
        ? `UPDATE lessons
           SET video_embed_url = ?, youtube_url = ?, youtube_title = ?, youtube_channel = ?, youtube_duration = ?
           WHERE slug = ?`
        : `UPDATE lessons
           SET video_embed_url = ?, youtube_url = ?, youtube_title = ?, youtube_channel = ?, youtube_duration = ?
           WHERE slug = ? AND (youtube_url = '' OR video_embed_url IS NULL)`
    );
    const insertLessonRes = db.prepare(
      `INSERT INTO lesson_resources (lesson_id, source_reference_id, resource_type, title, resource_url, attribution)
       VALUES (?, ?, ?, ?, ?, ?)`
    );

    for (const course of allCourses) {
      const catId = categoryIdBySlug.get(course.categorySlug);
      if (!catId) continue;

      const totalMinutes = course.modules.reduce(
        (sum, mod) =>
          sum + mod.lessons.reduce((lSum, les) => lSum + les.estimatedMinutes, 0),
        0
      );

      const ytCourse = getCourseYouTube(course.slug);
      insertCourse.run(
        catId,
        course.title,
        course.slug,
        course.summary,
        course.description,
        course.thumbnailStyle,
        course.difficulty,
        totalMinutes,
        JSON.stringify(course.prerequisites),
        JSON.stringify(course.outcomes),
        JSON.stringify(course.stack),
        course.finalProjectSummary,
        ytCourse?.playlistUrl ?? "",
        ytCourse?.playlistTitle ?? "",
        ytCourse?.channel ?? "",
        adminUser.id
      );
      if (ytCourse) {
        updateCourseYt.run(
          ytCourse.playlistUrl,
          ytCourse.playlistTitle,
          ytCourse.channel,
          course.slug
        );
      }

      const cRow = db
        .prepare("SELECT id FROM courses WHERE slug = ?")
        .get(course.slug) as { id: number };
      const courseId = cRow.id;
      courseIdBySlug.set(course.slug, courseId);

      // Keep total estimated_minutes synced when new modules/lessons are added
      db.prepare("UPDATE courses SET estimated_minutes = ? WHERE id = ?").run(
        totalMinutes,
        courseId
      );

      // Tags
      for (const tagName of course.tags) {
        const tSlug = slugify(tagName);
        insertTag.run(tagName, tSlug);
        const tRow = getTag.get(tSlug) as { id: number };
        insertCourseTag.run(courseId, tRow.id);
      }

      // Idempotently upsert every module & lesson so curriculum expansions apply safely
      course.modules.forEach((mod, mIdx) => {
        const existingMod = db
          .prepare("SELECT id FROM modules WHERE course_id = ? AND title = ?")
          .get(courseId, mod.title) as { id: number } | undefined;

        const moduleId = existingMod
          ? existingMod.id
          : Number(insertModule.run(courseId, mod.title, mod.description, mIdx + 1).lastInsertRowid);

        mod.lessons.forEach((les, lIdx) => {
          const enh = getLessonEnhancement(les.slug);
          const ytParsed = parseYouTubeUrl(enh?.youtubeUrl);
          const existingLes = db
            .prepare("SELECT id FROM lessons WHERE slug = ?")
            .get(les.slug) as { id: number } | undefined;

          if (!existingLes) {
            const lesRes = insertLesson.run(
              moduleId,
              les.title,
              les.slug,
              les.summary,
              JSON.stringify(les.content),
              les.estimatedMinutes,
              ytParsed.embedUrl,
              ytParsed.watchUrl ?? enh?.youtubeUrl ?? "",
              enh?.youtubeTitle ?? "",
              enh?.youtubeChannel ?? "",
              enh?.youtubeDuration ?? "",
              les.isPreview ? 1 : 0,
              lIdx + 1
            );
            const lessonId = Number(lesRes.lastInsertRowid);
            if (!firstLessonByCourseSlug.has(course.slug) && lessonId > 0) {
              firstLessonByCourseSlug.set(course.slug, lessonId);
            }

            // Link verified source references
            for (const sKey of les.sourceKeys) {
              const sObj = SEED_SOURCES.find((item) => item.key === sKey);
              const sId = sourceIdByKey.get(sKey) ?? null;
              if (sObj && lessonId > 0) {
                insertLessonRes.run(
                  lessonId,
                  sId,
                  sObj.contentCategory,
                  sObj.title,
                  sObj.url,
                  sObj.attribution
                );
              }
            }
          } else {
            if (!firstLessonByCourseSlug.has(course.slug)) {
              firstLessonByCourseSlug.set(course.slug, existingLes.id);
            }
            if (enh) {
              updateLessonYt.run(
                ytParsed.embedUrl,
                ytParsed.watchUrl ?? enh.youtubeUrl,
                enh.youtubeTitle,
                enh.youtubeChannel,
                enh.youtubeDuration,
                les.slug
              );
            }
          }
        });
      });
    }

    // 6. Learning Paths
    const insertPath = db.prepare(
      `INSERT OR IGNORE INTO learning_paths
       (title, slug, tagline, description, target_role, estimated_hours, difficulty, status, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'published', ?)`
    );
    const insertPathCourse = db.prepare(
      `INSERT OR IGNORE INTO learning_path_courses (learning_path_id, course_id, sort_order)
       VALUES (?, ?, ?)`
    );

    SEED_LEARNING_PATHS.forEach((lp, idx) => {
      insertPath.run(
        lp.title,
        lp.slug,
        lp.tagline,
        lp.description,
        lp.targetRole,
        lp.estimatedHours,
        lp.difficulty,
        idx + 1
      );
      const lpRow = db
        .prepare("SELECT id FROM learning_paths WHERE slug = ?")
        .get(lp.slug) as { id: number };

      lp.courseSlugs.forEach((cSlug, cIdx) => {
        const cId = courseIdBySlug.get(cSlug);
        if (cId) {
          db.prepare(
            `INSERT INTO learning_path_courses (learning_path_id, course_id, sort_order)
             VALUES (?, ?, ?)
             ON CONFLICT(learning_path_id, course_id) DO UPDATE SET sort_order = excluded.sort_order`
          ).run(lpRow.id, cId, cIdx + 1);
        }
      });
    });

    // Set default active learning path for demo student
    const firstPath = db
      .prepare("SELECT id FROM learning_paths ORDER BY sort_order ASC LIMIT 1")
      .get() as { id: number } | undefined;
    if (firstPath) {
      db.prepare("UPDATE users SET active_path_id = ? WHERE id IN (?, ?) AND active_path_id IS NULL").run(
        firstPath.id,
        studentUser.id,
        adminUser.id
      );
    }

    // 7. Quizzes & Coding Exercises
    const insertQuiz = db.prepare(
      `INSERT OR IGNORE INTO quizzes
       (course_id, title, slug, description, difficulty, quiz_type, starter_code, solution_code, evaluation_rubric_json, passing_score, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')`
    );
    const insertQuestion = db.prepare(
      `INSERT INTO questions (quiz_id, question_type, prompt, code_snippet, explanation, sort_order)
       VALUES (?, ?, ?, ?, ?, ?)`
    );
    const insertAnswer = db.prepare(
      `INSERT INTO answers (question_id, answer_text, is_correct, sort_order)
       VALUES (?, ?, ?, ?)`
    );

    for (const q of SEED_QUIZZES) {
      const cId = courseIdBySlug.get(q.courseSlug);
      if (!cId) continue;

      const existingQuiz = db
        .prepare("SELECT id FROM quizzes WHERE slug = ?")
        .get(q.slug) as { id: number } | undefined;
      if (existingQuiz) continue;

      const qRes = insertQuiz.run(
        cId,
        q.title,
        q.slug,
        q.description,
        q.difficulty,
        q.quizType,
        q.starterCode ?? null,
        q.solutionCode ?? null,
        JSON.stringify(q.evaluationRubric ?? []),
        q.passingScore
      );
      const quizId = Number(qRes.lastInsertRowid);

      q.questions.forEach((question, qIdx) => {
        const quesRes = insertQuestion.run(
          quizId,
          question.questionType,
          question.prompt,
          question.codeSnippet ?? null,
          question.explanation,
          qIdx + 1
        );
        const questionId = Number(quesRes.lastInsertRowid);
        question.answers.forEach((ans, aIdx) => {
          insertAnswer.run(questionId, ans.answerText, ans.isCorrect ? 1 : 0, aIdx + 1);
        });
      });
    }

    // 8. Projects
    const insertProject = db.prepare(
      `INSERT OR IGNORE INTO projects
       (course_id, title, slug, difficulty, problem_statement, requirements_json, architecture_notes,
        database_design_notes, milestones_json, expected_output, testing_guide, deployment_guide, portfolio_guide, stack_json, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'published')`
    );

    for (const p of SEED_PROJECTS) {
      const cId = courseIdBySlug.get(p.courseSlug);
      if (!cId) continue;
      insertProject.run(
        cId,
        p.title,
        p.slug,
        p.difficulty,
        p.problemStatement,
        JSON.stringify(p.requirements),
        p.architectureNotes,
        p.databaseDesignNotes,
        JSON.stringify(p.milestones),
        p.expectedOutput,
        p.testingGuide,
        p.deploymentGuide,
        p.portfolioGuide,
        JSON.stringify(p.stack)
      );
    }

    // 9. Seed realistic starter state for demo student (1–4h/day learner)
    const starterCourse1 = courseIdBySlug.get("fundamental-ilmu-komputer-web");
    const starterCourse2 = courseIdBySlug.get("html-semantik-modern-css-tailwind");
    const starterLesson1 = firstLessonByCourseSlug.get("fundamental-ilmu-komputer-web");

    for (const targetUid of [studentUser.id, adminUser.id]) {
      if (starterCourse1 && starterCourse2) {
        db.prepare(
          "INSERT OR IGNORE INTO course_enrollments (user_id, course_id) VALUES (?, ?)"
        ).run(targetUid, starterCourse1);
        db.prepare(
          "INSERT OR IGNORE INTO course_enrollments (user_id, course_id) VALUES (?, ?)"
        ).run(targetUid, starterCourse2);
      }

      if (starterCourse1 && starterLesson1) {
        db.prepare(
          `INSERT OR IGNORE INTO lesson_progress (user_id, lesson_id, course_id, completed, completed_at)
           VALUES (?, ?, ?, 1, datetime('now'))`
        ).run(targetUid, starterLesson1, starterCourse1);

        db.prepare(
          `INSERT OR IGNORE INTO bookmarks (user_id, lesson_id, course_id) VALUES (?, ?, ?)`
        ).run(targetUid, starterLesson1, starterCourse1);

        db.prepare(
          `INSERT OR IGNORE INTO notes (user_id, lesson_id, course_id, content) VALUES (?, ?, ?, ?)`
        ).run(
          targetUid,
          starterLesson1,
          starterCourse1,
          "Ringkasan sesi 1 jam:\n- 401 = belum login, 403 = tidak punya akses.\n- Jangan pakai GET untuk mutasi data.\n- Besok lanjut video Flexbox WPU + praktik live code."
        );
      }

      const goalCount = (
        db
          .prepare("SELECT COUNT(*) as count FROM learning_goals WHERE user_id = ?")
          .get(targetUid) as { count: number }
      ).count;
      if (goalCount === 0) {
        const insertGoal = db.prepare(
          "INSERT INTO learning_goals (user_id, title, target_date, completed) VALUES (?, ?, ?, ?)"
        );
        insertGoal.run(
          targetUid,
          "Tonton 1 video YouTube WPU/PZN + praktik Live Code 1 jam hari ini",
          "2026-12-27",
          0
        );
        insertGoal.run(
          targetUid,
          "Bangun mini-project Responsive Portfolio di Project Lab akhir bulan",
          "2027-01-10",
          0
        );
      }
    }

    db.exec("COMMIT");
  } catch (err) {
    db.exec("ROLLBACK");
    throw err;
  }
}
