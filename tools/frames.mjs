#!/usr/bin/env node
// Screenshot a page at exact scroll positions, to check what a scrubbed effect shows mid-way.
// Usage: node tools/frames.mjs <url> --out <dir> [--widths 1440,390] [--at 0,0.25,0.5] [--selector .track] [--throttle 4]
//   --at        positions: fractions of the selector's scroll range (track top at viewport top -> track bottom at
//               viewport bottom), or of the whole page when no selector is given
//   --throttle  CPU slowdown via CDP, to see mid-range-phone behaviour
// Prints console errors; exits 1 if any.
import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const url = args[0];
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
if (!url || url.startsWith("--")) { console.error("usage: frames.mjs <url> --out <dir> [--widths] [--at] [--selector] [--throttle]"); process.exit(2); }
const out = opt("out", "frames");
const widths = opt("widths", "1440,390").split(",").map(Number);
const at = opt("at", "0,0.25,0.5,0.75,1").split(",").map(Number);
const selector = opt("selector", "");
const throttle = Number(opt("throttle", "1"));
const HEIGHT = { 1920: 1080, 1440: 900, 1280: 800, 1024: 768, 768: 1024 }; // phones default to 844

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const errors = [];
try {
  for (const w of widths) {
    const page = await browser.newPage({ viewport: { width: w, height: HEIGHT[w] ?? 844 }, deviceScaleFactor: 1 });
    page.on("console", (m) => m.type() === "error" && errors.push(`${w}: ${m.text()}`));
    page.on("pageerror", (e) => errors.push(`${w}: ${e.message}`));
    if (throttle > 1) await (await page.context().newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: throttle });
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(800);
    for (const p of at) {
      const y = await page.evaluate(([sel, p]) => {
        const el = sel && document.querySelector(sel);
        if (!el) return Math.round((document.documentElement.scrollHeight - innerHeight) * p);
        const top = el.getBoundingClientRect().top + scrollY;
        return Math.round(top + (el.offsetHeight - innerHeight) * p);
      }, [selector, p]);
      // Step in wheel-sized moves so scrub smoothing and lazy loading behave as in real use.
      await page.evaluate(async (y) => {
        while (Math.abs(scrollY - y) > 1) {
          const before = scrollY;
          scrollTo({ top: scrollY + Math.sign(y - scrollY) * Math.min(120, Math.abs(y - scrollY)), behavior: "instant" }); // instant: pages with scroll-behavior: smooth would otherwise stall the loop
          await new Promise(requestAnimationFrame);
          if (scrollY === before) break; // page end
        }
      }, y);
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(out, `${w}-at-${String(p).replace(".", "_")}.png`) });
    }
    await page.close();
  }
} finally {
  await browser.close();
}
console.log(`frames -> ${out}`);
if (errors.length) { console.log("console errors:\n" + errors.join("\n")); process.exitCode = 1; }
