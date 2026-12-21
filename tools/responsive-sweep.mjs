#!/usr/bin/env node
// Responsive sweep: every page at every width, checking what breaks on real screen sizes.
// Usage: node tools/responsive-sweep.mjs <base-url> <slug>[,<slug>...] --out <dir> [--widths 320x568,...]
//   slug "." = the base URL itself (a single-page project)
// Per page and width: horizontal overflow, visible text under 12 px, touch targets under 44 px
// (phones/tablets only), first-viewport screenshot. Scrolls the page once so lazy content renders.
// Writes <out>/SWEEP.md and exits 1 when any check fails.
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const [base, slugArg] = process.argv.slice(2);
const opt = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
if (!base || !slugArg) { console.error("usage: responsive-sweep.mjs <base-url> <slug,...> --out <dir> [--widths]"); process.exit(2); }
const out = opt("out", "sweep");
// Portrait phones, tablet, laptops/desktops, then two phone-landscape sizes (WxH).
const SIZES = opt("widths", "320x568,360x800,375x667,390x844,393x852,414x896,430x932,768x1024,1024x768,1280x800,1440x900,1920x1080,844x390,932x430")
  .split(",").map((s) => { const [w, h] = s.split("x").map(Number); return { w, h: h || 900 }; });
const MIN_TEXT = 12;
const MIN_TARGET = 44;

const browser = await chromium.launch();
const rows = [];
let failed = false;
try {
  for (const slug of slugArg.split(",")) {
    for (const { w, h } of SIZES) {
      const touch = Math.min(w, h) < 800; // phones and portrait tablets, incl. landscape phones
      const page = await browser.newPage({ viewport: { width: w, height: h }, isMobile: touch, hasTouch: touch });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(slug === "." ? `${base}/` : `${base}/${slug}`, { waitUntil: "load" });
      await page.waitForTimeout(500);
      const dir = path.join(out, slug === "." ? "root" : slug.replace(/[^a-z0-9-]+/gi, "_"));
      await mkdir(dir, { recursive: true });
      await page.screenshot({ path: path.join(dir, `${w}x${h}.png`) });
      // Walk the page so scroll-revealed content and lazy images are measured in their final state.
      await page.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.8) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); } scrollTo({ top: 0, behavior: "instant" }); });
      await page.waitForTimeout(300);
      const r = await page.evaluate(([MIN_TEXT, MIN_TARGET, touch]) => {
        const visible = (el) => { const s = getComputedStyle(el); const b = el.getBoundingClientRect(); return s.visibility !== "hidden" && s.display !== "none" && +s.opacity > 0.05 && b.width > 0 && b.height > 0; };
        const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const small = new Set();
        for (const el of document.querySelectorAll("body *")) {
          if (el.closest(".lab-bar")) continue; // lab chrome, not part of the experiment
          const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (own && visible(el) && parseFloat(getComputedStyle(el).fontSize) < MIN_TEXT) small.add(`${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : ""} ${parseFloat(getComputedStyle(el).fontSize)}px`);
        }
        const tiny = [];
        if (touch) for (const el of document.querySelectorAll("a[href], button, input, select, textarea, summary, [role=button]")) {
          if (el.closest(".lab-bar") || !visible(el)) continue;
          const b = el.getBoundingClientRect();
          if (b.height < MIN_TARGET || b.width < MIN_TARGET) tiny.push(`${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 18)}" ${Math.round(b.width)}x${Math.round(b.height)}`);
        }
        return { overflow, small: [...small].slice(0, 4), tiny: tiny.slice(0, 4), tinyCount: tiny.length };
      }, [MIN_TEXT, MIN_TARGET, touch]);
      const ok = r.overflow <= 0 && !r.small.length && !r.tinyCount && !errors.length;
      if (!ok) failed = true;
      rows.push({ slug, size: `${w}x${h}`, ok, ...r, errors });
      await page.close();
    }
    console.log(`${rows.filter((x) => x.slug === slug).every((x) => x.ok) ? "PASS" : "FAIL"} ${slug}`);
  }
} finally {
  await browser.close();
}

const md = ["# Responsive sweep", "", `Run: ${new Date().toISOString()} · Chromium · touch emulation below 800 px short side. Checks: horizontal overflow, text < ${MIN_TEXT}px, touch targets < ${MIN_TARGET}px, page errors.`, ""];
for (const slug of [...new Set(rows.map((r) => r.slug))]) {
  const mine = rows.filter((r) => r.slug === slug);
  const bad = mine.filter((r) => !r.ok);
  md.push(`## ${bad.length ? "FAIL" : "PASS"} · ${slug}`, "");
  if (!bad.length) { md.push(`All ${mine.length} sizes clean.`, ""); continue; }
  for (const r of bad) {
    const why = [r.overflow > 0 && `overflow ${r.overflow}px`, r.small.length && `small text: ${r.small.join("; ")}`, r.tinyCount && `${r.tinyCount} small targets: ${r.tiny.join("; ")}`, r.errors.length && `errors: ${r.errors.join("; ")}`].filter(Boolean);
    md.push(`- ${r.size}: ${why.join(" · ")}`);
  }
  md.push("");
}
await writeFile(path.join(out, "SWEEP.md"), md.join("\n"));
console.log(`report -> ${path.join(out, "SWEEP.md")}`);
process.exitCode = failed ? 1 : 0;
