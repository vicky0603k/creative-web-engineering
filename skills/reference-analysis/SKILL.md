---
name: reference-analysis
description: Analyse a reference website the user provides (or one found during research) with real browser evidence - stack and libraries, fonts, sticky/clip-path/blend usage, image quality, video, scroll choreography frames, CLS, reduced-motion failures - and write a structured breakdown of reusable ideas and things to avoid. Use when the user shares a URL to study, says "analyse this site", "isko dekh", "how did they do this", or when collecting references for a new landing page.
---

# Reference analysis

Never describe a site from memory or a single screenshot. Collect evidence, then judge.

## Run (from any folder that has `playwright` installed, e.g. the workspace)

```bash
W="C:/Users/VIKAS KASHYAP/OneDrive/Desktop/creative-web-engineering"
node "$W/tools/site-probe.mjs" https://example.com --out "$W/references/websites/<name>"
node "$W/tools/vendor/goated-ui/motion-audit.mjs" https://example.com --out "$W/references/websites/<name>/audit" --widths 1440,390 --steps 14
node "$W/tools/vendor/goated-ui/contact-sheet.mjs" "$W/references/websites/<name>/audit" --match motion-1440-scroll
```

- `site-probe` -> `probe.json` (libs, fonts, font faces, headings, sticky/fixed/clip-path/blend elements, image count/lazy/srcset/formats/upscaled, videos, canvas, overflow) + hero and full-page screenshots at 1440 and 390. Hero is captured after 4 s, before scrolling.
- `motion-audit` -> frames per scroll step, CLS with shifting nodes, never-visible content (normal and reduced motion), frame pacing.
- Popups that cover the hero (e.g. auto-opening enquiry modal) need a manual close + rescreenshot; note them as a pattern.

Then **look at** the hero PNGs and the contact sheet. Numbers without looking miss composition.

## Add a section to `references/websites/README.md`

```
# <Site> — <url> (probed <date>)
Category / audience:
Stack (evidence):            e.g. Next.js + Lenis, no GSAP global (probe.libs)
Type:                        families, sizes, tracking (probe.fonts) + judgement
Palette & image treatment:
Section flow:                one line per section, from the contact sheet
Signature moment:
Motion system:               reveals, sticky/pins, transitions
Mobile:                      what changes, what breaks
Performance / a11y evidence: CLS, never-visible, upscaled images, load
Borrow (max 3):              idea -> how we would build it (lab slug or atlas recipe)
Avoid (max 3):               failure -> evidence
```

Keep it to one screen. Record only what the evidence shows; mark guesses as guesses.
Evidence (probe.json, PNGs, audit/) stays in `references/websites/<name>/`.
