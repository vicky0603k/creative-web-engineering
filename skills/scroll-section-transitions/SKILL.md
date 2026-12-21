---
name: scroll-section-transitions
description: Scroll-scrubbed hand-overs between page sections - curtain that parts, split screen opening to full bleed, next section sliding over the last, section revealed from behind, colour chapters, hero closing into a card - with sticky stages, GSAP scrub and clip-path, tested down and back up and on phones. Use when one section should hand over to the next with motion, or when a section change feels abrupt, janky or hides content.
---

# Scroll section transitions

**What:** the moment one section becomes the next, driven by scroll position, so it reverses when the visitor scrolls back.
**Use when:** a chapter change matters (arrival → location, day → night, overview → residences). One or two per page.
**Not when:** every section (it turns the page into a slideshow); on text-heavy content the visitor needs to read; when the next section has no image to reveal.

## Visual principles
- One thing changes: a clip edge, a panel, a colour. The rest holds still.
- Copy leaves **before** the image covers it. Never read text through a picture (lab 32's first version failed this).
- Ease with `power2.in/inOut` on the moving edge and `none` on the image settle (scale 1.15 → 1), so the image feels uncovered, not zoomed.

## Lab pages (copy from these)
| Lab | Technique | Phone |
|---|---|---|
| 23 curtain | two `aria-hidden` panels `xPercent ±100` over a sticky image | panels part top/bottom |
| 32 split to full | `.pic` clip `inset(0 0 0 50%)` → `inset(0)`; copy fades in the first 35% | rounded inset card → full |
| 09 section overlap | next section slides over a sticky one | keep |
| 10 reveal from behind | current section lifts away to show a fixed one | keep |
| 14 colour chapters | background colour scrubbed per chapter | keep |
| 22 hero to card | `clip-path: inset(... round)` per width | card on top, text below |

## Steps
1. Sticky stage: `.track { height: 240svh } .stage { position: sticky; top: 0; height: 100svh; overflow: hidden }`.
2. One GSAP timeline, `scrollTrigger: { trigger: ".track", start: "top top", end: "bottom bottom", scrub: 0.6 }`.
3. `gsap.matchMedia()` for the phone geometry; return nothing else from the callback (it reverts itself).
4. Decorative layers only exist with `.js` (set in `<head>`, skipped under reduced motion).

```js
gsap.matchMedia().add({ phone: "(max-width: 767.98px)", wide: "(min-width: 768px)" }, ({ conditions: { phone } }) => {
  gsap.timeline({ scrollTrigger: { trigger: ".track", start: "top top", end: "bottom bottom", scrub: 0.6 } })
    .to(".copy", { autoAlpha: 0, xPercent: phone ? 0 : -30, yPercent: phone ? -30 : 0, duration: 0.35 }, 0)
    .to(".pic", { clipPath: phone ? "inset(0% 0px 0% 0px round 0px)" : "inset(0 0 0 0%)", ease: "power2.inOut", duration: 0.7 }, 0.15);
});
```

## Responsive
Side-by-side geometry becomes top/bottom on portrait. Side panels on a 390 px screen are slivers; a 50/50 split is two unreadable columns.

## Accessibility
Panels and ink are `aria-hidden`; the image and its caption are content and show with JS off. Reduced motion: no `.js` class, so the end state renders.

## Performance pitfalls
Animate `clip-path`, `transform`, `opacity` only. A huge `box-shadow` or `filter` on the moving layer repaints every frame. 4x-CPU results: `experiments/BENCH-4x-390.txt`.

## Testing
`npm run test:lab -- 23-scroll-curtain,32-split-screen-transform`, then look at frames down **and** up: the reverse must look like the forward run played backwards.

## References
Observed on award sites: monument (diagonal wipes), lpas (photo beside a colour field). See `scroll-engineering/research/scroll-reference-library.md`. Related: `scroll-image-reveals`, `scroll-sticky-storytelling`, `hero-engineering` (h22 hero to card).
