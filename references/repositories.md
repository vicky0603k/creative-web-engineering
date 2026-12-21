# Repositories inspected

Cloned shallow into `_vendor/` (gitignored, never executed except the two GOATED audit scripts after reading them).
Metadata from the GitHub API on 2026-12-18. "Inspected" = README + source files actually read.

| Repo | Stars | Last push | Licence | Inspected | Verdict |
|---|---|---|---|---|---|
| flash-hero/GOATED-UI-SKILL | 26 | 2026-09-30 | MIT | README, SKILL.md (260 lines, all), reference index, both audit scripts | **Adopt.** 29k lines of version-pinned recipes; best-in-class judgement rules. Install as plugin. Its `motion-audit.mjs` + `contact-sheet.mjs` copied to `tools/vendor/goated-ui/` (MIT, unmodified). Its pin-CLS claim reproduced in our lab. Low star count = single-maintainer risk; we keep our own measured layer on top. |
| greensock/gsap-skills | 20,118 | 2026-07-29 | MIT | README, skill list, gsap-performance, refreshPriority sections | **Adopt** (official). 8 skills, 1,854 lines. GOATED says its `refreshPriority` ordering text is backwards; not verified by us yet. |
| darkroomengineering/lenis | 17,887 | 2026-12-18 | MIT | README GSAP section (via Context7), dist build | **Use when smooth scroll is wanted.** 1.3.31 vendored in lab; ticker sync pattern tested. |
| notsointresting/frontend-inspo-mcp | 13 | 2026-12-16 | MIT | README, sources list, deps (MCP SDK, cheerio, zod) | **Optional.** Scrapes 89 sources; overlaps the 21st.dev MCP already installed. |
| Z4YT0N/awwwards-collection | 39 | 2026-10-01 | **none** | README, folder structure, file types | **Study only, never copy.** 173 cloned sites/tutorials, no licence, many clones of other brands' sites. |
| pmndrs/react-three-fiber | 34,491 | 2026-12-08 | MIT | metadata only | Pending: only when a concept needs 3D. |
| pmndrs/drei | 10,295 | 2026-12-08 | MIT | metadata only | Pending, with R3F. |
| DavidHDev/react-bits | 54,486 | 2026-12-18 | NOASSERTION (custom) | metadata only | Read licence text before any commercial use. |
| magicuidesign/magicui | 24,290 | 2026-12-15 | MIT | metadata only | Pending; SaaS aesthetics, low fit for luxury property. |
| ibelick/motion-primitives | 7,230 | 2026-09-28 | MIT | metadata only | Pending; React + Motion primitives. |

## Install (run yourself in an interactive Claude Code session)

```
/plugin marketplace add flash-hero/GOATED-UI-SKILL
/plugin install goated-ui@goated-ui-skill
/plugin marketplace add greensock/gsap-skills
```
