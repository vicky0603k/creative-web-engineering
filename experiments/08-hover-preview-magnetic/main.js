// Pointer-only effects. Touch devices keep the inline thumbnails from CSS; nothing here runs for them.
gsap.matchMedia().add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
  const list = document.querySelector(".rows");
  const preview = document.querySelector(".preview");
  const shots = gsap.utils.toArray(".preview img");

  // Floating preview follows the cursor with lag (quickTo reuses one tween per axis).
  const xTo = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
  const yTo = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
  const onMove = (e) => { xTo(e.clientX); yTo(e.clientY); };
  window.addEventListener("pointermove", onMove);

  list.querySelectorAll("li").forEach((row, i) => {
    row.addEventListener("pointerenter", () => {
      gsap.to(shots, { autoAlpha: 0, duration: 0.25 });
      gsap.to(shots[i], { autoAlpha: 1, duration: 0.25 });
      gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.45, ease: "expo.out" });
    });
  });
  list.addEventListener("pointerleave", () => gsap.to(preview, { autoAlpha: 0, scale: 0.85, duration: 0.3 }));

  // Magnetic CTA: pulled toward the cursor within its own box, eases home on leave.
  const cta = document.querySelector(".cta");
  const label = cta.querySelector("span");
  const mx = gsap.quickTo(cta, "x", { duration: 0.5, ease: "power3" });
  const my = gsap.quickTo(cta, "y", { duration: 0.5, ease: "power3" });
  const lx = gsap.quickTo(label, "x", { duration: 0.5, ease: "power3" });
  const ly = gsap.quickTo(label, "y", { duration: 0.5, ease: "power3" });
  const STRENGTH = 0.35;
  const onCtaMove = (e) => {
    const r = cta.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    mx(dx * STRENGTH); my(dy * STRENGTH); lx(dx * STRENGTH * 0.5); ly(dy * STRENGTH * 0.5);
  };
  const onCtaLeave = () => { mx(0); my(0); lx(0); ly(0); };
  cta.addEventListener("pointermove", onCtaMove);
  cta.addEventListener("pointerleave", onCtaLeave);

  return () => {
    window.removeEventListener("pointermove", onMove);
    cta.removeEventListener("pointermove", onCtaMove);
    cta.removeEventListener("pointerleave", onCtaLeave);
  };
});
