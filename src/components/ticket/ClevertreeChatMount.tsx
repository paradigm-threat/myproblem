"use client";

import { useEffect, useRef } from "react";
import { ROOM_ASSET_V } from "@/lib/chat/launcher";
import { CHAT_API_BASE } from "@/lib/contact";
import { getOrCreateVisitorId } from "@/lib/tickets/vault";

type RoomApi = {
  destroy: () => void;
  el: HTMLElement;
  setView?: (view: unknown) => void;
};

type CleverTreeRoomGlobal = {
  mount: (el: HTMLElement, opts: Record<string, unknown>) => RoomApi;
};

declare global {
  interface Window {
    CleverTreeRoom?: CleverTreeRoomGlobal;
  }
}

type Props = {
  /** Clevertree topic key (= private ticket_uuid). Not shown in the page URL. */
  topic: string;
  title?: string;
  /** Optional solution-route key to surface when advising. */
  focusRoute?: string | null;
  expanded?: boolean;
};

function loadScript(src: string, id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id);
    if (existing) {
      resolve();
      return;
    }
    const s = document.createElement("script");
    s.id = id;
    s.src = src;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`failed ${src}`));
    document.body.appendChild(s);
  });
}

function ensureCss(href: string, id: string) {
  const existing = document.getElementById(id) as HTMLLinkElement | null;
  if (existing) {
    if (existing.href.endsWith(href) || existing.getAttribute("href") === href) {
      return;
    }
    existing.href = href;
    return;
  }
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function wsBaseFromHttp(httpBase: string): string {
  const u = httpBase.replace(/\/$/, "");
  if (u.startsWith("https://")) return `wss://${u.slice("https://".length)}`;
  if (u.startsWith("http://")) return `ws://${u.slice("http://".length)}`;
  return u.replace(/^http/, "ws");
}

/**
 * Mount official Clevertree IRC room + SI panel for a ticket topic.
 * Same fronts/room asset path as PublicRoomMount — no legacy board snippet.
 */
export function ClevertreeChatMount({
  topic,
  title,
  focusRoute,
  expanded = true,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const apiRef = useRef<RoomApi | null>(null);

  useEffect(() => {
    if (!expanded) return;
    getOrCreateVisitorId();
    let cancelled = false;
    const host = hostRef.current;
    if (!host || !topic) return;

    (async () => {
      ensureCss(`/chat-room/tokens.css?v=${ROOM_ASSET_V}`, "ct-room-tokens");
      ensureCss(
        `/chat-room/clevertree-room.css?v=${ROOM_ASSET_V}`,
        "ct-room-css",
      );
      try {
        await loadScript(
          `/chat-room/context-tags.js?v=${ROOM_ASSET_V}`,
          "ct-context-tags",
        );
        await loadScript(
          `/chat-room/guest-nicks.js?v=${ROOM_ASSET_V}`,
          "ct-guest-nicks",
        );
        await loadScript(
          `/chat-room/i18n.js?v=${ROOM_ASSET_V}`,
          "ct-room-i18n",
        );
        await loadScript(
          `/chat-room/clevertree-room.js?v=${ROOM_ASSET_V}`,
          "ct-room-js",
        );
      } catch {
        return;
      }
      if (cancelled || !hostRef.current || !window.CleverTreeRoom) return;

      if (apiRef.current) {
        apiRef.current.destroy();
        apiRef.current = null;
      }
      host.innerHTML = "";
      const root = document.createElement("div");
      host.appendChild(root);

      const topicKey = topic.replace(/^#/, "");
      const ircChannel = `#${topicKey}`;
      const intakeWs = `${wsBaseFromHttp(CHAT_API_BASE)}/api/chat/ws?topic=${encodeURIComponent(topicKey)}`;
      const mirrors = [
        intakeWs,
        `wss://api.clevertree.chat/api/chat/ws?topic=${encodeURIComponent(topicKey)}`,
        `wss://pub1.relaygateway.net/chat/ws?topic=${encodeURIComponent(topicKey)}`,
      ];

      apiRef.current = window.CleverTreeRoom.mount(root, {
        mode: "embed",
        channel: ircChannel,
        title: title || ircChannel,
        apiBase: CHAT_API_BASE,
        siteOrigin:
          typeof window !== "undefined" ? window.location.origin : undefined,
        context: {
          topic: topicKey,
          category: focusRoute || undefined,
        },
        showGather: false,
        mirrors,
        seedMessages: [
          {
            nick: "clevertree",
            text: `Welcome to ${ircChannel}. Connecting for live history…`,
            time: "",
          },
        ],
        onNeedView: async () => {
          try {
            const res = await fetch(`${CHAT_API_BASE}/api/chat`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                action: "view",
                topic: topicKey,
                visitor: crypto.randomUUID(),
              }),
            });
            if (!res.ok) return;
            const data = await res.json();
            apiRef.current?.setView?.(data.view || data);
          } catch {
            /* empty findings OK */
          }
        },
      });
    })();

    return () => {
      cancelled = true;
      if (apiRef.current) {
        apiRef.current.destroy();
        apiRef.current = null;
      }
      if (host) host.innerHTML = "";
    };
  }, [topic, title, focusRoute, expanded]);

  if (!expanded) return null;

  return (
    <div
      ref={hostRef}
      className="ticket-chat-host public-room-mount"
      data-topic={topic}
    />
  );
}
