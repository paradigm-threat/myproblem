# Open Commons-inspired proposal

This is a proposed cool daylight / ink / commons-green direction, not an extraction of `design/myproblem-design/`. The proposed tokens and typographic MyProblem. wordmark are optional concepts only. Production must map to the actual Open Commons tokens and approved mark/favicon. No new mascot. Prefer approved existing guy-in-chair art from the catalog after verifying rights and path; the desk graphic is a temporary concept for preview only, not fake app UI.

- Ink #233C4D; muted #465D63; action #23634F; action hover #194B3B; paper #F3F8F6; sky #E4F1ED; gold #F5D37B; line #B6CEC8; white #FFFFFF; focus #92501B.
- Lato / Inter / Arial fallback, no bundled fonts or downloads. Use existing font tokens in production. H1 43–84px, H2 35–55px, body 17px, fine text 12–13px. Strong readable hierarchy.
- 8px spacing base, content max 1140px, 16px standard radius. Wide hero split; live room follows; full-width Networker feature; plain editorial sections, compact native FAQ.
- Primary solid button asks; secondary outlined Networker path. Both have clear focus and labels. Never change live chat chrome to match placeholder. On mobile, stack CTAs, columns and steps; preserve room controls through original component.
- Art: SVG/PNG concept only, no real messages, tickets, or PII. Dossier uses abstract redaction marks; no implied production UI.

## Motion
1. Smooth anchor scrolling only when reduced motion is not requested.
2. Subtle 150ms button hover feedback; no bouncing or glow.
3. Optional one-time desk attention indicator fade, not a simulation of actual alerts; do not repeat or autoplay. Disable for reduced motion.

## Accessibility intent
Semantic headings, skip link, native details, keyboard focus, meaningful alt, no color-only meaning; production room keyboard and screen-reader flow must be tested. All text colors must meet AA on actual backgrounds. Verify zoom, localized layout, touch targets and focus after mounting room.
