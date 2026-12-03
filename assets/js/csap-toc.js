/* "On this page" row: below 48rem it becomes a button that toggles the list. Without this file the links simply wrap. */
(function () {
  'use strict';
  var nav = document.querySelector('.cs-toc');
  if (!nav) return;
  var btn = nav.querySelector('.cs-toc__btn');
  var list = nav.querySelector('.cs-toc__list');
  if (!btn || !list) return;
  var mq = window.matchMedia('(min-width: 48rem)');
  function set(open, returnFocus) {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    if (!open && returnFocus) btn.focus();
  }
  btn.addEventListener('click', function () { set(!nav.classList.contains('is-open'), false); });
  list.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) set(false, false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) set(false, true);
  });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !nav.contains(e.target)) set(false, false);
  });
  var onChange = function () { if (mq.matches) set(false, false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange);
  else if (mq.addListener) mq.addListener(onChange);
})();

/* Sticky state and scrollspy for the "On this page" bar (IntersectionObserver only, no scroll listeners). */
(function () {
  'use strict';
  var nav = document.querySelector('.cs-toc');
  var sentinel = document.querySelector('.cs-toc__sentinel');
  var list = nav && nav.querySelector('.cs-toc__list');
  if (!nav || !list || !('IntersectionObserver' in window)) return;
  var header = document.querySelector('.site-header');
  var mq = window.matchMedia('(min-width: 48rem)');
  var links = Array.prototype.slice.call(list.querySelectorAll('a'));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section.section'));
  var headerH = function () { return header ? header.getBoundingClientRect().height : 0; };

  var stuckIO, spyIO;
  var visible = {};
  function setCurrent() {
    var current = null;
    sections.forEach(function (s) { if (visible[s.id] && byId[s.id]) current = s.id; });
    links.forEach(function (a) {
      if (a === byId[current]) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function setup() {
    if (stuckIO) stuckIO.disconnect();
    if (spyIO) spyIO.disconnect();
    var h = Math.round(headerH());
    if (sentinel) {
      stuckIO = new IntersectionObserver(function (entries) {
        var e = entries[entries.length - 1];
        nav.classList.toggle('is-stuck', mq.matches && !e.isIntersecting && e.boundingClientRect.top < h + 1);
      }, { rootMargin: '-' + h + 'px 0px 0px 0px', threshold: [0, 1] });
      stuckIO.observe(sentinel);
    }
    var offset = h + (mq.matches ? Math.round(nav.getBoundingClientRect().height) : 0);
    visible = {};
    spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      setCurrent();
    }, { rootMargin: '-' + offset + 'px 0px -55% 0px' });
    sections.forEach(function (s) { spyIO.observe(s); });
  }
  setup();
  var t;
  window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(setup, 150); });
  if (mq.addEventListener) mq.addEventListener('change', setup);
  else if (mq.addListener) mq.addListener(setup);
})();
