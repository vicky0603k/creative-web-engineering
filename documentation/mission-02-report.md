# Mission 02 report (2026-12-19)

Scope: improve the foundation; build no commercial page. Everything below was run in Chromium
(Playwright, headless) on this machine. No real phone was used.

## 1. Why the earlier results were not good enough

| Cause | Now |
|---|---|
| No section-transition vocabulary: every seam was a flat cut | 6 seam techniques built and measured (09, 10, 13, 14, 21, 22) |
| Rules enforced restraint but said nothing about visual rhythm, so pages read as a parchment document | "Visual rhythm rules" in `lp-project-workflow` (no 3 same skeletons in a row, 2+ full-bleed moments, 2+ non-flat seams) |
| Mobile was "the desktop page, stacked" | `mobile-first-lp` skill: phone-first design, keep / adapt / replace / disable per effect, phone budget |
| "Done" was technical only (no errors, CLS 0) | `visual-qa`: mid-scroll frames, proof of motion, 14-size sweep, 4x CPU bench, 14-area scorecard with a gate |
| Image-led sections were built on placeholders | Banned in the workflow (step 6) and the project template |

The lab also had a bug that the old QA could not see: 07-parallax had been **frozen since Mission 1**
while passing every audit (`overflow: hidden` makes the frame a scroll container, so `view()` tracks
it, not the page). It is now fixed and proven moving, and `anim-probe` exists to catch this.

## 2. Evidence

| Check | Tool | Result |
|---|---|---|
| Effects move | `anim-probe.mjs` | 20 of 20 scroll effects MOVE (computed values at 4 points) |
| Look right mid-scroll | `frames.mjs` | 09-22 checked at 0-100 % at 1440 + 390; the bugs found and fixed are listed in the learning log |
| Responsive | `responsive-sweep.mjs`, 14 sizes (12 portrait 320-1920, 2 phone landscape) | 24 of 24 PASS (playground, 22 pages, 12 `?tech=layer`): no overflow, text >= 12 px, targets >= 44 px, 0 errors |
| Phone performance | `throttle-bench.mjs`, 390 px, DPR 3, 4x CPU, 3 runs | `experiments/BENCH-4x-390.txt`; most pages p95 16.7-16.8 ms; 12 mask 33 ms, 16 canvas 33 ms |
| Phone load on slow 4G | same with `--net slow4g` (562.5 ms latency, 1.47 Mbps) | `experiments/BENCH-4x-slow4g-390.txt`: LCP 1.4-2.5 s on 18 of 22 pages, 2.6-2.9 s on 11, 13, 14; was 3.1-8.4 s on 8 pages before phone variants, gzip, fetch priority |
| Audit (CLS, reduced motion, overflow, errors) | `test-experiments.mjs` (GOATED motion-audit) | 30 of 35 runs PASS (each at 1440 + 390, normal + reduced). 03 `?mode=pin` fails on CLS 1.43 by design (why we use sticky). 08, 13 x2, 17 each have one long frame of 116-232 ms that moves between runs (13 passed all variants in the run before); p95 16.8-17 ms everywhere |
| Browser support | MDN BCD | `documentation/browser-support.md` |

**Not done:** real iOS Safari, real Android, a real network. Headless canvas may run without
GPU raster, so canvas numbers may be pessimistic.

## 3. Self-evaluation of the foundation (not of a page; no page was built)

Scores use the scale in `visual-qa`; each cites its evidence.

| Area | /10 | Evidence / gap |
|---|---|---|
| Scroll choreography toolkit | 8 | 22 effects, all proven moving; no WebGL, no page transitions |
| Image masking | 8 | 5 techniques compared in 11, plus 12, 13, 22; the SVG text window costs 33 ms p95 at 4x |
| Section transitions | 8 | overlap, reveal from behind, colour chapters, diagonal / split / curtain, grade-in, hero to card |
| Mobile design | 8 | Every effect has a phone decision and a phone note; sweep passes at 14 sizes; no device test |
| Mobile performance | 8 | 4x CPU + slow 4G at 390 for all 22; 18 within LCP budget, 3 at 2.6-2.9 s; mid-scroll decode frames fixed; no real device |
| Image art direction | 7 | Skill and checklist exist; lab still uses some generic amenity stock (flagged, not replaced) |
| QA tooling | 9 | 4 new tools; they caught real bugs the old audit missed |
| Research | 6 | 5 awarded sites probed with evidence; no new repositories read this mission; 2 sites found but not probed |
| Truthfulness | 10 | No invented figures; the 07 failure is disclosed |

Below 8, and what would raise it: image art
direction → replace the amenity stock in the lab; research → read source of 2-3 repos per new
technique (View Transitions, Rive).

## 4. Ready for commercial pages

Ready (measured, phone decision made): 01 line reveal, 02 clip reveal, 03 hero expand (sticky),
05 stacked cards, 06 sticky story, 07 parallax (desktop), 09 section overlap, 10 reveal from behind,
11 mask (CSS timeline variant), 13 image-to-image, 14 colour chapters, 15 word fill, 17 video scrub
(needs an all-intra encode and a host that serves byte ranges), 18 phone CTA bar, 19 swipe story,
20 chapter nav, 21 grade-in, 22 hero to card.

Use with care: 04 horizontal gallery (replaced by 19 on phones), 08 hover / magnetic (desktop only),
12 text window (mask 33 ms p95 at 4x; the 16.8 ms compositor variant blurs, so desktop only), 16 canvas sequence (desktop only;
video wins on phones).

## 5. What remains

1. Real iOS Safari and Android runs (video seek unlock, toolbar resize, `svh`).
2. LCP on a real network, and 11 / 13 / 14 at 2.6-2.9 s on slow 4G (one full-screen image on a 3x phone).
3. Categories J (page transitions / View Transitions) and K (WebGL / R3F), Rive or Lottie: not built.
4. 22 pages, 32 implementations counting variants: short of 30 separate pages.
5. One long frame per page that moves between runs (08, 13, 17; 116-232 ms). Mid-scroll decode frames are fixed (`decoding="async"`); the load frame (GSAP + ScrollTrigger evaluation) is not.
6. A text window that is both sharp and cheap: mask = sharp + 33 ms, layer = 16.8 ms + blur. Untried: a CSS `mask-image` with an SVG text data URI.
7. The copy of the LP template in "one estate" predates these changes; updating it needs your go-ahead.
