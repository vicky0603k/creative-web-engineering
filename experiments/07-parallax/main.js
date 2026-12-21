// Fallback only: browsers without scroll-driven animations (e.g. Firefox before 159) get the same drift via GSAP.
// Where CSS supports it, this script does nothing and the effect runs off the main thread.
if (!CSS.supports("animation-timeline: view()")) {
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.utils.toArray(".par").forEach((frame) => {
      gsap.fromTo(frame.querySelector("img"), { yPercent: -16.66 }, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  });
}
