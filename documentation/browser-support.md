# Browser support for the features the lab uses

Source: MDN browser-compat-data (main branch), fetched 2026-12-19. Versions are the first stable release with
unprefixed support. "Lab use" says where we rely on it and what happens without it.
Re-check before a project ships: this table ages.

| Feature | Chrome | Firefox | Safari | Lab use | Without it |
|---|---|---|---|---|---|
| `animation-timeline` / `view-timeline` / `scroll-timeline` | 115 | 159 | 26 | 07, 10, 11 mask-css, 19, 20, 21 | GSAP fallback (07), static end state (10, 21), stepped JS (19, 20) |
| `animation-trigger` / `timeline-trigger` | 146 (experimental) | no | no | none | do not use yet |
| `interpolate-size` | 129 | no | preview only | none | animate grid-template-rows instead |
| `view-transition-name` (same-document) | 111 | 144 | 18 | none yet (category J) | instant change |
| `position-anchor` (anchor positioning) | 151 | 151 | 27 | none | JS positioning |
| `mask-image` unprefixed | 120 | 53 | 15.4 | 11 mask, mask-css | older Safari needs `-webkit-mask-*` |
| `:has()` | 105 | 121 | 15.4 | 18 (lab chrome only) | cosmetic only |
| Container queries (size) | 105 | 110 | 16 | none yet | media queries |
| `scroll-state()` container queries | 133 (experimental) | no | no | none | do not use yet |
| `text-wrap: pretty` | 117 | no | 26 | all pages | normal wrapping, harmless |

**Not verified this session** (used, but no MDN data fetched): `overflow: clip` (07, 10, 21; declared after
`overflow: hidden` so old browsers keep clipping), `svh` units (declared after `100vh`), and
`document.startViewTransition` (the MDN fetch failed). Fetch these before relying on them in a project.

## Caveats found by testing, not in the tables

- **`overflow: hidden` breaks `view()`.** An element with `overflow: hidden` is a scroll container, so
  `animation-timeline: view()` on anything inside it tracks that box instead of the page, and the
  animation never moves. Use `overflow: clip`. Measured on 07: frozen at -23.85 px at every scroll
  position with hidden; -37 → -27 → -17 px with clip. Catch it with `tools/anim-probe.mjs`.
- **Sticky children barely move in `view()`.** A stuck sticky element stays in place on screen, so its own
  view timeline hardly progresses. Put a named `view-timeline` on the tall parent and reference it (10).
- **Video scrubbing needs HTTP byte ranges.** Without `Accept-Ranges` / 206 responses Chromium reports
  `seekable` as [0, 0] and every `currentTime` write is silently ignored (17, measured). Production hosts
  generally serve ranges; a hand-rolled static server may not. Check with
  `curl -sI -H "Range: bytes=0-99" <video-url>` → expect `206`.
- **Playwright's bundled Chromium plays H.264.** `canPlayType('video/mp4; codecs="avc1.640028"')` returned
  "probably" in bundled Chromium, Chrome and Edge, so headless MP4 tests are valid.
