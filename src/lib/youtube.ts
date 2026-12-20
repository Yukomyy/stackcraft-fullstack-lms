export interface ParsedYouTube {
  videoId: string | null;
  playlistId: string | null;
  embedUrl: string | null;
  watchUrl: string | null;
  thumbnailUrl: string | null;
}

const VALID_ID = /^[a-zA-Z0-9_-]{6,64}$/;

export function parseYouTubeUrl(raw: string | null | undefined): ParsedYouTube {
  if (!raw) {
    return { videoId: null, playlistId: null, embedUrl: null, watchUrl: null, thumbnailUrl: null };
  }

  let parsed: URL;
  try {
    parsed = new URL(raw.trim());
  } catch {
    return { videoId: null, playlistId: null, embedUrl: null, watchUrl: null, thumbnailUrl: null };
  }

  const host = parsed.hostname.toLowerCase();
  const isYoutubeHost =
    host === "youtube.com" ||
    host === "www.youtube.com" ||
    host === "m.youtube.com" ||
    host === "youtu.be" ||
    host === "www.youtube-nocookie.com" ||
    host === "youtube-nocookie.com";

  if (!isYoutubeHost) {
    return { videoId: null, playlistId: null, embedUrl: null, watchUrl: null, thumbnailUrl: null };
  }

  let videoId: string | null = null;
  let playlistId: string | null = parsed.searchParams.get("list");

  if (host === "youtu.be") {
    videoId = parsed.pathname.split("/").filter(Boolean)[0] ?? null;
  } else if (parsed.pathname.startsWith("/watch")) {
    videoId = parsed.searchParams.get("v");
  } else if (parsed.pathname.startsWith("/embed/")) {
    videoId = parsed.pathname.split("/")[2] ?? null;
  } else if (parsed.pathname.startsWith("/shorts/")) {
    videoId = parsed.pathname.split("/")[2] ?? null;
  }

  if (videoId && !VALID_ID.test(videoId)) videoId = null;
  if (playlistId && !VALID_ID.test(playlistId)) playlistId = null;

  if (videoId) {
    const listParam = playlistId ? `?list=${encodeURIComponent(playlistId)}&rel=0` : "?rel=0";
    return {
      videoId,
      playlistId,
      embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}${listParam}`,
      watchUrl: `https://www.youtube.com/watch?v=${videoId}${playlistId ? `&list=${playlistId}` : ""}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  if (playlistId) {
    return {
      videoId: null,
      playlistId,
      embedUrl: `https://www.youtube-nocookie.com/embed/videoseries?list=${encodeURIComponent(playlistId)}`,
      watchUrl: `https://www.youtube.com/playlist?list=${playlistId}`,
      thumbnailUrl: null,
    };
  }

  return { videoId: null, playlistId: null, embedUrl: null, watchUrl: null, thumbnailUrl: null };
}
