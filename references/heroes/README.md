# Hero research library (2026-12-21)

17 heroes probed with `tools/hero-probe.mjs` (timed first-viewport frames from navigation, then LCP,
CLS, h1 type, hero media, CTAs, libraries) at 1440x900 and 390x844 (iPhone UA, DPR 2). Headless
Chromium from India, one run each: use the numbers to compare sites, not as field data.
Per site: `<name>/hero.json`, `sheet-1440.png` / `sheet-390.png` (entrance frames), `hero-1440.png` / `hero-390.png` (settled).

Sources: the 4 references in the brief, plus Awwwards' real-estate listing (2026 Sites of the Day and
Honourable Mentions, read 2026-12-21). **Blocked:** azure.sa and locomotive.ca served a Cloudflare bot
check; stillform.homes timed out on screenshot; homeofambrose.com stayed on its loader for 35 s.

## Measured

| Site (award) | Hero type | h1 desktop / phone | Phone hero media (natural → shown) | LCP desktop / phone | CLS worst | Stack seen |
|---|---|---|---|---|---|---|
| Elyse Residence (HM Apr 2026) | Wordmark over dusk video | Fragment Serif 300, **324 / 125 px** | video 1280x720 → 390x844 (landscape file cropped to portrait) | 2.2 / 1.3 s | **0.517** (desktop) | Webflow, GSAP + ScrollTrigger |
| ERA Residence (SOTM Aug 2026) | Condensed serif stack + script, pool image | Ambroise 400, 173 / 90 px, tracking -2.4 % | img **390x351 → 390x844** (upscaled 2.4x) | 1.7 / 1.2 s, but desktop showed blank plum for 9+ s | **0.745** (phone) | Webflow, GSAP, Lenis, Barba |
| Silver Pinewood (SOTD Oct 2025) | 3-line caps title, line-by-line reveal | TT Fors 500, 98 / 30 px | img 720x1000 → 390x844 (portrait file) | 1.6 / 1.3 s | 0.003 | three.js, Barba; scroll-locked single screen |
| Sobha Privy (SOTD Sep 2026) | Black 3D ribbon + script / caps title | TT Ramillas 300, 80 / 36 px | img 608x1080 portrait | 4.3 / 2.0 s (6 s dark preloader) | 0.011 | Barba, WebGL; scroll-locked |
| Likova (SOTD Aug 2026) | White wordmark panel overlapping a dusk render | TT Norms 400, 143 / 86 px | img 780x1320 portrait | 2.5 / 3.5 s | 0.008 | three.js, Barba; scroll-locked |
| Pyzhevsky (HM Oct 2026) | Centred wide wordmark, small inset photo, tower at the edge | Halvar Breitschrift, 107 / 30 px | img 720x940 | 2.8 / 3.7 s | 0.005 | 10 WebGL canvases, Barba |
| Belgrade Arbor (SOTD Oct 2026) | % preloader → pencil sketch of the facade → video | editorialOld, 151 / 66 px | video 600x1200 portrait | 2.0 / **45 s** | 0 | Next.js, Lenis, three.js |
| Casa Momo (SOTD Dec 2026) | "CASA" top-left / "MOMO" bottom-right framing an object close-up | wordmark is an image; h1 hidden | img 1080x1920 portrait | 3.9 / 3.0 s | 0.024 | Framer, Lenis |
| Kononenko (SOTD Aug 2026) | Counter preloader → full-bleed photo | 14 px (name is small) | img 585x339 → 390x836 (upscaled) | 1.0 / **21 s** | **0.792** (phone) | Lenis, three.js |
| ZZDP (HM Nov 2026) | Giant red wordmark on paper, image strip below | Helvetica Now 700 | iframe video | 4.1 / 6.6 s | 0.156 | Next.js, Lenis |
| Neo Towers | Arrival intro → film, nav pills, facts strip | Myriad 400, 60 / 34 px | canvas + portrait film | 3.2 / 1.0 s | 0.002 | Next.js, Lenis, 2D canvas |
| Residences Gurugram | Photo + serif line; **modal covers the hero** | Freight 400, 60 / 48 px | img **390x260 → 390x1048** (upscaled 4x) | 6.2 / 0.7 s | 0 | Next.js |
| Saddbhumi | Aerial video, centred serif statement, pins | Gelasio, 69 / 30 px | none on phone (text first) | 4.9 / 1.5 s | 0.001 | Next.js, Lenis |
| Gravity Design | Portrait + orbiting dots, WebGL | MG12 | canvas | 1.7 / 1.2 s | 0.012 | GSAP, Lenis, WebGL |

## What the best heroes have in common

1. **The project name is the architecture.** 7 of 15 set the name at 100-324 px and let it interact
   with the image: crossing its edge (Elyse), on a panel overlapping it (Likova), split to two corners
   (Casa Momo), stacked and condensed (ERA). The h1 is designed, not placed.
2. **One image, one mood, one time of day.** Dusk dominates (Elyse, Likova, Neo, Still/Form). No
   carousels in any hero.
3. **Small type around big type.** Labels at 10-14 px, tracked caps, sometimes split left / right of
   the image ("A PLACE · TO RETURN TO" on ERA's phone hero). The contrast in scale is the luxury signal.
4. **The phone hero is recomposed:** ERA stacks the title over a pool photo; Elyse moves the wordmark
   to the top; Pyzhevsky reflows into wordmark → inset portrait → tower. The good ones ship a **portrait
   file** (Silver Pinewood 720x1000, Likova 780x1320, Casa Momo 1080x1920).
5. **Entrances are sequenced, not simultaneous:** Silver Pinewood's title rises line by line over
   ~5 s; Belgrade Arbor draws the building as a sketch before the film; Neo lights its headline letter by letter.

## What fails, even on award winners

- **Long blank preloaders:** ERA (9+ s of flat colour), Sobha (6 s), Belgrade (0 → 36 % in 5 s),
  Home of Ambrose (35 s headless). Awards forgive it; visitors on 4G do not.
- **Upscaled phone images:** Residences Gurugram (4x), ERA (2.4x), Kononenko. A landscape video cropped
  into a portrait screen (Elyse) is soft at 1280x720 → 844 px tall.
- **Layout shift in the hero:** Elyse 0.517, ERA 0.745, Kononenko 0.792.
- **Something covering the hero on phones:** cookie bars and modals on ZZDP, ERA, Likova, Neo, Sobha;
  a register-interest modal on Residences Gurugram.
- **Scroll-locked single-screen apps** (the Vide Infra family: Silver Pinewood, Sobha, Likova, Pyzhevsky):
  beautiful, but native scroll, find-in-page and browser restoration are gone.

## Rules taken into our hero skill

- Design the name: size, crop, overlap. Then the image.
- A real `<img>` (with a portrait source for phones) paints first and is the LCP; everything else is decoration that may fail.
- Intro ≤ 2.5 s, skippable, once per session, and no flat-colour wait: start from the image.
- Reserve space for everything (CLS 0), and no modal or cookie bar over the first viewport.
- Native scroll. Smooth scroll only via Lenis, never a locked app shell for a landing page.
