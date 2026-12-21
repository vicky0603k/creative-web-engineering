---
name: scroll-typography
description: Scroll-driven typography - letters that assemble with SplitText, words that fill as you read, zooming through a word (SVG mask + svgOrigin), oversized rows sliding in opposite directions, line-mask reveals - with accessible splitting (aria-label), font loading, and the limits that keep type readable. Use when headlines or statements should move with scroll, or when split text reads letter by letter, jumps on font load or becomes unreadable.
---

# Scroll typography

**What:** type that moves with scroll position: assembling, filling, scaling, sliding.
**Use when:** one statement per page that deserves a moment (the project's promise, a chapter title).
**Not when:** body copy, prices or anything the visitor must read while it moves; more than one kinetic line per screen.

## Visual principles
- Short lines: under ~30 letters for per-letter motion (lab 29), or it turns into noise.
- Motion ends in a calm, readable state, held for a stretch of scroll before the next section.
- Decorative repeats (rows, outline text) are never the only copy: one real heading carries the words.

## Lab pages
| Lab | Technique | Notes |
|---|---|---|
| 29 letters assemble | SplitText chars from random x/y/rotation, scrubbed | phones halve the travel |
| 30 zoom through a word | SVG mask word, scale 1 → 40 around the I stem (`svgOrigin` + `getExtentOfChar`) | zooming around the screen centre lands *between* letters: measure the glyph |
| 31 opposite rows | `xPercent` per row, alternate directions, scrubbed | scroll-driven, so no pause control is needed |
| 15 word fill | words fill as you read | 16.8 ms |
| 01 line mask | lines rise from clips | one 61 ms frame at load (font + split) |

## Steps (lab 29)
```js
document.fonts.ready.then(() => {            // split after fonts: a late swap misplaces letters
  gsap.matchMedia().add({ phone: "(max-width: 767.98px)", wide: "(min-width: 768px)" }, ({ conditions: { phone } }) => {
    const split = SplitText.create(".stage h2", { type: "words,chars" });   // aria: "auto" (default) sets aria-label
    const k = phone ? 0.5 : 1;
    gsap.timeline({ scrollTrigger: { trigger: ".track", start: "top top", end: "bottom bottom", scrub: 0.8 } })
      .from(split.chars, { x: () => gsap.utils.random(-260, 260) * k, y: () => gsap.utils.random(-220, 220) * k,
        rotation: () => gsap.utils.random(-70, 70), opacity: 0.08, stagger: { each: 0.02, from: "random" } });
    return () => split.revert();
  });
});
```

## Responsive
Size with `clamp()`; check that the longest word fits at 320 px. Rows use `xPercent` of their own width, so the travel scales with the text.

## Accessibility
SplitText `aria: "auto"` copies the full text to `aria-label` (verified in the GSAP source). Outline text (`-webkit-text-stroke`) is decorative only and fails contrast as body text. Reduced motion: static heading.

## Performance pitfalls
- Per-letter transforms scale with the letter count.
- Scaled HTML text is rasterised and softens; scaled SVG mask text stays sharp (lab 30).
- Splitting before fonts load causes a visible jump.

## Testing
`npm run test:lab -- 29-kinetic-words,30-type-scale-down,31-opposite-text-rows`; read the end frame at 320–430 px.

## References
GSAP SplitText source (`aria`, `mask`, `revert`), CSSPlugin `svgOrigin` (Context7). Related: `scroll-parallax-depth`, `hero-engineering` (H05 variable type).
