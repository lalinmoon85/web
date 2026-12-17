(() => {
  const data = window.PORTFOLIO;
  const qs = (s, root=document) => root.querySelector(s);
  const qsa = (s, root=document) => [...root.querySelectorAll(s)];

  qsa("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
  qsa("[data-resume]").forEach(el => el.href = el.dataset.depth === "1" ? `../${data.site.resume}` : data.site.resume);

  const header = qs("[data-header]");
  const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  addEventListener("scroll", onScroll, {passive:true});

  const toggle = qs(".nav-toggle"), nav = qs(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
  }

  const renderCards = (grid, items, type) => {
    if (!grid) return;
    const depth = grid.dataset.depth === "1" ? "../" : "";
    const isBreakdown = type === "breakdown";
    grid.classList.toggle("breakdown-grid", isBreakdown);
    grid.classList.toggle("project-grid", !isBreakdown || grid.classList.contains("project-grid"));
    grid.innerHTML = items.map((p,i) => `
      <article class="project-card ${isBreakdown ? 'breakdown-card' : ''} reveal" style="--delay:${i*70}ms">
        <a href="${depth}${p.pageUrl}" aria-label="查看${p.title}">
          ${isBreakdown ? `
          <div class="project-meta breakdown-meta">
            <p class="meta-top">${p.year} · ${p.category}</p>
            <div class="project-title-row"><h3>${p.title}</h3><span aria-hidden="true">↗</span></div>
            <p>${p.summary}</p>
          </div>
          <div class="project-media breakdown-media"><img src="${depth}${p.cover}" alt="${p.title}主视觉" width="${p.coverWidth}" height="${p.coverHeight}" ${i<2?'':'loading="lazy"'}></div>` : `
          <div class="project-media"><img src="${depth}${p.cover}" alt="${p.title}主视觉" width="${p.coverWidth}" height="${p.coverHeight}" ${i<2?'':'loading="lazy"'}></div>
          <div class="project-meta">
            <p class="meta-top">${p.year} · ${p.category}</p>
            <div class="project-title-row"><h3>${p.title}</h3><span aria-hidden="true">↗</span></div>
            <p>${p.summary}</p>
          </div>`}
        </a>
      </article>`).join("");
  };

  renderCards(qs("[data-project-grid]"), data.projects, "project");
  renderCards(qs("[data-breakdown-grid]"), data.breakdowns, "breakdown");

  const reveals = qsa(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), {threshold:.12});
    reveals.forEach(el => observer.observe(el));
  } else reveals.forEach(el => el.classList.add("is-visible"));
})();
