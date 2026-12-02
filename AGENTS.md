<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Public room (homepage SoT)

- Homepage embeds the **Clevertree room** inline under a short hero (`PublicChatShell` → `#ga-general`). If the Clevertree Chat extension is detected (quiet `ping`), the site shows an Open stub only — no in-page `PublicRoomMount` / page WebSocket (exclusive surface). Fail-open: no extension → mount the embed. No header Chat button on `/`. Other routes keep header **Chat** → fullscreen launcher / extension side panel (`ChatLauncherBoot`).
- SI panel on `#ga-general` shows a **tracked problems** list (open first; green check when solved — e.g. lamp demo solved, garage-ring open). Status is display-only from view/`tracked-problems.demo.json`; batch owns resolution.
- Craft `#ga-savannah-cat-rescue`: SI Browse from `hooks/client/si/ga-savannah-cat-rescue/panel.md` (Flashback-style ticket carousel) + collection board [`content/collections/savannah-cat-rescue/si-tickets.md`](content/collections/savannah-cat-rescue/si-tickets.md); open float / closed sink / prune on successive passes; cover = harvest still or default poster.
- **No MyProblem Android APK** — phone app is Clevertree Chat (`clevertree-chat` `:clevertree-app`). Archive tag `archive/android-testmode-2026-11-27`. See [`docs/android-retired.md`](docs/android-retired.md).
- Default IRC `#ga-general` (`src/lib/chat/channels.ts`). Dedicated `/c/[channel]` may still mount the room. `/submit` and `/#room` scroll/focus the homepage room.
- `/c/[channel]` allowlist: `ga-general`, `ga-savannah-cat-rescue`, `il-general` (`mp-general` → `ga-general` alias); unknown → `ga-general`. Hidden room menu only.
- Networker: Clevertree Chat extension **Options** only (off by default).
- Submit overlay: type / speak / video → Bunny **inbox** (`/api/chat-media/upload` or `/api/inbox/upload` → `inbox/chat/{source_user}/{object_id}/…`) → `/api/chat/post` into active channel with `[[mp:media …]]` / `[[mp:inbox …]]` markers. Room = claim queue (host `CLEVERTREE_ROOM_QUEUE_ONLY`); no tip-repo queue as public submit SoT. Networker harvests use `/api/social-capture/upload` → same inbox (`kind=networker`).
- Tickets mint **only** when batch SI decides channel traffic needs tracking — never on every public post.
- Text SI is **manual**: channel `!investigate` / room Investigate (Free-tier soft budgets on chat-host). Whisper ASR stays automatic on media. See [`docs/providers-ai.md`](docs/providers-ai.md).
- Narrative: public chat + AI free; private chat = paid lane (infra + provider time); donations for public utility — no tip-push. **Simple Max:** minimal UI by default; advanced features available but out of the way; no premium unlocks/ads/artificial feature gates on the public path ([`docs/simple-max.md`](docs/simple-max.md)).
- Room assets: `public/chat-room/` (from clevertree-chat `fronts/room/`).
- **Themes (independent):** site chrome uses `localStorage` key `myproblem.theme` on `<html data-theme>` (`light` | `dark` | `system`) with `data-resolved-theme`; embedded Clevertree room uses `clevertree.room.theme` on `.room` only — no forced coupling. Default both = system / `prefers-color-scheme`.
- Design SoT: [`design/myproblem-design/`](design/myproblem-design/) (Open Commons). Docs: [`docs/web-submit.md`](docs/web-submit.md) · [`docs/simple-max.md`](docs/simple-max.md).
