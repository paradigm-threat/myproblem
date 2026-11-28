/**
 * Twin Bunny writers notify Clevertree chat-host so pub1 inbox-index stays complete.
 * Failures are soft — Bunny object already landed; batch can still scrape markers.
 */

const DEFAULT_HOST =
  process.env.CLEVERTREE_CHAT_API?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_CHAT_API_BASE?.replace(/\/$/, "") ||
  "https://api.clevertree.chat";

export async function notifyHostInboxIndex(record: {
  object_id: string;
  source_user: string;
  kind?: string;
  url?: string;
  urls?: string[];
  path?: string;
  paths?: string[];
  sha256?: string;
  content_hash?: string;
  mime?: string;
  filename?: string;
  bytes?: number;
  meta?: Record<string, unknown>;
}): Promise<{ ok: boolean; error?: string }> {
  const object_id = (record.object_id || "").trim();
  const source_user = (record.source_user || "").trim();
  if (!object_id || !source_user) {
    return { ok: false, error: "missing_ids" };
  }
  try {
    const res = await fetch(`${DEFAULT_HOST}/api/inbox/index`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        object_id,
        source_user,
        kind: record.kind || "chat",
        status: "pending",
        url: record.url,
        urls: record.urls,
        path: record.path,
        paths: record.paths,
        sha256: record.sha256,
        content_hash: record.content_hash || record.sha256,
        mime: record.mime,
        filename: record.filename,
        bytes: record.bytes,
        meta: record.meta || {},
      }),
      // Host index is best-effort; don't hang the upload response.
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      return { ok: false, error: data.error || `http_${res.status}` };
    }
    return { ok: true };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "notify_failed",
    };
  }
}
