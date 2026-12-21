---
name: scroll-parallax-depth
description: Scroll parallax and depth that stays honest - layers at different speeds, columns moving in opposite directions, 2.5D depth from one render with an SVG cut-out, word-behind-building - with the rules that keep it from looking broken (same-image layers move as one plane, small travel on phones). Use when adding parallax, depth or layered motion to images or galleries, or when parallax looks cheap, doubled or seasick.
---

# Scroll parallax and depth

**What:** parts of a scene move at different speeds as the page scrolls, so the eye reads depth.
**Use when:** one hero-like image needs life; a gallery needs rhythm; a building should stand in front of its own name.
**Not when:** body text (moving text is hard to read); several parallax sections in a row; phones with large travel (feels like lag).

## Visual principles
- **Same picture, same plane.** If back and front layers come from one render (a cut-out), move them together; only the in-between element (the word) gets its own speed. Lab 26's first design moved them apart and would have shown a doubled tower.
- Travel small: images ±10–20% of their size; the slowest layer is the farthest.
- Columns moving against each other read as a grid with rhythm, not chaos, when the middle column is the only one reversed.

## Lab pages
| Lab | Technique | Phone |
|---|---|---|
| 07 parallax | layers at speeds, scrubbed | keep (16.8 ms at 4x CPU) |
| 25 opposite columns | 3 columns `yPercent ±18`, scrub 0.4 | 2 columns, ±8% |
| 26 depth layers | one SVG: render → word → render clipped to the tower outline | portrait drops the cut-out |

## Steps (2.5D cut-out, lab 26)
1. One `<svg viewBox="0 0 W H">` in image pixels with `preserveAspectRatio="xMidYMin slice"`: back image, `<text>`, front image with `clip-path="url(#tower)"`. The polygon is traced once in `objectBoundingBox` units.
2. Animate:
```js
gsap.timeline({ scrollTrigger: { trigger: ".track", start: "top top", end: "bottom bottom", scrub: 0.5 } })
  .fromTo(".back, .front", { y: 0 }, { y: -120, ease: "none" }, 0)   // one plane
  .fromTo(".word", { y: -260 }, { y: 820, ease: "none" }, 0);       // its own depth
```

## Responsive
Portrait crops leave no sky beside the tower, so the cut-out reads as a sticker: hide `.front` under `(max-aspect-ratio: 3/4)`. Halve column travel on phones.

## Accessibility
The SVG is one image with `role="img"` and an `aria-label` that names the picture and the word. Reduced motion: no tweens, static composition.

## Performance pitfalls
Transform-only layers are cheap. Avoid `background-attachment: fixed` (repaints) and `top`/`margin` animation (layout).

## Testing
`npm run test:lab -- 25-opposite-columns,26-depth-layers`. Check the contact sheet for a doubled edge where layers separate.

## References
Related: `scroll-typography` (moving words), `hero-engineering` (H11 name behind building, which was the source of the polygon), `motion-lab` (07).
