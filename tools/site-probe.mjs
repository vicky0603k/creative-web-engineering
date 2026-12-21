#!/usr/bin/env node
// Reference-site probe: what a site is built with and how it treats type, images and scroll.
// Usage (run from a folder that has playwright installed):
//   node tools/site-probe.mjs <url> [--out references/websites/<name>]
// Writes probe.json + desktop/mobile hero and full-page screenshots. Evidence for references/websites/*.md.
import { mkdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

const url = process.argv[2];
if (!/^https?:\/\//.test(url ?? "")) { console.error("usage: site-probe.mjs <url> [--out dir]"); process.exit(2); }
const outIdx = process.argv.indexOf("--out");
const out = path.resolve(outIdx > 0 ? process.argv[outIdx + 1] : `probe-${new URL(url).hostname}`);
const { chromium } = createRequire(path.join(process.cwd(), "x.js"))("playwright");

// Runs in the page: everything we can learn without reading minified bundles.
function inspect() {
  const cs = (el) => el && getComputedStyle(el);
  const font = (sel) => { const el = document.querySelector(sel); return el ? `${cs(el).fontFamily} ${cs(el).fontWeight} ${cs(el).fontSize}/${cs(el).lineHeight} ls:${cs(el).letterSpacing}` : null; };
  const styles = [...document.querySelectorAll("body *")].map((el) => [el, cs(el)]);
  const tag = (el) => el.tagName.toLowerCase() + (el.id ? "#" + el.id : "") + (typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "");
  const scripts = [...document.scripts].map((s) => s.src).filter(Boolean);
  const has = (re) => scripts.some((s) => re.test(s));
  const libs = {
    gsap: !!window.gsap || has(/gsap/i),
    ScrollTrigger: !!window.ScrollTrigger || has(/scrolltrigger/i),
    lenis: !!document.querySelector("html.lenis, .lenis") || has(/lenis/i),
    locomotive: !!document.querySelector("[data-scroll-container]") || has(/locomotive/i),
    swiper: !!document.querySelector(".swiper, .swiper-container") || !!window.Swiper,
    slick: !!document.querySelector(".slick-slider"),
    three: !!window.THREE || has(/three/i),
    barba: !!document.querySelector("[data-barba]"),
    aos: !!document.querySelector("[data-aos]"),
    webflow: !!document.documentElement.dataset.wfPage,
    wordpress: has(/wp-content|wp-includes/),
    elementor: !!document.querySelector(".elementor"),
    nextjs: !!document.getElementById("__next") || !!window.__NEXT_DATA__,
  };
  const imgs = [...document.images].filter((i) => i.complete && i.naturalWidth && i.getBoundingClientRect().width > 150);
  const upscaled = imgs.filter((i) => i.naturalWidth < i.getBoundingClientRect().width * devicePixelRatio * 0.9)
    .map((i) => ({ src: i.currentSrc.slice(-80), natural: i.naturalWidth, shown: Math.round(i.getBoundingClientRect().width) }));
  return {
    title: document.title,
    pageHeightVh: +(document.documentElement.scrollHeight / innerHeight).toFixed(1),
    libs,
    fonts: { h1: font("h1"), h2: font("h2"), p: font("p"), body: font("body"), nav: font("nav a, header a") },
    fontFaces: [...new Set([...document.fonts].filter((f) => f.status === "loaded").map((f) => `${f.family} ${f.weight}`))],
    headings: [...document.querySelectorAll("h1,h2")].slice(0, 20).map((h) => h.textContent.trim().replace(/\s+/g, " ").slice(0, 80)),
    sections: document.querySelectorAll("section").length,
    sticky: styles.filter(([, s]) => s.position === "sticky").map(([e]) => tag(e)).slice(0, 15),
    fixed: styles.filter(([, s]) => s.position === "fixed").map(([e]) => tag(e)).slice(0, 15),
    clipPath: styles.filter(([, s]) => s.clipPath && s.clipPath !== "none").map(([e, s]) => `${tag(e)} ${s.clipPath.slice(0, 60)}`).slice(0, 15),
    mixBlend: styles.filter(([, s]) => s.mixBlendMode !== "normal").map(([e, s]) => `${tag(e)} ${s.mixBlendMode}`).slice(0, 10),
    objectFit: [...new Set(imgs.map((i) => `${cs(i).objectFit} ${cs(i).objectPosition}`))],
    images: { count: document.images.length, lazy: document.querySelectorAll('img[loading="lazy"]').length, srcset: document.querySelectorAll("img[srcset], picture source").length, formats: [...new Set(imgs.map((i) => (i.currentSrc.match(/\.(avif|webp|jpe?g|png|gif|svg)/i) || ["?"])[0].toLowerCase()))], upscaled: upscaled.slice(0, 10) },
    videos: [...document.querySelectorAll("video")].map((v) => ({ src: (v.currentSrc || "").slice(-80), autoplay: v.autoplay, muted: v.muted, loop: v.loop, poster: !!v.poster })),
    canvas: document.querySelectorAll("canvas").length,
    iframes: [...document.querySelectorAll("iframe")].map((f) => f.src.slice(0, 80)),
    horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
    scripts: scripts.map((s) => s.replace(/\?.*$/, "").slice(-90)).slice(0, 40),
  };
}

async function run(browser, width, height, label) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message.slice(0, 150)));
  const t0 = Date.now();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  const loadMs = Date.now() - t0;
  // Hero first: after scrolling, smooth-scroll libs and popups make "back to top" unreliable.
  await page.waitForTimeout(4000); // let preloaders finish
  await page.screenshot({ path: path.join(out, `${label}-hero.png`) });
  // Real wheel input so lazy images, reveals and smooth-scroll libraries all fire.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += height * 0.6) { await page.mouse.wheel(0, height * 0.6); await page.waitForTimeout(350); }
  await page.waitForTimeout(800);
  const data = await page.evaluate(inspect);
  await page.screenshot({ path: path.join(out, `${label}-full.jpg`), fullPage: true, quality: 55 }).catch((e) => errors.push("fullpage: " + e.message.slice(0, 80)));
  await page.close();
  return { loadMs, errors, ...data };
}

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
try {
  const desktop = await run(browser, 1440, 900, "desktop");
  const mobile = await run(browser, 390, 844, "mobile");
  await writeFile(path.join(out, "probe.json"), JSON.stringify({ url, probedAt: new Date().toISOString(), desktop, mobile }, null, 2));
  console.log(`ok ${url} -> ${out}`);
} finally { await browser.close(); }
