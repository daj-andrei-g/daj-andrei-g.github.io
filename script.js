(function () {
  'use strict';

  // Footer year
  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }

  // Highlight the nav link of the section currently in view
  var links = document.querySelectorAll('nav a[href^="#"]');
  if (!('IntersectionObserver' in window) || !links.length) { return; }

  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) { return; }
      links.forEach(function (a) {
        a.classList.remove('active');
        a.removeAttribute('aria-current');
      });
      var link = byId[entry.target.id];
      if (link) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'true');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  // The last section may be too short to reach the observer band
  window.addEventListener('scroll', function () {
    var bottom = window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    if (!bottom) { return; }
    links.forEach(function (a) {
      var last = a === links[links.length - 1];
      a.classList.toggle('active', last);
      if (last) { a.setAttribute('aria-current', 'true'); }
      else { a.removeAttribute('aria-current'); }
    });
  }, { passive: true });

  Object.keys(byId).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) { observer.observe(section); }
  });
})();
