# Phase 2 ops checklist (human)

Engineering shipped: knowledge/problems/regions pages, Playwright smoke matrix, Vercel Analytics + Speed Insights. These steps need your accounts.

## Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console).
2. Add property **URL prefix**: `https://myproblem.app` (or Domain property if you prefer DNS).
3. Verify via the method Google offers (HTML tag, DNS TXT, or already-verified Vercel/domain).
4. **Sitemaps** → submit: `https://myproblem.app/sitemap.xml`
5. Confirm Coverage / Pages after Google fetches; fix any unexpected `noindex` on landings.

## Bing Webmaster Tools

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Add `https://myproblem.app`.
3. Import from Google Search Console if available, or verify separately.
4. Submit sitemap: `https://myproblem.app/sitemap.xml`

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

Hebrew/RTL, private chat launch, business verification, actual CWS/GSC clicks above.
