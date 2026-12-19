(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  var $ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  // Footer year
  $('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Mobile menu
  var btn = document.getElementById('menu-toggle'), nav = document.getElementById('site-nav');
  if (btn && nav) {
    var setMenu = function (open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
    btn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }


  // Typing effect (static first phrase when reduced motion is on)
  var tt = document.getElementById('typed-text');
  if (tt) {
    var ph = (tt.dataset.phrases || '').split('|'), pi = 0, ci = 0, del = false;
    if (reduce) { tt.textContent = ph[0]; }
    else (function tick() {
      var w = ph[pi], d = del ? 35 : 70;
      ci += del ? -1 : 1; tt.textContent = w.slice(0, ci);
      if (!del && ci === w.length) { del = true; d = 1400; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % ph.length; d = 350; }
      setTimeout(tick, d);
    })();
  }

  // Header auto-hides a few seconds after load; returns on mouse at top, scroll up, or focus
  var hdr = document.querySelector('.site-header'), hideT, lastY = window.scrollY;
  if (hdr) {
    var schedule = function () { clearTimeout(hideT); hideT = setTimeout(hide, 3000); };
    var hide = function () {
      if (hdr.matches(':hover') || hdr.contains(document.activeElement) || (nav && nav.classList.contains('open'))) { schedule(); return; }
      hdr.classList.add('hidden');
    };
    var show = function () { hdr.classList.remove('hidden'); schedule(); };
    schedule();
    addEventListener('mousemove', function (e) { if (e.clientY < 80 && hdr.classList.contains('hidden')) show(); }, { passive: true });
    addEventListener('scroll', function () { var y = window.scrollY; if (y < lastY - 4 || y < 10) show(); lastY = y; }, { passive: true });
    hdr.addEventListener('focusin', show);
  }

  // Reveal on scroll, with stagger inside grouped containers
  $('[data-stagger]').forEach(function (g) { $('.reveal', g).forEach(function (el, i) { el.style.setProperty('--i', i % 6); }); });
  var items = $('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Active section highlight
  var links = $('#site-nav a[href^="#"]');
  if (links.length && 'IntersectionObserver' in window) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('active'); a.removeAttribute('aria-current'); });
          var a = map[en.target.id];
          if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  // Work filter
  var tabs = $('.tabs button'), cards = $('.proj');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (b) { b.setAttribute('aria-pressed', b === t); });
      var f = t.dataset.filter, n = 0;
      cards.forEach(function (c) {
        var show = f === 'all' || c.dataset.cat === f;
        c.hidden = !show;
        if (show) {
          c.classList.remove('in');
          c.style.setProperty('--i', n++);
          void c.offsetWidth;
          c.classList.add('in');
        }
      });
    });
  });

  // Scroll progress + light parallax (rAF, off for touch / reduced motion)
  var bar = document.getElementById('progress'), glow = $('.glow')[0], imgs = $('.thumb img, .thumb .shot');
  var animate = !reduce && !touch, ticking = false;
  if (animate) imgs.forEach(function (i) { i.classList.add('parallax-img'); });
  function frame() {
    ticking = false;
    var y = window.scrollY, h = root.scrollHeight - innerHeight;
    if (bar && !reduce) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    if (!animate) return;
    if (glow) glow.style.transform = 'translate3d(0,' + (y * 0.25) + 'px,0)';
    imgs.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      var d = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      el.style.setProperty('translate', '0 ' + (d * -14) + 'px');
    });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  frame();
})();
