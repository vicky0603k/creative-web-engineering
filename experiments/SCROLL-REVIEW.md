# Scroll lab review: experiments 23-38 (Mission 05)

Run 2026-12-21, Chromium (Playwright), local server. Headless numbers are for comparison, not field data. No real devices.

**Evidence per page:**
- `npm run test:lab` at 1440 and 390, normal and reduced motion: frames, LoAF, CLS, stuck-invisible, errors, overflow.
- Contact sheets (`<slug>/audit/default/motion-*-scroll-*.png`) looked at.
- 4x CPU bench at 390, median of 3 (`BENCH-4x-390.txt`).
- Responsive sweep at 320, 360, 375, 390, 414, 430, 768 and 1440 (overflow, text < 12 px, targets < 44 px, errors).
- axe-core 4.14.1 WCAG 2.2 A/AA at 1440 and 390, after walking the page.

**Rules (from `skills/scroll-performance`):**
- Perf: Approved needs p95 ≤ 16.8 ms. Up to 33.4 ms is Conditional; above that is Hold.
- CLS: under 0.1 to pass.
- A page loading is not a verdict.

**Scores:**
- **Visual** (1-5) is my judgement from the frames.
- **Perf** (1-5) is measured: 5 means test:lab PASS with p95 16.8 at 4x; points come off for long frames and for a slower 4x p95.

| # | Experiment | Verdict | Visual | Perf | 4x p95 | Notes |
|---|---|---|---|---|---|---|
| 23 | Scroll curtain | **Approved** | 4 | 5 | 16.8 | Phone version opens top/bottom. |
| 24 | Circle iris | **Approved** | 4 | 5 | 16.7 | FAIL first (CLS 0.103 at 390: a JS-filled label wrapped the intro). Fixed by reserving the line. |
| 25 | Opposite columns | **Approved** | 4 | 5 | 16.7 | |
| 26 | Depth layers (2.5D) | **Approved** | 4 | 5 | 16.7 | Strongest on phones. |
| 27 | Horizontal story | **Approved** | 4 | 5 | 16.7 | FAIL first (CLS 1.36 at 1440 from GSAP pin). Rebuilt on a CSS sticky stage: CLS 0. Desktop only; phones get a native row. |
| 28 | Sticky headline swap | **Approved** | 3 | 5 | 16.7 | Accent label was 4.35:1; token darkened. |
| 29 | Kinetic words | **Conditional** | 4 | 3 | 33.3 | One 55 ms frame at 4x. Phones: half travel, or lines only. |
| 30 | Type scale-down (zoom through LIGHT) | **Approved** | 4 | 4 | 16.8 | One 56 ms frame at 4x. |
| 31 | Opposite text rows | **Approved** | 3 | 5 | 16.7 | axe flags the outlined rows. They are aria-hidden, and their contrast comes from text-stroke, which axe cannot read. The real h2 passes. |
| 32 | Split screen to full | **Approved** | 4 | 5 | 16.7 | |
| 33 | Route draw | **Approved** (technique) | 3 | 5 | 16.7 | Abstract map and placeholder stops: needs real places and distances before use. |
| 34 | Masterplan reveal | **Approved** (technique) | 3 | 5 | 16.8 | Illustrative plan; needs the real site plan. |
| 35 | Floors build-up | **Approved** (technique) | 4 | 5 | 16.8 | Floor count is a placeholder. |
| 36 | three.js tower | **Conditional** (desktop) / **Hold** (phones) | 2 | 2 | 50.0 | One 101-114 ms frame at 1440 on the first build (import and shader compile: inferred, not traced). 4 frames over 50 ms at 4x. The massing model is plain. |
| 37 | CSS 3D cards | **Approved** | 3 | 5 | 16.7 | No script. axe cannot measure contrast mid-rotation; clean once settled. |
| 38 | Sticky video, text layers | **Conditional** | 3 | 3 | 16.8 | One 150-258 ms frame at 1440 when the wide clip first plays (inferred). The 920 px source is soft at full screen. |

**Totals:**
- Approved: 13 (three of them pending real content).
- Conditional: 3 (29, 36, 38). 36 is also Hold on phones.
- Rejected: 0.
- test:lab: 12 of 16 PASS on the first run; 14 of 16 after fixes.

## Accessibility checklist (from `skills/scroll-accessibility`)

| Check | Status |
|---|---|
| Content readable with JS off (`.js` gates effect-only layers) | Yes on all 16 by construction. Not run with JS disabled in this pass. |
| Reduced motion gives a static, complete page | test:lab reduced runs: 0 stuck-invisible on all 16 |
| No scroll hijack, no virtual scroll | Native scroll everywhere; Lenis opt-in only |
| Decorative duplicates aria-hidden (rows, sticky headline copy) | Yes: 28, 31 |
| Text contrast ≥ 4.5:1 | Fixed via tokens (`--muted` #655e52, `--accent` #7a5d32); 31 and 37 caveats above |
| Moving video can be paused (WCAG 2.2.2) | 38: 44 px pause button, starts paused under reduced motion |
| Keyboard reaches horizontal content | 27: row focusable on phones; desktop moves with page scroll |
| Touch targets ≥ 44 px | Sweep: 0 failures |
| No horizontal overflow | Sweep: 0, except a 1 px at 375x667 on every page, old labs included. It predates Mission 05 and did not reproduce in an isolated check; open. |
| CLS < 0.1 | All 16 after fixes |

**Not done:** real phones, Safari and Firefox runs, screen-reader passes, field data.
