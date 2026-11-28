/**
 * Quiet Clevertree Chat extension presence (no side-panel open, no room WS).
 * Fail-open: if ping never succeeds within the timeout, treat as absent.
 */

export type ExtensionPresence = "checking" | "present" | "absent";

const MSG_TYPE = "clevertree.chat.toggle";
const EXT_ID_KEY = "clevertree.extension.id";
const READY_SOURCE = "clevertree-chat-extension";
const READY_TYPE = "clevertree.extension.ready";

type ChromeRuntime = {
  sendMessage: (
    extensionId: string,
    message: unknown,
    responseCallback?: (response: unknown) => void,
  ) => void;
  lastError?: { message?: string };
};

function chromeRuntime(): ChromeRuntime | null {
  if (typeof window === "undefined") return null;
  const chromeObj = (
    window as unknown as { chrome?: { runtime?: ChromeRuntime } }
  ).chrome;
  if (!chromeObj?.runtime?.sendMessage) return null;
  return chromeObj.runtime;
}

export function collectExtensionIds(): string[] {
  const ids: string[] = [];
  const add = (id: string | null | undefined) => {
    if (!id || ids.includes(id)) return;
    ids.push(id);
  };
  try {
    add(localStorage.getItem(EXT_ID_KEY));
  } catch {
    /* ignore */
  }
  try {
    const meta = document.querySelector('meta[name="clevertree-extension-id"]');
    add(meta?.getAttribute("content"));
  } catch {
    /* ignore */
  }
  return ids;
}

export function rememberExtensionId(id: string) {
  if (!id) return;
  try {
    localStorage.setItem(EXT_ID_KEY, id);
  } catch {
    /* ignore */
  }
}

/** Quiet ping — returns true only if an installed extension ACKs. */
export function pingClevertreeExtension(
  ids: string[] = collectExtensionIds(),
): Promise<boolean> {
  const runtime = chromeRuntime();
  if (!runtime || !ids.length) return Promise.resolve(false);

  return new Promise((resolve) => {
    let tried = 0;
    const next = () => {
      if (tried >= ids.length) {
        resolve(false);
        return;
      }
      const id = ids[tried++];
      try {
        runtime.sendMessage(
          id,
          { type: MSG_TYPE, action: "ping" },
          (res) => {
            if (
              runtime.lastError ||
              !res ||
              typeof res !== "object" ||
              !(res as { ok?: boolean }).ok
            ) {
              next();
              return;
            }
            rememberExtensionId(id);
            resolve(true);
          },
        );
      } catch {
        next();
      }
    };
    next();
  });
}

export const EXTENSION_PRESENCE_TIMEOUT_MS = 700;
