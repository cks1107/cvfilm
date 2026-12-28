(() => {
  if (document.documentElement.dataset.editor === 'true') return;

  const projects = [...document.querySelectorAll('article.project')];

  function applyOrder(project, entries) {
    const grids = [...project.querySelectorAll('.stills .still-grid')];
    const images = grids.flatMap(grid => [...grid.querySelectorAll(':scope > img')]);
    if (!grids.length || !Array.isArray(entries) || entries.length !== images.length) return;
    const byPath = new Map(images.map(image => [image.getAttribute('src'), image]));
    if (byPath.size !== images.length || entries.some(entry => !byPath.has(entry.path))) return;
    entries.forEach(entry => (grids[entry.group] || grids[0]).append(byPath.get(entry.path)));
  }

  const edits = window.__siteEditsFallback;
  if (edits?.order) projects.forEach(project => applyOrder(project, edits.order[project.id]));
})();
