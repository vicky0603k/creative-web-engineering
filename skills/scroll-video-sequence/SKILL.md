---
name: scroll-video-sequence
description: Video and image sequences with scroll - scrubbing a video's currentTime, canvas image sequences, and looping background video with text layers over a sticky stage - with encoding for scrubbing, play-only-in-view, pause controls (WCAG 2.2.2), posters, and the phone choice. Use when footage should play or scrub with scroll, or when a scroll video stutters, never loads on phones, or plays forever without a pause.
---

# Scroll video and sequences

**What:** moving footage tied to scroll: scrubbed frame by frame, or looping behind content.
**Use when:** the movement itself is the message (a drone rise, a facade at dusk); real footage exists.
**Not when:** a still image says the same; the source is low resolution for its size (lab 38's 920 px clip needs a dark scrim at 1440); autoplay with sound.

## Visual principles
- Scrubbed video moves only with the thumb: stop scrolling and the frame holds.
- Background video sits under a scrim and is never the only carrier of a fact.
- A poster frame is the first impression: choose it, don't accept frame 0.

## Lab pages
| Lab | Technique | 4x CPU p95 |
|---|---|---|
| 17 video scrub | `video.currentTime` from scroll; all-intra MP4 | 16.7 ms (16.8 at 6x CPU) |
| 16 image sequence | canvas frames | 33.4 ms at 1x DPR, **83 ms at 2x**: replaced on phones |
| 38 background video layers | sticky muted loop, text cards over it, plays only in view, pause button | `BENCH-4x-390.txt` |

## Steps (background loop, lab 38)
1. One wrapper: sticky stage, then the text layer pulled up over it (`margin-top: -100svh`), so the stage pins for exactly the text's height.
2. `<video muted loop playsinline preload="metadata" poster=… aria-hidden="true">`; set `src` per width (portrait clip on phones).
3. Play only when visible, the tab is visible and the user has not paused:
```js
const sync = () => (inView && !userPaused && !document.hidden ? video.play().catch(() => {}) : video.pause());
new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }).observe(video);
document.addEventListener("visibilitychange", sync);
```
4. The pause button lives in the **text layer** with `position: sticky; bottom: 16px`, not inside the sticky stage. A sticky stage is its own stacking context, so passing cards covered the button (found in QC).

## Responsive
Separate portrait encode for phones (`facade-scrub-m.mp4`, 720×900). Scrubbing on phones: lab 17 keeps it; image sequences are replaced.

## Accessibility
WCAG 2.2.2: a loop longer than 5 s needs a visible pause (44 px). Reduced motion: no autoplay; the poster shows until the visitor presses play.

## Performance pitfalls
- For scrubbing, encode all-intra (every frame a keyframe), or seeking stutters (lab 17).
- Canvas sequences at 2x DPR cost 83 ms frames on a throttled phone.
- `preload="metadata"`; never preload full video above the fold on phones.

## Testing
`npm run test:lab -- 17-video-scrub,38-bg-video-layers`; in Playwright, check that the button is clickable at several scroll positions (`elementFromPoint`) and that the video is paused when out of view.

## References
WCAG 2.2 SC 2.2.2. Related: `hero-engineering` (H03 video iris, H04 film scrub), `scroll-performance`.
