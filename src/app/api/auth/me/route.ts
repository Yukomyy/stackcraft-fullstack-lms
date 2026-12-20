import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import { updateUserPreferences } from "@/lib/lms-service";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

export async function GET() {
  const user = await getCurrentUser();
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Autentikasi diperlukan." }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  updateUserPreferences(user.id, {
    dailyGoalMinutes:
      body.dailyGoalMinutes !== undefined ? Number(body.dailyGoalMinutes) : undefined,
    activePathId: body.activePathId !== undefined ? Number(body.activePathId) : undefined,
  });

  const updated = await getCurrentUser();
  return NextResponse.json({ user: updated });
}
