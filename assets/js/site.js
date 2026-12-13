(() => {
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const toggle = document.querySelector('.theme-toggle');
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  const search = nav.querySelector('.search__toggle');

  function updateAppearance() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
    toggle.setAttribute('aria-pressed', String(dark));
  }

  toggle.addEventListener('click', () => {
    const dark = toggle.getAttribute('aria-pressed') !== 'true';
    if (dark === system.matches) delete root.dataset.theme;
    else root.dataset.theme = dark ? 'dark' : 'light';
    try {
      if (root.dataset.theme) localStorage.setItem('appearance', root.dataset.theme);
      else localStorage.removeItem('appearance');
    } catch {}
    updateAppearance();
  });
  system.addEventListener('change', updateAppearance);
  updateAppearance();

  const expanded = () => menu.getAttribute('aria-expanded') === 'true';
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => menu.setAttribute('aria-expanded', String(!expanded())));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) closeMenu();
  });
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && expanded()) {
      closeMenu();
      menu.focus();
    }
  });

  // Minimal Mistakes controls the search panel and its Escape shortcut.
  if (search) {
    const panel = document.getElementById('site-search');
    new MutationObserver(() => {
      const open = panel.classList.contains('is--visible');
      search.setAttribute('aria-expanded', String(open));
      if (!open) search.focus();
    }).observe(panel, { attributes: true, attributeFilter: ['class'] });
  }
})();
