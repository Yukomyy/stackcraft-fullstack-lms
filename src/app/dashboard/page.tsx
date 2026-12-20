import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getStudentDashboard } from "@/lib/lms-service";
import { DashboardClient } from "@/components/DashboardClient";

export const metadata: Metadata = {
  title: "Student Dashboard",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/dashboard");
  }
  const dashboardData = getStudentDashboard(user.id);
  return <DashboardClient user={user} data={dashboardData} />;
}
