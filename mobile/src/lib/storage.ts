export interface CustomYoutubeOverride {
  url: string;
  embedUrl: string;
  title: string;
  channel: string;
}

export interface CustomUltimateItem {
  id: string;
  segmentId: string;
  title: string;
  channel: string;
  url: string;
  summary: string;
}

export interface LastVisitedLesson {
  courseSlug: string;
  lessonSlug: string;
  courseTitle: string;
  lessonTitle: string;
}

export interface MobileUserState {
  completedLessons: Record<string, boolean>;
  bookmarks: Record<string, boolean>;
  notes: Record<string, string>;
  customYoutube: Record<string, CustomYoutubeOverride>;
  ultimateDone: Record<string, boolean>;
  ultimateCustom: CustomUltimateItem[];
  tipFavorites: Record<string, boolean>;
  quizBestScores: Record<string, number>;
  projectMilestones: Record<string, string[]>;
  lastVisited: LastVisitedLesson | null;
  dailyGoalMinutes: number;
  theme: "light" | "dark";
  textScale: "normal" | "large" | "xlarge";
}

const STORAGE_KEY = "stackcraft_android_state_v1";

export const DEFAULT_STATE: MobileUserState = {
  completedLessons: {},
  bookmarks: {},
  notes: {},
  customYoutube: {},
  ultimateDone: {},
  ultimateCustom: [],
  tipFavorites: {},
  quizBestScores: {},
  projectMilestones: {},
  lastVisited: {
    courseSlug: "fundamental-ilmu-komputer-web",
    lessonSlug: "siklus-client-server-dns-http",
    courseTitle: "Fundamental Ilmu Komputer & Cara Kerja Web",
    lessonTitle: "Siklus Client-Server, DNS, dan HTTP/HTTPS",
  },
  dailyGoalMinutes: 120,
  theme: "light",
  textScale: "normal",
};

export function loadUserState(): MobileUserState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<MobileUserState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedLessons: { ...DEFAULT_STATE.completedLessons, ...(parsed.completedLessons ?? {}) },
      bookmarks: { ...DEFAULT_STATE.bookmarks, ...(parsed.bookmarks ?? {}) },
      notes: { ...DEFAULT_STATE.notes, ...(parsed.notes ?? {}) },
      customYoutube: { ...DEFAULT_STATE.customYoutube, ...(parsed.customYoutube ?? {}) },
      ultimateDone: { ...DEFAULT_STATE.ultimateDone, ...(parsed.ultimateDone ?? {}) },
      ultimateCustom: Array.isArray(parsed.ultimateCustom) ? parsed.ultimateCustom : [],
      tipFavorites: { ...DEFAULT_STATE.tipFavorites, ...(parsed.tipFavorites ?? {}) },
      quizBestScores: { ...DEFAULT_STATE.quizBestScores, ...(parsed.quizBestScores ?? {}) },
      projectMilestones: { ...DEFAULT_STATE.projectMilestones, ...(parsed.projectMilestones ?? {}) },
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveUserState(state: MobileUserState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function exportUserStateJson(state: MobileUserState): string {
  return JSON.stringify(
    {
      app: "StackCraft Android Studio",
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2
  );
}

export function parseImportedState(raw: string): MobileUserState | null {
  try {
    const obj = JSON.parse(raw);
    const candidate = obj?.state ?? obj;
    if (!candidate || typeof candidate !== "object") return null;
    return {
      ...DEFAULT_STATE,
      ...candidate,
    };
  } catch {
    return null;
  }
}
