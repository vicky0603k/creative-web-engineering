#!/usr/bin/env node
// Phone-sized WebP variants for every image in a folder, for srcset on phones:
//   <name>-s.webp  828 px wide, quality 72  (2x phones: 390-414 css px)
//   <name>-l.webp 1170 px wide, quality 65  (3x phones)
// Measured on the lab renders: half the bytes of the old 1280 px "-m" files (lab LCP on slow 4G was 5-8 s).
// Usage: node tools/phone-variants.mjs <folder> [--force]
// Needs ffmpeg with libwebp on PATH. Never upscales; skips variants that exist unless --force.
import { readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const [dir, flag] = process.argv.slice(2);
if (!dir || !existsSync(dir)) { console.error("usage: phone-variants.mjs <folder> [--force]"); process.exit(2); }
const VARIANTS = [["s", 828, 72], ["l", 1170, 65]];
const SOURCE = /\.(webp|jpe?g|png)$/i;
const DERIVED = /-(s|l|m)\.webp$|poster/i; // never derive from a derivative

for (const file of readdirSync(dir).filter((f) => SOURCE.test(f) && !DERIVED.test(f))) {
  const base = file.replace(SOURCE, "");
  for (const [suffix, width, quality] of VARIANTS) {
    const out = path.join(dir, `${base}-${suffix}.webp`);
    if (existsSync(out) && flag !== "--force") continue;
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", path.join(dir, file), "-vf", `scale='min(${width},iw)':-2`, "-c:v", "libwebp", "-quality", String(quality), out]);
    console.log(out);
  }
}
