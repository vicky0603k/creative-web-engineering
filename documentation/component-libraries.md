# Component library database (2026-12-21)

Data sources, all fetched this day: npm registry (version, licence, publish date, weekly downloads),
GitHub REST (stars, last push, licence file), and **the components' own source**, pulled with
`npx shadcn@4.24.1 view @ns/item` and scanned by a script (deps, lines, reduced-motion handling).
Nothing below is from memory. "Not tested" means we did not render it.

## The libraries

| Library | Ships as | Version / last push | Licence | Built on | Fit for premium LPs |
|---|---|---|---|---|---|
| shadcn/ui | Copy-in source via `shadcn` CLI 4.24.1; also the registry protocol the others use | repo pushed 2026-12-19, 131k stars | MIT | Radix or Base UI + Tailwind 4 | **Forms, dialogs, sheets, accordions** in a React build. Not a look: restyle everything. |
| Radix Primitives | npm `radix-ui` 1.9.1 (one package) | 2026-12-17 | MIT | — | Accessible headless behaviour (dialog, tabs, accordion). Use under our own styling. |
| Base UI | npm `@base-ui/react` 1.10.0 (**renamed** from `@base-ui-components/react`, which stopped at 1.0.0-rc.0) | 2026-12-21 | MIT | — | Same role as Radix, from the MUI / Radix authors; coss.com/ui uses it. Either, not both. |
| React Aria Components | npm `react-aria-components` 1.23.0 | 2026-12-20 | Apache-2.0 | — | Strongest a11y + i18n (date pickers for site-visit booking). Heavier. |
| coss.com/ui (was **Origin UI**) | Registry `@coss` | 2026-12-04, 11.4k | MIT | Base UI + Tailwind | Large set of form/input blocks. `@originui` no longer resolves. |
| Magic UI | Registry `@magicui` | 2026-12-20, 24.4k | MIT | Motion | SaaS-flavoured effects (marquee, shimmer, globe). Low fit; text-animate / blur-fade usable. |
| Aceternity UI | Registry `@aceternity` (50 scroll items) | no public repo found | not stated in registry; check site terms before commercial use | Motion | Showy SaaS heroes (beams, lamps, macbook scroll). Study for ideas; rarely ship. |
| React Bits | Registry `@react-bits`, 4 flavours per item (JS/TS × CSS/Tailwind) | 2026-12-20, 54.7k | **MIT + Commons Clause**: use in a site or product, but never sell or redistribute the components (incl. in a template or registry we hand on) | GSAP, Motion, OGL, three | Most creative of the set (text, backgrounds, WebGL). Read each item; quality varies. |
| Motion Primitives | Registry `@motion-primitives` | 2026-09-28, 7.3k | MIT | Motion | Small, clean. Slowing (no push for ~3 months). |
| Animate UI | Registry `@animate-ui` | 2026-12-16, 5.4k | **MIT + Commons Clause** (same restriction) | Motion + `@animate-ui/react` | Animated Radix-style primitives, backgrounds. |
| Kibo UI | Registry `@kibo-ui` (repo moved to `shadcnblocks/kibo`) | **2026-05-04** | MIT | mixed | Stories, reel, marquee (= wrapper around `react-fast-marquee`). Maintenance slowing. |
| Cult UI | Registry `@cult-ui` | 2026-10-29, 8.1k | MIT | Motion | Sticky feature sections, SVG stroke draw, expandable toolbars. |
| 21st.dev | MCP (`21st`) + marketplace | site repo last push 2025-05-28; MCP repo 2026-12-09 | per component author | varies | Search and discovery; check each author's licence. |

## What the source scan found (15 components)

| Component | Deps | Lines | Checks reduced motion in its own code |
|---|---|---|---|
| @magicui/text-animate | motion | 446 | no |
| @magicui/blur-fade | motion | 105 | no |
| @magicui/scroll-progress | motion | 36 | no |
| @aceternity/sticky-scroll-reveal | motion | 113 | no |
| @aceternity/parallax-scroll | motion | 86 | no |
| @react-bits/ScrollFloat-TS-TW | gsap ^3.13 | 294 | **yes** |
| @react-bits/ScrollStack-TS-TW | none (own scroll listener + rAF loop on the main thread) | 393 | **yes** |
| @motion-primitives/scroll-progress | motion | 43 | no |
| @motion-primitives/animated-group | motion | 144 | no |
| @animate-ui/backgrounds-gradient | motion, @animate-ui/react | 59 | no |
| @kibo-ui/marquee | react-fast-marquee | 60 | no |
| @kibo-ui/stories | registry: avatar, carousel | 233 | no |
| @cult-ui/feature-sticky-section | 2 Radix packages | 852 | no |
| @cult-ui/svg-shapes-animated | motion | 1,773 | **yes** |
| @coss/scroll-area | @base-ui/react | 79 | no (not an animation) |

Every item is a client component (`"use client"`). **12 of 15 do not handle reduced motion
themselves.** The Motion-based ones respect it only if the app wraps them in
`<MotionConfig reducedMotion="user">`, so that wrapper is mandatory in any React build that pulls
from these registries. Not checked here: whether that wrapper also covers their CSS keyframes (it does not
cover plain CSS; Magic UI's marquee is CSS-driven).

## Rules

1. Pick **one** headless base per project: Radix (via shadcn) or Base UI (via coss). Never both.
2. Registries are source you own after install: read the file, delete what you do not use, add
   reduced-motion handling, restyle to the project. Treat them as starting points, not a look.
3. Commons Clause items (React Bits, Animate UI): fine inside a client site; never ship them
   inside anything we redistribute (template, starter, registry).
4. Our LPs are mostly static pages with GSAP (no React). Only reach for these when the project is
   React / Next.js already.
5. A component adds its animation library. One Motion component on a GSAP page = two engines: rebuild it in GSAP or CSS instead.
6. Inspect with `npx shadcn@latest view @ns/item` (prints JSON with full source) before adding.

Not done: installing into a running React app and measuring frame times. Do it the first time a
project is React-based.
