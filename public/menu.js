(() => {
  const toggle = document.getElementById('menuToggle');
  const menu = document.getElementById('siteMenu');
  const backdrop = document.getElementById('menuBackdrop');

  if (!toggle || !menu || !backdrop) return;

  function setMenu(open) {
    toggle.classList.toggle('active', open);
    menu.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);

    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.setAttribute('aria-hidden', String(!open));
  }

  toggle.addEventListener('click', () => {
    setMenu(!menu.classList.contains('open'));
  });

  backdrop.addEventListener('click', () => setMenu(false));

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });
})();
