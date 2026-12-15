// Picks the language: ?lang=en|tr, else the device language, else English.
// ?theme=light|dark (from the app) overrides the phone's light or dark setting.
// The language buttons switch it in place and links between the pages keep both.
(function () {
  var q = new URLSearchParams(location.search);
  var root = document.documentElement;
  var lang = (q.get('lang') || navigator.language || 'en').slice(0, 2).toLowerCase();
  if (lang !== 'tr') lang = 'en';
  root.lang = lang;
  var theme = q.get('theme');
  if (theme === 'light' || theme === 'dark') root.setAttribute('data-theme', theme);

  function keepLinks() {
    document.querySelectorAll('a[data-keep]').forEach(function (a) {
      var p = new URLSearchParams(location.search);
      p.set('lang', root.lang);
      var href = a.getAttribute('href').split('?')[0].split('#');
      a.href = href[0] + '?' + p.toString() + (href[1] ? '#' + href[1] : '');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    keepLinks();
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.addEventListener('click', function () {
        root.lang = b.dataset.setLang;
        var p = new URLSearchParams(location.search);
        p.set('lang', root.lang);
        history.replaceState(null, '', '?' + p.toString() + location.hash);
        keepLinks();
      });
    });
  });
})();
