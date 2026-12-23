// Menu, productenmenu en subbalk. Op elke pagina hetzelfde.
(function () {
  var nav = document.querySelector('.nav'); if (!nav) return;
  var btn = nav.querySelector('.menu-btn'), ddBtn = nav.querySelector('.dd-btn'), dd = nav.querySelector('.dd');

  function setMenu(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); }
  function setDd(open) { dd.classList.toggle('open', open); ddBtn.setAttribute('aria-expanded', String(open)); }

  btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  ddBtn.addEventListener('click', function () { setDd(!dd.classList.contains('open')); });
  nav.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); setDd(false); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (dd.classList.contains('open')) { setDd(false); ddBtn.focus(); }
    if (nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });
  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) setMenu(false);
    if (!dd.parentNode.contains(e.target)) setDd(false);
  });
  dd.parentNode.addEventListener('focusout', function (e) { if (e.relatedTarget && !dd.parentNode.contains(e.relatedTarget)) setDd(false); });

  // Subbalk: het onderdeel dat in beeld is, oplichten.
  var bar = document.querySelector('.subnav ul'); if (!bar || !('IntersectionObserver' in window)) return;
  var links = Array.prototype.slice.call(bar.querySelectorAll('a'));
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var link = links.filter(function (a) { return a.hash === '#' + e.target.id; })[0];
      if (!e.isIntersecting) { if (link) link.classList.remove('on'); return; }
      links.forEach(function (a) { a.classList.toggle('on', a === link); });
      if (link) bar.scrollTo({ left: link.offsetLeft - bar.offsetLeft - 24 });
    });
  }, { rootMargin: '-25% 0px -70% 0px' });
  document.querySelectorAll('main section[id]').forEach(function (s) { io.observe(s); });
})();
