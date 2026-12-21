---
name: image-art-direction
description: Choosing, auditing, cropping, treating and serving images for premium landing pages - an image QA checklist (resolution, relevance, stock/placeholder detection, consistency of grade), art-direction rules for architectural renders and lifestyle photography, mobile crops, formats and srcset. Use when selecting hero or gallery images, reviewing client-supplied renders, deciding crops or object-position, or when images look cheap, blurry, stretched or irrelevant.
---

# Image art direction

Images carry a property site more than type or motion. Audit them first, design around the best ones.

## 1. Audit every supplied asset (before design)

Measure, don't eyeball: read pixel sizes (WebP header) and file weight. For each image record
`file | WxH | KB | subject | light/time of day | usable as (hero/gallery/card/none) | problem`.

Reject or flag when:
- **Too small:** natural width < displayed CSS width x DPR (2 for phones, 1-2 desktop). Full-bleed hero needs >= 2400 px wide, gallery frames >= 1600 px.
- **Irrelevant or generic:** stock textures (pebbles, water ripples, leaves) standing in for an amenity; public/commercial facilities (competition pool with lane ropes and flags) shown as a private amenity. Example found: G.I.F.T `amenity-spa.webp` (pebbles) and `amenity-pool.webp` (competition pool), both marked "demo image" in data.
- **AI tells:** melted railings/windows, impossible reflections, garbled signage, repeated people. Saddbhumi's hero is an example of a generated-looking aerial; acceptable for land, not for a specific building.
- **Inconsistent grade:** a set mixing warm dusk, cold daylight and over-saturated renders reads as a brochure collage. Group by light; one sequence per mood.
- **Bad mobile variant:** a `-m` file identical in size to the desktop file saves nothing (found: `amenity-pool-m`, `amenity-spa-m` 1238x2200 both).
- **Upscaled on the live site:** `tools/site-probe.mjs` reports `images.upscaled` (natural < shown x DPR).

## 2. Art direction rules

- **Hero:** one image with a clear subject and a quiet zone for type (sky, water, shadow). Dusk/golden-hour renders read as premium more reliably than flat daylight. People only if real lifestyle photography (The Westin Residences Gurugram hero works because it is a shot, not a render).
- **Sequence by time of day** (day -> golden -> sunset -> dusk -> night) to make a gallery feel like a walk, not a dump (lab 04).
- **Crops:** towers are vertical; on desktop landscape frames set `object-position` to keep the crown, not the podium (`50% 30-40%`). On phones switch to 4:5 or 3:4 frames rather than letterboxing a 16:9 render.
- **Frames vs full-bleed:** full-bleed for 1-2 signature images; everything else in framed, aspect-ratio-locked boxes. Mixed frame sizes in an asymmetric grid look editorial; equal cards look like a template.
- **Overlay text:** use a local gradient or pick the quiet zone; never a flat 50% black wash over a whole render.
- **Treatments that earn their cost:** clip reveal on first view, slow inner zoom (scale 1.25 -> 1), in-frame parallax <= 20%. Grayscale-to-colour only if the brand palette is monochrome.

## 3. Serving

- `<img width height>` + CSS `aspect-ratio` on the frame (zero CLS).
- `srcset` with two phone variants plus the desktop file: `node tools/phone-variants.mjs <folder>` writes
  `-s` (828 px, q72, 2x phones) and `-l` (1170 px, q65, 3x phones), e.g.
  `srcset="x-s.webp 828w, x-l.webp 1170w, x.webp 2200w" sizes="100vw"`. Measured: half the bytes of a
  1280 px q80+ file with no visible difference at 1:1; lab LCP on slow 4G went from 3.1-8.4 s to 1.4-2.9 s.
- Never ship a desktop `<img>` hidden with `display: none` on phones and eager: it still downloads
  (06 fetched 599 KB it never showed). Make it `loading="lazy"` or use one `<img>` with srcset.
- Hero/LCP: `fetchpriority="high"`, no `loading="lazy"`, preload if behind CSS. Everything below: `loading="lazy"`. Every image, the hero included: `decoding="async"` (without it 13 had two ~200 ms frames mid-scroll on every run).
- Preload responsive images with `imagesrcset` + `imagesizes` copied from the `<img>`/`<source>`, never a lone `href`: at DPR 3 the browser picks another candidate and the preload is wasted (10 of 22 heroes had this).
- `loading="lazy"` does not defer images inside a sticky stack, a slide strip or anything near the first
  screen: on throttled 4G every image in those loaded before `load` and shared the bandwidth. Give the
  first one `fetchpriority="high"`, the rest `fetchpriority="low"`, and lead a strip with a light image
  (19: 5.2 s -> 1.8 s by putting a 45 KB slide first instead of a 279 KB one).
- WebP at q 70-80 is the default; AVIF when the build pipeline supports it. Targets: hero <= 350 KB desktop / 150 KB at 1170 px for phones, gallery <= 250 KB. Noisy textures
  (water, foliage, gravel) compress badly: the pool render is 279 KB even at 1170 px q65; crop it tighter
  or do not lead with it.
- Large decodes cause long frames (measured 114-132 ms in lab for 2000 px+ images): never swap in a full-size image during a scrub.

## Related

- Images that move on scroll (masks, wipes, parallax, 2.5D depth): `scroll-image-reveals` and `scroll-parallax-depth`. Same-image layers must move as one plane; images in a translated track must load eagerly (labs 26, 27).
