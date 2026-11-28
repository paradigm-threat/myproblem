# MyProblem X (browser extension) — gather engine (legacy UI)

Session-bound capture + human-approved reply paste for locked social feeds (Nextdoor pilot).

**Networker chat + Gather UI (canonical):** load unpacked from Clevertree Chat  
`/home/ari/dev/clevertree-chat/fronts/extension` (Options → enable Networker).  
Shared room: `fronts/room/` (synced into the extension). Do **not** fork a second chat UI here.

This folder still holds the **gather / deep-capture / upload** content-script engine (also copied into Clevertree Chat via `scripts/sync_extension_room.sh`). Product page: [https://myproblem.app/extension](https://myproblem.app/extension)

### New-batch consent

After gather, compare `content_hash` to `mpx_last_local_batch_hash`. Same → skip. New → prompt:

- Post the inbox link in the public chat (`#ga-savannah-cat-rescue`)
- Auto upload / post new batches in the future (`mpx_auto_upload_post`)

Upload → `/api/social-capture/upload` (Bunny inbox). Optional post → `[[mp:inbox …]]` on `api.clevertree.chat`.

## Load unpacked (Chrome)

1. Open `chrome://extensions` → Developer mode
2. **Preferred:** Load unpacked → `/home/ari/dev/clevertree-chat/fronts/extension` → Options → Networker on
3. **Legacy Lab panel:** Load unpacked → this folder (`extensions/capture`)
4. In normal Chrome (not the Cursor browser), open Nextdoor **logged in**
5. Open group: `https://nextdoor.com/g/z0m2zzlro/` (Savannah Stray Cats)
6. Side panel → **Gather** / **Refresh** (or Lab deep capture)
7. On a new batch hash, confirm upload + public chat post

After code updates: Reload the extension card, then F5 the Nextdoor tab.

## Side panel

| Action | Purpose |
|---|---|
| Capture this page | Harvest visible cards + full DOM debug session |
| Deep capture | Expand see more; prefer open post; walk feed opening each thread |
| Mark ready | Package scrubbed `myproblem.capture_batch.v1` locally (no upload) |
| Resubmit / Validate | Re-walk or reclassify every post; refresh gates/stats |
| Upload to server | Enabled only when ready + new outbound; Intake stub for now |
| Probe DOM only | DOM/testid/selector inventory without merging new threads |
| Copy debug for Cursor | Clipboard JSON: probe, errors, gaps — paste into Cursor |
| Export JSON | Scrubbed v1 batch JSON only |
| Fetch media now | Download ticket media into local IndexedDB (SW fetch) |
| Export ZIP (JSON + media) | One STORE zip: `batch.json` + `media/<threadId>/…` |
| Upload to server | Gated stub → Intake multipart inbox (Bunny key server-side) |
| Import batch JSON | Merge Cursor/batch output including `reply_templates` (v0 or v1) |
| Paste into page | Inject template into composer (clipboard fallback) |

Each post is a ticket candidate (`gate: ticket` or `outlier`). Outliers appear in channel stats only. Deferred video is Batch-only ([docs/ephemeral-media.md](../../docs/ephemeral-media.md)).

## Debug session (required iteration loop)

Every Capture/Probe stores `last_dom_probe` with:

- login-gate hints (logged out?)
- selector hit counts
- top `data-testid` / `role` inventory
- truncated `outerHTML` + CSS path samples of candidate cards
- GraphQL/API op names seen
- extract errors / zero-thread cases

**You paste that into Cursor; we update selectors; you Reload + try again.** That is the supported way to tune against Nextdoor’s locked DOM.

## Honest Limits

- Never auto-sends replies
- Scrubs phones, emails, payment handles, street-like lines before export
- Headless login scrape / bot farms are out of policy

Docs: [`../../docs/capture-extension.md`](../../docs/capture-extension.md) · [`../../docs/social-group-monitor.md`](../../docs/social-group-monitor.md)
