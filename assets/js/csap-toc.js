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
