"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChatChannel } from "@/lib/chat/channels";
import { HiddenChannelMenu } from "./HiddenChannelMenu";
import { PublicRoomMount } from "./PublicRoomMount";
import { SubmitProblemOverlay } from "./SubmitProblemOverlay";

type Props = {
  channel: ChatChannel;
  /** Open media/type overlay on mount (?submit=1) */
  openSubmit?: boolean;
  /**
   * Homepage embed: room only (+ hidden channel menu).
   * Dedicated /c pages keep a short channel toolbar.
   */
  compact?: boolean;
};

/**
 * In-page public room is always mounted. Extension presence never replaces
 * or hides it; the room's Advanced menu offers "Open Clevertree extension".
 */
export function PublicChatShell({
  channel,
  openSubmit = false,
  compact = false,
}: Props) {
  const [submitOpen, setSubmitOpen] = useState(openSubmit);

  const focusComposer = useCallback(() => {
    const root = document.getElementById("room");
    root?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      const ta = document.querySelector<HTMLTextAreaElement>(
        ".public-room-mount textarea, .public-room-mount [data-role='draft']",
      );
      ta?.focus();
    }, 250);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const wantsSubmit =
      params.get("submit") === "1" || params.get("submit") === "true";
    if (wantsSubmit) {
      setSubmitOpen(true);
      focusComposer();
      return;
    }
    if (window.location.hash === "#room") {
      focusComposer();
    }
    const onHash = () => {
      if (window.location.hash === "#room") focusComposer();
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [focusComposer]);

  return (
    <div
      className={
        compact ? "public-chat-shell is-compact" : "public-chat-shell"
      }
    >
      <div className="public-chat-toolbar">
        {!compact ? (
          <div className="public-chat-toolbar-copy">
            <p className="public-chat-channel">
              <code>{channel.ircChannel}</code>
              <span>{channel.title}</span>
            </p>
          </div>
        ) : null}
        <div className="public-chat-toolbar-actions">
          {!compact ? (
            <button
              type="button"
              className="btn-secondary"
              id="submit-problem-cta"
              onClick={() => setSubmitOpen(true)}
            >
              Record or attach
            </button>
          ) : null}
          <HiddenChannelMenu current={channel} />
        </div>
      </div>
      <PublicRoomMount channel={channel} />
      <SubmitProblemOverlay
        open={submitOpen}
        channel={channel}
        onClose={() => setSubmitOpen(false)}
        onFocusComposer={focusComposer}
      />
    </div>
  );
}
