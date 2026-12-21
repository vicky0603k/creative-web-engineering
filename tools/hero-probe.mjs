#!/usr/bin/env node
// Hero probe: what a site's first viewport is and how it arrives.
// Usage: node tools/hero-probe.mjs <url> --out references/heroes/<name> [--until 7000]
// Per width (1440x900 desktop, 390x844 phone): timed first-viewport frames from navigation (the entrance
// choreography), then hero.json with LCP element + time, hero media, h1 type, nav, visible CTAs, libraries.
// Frame times are wall-clock from navigation start; a screenshot takes ~100-300 ms, so read them as approximate.
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const url = process.argv[2];
const opt = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > -1 ? process.argv[i + 1] : d; };
if (!/^https?:\/\//.test(url ?? "")) { console.error("usage: hero-probe.mjs <url> --out <dir> [--until ms]"); process.exit(2); }
const out = path.resolve(opt("out", `hero-${new URL(url).hostname}`));
const UNTIL = Number(opt("until", "7000"));
const SHOTS = [300, 700, 1200, 1800, 2600, 3600, 5000, 7000, 9000].filter((t) => t <= UNTIL);

// Runs in the page after the entrance: describes the first viewport.
function describe() {
  const vh = innerHeight, vw = innerWidth;
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw && r.width > 0 && r.height > 0; };
  const visible = (el) => { const s = getComputedStyle(el); return s.visibility !== "hidden" && s.display !== "none" && Number(s.opacity) > 0.05; };
  const area = (el) => { const r = el.getBoundingClientRect(); return Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)); };
  const media = [...document.querySelectorAll("img,video,canvas,iframe")].filter(inView)
    .map((el) => ({ tag: el.tagName.toLowerCase(), cover: Math.round((area(el) / (vw * vh)) * 100), src: (el.currentSrc || el.src || "").slice(0, 160), natural: el.naturalWidth ? `${el.naturalWidth}x${el.naturalHeight}` : el.videoWidth ? `${el.videoWidth}x${el.videoHeight}` : el.width ? `${el.width}x${el.height}` : "", shown: `${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)}`, fit: getComputedStyle(el).objectFit, pos: getComputedStyle(el).objectPosition, autoplay: el.autoplay ?? undefined, preload: el.preload ?? undefined, poster: el.poster ? el.poster.slice(0, 120) : undefined }))
    .sort((a, b) => b.cover - a.cover).slice(0, 6);
  const bgs = [...document.querySelectorAll("body *")].filter((el) => inView(el) && getComputedStyle(el).backgroundImage.includes("url(") && area(el) > vw * vh * 0.3)
    .map((el) => ({ el: el.tagName.toLowerCase() + (typeof el.className === "string" && el.className ? "." + el.className.split(" ")[0] : ""), bg: getComputedStyle(el).backgroundImage.slice(0, 140), size: getComputedStyle(el).backgroundSize })).slice(0, 3);
  const h = document.querySelector("h1") ?? [...document.querySelectorAll("h2")].find(inView);
  const hs = h && getComputedStyle(h);
  const ctas = [...document.querySelectorAll("a,button")].filter((el) => inView(el) && visible(el) && el.textContent.trim().length > 1 && el.textContent.trim().length < 40)
    .map((el) => el.textContent.trim().replace(/\s+/g, " ")).slice(0, 14);
  const firstText = [...document.querySelectorAll("h1,h2,h3,p,span,a,button,li")].filter((el) => inView(el) && visible(el) && el.children.length === 0 && el.textContent.trim())
    .map((el) => el.textContent.trim().replace(/\s+/g, " ")).filter((t, i, a) => a.indexOf(t) === i).slice(0, 24);
  const scripts = [...document.scripts].map((s) => s.src).join(" ");
  const libs = {
    gsap: !!window.gsap || /gsap/i.test(scripts), scrollTrigger: !!window.ScrollTrigger, lenis: !!window.lenis || !!document.querySelector("html.lenis") || /lenis/i.test(scripts),
    three: !!window.THREE || !!window.__THREE__, webglCanvases: [...document.querySelectorAll("canvas")].filter((c) => { try { return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }).length,
    next: !!window.__NEXT_DATA__ || !!document.querySelector("#__next, script[src*='/_next/']"), nuxt: !!window.__NUXT__, webflow: !!document.documentElement.dataset.wfPage, framer: !!document.querySelector("[data-framer-name], #__framer-badge-container"),
    swiper: !!window.Swiper || !!document.querySelector(".swiper"), barba: !!window.barba || !!document.querySelector("[data-barba]"),
  };
  return {
    viewport: `${vw}x${vh}`, title: document.title,
    h1: h ? { text: h.textContent.trim().replace(/\s+/g, " ").slice(0, 140), font: `${hs.fontFamily.split(",")[0]} ${hs.fontWeight} ${hs.fontSize}/${hs.lineHeight} ls:${hs.letterSpacing} ${hs.textTransform}`, color: hs.color, top: Math.round(h.getBoundingClientRect().top), inView: inView(h) } : null,
    media, bgs, ctas, firstText, libs,
    nav: [...document.querySelectorAll("header a, nav a")].filter(inView).map((a) => a.textContent.trim()).filter(Boolean).slice(0, 12),
    pageScreens: +(document.documentElement.scrollHeight / vh).toFixed(1),
    scrollLocked: ["hidden", "clip"].includes(getComputedStyle(document.documentElement).overflowY) || ["hidden", "clip"].includes(getComputedStyle(document.body).overflowY),
  };
}

const browser = await chromium.launch();
const report = { url, probed: new Date().toISOString(), widths: {} };
try {
  await mkdir(out, { recursive: true });
  for (const [w, h, phone] of [[1440, 900, false], [390, 844, true]]) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone,
      userAgent: phone ? "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1" : undefined });
    await ctx.addInitScript(() => {
      window.__lcp = null; window.__cls = 0;
      new PerformanceObserver((l) => { for (const e of l.getEntries()) { const el = e.element; window.__lcp = { t: Math.round(e.startTime), size: e.size, el: el ? el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/)[0] : "") : null, url: (e.url || "").slice(0, 140) }; } }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message.slice(0, 160)));
    const t0 = Date.now();
    const frames = [];
    try { await page.goto(url, { waitUntil: "commit", timeout: 45000 }); } catch (e) { report.widths[w] = { error: e.message.slice(0, 200) }; await ctx.close(); continue; }
    for (const t of SHOTS) {
      const wait = t - (Date.now() - t0);
      if (wait > 0) await page.waitForTimeout(wait);
      const at = Date.now() - t0;
      try { await page.screenshot({ path: path.join(out, `f-${w}-${String(at).padStart(5, "0")}.png`), timeout: 8000 }); frames.push(at); } catch { /* still blank or navigating */ }
    }
    await page.waitForLoadState("load", { timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(out, `hero-${w}.png`) });
    const info = await page.evaluate(describe).catch((e) => ({ error: e.message }));
    // Upscale factor of each hero <img>: device px the box needs per file pixel. naturalWidth is density-corrected
    // for srcset w-descriptors, so reload currentSrc bare to get the file's real size. > 1.0 = stretched.
    const upscale = await page.evaluate(async () => {
      const imgs = [...document.querySelectorAll("img")].filter((el) => { const r = el.getBoundingClientRect(); return r.width * r.height > innerWidth * innerHeight * 0.25 && r.top < innerHeight; });
      return Promise.all(imgs.map(async (el) => {
        const probe = new Image(); probe.src = el.currentSrc; await probe.decode().catch(() => {});
        const r = el.getBoundingClientRect(), fit = getComputedStyle(el).objectFit;
        const s = fit === "cover" ? Math.max(r.width / probe.naturalWidth, r.height / probe.naturalHeight) : fit === "contain" ? Math.min(r.width / probe.naturalWidth, r.height / probe.naturalHeight) : r.width / probe.naturalWidth;
        return { src: el.currentSrc.split("/").pop(), file: `${probe.naturalWidth}x${probe.naturalHeight}`, upscale: +(s * devicePixelRatio).toFixed(2) };
      }));
    }).catch(() => []);
    if (info && !info.error) info.upscale = upscale;
    const vitals = await page.evaluate(() => ({ lcp: window.__lcp, cls: +window.__cls.toFixed(3) }));
    report.widths[w] = { ...info, ...vitals, frames, errors: errors.slice(0, 5) };
    await ctx.close();
  }
} finally {
  await browser.close();
}
await writeFile(path.join(out, "hero.json"), JSON.stringify(report, null, 2));
for (const [w, r] of Object.entries(report.widths)) console.log(`${w}: LCP ${r.lcp?.t ?? "?"} ms (${r.lcp?.el ?? r.error ?? "?"}) · CLS ${r.cls} · h1 "${r.h1?.text?.slice(0, 50) ?? "-"}" · ${r.media?.[0]?.tag ?? "-"} ${r.media?.[0]?.cover ?? ""}% · upscale ${(r.upscale ?? []).map((u) => `${u.src} ${u.upscale}x`).join(", ") || "-"} · errors ${r.errors?.length ?? 0} · frames ${r.frames?.length ?? 0}`);
