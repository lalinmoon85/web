(() => {
  const data = window.PORTFOLIO;
  const slug = document.body.dataset.project;
  const project = data.projects.find(p => p.id === slug);
  if (!project) return;

  const next = data.projects[(data.projects.indexOf(project)+1)%data.projects.length];
  document.title = `${project.title} | Xinyun Luan`;
  document.querySelector('meta[name="description"]').content = project.summary;

  const set = (sel, value) => {
    document.querySelectorAll(sel).forEach(el => el.textContent = value);
  };
  set("[data-category]", project.category);
  set("[data-year-text]", project.year);
  set("[data-role]", project.role);
  set("[data-title]", project.title);
  set("[data-subtitle]", project.subtitle);
  set("[data-overview]", project.overview);
  set("[data-challenge]", project.challenge);
  set("[data-approach]", project.approach);
  set("[data-result]", project.result);

  const cover = document.querySelector("[data-cover]");
  if (cover) {
    cover.src = `../${project.cover}`;
    cover.alt = `${project.title} project key visual`;
    cover.width = project.coverWidth;
    cover.height = project.coverHeight;
  }

  const tools = document.querySelector("[data-tools]");
  if (tools) tools.textContent = project.tools.join(" · ");

  const video = document.querySelector("[data-video]");
  if (video) {
    if (project.video) {
      video.href = project.video;
      video.hidden = false;
    } else {
      video.hidden = true;
    }
  }

  const story = document.querySelector("[data-story]");
  if (story) {
    story.innerHTML = project.sections.map((s,i)=>`
      <section class="story-section">
        <div><p class="eyebrow">0${i+1}</p><h2>${s[0]}</h2></div>
        <p>${s[1]}</p>
      </section>`).join("");
  }

  const gallery = document.querySelector("[data-gallery]");
  if (gallery) {
    gallery.innerHTML = project.gallery.map(([src,cap])=>`
      <figure><img src="../${src}" alt="${cap}" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join("");
  }

  const nextLink = document.querySelector("[data-next]");
  if (nextLink) {
    nextLink.href = `${next.id}.html`;
    nextLink.querySelector("strong").textContent = `${next.title} →`;
  }
})();
