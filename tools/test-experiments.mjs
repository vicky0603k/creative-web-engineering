#!/usr/bin/env node
// Audits every lab experiment in a real browser and writes experiments/TEST-REPORT.md.
// Usage: npm run test:lab [-- 03-hero-expand]          (optional slug filter, comma-separated for several)
//        npm run test:lab -- --set heroes [h01-curtain] (the hero playground in experiments/heroes)
// Per page: GOATED motion-audit (wheel scroll, CLS + shifting nodes, frame pacing, overflow,
// never-visible content, console errors; normal + reduced motion; 1440 + 390) and a contact sheet.
import { spawn, spawnSync } from "node:child_process";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const served = path.join(root, "experiments"); // always serve experiments/ so heroes can reach shared/, vendor/, assets/
const args = process.argv.slice(2);
const setIdx = args.indexOf("--set");
const set = setIdx > -1 ? args[setIdx + 1] : "";
const lab = path.join(served, set);
const audit = path.join(root, "tools/vendor/goated-ui/motion-audit.mjs");
const sheet = path.join(root, "tools/vendor/goated-ui/contact-sheet.mjs");
const PORT = 5191;
const EXTRA = { "04-horizontal-gallery": ["?lenis=1"] }; // smooth-scroll regression check on the most scroll-sensitive page
const only = args.find((a, i) => !a.startsWith("--") && !(setIdx > -1 && i === setIdx + 1));
const wanted = only ? new Set(only.split(",")) : null;

const catalog = JSON.parse(await readFile(path.join(lab, "catalog.json"), "utf8"));
const server = spawn(process.execPath, [path.join(root, "tools/serve.mjs"), served, String(PORT)], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 800));

const rows = [];
try {
  for (const item of catalog.filter((x) => !wanted || wanted.has(x.slug))) {
    for (const v of ["", ...(item.variants ?? []), ...(EXTRA[item.slug] ?? [])]) {
      const tag = v ? v.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "") : "default";
      const out = path.join(lab, item.slug, "audit", tag);
      const url = `http://localhost:${PORT}/${set ? `${set}/` : ""}${item.slug}/${v}`;
      const run = spawnSync(process.execPath, [audit, url, "--out", out, "--widths", "1440,390", "--steps", "12"], { cwd: root, encoding: "utf8", timeout: 300000 });
      for (const w of ["1440", "390"]) spawnSync(process.execPath, [sheet, out, "--match", `motion-${w}-scroll`], { cwd: root });
      const lines = (run.stdout ?? "").split("\n");
      const metrics = lines.filter((l) => / @\d+: p95 frame/.test(l)).map((l) => l.trim());
      const problems = lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
      rows.push({ slug: item.slug, variant: v || "(default)", ok: run.status === 0, metrics, problems, err: run.status === null ? "timeout" : "" });
      console.log(`${run.status === 0 ? "PASS" : "FAIL"} ${item.slug} ${v}`);
    }
  }
} finally {
  server.kill();
}

const md = [
  "# Lab test report",
  "",
  `Run: ${new Date().toISOString()} · Chromium (Playwright) · headless numbers are for before/after comparison, not field data.`,
  "Each page: wheel-scrolled at 1440x900 and 390x844, normal and prefers-reduced-motion.",
  "",
  ...rows.flatMap((r) => [
    `## ${r.ok ? "PASS" : "FAIL"} · ${r.slug} ${r.variant}`,
    "",
    ...r.metrics.map((m) => `- ${m}`),
    ...(r.problems.length ? ["", "Problems:", ...r.problems.map((p) => `- ${p}`)] : []),
    ...(r.err ? [`- ${r.err}`] : []),
    "",
  ]),
];
await writeFile(path.join(lab, only ? `TEST-REPORT-${only.length > 40 ? "batch" : only}.md` : "TEST-REPORT.md"), md.join("\n"));
process.exitCode = rows.every((r) => r.ok) ? 0 : 1;
