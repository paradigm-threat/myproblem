"use client";

import { useCallback, useEffect, useState } from "react";
import type { ChatChannel } from "@/lib/chat/channels";
import { openPublicChat } from "@/lib/chat/launcher";
import { useClevertreeExtensionPresence } from "@/hooks/useClevertreeExtensionPresence";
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
 * When the Clevertree Chat extension is present, skip the in-page room
 * (no second WebSocket) and show a single Open control for the side panel.
 */
export function PublicChatShell({
  channel,
  openSubmit = false,
  compact = false,
}: Props) {
  const presence = useClevertreeExtensionPresence();
  const extensionExclusive = presence === "present";
  const [submitOpen, setSubmitOpen] = useState(openSubmit);
  const [opening, setOpening] = useState(false);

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

  const openExtension = useCallback(async () => {
    setOpening(true);
    try {
      await openPublicChat(channel, { extensionOnly: true });
    } finally {
      setOpening(false);
    }
  }, [channel]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (extensionExclusive) {
      // Extension owns the live room — do not open submit overlay chrome.
      setSubmitOpen(false);
      if (window.location.hash === "#room") {
        document.getElementById("room")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
      return;
    }
    if (presence === "checking") return;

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
  }, [extensionExclusive, presence, focusComposer]);

  if (presence === "checking") {
    return (
      <div
        className={
          compact
            ? "public-chat-shell is-compact is-checking"
            : "public-chat-shell is-checking"
        }
        aria-busy="true"
      >
        <div className="public-room-stub" aria-hidden="true" />
      </div>
    );
  }

  if (extensionExclusive) {
    return (
      <div
        className={
          compact
            ? "public-chat-shell is-compact is-extension"
            : "public-chat-shell is-extension"
        }
      >
        <div className="public-room-stub">
          <button
            type="button"
            className="btn-primary public-room-stub-open"
            onClick={() => void openExtension()}
            disabled={opening}
          >
            {opening
              ? "Opening…"
              : "Extension detected — open Clevertree Chat extension"}
          </button>
        </div>
      </div>
    );
  }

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
