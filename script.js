// ShadowTrace Intelligence - shared script
(function () {
  // Mobile nav toggle
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      menu.classList.toggle('open');
    });
  }

  // Highlight active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-menu a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (!href) return;
    const target = href.split('/').pop();
    if (target === path || (path === '' && target === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Search bar (basic - filters in-page cards if any, otherwise alerts)
  const searchForm = document.querySelector('.search-bar');
  if (searchForm) {
    searchForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = searchForm.querySelector('input');
      const q = (input.value || '').trim().toLowerCase();
      if (!q) return;

      // If on a page with profile cards, filter them
      const cards = document.querySelectorAll('.profile-card');
      if (cards.length) {
        let matches = 0;
        cards.forEach(function (c) {
          const text = c.textContent.toLowerCase();
          if (text.includes(q)) {
            c.style.display = '';
            matches++;
          } else {
            c.style.display = 'none';
          }
        });
        const status = document.getElementById('search-status');
        if (status) {
          status.textContent = matches
            ? matches + ' result(s) for "' + q + '"'
            : 'No results found for "' + q + '"';
          status.style.display = 'block';
        }
      } else {
        // Redirect to wanted list with query
        window.location.href = 'wantedlist.html?q=' + encodeURIComponent(q);
      }
    });
  }

  // If a query string ?q= is present, run search on load
  const params = new URLSearchParams(window.location.search);
  const q = params.get('q');
  if (q) {
    const input = document.querySelector('.search-bar input');
    if (input) {
      input.value = q;
      const evt = new Event('submit', { cancelable: true });
      const sf = document.querySelector('.search-bar');
      if (sf) sf.dispatchEvent(evt);
    }
  }
})();
