---
name: scroll-sticky-storytelling
description: Sticky and pinned storytelling - a sticky headline that swaps as images pass, sticky image with changing captions, stacked cards, chapter navigation, CSS sticky versus GSAP pin and when pinning causes layout shift. Use when text or an image should stay in place while the story beside it changes, or when a pinned section jumps, shifts layout or traps the visitor.
---

# Scroll sticky storytelling

**What:** one side holds still (headline, image, plan) while the other side scrolls, and the held side updates to match.
**Use when:** 3–5 linked points (amenities, phases, views), each with an image.
**Not when:** one point (no story); long copy on the sticky side (it won't fit 100svh); phones (stack instead).

## Visual principles
- The sticky side changes by **swapping**, not scrubbing: a headline must never be half-visible. Use a CSS transition on a class toggle.
- Swap when the image crosses the centre line (`start: "top center"`), the moment the eye is on it.
- Leave the sticky column about 40% of the width; the moving side carries the pictures.

## Lab pages
| Lab | Technique | Phone |
|---|---|---|
| 28 sticky headline swap | `ScrollTrigger.create({ onToggle })` toggles `.on`; headlines share one grid cell | replace: each image shows its own caption |
| 06 sticky story | sticky image, captions scroll | replace (16.8 ms) |
| 05 stacked cards | cards stick and stack | keep (16.8 ms) |
| 20 chapter nav | sticky progress nav | adapt |
| 03 hero expand | CSS sticky 16.8 ms vs GSAP pin variant **CLS 1.4–1.5** | adapt |

## Steps (lab 28)
```css
.side { position: sticky; top: 0; height: 100svh; display: grid; align-items: center; }
.heads h2 { grid-area: 1 / 1; opacity: 0; clip-path: inset(0 0 100% 0); transition: opacity .5s, clip-path .7s; }
.heads h2.on { opacity: 1; clip-path: inset(0 0 -10% 0); }
```
```js
gsap.matchMedia().add("(min-width: 768px)", () => {
  figures.forEach((fig, i) => ScrollTrigger.create({ trigger: fig, start: "top center", end: "bottom center",
    onToggle: (self) => self.isActive && set(i) }));
});
```
The first headline has `class="on"` in the HTML, so it shows without JavaScript.

## Responsive
Below 768 px, hide the sticky column; each figure's `figcaption` becomes visible. The captions are the real content on every width (visually hidden on desktop, where the sticky copy is `aria-hidden`).

## Accessibility
Screen readers get the captions once, in order. The sticky duplicates are `aria-hidden`.

## Performance pitfalls
- Prefer CSS `position: sticky` to a GSAP `pin`. In lab 03 the pin variant measured CLS 1.4–1.5 (pin-spacer insertion); sticky measured none.
- `overflow: hidden` on any ancestor kills sticky; use `overflow: clip`.

## Testing
`npm run test:lab -- 28-sticky-headline-swap`. In the frames, the headline must match the image at the centre, going down and up.

## References
Related: `scroll-section-transitions`, `scroll-real-estate-stories`, `real-estate-lp` (amenities), `motion-lab` (05, 06, 20).
