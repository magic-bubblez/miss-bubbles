(function () {
  var KEY = 'bubbles-theme';

  function readFromStorage() {
    try {
      var t = localStorage.getItem(KEY);
      if (t === 'dark' || t === 'light') return t;
    } catch (e) {}
    return null;
  }

  function persist(theme) {
    try { localStorage.setItem(KEY, theme); } catch (e) {}
  }

  var theme = readFromStorage() || 'light';
  document.documentElement.setAttribute('data-theme', theme);
  persist(theme);

  document.addEventListener('DOMContentLoaded', function () {
    var menu = document.querySelector('.nav-menu');
    if (menu) {
      menu.addEventListener('click', function () {
        var open = menu.closest('.nav').classList.toggle('is-open');
        menu.setAttribute('aria-expanded', String(open));
      });
    }

    var btn = document.querySelector('.theme-toggle');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      persist(next);
    });
  });
})();
