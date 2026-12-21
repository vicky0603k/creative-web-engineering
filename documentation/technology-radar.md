# Technology radar

Rings: **Adopt** (proven in our lab or projects) · **Trial** (promising, being tested) · **Assess**
(worth reading) · **Hold** (not for new work now) · **Deprecated** (avoid). Move an item only with
evidence; date every change. Versions, licences and dates: npm registry + GitHub REST, 2026-12-21.
Browser support lives in `browser-support.md`.

## 2026-12-21

### Animation and scroll

| Tool | Version | Licence | Ring | Why |
|---|---|---|---|---|
| CSS scroll-driven animations (`scroll()`, `view()`) | platform | — | **Adopt** | Lab 07, 11, 15, 20, 21, 24 (iris), 27 (phone progress bar), 37 (3D cards); off main thread. Gate with `@supports`. |
| GSAP + ScrollTrigger + SplitText | 3.15.1 (2026-11-04) | GSAP standard licence (free, all plugins) | **Adopt** | Lab 01-06, 09-36. Our default for timelines. Field: GSAP on 5 of 36 award sites probed (2026-12-21). |
| Lenis | 1.3.32 (2026-12-18) | MIT | **Adopt** (opt-in) | Every lab page with `?lenis=1`; only when smooth scroll serves the design. Field: Lenis on 26 of 36 award sites probed. |
| View Transitions API | platform | — | **Trial** | Built in hero h17 (cross-document, `@view-transition`); not yet on a client page. |
| Motion (`motion`) | 15.0.3 (2026-12-15) | MIT | **Trial** | For React builds only; most registries depend on it. |
| raw WebGL / OGL | ogl 1.0.11 (2025-01-27) | Unlicense | **Trial** | Image shader transitions without a 600 KB engine. OGL repo has had no push since 2025-04. |
| three.js | 0.188.0 (2026-12-21) | MIT | **Trial** | Real 3D only: hero h16 floor picker, lab 36 massing model (lazy import, render on scroll only, DPR 1.5). |
| React Three Fiber / drei | 9.8.2 / 10.7.9 | MIT | Assess | Only inside a React project that needs 3D. |
| Rive web runtime | @rive-app/canvas 2.61.0 | MIT | Assess | Interactive designer-made state machines; needs a .riv from a designer. |
| dotLottie web (Rust/WASM) | 0.84.0 | MIT | Assess | Preferred over lottie-web for new Lottie work. |
| PixiJS | 8.24.0 | MIT | Assess | 2D WebGL scenes; 79 MB unpacked package, heavy for an LP. |
| Anime.js | 5.1.0 | MIT | Assess | Good, but GSAP already covers it; never both. |
| @paper-design/shaders | repo 2026-12-18 | Apache-2.0 | Assess | Zero-dependency canvas shaders (gradients, grain). |
| React Spring | 10.1.2 (2026-06-24) | MIT | Hold | Motion covers it for our use. |
| Locomotive Scroll | 5.1.2 | MIT | Hold | v5 is Lenis-based; use Lenis directly. |
| Barba.js | 2.10.3 (2024-08-12; repo push 2024-12) | MIT | Hold | Unmaintained for 2 years; use View Transitions (cross-document) instead. |
| Theatre.js | 0.7.2 (2024-05-19; repo push 2024-08) | Apache-2.0 | Hold | Stalled. |
| lottie-web | 5.13.0 (2025-05-21) | MIT | Hold | Superseded by dotLottie web. |
| GSAP `pin: true` for LP sections | — | — | **Deprecated** | CLS 1.43-1.49 in lab 03; sticky stage instead. Exception: horizontal tracks (lab 27), desktop only. |
| Virtual scroll / `normalizeScroll` / scroll hijacking | — | — | **Hold** | 13 of 36 award sites did not move for a plain wheel or PageDown in our probe (Mission 05). Native scroll only. |
| Canvas image sequence on phones | — | — | **Deprecated** | Lab 16/17: video scrub holds 60 fps at 6x CPU; canvas drops frames. |

### Frameworks and build

| Tool | Version | Ring | Note |
|---|---|---|---|
| Static HTML + CSS + GSAP | — | **Adopt** | Default for single LPs (fastest, no hydration). |
| Vite | 8.4.4 | **Adopt** | Dev server / build when a page needs bundling. |
| Astro | 7.5.2 | Trial | Multi-page marketing sites: static by default, islands where needed, built-in view transitions. |
| Next.js | 16.5.3 | Trial | When the client needs CMS, routes, forms and server actions in one app. |
| React | 19.3.1 | Trial | Only with Next.js or a React-heavy brief. |
| Tailwind CSS | 4.3.5 | Trial | Fine with registries; our lab uses plain CSS tokens. |
| TypeScript | 7.1.2 | Adopt for apps | Plain JS stays fine for one-page lab code. |

### Testing and quality

| Tool | Version | Ring | Note |
|---|---|---|---|
| Playwright | 1.66 | **Adopt** | All our tools. |
| GOATED motion-audit (vendored) | — | **Adopt** | CLS, never-visible, frame pacing. |
| @axe-core/playwright | 4.14.1 (MPL-2.0) | Trial | Add to the test runner (a11y not yet automated). |
| Lighthouse / @lhci/cli | 13.9.1 / 0.18.0 | Trial | via chrome-devtools MCP today. |
| web-vitals | 6.2.3 | Trial | Field LCP/CLS/INP on real projects. |
| Vitest / Storybook | 5.1.2 / 11.0.7 | Hold for LPs | Worth it for component libraries, not for one page. |

### Forms and data

| Tool | Version | Ring | Note |
|---|---|---|---|
| Native constraint validation + `<form>` | platform | **Adopt** | Enough for an enquiry form. |
| Zod / Valibot | 4.6.7 / 1.6.0 | Trial | Server-side validation of leads (same schema both sides). |
| react-hook-form | 7.94.0 | Trial | React builds only. |
| schema-dts | 2.1.0 | Assess | Typed JSON-LD for structured data. |

### Agent skills and MCP

| Item | Ring | Evidence |
|---|---|---|
| greensock/gsap-skills | **Adopt** | Official; read 2026-12-18. |
| GOATED-UI-SKILL | **Adopt** | Read; audit script in our runner. |
| nateherkai/scroll-craft (6.6k, MIT) | Trial (ideas) | SKILL.md + `uniqueness.md` read: "page grammar", one signature move, a fingerprint gate against re-skins. Taken into our workflow; its asset generation needs a kie.ai key. |
| Moh4696/open-3d-skills (805, MIT) | Trial | `threejs-scene` builds buildings from real dimensions in code (three r169, GTAO + bloom, quality tiers). Fits tower models. |
| Leonxlnx/taste-skill (131k, MIT) | Assess | 17 skills. **Installs a Stop hook that runs node scripts**: read `scripts/gate.mjs` before installing. |
| gokayfem/shader-skills (1.4k, MIT) | Assess | GLSL library + checker; Shadertoy-oriented, Python tooling. |
| oil-oil/oil-motion (3.4k, MIT) | Assess | AI video → scroll animation pipeline; needs a paid generation API (ZenMux). |
| INSANE0777/Awwwards-mcp (1.3k, MIT) | Assess | See `environment-audit.md`. |
| shadcn MCP | Assess | Inside React projects only. |
| frontend-inspo-mcp | Hold | Overlaps 21st. |
| Z4YT0N/awwwards-collection | Hold | No licence; clones of other brands' sites. |
