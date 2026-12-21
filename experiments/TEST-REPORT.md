# Lab test report

Run: 2026-12-19T18:28:48.861Z · Chromium (Playwright) · headless numbers are for before/after comparison, not field data.
Each page: wheel-scrolled at 1440x900 and 390x844, normal and prefers-reduced-motion.

## PASS · 01-line-mask-reveal (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 02-clip-reveal (default)

- motion @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 03-hero-expand (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 03-hero-expand ?mode=pin

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 1.426, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 1.494, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: CLS 1.426 > 0.1, largest shifts: 0.994 <div.expand__stage>; 0.432 <div.expand__stage>
- no-preference@390: CLS 1.494 > 0.1, largest shifts: 0.981 <div.expand__stage>; 0.513 <div.expand__stage>
- reduce@1440: long animation frame of 244ms

## PASS · 04-horizontal-gallery (default)

- motion @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 04-horizontal-gallery ?lenis=1

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 05-stacked-cards (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 06-sticky-story (default)

- motion @1440: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 07-parallax (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 08-hover-preview-magnetic (default)

- motion @1440: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 131ms

## PASS · 09-section-overlap (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 10-reveal-from-behind (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 10-reveal-from-behind ?mode=fixed

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 11-mask-lab (default)

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 11-mask-lab ?tech=clip-inset

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 11-mask-lab ?tech=clip-circle

- motion @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 11-mask-lab ?tech=mask

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 11-mask-lab ?tech=mask-css

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 12-text-window (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 12-text-window ?tech=layer

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 13-image-to-image (default)

- motion @1440: p95 frame 16.9ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 3, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@390: long animation frame of 232ms

## PASS · 13-image-to-image ?fx=split

- motion @1440: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 13-image-to-image ?fx=curtain

- motion @1440: p95 frame 16.9ms, LoAF 6, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 173ms

## PASS · 14-colour-chapters (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 15-word-fill (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 16-image-sequence (default)

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 16-image-sequence ?dpr=2

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## FAIL · 17-video-scrub (default)

- motion @1440: p95 frame 16.9ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

Problems:
- no-preference@1440: long animation frame of 116ms

## PASS · 18-mobile-cta-bar (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0.001, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 1, CLS 0.01, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0.001, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0.01, stuck-invisible 0, errors 0, overflow 0px

## PASS · 18-mobile-cta-bar ?mode=direction

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 19-swipe-story (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 20-chapter-nav (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0.001, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0.001, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 21-grade-in (default)

- motion @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 21-grade-in ?tech=crossfade

- motion @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.8ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px

## PASS · 22-hero-to-card (default)

- motion @1440: p95 frame 16.8ms, LoAF 1, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- motion @390: p95 frame 16.8ms, LoAF 2, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @1440: p95 frame 16.9ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
- reduced @390: p95 frame 17ms, LoAF 0, CLS 0, stuck-invisible 0, errors 0, overflow 0px
