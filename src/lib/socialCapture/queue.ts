import { createHash, randomUUID } from "node:crypto";
import {
  deriveSourceUser,
  putInboxObject,
  sha256Hex,
} from "@/lib/inbox/bunny";

export type CaptureBatchMeta = {
  networker_id: string;
  group_key: string;
  object_id: string;
  content_hash: string;
  blob_url: string;
  uploaded_at: string;
  pathname: string;
  source_user: string;
};

function objectIdForGroup(networkerId: string, groupKey: string): string {
  const safeN = networkerId.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64) || "anon";
  const g = createHash("sha256").update(groupKey).digest("hex").slice(0, 24);
  return `harvest-${safeN}-${g}`;
}

export { sha256Hex };

/**
 * Load prior meta from Bunny CDN path if present (best-effort HEAD/GET).
 * Replace is keyed by (networker_id, object_id) — not a shared global file.
 */
export async function loadLatestMeta(
  networkerId: string,
  groupKey: string,
): Promise<CaptureBatchMeta | null> {
  const bunnyKey = process.env.BUNNY_STORAGE_API_KEY?.trim();
  const zone = process.env.BUNNY_STORAGE_ZONE?.trim() || "myproblem-stills";
  const host = process.env.BUNNY_STORAGE_HOST?.trim() || "storage.bunnycdn.com";
  const cdnBase =
    process.env.BUNNY_CDN_BASE?.trim().replace(/\/$/, "") ||
    "https://myproblem-stills.b-cdn.net";
  if (!bunnyKey) return null;

  const sourceUser = deriveSourceUser({ networkerId, kind: "networker" });
  const objectId = objectIdForGroup(networkerId, groupKey);
  const pathname = `inbox/networker/${sourceUser}/${objectId}/meta.json`;
  try {
    const res = await fetch(`${cdnBase}/${pathname}`, { cache: "no-store" });
    if (!res.ok) {
      // Fallback: storage origin
      const origin = await fetch(`https://${host}/${zone}/${pathname}`, {
        headers: { AccessKey: bunnyKey },
        cache: "no-store",
      });
      if (!origin.ok) return null;
      const data = (await origin.json()) as CaptureBatchMeta & {
        batch?: unknown;
      };
      return {
        networker_id: data.networker_id || networkerId,
        group_key: data.group_key || groupKey,
        object_id: data.object_id || objectId,
        content_hash: data.content_hash || "",
        blob_url: data.blob_url || `${cdnBase}/${pathname}`,
        uploaded_at: data.uploaded_at || "",
        pathname,
        source_user: data.source_user || sourceUser,
      };
    }
    const data = (await res.json()) as CaptureBatchMeta;
    return {
      networker_id: data.networker_id || networkerId,
      group_key: data.group_key || groupKey,
      object_id: data.object_id || objectId,
      content_hash: data.content_hash || "",
      blob_url: data.blob_url || `${cdnBase}/${pathname}`,
      uploaded_at: data.uploaded_at || "",
      pathname,
      source_user: data.source_user || sourceUser,
    };
  } catch {
    return null;
  }
}

export async function saveBatchMeta(
  meta: Omit<CaptureBatchMeta, "pathname" | "blob_url" | "object_id" | "source_user"> & {
    batch_json: string;
    object_id?: string;
  },
): Promise<CaptureBatchMeta> {
  const sourceUser = deriveSourceUser({
    networkerId: meta.networker_id,
    kind: "networker",
  });
  const objectId =
    meta.object_id || objectIdForGroup(meta.networker_id, meta.group_key);
  const body = JSON.stringify({
    networker_id: meta.networker_id,
    group_key: meta.group_key,
    object_id: objectId,
    source_user: sourceUser,
    content_hash: meta.content_hash,
    uploaded_at: meta.uploaded_at,
    batch: JSON.parse(meta.batch_json),
  });
  const put = await putInboxObject({
    data: Buffer.from(body, "utf8"),
    filename: "meta.json",
    contentType: "application/json",
    kind: "networker",
    sourceUser,
    objectId,
    alsoBlob: false,
  });
  if (!put.ok) {
    throw new Error(put.error);
  }
  const { notifyHostInboxIndex } = await import("@/lib/inbox/notifyHost");
  void notifyHostInboxIndex({
    object_id: put.object_id,
    source_user: put.source_user,
    kind: "networker",
    url: put.url,
    urls: put.urls,
    path: put.path,
    paths: put.paths,
    sha256: put.sha256,
    mime: "application/json",
    filename: "meta.json",
    bytes: Buffer.byteLength(body, "utf8"),
    meta: { group_key: meta.group_key, networker_id: meta.networker_id },
  });
  return {
    networker_id: meta.networker_id,
    group_key: meta.group_key,
    object_id: objectId,
    content_hash: meta.content_hash,
    uploaded_at: meta.uploaded_at,
    blob_url: put.url,
    pathname: put.path,
    source_user: sourceUser,
  };
}

export async function deleteOlderBatchMeta(_pathname: string) {
  /* Bunny object replace overwrites the same (source_user, object_id) path. */
}

/** Content-addressed asset under inbox/networker/{user}/{object_id}/ + blob/sha. */
export async function putAssetIfNew(
  bytes: Buffer,
  ext: string,
  contentType: string,
  opts?: { networkerId?: string; objectId?: string },
): Promise<{ sha256: string; path: string; stored: boolean; uri?: string; object_id?: string }> {
  const sha256 = sha256Hex(bytes);
  const sourceUser = deriveSourceUser({
    networkerId: opts?.networkerId || "anon",
    kind: "networker",
  });
  const objectId = opts?.objectId || `asset-${sha256.slice(0, 24)}`;
  const e = (ext || "bin").replace(/^\./, "").replace(/[^a-z0-9]+/gi, "") || "bin";

  const put = await putInboxObject({
    data: bytes,
    filename: `${sha256}.${e}`,
    contentType: contentType || "application/octet-stream",
    kind: "networker",
    sourceUser,
    objectId,
    alsoBlob: true,
  });
  if (!put.ok) {
    throw new Error(put.error);
  }
  return {
    sha256,
    path: put.path,
    stored: true,
    uri: put.url,
    object_id: put.object_id,
  };
}

/** Mint a stable harvest object id for a networker+group (replace scope). */
export function harvestObjectId(networkerId: string, groupKey: string): string {
  return objectIdForGroup(networkerId, groupKey);
}

export function mintObjectId(): string {
  return randomUUID();
}
