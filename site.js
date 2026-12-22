// Small helpers. Every page reads fine without this file.
(function () {
  // The support address is put together here so that it is not plain text in the page.
  var mail = ['support', 'navveapp.com'].join('\u0040');
  document.querySelectorAll('.js-mail').forEach(function (a) {
    a.href = 'mailto:' + mail;
    if (a.dataset.show !== undefined) a.textContent = mail;
  });

  // Close open menus on an outside tap, on Escape, and after choosing a link.
  var menus = document.querySelectorAll('.drop, .menu');
  document.addEventListener('click', function (e) {
    menus.forEach(function (m) {
      if (!m.contains(e.target) || e.target.closest('a')) m.open = false;
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') menus.forEach(function (m) { m.open = false; });
  });

  // Ask demo on the home page.
  var ask = document.getElementById('ask-demo');
  if (!ask) return;
  var got = ask.querySelector('.ask-got');
  ask.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      ask.querySelectorAll('button').forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      got.textContent = b.dataset.got;
      ask.querySelectorAll('li').forEach(function (li) {
        li.hidden = li.dataset.in.split(' ').indexOf(b.dataset.key) < 0;
      });
    });
  });
})();
