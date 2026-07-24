(() => {
  const data = window.PORTFOLIO;
  const slug = document.body.dataset.breakdown;
  const item = data.breakdowns.find(p => p.id === slug);
  if (!item) return;
  const next = data.breakdowns[(data.breakdowns.indexOf(item)+1)%data.breakdowns.length];

  document.title = `${item.title}｜拆解案｜栾昕芸`;
  document.querySelector('meta[name="description"]').content = item.summary;
  const set = (sel, value) => document.querySelectorAll(sel).forEach(el => el.textContent = value);
  set('[data-title]', item.title);
  set('[data-subtitle]', item.subtitle);
  set('[data-category]', item.category);
  set('[data-year-text]', item.year);
  set('[data-role]', item.role);
  set('[data-pages]', item.pages);
  set('[data-overview]', item.overview);

  const cover = document.querySelector('[data-cover]');
  if (cover) {
    cover.src = `../${item.cover}`;
    cover.alt = `${item.title}封面`;
    cover.width = item.coverWidth;
    cover.height = item.coverHeight;
  }

  const points = document.querySelector('[data-points]');
  if (points) points.innerHTML = item.points.map((p,i)=>`
    <article class="problem-card"><span class="num">0${i+1}</span><h3>${p[0]}</h3><p>${p[1]}</p></article>`).join('');

  const iframe = document.querySelector('[data-pdf-frame]');
  const open = document.querySelector('[data-pdf-open]');
  const download = document.querySelector('[data-pdf-download]');
  const pdfPath = `../${item.pdf}`;
  if (iframe) iframe.src = `${pdfPath}#view=FitH`;
  if (open) open.href = pdfPath;
  if (download) download.href = pdfPath;

  const video = document.querySelector('[data-video]');
  if (video) {
    if (item.video) { video.href = item.video; video.hidden = false; }
    else video.hidden = true;
  }

  const nextLink = document.querySelector('[data-next]');
  if (nextLink) {
    nextLink.href = `${next.id}.html`;
    nextLink.querySelector('strong').textContent = `${next.title} →`;
  }
})();
