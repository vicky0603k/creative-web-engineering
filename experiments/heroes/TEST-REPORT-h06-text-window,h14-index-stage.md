# Lab test report

Run: 2026-12-21T08:29:28.410Z · Chromium (Playwright) · headless numbers are for before/after comparison, not field data.
Each page: wheel-scrolled at 1440x900 and 390x844, normal and prefers-reduced-motion.

## FAIL · h06-text-window (default)

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0.035, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0.006, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 247ms

## PASS · h14-index-stage (default)

- motion @1440: p95 frame 16.8ms, LoAF 5, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 1, CLS 0.006, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
