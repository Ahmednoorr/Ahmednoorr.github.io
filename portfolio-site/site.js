/* site.js: small helpers shared by every page (not part of the evolution code)
   1. the light / dark switch in the top bar
   2. tabs on the Evolving Poems page (each tab has its own link, e.g. evolving-poems.html#sonnet) */
{
  // ---------- 1. light / dark switch ----------
  const root = document.documentElement;
  const saved = (() => { try { return localStorage.getItem("theme"); } catch (e) { return null; } })();
  if (saved) root.dataset.theme = saved;
  const btn = document.querySelector(".theme-btn");
  if (btn) btn.addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  // ---------- 2. tabs ----------
  const tabs = [...document.querySelectorAll(".tab[data-panel]")];
  if (tabs.length) {
    const show = id => {
      if (!document.getElementById("panel-" + id)) id = tabs[0].dataset.panel;
      for (const t of tabs) {
        const on = t.dataset.panel === id;
        t.setAttribute("aria-selected", on);
        document.getElementById("panel-" + t.dataset.panel).hidden = !on;
      }
    };
    for (const t of tabs) t.addEventListener("click", e => {
      e.preventDefault();
      history.replaceState(null, "", "#" + t.dataset.panel);
      show(t.dataset.panel);
      window.scrollTo({ top: 0 });
    });
    addEventListener("hashchange", () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
  }
}
