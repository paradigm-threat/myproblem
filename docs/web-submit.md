# Public-room submit (channel-first)

**Homepage SoT is the public Clevertree / IRC room** — not a tip-mint form.

The homepage embeds `#mp-general` under a short hero (above CleverTree Relay Vision). If the Clevertree Chat extension is present (quiet ping), the site shows an Open stub only — no second page WebSocket. Otherwise the in-page room mounts. No header Chat on `/`; other routes keep header Chat → fullscreen / side panel. Dedicated `/c/[channel]` pages use the same shell. The SI panel lists tracked problems (open first; green check when solved — lamp seed is solved). Design SoT: [`design/myproblem-design/`](../design/myproblem-design/) (Open Commons).

## Flow (live)

1. Open [`/`](https://myproblem.app/) — the room is on the page (`#room`), or use `/c/mp-general` / `/c/ga-savannah-cat-rescue`.
2. **Talk** in the room composer — that *is* submit.
3. Media from the room tools (or `?submit=1` overlay on `/c` pages):
   - Text → `POST /api/chat/post` → Clevertree host → IRC (`#mp-general` by default). Claims enqueue under `queue/claims/` (room = queue; no live SoT git write when `CLEVERTREE_ROOM_QUEUE_ONLY=1`).
   - Speak / video / file → `POST /api/chat-media/upload` or `POST /api/inbox/upload` → Bunny **inbox** `inbox/chat/{source_user}/{object_id}/…` → post CDN URL + `[[mp:media …]]` / `[[mp:inbox id=…]]` into the same channel.
4. `/submit` **client-redirects** to `/#room` (no `SubmitTicketForm`, no tip UUID).

Allowlist: [`src/lib/chat/channels.ts`](../src/lib/chat/channels.ts). Unknown `/c/…` → `#mp-general`.

## Tickets (batch only)

Public room posts **do not** mint tip UUIDs and **do not** write tip-repo queues.

Batch SI (Phase 1 Cursor / Phase 2 providers) may create or update a tip **only when** channel traffic needs durable tracking — same posture as Networker gather candidates. Live path never auto-mints.

## Media → ASR / VL

- Client never calls `/api/transcribe`.
- Voice/video land as **public media URLs in IRC** with `[[mp:media kind=… url=… channel=…]]`.
- Clevertree chat host detects markers (and bare Bunny `inbox/` / legacy `chat-public/` URLs) on submit / IRC fanout and enqueues `kind: channel_asr` under `var/clevertree-live/queue/channel_asr/`.
- Drain (`action=drain_channel_asr`, also on the host tick) runs provider ASR when `GROQ_API_KEY` is set on the chat host → posts an SI transcript line back into the channel. No tip mint.
- Without `GROQ_API_KEY`, jobs stay **pending** (set `CLEVERTREE_ASR_DRY_RUN=1` for a stub reply in staging). Media remains visible in-channel either way.

See [`progressive-transcription.md`](./progressive-transcription.md) (channel section) · [`providers-ai.md`](./providers-ai.md).

## Demo seed (`#mp-general`)

```bash
node scripts/seed-mp-general.mjs
# or: CHAT_API_BASE=https://api.clevertree.chat node scripts/seed-mp-general.mjs
```

Lamp-fix arc (successful demo narrative):

1. **morgan** — “How can I replace the lamp, light bulb?” + coach-lantern photo (`public/chat-room/demo/outdoor-lantern.jpg` via `[[mp:media kind=image …]]`).
2. **devon** — two-sentence peer tip (same advice as SI: kill power, open via finial/latch, outdoor LED).
3. **clevertree-si** — `SI batch:` deep dive (safety / open / replace / finish). Full text in the room (clamped + expand); IRC teaser ≤400 chars.

Clear stale `#mp-general` logs on pub1 before a clean reseed when rewriting history.

## Copy

Anonymous by default. Public channel = public. Free forever for public chat + channel AI. Private chat is the paid lane later. Donations fund the public utility — no tip-push on the homepage.

## Networkers

Casual askers use the **public room**. Networkers use the **Relay** extension ([`/#extension`](https://myproblem.app/#extension)) for garden-wall gather — not the retired ticket form. Promotional “guy in the chair” copy on [`/#networkers`](https://myproblem.app/#networkers) is unofficial shorthand only; the product role name is **Networker**.

Related: [`simple-max.md`](./simple-max.md) · [`anonymous-tickets.md`](./anonymous-tickets.md) · [`clevertree-chat.md`](./clevertree-chat.md) · [`dev.md`](./dev.md).

## Legacy

`SubmitTicketForm` + IndexedDB outbox → `/api/tickets` remain in-repo for APK / historical flush tests. They are **not** mounted on `/`, `/submit`, or `/c/…`. Mounting the form component only redirects to `/#room`.
