import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { listCourses, recordSearchHistory } from "@/lib/lms-service";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const user = await getCurrentUser();
  const { searchParams } = new URL(request.url);

  const q = searchParams.get("q") ?? "";
  if (user && q.trim().length >= 2) {
    recordSearchHistory(user.id, q);
  }

  const data = listCourses(
    {
      q,
      category: searchParams.get("category") ?? "all",
      tech: searchParams.get("tech") ?? "all",
      difficulty: searchParams.get("difficulty") ?? "all",
      duration: searchParams.get("duration") ?? "all",
      sort: searchParams.get("sort") ?? "recommended",
      page: Number(searchParams.get("page") ?? 1),
      pageSize: Number(searchParams.get("pageSize") ?? 9),
    },
    user?.id ?? null
  );

  return NextResponse.json(data);
}
