---
name: scroll-real-estate-stories
description: Scroll storytelling patterns for luxury real-estate pages - arrival, location route drawn on a map, site plan built in layers, floor-by-floor rise, elevations walked sideways, amenities with a sticky headline, day-to-dusk, inside-to-view, developer credibility, enquiry at the end - mapped to tested lab pages, with the rule that facts (floors, distances, places) come from the project's data. Use when planning the scroll sequence of a property, residence, villa or township page.
---

# Real-estate scroll stories

**What:** the order in which a property page reveals itself, and which scroll technique fits each chapter.
**Use when:** planning a property landing page's sections and motion together.
**Not when:** the client has no images or data for a chapter. Cut the chapter; don't animate a placeholder in production.

## The 15 patterns and their lab pages
| # | Pattern | Lab | Phone |
|---|---|---|---|
| 1 | Arrival (hero opens) | hero lab (22 heroes), 03, 22 | adapt |
| 2 | Name and building in depth | 26 | adapt |
| 3 | Curtain into the first render | 23 | adapt |
| 4 | Circle opens on the next view | 24 | keep |
| 5 | Elevations walked sideways | 27 | replace with a swipe row |
| 6 | Amenities with a sticky headline | 28 | replace with captions |
| 7 | Location route drawn on a map | 33 | adapt (map above list) |
| 8 | Site plan built in reading order | 34 | adapt |
| 9 | Floor-by-floor rise with a counter | 35 | keep |
| 10 | Massing model turned by scroll | 36 | keep, DPR-capped |
| 11 | Day to dusk (image to image) | 13, 21 | keep |
| 12 | Facade film behind the facts | 38, 17 | adapt (portrait clip) |
| 13 | Split screen to full bleed (location) | 32 | adapt |
| 14 | Colour chapters (residences → amenities → developer) | 14 | keep |
| 15 | Enquiry: sticky phone CTA bar | 18 | keep |

## Visual principles
- Order like a visit: arrive, see the building, understand where it is, how it sits on the site, which home, what life inside is like, who builds it, ask.
- One signature effect per page (often the arrival or the map); the rest are quiet reveals.
- Observed in the wild: neo-towers draws routes "measured by road"; era-residence uses floor-plan chapters and an arch mask; zzdp turns archive black-and-white into colour (`scroll-engineering/research/scroll-reference-library.md`).

## Data rule (non-negotiable)
Floor counts, distances, travel times, place names, prices and dates come from the developer's verified data files. Labs 33–36 use explicit **placeholders** ("Stop one", "data-floors=20 (placeholder)"). Swap them for data; never ship invented numbers.

## Steps
1. List the chapters the client can support with real images and data.
2. Pick one pattern per chapter from the table; mark the signature chapter.
3. Copy the lab page's stage and timeline; replace assets and data.
4. Decide the phone version per chapter (the column above), then run the scroll-engineering test procedure.

## Accessibility and performance
Each lab page carries its own text alternative: list for the map, definition list for the plan, captions for sticky stories. Don't stack two pinned sections back to back: each pin is screens of scroll the visitor can't skip.

## References
`real-estate-lp` (section content), `image-art-direction` (render QA: the lab's amenity images included a competition pool and a pebble texture, so lab 28 uses the elevations instead), `hero-engineering`, all `scroll-*` skills.
