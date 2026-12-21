---
name: hero-engineering
description: Designing, animating and testing the first screen of a premium site (real estate first) - art direction, cinematic image and video heroes, typography and variable-font heroes, image masking, split screens, parallax depth, pointer interaction, WebGL only when it earns its place, quiet luxury, arrival intros, enquiry-led heroes, phone-first story heroes, hero-to-section and cross-page transitions - with a safety net so content never waits on JavaScript, measured LCP/CLS, and a 320-430 px phone sweep. 22 working heroes to copy from. Use when designing or building a hero, choosing a hero technique, or reviewing why a hero looks cheap, loads slowly or breaks on phones.
---

# Hero engineering

Working heroes: `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\experiments\heroes\<slug>\`.
Playground: `npm run lab` → http://localhost:5190/heroes/ (category filter, phone preview, source viewer).
Each page documents technique, timeline, desktop/phone versions and its measured cost (`heroes/catalog.json`).
Scores on the 12 review criteria and verdicts: `heroes/REVIEW.md` (h06 is on hold: long-frame budget).
Probe any hero or reference: `node tools/hero-probe.mjs <url> --out <dir>` (LCP, CLS, upscale, errors, frames at 1440 and 390).
For deeper GSAP API use the official gsap skills; for scroll effects below the hero use `motion-lab`.

## Pick the technique (the 12 requested areas map here)

| Need | Hero(es) | Area |
|---|---|---|
| One great render, cinematic entrance | h01 curtain, h02 grade-in (CSS only) | art direction, cinematic |
| Real footage | h03 iris band, h04 scroll scrub | video engineering |
| The name is the idea | h05 variable width, h07 woven marquee | typography animation |
| Image inside a shape | h06 text window, h08 arch | image masking |
| Two images that belong together | h09 diagonal, h10 editorial | split screen |
| Depth without WebGL | h11 name behind tower, h12 floating set | parallax |
| Something to do with the pointer | h13 loupe, h14 index stage | interactive |
| A transition or a 3D task | h15 shader swap, h16 floor picker | WebGL (only for a task) |
| Few homes, high price | h18 quiet luxury | luxury |
| Launch ceremony / lead capture | h19 arrival intro, h20 enquiry hero | real-estate |
| Phone-first campaign | h21 story bar | mobile hero |
| Hero leads into the page | h22 hero → card, h17 view transition | scroll transition |

## Rules that came from failures (each one broke a hero here first)

**Safety net (every hero):** head script adds `.hero-armed` unless reduced motion; `[data-enter]` is hidden
only while armed; a CSS keyframe reveals everything at 3 s; JS awaits fonts (≤1.5 s), calls `disarm()`
then builds `from()` tweens in the same task. Content must read correctly with JS off.

**LCP:**
- Never start the LCP element fully hidden (opacity 0 or a zero-area clip). Start clips partly open
  (h03 iris at `circle(14%)` took LCP 2460 → 108 ms; h14 wipe from `inset(0 0 62% 0)`).
- Keep `data-enter` off the LCP image; animate it with CSS (h18) or only scale it.
- An intro costs about 2 s of text LCP (h19). Once per session, skippable (button + Esc), never a loader.

**Images:**
- Portrait screens need portrait crops (`-p`, `-ps`). Upscale = cover scale × DPR; keep it ≤ ~1.2.
- Preload with `imagesrcset` + `imagesizes` copied from the `<img>`/`<source>`. A plain `href` preload is
  wasted when DPR makes the browser pick another candidate.
- Width descriptors must be the file's real width.
- HTML `height` attributes beat `aspect-ratio` unless CSS sets `height: auto`.
- `background-clip: text` with `cover` on a wide, short word shows a thin strip: size the fill (h06 phone
  uses `220% auto`) so every letter lands on the subject, not on sky.

**Layout traps:**
- `<picture>` is a grid item: inside a grid hero give it `position: absolute; inset: 0` (h06, h20).
- `white-space: nowrap` children widen `1fr`: use `minmax(0, 1fr)` (h07, h14).
- Check nav links are ≥ 44 px tall; `line-height: 1` text links are ~17 px.
- `text-transform` does not change DOM text (search case-insensitively).

**Motion:**
- No scroll hijacking: native scroll, sticky tracks, scrub.
- Auto-advance stops on the last frame and pauses on hidden tabs and hold (WCAG 2.2.2, h21).
- Tween one axis (`backgroundPositionY`) when CSS owns the other per breakpoint.

**WebGL / video:**
- Keep the `<img>` as the real content with a CSS fallback.
- Start GL on the first user action; size the canvas after it is displayed (0×0 when `display: none`).
- Render on demand or while visible; DPR ≤ 1.5 on phones.
- Scrub video must be all-intra (`-g 1`); iOS needs play-then-pause before seeking; Save-Data and reduced
  motion get the poster.

**Depth cut-out (h11):** one SVG, `viewBox` = image pixels, image → text → image clipped to the
building. It needs sky beside the building; it fails on tall-tower phone crops, so drop it there.

**Honesty:** never invent distances, views or facts in copy or alt text; never present one tower's
render as another; reject generic stock amenity images.

## Test procedure (all of it, every hero)

1. `npm run test:lab -- --set heroes <slug>` (audit + contact sheets), then look at the sheets.
2. `hero-probe` at 1440 and 390: LCP, CLS 0, upscale ≤ ~1.2, 0 errors.
3. Phone sweep 320/360/375/390/393/414/430: no horizontal overflow, nothing past the edge, headline in the
   first screen, tap targets ≥ 44 px. Then look at a 320 and a 430 contact sheet: scripts missed a hidden
   brand, a 3-line button and a faint letter that the sheet showed at once.
4. Click-test every control (form errors and success, story next/pause, toggles, keyboard).
5. Reduced motion: content visible, no autoplay, no intro.

## Limits

- Costs in `catalog.json` are unthrottled local lab numbers, not field data or real phones.
- 4x CPU at DPR 3 (clean re-run): all 22 hold p95 16.7-16.8 ms. An earlier run that showed 12 heroes at 67-267 ms
  did not reproduce (machine load, inferred): bench with nothing else running, and re-run before trusting a bad number.
- A WebGL hero must not draw every frame on phones: h16's idle turn cost p95 50 ms at 4x; draw on change only.
- `background-clip: text` repaints its whole image: a 2200 px fill cost a 101-157 ms frame at 1440 (h06); 1600 px is enough.
- A faded fallback layer over a canvas still takes the taps: give it `pointer-events: none` (h16).
- h13's loupe needs 4K sources to stay sharp at 2x. h16 ships three.js (195 KB gz) after the entrance.
- View Transitions (h17) need both pages same-origin and a supporting browser; otherwise a plain navigation.

## Related

- After the hero: `scroll-engineering` routes every scroll effect below the first screen (13 modular `scroll-*` skills).
- A hero that scales or closes into the next section: `scroll-section-transitions` and `scroll-image-reveals`.
