---
name: scroll-accessibility
description: Accessible scroll experiences - prefers-reduced-motion end states, content visible without JavaScript, no scroll hijacking, keyboard and PageDown scrolling, aria-hidden decorative layers and duplicates, split text with aria-label, pause controls for looping video (WCAG 2.2.2), focusable scroll rows, contrast of text over images, and axe checks. Use when building or reviewing any scroll animation for accessibility, or when reduced motion hides content, keyboards can't scroll, or screen readers read duplicates.
---

# Scroll accessibility

**What:** scroll effects that every visitor can use: keyboard, screen reader, reduced motion, slow phone.
**Use when:** always: these rules are part of the lab's definition of done.

## Checklist
1. **Reduced motion has a designed end state.** Under `prefers-reduced-motion: reduce`: no scrubs, no autoplay, finished images and drawings (lab 33 shows the whole route with every stop marked; lab 36 draws the finished model once).
2. **No JavaScript, no loss.** Content is in the HTML and visible. Effect-only layers render only with a `.js` class set in `<head>` (labs 23, 30, 35).
3. **Native scroll.** Wheel, touch, PageDown, Space and arrows all scroll. No `normalizeScroll`, no virtual scroll. 13 of 36 award sites failed a plain wheel/PageDown probe.
4. **One copy for screen readers.** Duplicates and decoration (`aria-hidden`): curtain panels, outline rows, sticky headline copies, canvases, background video. Real copy: captions, lists, headings.
5. **Split text keeps its words.** SplitText `aria: "auto"` puts the whole line in `aria-label`.
6. **Things that move by themselves can be paused.** Loops longer than 5 s get a 44 px pause button (WCAG 2.2.2; lab 38, hero h21). Scroll-scrubbed motion stops when scrolling stops, so it needs no button (lab 31).
7. **Hidden alternates are hidden for real.** `opacity: 0` still reaches screen readers. Use `inert` or `aria-hidden` (hero h15, h21).
8. **Scroll containers are reachable.** Horizontal rows: `tabindex="0"` + `aria-label` (lab 27 phone row).
9. **Contrast over images.** Scrims or text shadows; check the darkest and lightest frame, not just the first.
10. **Counters and progress are quiet.** `aria-live="off"` on scroll counters, or they announce constantly.

## Steps
- Write the reduced-motion state first, then add motion as enhancement inside `@media (prefers-reduced-motion: no-preference)` or behind `lab.reduced`.
- Test: `npm run test:lab` runs normal and reduced motion and flags never-visible content.
- Run axe-core (WCAG 2 A/AA tags) through Playwright. Fix everything except documented false positives (hero h07's `aria-hidden` outline marquee).

## Performance link
Reduced motion is also the low-power path: no WebGL loop, no video decode.

## References
WCAG 2.2 (2.2.2, 2.3.3, 1.4.3, 2.1.1); MDN `prefers-reduced-motion`; GSAP SplitText `aria`. Related: `scroll-engineering` (rules), `visual-qa`, `hero-engineering` (axe findings).
