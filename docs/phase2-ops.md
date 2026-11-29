# Phase 2 ops checklist (human)

Engineering shipped: knowledge/problems/regions pages, Playwright smoke matrix, Vercel Analytics + Speed Insights. These steps need your accounts.

## Google Search Console

**Done (2026-11-29):** Domain property `myproblem.app` is live; sitemap `https://myproblem.app/sitemap.xml` submitted successfully (12 pages discovered at last GSC read).

Optional follow-up: watch Coverage / Pages for unexpected `noindex` on landings.

## Bing Webmaster Tools

**Done (2026-11-29):** All properties already in the Bing account accepted sitemap submit and reached **Success** (0 errors / 0 warnings):

| Site | URLs discovered |
|---|---|
| myproblem.app | 25 |
| paradigmthreat.net | 772 |
| stephanieskinnerfamilydental.com | 12 |
| forgottenfuturebook.com | 9 |
| clevertree.net | 6 |
| clevertree.chat | 4 |
| gordonstonartfair.com | 4 |
| songwalker.net | 4 |
| thirdstory.site | 4 |
| snesology.org | 2 |
| relaygateway.net | 1 |

No HTML meta verification was required for these properties (Bing already treated them as owned/imported).

### IndexNow (2026-11-29)

Committed + pushed; production keys verified live; URLs re-submitted (HTTP 200/202):

- `myproblem.app`: `npm run indexnow` (25 URLs)
- `clevertree.chat`: `node scripts/submit-indexnow.mjs` (4 URLs)
- `stephanieskinnerfamilydental.com` / `www`: `INDEXNOW_BASE_URL=https://www.stephanieskinnerfamilydental.com node scripts/submit-indexnow.mjs` (12 URLs)

Bing’s IndexNow portal page may still show the marketing “Get Started” CTA even after API submits succeed; treat API 200/202 + live `/{key}.txt` as the verification signal.

### Bing Site Scan (2026-11-29)

Sitemap-scoped Site Scans queued for all 11 Bing properties (email updates to the Bing account owner). Results appear under **Site Scan** as they finish; revisit to fix any concrete errors/warnings Bing reports.

## Chrome Web Store (Clevertree Chat)

Store listing is optional; load-unpacked zip already works.

1. Follow [clevertree-chat/docs/chrome-web-store.md](../../clevertree-chat/docs/chrome-web-store.md).
2. Pack: `bash scripts/pack_extension.sh` in `clevertree-chat`, then copy zip to MyProblem `public/downloads/` if needed.
3. Developer Dashboard → New item → upload zip → fill listing (consumer copy in that doc) → submit for review.
4. After approval, update extension page Store URL on clevertree.chat and myproblem.app.

## Analytics / CWV

- Production includes `@vercel/analytics` and `@vercel/speed-insights` (no ad pixels).
- Review Web Analytics + Speed Insights in the Vercel project dashboard after traffic accumulates.
- Target: LCP / INP / CLS healthy at p75 on `/` and a knowledge article.

## Playwright smoke

```bash
cd myproblem
npm run test:e2e:install
PLAYWRIGHT_BASE_URL=https://myproblem.app npm run test:e2e
# or against local: npm run build && npm run start & PLAYWRIGHT_BASE_URL=http://127.0.0.1:3000 npm run test:e2e
```

Widths covered: 375, 768, 1280.

## Still deferred

Hebrew/RTL, private chat launch, business verification, Chrome Web Store dashboard submit.
