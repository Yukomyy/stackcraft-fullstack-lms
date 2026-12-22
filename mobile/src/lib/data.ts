import { SEED_CATEGORIES, SEED_COURSES_PART_A } from "@/db/seed-courses-a";
import { SEED_COURSES_PART_B } from "@/db/seed-courses-b";
import { EXTRA_COURSE_MODULES, SEED_COURSES_PART_C } from "@/db/seed-courses-c";
import {
  SEED_LEARNING_PATHS,
  SEED_PROJECTS,
  SEED_QUIZZES,
} from "@/db/seed-practice-projects";
import { SEED_SOURCES } from "@/db/seed-sources";
import { getCourseRelevanceAudit, type RelevanceAuditInfo } from "@/db/relevance-audit";
import {
  getCourseYouTube,
  getLessonEnhancement,
  type CourseYouTubeMeta,
  type LessonEnhancement,
} from "@/db/youtube-catalog";
import { ULTIMATE_SEGMENTS } from "@/db/ultimate-courses";
import { TIPS_VAULT_ITEMS, TIP_CATEGORIES } from "@/db/tips-vault";
import { parseYouTubeUrl } from "@/lib/youtube";
import type { DifficultyLevel, LessonStructuredContent } from "@/types/lms";

export interface MobileLesson {
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  moduleTitle: string;
  moduleIndex: number;
  lessonOrder: number;
  content: LessonStructuredContent;
  sourceKeys: string[];
  youtubeUrl: string;
  videoEmbedUrl: string;
  youtubeTitle: string;
  youtubeChannel: string;
  youtubeDuration: string;
  enhancement: LessonEnhancement | null;
}

export interface MobileModule {
  title: string;
  description: string;
  lessons: MobileLesson[];
}

export interface MobileCourse {
  slug: string;
  categorySlug: string;
  categoryName: string;
  trackNumber: number;
  title: string;
  summary: string;
  description: string;
  difficulty: DifficultyLevel;
  prerequisites: string[];
  outcomes: string[];
  stack: string[];
  tags: string[];
  finalProjectSummary: string;
  estimatedMinutes: number;
  moduleCount: number;
  lessonCount: number;
  modules: MobileModule[];
  flatLessons: MobileLesson[];
  youtube: CourseYouTubeMeta | null;
  audit2026: RelevanceAuditInfo;
}

const catBySlug = new Map(SEED_CATEGORIES.map((c) => [c.slug, c]));

const rawCourses = [
  ...SEED_COURSES_PART_A,
  ...SEED_COURSES_PART_B,
  ...SEED_COURSES_PART_C,
].map((course) => {
  const extra = EXTRA_COURSE_MODULES[course.slug];
  return extra ? { ...course, modules: [...course.modules, ...extra] } : course;
});

export const MOBILE_COURSES: MobileCourse[] = rawCourses
  .map((c) => {
    const cat = catBySlug.get(c.categorySlug);
    const flatLessons: MobileLesson[] = [];
    let order = 0;

    const modules: MobileModule[] = c.modules.map((mod, mIdx) => {
      const lessons: MobileLesson[] = mod.lessons.map((les) => {
        order++;
        const enh = getLessonEnhancement(les.slug);
        const parsed = parseYouTubeUrl(enh?.youtubeUrl);
        const mLesson: MobileLesson = {
          slug: les.slug,
          title: les.title,
          summary: les.summary,
          estimatedMinutes: les.estimatedMinutes,
          moduleTitle: mod.title,
          moduleIndex: mIdx + 1,
          lessonOrder: order,
          content: les.content,
          sourceKeys: les.sourceKeys,
          youtubeUrl: parsed.watchUrl ?? enh?.youtubeUrl ?? "",
          videoEmbedUrl: parsed.embedUrl ?? "",
          youtubeTitle: enh?.youtubeTitle ?? les.title,
          youtubeChannel: enh?.youtubeChannel ?? "YouTube",
          youtubeDuration: enh?.youtubeDuration ?? `${les.estimatedMinutes} mnt`,
          enhancement: enh,
        };
        flatLessons.push(mLesson);
        return mLesson;
      });
      return { title: mod.title, description: mod.description, lessons };
    });

    const estimatedMinutes = flatLessons.reduce((sum, l) => sum + l.estimatedMinutes, 0);

    return {
      slug: c.slug,
      categorySlug: c.categorySlug,
      categoryName: cat?.name ?? c.categorySlug,
      trackNumber: cat?.trackNumber ?? 99,
      title: c.title,
      summary: c.summary,
      description: c.description,
      difficulty: c.difficulty,
      prerequisites: c.prerequisites,
      outcomes: c.outcomes,
      stack: c.stack,
      tags: c.tags,
      finalProjectSummary: c.finalProjectSummary,
      estimatedMinutes,
      moduleCount: modules.length,
      lessonCount: flatLessons.length,
      modules,
      flatLessons,
      youtube: getCourseYouTube(c.slug),
      audit2026: getCourseRelevanceAudit(c.slug),
    };
  })
  .sort((a, b) => a.trackNumber - b.trackNumber);

export const MOBILE_COURSE_BY_SLUG = new Map(MOBILE_COURSES.map((c) => [c.slug, c]));
export const MOBILE_TOTAL_LESSONS = MOBILE_COURSES.reduce((s, c) => s + c.lessonCount, 0);
export const MOBILE_CATEGORIES = SEED_CATEGORIES;
export const MOBILE_PATHS = SEED_LEARNING_PATHS;
export const MOBILE_QUIZZES = SEED_QUIZZES;
export const MOBILE_PROJECTS = SEED_PROJECTS;
export const MOBILE_SOURCES = SEED_SOURCES;
export const MOBILE_SOURCE_BY_KEY = new Map(SEED_SOURCES.map((s) => [s.key, s]));
export const MOBILE_ULTIMATE_SEGMENTS = ULTIMATE_SEGMENTS;
export const MOBILE_TIP_CATEGORIES = TIP_CATEGORIES;

// Relative asset paths (`./tips-vault/...`) work seamlessly inside Capacitor Android WebView & Vite
export const MOBILE_TIPS_VAULT = TIPS_VAULT_ITEMS.map((item) => ({
  ...item,
  imagePath: `.${item.imagePath}`,
}));
