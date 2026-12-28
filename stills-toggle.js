(() => {
  const sections = [...document.querySelectorAll('article.project .stills')];
  if (!sections.length) return;

  const labelFor = collapsed => {
    const korean = document.documentElement.lang === 'ko';
    return korean
      ? (collapsed ? '스틸샷 펼치기' : '스틸샷 접기')
      : (collapsed ? 'SHOW STILLS' : 'HIDE STILLS');
  };

  const buttons = sections.map(section => {
    const label = section.querySelector('.stills-label');
    if (!label) return null;

    let header = section.querySelector(':scope > .stills-editor-head');
    if (!header) {
      header = document.createElement('div');
      header.className = 'stills-editor-head';
      label.before(header);
      header.append(label);
    }

    let actions = header.querySelector('.stills-actions');
    if (!actions) {
      actions = document.createElement('div');
      actions.className = 'stills-actions';
      header.append(actions);
    }
    const orderButton = header.querySelector('.stills-edit-toggle');
    if (orderButton) actions.append(orderButton);

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'stills-visibility-toggle';
    toggle.setAttribute('aria-expanded', 'true');
    toggle.textContent = labelFor(false);
    actions.append(toggle);

    toggle.addEventListener('click', () => {
      const collapsed = section.classList.toggle('stills-collapsed');
      toggle.setAttribute('aria-expanded', String(!collapsed));
      toggle.textContent = labelFor(collapsed);
    });
    return { section, toggle };
  }).filter(Boolean);

  new MutationObserver(() => buttons.forEach(({ section, toggle }) => {
    toggle.textContent = labelFor(section.classList.contains('stills-collapsed'));
  })).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
