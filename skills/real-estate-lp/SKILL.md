---
name: real-estate-lp
description: Section playbook for premium residential / real-estate landing pages - how to present a project as a brand (hero, introduction, residences and floor plans, amenities, location storytelling, developer credibility, gallery, enquiry and brochure flows, sticky CTAs, footer), with evidence-based lessons from analysed property sites (Westin Residences Gurugram, Neo Towers, Saddbhumi). Use when building or reviewing a property, luxury residence, villa, township or land landing page.
---

# Premium real-estate LP

A property page sells a *life* first and a *unit* second, but every claim must come from the
project's real data (RERA, sizes, prices, possession). Never invent figures.

## Section playbook

| Section | Job | Strong patterns | Traps |
|---|---|---|---|
| Hero | Place + mood in 1 s; one CTA | Best render at dusk/golden hour full-bleed, 1-line promise, quiet CTA ("Enquire", "Brochure"). Lab 01 for the headline; 22 tested hero patterns (intro, enquiry hero, floor picker, story bar...) in `hero-engineering`. | Auto-opening enquiry modal over the hero (Westin, measured); carousel heroes; 3 CTAs |
| Introduction | Why this project exists | Large editorial statement + 3-4 real numbers (towers, storeys, homes, acres) | Counter animations on every number |
| Signature | The remembered moment | Lab 03 hero-expand or lab 04 gallery: ONE per page | Two pinned spectacles back to back |
| Residences | Unit types -> desire | Interior render + plan side by side; type, carpet area, price only if in data; "Download plan" real link | Plans as tiny JPGs; fake "Starting at" |
| Amenities | Lifestyle proof | Lab 05 stacked cards or a grid of mixed frame sizes; real amenity renders only | Stock textures standing in for amenities (see `image-art-direction`) |
| Location | Distance = value | Lab 06 sticky story or a map with travel times *by road* (Neo Towers: "Close to everything. Measured by road.") | Bullet list of 20 landmarks |
| Developer | Trust | Track record numbers from data, delivered projects with real photos, RERA no. visible | Logos wall only |
| Gallery | Range of moods | Sequence by time of day (lab 04); lightbox with keyboard | Unordered dump, mixed grades |
| Enquiry | Conversion | Short form (name, phone, optional email, interest), country code, consent text; sticky side tab "Enquire" (both Westin and Neo use one); WhatsApp/call alternatives | Modal on load; forms that don't submit anywhere |
| Footer | Legal + sign-off | RERA, disclaimer, developer, quiet wordmark | Another spectacle |

Mobile: sticky bottom bar (Call / WhatsApp / Enquire) beats a side tab; plans open full-screen; every
desktop horizontal/sticky effect has a designed mobile version (see `motion-lab` table).

## Lessons from analysed sites (evidence in workspace `references/websites/`)

- **The Westin Residences Gurugram** (Next.js, no animation libs, Freight Display + Graphik): lifestyle *photography* with real people carries luxury better than any effect; serif display at 60 px with generous leading; rounded framed images. Avoid: enquiry modal blocking the hero on load; 2 images upscaled beyond their natural width.
- **Neo Towers** (Next.js + Lenis, Myriad Pro, 17 sections, 32 viewports long): strongest Indian reference for storytelling - clip-path path() hero mask, sticky stages per chapter, map with road distances, testimonial video, construction-progress strip, FAQ. Avoid: content stays invisible with reduced motion (dozens of nodes measured), CLS 1.01 from a pinned section, sound/music buttons, page length. Full benchmark and "how to beat it": `references/neo-towers-analysis.md`.
  Full study (2026-12-21): `references/websites/neo-towers/BREAKDOWN.md`. Lessons: (1) the story runs
  on **time of day** (dusk hero → day → night → night footer) and **one natural motif** (jacaranda in the
  renders, as cut-out branches and as petals); (2) renders are 12 s CGI loops with posters, and phones get
  **separate portrait encodes**; (3) **cut-out renders** (tower, branches, clouds) let images sit on the
  page instead of in boxes; (4) renders for the future, **real photos and footage** for proof (location
  pins, owners, construction); (5) on phones amenities become **stories** with progress bars. Avoid: 344 MB
  of video in one desktop scroll, a 6.5 s intro that replays every visit and Esc did not skip.
- **Saddbhumi** (Next.js, Gelasio): logo preloader then aerial hero; pill nav. Generated-looking aerial render and generic glass pill nav make it read as template - useful as a "what not to converge to" example.
- **Gravity Design** (portfolio, GSAP + ScrollTrigger + Lenis, canvas): not real estate; study its restraint - one custom typeface (MG12), monochrome photo + one accent colour, clip-path circle section collapse, mix-blend difference footer.

## Brand-not-brochure checklist

- One named direction and palette pulled from the hero render (`lp-project-workflow` Design Read).
- Copy in the voice of a place, not a spec sheet; specs live in one tidy block.
- Max one signature effect; reveals consistent; a third of sections static.
- Real assets only; flag placeholders before launch.

## Related

- Scroll storytelling per section (route on a map, site plan in layers, floors rising, construction story): `scroll-real-estate-stories` (15 patterns) and the router `scroll-engineering`.
