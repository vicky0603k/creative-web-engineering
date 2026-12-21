// Hero playground helper (classic script, load with defer). Exposes window.hero.
// Pages add .hero-armed in an inline <head> script (skipped under reduced motion); see hero.css for the failsafe.
(() => {
  const mq = (q) => matchMedia(q).matches;
  const root = document.documentElement;
  const hero = (window.hero = {
    reduced: mq("(prefers-reduced-motion: reduce)"),
    fine: mq("(hover: hover) and (pointer: fine)"),
    phone: mq("(max-width: 767.98px)"),
    // Start entrances when fonts are in, but never wait longer than 1.5 s: a late font swap mid-tween
    // stalled a 1.7 s intro to ~5 s on One Estates (GSAP lag smoothing after a 529 ms frame).
    ready: Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]),
    // Hand [data-enter] elements from the CSS safety net to the timeline. Call BEFORE building from() tweens, in
    // the same task: from() reads the current computed value as its end state, so while armed (opacity 0) it would
    // tween 0 → 0. No paint happens inside one task, so nothing flashes between disarm and the from-states.
    disarm() { root.classList.remove("hero-armed"); root.classList.add("hero-playing"); },
  });

  const slug = location.pathname.split("/").filter(Boolean).at(-1);

  // Lab chrome lives below the hero, never over it: a fixed bar sat on H01's wordmark.
  const notes = document.getElementById("notes");
  if (!notes) return;
  const bar = document.createElement("nav");
  bar.className = "hero-lab";
  bar.setAttribute("aria-label", "Lab");
  bar.innerHTML = `<a href="../">← All heroes</a><button type="button">Replay entrance</button>`;
  bar.querySelector("button").addEventListener("click", () => { sessionStorage.clear(); scrollTo(0, 0); location.reload(); });

  // Render the hero's own documentation (technique, timeline, phone version, cost) from catalog.json.
  const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  fetch("../catalog.json")
    .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then((items) => {
      const x = items.find((i) => i.slug === slug);
      if (!x) throw new Error(`${slug} missing from catalog.json`);
      notes.innerHTML = `<p class="eyebrow">${esc(x.cat)} · ${esc(x.catName)}</p><h2>${esc(x.title)}</h2><dl>
        <dt>Technique</dt><dd>${esc(x.technique)}</dd>
        <dt>Stack</dt><dd>${esc(x.stack)}</dd>
        <dt>Timeline</dt><dd><ol>${(x.timeline ?? []).map((t) => `<li>${esc(t)}</li>`).join("")}</ol></dd>
        <dt>Desktop</dt><dd>${esc(x.desktop)}</dd>
        <dt>Phone</dt><dd>${esc(x.phone)}</dd>
        <dt>Reduced motion</dt><dd>${esc(x.reduced)}</dd>
        <dt>Cost</dt><dd>${esc(x.perf || "Not measured yet.")}</dd>
        <dt>Use when</dt><dd>${esc(x.useWhen)}</dd>
        <dt>Source</dt><dd><a href="../source.html?f=${encodeURIComponent(slug)}">Read this page's code</a></dd>
      </dl><small>Lab fixture: "Vale House" is a fictional project. Renders are a client's test material and are never published.</small>`;
      notes.prepend(bar);
    })
    .catch((e) => { notes.textContent = `Notes unavailable: ${e.message}`; });
})();
