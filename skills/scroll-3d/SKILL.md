---
name: scroll-3d
description: 3D tied to scroll without waste - a three.js massing model that builds and turns with scroll (lazy import, InstancedMesh, render only when scroll changes, DPR cap, fallback image) and CSS 3D cards that tilt upright on a view timeline (no JavaScript). When WebGL earns its place and when CSS 3D is enough. Use when a scroll section needs a model or 3D motion, or when a WebGL scroll scene janks, drains battery or shows nothing on some devices.
---

# Scroll 3D

**What:** depth that rotates or builds as you scroll: a real 3D model (WebGL) or flat elements tilted in CSS perspective.
**Use when (WebGL):** the model says something a picture cannot: how floors stack, which side faces the park, the massing.
**Use when (CSS 3D):** cards or images should arrive with weight; no model exists.
**Not when:** to show off technology; a render already answers the question; the page already runs video or other WebGL.

## Visual principles
- A massing model is honest because it is plain: no fake materials pretending to be a render.
- Turn a quarter way at most; constant spin is a screensaver.
- CSS tilt under 50°: steeper and the card is a sliver that reads as broken.

## Lab pages
| Lab | Technique | Notes |
|---|---|---|
| 36 massing model | three.js `InstancedMesh` slabs grow with progress; group turns; camera rises | three.min.mjs is 197 KB, imported when the section is a screen away; draws only in `onUpdate` |
| 37 CSS 3D cards | `rotateX(48deg) translateY(60px)` → none, `animation-timeline: view()` | no JS; flat cards without support or with reduced motion |
| hero h16 | floor picker (pointer + range) | the base for lab 36 |

## Steps (on-demand WebGL)
```js
const io = new IntersectionObserver(async ([e]) => { if (!e.isIntersecting) return; io.disconnect();
  build(await import("../vendor/three.min.mjs")); }, { rootMargin: "100% 0px" });
// in build(): renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
ScrollTrigger.create({ trigger: ".track", start: "top top", end: "bottom bottom", scrub: true,
  onUpdate: (self) => draw(self.progress) });                 // no setAnimationLoop: no idle frames
```
- Unbuilt instances get `scale(0,0,0)`. A box flattened only in y still draws its top and bottom faces; lab 36 showed ghost slabs until this was fixed.
- No `webgl2`: keep the fallback `<img>` (the render). Reduced motion: draw the finished model once.

## Responsive
Portrait: `camera.zoom = min(1, aspect / 0.9)` pulls back so the tower fits. CSS cards: smaller `perspective` (900px) in one column.

## Accessibility
The canvas is `aria-hidden`; a caption states what the model shows. Placeholder level counts are labelled as placeholders.

## Performance pitfalls
- A permanent render loop burns battery while the visitor reads: render on scroll only.
- DPR 3 phones triple the fill cost: cap at 1.5.
- Import three.js only when needed; it is the largest file in the lab.
- Measured (Mission 05): lab 36 at 4x CPU, 390 px: p95 50 ms, 4 frames over 50 ms, so phones get the still render (Hold). Desktop shows one 101-114 ms frame on the first build (import and shader compile, inferred). CSS 3D cards (lab 37) held 16.7 ms.

## Testing
`npm run test:lab -- 36-scroll-3d-tower,37-css-3d-cards`; check frames for ghost geometry, and for the fallback image with WebGL disabled.

## References
three.js docs (InstancedMesh, WebGLRenderer). MDN `animation-timeline: view()`. Related: `hero-engineering` (H15 shader, H16 floor picker), `scroll-performance`.
