import { NextResponse } from "next/server";
import { ensureSeeded, getDb } from "@/db/client";
import { parseYouTubeUrl } from "@/lib/youtube";
import { verifySameOrigin } from "@/lib/security";

export const runtime = "nodejs";

/**
 * Allows the personal studio learner to attach or swap a YouTube video URL on any lesson directly.
 */
export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak valid." }, { status: 403 });
  }
  ensureSeeded();
  const db = getDb();

  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const lessonId = Number(body.lessonId);
  const rawUrl = String(body.youtubeUrl ?? "").trim();
  const title = String(body.youtubeTitle ?? "").trim();
  const channel = String(body.youtubeChannel ?? "").trim();

  if (!Number.isInteger(lessonId) || lessonId <= 0) {
    return NextResponse.json({ error: "lessonId tidak valid." }, { status: 400 });
  }

  const parsed = parseYouTubeUrl(rawUrl);
  if (!parsed.embedUrl || !parsed.watchUrl) {
    return NextResponse.json(
      { error: "Masukkan link YouTube yang valid (youtube.com/watch?v=... atau youtu.be/...)." },
      { status: 400 }
    );
  }

  const res = db
    .prepare(
      `UPDATE lessons
       SET video_embed_url = ?,
           youtube_url = ?,
           youtube_title = COALESCE(NULLIF(?, ''), youtube_title),
           youtube_channel = COALESCE(NULLIF(?, ''), youtube_channel),
           updated_at = datetime('now')
       WHERE id = ?`
    )
    .run(parsed.embedUrl, parsed.watchUrl, title, channel, lessonId);

  if (Number(res.changes) === 0) {
    return NextResponse.json({ error: "Lesson tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    embedUrl: parsed.embedUrl,
    watchUrl: parsed.watchUrl,
    youtubeTitle: title || undefined,
    youtubeChannel: channel || undefined,
  });
}
