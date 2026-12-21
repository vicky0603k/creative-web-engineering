# Environment audit (2026-12-21)

What this Claude Code setup can already do for website work, so new skills fill gaps instead of
duplicating. Re-run when the plugin set changes.

## MCP servers available in this session

| Server | Use it for | Notes |
|---|---|---|
| playwright | Drive pages, screenshots, console, resize, emulate media | Primary browser tool. Our own scripts in `tools/` use the `playwright` npm package directly. |
| chrome-devtools (standalone) and plugin_ecc_chrome-devtools | Lighthouse, performance traces, heap snapshots, network | **Two copies of the same server are loaded** (one standalone, one via the ECC plugin). Disable one to save context. |
| next-devtools | Next.js docs, runtime errors, routes of a running dev server | Only useful inside a Next.js 16 project. |
| context7 | Current library docs | Mandatory before writing library code (global rule). |
| 21st | Component and real-site section search, design check | Overlaps component registries; its `check` reviews UI files. |
| claude-artifacts | Publishing pages | Not part of the build pipeline. |
| scenario | AI image / video generation | Returned 402 on the Free plan (2026-12-19). Not re-tested. |
| github, Google Drive | — | **Need authentication** (`/mcp` in an interactive session). Unauthenticated GitHub REST works for research (60 req/h). |

Not installed, checked whether worth adding:

| Candidate | Real? | Verdict |
|---|---|---|
| shadcn MCP (`npx shadcn@latest mcp init --client claude`, per ui.shadcn.com/docs/mcp via Context7) | Yes, ships inside the `shadcn` CLI 4.24.1 | Only inside a React project that has `components.json`. The CLI alone (`shadcn view`, `shadcn search`) already gave us source and deps without it. |
| Figma: official Dev Mode MCP (Figma desktop app) / GLips/Figma-Context-MCP (16.4k stars, MIT, pushed 2026-12-20) | Yes | Add only when a project arrives with Figma files. Needs a Figma token: never commit it. |
| INSANE0777/Awwwards-mcp (1.3k stars, MIT, v1.24.0) | Yes. README and package.json read | Assess. Scrapes Awwwards at 1 req/s into SQLite; overlaps `reference-analysis` + 21st. Its "rebuild" tools lean toward cloning, which we do not do. |
| 21st-dev/magic-mcp | Yes (installed as `21st`) | Already present. |

## Skills relevant to web work

Ours (symlinked from `skills/` into `~/.claude/skills`): lp-project-workflow, real-estate-lp,
motion-lab, mobile-first-lp, image-art-direction, reference-analysis, visual-qa.

Already installed from elsewhere, so **not rewritten here** (Mission 03 asked for skills with these names):

| Requested skill | Covered by |
|---|---|
| react-development | vercel-react-best-practices, composition-patterns, ecc:react-patterns, ecc:react-performance |
| nextjs-development | ecc:nextjs-turbopack, next-devtools MCP, vercel-react-view-transitions |
| design-system-engineering | ecc:design-system, web-design-guidelines |
| frontend-engineering | ecc:frontend-patterns, frontend-design |
| performance-optimisation | ecc:benchmark, chrome-devtools MCP; our `throttle-bench.mjs` for phones |
| visual-quality-assurance | our `visual-qa` |
| accessibility | ecc:accessibility, ecc:frontend-a11y |
| SEO | ecc:seo |
| advanced-gsap | official gsap-skills (via GOATED / greensock) + our `motion-lab` |
| motion-engineering | ecc:motion-foundations / -patterns / -advanced + `motion-lab` |
| scroll-storytelling, image-masking, cinematic-transitions | our `motion-lab` (22 tested pages) |
| mobile-first-design, mobile-animation-engineering | our `mobile-first-lp` |
| responsive-image-engineering | our `image-art-direction` |
| luxury-real-estate-websites | our `real-estate-lp` |
| awwwards-art-direction | our `lp-project-workflow` + ecc:taste |

Real gaps (no skill covers them): **hero engineering** (Mission 04), **conversion / lead capture**
(forms, WhatsApp, consent, analytics), **WebGL / three.js for LPs**, **stack selection**.

## Tooling

- Node + npm work, registry reachable (the 2026-12-18 network failure is gone). `gh` 2.94 is installed but not logged in.
- Our scripts: `test-experiments.mjs` (GOATED motion-audit), `frames.mjs`, `anim-probe.mjs`,
  `responsive-sweep.mjs` (14 sizes), `throttle-bench.mjs` (4x CPU, slow 4G), `site-probe.mjs`.
- No real iPhone or Android device. Every phone number in this repo is Chromium emulation.
