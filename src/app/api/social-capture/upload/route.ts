import { NextResponse } from "next/server";
import {
  harvestObjectId,
  loadLatestMeta,
  putAssetIfNew,
  saveBatchMeta,
  sha256Hex,
} from "@/lib/socialCapture/queue";

/**
 * Networker capture batch → unified Bunny inbox.
 * Replace scoped to (networker_id, object_id=harvest-*); exact content_hash → already_synced.
 * Extension never receives BUNNY_STORAGE_API_KEY.
 */
export async function POST(req: Request) {
  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("multipart/form-data")) {
    return NextResponse.json({ error: "expected_multipart" }, { status: 400 });
  }

  const form = await req.formData();
  const batchRaw = form.get("batch");
  if (typeof batchRaw !== "string" || !batchRaw.trim()) {
    return NextResponse.json({ error: "missing_batch" }, { status: 400 });
  }

  let batch: Record<string, unknown>;
  try {
    batch = JSON.parse(batchRaw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "batch_json_invalid" }, { status: 400 });
  }

  const networkerId = String(
    form.get("networker_id") ||
      req.headers.get("x-networker-id") ||
      "anon",
  ).trim();
  const source = (batch.source || {}) as Record<string, unknown>;
  const groupKey = String(
    form.get("group_key") ||
      source.group_url ||
      source.group_secure_id ||
      source.url ||
      "unknown",
  );
  const contentHash = String(batch.content_hash || sha256Hex(batchRaw));
  const objectId = harvestObjectId(networkerId, groupKey);

  const prev = await loadLatestMeta(networkerId, groupKey);
  if (prev && prev.content_hash === contentHash) {
    return NextResponse.json({
      ok: true,
      status: "already_synced",
      content_hash: contentHash,
      object_id: objectId,
      message: "Exact duplicate — nothing new to queue",
    });
  }

  const assets: Array<{
    name: string;
    sha256: string;
    path: string;
    stored: boolean;
    uri?: string;
    object_id?: string;
  }> = [];
  for (const [key, value] of form.entries()) {
    if (key === "batch" || key === "networker_id" || key === "group_key") continue;
    if (!(value instanceof File)) continue;
    const buf = Buffer.from(await value.arrayBuffer());
    const ext = (value.name.split(".").pop() || "bin").toLowerCase();
    try {
      const up = await putAssetIfNew(
        buf,
        ext,
        value.type || "application/octet-stream",
        { networkerId, objectId: `${objectId}-asset` },
      );
      assets.push({
        name: value.name || key,
        sha256: up.sha256,
        path: up.path,
        stored: up.stored,
        uri: up.uri,
        object_id: up.object_id,
      });
    } catch (e) {
      return NextResponse.json(
        {
          error: "asset_upload_failed",
          detail: e instanceof Error ? e.message : String(e),
        },
        { status: 502 },
      );
    }
  }

  try {
    const meta = await saveBatchMeta({
      networker_id: networkerId,
      group_key: groupKey,
      content_hash: contentHash,
      uploaded_at: new Date().toISOString(),
      batch_json: batchRaw,
      object_id: objectId,
    });
    return NextResponse.json({
      ok: true,
      status: prev ? "replaced_latest" : "queued",
      content_hash: contentHash,
      previous_hash: prev?.content_hash || null,
      object_id: meta.object_id,
      source_user: meta.source_user,
      meta_path: meta.pathname,
      meta_url: meta.blob_url,
      assets,
      message:
        "Queued for batch via Bunny inbox. Never posts to origin social networks from this path.",
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    if (msg === "bunny_not_configured") {
      return NextResponse.json(
        {
          error: "store_not_configured",
          message: "Set BUNNY_STORAGE_API_KEY on the server for Networker inbox uploads.",
        },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: "queue_failed", detail: msg },
      { status: 500 },
    );
  }
}
