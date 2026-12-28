# MyProblem marketing kit — generation prompt

Paste the fenced `text` block below into ChatGPT (or another design-capable model). It cannot browse the live site; the inventory is self-contained. Same process as QuizGate / Clevertree hub: generate a reviewable kit → human sign-off → implement into `myproblem`.

**Product north star for this kit:** community “guy in the chair” + bring-your-own AI/SI — volunteers leave authenticated bots running so public help stays free, transparent, and local.

```text
You are a senior product + brand designer / UX writer redesigning the public marketing story for MyProblem (myproblem.app). You cannot browse the live site — use ONLY the inventory and product brief below. Do not invent features, legal status, or products that contradict this brief.

══════════════════════════════════════
NON‑NEGOTIABLES
══════════════════════════════════════
1. This redesign is COPY + PRESENTATION for myproblem.app public marketing (home narrative + related marketing sections / deep pages guidance). Do NOT redesign Clevertree Chat room chrome internals, the Chrome extension Options UI, QuizGate, clevertree.net hub, admin tools, or Relay gateway admin.
2. Preserve the homepage public help room as a real product surface (inline `#ga-general` / Ask for help). Marketing may wrap and reorder around it, but do not replace the live room with a fake chat mock as if it were the product.
3. Product role name is **Networker**. “Guy in the chair” is allowed as promotional / cultural shorthand (Ned Leeds / Rev. Will Nicholas essay) — never as the Options / IRC / extension label.
4. Public help stays free; no tip-push on the homepage; no ads; no paid rankings; no artificial feature gates on the public path (Simple Max).
5. Honesty: Clevertree LLC ships today; one umbrella nonprofit is a goal — do NOT claim a filed 501(c)(3) or tax-deductible gifts. Public MyProblem stays free; private hosted-inference fees are proposed, not live.
6. Terminology: introduce as **AI/SI**; prefer **SI** when a shorter term is needed. **The endpoint agent is up to you** — SI, ordinary AI, or human Networker effort. Align with QuizGate/Clevertree language.
7. Safety: no deep scraping, no headless logins, no bot behavior that platforms hunt. Extension gather is shallow, session-bound, human-browsing. Never auto-post to origin social networks.
8. Brand spelling: company Clevertree (never CleverTree). Product MyProblem. Prefer SI in product language; AI fine in accessible explanations.

══════════════════════════════════════
NEW NORTH STAR (lead with this — get a lot of this into the copy)
══════════════════════════════════════
MyProblem is the **community version** of Clevertree’s public-utility vision:

Many people — “guys in the chair” / Networkers — bring their own AI/SI setup to the endpoint. They authenticate safely, leave automated bot curation running on their own computers, and get prompted only when something needs human attention. Effort on their part approaches zero. Together they do the high-level curation communities need so everyone can benefit from a **free public utility of AI/SI** without relying on:
- paid subscriptions as the only path to useful help, or
- isolated private chat contexts that hide the learning.

Communities learn from **nearby stories** — problems and solutions around them — while knowing **exactly what facts are published**:
- What’s in the repo / tip / knowledge record
- What has been said about a problem and its history
- That material was **redacted**: no PII shown in the public record
- Yet the **problem and solution remain available in useful detail**
- With **local recommendations and services** that may provide the end help

Contrast with how AI often works today: opaque models, hidden context, you can’t see what was retained or said. MyProblem’s public path aims for the opposite — inspectable, redacted, community-visible dossiers and lessons.

Volunteers + their automated bots make this possible **now**, at community scale, without waiting for a single central AI subscription to fund every neighborhood.

Hierarchy on the page:
1. Public help for askers (still primary entry — ask in the room)
2. Community BYO AI/SI + guy-in-the-chair Networkers (the new hero of the marketing story)
3. Transparency: git/repo visibility, redaction, nearby stories
4. Local businesses / services as optional end helpers (zero obligation)
5. Safety, Simple Max, public vs private, how to start (extension + leave bot running)
6. Link to Clevertree public-utility vision (secondary)

Tone: civic, neighborly, practical, hopeful — not crypto, not surveillance, not “AGI will save you,” not VC pitch. Effort-approaching-zero for volunteers should feel empowering, not extractive.

══════════════════════════════════════
WHAT EXISTS TODAY (inventory — cannot browse)
══════════════════════════════════════
Host: https://myproblem.app (Next.js app; Vercel project myproblem). Georgia & Israel pilots.

Current home (summary):
- Hero: “Help belongs to everyone.” Ask / share / AI organizes. Free public help. No account. No paid rankings.
- Inline public chat room (`#room` / `#ga-general`) as SoT ask surface
- Examples chips; links to /problems, /knowledge, /how-it-works
- How it works: Ask → People advise → AI organizes (doesn’t decide who’s right)
- Businesses: good neighbors; $0 sub; no purchased leads; ignore OK
- Networkers / guy in the chair: Ned Leeds / Will Nicholas essay link; art `/networkers-guy-in-chair`; CTAs to /networkers, /extension
- Simple Max: public free; private help planned (privacy/infra, not better-AI paywall)
- About / contact

Deep pages (keep linked; rewrite guidance in secondary-pages.md):
- /networkers — Belong → Gather (extension) → Batch scrub → Human replies (never auto-post)
- /extension — Clevertree Chat Chrome extension (Web Store + unpacked docs)
- /how-it-works, /about, /businesses, /problems, /knowledge, /privacy, /terms
- /il Hebrew home (note: English kit first; Hebrew is a follow-on, not required in v1 kit)
- /how-we-run redirects to /about#simple-max

Product facts to respect:
- Networker gather via Clevertree Chat extension; Options/Networker features off by default
- Batch path strips PII, scrubs photos, video→stills; review before any trim return to origin networks
- Tips / dossiers in regional Relay git; public stills only; no names/streets/phones/emails on server tips
- Tickets mint when batch SI decides traffic needs tracking — not every chat post
- Public chat + channel AI/SI free; private chat = future paid lane
- Businesses: $0 to join preferred forever; may ignore any request
- Contact: ari@clevertree.net (and related) — verify before publishing if used
- Design SoT exists: design/myproblem-design/ (Open Commons) — prefer adapting existing tokens/art over inventing a new brand identity
- Existing guy-in-chair photography/illustration exists — prefer it (labeled appropriately) over inventing a new mascot unless optional concept

Known URLs:
- https://myproblem.app
- https://myproblem.app/networkers
- https://myproblem.app/extension
- https://myproblem.app/businesses
- https://myproblem.app/how-it-works
- https://myproblem.app/about
- https://myproblem.app/privacy
- https://myproblem.app/knowledge
- https://myproblem.app/problems
- https://clevertree.net (hub / public utility vision)
- https://quizgate.app (sibling education product — mention lightly if at all)
- https://oddrev.com/2020/03/20/my-hero-ned-leeds-the-guy-in-the-chair/ (essay attribution; keep credit)

══════════════════════════════════════
CONTRADICTIONS / WHY WE NEED A RESET
══════════════════════════════════════
Call these out and resolve them:

1. Hero still leads with generic “AI organizes” — underplays community BYO AI/SI and volunteer bots left running.
2. Guy-in-the-chair is a mid-page promo; it should carry the community public-utility story without demoting askers.
3. Transparency (inspectable repo, redaction, nearby stories) is product-real but barely marketed vs opaque AI.
4. “AI organizes” can sound like Clevertree-hosted central AI; new story: many authenticated endpoints, volunteer-owned agents, effort → 0 with attention prompts.
5. Networkers page is gather/extension-heavy; needs BYO bot curation + “leave it running” + prompt-when-needed loop.
6. Multi-page essays (about / how-it-works / networkers / businesses) partially repeat; unify home narrative, keep deep pages as detail.
7. Subscriptions / isolated contexts: call out explicitly as what communities should not have to depend on for public learning.
8. Hebrew /il and room embed complexity: English marketing kit first; preserve embed behavior; don’t break pilots.

══════════════════════════════════════
TARGET USER FLOWS (uniform)
══════════════════════════════════════
Two primary paths (both on one coherent home):

A) Asker (anyone)
1. Ask in the public room — free, no account.
2. See neighbors + organized findings.
3. Follow public problem history / knowledge when useful — knowing what’s published and that PII was redacted.
4. Optionally connect with local services when ready.

B) Networker / guy in the chair (volunteer)
1. Belong where you already help (groups, neighborhood).
2. Bring your own AI/SI (authenticated, safe) — or start human-only.
3. Gather with the extension (shallow, your session).
4. Leave automated curation running; get prompted when attention is needed — effort approaching zero.
5. Human replies on origin networks never auto-posted.
6. Public record stays redacted + detailed enough to help the next neighbor.

Secondary: businesses (zero obligation), privacy/terms, Clevertree vision link.

══════════════════════════════════════
CLAIM BOUNDARIES (must include table in positioning.md)
══════════════════════════════════════
| Topic | Use | Avoid |
|---|---|---|
| Public utility | Free public help / public AI/SI access as community goal | Claiming city-scale deployed utility or 501(c)(3) today |
| BYO AI/SI | Volunteers run own agents at endpoint; authenticated; leave running; prompt on attention | Guaranteed every bot vendor works; Clevertree babysits every neighborhood |
| Effort | Approaches zero with automation + prompts | “Zero work forever” / unattended posting to Facebook/Nextdoor |
| Transparency | Inspectable tips/KB/repo history; redacted public facts | Absolute anonymity guarantees; “nothing ever leaks” |
| PII | No raw PII on public tips; scrub/redact pipeline | Showing real addresses/phones as examples |
| Nearby stories | Local lessons and recommendations | Doxxing; scraping private groups |
| Auto-post | Never auto-post to origin networks | Implying bots reply as the user |
| Gather | Extension, session-bound, human browsing | Headless scrape / credential stuffing |
| Businesses | $0 preferred; ignore OK; not purchased leads | Lead-gen marketplace claims |
| Private lane | Planned; funds privacy/infra — not better public AI | Paywalling public help |
| Guy in the chair | Promo shorthand + essay credit | Replacing product term Networker in UI copy |
| AI/SI | AI/SI then prefer SI; endpoint agent up to you (incl. human) | AGI required; SI means surveillance |

══════════════════════════════════════
DESIGN DIRECTION
══════════════════════════════════════
- Prefer existing Open Commons / MyProblem design tokens and guy-in-chair artwork when described; label new marks optional.
- First viewport: brand MyProblem as hero-level + one headline + one short support line + CTA group (Ask · Be the guy in the chair / Help as a Networker). Room may sit immediately under hero (product truth) — if so, keep marketing chrome calm so the room doesn’t fight the story.
- Avoid purple AI brochure, cream+terracotta cliché, neon crypto, dark cyberpunk-first, emoji spam, floating promo badges.
- Show transparency visually as a concept (dossier / repo / redaction check) — concept only, not fake PII or real tickets.
- Show “leave the bot running / attention ping” as a calm desk / chair metaphor alongside existing guy-in-chair art.
- Cards only where interaction needs a container; QuizGate-style featured band for Networker/BYO story after asker path.
- Motion: 2–3 subtle notes; honor prefers-reduced-motion.
- Desktop + mobile preview PNGs required.

══════════════════════════════════════
COPY MUST INCLUDE (explicit beats — weave into home, don’t bury)
══════════════════════════════════════
- Bring your own AI/SI at the endpoint — many volunteers, not one central subscription.
- Safe + authenticated setup; high-level curation.
- Leave bots running on your computer; prompt when attention needed; effort approaching zero.
- Communities benefit from free public AI/SI utility without subscription lock-in or isolated hidden contexts.
- Learn from nearby stories.
- Know exactly what facts are published; what’s in the repo; what’s been said about the problem and history.
- See that everything was redacted and no PII was shown — yet problem + solution detail remains available.
- Local recommendations and services that may provide the end service.
- Volunteers + automated bot curation make this possible now.
- Guy in the chair / Networker cultural frame with essay credit.
- Endpoint agent is up to you (SI, AI, or human).

══════════════════════════════════════
DELIVERABLES (kit package)
══════════════════════════════════════
Produce folder `myproblem-kit-v1/` with:

1. `KIT_README.md` — review order, IA anchors, launch blockers, do-not-touch, ready/not-ready.
2. `copy/positioning.md` — north star, hierarchy, claim boundaries, glossary (Networker, guy in the chair, BYO AI/SI, tip/repo transparency, redaction, Simple Max, endpoint agent).
3. `copy/home.md` — full homepage marketing copy in section order (note how it wraps the live room).
4. `copy/networkers.md` — rewritten Networkers deep page emphasizing BYO bot leave-running + prompts + transparency.
5. `copy/secondary-pages.md` — about / how-it-works / businesses / extension / privacy guidance; what to demote.
6. `copy/seo.json` — title, description, OG, 6–10 FAQ topics including BYO AI/SI, transparency, PII, auto-post, effort/prompts.
7. `design/guide.md` + `design/tokens.css` (+ optional tokens.json).
8. `template/index.html` + `template/style.css` — static semantic reference; use a clearly labeled **room placeholder** (do not fake live messages as real). Real product URLs from inventory.
9. `assets/` — concept illustrations (BYO desk/bot running, transparency/redaction dossier, nearby stories); reuse guidance for existing guy-in-chair art; OG 1200×630; optional mark note.
10. `preview/` — desktop-hero, desktop-full, mobile-hero, mobile-full (tablet optional).
11. `MIGRATION.md` — Next.js `src/app/page.tsx` integration notes; preserve PublicChatShell / extension detect; don’t break /il without a note; no tip-push.

Tone: calm, civic, neighborly, honest. Lots of the BYO / transparency / nearby-stories language in plain words.

══════════════════════════════════════
OUTPUT FORMAT
══════════════════════════════════════
Return as downloadable zip (or clear file tree). Start KIT_README with the creative direction one-liner. End with explicit ready-to-implement / not-ready checklist and remaining unknowns (exact MCP/bot connector steps if not in brief → mark as TODO pointing to product docs, don’t invent wire formats).
```

## After the kit returns

1. Review previews + claim table + Networkers copy for BYO / leave-running / transparency beats.
2. Correction pass if hero still undersells community endpoints or overclaims automation.
3. Implement into `myproblem` only after sign-off; preserve live room + extension behavior.
