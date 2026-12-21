// Desktop: vertical scroll drives a horizontal track inside a sticky stage (no pin => no pin CLS).
// Mobile / reduced motion: the markup is already a native swipe carousel with scroll-snap. Nothing to undo.
const section = document.querySelector(".hgallery");
const track = section.querySelector(".hgallery__track");

gsap.matchMedia().add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
  section.classList.add("is-scrubbed");
  const distance = () => track.scrollWidth - window.innerWidth;
  // Section height = the horizontal distance + one viewport, so 1px of scroll = 1px of travel.
  const setHeight = () => { section.style.height = `${distance() + window.innerHeight}px`; };
  setHeight();
  ScrollTrigger.addEventListener("refreshInit", setHeight);

  gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
  });

  return () => { // matchMedia reverts the tween; we undo our own DOM changes
    ScrollTrigger.removeEventListener("refreshInit", setHeight);
    section.classList.remove("is-scrubbed");
    section.style.height = "";
  };
});
