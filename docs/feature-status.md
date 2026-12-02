# MyProblem feature status

Single source of truth for what is Available, Pilot, Experimental, Planned, or Not available. Marketing, `/dev`, and legal pages should match this file.

| Feature | Status | Notes |
| --- | --- | --- |
| Public help room (`#ga-general` on `/`) | **Available** | Free, no account. Conversations are public. |
| AI-organized findings (SI panel) | **Available** | Organizes claims and tracked problems; does not vote or pick winners. Consumer copy says “AI”; tech docs may say SI. |
| Dedicated channel pages (`/c/…`) | **Available** | Allowlisted channels only. |
| Public example tickets (`/t/…`) | **Pilot** | Curated seeds (e.g. garage ring power). Ephemeral Intake tickets may be `noindex`. |
| Networker role | **Pilot** | Gather from communities you already visit; batch scrub; no auto-post. |
| Clevertree Chat Chrome extension | **Available** | [Chrome Web Store](https://chromewebstore.google.com/detail/clevertree-chat/pbhcpphmeikecencojgnblfkmejfmgol). Website room stays available without it. |
| Craft SI boards (e.g. Savannah cat rescue) | **Pilot** | Channel-specific SI markdown + tickets carousel. |
| Private chat / confidential tickets | **Planned** | Paid lane for privacy + infra/provider cost—not better AI. |
| Tips / Stripe tipping | **Planned** | Optional support; never required for public help. |
| Business verification / lead marketplace | **Not available** | Public participation is free; no purchased leads. |
| MyProblem Android APK | **Not available** | Retired; phone chat is Clevertree Chat. See `docs/android-retired.md`. |
| Knowledge articles (`/knowledge`) | **Pilot** | Curated provisional lessons; not mass SEO spam. |
| Public problems index (`/problems`) | **Pilot** | Curated tickets only (e.g. garage-ring-power). |
| Region pages (`/regions/georgia`, `/regions/israel`) | **Available** | Thin pilot explainers. |
| Vercel Analytics + Speed Insights | **Available** | Privacy-conscious; no ad pixels. See `docs/phase2-ops.md`. |
| Playwright responsive smoke | **Available** | `npm run test:e2e` at 375/768/1280. |
| Chrome Web Store listing | **Planned** | Until then: load-unpacked zip. Human upload: `docs/phase2-ops.md`. |
| Hebrew / RTL | **Planned** | Deferred past Phase 2. |

## Status meanings

- **Available** — shipped for general public use in pilot regions (and for public room use worldwide).
- **Pilot** — live for limited audiences or curated demos; expect change.
- **Experimental** — usable with rough edges; labeled as preview.
- **Planned** — intended; do not market as live.
- **Not available** — retired or out of scope for now.

Last updated: 2026-11-29
