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
  bar.innerHTML = `<a href="../">← Lab</a><a class="lab-wide" href="${toggle.search}">${lab.lenis ? "Lenis: on" : "Lenis: off"}</a>`;
  document.body.prepend(bar);

  // Prev / next / source from the catalog (sorted by slug, as source.html does). Lab-only chrome: on failure the bar keeps its two links.
  const slug = location.pathname.split("/").filter(Boolean).pop();
  fetch("../catalog.json")
    .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then((items) => {
      const slugs = items.map((it) => it.slug).sort();
      const i = slugs.indexOf(slug);
      if (i < 0) return;
      const link = (href, text, label) => { const a = document.createElement("a"); a.href = href; a.textContent = text; if (label) a.setAttribute("aria-label", label); return a; };
      if (i > 0) bar.append(link(`../${slugs[i - 1]}/`, "←", `Previous: ${slugs[i - 1]}`));
      if (i < slugs.length - 1) bar.append(link(`../${slugs[i + 1]}/`, "→", `Next: ${slugs[i + 1]}`));
      const src = link(`../source.html?f=${encodeURIComponent(slug)}`, "Source");
      src.className = "lab-wide";
      bar.append(src);
    })
    .catch((e) => console.warn("lab bar: catalog unavailable", e.message));

  // Page scroll progress: a CSS scroll timeline, no script on scroll. Browsers without scroll timelines get none.
  const progress = document.createElement("div");
  progress.className = "lab-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
})();
