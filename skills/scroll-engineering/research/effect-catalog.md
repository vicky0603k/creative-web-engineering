# Scroll effect catalog (54 effects)

Status:
- **Lab NN**: a working page in `experiments/NN-*`.
- **Hero hNN**: a working page in `experiments/heroes/`.
- **Seen**: observed on a probed site only, not built here.
- **Not built**: known technique, no page yet.

"Phone" is the decision made in the lab (keep / adapt / replace / disable) where a page exists.

## Section transitions (10)
| # | Effect | Status | Phone |
|---|---|---|---|
| 1 | Curtain parts from the centre | Lab 23 | adapt (top/bottom) |
| 2 | Split screen opens to full bleed | Lab 32 | adapt |
| 3 | Next section slides over the last | Lab 09 | keep |
| 4 | Section lifts to reveal the next from behind | Lab 10 | keep |
| 5 | Background colour chapters | Lab 14 | keep |
| 6 | Hero closes into a card | Lab 22 | adapt |
| 7 | Stacked sticky cards | Lab 05 | keep |
| 8 | Circle iris to the next image | Lab 24 | keep |
| 9 | Diagonal wipe between chapters | Seen (monument) | n/a |
| 10 | Fade through a solid colour | Not built (14 covers colour) | n/a |

## Image reveals and masks (9)
| # | Effect | Status | Phone |
|---|---|---|---|
| 11 | Inset clip reveal | Lab 02 | keep |
| 12 | Gradient mask-image reveal | Lab 11 | keep (CSS) |
| 13 | Image inside SVG text | Lab 12 | adapt |
| 14 | Grey to colour grade-in | Lab 21 | keep |
| 15 | Image-to-image crossfade or wipe | Lab 13 | keep |
| 16 | Arch-shaped mask | Hero h08; seen (era-residence) | keep |
| 17 | Diagonal / polygon split | Hero h09 | adapt |
| 18 | Video inside a growing iris | Hero h03 | adapt |
| 19 | Archive black-and-white to colour, as history | Seen (zzdp); technique built in Lab 21 | keep |

## Parallax and depth (7)
| # | Effect | Status | Phone |
|---|---|---|---|
| 20 | Layer parallax | Lab 07 | keep |
| 21 | Columns in opposite directions | Lab 25 | adapt |
| 22 | 2.5D depth from one render | Lab 26 | adapt |
| 23 | Name behind the building | Hero h11 | desktop only |
| 24 | Floating image set | Hero h12 | adapt |
| 25 | Scale-out from full bleed (hero expand) | Lab 03 | adapt |
| 26 | Pointer parallax / magnetic preview | Lab 08 | replace |

## Horizontal (5)
| # | Effect | Status | Phone |
|---|---|---|---|
| 27 | Pinned horizontal gallery | Lab 04 | replace |
| 28 | Pinned story with inner reveals (containerAnimation) + snap | Lab 27 | replace (native row) |
| 29 | Native swipe story | Lab 19 | keep |
| 30 | Velocity marquee | Hero h07 | keep |
| 31 | Horizontal construction timeline | Not built (Lab 27 pattern applies) | n/a |

## Sticky and pinned storytelling (6)
| # | Effect | Status | Phone |
|---|---|---|---|
| 32 | Sticky headline swaps with images | Lab 28 | replace (captions) |
| 33 | Sticky image, captions scroll | Lab 06 | replace |
| 34 | Chapter navigation with progress | Lab 20 | adapt |
| 35 | Mobile sticky CTA bar | Lab 18 | keep |
| 36 | Progress bar plus panel counter | Lab 27 | keep |
| 37 | Full-page scroll-snap sections | Not built: scroll-jacking-adjacent; avoid | n/a |

## Typography (7)
| # | Effect | Status | Phone |
|---|---|---|---|
| 38 | Line-mask reveal | Lab 01 | keep |
| 39 | Word fill as you read | Lab 15 | keep |
| 40 | Letters assemble | Lab 29 | adapt (half travel) |
| 41 | Zoom through a word | Lab 30 | keep |
| 42 | Oversized rows in opposite directions | Lab 31 | keep |
| 43 | Variable-font weight/width shift | Hero h05 (entrance, not scroll) | keep |
| 44 | Stacked brand list crossfade | Seen (esr-bespoke) | n/a |

## Video and sequences (4)
| # | Effect | Status | Phone |
|---|---|---|---|
| 45 | Video scrubbed by scroll | Lab 17; hero h04 | keep |
| 46 | Canvas image sequence | Lab 16 | replace (83 ms at 2x DPR) |
| 47 | Sticky background video with text layers | Lab 38 | adapt |
| 48 | Story bar with auto-advance + pause | Hero h21 | keep |

## 3D and WebGL (3)
| # | Effect | Status | Phone |
|---|---|---|---|
| 49 | Massing model built and turned by scroll | Lab 36 | disable (4x p95 50 ms) |
| 50 | CSS 3D cards stand up | Lab 37 | keep |
| 51 | Shader image transition | Hero h15 | conditional |

## Real-estate storytelling (3)
| # | Effect | Status | Phone |
|---|---|---|---|
| 52 | Route drawn on a map | Lab 33; seen (neo-towers) | adapt |
| 53 | Site plan built in layers | Lab 34 | adapt |
| 54 | Floor-by-floor rise with counter | Lab 35 | keep |

**Totals:**
- 49 of 54 effects have a working page (lab or hero; #19 through lab 21's technique).
- 2 are seen only: #9 and #44.
- 3 are not built: #10, #31, #37. Number 37 is deliberately avoided.
- Cross-page View Transitions (hero h17) and Flip layout transitions are tracked in `motion-lab` and aren't counted here, because they are not scroll-driven.
