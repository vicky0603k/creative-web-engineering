# Lab test report

Run: 2026-12-19T11:31:40.660Z · Chromium (Playwright) · headless numbers are for before/after comparison, not field data.
Each page: wheel-scrolled at 1440x900 and 390x844, normal and prefers-reduced-motion.

## PASS · 10-reveal-from-behind (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 10-reveal-from-behind ?mode=fixed

- motion @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 204ms
