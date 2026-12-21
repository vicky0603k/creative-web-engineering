# Technical research: scroll stack (Mission 05)

Everything here was either read in the official docs through Context7 or tested in the lab. Each line says which.

## GSAP 3 (vendored `experiments/vendor/`; docs via Context7 `/greensock/gsap`)
| Feature | Fact | Source | Used in |
|---|---|---|---|
| ScrollTrigger scrub | number = seconds of smoothing; `true` = exact | docs | most labs; `true` in 35, 36 |
| pin / pinSpacing | pin inserts a spacer; CLS 1.4–1.5 measured vs CSS sticky | docs + lab 03 | 27 |
| snap | `{ snapTo, duration: {min, max}, delay }`, directional | docs | 27 |
| containerAnimation | the horizontal tween must be `ease: "none"`; its triggers cannot pin or snap | docs | 27 |
| invalidateOnRefresh | re-evaluates function values on resize | docs | 27 |
| matchMedia | conditions object; reverts the context when a query stops matching | docs | 23, 25, 27, 28, 29, 32 |
| ignoreMobileResize | `ScrollTrigger.config({ ignoreMobileResize: true })` | docs | skill rule |
| normalizeScroll | GSAP calls it "a hybrid form of scroll-jacking" | docs | **not used** |
| SplitText | `type`, `mask: "lines"`, `aria: "auto"` sets `aria-label` from the text, `revert()`, joins `gsap.context` | source | 01, 29 |
| svgOrigin | transform origin in SVG user space | docs | 30 |
| Flip, Observer, CustomEase | vendored; Flip layout transitions not yet in the lab | vendor | none yet |

## Lenis (docs via Context7 and the README)
- One loop with GSAP: `new Lenis({ autoRaf: false })`, `lenis.on("scroll", ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`. Wired in `experiments/shared/lab.js`, opt-in with `?lenis=1`.
- `data-lenis-prevent` on nested scrollers; `anchors: true` for in-page links.
- Field reality (probe): Lenis on 26 of 36 award sites that loaded.

## CSS scroll-driven animations
- `animation-timeline: scroll() | view() | --name`, `scroll-timeline`, `view-timeline`, `animation-range` (entry, exit, contain, cover). Read on MDN and in the Chrome docs.
- Support per `documentation/browser-support.md`: Chrome 115, Firefox 159, Safari 26.
- Lab-tested pitfalls:
  - an `overflow: hidden` ancestor captures `view()`;
  - sticky children barely move in their own `view()`, so put a named `view-timeline` on the tall track (lab 24);
  - a CSS mask on a timeline had no spikes, while GSAP `mask-position` spiked 67–150 ms (lab 11).
- Always wrap in `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`.

## Smooth scroll: native vs Lenis
Native is the default in every lab page; Lenis is a feel layer only. Never virtual scroll: 13 of 36 award sites did not move for a plain wheel or PageDown in the probe.

## three.js (vendored r188 bundle, 197 KB on disk)
`InstancedMesh` (one draw call for all slabs), render only on scroll (`onUpdate`), DPR capped at 1.5, dynamic import when the section is a screen away (lab 36, hero h16). Unbuilt instances must scale to 0 in all axes (found in lab 36).

## Creative tech assessed but not adopted here
Shader transitions (hero h15, conditional on phones); canvas image sequences (lab 16, replaced on phones: 83 ms at 2x DPR); View Transitions for cross-page (hero h17, works with the `@view-transition` at-rule). The radar is in `documentation/technology-radar.md`.
