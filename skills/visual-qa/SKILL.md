---
name: visual-qa
description: Evidence-based quality review of a landing page before it is called done - mid-scroll frame capture, proof that scroll effects actually animate, 12-width responsive sweep, 4x CPU frame benchmark, and a 14-area /10 scorecard where mobile, image and scroll scores below 8 block release. Use after building or changing a page, when asked "is it good", "review the LP", "score it", "check quality", "Awwwards level hai?", or before reporting any UI work as finished.
---

# Visual QA

Passing audits is not the same as looking good, and looking good in one screenshot is not the same as
working. Both failures have happened in this system:
- 07-parallax passed every audit (no errors, CLS 0) while its animation was frozen.
- One Estates passed its technical checks while reading as a flat parchment document below the hero.

This skill closes both gaps. Tools: `C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\tools\`
(run from that folder; it has playwright).

## 1. Collect evidence (all four, every time)

| Evidence | Command | Read it for |
|---|---|---|
| Mid-effect frames | `node tools/frames.mjs <url> --out qa/frames --widths 1440,390 --at 0,0.2,0.4,0.6,0.8,1` (add `--selector .track` to step through one effect) | What each scrubbed effect looks like half-way: clipped text, seams, two captions overlapping, empty screens |
| Proof of motion | `node tools/anim-probe.mjs <url> <selector> <css-prop> --track <section>` for each scroll effect | FROZEN = broken, however good it looks at rest |
| Responsive sweep | `node tools/responsive-sweep.mjs <base> . --out qa/sweep` | Overflow, text < 12 px, targets < 44 px at 14 sizes; open the screenshots |
| Throttled frames | `node tools/throttle-bench.mjs <url> --width 390 --rate 4 --runs 3`, then again with `--net slow4g` | p95 frame, jank count, LCP; slow 4G shows images landing mid-scroll |

Plus `motion-audit.mjs` (CLS, never-visible content, reduced motion) as in `lp-project-workflow`.

Bugs these caught in the lab, so look for them first:
- The wrong zoom origin turned the screen solid paper (12).
- A scrubbed wipe sliced through caption text (13).
- Only the left half of a split image moved, leaving a seam (13).
- A word clipped at 390 px (12).
- `view()` animations were frozen by `overflow: hidden` (07, 10, 21).
- Video seeks were ignored without byte ranges (17).
- A heading collided with the paragraph below it on phones (14).

## 2. Score 14 areas, /10 each, with evidence

Write the table into the project's `QA.md`. Every score cites a file, frame or number; a score with no
evidence counts as 0.

| # | Area | 8+ looks like |
|---|---|---|
| 1 | First impression | In 3 s at 390 and 1440: whose project, what it is, why it is special; nothing reads as a template |
| 2 | Hero composition | Real image, one idea, CTA visible at 390 and 1440, phone crop designed (not the desktop crop squeezed) |
| 3 | Typography | Distinct pairing, clean rag at 320 px, clear scale contrast, no text under 12 px |
| 4 | **Image quality** | No stock or placeholder, consistent grade, phone crops designed, sharp at DPR 2, hero phone image <= 250 KB |
| 5 | **Section transitions** | At least two kinds of seam (overlap, reveal, colour, full-bleed), not only flat cuts |
| 6 | **Scroll choreography** | One signature moment, one reveal system, every effect proven to move (anim-probe), right mid-scroll (frames) |
| 7 | Visual consistency | One palette from the brand or render, one radius / line / spacing system; chapter colour pairs pass 4.5:1; no section skeleton repeated 3 times in a row |
| 8 | Interaction quality | Hover only on hover devices, visible focus, 44-48 px targets, states for every control, no layout jump on interaction |
| 9 | **Mobile layout** | Phone layout designed per section; responsive sweep passes at all 14 sizes; nothing under sticky UI |
| 10 | **Mobile animation** | Effect decisions recorded (keep/adapt/replace/disable); 4x CPU p95 <= 20 ms, 0-2 frames over 50 ms |
| 11 | Loading performance | LCP < 1.5 s (local) / < 2.5 s (throttled network), CLS < 0.1, no long frame from image decode |
| 12 | Accessibility | Finished state under reduced motion, alt text, heading order, contrast, keyboard reachable |
| 13 | Enquiry conversion experience | CTA reachable everywhere (phone CTA bar), form short and working, success and error states, never hidden by sticky UI |
| 14 | Footer quality | Designed as a closing moment: real contact, RERA / legal lines from data, no dead links, not an afterthought |

Two pass/fail checks sit outside the scores: **Truthfulness** (every figure from the project's data files,
nothing invented) and **Uniqueness** (differs from the last `project-ledger` entry in signature moment and
font pair). Either failing blocks release.

**Gate:** any of 4, 5, 6, 9 or 10 below 8 means fix and re-score before saying done (the mission rule:
mobile design, image quality and scroll experience never ship below 8).
Report the table honestly, including what could not be checked (real iOS device, real network).

## 3. Why pages score low, and the fix

| Symptom | Fix |
|---|---|
| Uniform eyebrow / heading / hairline-list rhythm, section after section | Break it: a full-bleed image section, an overlap (09/10), a colour chapter (14), a dense grid |
| Only flat section cuts | Add a seam technique from `motion-lab` (section transitions) |
| Gradient or flat placeholders where images belong | Stop: image-led sections are not built on placeholders (`image-art-direction`) |
| The phone page is the desktop page stacked | `mobile-first-lp` sections 1-2 |
| Effect looks right at rest, wrong mid-scroll | `frames.mjs` at 0.25 / 0.5 / 0.75 of its track |
