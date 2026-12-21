#!/usr/bin/env node
// Proves a scroll-driven effect actually moves: samples a computed style at several scroll positions.
// A page can pass every audit (no errors, no CLS) while its animation is frozen - 07's CSS parallax was,
// because overflow:hidden on the frame made it the view() scroller. This catches that.
// Usage: node tools/anim-probe.mjs <url> <selector> <css-property> [--track <selector>] [--width 390]
//   --track  element whose pass through the viewport defines the positions (default: the selector's parent)
// Exit 1 when every sample is identical (frozen) or the element is missing.
import { chromium } from "playwright";

const [url, selector, prop] = process.argv.slice(2);
const opt = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
if (!url || !selector || !prop) { console.error("usage: anim-probe.mjs <url> <selector> <css-property> [--track sel] [--width 390]"); process.exit(2); }
const width = Number(opt("width", "390"));
const track = opt("track", "");
const POSITIONS = [0.15, 0.35, 0.55, 0.75]; // fractions of the track's full pass: entering bottom -> leaving top

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 844 : 900 } });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(600);
  const samples = [];
  for (const k of POSITIONS) {
    const v = await page.evaluate(async ([selector, track, prop, k]) => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const t = (track && document.querySelector(track)) || el.parentElement;
      const top = t.getBoundingClientRect().top + scrollY;
      scrollTo({ top: top - innerHeight + (t.offsetHeight + innerHeight) * k, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 400)); // let scrub smoothing settle
      return getComputedStyle(el)[prop];
    }, [selector, track, prop, k]);
    if (v === null) { console.log(`MISSING ${selector}`); process.exitCode = 1; break; }
    samples.push(v);
  }
  if (samples.length === POSITIONS.length) {
    const frozen = new Set(samples).size === 1;
    console.log(`${frozen ? "FROZEN" : "MOVES "} ${prop} of ${selector} @${width}`);
    samples.forEach((s, i) => console.log(`  ${POSITIONS[i]}: ${s}`));
    if (frozen) process.exitCode = 1;
  }
} finally {
  await browser.close();
}
