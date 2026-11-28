/**
 * Unified Bunny uncurated inbox — same path convention as clevertree_chat.inbox:
 *   inbox/{kind}/{source_user}/{object_id}/{filename}
 * Content-addressed bytes also under blob/{sha}.{ext} for dedup.
 * Replace is scoped to (source_user, object_id) — never cross-user.
 */

import { createHash, randomUUID } from "node:crypto";

export const INBOX_KINDS = ["chat", "networker", "si", "batch"] as const;
export type InboxKind = (typeof INBOX_KINDS)[number];

const MAX_BYTES = 40 * 1024 * 1024;

export type InboxPutResult = {
  ok: true;
  object_id: string;
  source_user: string;
  kind: InboxKind;
  urls: string[];
  url: string;
  paths: string[];
  path: string;
  sha256: string;
  mime: string;
  replaced: boolean;
};

export type InboxPutError = {
  ok: false;
  error: string;
  max_bytes?: number;
};

function sanitize(raw: string, fallback = "anon", maxLen = 64): string {
  const s = (raw || "")
    .trim()
    .replace(/[^a-zA-Z0-9._:@+-]+/g, "-")
    .replace(/^[-._]+|[-._]+$/g, "");
  return (s.slice(0, maxLen) || fallback);
}

export function normalizeKind(kind: string): InboxKind {
  const k = (kind || "chat").trim().toLowerCase();
  return (INBOX_KINDS as readonly string[]).includes(k)
    ? (k as InboxKind)
    : "chat";
}

export function sha256Hex(buf: Buffer | Uint8Array | string): string {
  return createHash("sha256").update(buf).digest("hex");
}

export function deriveSourceUser(opts: {
  visitor?: string;
  networkerId?: string;
  siService?: string;
  kind?: string;
}): string {
  const kind = normalizeKind(opts.kind || "chat");
  if (kind === "si") {
    let svc = (opts.siService || "si:host").trim();
    if (!svc.startsWith("si:")) svc = `si:${svc}`;
    return sanitize(svc, "si:host");
  }
  if (opts.networkerId?.trim()) {
    return sanitize(`nw:${opts.networkerId.trim()}`, "nw:anon");
  }
  if (opts.visitor?.trim()) {
    return sanitize(opts.visitor.trim(), "anon");
  }
  return "anon";
}

function bunnyConfig() {
  const key = process.env.BUNNY_STORAGE_API_KEY?.trim() || "";
  const zone = process.env.BUNNY_STORAGE_ZONE?.trim() || "myproblem-stills";
  const host = process.env.BUNNY_STORAGE_HOST?.trim() || "storage.bunnycdn.com";
  const cdn =
    process.env.BUNNY_CDN_BASE?.trim().replace(/\/$/, "") ||
    "https://myproblem-stills.b-cdn.net";
  return { key, zone, host, cdn };
}

async function putBytes(
  data: Buffer,
  bunnyPath: string,
  contentType: string,
): Promise<{ ok: true; url: string; path: string } | { ok: false; error: string }> {
  const cfg = bunnyConfig();
  if (!cfg.key) return { ok: false, error: "bunny_not_configured" };
  const putRes = await fetch(`https://${cfg.host}/${cfg.zone}/${bunnyPath}`, {
    method: "PUT",
    headers: {
      AccessKey: cfg.key,
      "Content-Type": contentType || "application/octet-stream",
    },
    body: new Uint8Array(data),
  });
  if (!putRes.ok && putRes.status !== 201) {
    return { ok: false, error: `bunny_upload_${putRes.status}` };
  }
  return {
    ok: true,
    url: `${cfg.cdn}/${bunnyPath}`,
    path: bunnyPath,
  };
}

export function formatInboxMarker(opts: {
  objectId: string;
  url?: string;
  kind?: string;
  sourceUser?: string;
}): string {
  const parts = [
    `id=${opts.objectId}`,
    `kind=${normalizeKind(opts.kind || "chat")}`,
  ];
  if (opts.sourceUser) parts.push(`user=${sanitize(opts.sourceUser)}`);
  if (opts.url) parts.push(`url=${opts.url}`);
  return `[[mp:inbox ${parts.join(" ")}]]`;
}

export async function putInboxObject(opts: {
  data: Buffer;
  filename: string;
  contentType?: string;
  kind?: string;
  sourceUser: string;
  objectId?: string;
  alsoBlob?: boolean;
}): Promise<InboxPutResult | InboxPutError> {
  if (opts.data.byteLength > MAX_BYTES) {
    return { ok: false, error: "file_too_large", max_bytes: MAX_BYTES };
  }
  const kind = normalizeKind(opts.kind || "chat");
  const sourceUser = sanitize(opts.sourceUser, "anon");
  const objectId = sanitize(opts.objectId || randomUUID(), randomUUID());
  const sha = sha256Hex(opts.data);
  const rawExt =
    (opts.filename.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "") ||
    "bin";
  let safeName = sanitize(opts.filename.split("/").pop() || `file.${rawExt}`, `file.${rawExt}`, 128);
  if (!safeName.includes(".")) safeName = `${safeName}.${rawExt}`;
  const mime = opts.contentType || "application/octet-stream";
  const urls: string[] = [];
  const paths: string[] = [];

  if (opts.alsoBlob !== false) {
    const blobPath = `blob/${sha}.${rawExt}`;
    const blob = await putBytes(opts.data, blobPath, mime);
    if (blob.ok) {
      urls.push(blob.url);
      paths.push(blob.path);
    }
  }

  const objPath = `inbox/${kind}/${sourceUser}/${objectId}/${safeName}`;
  const put = await putBytes(opts.data, objPath, mime);
  if (!put.ok) return put;

  urls.unshift(put.url);
  paths.unshift(put.path);

  return {
    ok: true,
    object_id: objectId,
    source_user: sourceUser,
    kind,
    urls,
    url: urls[0] || "",
    paths,
    path: paths[0] || "",
    sha256: sha,
    mime,
    replaced: Boolean(opts.objectId),
  };
}
