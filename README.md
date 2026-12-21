# Creative Web Engineering

A reusable knowledge + lab system for premium landing pages. Not a template: a workflow, measured
techniques, reference evidence and tools, loaded into Claude Code as skills only when relevant.

## Layout

```
skills/                    Claude Code skills (linked into ~/.claude/skills)
  lp-project-workflow/       entry point: 14-step project workflow, Design Read, uniqueness rule
  real-estate-lp/            section playbook + lessons from analysed property sites
  image-art-direction/       image audit checklist, art direction, serving
  motion-lab/                index of our tested effects with measured numbers
  reference-analysis/        how to analyse a URL with evidence
  mobile-first-lp/           phone layouts, keep/adapt/replace/disable, phone performance budget
  visual-qa/                 evidence (frames, probe, sweep, bench) + 14-area scorecard gate
experiments/               the lab: 22 tested effects, playground by category A-M (npm run lab)
  catalog.json               one entry per effect: technique, stack, phone decision, measured perf
  TEST-REPORT.md             latest audit numbers
  BENCH-4x-390.txt           4x CPU throttled frame times at 390 px
references/
  websites/README.md         analyses of reference sites (+ evidence folders)
  repositories.md            repos inspected, licences, verdicts
documentation/
  library-comparison.md      which library for which job
  learning-log.md            what was studied/tested/failed (mastered / tested / investigating / not tested / deprecated)
  browser-support.md         MDN compat numbers for the CSS we use, and the traps
  project-ledger.md          one line per shipped project (anti-repetition)
tools/
  site-probe.mjs             probe a live site (libs, fonts, sticky, images...) + screenshots
  test-experiments.mjs       audit every lab page (npm run test:lab)
  serve.mjs                  zero-dependency static server (byte ranges for video scrub; gzips text like a real host)
  frames.mjs                 screenshots at exact scroll fractions (see an effect mid-way)
  anim-probe.mjs             proves a scroll effect moves (computed style at 4 points)
  throttle-bench.mjs         4x CPU throttled scroll benchmark (p95, long frames, LCP); --net slow4g adds Lighthouse slow 4G
  phone-variants.mjs         writes -s (828 px) and -l (1170 px) WebP phone variants for srcset (needs ffmpeg)
  responsive-sweep.mjs       14 sizes 320-1920 + landscape: overflow, small text, small targets
  vendor/goated-ui/          motion-audit + contact-sheet (MIT, from GOATED UI)
_vendor/                   cloned repos for study (gitignored)
```

Depth that we deliberately do **not** duplicate: GOATED UI `frontend-atlas` (474 recipes) and the
official GSAP skills. Install them as plugins (`references/repositories.md`).

## Start a new LP project

```bash
node "C:/Users/VIKAS KASHYAP/OneDrive/Desktop/creative-web-engineering/tools/init-lp.mjs" "<project folder>"
```

Adds `CLAUDE.md` (the LP rules, which make Claude use every skill in order) and `BRIEF.md` (fill this in).
Safe to re-run: it never overwrites, it appends to an existing CLAUDE.md, and it skips anything already done.
Templates: `templates/lp-project/`.

## Use

```bash
npm run lab          # gallery at http://localhost:5190
npm run test:lab     # audit all experiments (1440/390, normal/reduced motion)
node tools/site-probe.mjs https://site.com --out references/websites/<name>
node tools/frames.mjs http://localhost:5190/13-image-to-image/ --out shots --widths 1440,390
node tools/anim-probe.mjs http://localhost:5190/07-parallax/ ".par img" transform --track .par
node tools/throttle-bench.mjs http://localhost:5190/09-section-overlap/ --rate 4 --width 390
node tools/responsive-sweep.mjs http://localhost:5190 "09-section-overlap/" --out experiments/sweep
```

`experiments/assets/` holds client renders for local testing only (gitignored). Copy any images you want to test with into it.

## Roadmap

**Done (2026-12-19, Mission 02):** 14 new effects (09-22: section transitions, masking, image-to-image, colour chapters, word fill, canvas sequence vs video scrub, phone CTA bar, swipe story, chapter nav), playground, 4 QA tools, 2 skills, 5 awarded sites probed.

**Done (2026-12-18):** repo inspection (10 repos, 5 read in depth), 4 reference sites probed, 5 skills, 8 tested experiments, pin-vs-sticky CLS measured.

1. **Install depth layers:** GOATED UI + gsap-skills plugins (needs you, interactive).
2. **Lab batch 2 (high value for property LPs):** scroll-scrubbed image sequence / video, preloader with intro gate (skippable, LCP-safe), page/section curtain transition, floor-plan viewer (zoom, tabs), SVG route-drawing map, enquiry form micro-interactions, sticky mobile CTA bar.
3. **Lab batch 3 (selective):** WebGL image hover / transition (OGL), Flip gallery → lightbox, velocity marquee, custom cursor (only for portfolio-type brands).
4. **References:** 10 Awwwards/CSSDA/Godly real-estate + architecture winners through `reference-analysis`; at least 3 non-Indian luxury residences.
5. **Typography:** licensed/free display + text pairings tested at real sizes with Devanagari/Gujarati fallbacks.
6. **React port:** a `useGSAP` version of each lab effect for Vite/Next projects.
7. **Apply:** review G.I.F.T Riverfront Residency against the workflow; fill the project ledger.
