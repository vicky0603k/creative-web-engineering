// Line-mask reveal: SplitText (GSAP 3.13+ API: mask + autoSplit + onSplit, verified via Context7).
const mm = gsap.matchMedia();

mm.add("(prefers-reduced-motion: no-preference)", () => {
  document.querySelectorAll("[data-split]").forEach((el) => {
    const onScroll = el.dataset.split === "scroll";
    const isLead = el.tagName === "P";
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true, // re-split after font load / width change
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        // Returned tween is reverted + time-synced by SplitText on every re-split.
        return gsap.from(self.lines, {
          yPercent: 110,
          duration: isLead ? 0.9 : 1.15,
          ease: "expo.out",
          stagger: 0.08,
          delay: onScroll ? 0 : isLead ? 0.55 : 0.15,
          scrollTrigger: onScroll ? { trigger: el, start: "top 82%", once: true } : undefined,
        });
      },
    });
  });
});
