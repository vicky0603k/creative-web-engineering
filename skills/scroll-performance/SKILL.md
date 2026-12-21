---
name: scroll-performance
description: Measuring and fixing scroll performance - frame p95 at 4x CPU, Long Animation Frames (LoAF), CLS from pins and late content, LCP of masked heroes, decode spikes, repaint-heavy properties (mask-position, filters, SVG masks), WebGL render loops, lazy images in transformed tracks - with budgets and the lab's measuring tools. Use when a scroll effect janks, stutters on phones, shifts layout, or before approving any scroll section.
---

# Scroll performance

**What:** keeping scroll effects inside a frame budget on a mid-range phone, and proving it with numbers.
**Use when:** before approving any scroll page; whenever motion feels heavy.

## Budgets (lab policy)
| Measure | Approved | Conditional | Hold |
|---|---|---|---|
| Scroll frame p95, 390 px, 4x CPU | ≤ 16.8 ms | ≤ 33.4 ms, explained | > 33.4 ms |
| CLS while scrolling | < 0.1 | 0.1–0.25 | > 0.25 |
| LCP slow 4G (lab bench) | ≤ 2.5 s | ≤ 3 s | > 3 s |
| Long frames > 50 ms during scroll | 0 | at load only (fonts, split, decode) | during scroll |

## What the lab measured (real numbers)
- Transform / opacity / clip-path scrubs: 16.7–16.8 ms (labs 02, 07, 09, 10, 13, 22).
- GSAP `mask-position`: spikes of 67–150 ms; CSS mask timeline: none (lab 11).
- SVG text mask: 33.3 ms every run (lab 12).
- Canvas sequence: 33.4 ms at 1x DPR, 83 ms at 2x (lab 16).
- GSAP pin vs CSS sticky: same frames, but the pin gave CLS 1.4–1.5 (lab 03) and 1.36 on a horizontal track (lab 27, fixed by a sticky stage).
- Image decode mid-scroll: an 87–106 ms frame, removed by `img.decode()` up front (hero H06).
- Award sites: p95 up to 3.6 s (huxley-saga, desktop, unthrottled) and CLS up to 6.0 (`scroll-engineering/research/scroll-reference-library.md`).
- Labs 23–38: see their `perf` fields in `experiments/catalog.json` and `BENCH-4x-390.txt`.

## Fix list
1. Animate only `transform`, `opacity`, `clip-path`. No `top/left/width/height`, no animated `filter` on large layers, no `mask-position`.
2. Decode images before they enter (`img.decode()`), and don't lazy-load images inside translated tracks (lab 27).
3. WebGL: render on scroll only, cap DPR at 1.5, import lazily (lab 36).
4. Prefer CSS `position: sticky` to `pin` when you don't need pin spacing.
5. `scrub: 0.3–0.8` smooths input without lag; `scrub: true` for exact mapping (3D, counters).
6. Fewer triggers: era-residence ran 194 ScrollTriggers; most lab pages use one timeline per section.

## Tools
- `npm run test:lab -- <slug>`: frame pacing, CLS with shifting nodes, overflow, at 1440/390.
- `experiments/BENCH-4x-390.txt`: 4x CPU bench at 390.
- `node tools/scroll-probe.mjs <url> --out <dir>`: p50/p95, frames over 50 ms, max LoAF, CLS, down/up diff, for any URL.

## Testing
Run each measure three times; report the median and say when runs disagree (h06 and h14 in the hero lab failed 2 of 4 runs and were not approved).

## References
web.dev LoAF and CLS docs; Chrome DevTools performance panel. Related: `scroll-mobile`, `scroll-3d`, `scroll-video-sequence`, `hero-engineering` (LCP lessons).
