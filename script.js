(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  function init() {
    
    const page = document.body.dataset.page;
    $$('[data-page-link]').forEach(a => { if (a.dataset.pageLink === page) a.setAttribute("aria-current", "page"); });

    const clock = $('[data-live-clock]'), date = $('[data-live-date]');
    if (clock || date) {
      const time = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
      const day = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      const update = () => { const now = new Date(); if (clock) clock.textContent = time.format(now); if (date) date.textContent = day.format(now); };
      update(); setInterval(update, 1000);
    }

    const menu = $('[data-menu-toggle]'), nav = $('[data-nav]');
    if (menu && nav) {
      const setMenu = open => { nav.classList.toggle("is-open", open); menu.setAttribute("aria-expanded", String(open)); menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu"); };
      menu.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
      nav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
      document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
      window.addEventListener("resize", () => { if (window.innerWidth > 780) setMenu(false); });
    }

    const motto = $('[data-motto-text]');
    if (motto) {
      const phrase = motto.textContent.trim(), speed = 82, cycle = 8000;
      const type = () => {
        let i = 0; motto.textContent = ""; motto.classList.add("is-typing");
        const timer = setInterval(() => {
          motto.textContent = phrase.slice(0, ++i);
          if (i === phrase.length) { clearInterval(timer); motto.classList.remove("is-typing"); setTimeout(type, Math.max(0, cycle - phrase.length * speed)); }
        }, speed);
      };
      type();
    }

    const dialog = $('#project-dialog');
    if (dialog) {
      const title = $('#dialog-title', dialog), desc = $('#dialog-description', dialog), image = $('#dialog-image', dialog);
      $$('[data-open-project]').forEach(button => button.addEventListener("click", () => {
        const name = button.dataset.title || "Project details";
        if (title) title.textContent = name;
        if (desc) desc.textContent = button.dataset.description || "Details will be added soon.";
        if (image && button.dataset.image) image.src = button.dataset.image;
        if (image) image.alt = `Illustration for ${name}`;
        if (dialog.showModal) dialog.showModal(); else dialog.setAttribute("open", "");
      }));
      const close = () => dialog.close ? dialog.close() : dialog.removeAttribute("open");
      $('[data-close-dialog]', dialog)?.addEventListener("click", close);
      dialog.addEventListener("click", e => { if (e.target === dialog) close(); });
    }

    const mapImage = $('[data-responsive-map]'), map = $('#theme-map');
    if (mapImage && map) {
      const areas = [...map.querySelectorAll("area")], original = areas.map(a => a.coords.split(",").map(Number));
      const resizeMap = () => {
        const box = mapImage.getBoundingClientRect(), w = box.width, nw = mapImage.naturalWidth || 900, nh = mapImage.naturalHeight || 520, h = box.height || w * nh / nw;
        if (w && h) areas.forEach((a, i) => a.coords = original[i].map((v, n) => Math.round(v * (n % 2 ? h / nh : w / nw))).join(","));
      };
      if (mapImage.complete) resizeMap(); else mapImage.addEventListener("load", resizeMap, { once: true });
      if ("ResizeObserver" in window) new ResizeObserver(resizeMap).observe(mapImage); else window.addEventListener("resize", resizeMap);
    }

    const search = $('[data-page-search]'), cards = $$('[data-explore-card]');
    if (search && cards.length) {
      const status = $('[data-page-search-status]'), empty = $('[data-page-search-empty]');
      search.addEventListener("input", () => {
        const query = search.value.trim().toLowerCase();
        const count = cards.filter(card => { const match = card.textContent.toLowerCase().includes(query); card.hidden = !match; return match; }).length;
        if (status) status.textContent = query ? `${count} page(s) found.` : "Showing all pages.";
        if (empty) empty.hidden = count > 0;
      });
    }

    $$('[data-current-year]').forEach(item => item.textContent = new Date().getFullYear());
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
