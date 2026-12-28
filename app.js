(() => {
  const projects = [...document.querySelectorAll('.project')];
  const sections = [...document.querySelectorAll('.theme-section')];
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('.work-group')];
  const videoLinks = window.CKS_VIDEO_LINKS || {};
  projects.forEach(project => {
    if (!Object.hasOwn(videoLinks, project.id)) return;
    const media = project.querySelector('.video-frame, .work-image');
    const credit = project.querySelector('.project-credit');
    const oldLink = project.querySelector('.watch-link');
    const title = project.querySelector('h3').textContent;
    const source = String(videoLinks[project.id]).trim();
    let url;
    try {
      url = new URL(source);
      if (url.protocol !== 'https:' || !['player.vimeo.com', 'www.youtube-nocookie.com', 'www.youtube.com', 'drive.google.com'].includes(url.hostname)) url = null;
    } catch { url = null; }
    if (!url) {
      media.className = 'work-image';
      const image = document.createElement('img');
      image.src = project.dataset.poster;
      image.alt = `${title} 대표 이미지`;
      image.loading = 'lazy';
      media.replaceChildren(image);
      oldLink?.remove();
      return;
    }
    media.className = 'video-frame';
    let player = media.querySelector('iframe');
    if (!player) {
      player = document.createElement('iframe');
      media.replaceChildren(player);
    }
    player.title = `${title} 영상 플레이어`;
    player.loading = 'lazy';
    player.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    if (player.getAttribute('src') !== url.href) player.src = url.href;
    const link = oldLink || document.createElement('a');
    link.className = 'watch-link';
    link.href = url.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = '영상 별도 창에서 보기 ↗';
    link.setAttribute('aria-label', `${title} 영상 별도 창에서 보기 (새 창)`);
    if (!oldLink) credit.append(link);
  });
  let queued = false;
  function updateTheme() {
    queued = false;
    const focusLine = window.innerHeight * .48;
    let active = sections[0];
    for (const section of sections) {
      if (section.hidden) continue;
      const bounds = section.getBoundingClientRect();
      if (bounds.top <= focusLine && bounds.bottom > focusLine) active = section;
    }
    document.body.classList.toggle('dark', active.dataset.theme === 'dark');
  }
  function scheduleTheme() {
    if (!queued) { queued = true; requestAnimationFrame(updateTheme); }
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    projects.forEach(project => { project.hidden = category !== 'all' && project.dataset.category !== category; });
    groups.forEach(group => {
      const visible = [...group.querySelectorAll('.project')].filter(project => !project.hidden);
      group.hidden = visible.length === 0;
      group.querySelector('.group-count').textContent = `${visible.length} WORKS`;
    });
    document.querySelector('.graphic-heading').hidden = !projects.some(project => project.dataset.category === 'Graphic Design' && !project.hidden);
    // Reloading a hidden player stops its audio when a category is changed.
    projects.filter(project => project.hidden).forEach(project => {
      project.querySelectorAll('iframe').forEach(player => { player.src = player.src; });
    });
    const count = projects.filter(project => !project.hidden).length;
    document.getElementById('filter-status').textContent = `${count} WORKS`;
    scheduleTheme();
  }));
  window.addEventListener('scroll', scheduleTheme, { passive: true });
  window.addEventListener('resize', scheduleTheme);
  window.addEventListener('pageshow', scheduleTheme);
  document.querySelectorAll('details').forEach(item => item.addEventListener('toggle', scheduleTheme));
  updateTheme();
})();

// Match the ornament to the visible title period without altering the title.
(() => {
  const dot = document.querySelector('.intro .title-dot');
  const ornament = document.querySelector('.intro-square');
  const context = document.createElement('canvas').getContext('2d');
  if (!dot || !ornament || !context) return;
  function matchTitlePeriod() {
    if (matchMedia('(max-width: 600px)').matches) {
      const mobileSize = parseFloat(getComputedStyle(ornament).getPropertyValue('--name-square'));
      if (Number.isFinite(mobileSize) && mobileSize > 0) {
        ornament.style.width = `${mobileSize}px`;
        ornament.style.height = `${mobileSize}px`;
      }
      return;
    }
    const style = getComputedStyle(dot);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const metrics = context.measureText('.');
    const size = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
    if (Number.isFinite(size) && size > 0) {
      ornament.style.width = `${size}px`;
      ornament.style.height = `${size}px`;
    }
  }
  matchTitlePeriod();
  document.fonts.ready.then(matchTitlePeriod);
  window.addEventListener('resize', matchTitlePeriod, { passive: true });
})();

// Follow the pointer with a soft, local wave across intact artwork bands.
(() => {
  const wave = document.querySelector('.sparkle-wave');
  if (!wave || !matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) return;
  const bands = [...wave.querySelectorAll('img')];
  let frame = 0;
  wave.addEventListener('pointermove', event => {
    const box = wave.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width * 1362;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      for (const band of bands) {
        const distance = (x - Number(band.style.getPropertyValue('--center'))) / 145;
        const lift = 6 * Math.exp(-distance * distance / 2);
        band.style.transform = `translateY(${-lift.toFixed(2)}px)`;
      }
    });
  });
  wave.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    bands.forEach(band => { band.style.transform = ''; });
  });
})();
