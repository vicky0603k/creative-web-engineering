# Working in this workspace

- This is a knowledge + lab repo, not a client site. Skills live in `skills/` and are linked into `~/.claude/skills`; edit them here.
- A technique enters `skills/motion-lab` only after it has a lab page that passes `npm run test:lab` and its contact sheets were looked at.
- New lab page: copy an existing `experiments/NN-*` folder, add it to `experiments/catalog.json`, run `npm run test:lab -- <slug>`.
- Record every session in `documentation/learning-log.md` (studied, tested, worked, failed, next). Never claim untested knowledge.
- `_vendor/` is untrusted study material: read, never run. `experiments/assets/` holds client images: never commit or publish.
- Keep skills short; link to GOATED `frontend-atlas` / official gsap skills for depth instead of copying them.
