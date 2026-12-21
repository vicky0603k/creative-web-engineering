# Lab test report

Run: 2026-12-21T08:00:42.738Z · Chromium (Playwright) · headless numbers are for before/after comparison, not field data.
Each page: wheel-scrolled at 1440x900 and 390x844, normal and prefers-reduced-motion.

## FAIL · h06-text-window (default)

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0.035, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0.006, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 144ms

## PASS · h15-look-out-gl (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0.005, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0.003, stuck-invisible 0, errors 0, overflow 0px

## FAIL · h21-story-bar (default)

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 2, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@390: <figure> "The avenue, from above" was in the viewport but never visible (not visible)
- no-preference@390: <img> "The avenue below the house, car lights tracing curves at sun" was in the viewport but never visible (not visible)
