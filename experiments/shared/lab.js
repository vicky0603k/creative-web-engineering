// Lab bootstrap (classic script, after gsap/ScrollTrigger/Lenis UMD builds).
// Smooth scroll is opt-in (?lenis=1) so every effect is proven on native scroll first.
(() => {
  const plugins = [window.ScrollTrigger, window.SplitText].filter(Boolean);
  gsap.registerPlugin(...plugins);

  const params = new URLSearchParams(location.search);
  const lab = (window.lab = {
    reduced: matchMedia("(prefers-reduced-motion: reduce)").matches,
    finePointer: matchMedia("(hover: hover) and (pointer: fine)").matches,
    lenis: null,
  });

  if (params.get("lenis") === "1" && !lab.reduced && window.Lenis) {
    // One RAF loop: the GSAP ticker drives Lenis (Lenis docs, verified via Context7).
    lab.lenis = new Lenis({ autoRaf: false });
    lab.lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lab.lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const bar = document.createElement("nav");
  bar.className = "lab-bar";
  bar.setAttribute("aria-label", "Lab");
  const toggle = new URL(location.href);
  toggle.searchParams.set("lenis", lab.lenis ? "0" : "1");
  bar.innerHTML = `<a href="../">← Lab</a><a href="${toggle.search}">${lab.lenis ? "Lenis: on" : "Lenis: off"}</a>`;
  document.body.prepend(bar);
})();
