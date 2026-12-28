(() => {
  const projects = [...document.querySelectorAll('article.project')];
  const toolbar = document.querySelector('.work-toolbar');
  if (!toolbar || !projects.length) return;

  const gallery = document.createElement('section');
  gallery.className = 'project-gallery';
  gallery.setAttribute('aria-label', 'Project gallery');
  gallery.innerHTML = `
    <div class="project-gallery-heading">
      <span class="mono">PROJECT GALLERY</span>
      <span class="mono">SWIPE TO EXPLORE</span>
    </div>
    <div class="project-gallery-controls">
      <button type="button" class="gallery-previous" aria-label="Previous projects"><span aria-hidden="true">&lt;</span></button>
      <div class="project-gallery-track" tabindex="0" aria-label="Project thumbnails"></div>
      <button type="button" class="gallery-next" aria-label="Next projects"><span aria-hidden="true">&gt;</span></button>
    </div>
  `;
  toolbar.after(gallery);

  const track = gallery.querySelector('.project-gallery-track');
  const previous = gallery.querySelector('.gallery-previous');
  const next = gallery.querySelector('.gallery-next');
  const cards = projects.map(project => {
    const card = document.createElement('a');
    card.className = 'project-gallery-card';
    card.href = `#${project.id}`;
    const image = document.createElement('img');
    const savedCrop = window.__siteEditsFallback?.gallery?.[project.id];
    image.src = savedCrop
      ? `assets/gallery-thumbnails/${project.id}.jpg?crop=${encodeURIComponent(JSON.stringify(savedCrop))}`
      : project.dataset.poster;
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    const label = document.createElement('span');
    label.textContent = project.querySelector('.project-caption h3')?.textContent || '';
    card.append(image, label);
    track.append(card);
    return { project, card };
  });

  function updateArrows() {
    previous.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  function updateCards() {
    cards.forEach(({ project, card }) => { card.hidden = project.hidden; });
    track.scrollLeft = 0;
    requestAnimationFrame(updateArrows);
  }
  previous.addEventListener('click', () => track.scrollBy({ left: -track.clientWidth * .8, behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: track.clientWidth * .8, behavior: 'smooth' }));
  track.addEventListener('scroll', updateArrows, { passive: true });
  window.addEventListener('resize', updateArrows);
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', updateCards));
  updateArrows();
})();
