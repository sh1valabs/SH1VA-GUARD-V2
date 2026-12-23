(() => {
  const pages = [...document.querySelectorAll('.page-view[data-page]')];
  if (!pages.length) return;

  const validPages = new Set(pages.map(page => page.dataset.page));

  function showPage(name, updateHistory = false) {
    const selected = validPages.has(name) ? name : 'overview';

    pages.forEach(page => {
      const active = page.dataset.page === selected;
      page.hidden = !active;
      page.setAttribute('aria-hidden', String(!active));
    });

    document.querySelectorAll('[data-nav-link]').forEach(link => {
      const active = link.getAttribute('href') === '#' + selected;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    if (updateHistory && location.hash !== '#' + selected) {
      history.pushState({ page: selected }, '', '#' + selected);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = 'SH1VA GUARD — ' +
      selected.replace('-', ' ').replace(/\\b\\w/g, c => c.toUpperCase());
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    const name = link.getAttribute('href').slice(1);
    if (!validPages.has(name)) return;

    event.preventDefault();
    showPage(name, true);
  });

  window.addEventListener('popstate', () => {
    showPage(location.hash.slice(1));
  });

  window.addEventListener('hashchange', () => {
    showPage(location.hash.slice(1));
  });

  showPage(location.hash.slice(1) || 'overview');
})();
