"use client";

import { useEffect, useState } from "react";
import {
  EXTENSION_PRESENCE_TIMEOUT_MS,
  collectExtensionIds,
  pingClevertreeExtension,
  rememberExtensionId,
  type ExtensionPresence,
} from "@/lib/chat/extensionPresence";

/**
 * Detect Clevertree Chat extension without opening the side panel.
 * Fail-open to `"absent"` after timeout so the in-page room still mounts.
 */
export function useClevertreeExtensionPresence(
  timeoutMs = EXTENSION_PRESENCE_TIMEOUT_MS,
): ExtensionPresence {
  const [status, setStatus] = useState<ExtensionPresence>("checking");

  useEffect(() => {
    let cancelled = false;
    let settled = false;

    const settle = (next: ExtensionPresence) => {
      if (cancelled || settled) return;
      settled = true;
      setStatus(next);
    };

    const tryPing = async () => {
      if (settled || cancelled) return;
      const ok = await pingClevertreeExtension(collectExtensionIds());
      if (ok) settle("present");
    };

    void tryPing();

    const onMessage = (ev: MessageEvent) => {
      const d = ev?.data;
      if (!d || d.source !== "clevertree-chat-extension") return;
      if (d.type === "clevertree.extension.ready" && typeof d.id === "string") {
        rememberExtensionId(d.id);
        void tryPing();
      }
    };
    window.addEventListener("message", onMessage);

    const timer = window.setTimeout(() => {
      settle("absent");
    }, timeoutMs);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("message", onMessage);
    };
  }, [timeoutMs]);

  return status;
}
