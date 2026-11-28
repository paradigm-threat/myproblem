# To-Do: Homepage Relay Vision Update (for Cursor)

**Repo:** `paradigm-threat/myproblem` (GitHub mirror; production deploys from GitLab `clevertree/myproblem` → Vercel)
**Date opened:** 2026-11-24
**Draft reference:** `docs/drafts/homepage-relay-vision-draft.md`
**Priority:** High — this is the public face of the Simple Max / Networker promotion.

---

## Context for the LLM

MyProblem is a local-first PWA for problem intake (IndexedDB outbox, FIFO sync, PWA service worker, mic/camera capture). The site also promotes the **Relay** vision: unifying data across existing social networks (Nextdoor, Facebook, X, Instagram, Reddit, etc.) via shallow, session-bound gathering done by human **Networkers** using the Relay browser extension (MV3, Chrome side panel). End users never install anything — they keep using their existing networks and get cross-network updates organized by incident and topic.

The homepage currently leads with generic "every problem deserves a way forward" copy. The new direction reframes it around the reader's existing online helplessness (following local channels, having links but no bandwidth to reply to every thread) and positions MyProblem as the free, immediate way to turn that into agency — organizing a "meta internet" on top of the real one.

Key source docs already in-repo:
- `docs/simple-max.md` — Simple Max strategy (simplest UI for end users, max reach/features/performance)
- `docs/capture-extension.md` — Networker role + extension mechanics
- `docs/capture-guidance.md`, `docs/capture-follow-up.md` — capture workflow
- Validated commercial diagram: generate/obtain `public/networkers-unify.png` (see draft for alt text and placement)

Tech stack: Next.js App Router, TypeScript, CSS modules via `globals.css` (existing classes: `.hero`, `.hero-bar`, `.hero-title`, `.hero-lead`, `.eyebrow`, `.cta-row`, `.btn-primary`, `.btn-secondary`, `.relay-promo`, `.section-graphic`, `.steps`, `.people-promise`, `.project-flow`). Do **not** introduce new CSS frameworks. Reuse existing class names; add new ones only if a section genuinely needs layout the current ones can't express, and keep them consistent with the file's naming.

---

## Tasks

### 1. Add the diagram asset
- [ ] Save the validated Networker unification diagram as `public/networkers-unify.png` (or `.webp` if you convert; update references accordingly).
- [ ] Confirm it renders at reasonable size on mobile (the site already uses `<picture>` with portrait sources for other graphics — follow that pattern if needed).

### 2. Update the homepage hero (`src/app/page.tsx`)
- [ ] Replace `hero-title` with: **You already care. Now every link you have pulls weight.**
- [ ] Replace `hero-lead` with the proposed copy from the draft (the helplessness → agency reframing, Simple Max mention, no-card promise, tip line). Keep the existing `<strong className="emph">` usage pattern for emphasis terms.
- [ ] Keep the eyebrow, CTA row, and hero media as-is unless a small label tweak is clearly better.
- [ ] Do not remove the "Powered by Relay" line or the `/how-we-run` and `/dev` links.

### 3. Update the "Be a Networker" section (`src/app/page.tsx`, `.relay-promo`)
- [ ] Replace the section body with the proposed copy from the draft: Networker = someone already in the communities they want to help; shallow session-bound gathering via the extension; one Networker covers a collection or a few; batch sanitization safety pipeline; end users never install anything; meta-layer syncs underneath.
- [ ] Insert the diagram (`/networkers-unify.png`) with the alt text from the draft, wrapped in a `<figure className="section-graphic">` like the other sections use, placed after the paragraphs and before the CTA.
- [ ] Keep the existing "Get Relay for Networkers" button pointing at `/extension`.
- [ ] Preserve `aria-labelledby` and heading ids for accessibility.

### 4. Create the dedicated Networkers page (recommended)
- [ ] Add `src/app/networkers/page.tsx` following the structure of `src/app/extension/page.tsx` (same layout primitives: `SiteHeader`, `main`, section classes).
- [ ] Content: condensed Simple Max narrative, the diagram, step-by-step Networker role, safety pipeline (batch → scrub PII → sanitize photos → reduce video to stills → human/AI review → trim post-back), and a CTA to `/extension`.
- [ ] Add it to `src/app/sitemap.ts` if that file enumerates static routes.
- [ ] Add a nav link in `src/components/SiteHeader.tsx` only if it doesn't clutter the existing header (it currently has home/submit/extension links — judge whether a fourth fits; if not, skip and rely on in-page links).

### 5. QA
- [ ] `npm run build` (or the repo's equivalent) passes with no TypeScript errors.
- [ ] Hero and Networker section read correctly at 375px and 1280px widths.
- [ ] All existing links (`/submit`, `/extension`, `/how-we-run`, `/dev`, business PDF) still resolve.
- [ ] No PII or internal-only references leaked into public copy (the draft is public-facing).
- [ ] Image alt text present and descriptive.

### 6. Deploy note
- [ ] This GitHub mirror does **not** auto-deploy. Production ships from GitLab `clevertree/myproblem` → Vercel. After the changes land on GitHub main, mirror them to the GitLab origin (same commit message is fine) so Vercel picks them up.
- [ ] Optional: push to a `gh-pages`-style preview branch first if you want to eyeball the copy at `paradigm-threat.github.io/myproblem` before touching production.

### 7. Wear OS + iOS expansion (roadmap addition, 2026-11-25)
- [ ] **Do not build native apps in this pass** — this section is planning context for a future to-do. Homepage copy should mention wearables only as a teaser ("coming to Wear OS and Apple Watch") with a waitlist signup or "in development" label. No promised dates.
- [ ] **Wear OS path:** Voice-first capture app on Wear OS (Kotlin + Jetpack Compose for Wear OS). Mic records a short problem description; local outbox via Room/DataStore; Data Layer API syncs queued items to the paired phone, which hands them to the existing MyProblem intake pipeline. Recommended dev device: **Pixel Watch 5** (~$300, Wear OS 7, Gemini built-in, reference device for Google's samples). Battery-focused alternative: **OnePlus Watch 3** (Wear OS 5, multi-day battery, ~$340 US / cheaper in EU — European units work in the US with a USB-C plug adapter; warranty/returns are the catch). **Samsung Galaxy Watch 9** (~$269) is the third option for Samsung-phone users.
- [ ] **Watch constraints to respect in any future spec:** no camera on any watch (voice + text only), no cellular on the OnePlus Watch 3 (phone or Wi-Fi required for upload; local queue survives offline), Gemini is the only polished built-in AI on Wear OS — Grok has no official Wear OS client (unofficial sideloaded clients exist but are incomplete).
- [ ] **iOS path:** Apple Watch cannot run standalone — every watchOS app needs a companion iPhone app, so an **iOS release of MyProblem is the gate** for Apple Watch support. Once iOS exists: SwiftUI watch app with mic capture, SwiftData/Core Data local storage, background sync when the phone is nearby. More locked down than Wear OS on background tasks, but fine for short voice notes and a queued outbox. Maintaining two native codebases (Kotlin + Swift) is the cost.
- [ ] **Positioning for the site:** the watch is not a replacement for phone/web — it's the fastest "I'm here, here's the update" surface. Networkers could log or check a group's status from the wrist. The smartwatch AI-chat space is thin (Gemini is a voice-command layer, not persistent multi-turn chat tied to local data), so a MyProblem-style offline-capable watch client has a real opening.
- [ ] **Watch MVP loop (confirmed 2026-11-25):** The watch receives **audio** (video not yet — photo maybe later, TBD). It batches locally. As soon as the phone is available, it uploads via Wi-Fi or cellular and the item is added to the queue immediately by the API server. The batch API server then processes it, and because it knows the capture came from a watch, it produces a **watch-specific response** that lands in the repo as an update (exact delivery mechanism TBD — repo file, API endpoint, or push). The watch surfaces a **notification sound** when an update arrives. Latency is irrelevant — the notification is the only instant thing. Whatever the round-trip time, the user just gets pinged when it's done.
- [ ] **Phone-free default (promotional emphasis, 2026-11-25):** The default MVP assumption is that the watch works **without the phone entirely** for capture. Mic, storage, and the local outbox all live on the watch, so a user can record a series of batched problems throughout the day — at work, on a walk, wherever — with zero phone involvement. The phone (or any Wi-Fi) is only needed later as an optional flush step to push the queue upstream. This is a headline selling point for the promotional page: *capture all day, sync when you can.* Do **not** frame the phone as required for the core experience; frame it as the optional uplink. Homepage/wear copy should say something like: the watch holds everything locally until a connection appears, then uploads the whole batch at once.
- [ ] **Fast path vs slow path (brainstormed 2026-11-25):** Slow path = anything touching raw user input (capture, sanitization, PII removal, review) — must batch. Fast path only fires *after* the slow path has produced a clean, trusted artifact (e.g. a finished lamp repair guide). At that point the data is safe to query instantly. Watch sends a short intent over Bluetooth ("next step", "list steps", "summarize") to the phone; the phone resolves it against the local artifact and pings the answer back — sub-second round trip, watch stays a thin client. No full on-device model needed for template-style queries. Edge case: phone not nearby → tiny on-device keyword matcher over a cached summary, or a message to reconnect. Boundary question: simple retrieval over trusted data = fast path; anything implying new information (e.g. "is this fixture safe to touch with power on?") may warrant a quick server check even on the fast path, since it's no longer just reading what was already reviewed.
- [ ] **When ready:** open a separate to-do file (e.g. `todos/cursor-wearos-ios-expansion.md`) with full native-app task breakdown, or have Cursor scaffold from this section.

---

## 8. Extension breakage-monitoring pipeline (added 2026-11-25)

- [ ] **Daily health checks:** Automated pings to each supported social network's DOM selectors (Nextdoor, Facebook, X, Instagram, Reddit, etc.) — flag when a harvest returns zero results, meaning a platform rewrote its markup and the extension's selectors broke silently.
- [ ] **Hot-patch mechanism:** When breakage is detected, generate a patched selector set plus any additional harvest metadata needed, without allowing arbitrary scripts. Patches are stored in the repo alongside the group-tracking data for those same networks.
- [ ] **Delivery path:** Devices do **not** pull from the git repo directly. They poll the **API**, which reads the repo locally, verifies the signed manifest (server holds the signing key; devices ship with the public half), and serves only pre-vetted artifacts. A bad or unsigned patch is rejected before it reaches any client.
- [ ] **Rollback:** Patches roll back the same way a bad ticket gets discarded — versioned manifests, atomic apply, prior version retained.
- [ ] **Alerting:** Networker team gets notified on zero-result detection so a human can confirm the patch before or alongside automated apply, depending on severity.
- [ ] **Repo access posture:** Repos are public for read transparency but AI-only for write; the API + signing key is the real perimeter, not repo visibility settings.

---

## 9. Networker local group registry + refresh pipeline + batch dedup (added 2026-11-25)

### 9.1 Local group registry (extension UI)
- [ ] **Track button rule:** If the extension does not recognize the current page in local storage (API recognition is fine either way), show a **"Track this page"** button. Hitting it stores the group (URL-based identity, e.g. Facebook group URL) in **local storage only** — nothing server-side. The button flips to **"Untrack"** on repeat hit.
- [ ] **Refresh button stays separate:** Refresh is always available (threads change at any time) and is its own control. It must **not** be conflated with tracking.
- [ ] **Tracked-pages list UI:** The extension UI shows all locally tracked pages; Networker clicks one to jump back, or hits one **"Automate all"** button that visits each tracked page in turn and runs the gather automation on each.
- [ ] **Full-screen gather overlay:** During automated gathering of all threads and sub-threads, show an overlay at the highest z-index covering the page — blocks interaction so nothing gets half-captured, shows progress (how far along, estimated time remaining), and signals when the run is complete. Doubles as a trust signal that the extension is working, not frozen.

### 9.2 Refresh = full pipeline (no confirm screen)
- [ ] Refresh automatically runs the complete gather automation and, **only after it finishes**, matches/sends the batch to the API server. No intermediate "batch it, send to server" confirm UI — the overlay's status is the review surface.
- [ ] The old batch-and-send UI is retired for the refresh path (it existed for manual review-before-commit; refresh skips that).

### 9.3 Server-side batch dedup (latest-wins)
- [ ] **Dedup key:** group + Networker (same group, same person). No timestamps in the batch content itself — a later scan of unchanged content must **not** become unique just because of a newer timestamp. Content must be actually unique to pass.
- [ ] **Latest-wins:** If two non-duplicate batches arrive for the same group by the same Networker, keep only the latest and drop the older one entirely (not merged — swapped).
- [ ] **Exact duplicates:** Rejected cleanly so the extension knows not to retry. Additionally, batches land in a **private queue repo** where Git itself won't create a commit for byte-identical payloads — so the rejection path mainly fires on near-duplicates.
- [ ] **Timestamp separation:** Timestamps are stored in the git commit metadata (commit message / commit reasoning), never in the content payload. Same post shows the same timestamp across scans; if a refresh produces diffs on unchanged content, that flags an unstable field (relative timestamp, live view count, typing indicator) to strip from the canonical hash. Diffs become a self-improving accuracy diagnostic for the extension.

### 9.4 Asset dedup via IPFS hashes + Bunny
- [ ] Assets (images, reduced video stills) are gathered and uploaded to Bunny through the API server, but the server determines true uniqueness using **IPFS content-addressed hashes** (same bytes → same hash regardless of when/where uploaded).
- [ ] On ingest the API computes the hash, checks against what's already in Bunny, and only pushes new blobs. Two Networkers harvesting the same photo from different groups share one hash and one stored copy, referenced by both.

---

## 10. Infrastructure migration: Rackspace Spot shutdown (DONE 2026-11-28)

> **Completed 2026-11-26–28:** Workloads, Relay mesh (`pub1`/`mesh1`/`mesh2`), QuizGate intake (`api.quizgate.app` → `172.234.148.70`), Cleverchat (`api.clevertree.chat`), Ergo IRC, and Vercel DNS records migrated to Linode; Spot K8s/scripts/remotes retired. Only remaining pre-Dec-8 check: verify any Nov 17–26 `Maildir` or post-Nov-24 `quizgate-users` state on the old `iad1` host before the Dec 8, 2026 wind-down.

**Historical context:** Rackspace Spot is shutting down. Wind-down date: **Tuesday, December 8, 2026 at 5 PM Central**. After that, workloads terminate and data becomes inaccessible. Caused by a security incident on Nov 17 (unauthorized pods, secrets read, tokens potentially exposed). Customers must rotate all credentials immediately.

### Current usage (from Gmail receipts)
- General Virtual Server Large instances across Hong Kong, Chicago, Washington DC + persistent volumes.
- Recent bills: ~$6–10 per 15-day cycle.
- Relay stack (Rust binaries, IPFS, voice/TTS) runs on these.

### Migration plan
- **CPU / general-purpose VMs:** Hetzner (best price/performance, EU + US), Linode (best regional spread: Tokyo, Singapore, etc. — good for Japan), DigitalOcean (simplest). All take plain Docker or native Rust binaries. No China needed (traffic is mostly bots); Japan is desired via Linode Tokyo.
- **GPU batch server (sanitization, TTS, video):** 
  - RunPod serverless L4 (scales to zero, good for bursty low-volume) or community L4.
  - AWS g6.xlarge L4 spot as fallback (cheaper in some zones, but interruptible and zone-tied pricing).
  - Estimated cost for ~0.5 hour GPU/day: **$3–12/month** depending on provider/spot vs serverless.
- **Pattern:** Lightweight CPU nodes enqueue TTS/video jobs; GPU batch processes asynchronously; API caches results (content-addressed) so repeats never re-hit GPU.
- **MLT video:** Mostly CPU-bound (design debt); GPU helps encode/scale only. Not a blocker for migration.
- **Abstraction:** Extract credential/deploy layer from `deploy-to-rackspace.sh` so next provider swap is config, not rewrite.
- [x] **Action items:** Spot tokens/kubeconfigs retired; live services migrated onto Linode `pub1`/`mesh1`/`mesh2` + metered providers (check any Nov 17–26 old-`iad1` stateful data before Dec 8).

---

## Out of scope

- Changing the businesses / people / projects sections (separate pass).
- Modifying the extension itself or any service worker behavior (breakage monitoring is a *new* extension-adjacent system, not a change to existing SW code).
- GitLab-side deploy automation changes.
- Updating `docs/simple-max.md` (already merged; this to-do only covers the *public site* presentation of it).
- Building actual Wear OS or watchOS apps in this pass (section 7 is roadmap context only).

---

## Done when

Homepage hero and Be a Networker section match the draft, diagram is live on the page, optional `/networkers` page exists, build is clean, the GitLab mirror has the same changes ready for Vercel, the wearable/iOS roadmap is documented for the next to-do, the extension breakage-monitoring pipeline is specified, the Networker local registry + refresh pipeline + batch dedup + IPFS asset dedup rules are documented, and the Rackspace Spot migration investigation is captured for action before Dec 8.
