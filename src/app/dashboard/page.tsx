import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getPlatformStats, getStudentDashboard, listCourses } from "@/lib/lms-service";
import { DashboardClient } from "@/components/DashboardClient";
import type { RoadmapCourseProgress } from "@/components/FullStackVisualRoadmap";

export const metadata: Metadata = {
  title: "Student Dashboard",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/dashboard");
  }
  const dashboardData = getStudentDashboard(user.id);
  const stats = getPlatformStats();
  const allCourses = listCourses({ pageSize: 50 }, user.id).items;
  const progressByCourse: Record<string, RoadmapCourseProgress> = {};
  for (const c of allCourses) {
    progressByCourse[c.slug] = {
      progressPercent: c.progressPercent ?? 0,
      completedLessons: c.completedLessons ?? 0,
      lessonCount: c.lessonCount,
      firstLessonSlug: c.firstLessonSlug ?? null,
    };
  }
  return (
    <DashboardClient
      user={user}
      data={dashboardData}
      progressByCourse={progressByCourse}
      totalLessons={stats.lessons}
    />
  );
}
