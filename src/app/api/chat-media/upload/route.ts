import { NextResponse } from "next/server";
import { resolveChannel, normalizeChannelSlug } from "@/lib/chat/channels";
import {
  deriveSourceUser,
  formatInboxMarker,
  putInboxObject,
} from "@/lib/inbox/bunny";
import { notifyHostInboxIndex } from "@/lib/inbox/notifyHost";

const MAX_BYTES = 40 * 1024 * 1024;

/**
 * Server-side Bunny inbox upload for public-room speak/video.
 * Path: inbox/chat/{source_user}/{object_id}/…
 * Key never leaves the server.
 */
export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "expected_multipart" }, { status: 400 });
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "missing_file" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "file_too_large" }, { status: 413 });
  }

  const channelSlug = normalizeChannelSlug(String(form.get("channel") || ""));
  const ch = resolveChannel(channelSlug);
  const kind = String(form.get("kind") || "file").slice(0, 32);
  const visitor = String(
    form.get("visitor") || req.headers.get("x-visitor-id") || "",
  ).trim();
  const objectId = String(form.get("object_id") || "").trim();

  const buf = Buffer.from(await file.arrayBuffer());
  const sourceUser = deriveSourceUser({ visitor, kind: "chat" });

  const result = await putInboxObject({
    data: buf,
    filename: file.name || `upload.${kind}`,
    contentType: file.type || "application/octet-stream",
    kind: "chat",
    sourceUser,
    objectId: objectId || undefined,
  });

  if (!result.ok) {
    const status =
      result.error === "file_too_large"
        ? 413
        : result.error === "bunny_not_configured"
          ? 503
          : result.error.startsWith("bunny_upload")
            ? 502
            : 400;
    return NextResponse.json(
      {
        error: result.error,
        message:
          result.error === "bunny_not_configured"
            ? "Set BUNNY_STORAGE_API_KEY on the server to upload speak/video notes."
            : undefined,
      },
      { status },
    );
  }

  const marker = formatInboxMarker({
    objectId: result.object_id,
    url: result.url,
    kind: "chat",
    sourceUser: result.source_user,
  });

  void notifyHostInboxIndex({
    object_id: result.object_id,
    source_user: result.source_user,
    kind: "chat",
    url: result.url,
    urls: result.urls,
    path: result.path,
    paths: result.paths,
    sha256: result.sha256,
    mime: result.mime,
    filename: file.name || `upload.${kind}`,
    bytes: buf.byteLength,
    meta: { channel: ch.ircChannel, declared_kind: kind },
  });

  return NextResponse.json({
    ok: true,
    url: result.url,
    path: result.path,
    paths: result.paths,
    urls: result.urls,
    sha256: result.sha256,
    kind,
    channel: ch.ircChannel,
    object_id: result.object_id,
    source_user: result.source_user,
    replaced: result.replaced,
    marker,
    marker_inbox: marker,
  });
}
