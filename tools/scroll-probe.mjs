// Scroll behaviour probe: how a page scrolls, down AND back up, with what stack.
// Usage: node tools/scroll-probe.mjs <url> --out <dir> [--steps 14] [--widths 1440,390]
// Writes <dir>/scroll.json and <dir>/sheet-<w>.jpg (row 1: frames scrolling down; row 2: the same positions
// scrolling back up). Frames go to <dir>/f/ (gitignored). Evidence for references/scroll/*.
// Everything here is observed in the browser; nothing reads minified bundles.
import { chromium } from "playwright";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
const url = args.find((a) => /^https?:/.test(a));
const out = opt("out", "");
const STEPS = Number(opt("steps", "14"));
const widths = opt("widths", "1440,390").split(",").map(Number);
if (!url || !out) { console.error("usage: scroll-probe.mjs <url> --out <dir> [--steps 14] [--widths 1440,390]"); process.exit(2); }
const SETTLE = 650;

// Injected before page scripts: frame pacing and long animation frames while recording, plus CLS.
const instrument = () => {
  const m = (window.__sp = { rec: false, frames: [], loaf: [], cls: 0 });
  let last = 0;
  const tick = (t) => { if (m.rec && last) m.frames.push(t - last); last = t; requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => m.rec && m.loaf.push(Math.round(e.duration)))).observe({ type: "long-animation-frame" }); } catch {}
  try { new PerformanceObserver((l) => l.getEntries().forEach((e) => { if (!e.hadRecentInput) m.cls += e.value; })).observe({ type: "layout-shift", buffered: true }); } catch {}
};

// Runs in the page after load: what the stack and the CSS say.
const detect = () => {
  const g = window.gsap, ST = window.ScrollTrigger || g?.core?.globals?.()?.ScrollTrigger;
  const triggers = ST?.getAll?.() ?? [];
  let cssTimeline = 0, cssSheetsBlocked = 0;
  for (const s of document.styleSheets) {
    try { for (const r of s.cssRules) if (/animation-timeline|view-timeline|scroll-timeline/.test(r.cssText)) cssTimeline++; } catch { cssSheetsBlocked++; }
  }
  const all = [...document.querySelectorAll("body *")];
  const cs = (e) => getComputedStyle(e);
  const sticky = all.filter((e) => cs(e).position === "sticky").length;
  const snap = all.filter((e) => cs(e).scrollSnapType !== "none").length + (cs(document.documentElement).scrollSnapType !== "none" ? 1 : 0);
  const html = document.documentElement, body = document.body;
  const canvases = [...document.querySelectorAll("canvas")].filter((c) => c.width * c.height > 40000);
  return {
    gsap: g?.version ?? null,
    scrollTrigger: !!ST, triggers: triggers.length, pins: triggers.filter((t) => t.pin).length,
    scrubbed: triggers.filter((t) => t.vars?.scrub).length, pinSpacers: document.querySelectorAll(".pin-spacer").length,
    lenis: html.classList.contains("lenis") || !!window.lenis || !!document.querySelector(".lenis"),
    locomotive: html.classList.contains("has-scroll-smooth") || !!document.querySelector("[data-scroll-container]"),
    three: !!window.THREE || !!window.__THREE__, bigCanvases: canvases.length,
    cssScrollTimelineRules: cssTimeline, crossOriginSheets: cssSheetsBlocked, sticky, scrollSnap: snap,
    clipPathEls: all.filter((e) => cs(e).clipPath !== "none").length,
    videos: document.querySelectorAll("video").length,
    framework: window.__NEXT_DATA__ || document.querySelector("#__next") ? "Next.js" : window.__NUXT__ ? "Nuxt" : html.dataset.wfSite ? "Webflow" : document.querySelector("[data-astro-cid]") || document.querySelector("astro-island") ? "Astro" : null,
    bodyOverflowHidden: cs(body).overflowY === "hidden" || cs(html).overflowY === "hidden",
    scrollHeight: html.scrollHeight, vh: innerHeight,
  };
};

const pct = (a, p) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return Math.round(s[Math.min(s.length - 1, Math.floor(p * s.length))] * 10) / 10; };

async function acceptCookies(page) {
  for (const re of [/^(accept|accept all|allow all|agree|i agree|ok|got it|accepter|tout accepter|akzeptieren)$/i]) {
    const b = page.getByRole("button", { name: re }).first();
    if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 2000 }).catch(() => {}); return true; }
  }
  return false;
}

async function wheelTo(page, target) {
  // Wheel like a user (smooth-scroll libraries only listen to wheel), then check where we landed.
  for (let i = 0; i < 6; i++) {
    const y = await page.evaluate(() => scrollY);
    const d = target - y;
    if (Math.abs(d) < 40) break;
    const chunk = Math.sign(d) * Math.min(Math.abs(d), 600);
    for (let k = 0; k < 3; k++) { await page.mouse.wheel(0, chunk / 3); await page.waitForTimeout(60); }
    await page.waitForTimeout(250);
  }
  await page.waitForTimeout(SETTLE);
}

async function probe(browser, width) {
  const phone = width < 768;
  const ctx = await browser.newContext({ viewport: { width, height: phone ? 844 : 900 }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
  await ctx.addInitScript(instrument);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
  const t0 = Date.now();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2500);
  const cookies = await acceptCookies(page);
  const stack = await page.evaluate(detect);
  await page.mouse.move(width / 2, (phone ? 844 : 900) / 2);

  // Native scroll? A wheel that moves content but not scrollY means a virtual (hijacked) scroller.
  const y0 = await page.evaluate(() => scrollY);
  await page.mouse.wheel(0, 400); await page.waitForTimeout(900);
  const wheelMoved = (await page.evaluate(() => scrollY)) - y0;
  await page.keyboard.press("PageDown"); await page.waitForTimeout(900);
  const keyMoved = (await page.evaluate(() => scrollY)) - y0 - wheelMoved;
  await page.evaluate(() => scrollTo(0, 0)); await page.mouse.wheel(0, -2000); await page.waitForTimeout(1200);

  const total = Math.max(0, (await page.evaluate(() => document.documentElement.scrollHeight)) - (phone ? 844 : 900));
  const targets = Array.from({ length: STEPS }, (_, i) => Math.round((total * i) / (STEPS - 1)));
  const dir = path.join(out, "f"); await mkdir(dir, { recursive: true });
  const shoot = (tag, i) => page.screenshot({ path: path.join(dir, `${tag}-${width}-${String(i).padStart(2, "0")}.jpg`), type: "jpeg", quality: 55 });
  await page.evaluate(() => { __sp.rec = true; });
  const landed = { down: [], up: [] };
  for (let i = 0; i < targets.length; i++) { await wheelTo(page, targets[i]); landed.down.push(await page.evaluate(() => Math.round(scrollY))); await shoot("down", i); }
  for (let i = targets.length - 1; i >= 0; i--) { await wheelTo(page, targets[i]); landed.up[i] = await page.evaluate(() => Math.round(scrollY)); await shoot("up", i); }
  const m = await page.evaluate(() => { __sp.rec = false; return { frames: __sp.frames, loaf: __sp.loaf, cls: __sp.cls }; });
  const overflowX = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await ctx.close();
  return {
    width, loadMs: Date.now() - t0, cookies, stack, wheelMoved, keyMoved, total, viewports: Math.round((total / (phone ? 844 : 900)) * 10) / 10,
    landed, overflowX, cls: Math.round(m.cls * 1000) / 1000, p50: pct(m.frames, 0.5), p95: pct(m.frames, 0.95),
    framesOver50: m.frames.filter((f) => f > 50).length, loafMax: Math.max(0, ...m.loaf), errors: errors.slice(0, 5),
  };
}

// Down/up difference per position (0 = identical frame on the way back) and the contact sheet, drawn in a page.
async function sheets(browser, runs) {
  const page = await browser.newPage({ viewport: { width: 1800, height: 600 } });
  for (const r of runs) {
    const w = r.width, n = STEPS, phone = w < 768;
    // data: URIs, not file:// paths: file images taint the canvas and block getImageData
    const src = {};
    for (const tag of ["down", "up"]) for (let i = 0; i < n; i++) src[tag + i] = "data:image/jpeg;base64," + (await readFile(path.join(out, "f", `${tag}-${w}-${String(i).padStart(2, "0")}.jpg`))).toString("base64");
    const html = `<body style="margin:0;background:#1b1b1b;font:12px sans-serif;color:#ddd">
      ${["down", "up"].map((tag) => `<div style="display:grid;grid-template-columns:40px repeat(${n},1fr);gap:3px;padding:3px">
        <b style="writing-mode:vertical-rl">${tag}</b>${Array.from({ length: n }, (_, i) => `<img src="${src[tag + i]}" style="width:100%">`).join("")}</div>`).join("")}</body>`;
    await page.setViewportSize({ width: phone ? 1400 : 2400, height: 400 });
    await page.setContent(html);
    await page.waitForTimeout(600);
    r.diff = await page.evaluate(async (n) => {
      const imgs = [...document.images]; const c = document.createElement("canvas"); c.width = 48; c.height = 32; const x = c.getContext("2d", { willReadFrequently: true });
      const px = (im) => { x.drawImage(im, 0, 0, 48, 32); return x.getImageData(0, 0, 48, 32).data; };
      return Array.from({ length: n }, (_, i) => { const a = px(imgs[i]), b = px(imgs[n + i]); let s = 0; for (let k = 0; k < a.length; k += 4) s += Math.abs(a[k] - b[k]) + Math.abs(a[k + 1] - b[k + 1]) + Math.abs(a[k + 2] - b[k + 2]); return Math.round(s / (a.length / 4) / 7.65); });
    }, n); // 0-100: mean RGB difference of 48x32 thumbnails, as a percentage of the maximum
    await page.screenshot({ path: path.join(out, `sheet-${w}.jpg`), type: "jpeg", quality: 70, fullPage: true });
  }
  await page.close();
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
const runs = [];
try {
  for (const w of widths) {
    try { runs.push(await probe(browser, w)); } catch (e) { runs.push({ width: w, failed: e.message.slice(0, 200) }); }
  }
  await sheets(browser, runs.filter((r) => !r.failed));
} finally { await browser.close(); }
await writeFile(path.join(out, "scroll.json"), JSON.stringify({ url, probed: new Date().toISOString(), steps: STEPS, runs }, null, 2));
for (const r of runs) {
  if (r.failed) { console.log(`${r.width}: FAILED ${r.failed}`); continue; }
  const s = r.stack;
  console.log(`${r.width}: ${r.viewports} vh · ${s.framework ?? "?"} · gsap ${s.gsap ?? "-"} ST ${s.triggers}/${s.pins}pin/${s.scrubbed}scrub · lenis ${s.lenis} loco ${s.locomotive} · css-tl ${s.cssScrollTimelineRules} · sticky ${s.sticky} snap ${s.scrollSnap} · canvas ${s.bigCanvases} video ${s.videos} · wheel ${r.wheelMoved}px key ${r.keyMoved}px · p95 ${r.p95} >50ms ${r.framesOver50} loaf ${r.loafMax} · CLS ${r.cls} · overflowX ${r.overflowX} · diff ${r.diff?.join(",")} · errors ${r.errors.length}`);
}
