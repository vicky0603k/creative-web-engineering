# Neo Towers (neotowers.in): analysis and benchmark

The Mission 03 brief says: "Do not clone Neo Towers. Use it as a benchmark for engineering and visual quality."

**Evidence:**
- Every observation comes from our own headless Chromium captures (2026-12-21, at 1440x900 and 390x844):
  - `references/websites/neo-towers/BREAKDOWN.md`: full breakdown with frame sheets and DOM/CSS dumps in `deep/`.
  - `references/scroll/neo-towers/scroll.json`: scroll probe, down and back up.
  - `references/heroes/neo-towers/`: hero frames.
- **Verified** means seen in their shipped code or measured.
- **Observed** means seen in frames only.
- **Inferred** means my reading of the frames or class names, not traced in code.
- Their renders, films, copy and code are theirs: we take principles, never assets or layouts.

## 1. Section by section

| # | Section | What it does | Status | Verdict for us |
|---|---|---|---|---|
| 1 | Intro / arrival | Blush curtain → cloud sky → SVG "n·eo" mark → light orb on canvas → clouds part (~6.5 s); scroll locked meanwhile | Verified (`html[data-intro]`, `.hx-mark`, `canvas.hx-fx`) | Good story, too long. In our tests it replayed on a repeat visit and Esc did not skip it. |
| 2 | Hero | 63 s render film. The headline lights letter by letter (opacity + 10 px blur + y) as the light passes. Pause and sound controls. | Verified (`.hx-ch`, `.hx-lit`, film files) | The strongest moment. But the film is 49.5 MB in 4K on desktop. |
| 3 | Project info | 4 facts under the headline; RERA badge; stats appear after the intro | Verified | Facts early is right; hiding them for 6.5 s is not. |
| 4 | Why Neo (window) | Hero shrinks into a tall window; jacaranda branch cut-out in the corner; canvas petals; one-line positioning | Observed; mechanism inferred (sticky + clip) | Best seam on the page: hero to brand line in one move. |
| 5 | Nature | "Nature is your neighbour." Card travels and grows to full bleed. Pins for lake, ORR and green zone. 3 chapters, day to night. | Observed | Location told as lived time of day, not a list. |
| 6 | Podium | Chapter 1 of `#life`: blush intro + image card, then the card expands with copy overlaid | Observed | Same chapter template ×5: consistent, but long. |
| 7 | Amenities (courts, etc.) | Each a 12 s CGI loop; a tilted mini-deck of 4 scenes marked "Playing" | Verified (20 clips, 12-27 MB each) | Moving renders feel premium; the weight is the cost. |
| 8 | Club Neo | Chapter with club canopy and "neo" mark in the render | Observed | Brand mark built into architecture: strong. |
| 9 | Sky levels | Chapter "sky levels 48-59". Whether these are offices or amenities isn't clear from our frames. | Observed | No claim beyond the frames. |
| 10 | Residences | "A neighbourhood that rises, not spreads." Title filled with a dusk render (`background-clip: text`), zoom through the letters, clouds part around a cut-out tower | Verified (background-clip, `aerial-cut.webp`) | Typography as a window into the render. |
| 11 | Tower exploration | Cut-out transparent tower on the blush page, clouds layered around it | Verified | Cut-outs let renders live on the page, not in boxes. |
| 12 | Floor selection | "Point at a floor, then choose one to open its plan"; stats card; master plan button. Phone: Tower A/B toggle and a vertical floor slider. | Observed | Turns the brochure into a tool. |
| 13 | Location | "Close to everything. Measured by road." Canvas map: routes draw from the tower to each place, photo pins, "km · min" labels, category chips, a named source for the drive times | Verified (`canvas.cx-map`) | Best location section seen in our probes: honest units with a stated source. |
| 14 | Specifications | Tabs "In every home / In the building", icon cards; numbered accordions on phones | Observed | Plain and correct. |
| 15 | Testimonials | "I choose Neo in Neopolis": portrait video owner stories, 5 avatars, preload none | Verified | Real people: proof, not decoration. |
| 16 | Construction | "Neo, rising." Dated site-video cards in a horizontal strip | Observed | Real footage proves progress. |
| 17 | Brochure / callback forms | "Brochure" and "Book a visit" in the top bar on phones; a full visit form in the footer (name, phone with country, email, day, time, consent) | Observed. A separate callback form was not seen in our captures. | Booking a day and time beats a generic enquiry form. |
| 18 | Floating nav | Logo travels between sections (`data-logo-travel`); a top bar on phones | Verified (attribute) | Nice detail; not needed. |
| 19 | Footer | Starry night with the tower lit, closing line, visit form. Only place with CSS `view()` timelines. | Verified | Opens and closes on the same palette: the page feels complete. |

## 2. Visual design patterns
- **One palette pulled from the renders:** blush, navy and copper. The page opens at dusk and ends at night.
- **One recurring natural motif (jacaranda):** in the renders, as branch cut-outs and as canvas petals.
- **One type family** (Myriad Pro 300-700), headline `clamp(34px, 4.2vw, 64px)`. Restraint carries it.
- **Cut-out assets as layout elements:** tower, branches, cloud layers.

## 3. Animation patterns
- One reveal system: `data-reveal` = fade / mask / row / lines. CSS transitions, JS sets `data-in`, reduced motion off.
  - Verified.
- Sticky stages for every big move: window, card to full bleed, map. Their sticky stage is what our lab 27 moved to after GSAP pin caused CLS.
- No GSAP and no WebGL. Lenis, 34 IntersectionObservers, 31 rAF loops, five 2D canvases.
  - Verified (no match in 1.47 MB of scripts).
- **Behaviour going back up** (probe diff 0-38 at 1440): mostly symmetric; the map steps differ.
- **Phone:** position-unstable. Diff 19-40 at every step. Our programmatic step scroll at 390 also stalled at 2110 px for 9 steps under `data-snap`.
  - This is an observation from the probe. A real thumb swipe was not tested.

## 4. Image treatments
- Renders mostly move: 12 s CGI loops with WebP posters.
  - Desktop: 3840x2160.
  - Phones: a separate portrait 1080-wide encode.
- Text filled with a render; zooming through the letters.
- Real photos where truth matters: location pins, owners, the construction site.
- Day / night ordering of renders as the story spine.

## 5. Interaction patterns
- Skip-intro button; film pause and sound; floor picker (hover or tap, a slider on phones); map category chips; spec tabs; FAQ master-detail; owner switcher; a visit form that books a day and time.

## 6. Mobile observations
- Redesigned for phones, not shrunk:
  - snap scenes;
  - story bars replace the tilted deck;
  - image above text instead of overlaid;
  - a tower-shaped window;
  - accordions;
  - one map route at a time.
- Page length: 23.6 viewports on phones against 26.7 on desktop, per our probe.

**Measured costs:**

| Measure | Desktop | Phone |
|---|---|---|
| Scroll p95 frame time | 483 ms | 167 ms |
| Longest animation frame (LoAF) | 7.1 s | 729 ms |
| Video for a full scroll | 344 MB | 54 MB |
| Images for a full scroll | 7.3 MB | 6.5 MB |

- The Mission 1 audit found CLS 1.011 from `section.tr-win`, and text that never became visible under reduced motion, at 390.

## 7. Technical implementation possibilities (our lightest builds, all tested in our lab)

| Their idea | Our build | Where |
|---|---|---|
| Arrival intro | SVG stroke draw, ≤ 3 s, once per visit, Esc and button skip, none under reduced motion | hero h19 |
| Letter-by-letter headline | SplitText chars; letters assemble | lab 01, lab 29 (Conditional on phones) |
| Hero to window | Sticky stage + clip-path to a card | lab 22, lab 32 |
| Text window, zoom through letters | SVG mask / text window; zoom at the measured glyph | hero h06, lab 12, lab 30 |
| Cut-out tower + floor picker | three.js floor picker; massing build | hero h16; lab 36 (desktop only) |
| Distance map drawn by road | SVG route with `stroke-dashoffset` + stops; numbers only from the project's data | lab 33 |
| Phone stories | Snap strip + segmented bars + pause | lab 19, hero h21 |
| Moving render behind facts | Sticky background video with a pause button | lab 38 (Conditional) |
| Portrait phone encode | Per-width `src` choice (portrait clip on phones) | lab 38 |

## 8. How to make a better original experience
Where we would beat it, with the reason measured or verified:

1. **Intro ≤ 3 s, once, truly skippable.** Their 6.5 s intro replayed for us and the scroll lock blocked content.
2. **Poster first, film on intent.** Show the poster as LCP, then a 1080p or 720p loop. Load the full film only on "Watch the story". Their 49.5 MB 4K desktop hero is too heavy for a first view.
3. **`preload="none"` below the fold, one clip playing at a time.** Their 344 MB for a full desktop scroll is unacceptable on mobile data.
4. **Native scroll, no snap trap.** Their phone probe stalled. Our snap is only on swipe rows (lab 19), never the page.
5. **Reduced motion is a complete static page.** Their reveals left text invisible at 390 under reduced motion.
6. **Sticky over anything that adds spacers.** Their window section caused CLS 1.011; our labs hold CLS 0.
7. **Half the length.** About 27 viewports on desktop is long. One signature move per chapter, and a third of sections static (`real-estate-lp`).
8. **An original motif.** Don't reuse jacaranda, blush and copper, or the window seam. Pick a motif from the client's own site and renders (`lp-project-workflow` Design Read).

**Keep as benchmarks:**
- A location section measured by road, with its source stated.
- Real owner testimonials and dated construction footage.
- One palette and one motif, opening and closing on the same light.
- A phone layout that is redesigned, not shrunk.
