# Hero quality review (2026-12-21)

Scores out of 10 on the mission's 12 criteria. They are my judgement from screenshots at 1440×900 and
320/430 px phones (contact sheets in the sweep), plus click tests. **Loading** is the one measured score:
worst LCP of 390/1440 px from `hero-probe` (≤800 ms 9, ≤1200 ms 8, ≤1700 ms 7, ≤2100 ms 6, more 5),
minus 1 for a motion-audit long-frame failure. Numbers come from an unthrottled local Chromium, not phones.

Columns: 1 first impression · 2 originality · 3 image quality · 4 composition · 5 typography ·
6 animation quality · 7 entrance choreography · 8 navigation · 9 CTA visibility · 10 mobile appearance ·
11 loading · 12 responsive behaviour.

| Hero | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | Avg | Verdict · main weakness |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| h01 curtain | 8 | 6 | 8 | 8 | 8 | 8 | 8 | 8 | 9 | 8 | 9 | 8 | 8.0 | Approved · curtains are a familiar move |
| h02 grade-in | 8 | 7 | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 8 | 7 | 8 | 7.6 | Approved · LCP waits for the CSS grade (1.5 s) |
| h03 video iris | 7 | 7 | 6 | 8 | 8 | 8 | 8 | 8 | 7 | 7 | 8 | 7 | 7.4 | Approved · 920 px film is small; CTA below the fold at 320×568 |
| h04 film scrub | 7 | 7 | 6 | 7 | 7 | 8 | 7 | 7 | 6 | 7 | 9 | 7 | 7.1 | Approved · 2.6 MB all-intra file; CTA only after the track |
| h05 variable type | 8 | 8 | 7 | 8 | 9 | 8 | 8 | 7 | 8 | 7 | 6 | 7 | 7.6 | Approved · phone LCP 1.8-1.9 s (caption enters late) |
| h06 text window | 8 | 8 | 7 | 7 | 9 | 8 | 7 | 7 | 5 | 7 | 7 | 7 | 7.3 | **Approved** desktop · **Conditional** phones (2026-12-21 fix: long frame traced to the 2200 px text fill, now 1600 px, test:lab PASS; Enquire is now a visible button; phone fill still ~2.1x, needs a ≥ 2200 px portrait render) |
| h07 woven marquee | 8 | 9 | 7 | 8 | 8 | 8 | 8 | 7 | 7 | 7 | 9 | 7 | 7.8 | Approved · CTA at the fold edge on 320×568 |
| h08 arch window | 8 | 7 | 8 | 8 | 8 | 8 | 8 | 7 | 8 | 8 | 9 | 8 | 7.9 | Approved |
| h09 diagonal split | 7 | 7 | 7 | 7 | 7 | 7 | 8 | 7 | 8 | 7 | 9 | 7 | 7.3 | Approved · seam crosses busy detail on phones |
| h10 editorial split | 8 | 7 | 8 | 9 | 8 | 8 | 8 | 8 | 8 | 7 | 6 | 8 | 7.8 | Approved · LCP 2.0 s at 1440 behind the reveal |
| h11 name behind | 8 | 9 | 8 | 8 | 8 | 7 | 8 | 7 | 7 | 5 | 9 | 6 | 7.5 | Approved for desktop · phone loses the cut-out (no sky beside the tower) |
| h12 floating set | 7 | 7 | 7 | 7 | 7 | 7 | 8 | 7 | 8 | 7 | 9 | 7 | 7.3 | Approved · city frame needed moving off the brand on phones (fixed) |
| h13 facade loupe | 7 | 8 | 6 | 7 | 7 | 7 | 7 | 7 | 8 | 7 | 8 | 7 | 7.2 | Approved · 2x loupe is soft on 2000 px renders: needs 4K sources |
| h14 index stage | 8 | 7 | 7 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | 7.8 | Approved · intermittent long frame (2 of 4 runs) |
| h15 look-out GL | 7 | 7 | 7 | 7 | 8 | 8 | 7 | 7 | 8 | 7 | 7 | 7 | 7.3 | Approved · city 1.34x on phones; phone LCP 1.7 s (title) |
| h16 floor picker 3D | 7 | 8 | 6 | 7 | 7 | 7 | 7 | 7 | 8 | 7 | 9 | 7 | 7.3 | Approved · abstract massing, not the real building; 195 KB gz three.js after the entrance |
| h17 view transition | 7 | 6 | 8 | 7 | 8 | 7 | 7 | 8 | 9 | 8 | 8 | 8 | 7.6 | Approved · title ghosts mid-morph |
| h18 quiet luxury | 8 | 7 | 7 | 9 | 9 | 8 | 8 | 8 | 6 | 8 | 9 | 8 | 7.9 | Approved · text-link CTA is quiet by design |
| h19 arrival intro | 8 | 7 | 8 | 8 | 8 | 8 | 7 | 7 | 7 | 8 | 6 | 8 | 7.5 | Approved for launches only · intro costs ~2 s of LCP |
| h20 enquiry hero | 7 | 6 | 8 | 8 | 8 | 7 | 7 | 8 | 10 | 7 | 8 | 8 | 7.7 | Approved · desktop grid was broken until the `<picture>` fix |
| h21 story bar | 8 | 7 | 7 | 8 | 7 | 8 | 8 | 8 | 9 | 9 | 9 | 8 | 8.0 | Approved · detail crops ~1.6x at DPR 3 |
| h22 hero → card | 7 | 7 | 8 | 8 | 7 | 9 | 7 | 7 | 6 | 8 | 9 | 8 | 7.6 | Approved · no CTA until the cards |

## What the review caught (fixed before approval)

- h20 desktop: copy and form swapped and the card ran 860 px wide across the tower (`<picture>` grid item).
- h01 nav links 17 px tall; h14 2 px past the edge at 320; h12 city frame over the brand; h15 toggle label
  on 3 lines at 320; h06 E on pale sky so the word read "VAL…".
- motion-audit: h15 hidden city image and h21 inactive frames were in the accessibility tree; h21 kept
  advancing while scrolled away; h06 decoded its full image mid-scroll (106 ms frame).

## Not done

- No real-device testing, no 4x-CPU frame benchmark for the heroes, no Lighthouse/axe run.
- Scores 1-10 and 12 are one reviewer's judgement, not user research.

## Added after the first review: 4x CPU bench and axe (2026-12-21)

**4x CPU at 390 px, DPR 3, median of 3 runs** (`node tools/throttle-bench.mjs`, full table in
`BENCH-4x-390.txt`; headless Chromium as a stand-in for a mid-range phone, not a device):

- Hold 60 fps (p95 16.8 ms, no frame > 50 ms): **h06, h14, h17**.
- Near (p95 33 ms): h07, h13, h18, h22. p95 50 ms: h08, h10, h11.
- **Drop badly (p95 67-267 ms, 5-24 frames > 50 ms): h01, h02, h03, h04, h05, h09, h12, h15, h16, h19, h20, h21.**
  h16 (three.js) is worst: p95 267 ms, max 400 ms.
- The bench's LCP column reads 0 for h02, h05 and h10 (no entry recorded under throttling): not a result.

Inferred, not yet traced: the drops sit in the first seconds, where most of these heroes scale a full-screen
image during the entrance at DPR 3. The motion-lab scroll effects held 16.8 ms on the same bench, so the
heroes' entrances, not scrolling, are the likely cost. **Until traced and fixed, the heroes in the "drop badly"
group are Conditional for phones**: their desktop verdicts above stand.

**axe-core 4.14.1** (WCAG 2.0-2.2 A/AA + best practice, 1440 and 390 px, after the entrance): 44 page runs,
0 page errors. Fixed: notes-panel contrast on 6 heroes (it inherited each hero's own `--muted`), h16 and h18
muted text, h21 pause button name. Remaining: h07 contrast on the outlined marquee row, which is
`aria-hidden` decoration (axe still measures it): accepted, recorded.

## Re-bench and fixes (2026-12-21, later)

**The 4x CPU result above did not reproduce.** A clean re-run (same tool, same settings, nothing else running) gave
p95 16.7-16.8 ms and 0 frames over 50 ms for 21 of 22 heroes; LCPs were 2-6x faster too (h01 4548 → 760 ms). The
first run was most likely slowed by other load on the machine (inferred, not proven). The "drop badly" list and the
"Conditional for phones" verdicts built on it are withdrawn; table in `BENCH-4x-390.txt`.

What was real, traced and fixed:
- **h16:** p95 50 ms at 4x on phones. The three.js loop drew every frame for the slow turn. Touch devices now draw only on change: p95 16.7 ms.
  Also found by a tap test: the faded CSS fallback stack sat over the canvas, so 3D tap and hover picking never fired. It is fixed with `pointer-events: none`.
- **h06:** the 1440 long frame (101-157 ms) was the 2200 px render painted through `background-clip: text` after load. Stubbing `decode()` did not
  remove it; blocking the image did. A 1600 px fill costs 69-79 ms (budget 100). test:lab PASS for both.

Still open: h06's phone fill (source limit); no real-device runs.
