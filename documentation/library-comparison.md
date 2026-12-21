# Library choice for landing pages

Rule: the lightest tool that expresses the effect. Versions as of 2026-12-18: gsap 3.15.1 (all plugins free incl. SplitText, per gsap-skills README), lenis 1.3.31.

| Need | First choice | Why | Status here |
|---|---|---|---|
| Hover/focus/press, dialogs, accordions | CSS (`transition`, `@starting-style`) | Zero JS | Known |
| In-frame parallax, progress bars, simple reveals | CSS scroll-driven animations + `@supports` fallback | Off main thread; support per GOATED: Chrome 115+, Safari 26+, Firefox 159+ (not re-verified) | **Tested** (lab 07) |
| Scroll storytelling, scrub, sticky stages, SplitText | GSAP + ScrollTrigger | Precise timelines, matchMedia cleanup | **Tested** (lab 01-06, 08) |
| Smooth scroll | Lenis on gsap.ticker, opt-in | One RAF loop; never forced | **Tested** (lab 04) |
| React UI state, layout/shared-element transitions | Motion (`motion/react`) | Layout animations, presence | Not tested |
| Route/page transitions | View Transitions API; Barba only for multi-page non-SPA | Native | Not tested |
| Carousels | Native scroll-snap first; Swiper only for complex needs | Weight | Snap tested (lab 04 mobile) |
| Designer-made vector animation | Lottie (After Effects) / Rive (interactive state machines) | Asset-driven | Not tested |
| 3D / shaders | OGL for 2D shader effects; R3F + drei for scenes | Weight; poster fallback mandatory | Not tested |
| Anime.js, React Spring, AOS, AutoAnimate | Rarely needed: GSAP/Motion cover them; AOS gives the generic fade-up look | — | Not adopted |

Never two scroll engines; never Motion and GSAP on the same element.
