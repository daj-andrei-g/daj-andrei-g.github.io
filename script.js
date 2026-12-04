(function () {
  'use strict';

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  var links = Array.prototype.slice.call(document.querySelectorAll('nav a[href^="#"]'));
  var header = document.querySelector('.site-header');
  var clicked = null;

  function update() {
    var line = header.offsetHeight + 40;
    var current = null;
    links.forEach(function (a) {
      var section = document.getElementById(a.getAttribute('href').slice(1));
      if (section && section.getBoundingClientRect().top <= line) { current = a; }
    });
    var bottom = window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    if (bottom) { current = links[links.length - 1]; }
    if (clicked) { current = clicked; }
    links.forEach(function (a) {
      a.classList.toggle('active', a === current);
      if (a === current) { a.setAttribute('aria-current', 'true'); }
      else { a.removeAttribute('aria-current'); }
    });
  }

  // A clicked link stays highlighted until the visitor scrolls by hand
  links.forEach(function (a) {
    a.addEventListener('click', function () { clicked = a; update(); });
  });
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
    window.addEventListener(type, function (e) {
      if (links.indexOf(e.target) === -1) { clicked = null; }
    }, { passive: true });
  });

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
