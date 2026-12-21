<!-- creative-web-engineering:lp -->
# Premium LP project: follow the creative-web-engineering system

This project is a premium landing page. These rules apply to every session here.

## Before writing any code

1. Read `BRIEF.md` in this folder. If its required fields are empty, ask the user for them first: project name, developer, location, audience, the main action, and where the real data and assets live.
2. Invoke the `lp-project-workflow` skill and follow its 14 steps in order. Do not skip to building.
3. Use the other skills at the step where they apply:
   - `reference-analysis`: for every reference URL in BRIEF.md, and for 2-3 references you find yourself (at least one from outside real estate).
   - `image-art-direction`: audit every supplied image before designing around it. List the rejects and what is missing.
   - `real-estate-lp`: the section plan.
   - `motion-lab`: effects and section transitions that have already been tested. Use `frontend-atlas` / the gsap skills only for effects the lab doesn't have yet, and test them.
   - `mobile-first-lp`: the phone version of every section, and the keep/adapt/replace/disable call for every effect.
   - `visual-qa`: before saying anything is done.
4. Write the Design Read and the choreography table into `DESIGN.md` here, and show them to the user before building.
   The direction must differ from the last row of the project ledger:
   `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\documentation\project-ledger.md`.

## While building

- Every price, area, date, count, RERA number and rating comes from the project's data files or BRIEF.md. Never invent one; leave a visible TODO instead.
- One signature moment per page. One reveal system. At least a third of the sections stay static.
- Visual rhythm (see `lp-project-workflow`): never three sections in a row with the same skeleton, at least two full-bleed image moments, at least two section seams that are not flat cuts.
- No image-led section is built on a gradient or flat placeholder. Ask for the asset or make the section type-led.
- Mobile is designed, not shrunk: every desktop scroll effect gets a planned mobile version.
- Use CSS sticky, not GSAP `pin: true` (we measured CLS 1.4 with pin and 0 with sticky).

## Definition of done (check in a real browser, not by reading code)

- Run `motion-audit` at 1440 and 390, with normal and reduced motion: 0 console errors, CLS < 0.1, no horizontal overflow, no content that never becomes visible.
- Look at the contact sheets and the hero screenshots yourself before calling anything done.
- Run the `visual-qa` evidence set: mid-scroll frames, `anim-probe` on every scroll effect, the 14-size responsive sweep, and the 4x CPU benchmark at 390. Write the 14-area scorecard into `QA.md`; image quality, section transitions, scroll choreography, mobile layout and mobile animation must each be 8 or more, and nothing may be invented.
- Every button, link and form actually works.

## After the page ships

- Add one row to `project-ledger.md` (direction, signature moment, fonts, palette).
- Append what was learned to `documentation\learning-log.md`. Any new effect that worked goes into the lab as a tested experiment.
