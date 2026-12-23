import { BedahCourseWorkspace } from "@/components/BedahCourseWorkspace";

export const metadata = {
  title: "Bedah Full Course — 50+ Hours React.js 19 Monster Class | StackCraft",
  description:
    "Bedah lengkap 6 Modul & 24 Bab asli video 50+ Hours React.js 19 Monster Class (HuXn WebDev) lengkap dengan timestamp YouTube, penjelasan Bahasa Indonesia, audit 2026, dan Live Code Workbench.",
};

export default async function BedahFullCoursePage({
  searchParams,
}: {
  searchParams: Promise<{ bab?: string }>;
}) {
  const params = await searchParams;
  return <BedahCourseWorkspace initialSlug={params.bab} />;
}
