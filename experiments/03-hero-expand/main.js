// Card-to-full-bleed expansion, scrubbed. transform-only (scale + radius on a small layer) so it stays cheap
// on a full-viewport surface; clip-path is deliberately not scrubbed here.
const pinMode = new URLSearchParams(location.search).get("mode") === "pin";
document.documentElement.classList.toggle("is-pin", pinMode);

const section = document.querySelector(".expand");
const stage = section.querySelector(".expand__stage");
const frame = section.querySelector(".expand__frame");

gsap.matchMedia().add(
  { motion: "(prefers-reduced-motion: no-preference)", mobile: "(max-width: 760px)" },
  ({ conditions: { motion, mobile } }) => {
    if (!motion) return; // reduced: the full-bleed image is simply there
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: pinMode
        ? { trigger: stage, start: "top top", end: "+=160%", pin: true, scrub: 0.6 }
        : { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.6 },
    });
    tl.fromTo(frame, { scale: mobile ? 0.72 : 0.5, borderRadius: mobile ? 18 : 28 }, { scale: 1, borderRadius: 0 })
      .fromTo(frame.querySelector("img"), { scale: 1.35 }, { scale: 1 }, 0)
      .fromTo(".expand__title", { autoAlpha: 0, yPercent: 40 }, { autoAlpha: 1, yPercent: 0, ease: "power2.out", duration: 0.35 }, 0.55);
  },
);
