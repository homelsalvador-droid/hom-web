(function () {
  // Switcher: Airbnb management or fixed rent. Without script both panels show in order.
  document.querySelectorAll('[data-switch]').forEach(function (sw) {
    var tabs = Array.prototype.slice.call(sw.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); select(next, true); }
      });
    });
    function fromHash() {
      var match = tabs.filter(function (t) { return '#' + t.getAttribute('aria-controls') === location.hash; })[0];
      select(match || tabs[0], false);
      if (match) { var p = document.getElementById(match.getAttribute('aria-controls')); if (p) p.scrollIntoView(); }
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  });

  // Pinned report: the panel in view lights the part of the report it explains.
  var pinned = document.querySelector('.pinned');
  if (pinned && 'IntersectionObserver' in window) {
    var panels = pinned.querySelectorAll('.panel');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        panels.forEach(function (p) { p.classList.toggle('is-active', p === e.target); });
        pinned.dataset.focus = e.target.dataset.focus;
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    panels.forEach(function (p) { io.observe(p); });
  }

  // Index: a building row shows its façade beside the list.
  var fig = document.querySelector('.where__photo');
  if (fig) {
    var buttons = document.querySelectorAll('.index button[data-photo]');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var img = fig.querySelector('img');
        buttons.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        if (!img) return;
        if (img.getAttribute('src') === b.dataset.photo) { img.alt = b.dataset.alt; return; }
        fig.classList.add('is-swapping');
        var next = new Image();
        next.onload = function () { img.src = b.dataset.photo; img.alt = b.dataset.alt; img.style.objectPosition = b.dataset.pos || ''; fig.classList.remove('is-swapping'); };
        next.onerror = function () { fig.classList.remove('is-swapping'); };
        next.src = b.dataset.photo;
      });
    });
  }

  // Nav: nearly hidden while reading down; back when scrolling up, when the
  // cursor comes near the top, or when it holds focus or an open menu.
  var head = document.querySelector('.site-head');
  if (head) {
    var lastY = window.scrollY, nearTop = false;
    var menuOpen = function () { var m = head.querySelector('.menu-btn'); return m && m.getAttribute('aria-expanded') === 'true'; };
    var setFaint = function (on) { head.classList.toggle('is-faint', on && !nearTop && !menuOpen()); };
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (y < 160) setFaint(false);
      else if (y > lastY + 6) setFaint(true);
      else if (y < lastY - 6) setFaint(false);
      lastY = y;
    }, { passive: true });
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var was = nearTop;
      nearTop = e.clientY < 140;
      if (nearTop) setFaint(false);
      else if (was && window.scrollY >= 160) setFaint(true);
    }, { passive: true });
  }
})();
