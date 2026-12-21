// Stacking is CSS sticky (works with JS off). JS only adds depth: the covered card scales back and dims
// while the next card slides over it. Scrubbed, transform + opacity only.
gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  const cards = gsap.utils.toArray(".card");
  cards.slice(0, -1).forEach((card, i) => {
    const next = cards[i + 1];
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: next, start: "top bottom", end: "top 12%", scrub: true },
    })
      .to(card.querySelector(".card__inner"), { scale: 0.92 }, 0)
      .to(card.querySelector(".card__shade"), { opacity: 0.45 }, 0);
  });
});
