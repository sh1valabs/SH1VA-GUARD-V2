(() => {
  const destinations = [
    { name: 'Overview', id: 'overview', keywords: 'home dashboard introduction bot' },
    { name: 'Security', id: 'security', keywords: 'protection safety' },
    { name: 'Moderation', id: 'moderation', keywords: 'manage members' },
    { name: 'Anti-Raid', id: 'antiraid', keywords: 'raid protection' },
    { name: 'Activity Logs', id: 'activity-logs', keywords: 'logs records activity' }
  ];

  const style = document.createElement('style');
  style.textContent = `

    .sg-search-trigger {
      display:inline-flex; align-items:center; justify-content:center;
      gap:7px; min-height:38px; padding:0 13px;
      border:1px solid rgba(237,48,59,.35);
      border-radius:12px; background:rgba(255,255,255,.045);
      color:#f4f4f5; font-size:10px; font-weight:800;
      letter-spacing:1px; cursor:pointer;
      backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px);
      transition:background .2s,border-color .2s,transform .2s;
    }
    .sg-search-trigger span:first-child {font-size:20px;line-height:1;color:#ed303b}
    .sg-search-trigger:hover {background:rgba(237,48,59,.12);border-color:#ed303b}
    .sg-search-trigger:active {transform:scale(.96)}
    @media(max-width:380px) {
      .sg-search-trigger {width:38px;padding:0}
      .sg-search-trigger span:last-child {display:none}
    }
    .quick-search-backdrop {
      position:fixed; inset:0; z-index:200;
      display:none; align-items:flex-start; justify-content:center;
      padding:15vh 16px 20px;
      background:rgba(0,0,0,.7);
      backdrop-filter:blur(9px);
      -webkit-backdrop-filter:blur(9px);
    }
    .quick-search-backdrop.open { display:flex; }
    .quick-search-panel {
      width:min(540px,100%); padding:18px;
      border:1px solid rgba(237,48,59,.3);
      border-radius:18px;
      background:rgba(17,19,24,.96);
      box-shadow:0 20px 80px rgba(0,0,0,.55);
    }
    .quick-search-input {
      width:100%; padding:16px;
      color:#F4F4F5; background:rgba(255,255,255,.06);
      border:1px solid rgba(255,255,255,.13);
      border-radius:12px; outline:none; font-size:15px;
    }
    .quick-search-input:focus { border-color:#ED303B; }
    .quick-search-results { margin-top:12px; display:grid; gap:7px; }
    .quick-search-result {
      display:block; width:100%; padding:13px;
      text-align:left; color:#F4F4F5;
      border:1px solid rgba(255,255,255,.07);
      border-radius:10px; background:rgba(255,255,255,.035);
      cursor:pointer;
    }
    .quick-search-result:hover { background:rgba(237,48,59,.12); border-color:rgba(237,48,59,.4); }
    .quick-search-empty { color:#858995; padding:12px; font-size:13px; }
    .quick-search-hint { color:#858995; font-size:10px; margin-top:12px; }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.className = 'quick-search-backdrop';
  overlay.innerHTML = `
    <div class="quick-search-panel" role="dialog" aria-modal="true" aria-label="Quick search">
      <input class="quick-search-input" type="search" placeholder="Search sections..." autocomplete="off">
      <div class="quick-search-results"></div>
      <div class="quick-search-hint">ESC TO CLOSE · CTRL + K TO OPEN</div>
    </div>`;
  document.body.appendChild(overlay);

  const input = overlay.querySelector('input');
  const results = overlay.querySelector('.quick-search-results');

  let previousFocus = null;

  function close() {
    overlay.classList.remove('open');
    if (previousFocus && previousFocus.isConnected) {
      previousFocus.focus();
    }
  }

  function render(query = '') {
    const q = query.trim().toLowerCase();
    const matches = destinations.filter(item =>
      `${item.name} ${item.keywords}`.toLowerCase().includes(q)
    );

    results.replaceChildren();

    if (!matches.length) {
      const empty = document.createElement('div');
      empty.className = 'quick-search-empty';
      empty.textContent = 'No matching sections found.';
      results.appendChild(empty);
      return;
    }

    matches.forEach(item => {
      const button = document.createElement('button');
      button.className = 'quick-search-result';
      button.type = 'button';
      button.textContent = item.name;
      button.addEventListener('click', () => {
        close();
        const target = document.querySelector(
          `.page-view[data-page="${item.id}"]`
        );
        if (!target) return;

        if (location.hash !== `#${item.id}`) {
          history.pushState({ page: item.id }, '', `#${item.id}`);
        }

        window.dispatchEvent(new PopStateEvent('popstate'));
      });
      results.appendChild(button);
    });
  }

  function open() {
    previousFocus = document.activeElement;
    overlay.classList.add('open');
    input.value = '';
    render();
    input.focus();
  }

  const trigger = document.getElementById('sgSearchTrigger');
  if (trigger) trigger.addEventListener('click', open);

  input.addEventListener('input', () => render(input.value));

  overlay.addEventListener('click', event => {
    if (event.target === overlay) close();
  });

  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      open();
    }
    if (event.key === 'Escape') close();
  });
})();
