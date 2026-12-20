import { notFound } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getLessonWorkspaceData } from "@/lib/lms-service";
import { LearningWorkspace } from "@/components/LearningWorkspace";

export default async function LearnLessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const user = await getCurrentUser();
  const data = getLessonWorkspaceData(courseSlug, lessonSlug, user?.id);

  if (!data) notFound();

  return (
    <LearningWorkspace
      course={data.course}
      courseSecondaryPlaylists={data.courseSecondaryPlaylists}
      lesson={data.lesson}
      resources={data.resources}
      prevLesson={data.prevLesson}
      nextLesson={data.nextLesson}
      initialBookmarked={data.isBookmarked}
      initialNoteContent={data.noteContent}
      lessonIndex={data.lessonIndex}
      totalLessons={data.totalLessons}
    />
  );
}
