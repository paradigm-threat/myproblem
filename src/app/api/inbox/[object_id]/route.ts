import { NextResponse } from "next/server";
import {
  deriveSourceUser,
  formatInboxMarker,
  normalizeKind,
  putInboxObject,
} from "@/lib/inbox/bunny";

const MAX_BYTES = 40 * 1024 * 1024;

/**
 * PUT /api/inbox/{object_id} — replace only within derived source_user scope.
 */
export async function PUT(
  req: Request,
  ctx: { params: Promise<{ object_id: string }> },
) {
  const { object_id: rawId } = await ctx.params;
  const objectId = (rawId || "").trim();
  if (!objectId) {
    return NextResponse.json({ error: "missing_object_id" }, { status: 400 });
  }

  const contentType = req.headers.get("content-type") || "";
  let buf: Buffer;
  let filename = "payload.bin";
  let mime = contentType.split(";")[0]?.trim() || "application/octet-stream";
  let kind = "chat";
  let visitor = req.headers.get("x-visitor-id") || "";
  let networkerId = req.headers.get("x-networker-id") || "";
  let siService = req.headers.get("x-si-service") || "";

  if (contentType.includes("multipart/form-data")) {
    const form = await req.formData();
    const file = form.get("file") || form.get("payload");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "missing_file" }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json({ error: "file_too_large" }, { status: 413 });
    }
    buf = Buffer.from(await file.arrayBuffer());
    filename = file.name || filename;
    mime = file.type || mime;
    kind = String(form.get("kind") || kind);
    visitor = String(form.get("visitor") || visitor);
    networkerId = String(form.get("networker_id") || networkerId);
    siService = String(form.get("si_service") || siService);
  } else {
    const ab = await req.arrayBuffer();
    if (ab.byteLength > MAX_BYTES) {
      return NextResponse.json({ error: "file_too_large" }, { status: 413 });
    }
    buf = Buffer.from(ab);
    if (mime.includes("json")) filename = "payload.json";
  }

  const kindN = normalizeKind(kind);
  const sourceUser = deriveSourceUser({
    visitor,
    networkerId,
    siService,
    kind: kindN,
  });

  const result = await putInboxObject({
    data: buf,
    filename,
    contentType: mime,
    kind: kindN,
    sourceUser,
    objectId,
    alsoBlob: !mime.includes("json"),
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

  return NextResponse.json({
    ok: true,
    object_id: result.object_id,
    source_user: result.source_user,
    kind: result.kind,
    urls: result.urls,
    url: result.url,
    replaced: true,
    marker: formatInboxMarker({
      objectId: result.object_id,
      url: result.url,
      kind: result.kind,
      sourceUser: result.source_user,
    }),
  });
}
