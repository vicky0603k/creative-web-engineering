// Sticky split storytelling (desktop): text steps scroll, the media frame stays and crossfades.
// Mobile: CSS shows each step's own inline image instead; this script only runs on wide screens.
gsap.matchMedia().add(
  { desktop: "(min-width: 900px)", motion: "(prefers-reduced-motion: no-preference)" },
  ({ conditions: { desktop, motion } }) => {
    if (!desktop) return;
    const shots = gsap.utils.toArray(".story__shot");
    const steps = gsap.utils.toArray(".story__step");
    const counter = document.querySelector(".story__count");
    let current = 0;

    const show = (i) => {
      if (i === current) return;
      gsap.to(shots[current], { autoAlpha: 0, duration: 0.6, ease: "power2.out" });
      gsap.fromTo(shots[i], { autoAlpha: 0, scale: motion ? 1.06 : 1 }, { autoAlpha: 1, scale: 1, duration: motion ? 1 : 0.4, ease: "power2.out" });
      steps.forEach((s, j) => s.classList.toggle("is-active", j === i));
      counter.textContent = String(i + 1).padStart(2, "0");
      current = i;
    };

    const story = document.querySelector(".story");
    story.classList.add("is-live");
    gsap.set(shots, { autoAlpha: 0 });
    gsap.set(shots[0], { autoAlpha: 1 });
    steps[0].classList.add("is-active");
    steps.forEach((step, i) => ScrollTrigger.create({
      trigger: step, start: "top center", end: "bottom center",
      onToggle: (self) => self.isActive && show(i),
    }));

    return () => {
      story.classList.remove("is-live");
      steps.forEach((s) => s.classList.remove("is-active"));
    };
  },
);
