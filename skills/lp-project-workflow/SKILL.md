---
name: lp-project-workflow
description: Start-to-finish workflow for a new premium landing page (real estate or any high-end marketing site) - brief, references, independent visual direction, section plan, image plan, motion choreography, lightest stack, build, browser QA, and logging what was learned. Use when starting a new LP project, planning a landing page redesign, or when asked to "make it Awwwards level", "premium", "luxury" or "not look like the last one".
---

# LP project workflow

Entry point of the creative-web-engineering system. It decides *what* and *in which order*;
the other skills say *how*:

| Need | Skill |
|---|---|
| Real-estate section playbook, what the best property sites do | `real-estate-lp` |
| Choosing, cropping, checking and serving images | `image-art-direction` |
| An effect we have built and measured ourselves (incl. section transitions, masking) | `motion-lab` |
| The phone version: effect decisions, mechanics, mobile budgets | `mobile-first-lp` |
| Is it good / done? Evidence tools + 14-area scorecard | `visual-qa` |
| Analysing a URL the user gives | `reference-analysis` |
| Any other effect recipe (474 recipes), type pairings, aesthetic directions | `frontend-atlas` (GOATED UI) |
| Exact GSAP API | `gsap-core`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react` (official) |

Workspace: `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering` (lab, references, tools, learning log).

## The 14 steps

1. **Brief.** Brand, developer, audience (end-user vs investor vs NRI), the one action that matters (enquiry, call, brochure), real assets available. Read the project's data files; never invent prices, areas, dates, ratings or counts.
2. **Industry references.** 3-6 sites: at least one from the same market and one from outside real estate (hospitality, fashion, architecture studio). Use `reference-analysis` on each.
3. **Patterns.** For each reference: what to borrow (one idea) and what to avoid (one failure). Write them down.
4. **Visual direction.** Write the Design Read (below). It must differ from the last project in the ledger (see Uniqueness rule).
5. **Section plan.** Every section gets: purpose, content (from real data), layout skeleton, mobile layout (designed, not shrunk, see `mobile-first-lp`), and the seam into the next section. Apply the Visual rhythm rules below.
6. **Image plan.** Run the `image-art-direction` audit on the supplied assets before designing around them. List what is missing. An image-led section is never built on a gradient or flat placeholder: ask for the asset, or design that section as type-led.
7. **Choreography.** One signature moment per page; one reveal system for everything else; feedback states for every control. Fill the table below.
8. **Stack.** Lightest that works: CSS -> Motion (React UI) -> GSAP + ScrollTrigger (+ Lenis only if asked or clearly better) -> WebGL only if the concept needs it. One RAF loop.
9. **Build.** Effects from `motion-lab` first (measured), then `frontend-atlas`. Tokens for durations, eases, distances.
10. **Test.** Playwright: console errors, 1440 + 390 screenshots, reduced motion, motion-audit (CLS, overflow, never-visible content).
11. **Visual QA.** Run `visual-qa`: mid-scroll frames, anim-probe on every scroll effect, the responsive sweep, the 4x CPU benchmark, then the 14-area scorecard. Fix until the gate passes.
12. **Performance.** LCP image preloaded and not hidden by a loader; no scrubbed clip-path/filter on full-viewport layers; lazy below the fold; responsive srcset.
13. **Compare to direction.** Does the page still match the Design Read? Remove anything that drifted into generic.
14. **Log.** Append to `documentation/learning-log.md`; promote any new proven technique into the lab.

## Design Read (write before code)

```
Direction:          <named direction, e.g. "editorial riverside calm", "monolithic night tower">
Type:               <display + text family, why it fits this brand>
Palette:            <3-5 colours taken from the hero render / brand, not a default>
Signature moment:   <the ONE effect people remember, and which section>
Reveal system:      <one reveal for all other sections + its timing>
Image treatment:    <crop style, colour grade, frames vs full-bleed>
Stack:              <CSS | GSAP | ...> because <reason>
Not doing:          <2-3 tempting effects we refuse for this project, and why>
```

## Choreography table

| Section | Purpose | Desktop motion | Mobile motion | Reduced motion |
|---|---|---|---|---|

Rules: no section without a reason to move; at least a third of sections simply *are there*. Mobile column is
designed separately (swipe carousel instead of horizontal scrub, inline images instead of sticky frames).

## Visual rhythm rules

Restraint is not the same as sameness. One Estates followed the motion rules but repeated one
eyebrow / heading / hairline-list skeleton about 11 times, so below the hero it read as a document. On every page:

- **Never three sections in a row with the same skeleton.** Alternate text-led, image-led and data-led sections.
- **At least two full-bleed image moments** after the hero (an edge-to-edge image, a sticky reveal (10) or a video).
- **Scale contrast:** at least one display-size statement (word fill 15 or a giant line) and one dense section (grid, table, plan).
- **Seams:** at least two section transitions that are not flat cuts. Pick from overlap (09), reveal from
  behind (10), colour chapters (14), image transitions (13), hero-to-card (22).
- **Colour chapters or tonal shifts** when the page is longer than 6 sections: the background changes at least once.
- Write the seam for every section boundary in the section plan, even when it is "flat cut on purpose".

## Uniqueness rule

Keep `documentation/project-ledger.md`: one line per shipped project with direction, signature moment,
fonts, palette. A new project may not reuse the previous project's signature moment or font pair.

## Done means

All of: zero console errors; CLS < 0.1 in motion-audit at 1440 and 390; no content never-visible
under reduced motion; no horizontal overflow at any of the 14 sweep sizes; every scroll effect MOVES in
anim-probe; 4x CPU p95 <= 20 ms at 390; every button and link does something real; LCP element
visible within 1.2 s on a normal load; images pass the image audit; the `visual-qa` scorecard passes its
gate (image quality, section transitions, scroll choreography, mobile layout, mobile animation >= 8; truthfulness and uniqueness pass).
Technical checks alone are not "done": One Estates passed them and still looked generic.
