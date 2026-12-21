---
name: scroll-mobile
description: Deciding what a scroll effect becomes on phones (320-430 px) - keep, adapt, replace or disable - with the tested replacements (native swipe rows for horizontal pins, captions for sticky columns, top/bottom curtains, portrait video, halved parallax), svh units, touch and address-bar resize, and the phone sweep. Use when building or reviewing any scroll effect for mobile, or when a scroll section overflows, sticks, jumps on address-bar resize or feels laggy on a phone.
---

# Scroll on phones

**What:** the phone version of every scroll effect is designed, not shrunk.
**Use when:** always: every lab page carries a phone decision badge.
**Not when:** there is no exception. A desktop-only effect still needs its phone replacement written down.

## The four decisions (from the lab catalogue)
| Decision | Meaning | Examples |
|---|---|---|
| keep | same effect, tuned | 24 circle iris, 35 floors, 36 model (DPR cap), 37 cards |
| adapt | same idea, new geometry | 23 curtain top/bottom, 25 two columns ±8%, 26 drop the cut-out, 32 card to full bleed, 33/34 drawing above text |
| replace | a different technique for the same story | 27 pin → native swipe row; 28 sticky column → captions; 04 and 06 |
| disable | phones get the static end state | nothing in the lab yet; prefer replace |

## Rules
- `svh` for stages (`height: 100svh`) with a `vh` fallback line before it: the address bar does not resize the stage mid-scroll.
- Never pin horizontally on touch. A vertical swipe that moves content sideways fights the thumb. Use `overflow-x` + `scroll-snap-type: x mandatory`.
- Travel halves on phones (parallax, scattered letters); geometry turns from side-by-side to top/bottom.
- Tap targets ≥ 44 px (lab bar, pause button, tabs).
- Images: portrait crops and portrait encodes (`facade-scrub-m.mp4`); `sizes` matches the real layout.
- Use `gsap.matchMedia()` so the desktop timeline is reverted, not just hidden, when crossing the breakpoint.

## Steps
1. Build the desktop effect, then open it at 390 × 844 before polishing anything.
2. Choose the decision; write it in `catalog.json` (`mobile`, `mobileNote`).
3. Sweep 320/360/375/390/414/430: no horizontal overflow, nothing hidden under sticky chrome, text fits.
4. Bench at 390 with 4x CPU throttling.

## Accessibility
Native scroll rows are focusable (`tabindex="0"` + `aria-label`) so keyboards and switch users can move them.

## Performance pitfalls
- DPR 3: canvases and WebGL cost 9× the pixels of DPR 1. Cap the pixel ratio (labs 36, h16).
- Canvas image sequences: 83 ms frames at 2x DPR (lab 16), so they are replaced on phones.
- `ScrollTrigger.config({ ignoreMobileResize: true })` stops refreshes when the address bar shows and hides.

## Testing
`npm run test:lab -- <slug>` (390 is built in); `tools/phone-variants.mjs` for the 320–430 sweep; real-device check before launch.

## References
Related: `mobile-first-lp`, `scroll-horizontal`, `scroll-sticky-storytelling`, `motion-lab` (categories L and M).
