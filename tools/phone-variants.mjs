#!/usr/bin/env node
// Phone-sized WebP variants for every image in a folder, for srcset on phones:
//   <name>-s.webp  828 px wide, quality 72  (2x phones: 390-414 css px)
//   <name>-l.webp 1170 px wide, quality 65  (3x phones)
// Measured on the lab renders: half the bytes of the old 1280 px "-m" files (lab LCP on slow 4G was 5-8 s).
// Usage: node tools/phone-variants.mjs <folder> [--force]
//        node tools/phone-variants.mjs <folder> --portrait [--focus name=0.4,other=0.6] [--force]
//   --portrait writes <name>-p.webp: a 1:2 portrait crop for full-screen phone heroes, at the source's native
//   height (max 2340 = 844 css px at 3x incl. toolbars). A square render shown with object-fit: cover on a
//   390x844 screen needs ~1800 device px of width from its -s file (828 px): a 2.2x upscale. Measured on H01.
//   --focus: horizontal centre of the crop per file base name (0 = left, 1 = right; default 0.5).
// Needs ffmpeg with libwebp on PATH. Never upscales; skips variants that exist unless --force.
import { readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const args = process.argv.slice(2);
const dir = args[0];
const force = args.includes("--force");
if (!dir || !existsSync(dir)) { console.error("usage: phone-variants.mjs <folder> [--force] [--portrait [--focus name=0.4]]"); process.exit(2); }
const VARIANTS = [["s", 828, 72], ["l", 1170, 65]];
const SOURCE = /\.(webp|jpe?g|png)$/i;
const DERIVED = /-(s|l|m|p)\.webp$|poster/i; // never derive from a derivative
const fi = args.indexOf("--focus");
const focus = Object.fromEntries((fi > -1 ? args[fi + 1] : "").split(",").filter(Boolean).map((kv) => { const [k, v] = kv.split("="); return [k, Number(v)]; }));

if (args.includes("--portrait")) {
  for (const file of readdirSync(dir).filter((f) => SOURCE.test(f) && !DERIVED.test(f))) {
    const base = file.replace(SOURCE, "");
    const out = path.join(dir, `${base}-p.webp`);
    if (existsSync(out) && !force) continue;
    const fx = Math.min(1, Math.max(0, focus[base] ?? 0.5));
    // crop width = height / 2 (or the full width if narrower); x keeps the focus point centred, clamped to the frame.
    const cw = "min(iw\\,ih/2)";
    const crop = `crop=${cw}:ih:max(0\\,min(iw-${cw}\\,iw*${fx}-${cw}/2)):0,scale=-2:'min(2340,ih)'`;
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", path.join(dir, file), "-vf", crop, "-c:v", "libwebp", "-quality", "72", out]);
    // -ps: 828 px wide for 2x phones (390 css px = 780 device px), so they do not download the 3x file.
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", out, "-vf", "scale='min(828,iw)':-2", "-c:v", "libwebp", "-quality", "72", out.replace(/-p\.webp$/, "-ps.webp")]);
    console.log(out, `focus ${fx}`);
  }
  process.exit(0);
}

for (const file of readdirSync(dir).filter((f) => SOURCE.test(f) && !DERIVED.test(f))) {
  const base = file.replace(SOURCE, "");
  for (const [suffix, width, quality] of VARIANTS) {
    const out = path.join(dir, `${base}-${suffix}.webp`);
    if (existsSync(out) && !force) continue;
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", path.join(dir, file), "-vf", `scale='min(${width},iw)':-2`, "-c:v", "libwebp", "-quality", String(quality), out]);
    console.log(out);
  }
}
