---
name: mobile-first-lp
description: Designing and testing a landing page for phones first - the keep / adapt / replace / disable decision for every desktop effect, thumb-zone layout, sticky CTA bar, safe areas and svh, touch targets, mobile image crops, mobile performance budgets with CPU throttling, and the 12-width responsive sweep. Use when building or reviewing the mobile version of a page, when the user says mobile, phone, responsive, "mobile pe kaisa dikhega", touch, iPhone or Android, or before calling any page mobile-optimised.
---

# Mobile-first LP

Most property-LP traffic is on phones. A page is not mobile-optimised until the sweep and the
throttled benchmark below have run and their output has been read. Tools live in
`C:\Users\VIKAS KASHYAP\OneDrive\Desktop\creative-web-engineering\tools\`.

## 1. Design the phone layout, do not shrink the desktop one

- Write a mobile column for every section in the choreography table (`lp-project-workflow`).
- First viewport on a 390x844 phone: hero image, headline, one CTA. Nothing else competes.
- Images: phones get their own crop (4:5 or 9:16 portrait), not the 16:9 desktop frame squeezed.
  `object-position` per breakpoint; a separate `-m` file when the subject would be cut.
- Type: body at least 16 px; nothing visible under 12 px; display sizes via `clamp()`; `text-wrap: balance`
  on headings. Check the rag at 320 px: one-word last lines look cheap.
- Thumb zone: primary actions in the bottom third. One sticky action surface at most (a CTA bar or a
  chapter pill, never both).

## 2. Decide every effect: keep, adapt, replace or disable

Measured in the lab (full numbers in the `motion-lab` catalogue):

| Desktop effect | Phone decision | Why |
|---|---|---|
| Horizontal scroll scrub (04) | **replace** with native scroll-snap swipe (19) | Sideways scroll hijack fights the thumb; native snap keeps platform physics |
| Sticky side-by-side story (06) | **replace** with inline image per step | No width for two columns |
| Hover preview, magnetic button (08) | **replace** with inline thumbnails / plain button | No hover on touch |
| Canvas image sequence (16) | **replace** with video scrub (17) | Sequence drops frames at 4x CPU; video holds 60 fps |
| Hero expand (03), hero-to-card (22), text window (12) | **adapt**: different start/end shapes, word sized to fit | Same idea, recomposed for a tall screen |
| Section overlap (09), reveal from behind (10), masks (11), image transitions (13), colour chapters (14), word fill (15), grade-in (21) | **keep** | 60 fps at 4x CPU / 390 px |
| Chapter rail (20) | **adapt** into a bottom pill | No room for a rail; the pill sits in the thumb zone |
| `pin: true` | **disable** everywhere | CLS 1.4-1.5 measured; use a sticky stage |

Disable (not just shorten) anything that needs hover, a precise pointer or a wide layout. Reduced motion
always gets the finished state, never a hidden one.

## 3. Phone mechanics that must be right

- `viewport-fit=cover` in the meta viewport + `env(safe-area-inset-bottom)` padding on anything fixed
  to the bottom.
- Full-screen stages: `height: 100vh; height: 100svh;` (svh does not jump when the toolbar hides).
- Touch targets 48 px tall (44 px absolute minimum), 8 px apart.
- Forms: `type=tel` + `inputmode`, `autocomplete` on every field, inputs >= 16 px (stops iOS zoom).
- Sticky CTA bar (18): appears after the hero, hides while the form is on screen; IntersectionObserver,
  not scroll handlers.
- Video: `muted playsinline`, a poster, and a host that serves byte ranges if it is scrubbed.

## 4. Test all of it, then read the output

```bash
# serve the built project first (e.g. vite preview on :4173), then from the lab workspace (has playwright):
cd "C:/Users/VIKAS KASHYAP/OneDrive/Desktop/creative-web-engineering"
node tools/responsive-sweep.mjs http://localhost:4173 . --out <project>/qa/sweep    # 12 widths + 2 landscape
node tools/throttle-bench.mjs http://localhost:4173/ --width 390 --rate 4 --runs 3  # frame p95 + LCP at 4x CPU
node tools/throttle-bench.mjs http://localhost:4173/ --width 390 --net slow4g         # + Lighthouse slow 4G
node tools/frames.mjs http://localhost:4173/ --out <project>/qa/frames --widths 390,320 --at 0,0.2,0.4,0.6,0.8
```

Open every first-viewport screenshot the sweep writes, not just SWEEP.md.

## Mobile performance budget (4x CPU, 390 px at 3x, headless Chromium)

| Metric | Budget | Tool |
|---|---|---|
| Scroll frame p95 | <= 20 ms (lab effects reach 16.7) | `throttle-bench.mjs` |
| Frames over 50 ms in a full scroll | 0-2 | same |
| LCP, local server | < 1.5 s at 4x CPU | same |
| LCP, slow 4G (`--net slow4g`) | < 2.5 s | same; the server must gzip text like production (`vite preview` does; our `serve.mjs` does) |
| Hero image, phone variant | <= 150 KB at 1170 px (`tools/phone-variants.mjs`) | file size |
| Motion JS | GSAP + ScrollTrigger only where used; no Lenis on phones unless asked | bundle |

Slow 4G is where the lab's real problems showed up: images arriving mid-scroll caused stutter that the
local runs never had, and LCP ran 3-8 s until phone variants, gzip and fetch priority brought 18 of 22
pages under 2.5 s. A full-screen first image on a 3x phone still costs ~2.6-2.9 s (13, 11, 14): two
round trips of 562 ms (page, CSS) plus ~140 KB. Inlining the stylesheet did not help: 13 measured 3.7 s inlined vs 2.9 s linked (median of 5), so do not assume it.

Throttled headless Chromium stands in for a mid-range Android; it is not a real device. iOS Safari
(video seeking, toolbar resize) is untested until someone checks on a phone: say so in the report.
