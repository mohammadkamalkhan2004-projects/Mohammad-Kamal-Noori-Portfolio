// Screenshot tabs: switch the image when a tab is chosen. Arrow keys move between tabs.
document.querySelectorAll('[data-viewer]').forEach((viewer) => {
  const tabs = [...viewer.querySelectorAll('[role="tab"]')];
  const img = viewer.querySelector('.viewer-frame img');

  // Preload the other screenshots so switching is instant.
  tabs.forEach((tab) => { const pre = new Image(); pre.src = tab.dataset.src; });

  const select = (tab) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    img.src = tab.dataset.src;
    img.alt = tab.dataset.alt;
    img.classList.remove('swap');
    void img.offsetWidth;
    img.classList.add('swap');
  };

  tabs.forEach((tab, i) => {
    tab.tabIndex = i === 0 ? 0 : -1;
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = tabs[(i + step + tabs.length) % tabs.length];
      select(next);
      next.focus();
    });
  });
});
