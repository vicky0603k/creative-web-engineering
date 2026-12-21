# Scroll reference library

Probed 2026-12-21 with `tools/scroll-probe.mjs`: headless Chromium wheels each page down through 14 positions and back up, at 1440×900 and 390×844, saving frames (`references/scroll/<site>/sheet-<w>.jpg`, top row down, bottom row up) and `scroll.json`.

**How to read the labels**
- **Observed**: seen in our frames, or measured by the probe.
- **Detected**: read from the live page at runtime: `window.gsap.version`, `ScrollTrigger.getAll()` (triggers, pins, scrubbed), Lenis/Locomotive classes, CSS scroll-timeline rules, element counts.
- **Inferred**: our reading of the frames. It is not confirmed by source code. **No source code was read for any site.**

**Measured columns**
- `p95` is the frame time while being wheeled, on a desktop CPU with no throttle. Use it only to compare sites with each other.
- `diff` is how different the down and up frames look at the same scroll position (0–100). Near 0 means the page is scroll-scrubbed, or static. High means one-shot reveals, autoplay, or video.

Sources: 40 sites from Awwwards category listings (scrolling, real estate, architecture, parallax, GSAP, luxury; page 1 only), extracted by a fetch agent on 2026-12-21.

**Outcome**
- 36 sites loaded; 4 failed to load.
- 13 of the 36 never moved on wheel or PageDown at either width.
- 3 moved at one width only.
- 22 sites are inspected below.

## A. Inspected: the probe scrolled the page and the frames changed (22 sites)

| Site | What is special (observed) | Detected stack | Down / up (observed) | Phone (observed) | Perf (measured, 1440 / 390) |
|---|---|---|---|---|---|
| era-residence (Marbella residences) | Arch-shaped image mask at "Real-life location"; floor-plan chapters (Ground floor, Penthouse duplex); giant "ARCHITECTURE" type over a render; cookie bar always on screen | Webflow, GSAP 3.15.1, 194 triggers / 28 scrubbed (desktop), Lenis | Most sections match both ways; the plan sections differ (diff up to 39): inferred one-shot reveals | 156 triggers kept on phone; CLS 0.28 | p95 1200 / 817 ms, CLS **0.98** desktop |
| neo-towers (Hyderabad tower) | Dusk tower hero, "Nature is your neighbour" split, **map with road routes** ("Close to everything, measured by road"), developer quote | Lenis, 35 `<video>`, 15 sticky, 5 large canvases, 5 CSS scroll-timeline rules | Mostly symmetric; map steps differ (diff 21–38) | Phone diff 19–40 at every step: the phone page is not position-stable | p95 483 / 167 ms |
| cielia-kyoto (Kyoto residence) | Quiet Japanese editorial grid, location map, image "line up" row, salon/entry finale on a pattern ground | GSAP 3.15.0, 29 triggers, 2 pins, 9 scrubbed, Lenis | **Desktop: the first 6 frames were blank white going down, and the content was present coming back up**. Inferred: reveal or loader gating under a fast wheel | Phone diff 0 throughout | p95 133 / 67 ms |
| montarville (construction firm) | Dark editorial: image cards ride over the text, project panels | GSAP 3.13.0, 35 triggers, 9 scrubbed, Lenis | Symmetric (diff ≤ 24): scrubbed work reverses cleanly | Same | p95 133 / 83 ms. A well-behaved reference |
| santal (studio) | Alternating dark/light chapters, texture plates, one-word statements ("Bold", "Confident", "Quiet"), pattern drawings | Lenis, three.js, 4 canvases, 23 sticky | **Strongly asymmetric** (diff to 83): what you see depends on direction and time | Same | p95 2550 / 717 ms. Heaviest site probed |
| monument (TV studio) | Red brand system; **diagonal wipes** between chapters (angled clip shapes); condensed display type | Lenis, 15 sticky, 31 clip-path elements | Mostly symmetric; two wipes differ (diff 32–47) | Sticky count halved (8) | p95 300 / 133 ms, CLS 0.30 |
| content-architecture | Light/dark switches; particle-field canvases; terminal-like panels | Lenis, 16 canvases, 59–68 clip-path elements | Moderately asymmetric (67 at one step) | Similar | p95 750 / 267 ms |
| huxley-saga (sci-fi IP) | Cinematic dark chapters, film frames, count-up stats, product shots | Lenis, three.js, 3 videos, 3 CSS scroll-timeline rules | Asymmetric early (diff 33), stable later | Same | p95 **3617** / 367 ms. Worst desktop jank measured |
| casa-momo (serviced apartments) | Warm photography, rounded image cards, big "A MOMO" closing type; host intro ("Hi, I'm Moritz") | Lenis, 1 CSS scroll-timeline rule | Mostly symmetric; hero differs (30) | Similar | p95 400 / 483 ms |
| later-made-you-look | Saturated gradient art direction; huge vertical names; quote blocks | Lenis (phone), 2 CSS scroll-timeline rules | Asymmetric at the top (54): intro plays once | Mostly static after load | p95 350 / 267 ms |
| koesia (furniture) | Product renders in architectural rooms; product codes (K_UP, K_ALIS) as chapter heads | Lenis, three.js | Moderate asymmetry (≤ 32) | Similar | p95 267 / 117 ms |
| stellar (NYC real estate) | Editorial real estate: big serif statements, stats band ("3M+", "$2B+"), featured-property cards over aerials | Nuxt, GSAP 3.13.0, 44 triggers, 1 pin, 10 scrubbed, Lenis | Mostly symmetric; hero differs (24, phone 53) | Same structure | p95 100 ms both; **CLS 3.97 / 4.03** |
| white-desert (Antarctic travel) | Full-bleed polar imagery; image panels slide in on an ice texture; giant "WHITE DESERT" footer | Lenis, 1 CSS scroll-timeline rule | Symmetric (≤ 14): a clean reverse | Same | p95 167 / 150 ms, CLS 0.54 / 0.52 |
| zzdp (architects) | Huge red wordmark; blue "Ons verhaal" panel; **black-and-white archive photo turning to colour**, as history | Next.js, Lenis | Symmetric (≤ 16) | Same | p95 350 / 67 ms, CLS **4.36 / 5.0** |
| tengile (safari lodge) | Serif-on-cream editorial; wildlife photo grid; scattered small images; river landscape finale | Next.js, Lenis | Moderate (≤ 26) | Same | p95 50 ms both. Smooth |
| spyker (cars) | Black/white editorial; detail crops; Latin motto band; boutique and heritage chapters | Lenis | Moderate (≤ 25) | Same | p95 233 / 34 ms; horizontal overflow −15 px desktop |
| baseline (studio) | Dense editorial grid of case studies; light/dark alternation | Lenis, 2 canvases, 30 scroll-snap elements | Asymmetric (23) | **Phone run failed** | p95 1517 ms, CLS **2.87** desktop |
| esr-bespoke (car repair) | Brand list as large stacked type (Porsche, Rolls-Royce…) crossfading; black/white blocks | Next.js, Lenis | Asymmetric (21 phone) | Similar | p95 150 / 50 ms; 2 console errors desktop |
| lpas (architects) | Split panels: project photo beside a colour field per sector (Housing, Interiors, Civic) | Lenis (desktop) | Moderate (≤ 16) | Phone diff 0 | p95 150 / 17 ms, CLS 0.43 desktop |
| blandina-manifesto | Manifesto typography and video | Lenis, 16 canvases, 21 scroll-snap elements | Desktop did not move (body `overflow: hidden`); phone diff 30–70 | Phone scrolls | CLS 6.0 desktop |
| kononenko (architect) | three.js scene; desktop did not move | Lenis, three.js | Phone asymmetric (≤ 29) | Phone CLS 0.99 | p95 150 / 50 ms |
| pragen-hatlen | Desktop did not move; phone moved | Lenis | Phone mostly symmetric | n/a | 1 console error |

## B. Not inspected (the probe could not scroll them; nothing claimed)

| Site | Why (measured) |
|---|---|
| aman, belgrade-arbor, illoca, stillform | The probe failed on load or navigation (no data) |
| atlas-uzbekistan | Never left its intro gate (one frame repeated); the 390 run timed out |
| sobha-privy | Loaded in 64–66 s; body `overflow: hidden` with Locomotive; wheel moved 0 px; frames static. Inferred: virtual scroll or a gate that needs a click |
| dwell, pda-architecture, pyzhevsky | Wheel moved 0 px, but frames change over time: autoplay or slideshow, not scroll-driven (inferred) |
| archivio-garonzi, cartier-choeur, concrete, forge-automotive, grids-obys, likova, monet-100, orvae, realevate | Wheel and PageDown moved 0 px and the frames stayed the same: a custom scroll container, an intro gate, or a single-screen page. Studying these needs a manual session |

Being hard to scroll is itself a finding. **13 of the 36 award-listed sites that loaded did not move under a normal wheel or PageDown in a headless browser, at either width.** For a buyer on a slow phone or using a keyboard, that is a real risk.

## C. Technical sources (read through Context7 or the official docs during this mission)

| Source | What we took (verified) |
|---|---|
| GSAP ScrollTrigger docs (`/greensock/gsap`) | scrub, pin, pinSpacing, snap `{snapTo, duration:{min,max}, delay}`, `invalidateOnRefresh`, `containerAnimation` (requires `ease: "none"`; no pin or snap on its triggers), `matchMedia`, `ScrollTrigger.config({ignoreMobileResize})` |
| GSAP `normalizeScroll` docs | GSAP calls it "a hybrid form of scroll-jacking". We do not use it |
| GSAP SplitText source | `aria: "auto"` copies the text into `aria-label`; `mask: "lines"`; `revert()`; SplitText runs inside `gsap.context` |
| GSAP CSSPlugin | `svgOrigin` scales and rotates SVG elements around a point in SVG user space (lab 30) |
| Lenis README | `autoRaf:false` + `lenis.on("scroll", ScrollTrigger.update)` + `gsap.ticker.add(t => lenis.raf(t*1000))` + `lagSmoothing(0)`; `data-lenis-prevent` for nested scrollers; `anchors` |
| MDN / Chrome: scroll-driven animations | `animation-timeline: view()/scroll()`, `view-timeline`, `animation-range` (entry/contain/cover); support Chrome 115, Firefox 159, Safari 26 (`documentation/browser-support.md`) |
| three.js (vendored r188 bundle) | `InstancedMesh`, on-demand rendering (render only in `onUpdate`), DPR cap |
| WCAG 2.2: 2.2.2 Pause, Stop, Hide | Anything that moves for more than 5 s needs a pause control (lab 38, hero h21) |
| `prefers-reduced-motion` (Media Queries 5) | Every lab page has a reduced-motion state, and the state is tested |

That is 22 inspected sites plus 9 technical sources: 31 references with evidence behind them.

## What the evidence says
1. **Lenis is everywhere.** It was detected on 26 of the 36 sites that loaded. GSAP showed up on only 5 (3.12–3.15). Smooth scroll feel is now normal; heavy GSAP is not.
2. **Scrubbed sections reverse cleanly; one-shot reveals do not.** The low-diff sites (montarville, white-desert, zzdp, tengile) read the same both ways. Our lab scrubs by default.
3. **Layout shift is common on award sites.** CLS was 2.9–6.0 on baseline, stellar, zzdp and blandina. That's a ranking and usability cost we won't copy.
4. **Content gated behind reveals can stay invisible** (cielia-kyoto desktop going down). Rule: content is visible without JavaScript and under reduced motion; the LCP element never starts fully hidden.
5. **Heavy WebGL and video cost frames** (huxley-saga 3.6 s p95, santal 2.5 s). Lab 36 renders only when the scroll moves.
6. **Real-estate patterns seen in the wild:**
   - map routes "measured by road" (neo-towers → lab 33)
   - floor-plan chapters (era-residence → labs 34/35)
   - black-and-white archive turning to colour (zzdp → lab 21 grade-in)
   - arch masks (era-residence → hero h08)
   - stat bands (stellar)

   We took the ideas, not the designs.
