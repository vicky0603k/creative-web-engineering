# Reference websites

Evidence per site in `<name>/` (probe.json, desktop/mobile hero + full-page screenshots, `audit/` frames where run).
Probed 2026-12-18 with `tools/site-probe.mjs`; Neo Towers also with motion-audit. Load times are headless, one run, from India — compare only relative to each other.

---

## The Westin Residences Gurugram — https://www.theresidencesgurugram.com/

- **Category:** branded luxury residence (Whiteland × Marriott). Audience: HNI end-users.
- **Stack (evidence):** Next.js; no GSAP/Lenis/Swiper detected; GTM + Meta pixel. 14 imgs, 13 lazy, all srcset WebP via next/image.
- **Type:** Freight Display Pro 400 at 60/66 px (h1, h2) + Graphik 16 px body, tracking -0.4 px on paragraphs. Classic, quiet editorial pair.
- **Palette & images:** deep forest green + white; real lifestyle photography (couple walking, hand in pool water), aerial render of landscaped podium, rounded frames.
- **Flow (scroll frames):** hero photo with 2-line serif headline + "Download Brochure" → masterplan aerial → split "Masterplan & Location" editorial text/photo → full-bleed amenities photo with centred serif statement → ... → form.
- **Signature:** none in motion; the signature is the photography.
- **Motion:** minimal; sticky right-edge "ENQUIRY NOW" tab.
- **Evidence of problems:** enquiry modal opens on load and covers the hero (`desktop-hero.png`); 2 images upscaled (1200 natural shown at 1360; 720 at 816).
- **Borrow:** (1) lifestyle photography over renders where it exists; (2) serif display + humanist sans at restrained sizes; (3) vertical edge "Enquire" tab.
- **Avoid:** modal on load; upscaled images.

## Neo Towers — https://neotowers.in/

- **Category:** high-rise residences, Hyderabad. Audience: end-users + NRIs.
- **Full study (2026-12-21): [neo-towers/BREAKDOWN.md](neo-towers/BREAKDOWN.md)** — preloader frame by frame, hero film, all 12 sections, renders, phone version, bytes.
- **Stack (evidence):** Next.js + Lenis; **no GSAP, no WebGL** (searched 1.47 MB of shipped JS): custom IntersectionObserver + rAF, five 2D canvases (light trail, petals x2, map). 95 images, ~35 CGI video loops (4K desktop, portrait 1080 phone).
- **Type:** Myriad Pro 300–700 everywhere; h1 60 px, h2 53 px, light 350 body. One family, carried by weight and colour.
- **Palette & images:** blush/cream paper + deep navy night finale; jacaranda petals as a recurring motif; dusk and night tower renders.
- **Flow (16-frame contact sheet):** arrival with petals + stats → aerial over lake → "Come home to a little more sky" → night skyline → amenity chapters → interiors → map "Close to everything. Measured by road." → specifications → testimonial video → construction progress ("Neo, rising") → FAQ → night hero form "The One Above All".
- **Signature:** chaptered storytelling with sticky stages (`*-stage`, `*-stick`) and a clip-path `path()` hero mask.
- **Evidence of problems:** motion-audit CLS **1.011** (reduced, 390) from `section.tr-win`; dozens of headings/paragraphs stay **never visible** under reduced motion; 32 viewports long on desktop; mobile thumbnails upscaled (273 → 328 px).
- **Borrow:** (1) road-distance map storytelling; (2) a recurring natural motif tied to the site — find the equivalent per project; (3) construction-progress strip for trust.
- **Avoid:** reveals that depend on JS motion; pinned-section CLS; excessive length.

## Saddbhumi — https://saddbhumi.com/

- **Category:** land investment, Gujarat. Audience: investors.
- **Stack (evidence):** Next.js; Lenis detected on mobile run only; 10 images, all srcset.
- **Type:** Gelasio (serif) for everything incl. 10.5 px tracked labels; h2 37 px, tracking -1.1 px.
- **Flow:** logo preloader (cream, centred mark + tracked tagline) → aerial hero "Some invest in property. You invest in legacy." with floating location pins → network of developments.
- **Evidence:** 4.4 viewports long; one page error on mobile; hero render looks AI-generated (my judgement from the screenshot).
- **Borrow:** one confident sentence beats a feature list.
- **Avoid:** glass pill nav + preloader + generated aerial = template look; preloader without heavy assets to justify it.

## Gravity Design — https://gravity-design.de/

- **Category:** creative strategist portfolio (Germany). Studied for restraint and craft, not real estate.
- **Stack (evidence):** self-hosted gsap.min.js + ScrollTrigger.min.js + lenis.min.js; 1 sticky canvas (`#bgTiefe`); fixed orbit layers.
- **Type:** one custom family MG12 400/700; tracked labels (2–2.8 px), 75 px h2.
- **Palette:** charcoal + monochrome portrait + one lavender accent.
- **Techniques:** clip-path `circle()` collapse on a bold section; `mix-blend-mode: difference` footer; orbit/constellation layers over the portrait.
- **Evidence:** 13 viewports; ~70 s to network idle (headless desktop) — heavy.
- **Borrow:** monochrome imagery + single accent; circle clip-path section transition; blend-mode text over imagery.
- **Avoid:** load weight.

## Awwwards — https://www.awwwards.com/

Directory, not a design reference. On 2026-12-19 a web-fetch of the listings gave 7 awarded architecture /
property sites. Five were probed with `site-probe` (1440 + 390) and `motion-audit`. ZZDP (zzdp.nl) and EquitiFy
(equitifyasset.com) were found but **not probed**. All numbers are headless lab numbers.

| Site | Award | Stack seen | What it does | Measured |
|---|---|---|---|---|
| Dwell (dwell.au) | SOTD + Dev | No GSAP/Lenis detected; WebGL canvas, 13 videos, custom scroller (page height 1 vh) | "bo" serif h1 at 160 px with -4.8 px tracking, mono body; illustrated preloader; glass WebGL effect | p95 frame **550 ms** desktop / 167 ms phone, 25-36 long frames (worst 1048 ms); 3 page errors under reduced motion |
| PDA Architecture (pda.archi/en) | SOTD + Dev | Lenis, SequelSans, many `sticky top-0` / `bottom-0` blocks, 25 images all with srcset | Full-bleed renders with the firm name spread across the width; sticky-stacked project panels | Contact sheets only; the audit did not finish |
| Casa Momo (casamomo.at) | SOTD + Dev | Framer + Lenis; Lay Grotesk + EL PACRE + Inter | Chapter background colours (olive → cream → terracotta), staggered apartment grid with meta pills, object cut-outs over a line drawing, right-aligned word-fill statements, reviews marquee, giant wordmark footer | Contact sheets only; on phones the fixed logo overlaps text |
| Archivio Garonzi | HM | Lenis, Neue Montreal + mono, 93 lazy JPGs, no srcset | Archive grid with a page-transition layer (`#transition`) | CLS **0.29** desktop; 22-25 images never visible |
| ORVAE (orvae.undreamstudio.com) | HM | Lenis + WebGL canvas, custom cursor, preloader veil | Immersive 3D concept, chapters | The probe read Times New Roman for all DOM text (the visible type may be WebGL); no audit file |

**What we took into the lab:** colour chapters (Casa Momo → 14), right-aligned word-fill statements
(Casa Momo → 15), sticky-stacked panels (PDA, already 05 / 09), and full-bleed renders as section breaks
(PDA → the visual rhythm rules in `lp-project-workflow`).

**What not to copy:** awarded is not the same as fast or accessible. Dwell's p95 of 550 ms and Garonzi's
CLS of 0.29 would fail our own "done" gate. Awards reward concept and craft; our gate adds mobile
performance and reduced motion.

## AcreTrader — https://www.acretrader.com (probed 2026-12-19, for One Estates)

- **Category / audience:** US farmland investment platform; accredited investors. Same category as One Estates (income-producing land).
- **Stack (evidence):** no GSAP/Lenis/framework globals detected; HubSpot + Osano consent overlays.
- **Type:** Roboto only, h1 48/58 700, body 16/24. Functional, no brand voice.
- **Palette & images:** white + pale mint bands + one dark green; field photos framed in cutout shapes.
- **Flow:** email-capture hero + live offering card → proof stats (160 acquisitions, $312.8M, 37K+ acres) → "Why farmland" long-run returns chart → two-ways-to-earn (land value + annual rent) → why us → strategy comparison table → farmers → learn → CTA.
- **Signature moment:** none; the returns chart is the memorable object.
- **Motion:** none worth noting. CLS 0 at 1440 and 390.
- **Evidence:** 8 viewports; 31 s load; reduced-motion @390 leaves an offering image + "View Details" link never visible.
- **Borrow:** "Make money two ways: land value + annual rent" split → our "Two dimensions of value" (lease income vs land value, assessed independently). Strategy table with min-investment row → our investment snapshot.
- **Avoid:** dense disclosure paragraph dumped under the chart (frame 03-05) — disclosures belong in one calm, readable block.

## FarmTogether — https://farmtogether.com (probed 2026-12-19, for One Estates)

- **Category / audience:** US farmland crowdfunding + bespoke for HNIs.
- **Stack (evidence):** Next.js + Swiper; 54 images, 49 lazy, all srcset.
- **Type:** Barlow Condensed 50/60 h2 + PT Serif body. Ag-catalogue feel.
- **Palette & images:** cream + deep forest green + orange CTA; orchard aerials.
- **Flow:** stats hero ($217M+ AUM) → why farmland icons → asset-class comparison table (volatility, Sharpe) → what sets us apart → product cards → past offerings w/ yield figures → resources → FAQ → dark contact band → long disclosures.
- **Motion:** Swiper carousels only. CLS max 0.007.
- **Evidence:** 8.9 viewports; FAQ answers incl. "Lease payouts are typically quarterly, semi-annual…" never visible under reduced motion @390 (accordion bug).
- **Borrow:** FAQ that answers the payout question plainly; dark closing contact band with two buttons.
- **Avoid:** cookie banner covering every frame; carousel of offerings with headline yield numbers (we have no verified figures, and the brand forbids return promises).

## Aman — https://www.aman.com (probed 2026-12-19, outside real estate, for One Estates)

- **Category / audience:** ultra-luxury hospitality.
- **Stack (evidence):** Slick carousel; Vimeo hero iframe; 75 srcset sources, webp. motion-audit timed out on navigation.
- **Type:** Lyon Display/Text serif 31 px h2, Whitney 9.8 px tracked labels.
- **Palette & images:** warm parchment (#f3ece6-ish, from screenshot) + muted photography; tracked caps eyebrow over a quiet serif title, thin-underline "Discover more" links.
- **Flow:** video hero → editorial 2-up (wide + tall) cards → horizontal "Seasonal experiences" rail → residences 2-up → 3-up world of Aman → sign-up → footer.
- **Signature moment:** the restraint itself; no scroll effects.
- **Evidence:** in headless the hero video never painted, leaving ~1.5 viewports of blank parchment above the first title — a hero that depends on a third-party iframe has no fallback.
- **Borrow:** eyebrow (tracked caps) + calm title + thin-underline link as the whole content unit; wide+tall 2-up image pairing.
- **Avoid:** hero that is empty until a video iframe loads → our hero must paint a real `<img>` first.

Blocked/unusable this session: strata.co.in (parked domain), propertyshare.in (403), hbits.co (Cloudflare block).
