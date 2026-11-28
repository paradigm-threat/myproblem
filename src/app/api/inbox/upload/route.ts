import { NextResponse } from "next/server";
import {
  deriveSourceUser,
  formatInboxMarker,
  normalizeKind,
  putInboxObject,
} from "@/lib/inbox/bunny";

const MAX_BYTES = 40 * 1024 * 1024;

/**
 * Unified Bunny inbox upload (MyProblem proxy).
 * POST multipart: file + kind + object_id + visitor|networker_id
 * Identity is derived server-side — clients cannot clobber another user's prefix.
 */
export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "expected_multipart" }, { status: 400 });
  }

  const form = await req.formData();
  const file = form.get("file") || form.get("payload");
  const batchRaw = form.get("batch");

  let buf: Buffer;
  let filename: string;
  let mime: string;

  if (file instanceof File) {
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "file_too_large" }, { status: 413 });
    }
    buf = Buffer.from(await file.arrayBuffer());
    filename = file.name || "upload.bin";
    mime = file.type || "application/octet-stream";
  } else if (typeof batchRaw === "string" && batchRaw.trim()) {
    buf = Buffer.from(batchRaw, "utf8");
    filename = "batch.json";
    mime = "application/json";
  } else {
    return NextResponse.json({ error: "missing_file" }, { status: 400 });
  }

  const kind = normalizeKind(String(form.get("kind") || "chat"));
  const visitor = String(
    form.get("visitor") || req.headers.get("x-visitor-id") || "",
  ).trim();
  const networkerId = String(
    form.get("networker_id") || req.headers.get("x-networker-id") || "",
  ).trim();
  const siService = String(
    form.get("si_service") || req.headers.get("x-si-service") || "",
  ).trim();
  const objectId = String(form.get("object_id") || "").trim();

  const sourceUser = deriveSourceUser({
    visitor,
    networkerId,
    siService,
    kind,
  });

  const result = await putInboxObject({
    data: buf,
    filename,
    contentType: mime,
    kind,
    sourceUser,
    objectId: objectId || undefined,
    alsoBlob: mime !== "application/json",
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
    return NextResponse.json({ error: result.error }, { status });
  }

  const { notifyHostInboxIndex } = await import("@/lib/inbox/notifyHost");
  void notifyHostInboxIndex({
    object_id: result.object_id,
    source_user: result.source_user,
    kind: result.kind,
    url: result.url,
    urls: result.urls,
    path: result.path,
    paths: result.paths,
    sha256: result.sha256,
    mime: result.mime,
    filename,
    bytes: buf.byteLength,
  });

  return NextResponse.json({
    ok: true,
    object_id: result.object_id,
    source_user: result.source_user,
    kind: result.kind,
    urls: result.urls,
    url: result.url,
    paths: result.paths,
    path: result.path,
    sha256: result.sha256,
    replaced: result.replaced,
    marker: formatInboxMarker({
      objectId: result.object_id,
      url: result.url,
      kind: result.kind,
      sourceUser: result.source_user,
    }),
  });
}
