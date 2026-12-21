---
name: scroll-engineering
description: Master router for scroll-driven web experiences on premium sites (real estate first) - choosing the right scroll technique, the stack (native scroll, CSS scroll-driven animations, GSAP ScrollTrigger, Lenis, three.js), the rules every scroll effect must pass (reverses cleanly, no scroll lock, content visible without JS and with reduced motion, no layout shift, phone version decided), and the test procedure (down and back up, 320-430 px, reduced motion, 4x CPU, axe). 38 working lab pages and 22 probed award sites as evidence. Use when planning or building any scroll animation, pinned or horizontal section, section transition, parallax, scroll storytelling or 3D scroll scene, or when a scroll effect janks, sticks, hides content or breaks on phones.
---

# Scroll engineering

Lab: `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\experiments\NN-*` (38 pages, `catalog.json`).
Playground: `npm run lab` → http://localhost:5190/: search, category filter, source viewer, phone preview, desktop/phone compare.
Evidence: `research/scroll-reference-library.md` (22 award sites probed down and up, 9 technical sources), `research/technical-research.md`, `research/effect-catalog.md`.
Verdicts: `experiments/SCROLL-REVIEW.md`. Probe any site: `node tools/scroll-probe.mjs <url> --out <dir>`.

## Pick the skill
| Need | Skill |
|---|---|
| One section hands over to the next (curtain, split, overlap, colour change) | `scroll-section-transitions` |
| An image appears through a shape (circle, inset, mask, grade) | `scroll-image-reveals` |
| Depth: layers at different speeds, columns, 2.5D cut-outs | `scroll-parallax-depth` |
| Sideways movement driven by vertical scroll | `scroll-horizontal` |
| Text or images held while the story changes beside them | `scroll-sticky-storytelling` |
| Words that move: assemble, fill, scale, rows | `scroll-typography` |
| Video or image sequences tied to scroll, or video behind content | `scroll-video-sequence` |
| WebGL models or CSS 3D tied to scroll | `scroll-3d` |
| Location, site plan, floors, amenities as a scroll story | `scroll-real-estate-stories` |
| What the phone gets instead | `scroll-mobile` |
| Jank, long frames, LCP, CLS, budgets | `scroll-performance` |
| Reduced motion, keyboard, screen readers, pause controls | `scroll-accessibility` |
| Native vs CSS timelines vs GSAP vs Lenis | `scroll-stack` |

Related: `hero-engineering` (the first screen), `motion-lab` (the lab catalogue and per-effect code), `real-estate-lp` (section order), `image-art-direction` (crops, srcset), `mobile-first-lp`, `visual-qa`. GSAP API depth: `_vendor/gsap-skills` (read only).

## Rules every scroll effect must pass
1. **Scrub, don't fire once**, when the effect carries meaning. Scrubbed work reverses as you scroll back. The probed sites with the most down/up difference were the ones built on one-shot reveals, autoplay or video.
2. **Native scroll first.** Never hijack wheel or touch (no `normalizeScroll`, no virtual scroll). 13 of 36 award sites did not move for a plain wheel or PageDown in our probe.
3. **Content is visible without JavaScript and under reduced motion.** Decorative layers (panels, ink, duplicate rows) are `aria-hidden` and only drawn with a `.js` class. The LCP element never starts fully hidden.
4. **No layout shift.** Animate `transform`, `opacity`, `clip-path`; reserve space (`width`/`height` on media, sticky stages of fixed height). Four award sites measured CLS 2.9 to 6.0. The lab's budget is under 0.1.
5. **Every effect has a phone decision**: keep, adapt, replace or disable (catalogue badge), made at 320–430 px, not by shrinking the desktop.
6. **One idea per section, a few per page.** A pinned section costs one screen of scroll per step.
7. **Placeholders stay placeholders.** Floors, distances, places and prices come from the project's data, never invented.

## Test procedure (a page is not done until all pass)
1. `npm run test:lab -- <slug>`: wheel scroll at 1440 and 390, normal and reduced motion; CLS, frame pacing, overflow, never-visible content, console errors; contact sheets.
2. Look at the contact sheets, and at frames going down **and back up**. Visual problems are found here, not in numbers.
3. Phone sweep at 320/360/375/390/414/430: no horizontal overflow, tap targets ≥ 44 px, nothing stuck under sticky chrome.
4. 4x CPU bench at 390 (`experiments/BENCH-4x-390.txt`). p95 frame ≤ 16.8 ms is Approved; occasional 33 ms is Conditional.
5. axe-core (WCAG 2 A/AA) with no new violations.
6. Review as Approved / Conditional / Hold / Rejected, scoring visual quality and performance **separately**, in `experiments/SCROLL-REVIEW.md`. Loading without errors is not approval.
