# Reference QA

Chromium rendering via inlined local CSS and SVGs because direct local HTTP navigation was blocked. Distributed relative paths still need deployment testing; no live URL access. Static room placeholder, not room QA.

| Width | Overflow | Anchors | Images | H1 | FAQ opens |
|---|---|---|---|---|---|
| 1440 | Pass | Pass | True | 1 | True |
| 390 | Pass | Pass | True | 1 | True |
| 768 | Pass | Pass | True | 1 | True |
| 320 | Pass | Pass | True | 1 | True |

## Representative contrast
| Foreground | Background | Ratio |
|---|---|---|
| #233C4D | #FFFFFF | 11.51:1 |
| #465D63 | #F3F8F6 | 6.51:1 |
| #465D63 | #E4F1ED | 6.02:1 |
| #FFFFFF | #23634F | 7.07:1 |
| #23634F | #E4F1ED | 6.10:1 |
| #F5D37B | #233C4D | 7.94:1 |
| #E4F1ED | #233C4D | 9.92:1 |
| #92501B | #F3F8F6 | 5.78:1 |

These are sampled ratios, not full WCAG conformance. Live room, connector, external link reachability, localization, production keyboard/screen reader/zoom, contact and legal review remain unverified.

## v1.1 polish checks
- Re-rendered all five previews from the revised template using the same inlined local reference workflow. The two hero PNGs are byte-identical to v1.
- Visually checked desktop and mobile navigation and room crops: Ask, Networkers, Knowledge, Businesses, FAQ; explicit STATIC REFERENCE · ROOM PLACEHOLDER, #ga-general and PublicChatShell note. About remains a footer destination only.
- Metadata in copy/seo.json matches HTML. FAQ, claim table, Networkers deep page, IA, all link targets, hero and #room markup unchanged; only the desk alt/caption changed in the rendered body.
- Existing art, CSS layout and palette values unchanged. No product docs, live endpoints or deployed room were tested.
