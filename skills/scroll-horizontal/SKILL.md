---
name: scroll-horizontal
description: Horizontal scroll sections driven by vertical scroll - sticky-stage track driven by GSAP ScrollTrigger, containerAnimation inner reveals, snapping to panels, and the phone replacement (native swipe row with scroll-snap and a CSS scroll-timeline progress bar). Covers lazy images that never load in translated tracks. Use when content should move sideways (elevations, amenities, timeline), or when a horizontal section sticks, snaps badly or shows blank panels.
---

# Scroll horizontal

**What:** a tall section with a sticky stage whose vertical scroll walks a row of panels sideways.
**Use when:** 3–5 equal panels that read as a series (elevations, phases, amenities).
**Not when:** more than ~5 panels (each panel adds a screen of held scroll); content the visitor must compare side by side; phones (replace it).

## Visual principles
- Each panel arrives with one inner move (image wipe, text lift). Not everything at once.
- Snap to panels so the visitor never stops between two.
- Show progress (bar plus "2 / 4") so the held section has a visible end.

## Lab pages
| Lab | Desktop | Phone |
|---|---|---|
| 04 horizontal gallery | pinned track | replace (16.7 ms) |
| 27 horizontal story | CSS sticky stage + `x` tween + `containerAnimation` reveals + snap | native `overflow-x` scroll-snap row, CSS `scroll-timeline` bar |

## Steps
```css
@media (min-width: 768px) {                       /* 4 panels of 100vw: 3 widths of sideways travel */
  .js .story { height: calc(100svh + 300vw); }
  .js .pin { position: sticky; top: 0; height: 100svh; overflow: clip; }
}
```
```js
const move = gsap.to(row, {
  x: () => -(row.scrollWidth - innerWidth), ease: "none",            // ease none: required by containerAnimation
  scrollTrigger: { trigger: ".story", start: "top top", end: "bottom bottom",     // no pin: sticky does the holding
    scrub: 0.6, invalidateOnRefresh: true, snap: { snapTo: 1 / (n - 1), duration: { min: 0.2, max: 0.6 }, delay: 0.1 } },
});
gsap.timeline({ scrollTrigger: { trigger: panel, containerAnimation: move, start: "left 85%", end: "left 15%", scrub: true } })
  .fromTo(panel.querySelector("figure"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", ease: "none" });
```
Rules (GSAP docs, verified): triggers that use `containerAnimation` cannot pin or snap; put snap on the section trigger.
Why sticky, not `pin: true`: test:lab measured CLS 1.36 at 1440 with the pin (spacer + fixed switch); the sticky version is CLS 0 with the same frames (Mission 05).

## Responsive
Phones get a native row instead:
```css
.row { overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scroll-timeline: --row x; }
.panel { width: 88vw; scroll-snap-align: center; }
.bar i { animation: fill linear both; animation-timeline: --row; }   /* inside @supports (animation-timeline: scroll()) */
```
The row is `tabindex="0"` with an `aria-label`, so arrow keys scroll it.

## Accessibility
Reduced motion on desktop: stack the panels vertically. The counter is `aria-live="off"`, so it doesn't announce on every scroll.

## Performance pitfalls
- **Lazy images in a translated track load only as they slide in**, so the snap lands on an empty frame (lab 27, found in QC). Load panel images eagerly.
- `invalidateOnRefresh` with function values, or resizing breaks the end.

## Testing
`npm run test:lab -- 27-pinned-horizontal-story`. Check frames at snap points going down and up, and that the phone row swipes and the bar fills.

## References
GSAP ScrollTrigger docs (containerAnimation, snap). Related: `scroll-mobile`, `scroll-sticky-storytelling`, `motion-lab` (04).
