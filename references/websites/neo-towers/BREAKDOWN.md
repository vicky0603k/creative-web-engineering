# Neo Towers (neotowers.in): full breakdown, preloader to footer

Analysis, benchmark verdicts and how we would do better: `references/neo-towers-analysis.md`.

Studied 2026-12-21 in headless Chromium at 1440x900 and 390x844 (phone emulation). Evidence is in
`deep/`: load sheets, scroll sheets (`deep/scroll/sheet-1..5.png`, `sheet-390.png`), `media-*.json`,
`dom-hero.txt` (hero DOM + CSS + keyframes), `sections.json`. "Inferred" marks anything I did not see
in code. Study only: their renders, videos and code are theirs; we take ideas, never assets.

## 1. Stack (from their shipped code)

- Next.js (React). **Lenis** smooth scroll (`window.nxLenis`). **No GSAP, no WebGL, no Three.js**
  (zero matches in 1.47 MB of scripts).
- Motion is custom: 34 IntersectionObserver uses, 31 requestAnimationFrame loops, five 2D canvases
  (`hx-fx` light trail, `tr-win-petals`, `nb-petals`, `cx-map`, one unnamed overlay).
- One reveal system: `data-reveal` = fade / `mask` (clip-path inset from the bottom) / `row` (stagger
  `--k * 70ms`) / `lines`. JS sets `data-in`; CSS transitions do the motion; gated by `html.nx-motion`
  and switched off under reduced motion.
- CSS scroll timelines only in the footer (`animation-timeline: view()` inside `@supports`).
- `background-clip: text`, 16 sticky rules, `:has()` x23, `svh` units, `env(safe-area-inset-*)` x64,
  `backdrop-filter` x31. No container queries, no View Transitions.
- Type: one family (Myriad Pro, 300-700). Headline `clamp(34px, 4.2vw, 64px)`.

## 2. Preloader / arrival (first ~6.5 s)

Frames: `deep/sheet-load-1440.png`, `deep/sheet-load-1440-b.png`.

| t (s) | What you see | How (evidence) |
|---|---|---|
| 0.2 | Blank blush | `.hx-curtain` background `var(--blush)` |
| ~4 | Soft cloud sky, one dark dot | 3 cloud layers (`cloud-far/near/veil.webp`, inset -10%) |
| ~5.4 | The dot grows into the "n·eo" mark | SVG `.hx-mark`: 3 paths + a circle, gradient defs |
| ~6.2 | The mark unravels into a feather / petal swirl | SVG path animation (inferred from frames) |
| ~7 | It collapses into a glowing amber orb | `canvas.hx-fx` (z 39, fixed) |
| ~8 | The orb shoots off as a comet; the clouds part | Clouds animate out; scroll unlocks |
| ~9-11 | Lake skyline at dusk; the headline lights letter by letter as the light passes | `.hx-ch` start `opacity 0; blur(10px); translateY(.12em)`; JS adds `.hx-lit` per letter |
| ~11 | Nav, RERA badge, stats, cookie bar fade in | `html[data-intro=play]` hides them until the intro ends |

- State machine on `<html>`: `data-intro=play` → removed; then `data-curtain`, `data-hero-away`,
  `data-logo-travel=why|nature` while scrolling. Scroll is locked (`overflow: hidden`) during the intro.
- "Skip intro (Esc)" button (`.hx-skip`, keyboard hint hidden on touch). In my test Esc at 4.4 s did not
  shorten it, and a repeat visit replayed it (6.5 s, despite a `neo-arrival-seen` flag in localStorage).
- Reduced motion: no intro at all (`data-intro` never set). Good.
- LCP is the headline at 3.8 s (desktop, unthrottled).

## 3. The hero film

- After the arrival, the hero plays a **63 s film**, about a dozen render shots. A light spark travels
  through every shot: lake skyline → a ghost glass tower rises over the lake → the tower at dusk → club
  canopy with the "neo" mark → lawn → fountains → lounge → rooftop track at sunset → entrance → lift lobby.
- Files: desktop `film-2160.mp4` (3840x2160, **49.5 MB**); phone `film-p1080.mp4` (1080x1922 portrait,
  16.5 MB) — a separate vertical encode, not a crop. Poster `film.jpg` shows first; the video fades in
  when it can play (`video[data-wait]{opacity:0}`); a watchdog reloads the video if it stalls.
- Pause, sound and "Watch the full story" controls. Headline "The One Above All" + 4 facts.
- Sticky hold: the hero container is `100svh + 130vh` tall with the hero `position: sticky`, so the film
  holds while the next scene takes over.

## 4. Section by section (desktop; phone in section 6)

| # | Section (id/class, height) | What happens | Mechanism |
|---|---|---|---|
| 1 | Hero `hx-curtain` (2250 px) | Film + arrival | sticky + video |
| 2 | Window `tr-win` (3150 px) | The hero shrinks into a tall **window**; a jacaranda branch (cut-out PNG) frames the corner; petals fall (canvas); "Where architecture meets the horizon, and nature meets home." + facts on blush | sticky stage, scroll progress drives clip / size (inferred) |
| 3 | `#arrival` tour (5760 px) | "Nature is your neighbour." with a small card that travels; two cards → one card **grows to full bleed**; map-style pins (Gandipet Lake, ORR & Financial District, G.O. 111 Green Zone); 3 chapters "01/03 Wake up to the quiet of the lake", "02/03 Come home to a little more sky", "03/03 The city comes alive as you wind down" (day → night, a night card flies in over the day aerial) | sticky track + 12 s 4K view loops |
| 4 | `#life` chapters (7200 px) | 5 chapters: podium / courts / club / sky levels 48-59 / residences. Each: blush intro (eyebrow, headline, paragraph, tag list) + image card, then the card **expands to full bleed** with copy overlaid, plus a tilted mini-deck of 4 scenes marked "Playing". Sides alternate left / right | sticky "lsx" expansion; 20 CGI clips (12-27 MB each on desktop) |
| 5 | `hm-title` + `#residences` | "A neighbourhood that rises, not spreads." The title is **filled with a dusk render** (`background-clip: text`), then the camera **zooms through the letters**; soft clouds part around a **cut-out tower** (`aerial-cut.webp`, 2448x2517, transparent) | background-clip text + `--hm-drift`; layered cloud PNGs |
| 6 | Floor picker | "Point at a floor, then choose one to open its plan"; stats card (711 residences, 2 towers, 57 storeys, 3 & 4 BHK, 4.36 acres); "Master plan" button | hover / tap on the cut-out tower |
| 7 | `#location` `cx` (4680 px) | "Close to everything. **Measured by road.**" A pinned map: road routes **draw progressively** from the tower to each place, with round photo pins and "5.1 km · 13 min" labels; the map zooms out as places get farther, up to the airport. Chips: Work / Schools / Health / Lifestyle / Travel. A footnote names the source of the drive times | `canvas.cx-map` + sticky |
| 8 | `#specifications` | "Specifications." Tabs "In every home / In the building"; cards with line icons, "See more" | tabs |
| 9 | `#home-owners` | "I choose Neo in Neopolis." A portrait video in a notched frame, a quote, 5 owner avatars to switch, "Hear it" | 5 s 480x600 loops, preload none |
| 10 | `#construction` | "Neo, rising." Horizontal strip of dated site-video cards (Dec 2025 → Oct 2026), YouTube | horizontal scroll |
| 11 | `#faq` | "What buyers ask first." Numbered questions left, answer card right, "See it on the map" | master-detail |
| 12 | Footer | Starry night; the tower lit; "The One Above All." + "Book your private visit" form (name, phone + country, email, day, time, consent) | `view()` timelines: image settles, words rise |

## 5. Renders and imagery (art direction)

- **Time of day is the story.** Dusk hero → day aerials → night aerial → dusk amenities → night footer.
  The page opens and closes on the same palette (blush + navy + copper).
- **One natural motif everywhere:** jacaranda. It is in the renders (purple trees at the arrival court),
  as cut-out branch PNGs in the corners of blush sections, and as falling petals on canvas.
- **Renders are moving.** Almost every render is a 12 s CGI loop with a WebP poster: 4K (3840x2160) on
  desktop, a separate portrait 1080-wide encode for phones. Lead posters are 1920x1080 WebP; small scene
  posters 800x450.
- **People in the renders** (couples on the track, residents in the lounge) and warm copper interior light.
- **Cut-outs as UI:** the tower on transparent background (floor picker), jacaranda branches, three cloud
  layers. These let renders sit on the blush page instead of in boxes.
- **Real photography where truth matters:** location pins use real photos of the places, home owners
  are real filmed testimonials, construction is real site footage. Renders sell the future; photos and
  footage prove the present.

## 6. Phone (390 x 844)

Sheet: `deep/scroll/sheet-390.png`.
- Snap between scenes (`html[data-snap]`). Top bar: logo, "Book a visit", "Brochure", menu.
- Hero: portrait film, facts in a 2x2 grid, RERA badge.
- Window transition becomes a tower-shaped cut-out with centred text; facts hidden.
- Chapters become **phone stories**: a full-screen video, caption at the top, segmented progress bars
  at the bottom (replaces the tilted mini-deck).
- View chapters: image card on top, text below (not overlaid).
- The text-window zoom is kept.
- Floor picker: Tower A / B toggle and a vertical floor slider on the right edge.
- Location: tower card, then the map with chips; one route at a time.
- Specifications and FAQ become numbered accordions.
- Page: 23,321 px (27.6 screens) vs 28,718 px (31.9 screens) on desktop.

## 7. Cost and problems (measured)

- **Bytes for a full scroll (headless, everything preloaded as it came into view):** desktop 344 MB of
  video + 7.3 MB images; phone 54 MB video + 6.5 MB images. A real visitor who stops early loads less,
  but `preload=auto` on many clips means they start before they are needed.
- 6.5 s intro on every visit in my tests; Esc did not shorten it.
- Mission 1 audit: CLS 1.011 (reduced motion, 390) from `section.tr-win`; headings and paragraphs
  never visible under reduced motion.
- Very long: about 32 screens on desktop.

## 8. What we take, and how we would build it

| Idea | Our build | Status |
|---|---|---|
| Arrival that tells the brand story, skippable, plays once | SVG logo draw + light dot, max 3 s, `localStorage` once-only, Esc and a button actually skip, none under reduced motion | **Not in the lab** (new experiment) |
| Headline lit letter by letter | SplitText chars: opacity + blur + y, staggered | Close to 01; add the blur variant |
| Hero shrinks into a window | Sticky stage + clip-path inset / shape | 22 hero-to-card (rect); add a tower-shaped `path()` |
| Card grows to full bleed, copy overlaid | Sticky + scale / clip | 03 hero expand |
| Text filled with a render, zoom through letters | `background-clip: text` + drifting background-position, then 12's zoom | 12 (SVG); add the `background-clip` version |
| Phone stories for amenities | Snap strip + segmented progress bars | 19 swipe story; add story bars |
| Floor picker on a cut-out tower | SVG hotspots per floor over a transparent render | **Not in the lab** |
| Route-drawing distance map | SVG paths with `stroke-dashoffset` on scroll + photo pins + "km · min" labels; numbers only from the project's data, source stated | **Not in the lab** (it was on the batch-2 list) |
| Day → night chapter order, opening and closing on one palette | Image plan in `lp-project-workflow` | Rule to add |
| Separate portrait video encodes | `<source media>` or JS choice per orientation | 17 has `-m`; make it portrait |

**Avoid:** 4K 50 MB hero films on phones and in the first view; `preload=auto` on clips below the
fold; an intro that replays every visit and ignores skip; reveals that never resolve under reduced motion.
