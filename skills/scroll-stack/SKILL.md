---
name: scroll-stack
description: Choosing the scroll stack - native scroll, CSS scroll-driven animations (animation-timeline scroll()/view(), view-timeline, animation-range), GSAP ScrollTrigger (scrub, pin, snap, containerAnimation, matchMedia, SplitText, Flip, Observer), Lenis smooth scroll and its GSAP wiring, three.js - with browser support, fallbacks, cleanup and what the probed award sites actually ship. Use when deciding which library or CSS feature to use for a scroll effect, wiring Lenis with ScrollTrigger, or debugging a scroll timeline that does not run.
---

# Scroll stack

**What:** the lightest tool that does the job, with a fallback.
**Use when:** starting any scroll effect; reviewing a stack someone proposed.

## Decision order
1. **CSS only** (`position: sticky`, `scroll-snap`, `animation-timeline`): no JS, runs off the main thread where the browser can. Labs 21, 24, 37, and the phone bar in 27.
2. **GSAP ScrollTrigger**: pins, snapping, horizontal tracks, sequenced timelines, per-breakpoint geometry (`matchMedia`), split text. Most labs.
3. **Lenis**: optional smooth wheel feel, never required. The lab is opt-in (`?lenis=1`) so every effect is proven on native scroll first.
4. **three.js**: only when a model carries meaning (lab 36), lazy-imported.

## What award sites ship (probed, 36 loaded)
Lenis on 26; GSAP on 5 (3.12.2–3.15.1); three.js on several heavy sites; CSS scroll-timeline rules on a few (neo-towers 5, huxley-saga 3). Frameworks seen: Webflow, Next.js, Nuxt. Source: `scroll-engineering/research/scroll-reference-library.md`.

## CSS scroll-driven animations
```css
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .card { animation: standup linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
  }
}
```
Support: Chrome 115, Firefox 159, Safari 26 (`documentation/browser-support.md`). Pitfalls: an `overflow: hidden` ancestor captures `view()`; sticky children barely move in `view()`. Name a timeline on the scroller (`view-timeline: --x`) when the animated element is inside a sticky stage (lab 24).

## GSAP essentials (verified in the docs)
- `scrollTrigger: { trigger, start, end, scrub: 0.6 }`; pin with `pinSpacing`; `invalidateOnRefresh` with function values.
- `snap: { snapTo: 1/(n-1), duration: { min: .2, max: .6 }, delay: .1 }`.
- `containerAnimation` requires the horizontal tween to use `ease: "none"`; its triggers cannot pin or snap.
- `gsap.matchMedia().add({ phone: "...", wide: "..." }, ({ conditions }) => { … return cleanup; })` reverts per breakpoint.
- `ScrollTrigger.config({ ignoreMobileResize: true })`. `normalizeScroll` is described by GSAP as "a hybrid form of scroll-jacking": not used.
- Vendored in `experiments/vendor/`: gsap, ScrollTrigger, SplitText, Flip, Observer, CustomEase.

## Lenis + ScrollTrigger (one RAF loop)
```js
const lenis = new Lenis({ autoRaf: false });
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```
Nested scrollers: `data-lenis-prevent`. Skip Lenis under reduced motion (`shared/lab.js` does).

## Cleanup
Inside frameworks, create triggers in `gsap.context()` / `useGSAP()` and revert on unmount; `matchMedia` callbacks return their cleanup; `SplitText.revert()`.

## References
Context7 `/greensock/gsap`, Lenis README, MDN scroll-driven animations. API depth: `_vendor/gsap-skills` (read only). Related: `scroll-engineering`, `scroll-performance`.
