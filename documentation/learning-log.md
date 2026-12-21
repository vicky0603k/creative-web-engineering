# Learning log

Append newest first. Only record what was actually done.

## 2026-12-18 — Foundation session

**Studied:** GOATED UI frontend-atlas (SKILL.md, reference map, audit scripts); official gsap-skills (structure, performance, ScrollTrigger refresh); Lenis GSAP sync and SplitText 3.13+ API (Context7); frontend-inspo-mcp and awwwards-collection (README/structure/licence).

**Analysed sites (with browser evidence):** Westin Residences Gurugram, Neo Towers (incl. motion-audit), Saddbhumi, Gravity Design → `references/websites/README.md`.

**Built + tested:** 8 lab experiments (`experiments/`), audited at 1440 and 390, normal and reduced motion → `experiments/TEST-REPORT.md`.

**Worked:**
- CSS sticky stage + scrubbed timeline: CLS 0. Same animation with `pin: true`: CLS 1.43 / 1.49. Reproduced GOATED's claim; Neo Towers shows the same failure live (1.01).
- Mobile-first horizontal gallery: native scroll-snap by default, scrub only added by JS on ≥ 900 px.
- SplitText `mask: "lines"` + `autoSplit` with a CSS failsafe so text never stays hidden.

**Failed / fixed:**
- First probe captured heroes after scrolling back up → Lenis and an auto popup broke it. Fixed: capture hero before scrolling.
- `npm install` failed (network/proxy); worked around with vendored GSAP from G.I.F.T and Lenis via curl; Playwright installed from npm cache.
- Every audit reported a 404 → favicon request; server now returns 204.
- Lab nav pills covered mobile headings → moved to bottom.

**Discovered in G.I.F.T project:** `amenity-spa.webp` (pebble texture) and `amenity-pool.webp` (competition pool) are demo images; their `-m` variants are full size (no saving).

**Next:** see README roadmap.

## 2026-12-19 — One Estates (solar-leased land LP, Bikaner) — build in progress

**Worked:**
- Lab 06 sticky story as the signature (Own → Lease → Earn), lab 01 line-mask on the hero only: motion-audit 1440/390, normal + reduced: CLS ≤ 0.001, 0 stuck-invisible, p95 16.8 ms.
- Native `<details>` FAQ + `::details-content` / `interpolate-size` height transition: nothing never-visible under reduced motion (FarmTogether's custom accordion fails this).

**Failed / fixed:**
- Hero SplitText intro took ~5 s instead of ~1.7 s. Cause: Google Fonts landed mid-tween → a 529 ms font-swap frame (plus a 1.9 s first frame in headless) → GSAP lag smoothing (frames > 500 ms advance only 33 ms) stalled the timeline. Fix: start the intro on `Promise.race([document.fonts.ready, 1.5 s])`. Next project: self-host the two fonts to remove the wait entirely.
- `text-wrap: balance` was a wrong first guess (re-split count unchanged); removed from the split h1 anyway to match lab 01.
- Reference sites that block automation: propertyshare.in (403), hbits.co (Cloudflare); strata.co.in is a parked domain. motion-audit timed out on aman.com navigation.
- Scenario image generation returns 402 until a card is added on the Free plan; build continued with SVG placeholders named `ph-*`.

## 2026-12-19 One Estates v4 ("feel")

- Client said "basic" (v2), then "no feel" (v3) even with motion in every section. What fixed it was light, not more effects: one warm golden-hour grade on every photo, film grain (static SVG feTurbulence at 6% opacity), a radial sun glow over the hero. Grade the whole set before adding motion.
- Inline photo pills inside a headline (fixed 1.7em x 0.8em box, img clip-path opens on reveal) add warmth with zero CLS.
- Portrait hero crop for phones via `<picture><source media>`; the `<link rel=preload>` must carry matching `media` attributes or the phone preloads the wrong file.
- A transparent nav over a hero with a bottom stats strip: an IntersectionObserver on the hero flips too late; check the stats' top against the bar height on scroll instead.
- motion-audit's big scroll jumps flag stagger/up reveals as "never visible"; confirm with a slow wheel walk (all reached opacity 1).
- Pexels CDN (images.pexels.com/photos/ID/...) is fetchable; Pexels/Unsplash search pages are blocked (403).

## 2026-12-19 — Mission 02: scroll, masking, section transitions, mobile-first

Why One Estates wasn't good enough, as far as the system is concerned: the lab had no section-transition
vocabulary; the rules enforced restraint but said nothing about visual rhythm; mobile guidance was a single
line; "done" was purely technical; and building on placeholders was allowed. All five are now addressed in
the skills (motion-lab, mobile-first-lp, visual-qa, lp-project-workflow).

Built: experiments 09-22 (14 new pages; 22 pages in total, 32 implementations counting technique variants). Tools:
frames.mjs, anim-probe.mjs, throttle-bench.mjs and responsive-sweep.mjs; Range support in serve.mjs.

**Mastered** (measured, verified in a browser, and the cause understood):
- Sticky stage vs `pin`: CLS 0 vs 1.4-1.5.
- Section overlap (09) and reveal from behind (10): pure CSS stacking, GSAP only for depth.
- The `overflow: hidden` + `view()` trap and its fix, `overflow: clip`, proved by computed values at
  three scroll positions.
- Video scrub needs byte ranges: `seekable` was [0, 0] until serve.mjs answered 206.

**Tested** (works and measured, not yet used in a real project):
- Mask techniques compared (11): the CSS mask timeline is the cleanest; GSAP mask-position spikes.
- Image transitions (13), colour chapters (14), word fill (15), grade-in (21), hero → card (22).
- Mobile CTA bar (18), swipe story (19), chapter pill (20).
- Canvas sequence vs video (16/17): video holds 60 fps at 6x CPU; the canvas drops frames even with
  ImageBitmaps at 1x pixel ratio.

**Investigating:**
- The SVG text window (12) costs p95 33 ms at 4x CPU. Try a CSS `mask-image` with an SVG text data URI.
- One long frame at the first decode of a large image (01, 02, 05, 06, 08).
- Whether headless canvas rasterises on the GPU: `chrome://gpu` is blocked in Playwright, so the canvas
  numbers may be pessimistic.

**Not tested:**
- Real iOS Safari, which matters most for video seeking and toolbar resizes; no device was available.
- Network throttling: only CPU throttling ran, so LCP numbers are local-server numbers.
- View Transitions (page transitions, category J), WebGL (category K), Rive/Lottie.

**Deprecated:**
- GSAP `pin: true` for LP sections.
- Canvas image sequences on phones.
- `overflow: hidden` on any frame that contains a `view()` animation.
- Judging pages by audits alone: 07 passed while frozen.

**Follow-up the same day (network throttling and decode):**
- Slow 4G (Lighthouse values, `throttle-bench --net slow4g`) exposed what local runs hid: LCP 3.1-8.4 s on
  8 pages and image-arrival stutter mid-scroll on 01, 02, 11. Causes: 1280 px q80+ phone files (up to 415 KB),
  an eager desktop image hidden on phones (06, 599 KB wasted), a 279 KB first slide (19), no gzip in our server.
- Fixes, each measured: phone variants at 828 / 1170 px (half the bytes, no visible loss at 1:1), gzip in
  serve.mjs (GSAP 73 -> 29 KB), lazy on the hidden image, a light first slide plus fetchpriority. Result: 18
  of 22 pages under 2.5 s; 11, 13, 14 at 2.6-2.9 s (one full-screen image on a 3x phone, two round trips).
- `decoding="async"` on every image removed the ~200 ms mid-scroll frames (13: two per run -> none).
  Audit: 06, 11 (all 5 variants), 13 (all 3) moved from FAIL to PASS.
- Did not work: inlining the stylesheet (13: 3.7 s vs 2.9 s linked); fetchpriority alone on a strip led by a
  279 KB image (no gain); a smaller SVG mask region on 12 (33.3 vs 33.4 ms).
- 12 now compares mask (sharp, 33 ms) with a compositor layer (16.8 ms, edges blur from ~5x).

**Process lessons:**
- Decide device-dependent layout in CSS `@media`, not with a class a deferred script adds. 08 measured
  CLS 0.13 in a narrow window with a mouse; it is now 0.
- Look at frames mid-effect, not only at rest. Four bugs were invisible in at-rest screenshots: the text
  window filled the screen with paper, a caption was sliced, a seam appeared, and a word was clipped
  at 390 px.
- Run throttled benchmarks 3+ times: on 2 runs, 09 showed p95 33 ms, which turned out to be noise.
- The G.I.F.T amenity images are generic stock: pool = competition pool, spa = pebble texture. Fine as
  lab placeholders, rejects for a real page.

## 2026-12-21 — Neo Towers studied end to end

Full breakdown in `references/websites/neo-towers/BREAKDOWN.md`; evidence in `references/websites/neo-towers/deep/`.

**Learned (verified in their shipped code and frames):**
- The whole thing runs without GSAP or WebGL: Next.js + Lenis + IntersectionObserver + rAF + 2D canvas.
  Correction: Mission 1 recorded GSAP as "unknown".
- A 6.5 s arrival intro driven by `html[data-intro]`: SVG mark → light orb on canvas → clouds part →
  headline lit letter by letter (opacity + 10 px blur + y), all hidden from reduced motion.
- The hero is a 63 s render film (4K 49.5 MB desktop, portrait 1080 16.5 MB phone).
- Every amenity render is a CGI video loop; cut-out renders and a recurring natural motif carry the design.
- Phone version redesigned, not shrunk: snap scenes, story bars, accordions, a vertical floor slider.

**Corrected / not verified:**
- Esc did not skip the intro in my headless test, and a repeat visit replayed it. This may differ on
  a real device.
- The window and card-expansion scroll mechanics are inferred from frames and class names; I did not
  trace their code.

**Not in our lab yet (candidates):** an arrival intro, a floor picker on a cut-out tower, a
route-drawing map, a background-clip text window, phone story bars.

## 2026-12-21 — Mission 04: Hero Playground (22 heroes, categories A-L)

Playground `experiments/heroes/` (index, source viewer, catalog with technique/timeline/phone/cost per hero),
review `experiments/heroes/REVIEW.md`, new skill `skills/hero-engineering`.

**Tested:** `npm run test:lab -- --set heroes` 20/22 PASS on the full run; hero-probe LCP/CLS at 390 and 1440
for all 22 (CLS ≤ 0.007, 0 console errors); a 154-run phone sweep (22 heroes × 320/360/375/390/393/414/430);
contact sheets at 320 and 430 looked at; click tests for h17 navigation, h20 form, h21 controls, h22 end state,
the playground filter, phone preview and source viewer (incl. a path-traversal attempt).

**Worked / learned (each from a failure):**
- Never start the LCP element fully hidden: h03 iris from 0 → LCP 2460 ms; from `circle(14%)` → 108 ms.
  h14 stage wipe from a partial clip: phone LCP 2124 → 300 ms.
- `<picture>` is a grid item: h20's copy and form swapped and the card ran 860 px across the tower.
- A lone-`href` preload is wasted when DPR picks another srcset candidate (10 of 22 heroes); use `imagesrcset`.
- opacity 0 still reaches screen readers: hidden alternates need `aria-hidden`/`inert` (h15, h21).
- A story that auto-advances must also pause when scrolled out of view, not only on hidden tabs (h21).
- `img.decode()` up front removed a 87-106 ms frame where a 2200 px image first faded in mid-scroll (h06).
- Contact sheets caught what scripted checks missed: a frame over the brand, a 3-line button, a faint letter.

**Failed / open:**
- h06 still fails the motion-audit long-frame budget at 1440 (144 ms, 3 of 3 runs); my matched trace saw
  0-68 ms. On hold. h14 shows a 116-156 ms frame in 2 of 4 runs.
- h11's tower cut-out does not survive phone crops; h13's loupe needs 4K sources; h05 phone LCP 1.8-1.9 s.

**Since:** 4x-CPU bench run: only h06, h14, h17 hold 60 fps; 12 heroes drop to p95 67-267 ms (entrances at DPR 3,
inferred), now Conditional for phones. axe clean except h07's aria-hidden marquee. **Not done:** real devices. Scores in REVIEW.md are my
judgement except loading, which is measured.

## 2026-12-21 — Mission 05: scroll engineering (labs 23-38, 14 scroll skills, reference library)

**Studied:** 40 reference sites probed with `tools/scroll-probe.mjs` (22 analysed, 18 not, with reasons) plus 9 technical
sources: `skills/scroll-engineering/research/scroll-reference-library.md`. GSAP containerAnimation/snap/SplitText/svgOrigin,
Lenis wiring and CSS scroll timelines read through Context7. Field: Lenis on 26 of 36 loaded award sites, GSAP on 5, and
13 of 36 did not move for a plain wheel or PageDown.

**Built:** labs 23-38 (curtain, iris, columns, 2.5D depth, horizontal story, headline swap, kinetic letters, zoom through a
word, text rows, split screen, route draw, masterplan, floors, three.js massing, CSS 3D cards, background video); lab
index search, source viewer, desktop/phone compare; prev/next, source link and a CSS scroll-timeline progress bar in
`shared/lab.js`; `scroll-engineering` router plus 13 modular `scroll-*` skills; 54-effect catalog; technical research.

**Tested:** test:lab on all 16 (12 PASS first run, 14 after fixes); contact sheets looked at for all 16; 4x CPU bench at
390; responsive sweep at 8 widths (128 page-widths); axe-core WCAG 2.2 AA at 1440 and 390. Verdicts: `experiments/SCROLL-REVIEW.md`.

**Worked / learned (each from a failure):**
- GSAP `pin` on a horizontal track: CLS 1.36. A CSS sticky stage plus the same tween and containerAnimation: CLS 0.
- A label filled by JS after paint wrapped a paragraph on phones and shifted the next section (CLS 0.103): reserve its line.
- Shared tokens failed contrast: `--muted` 4.48:1 on the stage tint and `--accent` 4.35:1 on paper. Fixed once in `lab.css`.
- Lazy images inside a translated track load as they slide in: the snap lands on a blank panel (27).
- Zooming at the screen centre lands between letters: measure the glyph and use `svgOrigin` (30).
- Tweening `stroke-dasharray` to none draws dashes: fix the dasharray, tween only the offset (34).
- A zero-height instanced box still draws faces: scale unbuilt instances to 0 on all axes (36).
- A sticky stage is a stacking context that covered the pause button; a grid stretched the button (38).
- The new lab bar covered 38's pause button on phones: phones show only Lab and prev/next.
- axe false positives to know: text-stroke outline text, 3D-rotated cards mid-animation, headings scrolled off screen.

**Failed / open:**
- 36 (three.js): 4x p95 50 ms, so Hold on phones; a 101-114 ms frame on the first desktop build (cause inferred).
- 38: a 150-258 ms frame at 1440 when the wide clip first plays (inferred); source is 920 px.
- 29: p95 33.3 ms at 4x, Conditional.
- The responsive sweep reports 1 px overflow at 375x667 on every lab page, old ones included, even with the committed
  shared files. Not reproduced in an isolated check. Tool or emulation issue suspected, not proven.
- Not done: real phones, Safari/Firefox, screen readers, a JS-disabled run.
- Full report: `documentation/mission-05-report.md`.

## 2026-12-21 — Mission 03 leftover: Neo Towers analysis

Wrote `references/neo-towers-analysis.md` from existing evidence only (BREAKDOWN, scroll probe, hero frames): 19
sections with verified/observed/inferred status, patterns, phone, measured costs (desktop scroll p95 483 ms, LoAF 7.1 s,
344 MB video for a full scroll), our tested equivalent for each idea, and 8 ways to build a better original. No new
capture of the site was made; sections we never captured (a separate callback form) are marked as not seen.

## 2026-12-21 — Hero fixes: h06, h16, and the phone bench that did not reproduce

**Tested:** clean 4x CPU re-bench of all 22 heroes (DPR 3, nothing else running); LoAF traces with timing and
script/render split; A/B runs for h06 (image blocked, decode stubbed, fill at 1280/1600/2200); phone fill options
screenshotted; tap, hover and slider tests on h16; test:lab on h06 and h16 (PASS).

**Learned:**
- The earlier bench was wrong: 21 of 22 heroes hold 16.7-16.8 ms. Same tool, same settings; LCPs 2-6x slower in the
  bad run point at machine load. Lesson: never run benches alongside other browser jobs, re-run a surprising number.
- h06's long frame was not the zoom and not `decode()`: it was the 2200 px render painted through `background-clip: text`.
- h16's idle WebGL turn cost frames on phones; on-demand drawing fixed it.
- A tap test found that h16's 3D picking had never worked: a faded fallback layer covered the canvas.

**Open:** h06 phone fill (~2.1x upscale) needs a larger portrait render; no real devices.
