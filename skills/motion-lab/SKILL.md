---
name: motion-lab
description: Our own browser-tested scroll, image and section effects for landing pages, 38 experiments with measured 4x-CPU mobile frame times - text reveals, image masking (clip-path, mask-image, SVG text window), image-to-image transitions, section transitions (section slides over the hero, reveal from behind, colour chapters, hero closes into a card), sticky storytelling, horizontal gallery, parallax, canvas image sequence vs video scrub, word fill, cursor effects, mobile CTA bar, swipe story, chapter navigation - with copyable code and a keep/adapt/replace/disable call for phones. Use when adding any scroll animation, masking or section transition to a page, or when choosing between techniques for the same effect.
---

# Motion lab

Working, audited implementations: `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\experiments\<slug>\`.
Playground: `npm run lab` there → http://localhost:5190 (categories A-M, phone preview, variants).
Numbers: `experiments/TEST-REPORT.md` (motion-audit), `experiments/BENCH-4x-390.txt` (4x CPU),
`experiments/sweep/SWEEP.md` (14 screen sizes). Browser support: `documentation/browser-support.md`.

Copy the section's CSS and script; adapt class names and tokens. For React wrap the same code in
`useGSAP(() => {...}, { scope })` (official `gsap-react` skill).

## Catalogue

Perf = scroll frame p95 at 390 px, CPU 4x (16.7 ms = 60 fps). Phone = keep / adapt / replace / disable.

| # | Effect | Cat | Use for | Phone | Perf |
|---|---|---|---|---|---|
| 01 | Line-mask headline reveal | H | Hero headline, chapter titles | keep | 16.8 |
| 02 | Clip-path image reveals (once) | B | Editorial image grids | keep | 16.8 |
| 03 | Hero expand (sticky; `?mode=pin` to compare) | A | One signature render moment | adapt | 16.8 |
| 04 | Horizontal gallery | E | Elevations, 4-8 views | replace → snap | 16.7 |
| 05 | Stacked cards | F | Amenities, residence types | keep | 16.8 |
| 06 | Sticky image story | F | Location / lifestyle, 3-5 beats | replace → inline | 16.8 |
| 07 | Parallax inside frames (CSS view()) | G | Depth in image frames | keep | 16.8 |
| 08 | Hover preview + magnetic CTA | I | Residence lists, primary CTA | replace | 16.8 |
| 09 | Next section slides over sticky hero | D | Hero → intro seam | keep | 16.8 |
| 10 | Reveal from behind (sticky / fixed-in-clip) | D | Big image uncovered by the section above | keep | 16.8 |
| 11 | Mask lab: one wipe, 5 techniques | B | Image-over-image wipe | keep | 16.8 (GSAP mask spikes) |
| 12 | Zoom through a word (SVG mask; `?tech=layer`) | H | One typographic signature | adapt | **33.3** mask / 16.8 layer (blurs) |
| 13 | Image-to-image: diagonal / split / curtain | C | Day → dusk, before/after, phases | keep | 16.7 |
| 14 | Colour chapters | D | Long pages, mood per chapter | keep | 16.7 |
| 15 | Word fill (flow or sticky) | H | Manifesto line, key statement | keep | 16.8 |
| 16 | Canvas image sequence | A | Camera move, desktop | replace → 17 | **33.4** (1x), 83 (2x) |
| 17 | Video scrub (all-intra MP4) | A | Camera move, all devices | keep | 16.7 |
| 18 | Mobile sticky enquiry bar | L | Every phone LP | keep | 16.8 |
| 19 | Swipe story (snap + scroll-timeline) | L | Amenities, gallery on phones | keep | 16.8 |
| 20 | Chapter progress: rail / bottom pill | M | Pages with 5+ chapters | adapt | 16.8 |
| 21 | Grade-in (grey+soft → colour) | C | Image-heavy sections | keep | 16.7 |
| 22 | Hero closes into a card | A | Hero → intro seam with text | adapt | 16.7 |
| 23 | Curtain that parts | D | Hero → first chapter seam | adapt | 16.8 |
| 24 | Circle iris opens | B | Chapter opening, once per page | keep | 16.7 |
| 25 | Columns in opposite directions | G | Gallery of many renders | adapt | 16.7 |
| 26 | 2.5D depth from one render | G | Building in front of its name | adapt | 16.7 |
| 27 | Horizontal story | E | Elevations / phases, desktop | replace | 16.7 |
| 28 | Sticky headline swaps | F | Short image series with one line each | replace | 16.7 |
| 29 | Letters assemble | H | One brand sentence | adapt | 33.3 |
| 30 | Zoom through a word | H | Opening a chapter through a word | keep | 16.8 |
| 31 | Text rows in opposite directions | H | Typology list as texture | keep | 16.7 |
| 32 | Split screen to full bleed | D | Intro copy → full-bleed image | adapt | 16.7 |
| 33 | Route draws itself | N | Location (real places only) | adapt | 16.7 |
| 34 | Site plan builds in layers | N | Site plan in layers | adapt | 16.8 |
| 35 | Floor-by-floor reveal | N | Construction progress / height | keep | 16.8 |
| 36 | Massing model built by scroll | K | Massing model, desktop only | disable | 50.0 |
| 37 | Cards stand up (CSS 3D) | K | Card grids without script | keep | 16.7 |
| 38 | Background video, text layers | C | Atmosphere behind facts | adapt | 16.8 |

Labs 23-38 (Mission 05): verdicts, visual/perf scores and the a11y checklist in `experiments/SCROLL-REVIEW.md`;
29 and 38 are Conditional, 36 is Hold on phones. Routing between them: `scroll-engineering`.

## Choosing a section transition (the seam between two sections)

| Want | Use | Why this one |
|---|---|---|
| Next chapter arrives on top of the hero | 09 overlap | Pure CSS sticky + z-index; JS only adds the recede |
| A big image "was there all along" | 10 reveal from behind (sticky default) | No fixed positioning, so mobile toolbars do not affect it |
| Mood change without layout motion | 14 colour chapters | Cheapest; body background transition |
| Hero becomes content | 22 hero → card, or 03 in reverse | Clip with rounded corners, a separate end shape per width |
| One image turns into another | 13 (diagonal / split / curtain) or 11 | Captions crossfade on their own beat |
| Typographic entrance to an image | 12 text window | Costly: one per page |

Use at least two different seams per page (`lp-project-workflow` visual rhythm rules).

## Same effect, different technique: measured

- **Wipe (11):** transform, clip-path inset/circle, GSAP mask-position and CSS mask view timeline all hold
  p95 16.8 at 4x CPU. GSAP mask-position showed spikes (max 67-150 ms, up to 4 janky frames);
  **the CSS mask timeline had none**. Choose by look: transform and clip give a hard edge, mask a feathered one.
- **Camera move (16 vs 17):** canvas sequence p95 33 at 1x pixel ratio and 83 at 2x, even with frames
  pre-decoded to ImageBitmaps. Video scrub: 16.7 at 4x and 6x CPU. **Video wins**, at 3.3 / 2.0 MB vs
  3.9 / 2.3 MB. Video scrub needs a host serving byte ranges.
- **Grade-in (21):** animating `filter` and crossfading a static grey copy both ran 16.7. Prefer CSS here.
- **Pin vs sticky (03):** both run at 60 fps, but `pin: true` causes CLS 1.425 (1440) / 1.493 (390); sticky 0.
  Never ship `pin`.
- Benchmarks need 3+ runs: on 2 runs 09 read p95 33, on 4 runs 16.8.

## Traps found by testing

- Layout that depends on the device (pointer vs touch) belongs in a CSS `@media` with the same query as
  the script, not in a class a deferred script adds: 08 hid its thumbnails via a JS class and measured
  CLS 0.13 when it ran in a narrow window with a mouse. 04 (`is-scrubbed`) and 06 (`is-live`) use the
  same pattern and only pass because the section is below the fold when the class lands.
- `overflow: hidden` on a frame freezes `animation-timeline: view()` inside it (the frame becomes the
  scroller). Use `overflow: clip`. 07 shipped frozen until `anim-probe` caught it.
- A stuck sticky element barely moves in its own view timeline: put a named `view-timeline` on the tall
  parent (10).
- Drawing a plain `<img>` to canvas decodes it on the main thread at first draw: use `createImageBitmap`.
- Scale an SVG mask into a letter's **stroke**, not its counter, or the screen fills with the overlay colour (12).
- Wipes slice through captions: crossfade captions separately (13).
- `gsap.matchMedia` with a conditions object runs only if at least one condition matches: include both
  `wide` and `narrow`.
- `scroll-behavior: smooth` on `html` makes programmatic scrolls animate; test tools pass `behavior: "instant"`.
- Large `<img>` without `decoding="async"` decode on the main thread when they first paint: 13 had two
  198-234 ms frames mid-scroll every run; with `decoding="async"` on every image they were gone (3 runs
  each), and 06, 11 and 13 went from FAIL to PASS in the audit. Put it on every image.
- Still open: the load frame where GSAP + ScrollTrigger evaluate (100-300 ms unthrottled). 08 sits at the
  audit's 100 ms line (114-131 ms, passes on some runs).
- Scaling a whole SVG layer on the compositor instead of inside the mask (12 `?tech=layer`) halves the
  cost but rasterises once, so edges go soft and stepped from about 5x. Shrinking the mask region from
  40000 to 4000 units changed nothing (33.3 vs 33.4 ms). The area of the mask did not matter.
  Try `decoding="async"` + 1280 px srcset variants, then re-test.

## House rules baked into every experiment

- Hidden start states come from JS (`gsap.from` / `fromTo`) or a CSS `@supports` + no-preference block;
  the plain CSS state is the finished one, which is what reduced motion and no-JS get.
- `gsap.matchMedia()` wraps everything; pointer effects under `(hover: hover) and (pointer: fine)`.
- Full-viewport scrubs: transform/opacity first; clip-path and mask allowed, then measured at 4x CPU.
- `aspect-ratio` or width/height on every image → CLS 0 while loading.
- Native scroll first; Lenis opt-in (`?lenis=1`).

## Verify after integrating

Use `visual-qa`: frames mid-scroll, `anim-probe` per effect, responsive sweep, 4x CPU bench, motion-audit.

## Not in the lab yet

Built and tested in the hero lab since (see `hero-engineering`): View Transitions (h17), shader image transition (h15),
intro gate with SVG stroke drawing (h19), scroll-velocity marquee (h07). Still not in any lab:
Flip layout transitions, custom cursor, horizontal construction timeline. Test before trusting.
