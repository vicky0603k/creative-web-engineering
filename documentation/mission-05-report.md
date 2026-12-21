# Mission 05 report: scroll engineering

Date: 2026-12-21. Branch `feat/hero-playground-scroll-lab`.

All numbers come from local Chromium runs (Playwright). There were no real devices and no field data.

## Deliverables

| Phase | Deliverable | Where | Status |
|---|---|---|---|
| 1 Research | 40 sites probed. 22 analysed: scroll down and back up, stack, perf, mobile. 18 not analysed, with reasons. 9 technical sources (31 references used). | `skills/scroll-engineering/research/scroll-reference-library.md`, `references/scroll/<site>/` | Done |
| 2 Effect library | 54 effects, each mapped to a lab, a hero, "seen" or "not built" | `skills/scroll-engineering/research/effect-catalog.md` | 49 built, 2 seen only, 3 not built |
| 3 Stack | GSAP / Lenis / CSS scroll timelines / three.js. Each fact marked docs or lab. | `skills/scroll-engineering/research/technical-research.md`, `skills/scroll-stack` | Done |
| 4 Skills | `scroll-engineering` router plus 13 modules, junctioned into `~/.claude/skills`. Linked from motion-lab, hero-engineering, real-estate-lp, image-art-direction. | `skills/scroll-*` | Done |
| 5 Playground | 38 experiments, 16 of them new. Search, category filters, source viewer, desktop/phone compare, prev/next, scroll progress, notes, perf and a11y status. Hero playground untouched. | `experiments/index.html`, `source.html`, `shared/lab.js` | Done |
| 6 Real-estate patterns | 15 patterns | `skills/scroll-real-estate-stories` | Done (labs 33-35 hold placeholder data) |
| 7 Responsive | Sweep at 320, 360, 375, 390, 414, 430, 768 and 1440 | `SCROLL-REVIEW.md` | One open 1 px item at 375 (below) |
| 8 Benchmarks + a11y | 4x CPU bench, LoAF, CLS, LCP; axe WCAG 2.2 AA; checklist | `experiments/BENCH-4x-390.txt`, `SCROLL-REVIEW.md` | Done. No INP or memory runs. |
| 9 Testing + review | test:lab, contact sheets and verdicts for 23-38 | `experiments/SCROLL-REVIEW.md`, `catalog.json` | Done |
| 10 Radar | Scroll items moved with evidence; virtual scroll put on Hold | `documentation/technology-radar.md` | Done |

## Results for labs 23-38

- **Verdicts:** 13 Approved, 3 of which still need real content (33 route, 34 plan, 35 floor count). 3 Conditional: 29, 36, 38. 36 is Hold on phones. 0 Rejected.
- **test:lab:** 12 of 16 passed first time. 24 and 27 passed after fixes. 36 and 38 still show one long frame each at 1440.
- **4x CPU at 390:** 14 of 16 hold p95 ≤ 16.8 ms. 29 was 33.3 ms and 36 was 50.0 ms.
- **axe:** 0 real violations after the token fix. Known false positives are listed in the review.

## Fixed because a test failed

1. **27: CLS 1.36 → 0.** I replaced GSAP pin with a CSS sticky stage. The skill recipe is updated.
2. **24: CLS 0.103 → 0.** The JS-filled engine label now has its line reserved.
3. **Contrast.** `--muted` and `--accent` were below 4.5:1, so they were darkened in `shared/lab.css`. That covers every lab page and the hero index.
4. **Lab bar on phones.** The new bar covered lab 38's pause button, so phones now show only ← Lab and the arrows.

## Open

- 36 and 38: one long frame each, at the first 3D build and the first play of the wide clip. The causes are inferred, not traced.
- Sweep: 1 px overflow at 375x667 on every lab page, including labs from before this mission. It didn't reproduce in isolation.
- Not done: real phones, Safari and Firefox, screen-reader passes, INP and memory measurements, a JS-disabled run.
- Effects not built: fade through a colour, horizontal construction timeline, full-page snap (avoided on purpose).
- Leftovers from earlier missions: `references/neo-towers-analysis.md` (Mission 03); 12 heroes Conditional for phones and h06 on Hold (Mission 04). **Resolved later the same day:** the 12-hero result did not reproduce on a clean re-bench; h06 and h16 were traced and fixed (`experiments/heroes/REVIEW.md`).
