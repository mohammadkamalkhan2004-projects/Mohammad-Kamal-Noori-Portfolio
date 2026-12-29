// Portfolio interactions. Every feature works without JavaScript; this only adds polish.
(() => {
  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const links = [...document.querySelectorAll('.nav-links a')];

  // Navigation: solid background once the page scrolls.
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setMenu(false); });

  // Highlight the section that is on screen.
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));

    // Reveal content once, as it scrolls into view.
    const reveal = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); obs.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach((el) => reveal.observe(el));
  } else {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  }

  // Screenshot tabs. Arrow keys move between tabs.
  document.querySelectorAll('[data-viewer]').forEach((viewer) => {
    const tabs = [...viewer.querySelectorAll('[role="tab"]')];
    const img = viewer.querySelector('[data-viewer-img]');
    let preloaded = false;

    const preload = () => {
      if (preloaded) return;
      preloaded = true;
      tabs.forEach((t) => { const i = new Image(); i.src = t.dataset.src; });
    };
    viewer.addEventListener('pointerenter', preload, { once: true });
    viewer.addEventListener('focusin', preload, { once: true });

    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      img.src = tab.dataset.src;
      img.alt = tab.dataset.alt;
      img.classList.remove('is-swapping');
      void img.offsetWidth;
      img.classList.add('is-swapping');
    };

    tabs.forEach((tab, i) => {
      tab.tabIndex = i === 0 ? 0 : -1;
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key];
        if (step === undefined) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  });

  // Copy email address.
  const status = document.querySelector('[data-copy-status]');
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add('is-done');
        btn.setAttribute('aria-label', 'Email address copied');
        if (status) status.textContent = 'Email address copied';
        setTimeout(() => {
          btn.classList.remove('is-done');
          btn.setAttribute('aria-label', 'Copy email address');
        }, 2000);
      } catch {
        window.location.href = 'mailto:' + btn.dataset.copy;
      }
    });
  });

  // Current year in the footer.
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
})();
