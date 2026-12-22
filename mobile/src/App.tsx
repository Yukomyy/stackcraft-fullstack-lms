import { useCallback, useEffect, useState } from "react";
import { App as CapApp } from "@capacitor/app";
import {
  Code2,
  GraduationCap,
  Lightbulb,
  Map as MapIcon,
  Moon,
  PlaySquare,
  Sun,
  Type,
} from "lucide-react";
import {
  loadUserState,
  saveUserState,
  type MobileUserState,
} from "@mobile/lib/storage";
import { MOBILE_COURSE_BY_SLUG } from "@mobile/lib/data";
import { MobileRoadmapTab } from "@mobile/components/MobileRoadmapTab";
import { MobileCoursesTab } from "@mobile/components/MobileCoursesTab";
import { MobileUltimateTab } from "@mobile/components/MobileUltimateTab";
import { MobileTipsTab } from "@mobile/components/MobileTipsTab";
import { MobileLabTab } from "@mobile/components/MobileLabTab";

type TabId = "roadmap" | "courses" | "ultimate" | "tips" | "lab";

interface RouteView {
  tab: TabId;
  courseSlug: string | null;
  lessonSlug: string | null;
}

export function App() {
  const [state, setState] = useState<MobileUserState>(() => loadUserState());
  const [history, setHistory] = useState<RouteView[]>([
    { tab: "roadmap", courseSlug: null, lessonSlug: null },
  ]);

  const current = history[history.length - 1];

  const updateState = useCallback((updater: (prev: MobileUserState) => MobileUserState) => {
    setState((prev) => {
      const next = updater(prev);
      saveUserState(next);
      return next;
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.setAttribute("data-text-scale", state.textScale);
  }, [state.theme, state.textScale]);

  const pushView = useCallback((view: RouteView) => {
    setHistory((prev) => [...prev.slice(-20), view]);
    window.scrollTo({ top: 0 });
  }, []);

  const navigateTab = useCallback(
    (tab: TabId) => {
      pushView({ tab, courseSlug: null, lessonSlug: null });
    },
    [pushView]
  );

  const openCourse = useCallback(
    (courseSlug: string) => {
      pushView({ tab: "courses", courseSlug, lessonSlug: null });
    },
    [pushView]
  );

  const openLesson = useCallback(
    (courseSlug: string, lessonSlug: string) => {
      const course = MOBILE_COURSE_BY_SLUG.get(courseSlug);
      const lesson = course?.flatLessons.find((l) => l.slug === lessonSlug);
      if (course && lesson) {
        updateState((prev) => ({
          ...prev,
          lastVisited: {
            courseSlug,
            lessonSlug,
            courseTitle: course.title,
            lessonTitle: lesson.title,
          },
        }));
      }
      pushView({ tab: "courses", courseSlug, lessonSlug });
    },
    [pushView, updateState]
  );

  // Android Hardware Back Button handling via Capacitor App plugin
  useEffect(() => {
    const listenerPromise = CapApp.addListener("backButton", () => {
      setHistory((prev) => {
        if (prev.length > 1) {
          window.scrollTo({ top: 0 });
          return prev.slice(0, -1);
        }
        void CapApp.exitApp();
        return prev;
      });
    });

    return () => {
      void listenerPromise.then((handle) => handle.remove());
    };
  }, []);

  function toggleTheme() {
    updateState((prev) => ({ ...prev, theme: prev.theme === "light" ? "dark" : "light" }));
  }

  function cycleTextScale() {
    const order: Array<"normal" | "large" | "xlarge"> = ["normal", "large", "xlarge"];
    updateState((prev) => ({
      ...prev,
      textScale: order[(order.indexOf(prev.textScale) + 1) % order.length],
    }));
  }

  const scaleLabel = state.textScale === "normal" ? "A" : state.textScale === "large" ? "A+" : "A++";

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: "var(--bg-canvas)" }}>
      {/* Clean Sticky Mobile Top App Bar */}
      <header
        className="sticky top-0 z-40 border-b safe-top"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between px-4">
          <button
            type="button"
            onClick={() => navigateTab("roadmap")}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-xl font-mono text-xs font-extrabold"
              style={{
                backgroundColor: "var(--accent-primary)",
                color: "var(--accent-primary-fg)",
              }}
            >
              FS
            </span>
            <div className="leading-tight">
              <div className="text-sm font-extrabold" style={{ color: "var(--fg-primary)" }}>
                StackCraft
              </div>
              <div className="text-[10px] font-medium" style={{ color: "var(--fg-muted)" }}>
                Fullstack Studio · 70 Lab
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={cycleTextScale}
              className="inline-flex h-9 items-center gap-1 rounded-xl border px-2.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
                color: "var(--fg-primary)",
              }}
              aria-label="Ubah ukuran huruf"
            >
              <Type className="h-3.5 w-3.5" style={{ color: "var(--accent-primary)" }} />
              <span>{scaleLabel}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border cursor-pointer"
              style={{
                backgroundColor: "var(--bg-canvas)",
                borderColor: "var(--border-subtle)",
                color: "var(--fg-primary)",
              }}
              aria-label="Ganti tema terang/gelap"
            >
              {state.theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Main Content */}
      <main className="mx-auto w-full max-w-2xl flex-1 px-3.5 pt-4 pb-24">
        {current.tab === "roadmap" && (
          <MobileRoadmapTab
            state={state}
            onOpenLesson={openLesson}
            onNavigateTab={navigateTab}
            onUpdateState={updateState}
          />
        )}
        {current.tab === "courses" && (
          <MobileCoursesTab
            state={state}
            selectedCourseSlug={current.courseSlug}
            selectedLessonSlug={current.lessonSlug}
            onSelectCourse={openCourse}
            onOpenLesson={openLesson}
            onBackToCatalog={() => navigateTab("courses")}
            onUpdateState={updateState}
          />
        )}
        {current.tab === "ultimate" && (
          <MobileUltimateTab state={state} onUpdateState={updateState} />
        )}
        {current.tab === "tips" && <MobileTipsTab state={state} onUpdateState={updateState} />}
        {current.tab === "lab" && <MobileLabTab state={state} onUpdateState={updateState} />}
      </main>

      {/* Android-Native 5-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-0 bottom-0 z-40 border-t safe-bottom"
        style={{ backgroundColor: "var(--bg-surface)", borderColor: "var(--border-subtle)" }}
      >
        <div className="mx-auto grid max-w-2xl grid-cols-5 px-1.5 pt-1.5 pb-1">
          {(
            [
              { id: "roadmap", label: "Roadmap", icon: MapIcon },
              { id: "courses", label: "Materi", icon: GraduationCap },
              { id: "ultimate", label: "Ultimate", icon: PlaySquare },
              { id: "tips", label: "Tips 50", icon: Lightbulb },
              { id: "lab", label: "Lab & Kuis", icon: Code2 },
            ] as const
          ).map((item) => {
            const active = current.tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTab(item.id)}
                className="flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-bold cursor-pointer transition-colors"
                style={
                  active
                    ? {
                        backgroundColor: "var(--accent-primary-soft)",
                        color: "var(--accent-primary)",
                      }
                    : { color: "var(--fg-muted)" }
                }
              >
                <item.icon className="h-5 w-5" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
