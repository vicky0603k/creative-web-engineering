#!/usr/bin/env node
// Frame-time benchmark under CPU throttling: a stand-in for a mid-range phone (not a real device).
// Usage: node tools/throttle-bench.mjs <url> [<url> ...] [--width 390] [--rate 4] [--runs 3] [--net slow4g]
// Per URL: loads, records LCP, then scrolls top->bottom in wheel-sized steps at a steady pace while
// collecting requestAnimationFrame deltas and long animation frames. Reports the median of the runs.
import { chromium } from "playwright";

const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i > -1 ? args[i + 1] : d; };
const urls = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
const width = Number(opt("width", "390"));
const rate = Number(opt("rate", "4"));
const runs = Number(opt("runs", "3"));
// Slow 4G as Lighthouse applies it with DevTools throttling: 150 ms RTT x 3.75, 1.6 Mbps x 0.9 down, 750 kbps x 0.9 up.
// CDP throughput is bytes/s.
const NETS = { slow4g: { offline: false, latency: 562.5, downloadThroughput: (1.6 * 0.9 * 1024 * 1024) / 8, uploadThroughput: (750 * 0.9 * 1024) / 8 } };
const net = opt("net", "");
if (net && !NETS[net]) { console.error(`unknown --net ${net}; known: ${Object.keys(NETS).join(", ")}`); process.exit(2); } // 2 runs proved noisy: 09 read 33 ms p95 on 2 runs, 16.8 on 4
if (!urls.length) { console.error("usage: throttle-bench.mjs <url>... [--width] [--rate] [--runs]"); process.exit(2); }

const STEP_PX = 100;    // one wheel notch
const STEP_MS = 50;     // ~2000 px/s: a brisk but realistic thumb scroll
const median = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

async function once(browser, url) {
  const phone = width < 768;
  const page = await browser.newPage({ viewport: { width, height: phone ? 844 : 900 }, deviceScaleFactor: phone ? 3 : 1, isMobile: phone, hasTouch: phone });
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate });
  if (net) { await cdp.send("Network.enable"); await cdp.send("Network.emulateNetworkConditions", NETS[net]); }
  await page.addInitScript(() => {
    window.__lcp = 0; window.__loaf = [];
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
    try { new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__loaf.push(e.duration); }).observe({ type: "long-animation-frame" }); } catch {}
  });
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const r = await page.evaluate(async ([STEP_PX, STEP_MS]) => {
    const lcp = window.__lcp; window.__loaf = [];
    const deltas = []; let last = performance.now(); let on = true;
    const tick = (t) => { deltas.push(t - last); last = t; if (on) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    const max = document.documentElement.scrollHeight - innerHeight;
    while (scrollY < max - 1) { scrollBy({ top: STEP_PX, behavior: "instant" }); await new Promise((r) => setTimeout(r, STEP_MS)); }
    await new Promise((r) => setTimeout(r, 500)); on = false;
    const d = deltas.slice(2).sort((a, b) => a - b);
    return { lcp, p50: d[Math.floor(d.length * 0.5)], p95: d[Math.floor(d.length * 0.95)], max: d[d.length - 1], janky: d.filter((x) => x > 50).length, loaf: window.__loaf.length, loafMax: Math.max(0, ...window.__loaf) };
  }, [STEP_PX, STEP_MS]);
  await page.close();
  return r;
}

const browser = await chromium.launch();
try {
  console.log(`CPU ${rate}x · ${net ? `network ${net} · ` : ""}${width}px · median of ${runs} runs · frame ms (60 fps = 16.7)`);
  console.log("p50   p95    max    >50ms  LoAF(max)    LCP    url");
  for (const url of urls) {
    const rs = [];
    for (let i = 0; i < runs; i++) rs.push(await once(browser, url));
    const m = (k) => median(rs.map((r) => r[k]));
    console.log(`${m("p50").toFixed(1).padEnd(6)}${m("p95").toFixed(1).padEnd(7)}${m("max").toFixed(0).padEnd(7)}${String(m("janky")).padEnd(7)}${`${m("loaf")}(${m("loafMax").toFixed(0)})`.padEnd(13)}${m("lcp").toFixed(0).padEnd(7)}${url}`);
  }
} finally {
  await browser.close();
}
