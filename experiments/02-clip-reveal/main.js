// Clip-path reveal on enter. clip-path is fine here: mid-size frames, short one-off tween, not scrubbed.
const MASKS = {
  up: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
  center: ["inset(0% 50% 0% 50%)", "inset(0% 0% 0% 0%)"],
  circle: ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)"],
};

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  document.querySelectorAll("[data-reveal]").forEach((fig) => {
    const [from, to] = MASKS[fig.dataset.reveal];
    const frame = fig.querySelector(".frame");
    gsap.timeline({ scrollTrigger: { trigger: fig, start: "top 80%", once: true } })
      .fromTo(frame, { clipPath: from }, { clipPath: to, duration: 1.3, ease: "expo.inOut" })
      .from(frame.querySelector("img"), { scale: 1.25, duration: 1.6, ease: "expo.out" }, 0.1)
      .from(fig.querySelector("figcaption"), { autoAlpha: 0, y: 12, duration: 0.6, ease: "power2.out" }, 0.7);
  });
});
