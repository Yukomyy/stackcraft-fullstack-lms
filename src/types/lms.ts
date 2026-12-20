import type { RelevanceAuditInfo, RelevanceStatus } from "@/db/relevance-audit";
export type { RelevanceAuditInfo, RelevanceStatus };

export type RoleName = "student" | "instructor" | "admin";
export type ContentStatus = "draft" | "review" | "published" | "archived";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type ContentOrigin =
  | "ai_original_needs_review"
  | "verified_official_doc"
  | "open_educational_resource"
  | "community_reviewed";

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: RoleName;
  bio: string;
  dailyGoalMinutes: number;
  activePathId: number | null;
  createdAt: string;
}

export interface CategoryRecord {
  id: number;
  trackNumber: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  sortOrder: number;
  courseCount?: number;
}

export interface LessonConceptItem {
  title: string;
  detail: string;
}

export interface LessonCodeExample {
  language: string;
  filename: string;
  code: string;
  explanation: string;
}

export interface LessonExerciseBlock {
  prompt: string;
  hint: string;
  expectedOutcome: string;
}

export interface LessonStructuredContent {
  learningObjective: string;
  introduction: string;
  mainExplanation: string;
  conceptBreakdown: LessonConceptItem[];
  practicalExample: string;
  codeExample: LessonCodeExample;
  stepByStep: string[];
  commonMistakes: string[];
  bestPractices: string[];
  exercise: LessonExerciseBlock;
  summary: string;
  furtherReading: Array<{ title: string; url: string; note: string }>;
}

export interface SourceReferenceRecord {
  id: number;
  title: string;
  publisher: string;
  url: string;
  technology: string;
  contentCategory: string;
  license: string;
  accessType: string;
  allowedUsage: string;
  attribution: string;
  verificationStatus: "verified" | "reference_only" | "original_draft" | "unverified";
  dateAccessed: string;
}

export interface LessonResourceRecord {
  id: number;
  lessonId: number;
  sourceReferenceId: number | null;
  resourceType: string;
  title: string;
  resourceUrl: string;
  attribution: string;
  license?: string;
  verificationStatus?: string;
}

export interface CourseCardItem {
  id: number;
  categoryId: number;
  categoryName: string;
  categorySlug: string;
  trackNumber: number;
  title: string;
  slug: string;
  summary: string;
  description: string;
  thumbnailStyle: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  stack: string[];
  tags: string[];
  moduleCount: number;
  lessonCount: number;
  youtubePlaylistUrl?: string;
  youtubePlaylistTitle?: string;
  youtubeChannel?: string;
  audit2026?: RelevanceAuditInfo;
  contentOrigin: ContentOrigin;
  status: ContentStatus;
  enrolled?: boolean;
  completedLessons?: number;
  progressPercent?: number;
  firstLessonSlug?: string | null;
}

export interface LessonNavItem {
  id: number;
  moduleId: number;
  title: string;
  slug: string;
  summary: string;
  estimatedMinutes: number;
  youtubeUrl?: string;
  youtubeTitle?: string;
  youtubeChannel?: string;
  youtubeDuration?: string;
  isPreview: boolean;
  sortOrder: number;
  status: ContentStatus;
  completed?: boolean;
}

export interface ModuleWithLessons {
  id: number;
  courseId: number;
  title: string;
  description: string;
  sortOrder: number;
  lessons: LessonNavItem[];
}

export interface CourseDetailItem extends CourseCardItem {
  prerequisites: string[];
  outcomes: string[];
  finalProjectSummary: string;
  modules: ModuleWithLessons[];
  resources: LessonResourceRecord[];
  quizCount: number;
  projectSlug: string | null;
}

export interface LearningPathSummary {
  id: number;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  targetRole: string;
  estimatedHours: number;
  difficulty: DifficultyLevel;
  status: ContentStatus;
  sortOrder: number;
  courseCount: number;
  courses?: CourseCardItem[];
}

export interface QuizQuestionView {
  id: number;
  questionType: "mcq" | "short_answer";
  prompt: string;
  codeSnippet: string | null;
  explanation?: string;
  sortOrder: number;
  answers: Array<{ id: number; answerText: string; isCorrect?: boolean }>;
}

export interface QuizItem {
  id: number;
  courseId: number;
  courseTitle: string;
  courseSlug: string;
  title: string;
  slug: string;
  description: string;
  difficulty: DifficultyLevel;
  quizType: "quiz" | "coding_exercise";
  starterCode: string | null;
  solutionCode: string | null;
  evaluationRubric: string[];
  passingScore: number;
  status: ContentStatus;
  questionCount: number;
  questions?: QuizQuestionView[];
  bestScore?: number | null;
  attemptCount?: number;
}

export interface ProjectItem {
  id: number;
  courseId: number;
  courseTitle: string;
  courseSlug: string;
  title: string;
  slug: string;
  difficulty: DifficultyLevel;
  problemStatement: string;
  requirements: string[];
  architectureNotes: string;
  databaseDesignNotes: string;
  milestones: Array<{ id: string; title: string; tasks: string[] }>;
  expectedOutput: string;
  testingGuide: string;
  deploymentGuide: string;
  portfolioGuide: string;
  stack: string[];
  status: ContentStatus;
  submission?: {
    repoUrl: string;
    demoUrl: string;
    completedMilestones: string[];
    reflectionNotes: string;
    status: string;
    updatedAt: string;
  } | null;
}
