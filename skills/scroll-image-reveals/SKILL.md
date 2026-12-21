---
name: scroll-image-reveals
description: Revealing images with scroll through shapes - circle iris, inset and polygon clip-path, CSS and SVG masks, text windows, grey-to-colour grade-in, line-mask text - choosing CSS view timelines or GSAP, keeping the LCP image visible, and testing the reverse. Use when an image should appear through a shape as it scrolls in, or when a mask effect blurs, repaints or leaves an image hidden.
---

# Scroll image reveals

**What:** an image uncovered by a growing shape, tied to its position in the viewport.
**Use when:** introducing a key image (a new chapter, an amenity, the view).
**Not when:** the image is the LCP element of the page (start it partly visible: hero lab H03 went 2460 → 108 ms LCP by starting at `circle(14%)`); galleries of many images (pick one).

## Visual principles
- The shape grows from where the eye already is (centre for a circle; the side the copy sits on for an inset).
- The image settles inside the shape (scale 1.25 → 1) so it moves less than the shape.
- Ring or label decorations sit outside the shape's first frame (lab 24 moved its ring below the circle after QC showed stray letters).

## Lab pages
| Lab | Technique | Engine | 4x CPU p95 |
|---|---|---|---|
| 24 circle iris | `clip-path: circle(9%)` → `circle(75%)` | CSS `view-timeline`, GSAP fallback | `BENCH-4x-390.txt` |
| 02 clip reveal | `inset()` reveal | GSAP | 16.8 ms |
| 11 mask lab | CSS mask vs GSAP `mask-position` | both | 16.8 ms; GSAP mask-position spiked 67–150 ms |
| 12 text window | image inside SVG text | SVG mask | 33.3 ms (mask repaints) |
| 21 grade-in | grey + soft → colour | CSS `view()` | 16.7 ms |
| 01 line mask | text lines rise from a clip | GSAP SplitText | 16.8 ms |

## Steps (CSS first)
```css
.track { view-timeline: --iris block; }
.iris { clip-path: circle(9% at 50% 50%); }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .iris { animation: open linear both; animation-timeline: --iris; animation-range: contain 0% contain 70%; }
  }
}
@keyframes open { to { clip-path: circle(75% at 50% 50%); } }
```
No support: run the same keyframes with GSAP scrub, or show the open image. Lab 24 prints which engine ran.

## Responsive
`circle()` in % of the reference box: on portrait, 75% may not reach the corners; check 320 px. Use `inset()` with `round` for cards on phones.

## Accessibility
Reduced motion shows the finished image. The image's `alt` describes the picture, not the effect.

## Performance pitfalls
- Animated `mask-position` repaints: 67–150 ms spikes in lab 11. Prefer `clip-path`.
- SVG text masks cost about 33 ms per frame at 4x CPU (lab 12).
- An `overflow: hidden` ancestor becomes the `view()` subject's scroller and freezes the timeline. Sticky children barely move in `view()`.

## Testing
`npm run test:lab -- 24-circle-iris`. Confirm the engine label, then compare frames down and up at 1440 and 390.

## References
MDN `animation-timeline`; Chrome scroll-driven animations; `documentation/browser-support.md` (Chrome 115, Firefox 159, Safari 26). Related: `scroll-section-transitions`, `image-art-direction`, `hero-engineering` (H03 iris, H08 arch).
