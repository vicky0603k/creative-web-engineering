#!/usr/bin/env node
// Sets up a project folder to use the creative-web-engineering system.
// Usage: node init-lp.mjs <project-folder>
// Copies BRIEF.md (only if it doesn't exist yet) and adds the LP rules to CLAUDE.md:
// appended to an existing CLAUDE.md, never overwriting it, and skipped if already present.
import { readFile, writeFile, access, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MARKER = "<!-- creative-web-engineering:lp -->";
const tpl = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../templates/lp-project");
const target = path.resolve(process.argv[2] ?? ".");
const exists = (p) => access(p).then(() => true, () => false);

if (!(await stat(target).catch(() => null))?.isDirectory()) {
  console.error(`Not a folder: ${target}`);
  process.exit(2);
}

const rules = await readFile(path.join(tpl, "CLAUDE.md"), "utf8");
const claudeMd = path.join(target, "CLAUDE.md");
if (!(await exists(claudeMd))) {
  await writeFile(claudeMd, rules);
  console.log("created  CLAUDE.md");
} else if ((await readFile(claudeMd, "utf8")).includes(MARKER)) {
  console.log("skipped  CLAUDE.md (LP rules already there)");
} else {
  await writeFile(claudeMd, `${(await readFile(claudeMd, "utf8")).trimEnd()}\n\n${rules}`);
  console.log("appended LP rules to existing CLAUDE.md");
}

const brief = path.join(target, "BRIEF.md");
if (await exists(brief)) console.log("skipped  BRIEF.md (already exists)");
else { await writeFile(brief, await readFile(path.join(tpl, "BRIEF.md"), "utf8")); console.log("created  BRIEF.md"); }

console.log(`\nNext: fill in ${brief}, open the folder in Claude Code, and say "LP start karo".`);
