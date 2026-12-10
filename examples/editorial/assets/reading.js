/* Walking, Commonplace Editions. Progress, place keeping, landmarks and text settings.
   The essay reads fully without this script. */
(function () {
  'use strict';

  var KEY_PLACE = 'ce-walking-place';
  var KEY_THEME = 'ce-walking-theme';
  var KEY_SCALE = 'ce-walking-scale';
  var SCALES = [0.9, 1, 1.15, 1.3, 1.5];

  var root = document.documentElement;
  var text = document.getElementById('text');
  var blocks = Array.prototype.slice.call(text.children);
  var TOTAL = parseInt(text.getAttribute('data-total'), 10);
  var WPM = parseInt(text.getAttribute('data-wpm'), 10);
  var bar = document.getElementById('bar');
  var timeLeft = document.getElementById('time-left');
  var route = document.getElementById('route');
  var routeItems = Array.prototype.slice.call(route.querySelectorAll('li'));

  /* ---------- Storage, which may be missing or blocked ---------- */
  var storageOK = (function () {
    try {
      var k = '__ce_test__';
      localStorage.setItem(k, '1');
      localStorage.removeItem(k);
      return true;
    } catch (e) { return false; }
  })();
  function load(key) {
    if (!storageOK) return null;
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function save(key, value) {
    if (!storageOK) return;
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* quota or privacy mode: keep going without saving */ }
  }

  /* ---------- Measuring position ---------- */
  var tops = [];
  function measure() {
    var y = window.scrollY;
    tops = blocks.map(function (b) { return b.getBoundingClientRect().top + y; });
    layoutRoute();
  }
  function barHeight() { return bar.offsetHeight || 0; }

  // Wide screens: landmarks sit on the route at their true distance. When two are close,
  // move the labels apart (never the dots) so each stays readable and easy to hit.
  var routeMap = route.querySelector('.route-map');
  function layoutRoute() {
    var H = routeMap.clientHeight;
    var wide = getComputedStyle(route.querySelector('.route-track')).display !== 'none';
    var GAP = 30, prev = -Infinity;
    var ys = routeItems.map(function (li) { return parseFloat(li.getAttribute('data-at')) * H; });
    var shown = ys.map(function (y) { prev = Math.max(y, prev + GAP); return prev; });
    for (var i = shown.length - 1; i >= 0; i--) {
      var limit = i === shown.length - 1 ? H : shown[i + 1] - GAP;
      if (shown[i] > limit) shown[i] = Math.max(ys[i] - GAP * 2, limit);
    }
    routeItems.forEach(function (li, i) {
      li.style.setProperty('--nudge', wide ? (shown[i] - ys[i]).toFixed(1) + 'px' : '0px');
    });
  }

  // Index of the block at the reading line (a little below the bar).
  function currentIndex() {
    var line = window.scrollY + barHeight() + window.innerHeight * 0.2;
    var lo = 0, hi = tops.length - 1, ans = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (tops[mid] <= line) { ans = mid; lo = mid + 1; } else { hi = mid - 1; }
    }
    return ans;
  }
  function wordsRead() {
    var doc = document.documentElement;
    if (window.scrollY + window.innerHeight >= doc.scrollHeight - 4) return TOTAL;
    if (window.scrollY + barHeight() + window.innerHeight * 0.2 < tops[0]) return 0;
    var i = currentIndex();
    var b = blocks[i];
    var w0 = +b.getAttribute('data-w'), n = +b.getAttribute('data-n');
    var line = window.scrollY + barHeight() + window.innerHeight * 0.2;
    var h = b.offsetHeight || 1;
    var f = Math.max(0, Math.min(1, (line - tops[i]) / h));
    return Math.min(TOTAL, w0 + n * f);
  }
  function minutes(words) { return Math.max(1, Math.round(words / WPM)); }

  /* ---------- Progress: the route ---------- */
  var lastSavedIndex = -1, saveTimer = null, finished = false;
  function update() {
    var read = wordsRead();
    var p = read / TOTAL;
    root.style.setProperty('--progress', p.toFixed(4));
    var left = TOTAL - read;
    if (read >= TOTAL) {
      timeLeft.textContent = 'Finished';
    } else {
      timeLeft.textContent = left / WPM < 1 ? 'Under a minute left' : 'About ' + minutes(left) + ' min left';
    }
    var current = null;
    routeItems.forEach(function (li) {
      var passed = p >= parseFloat(li.getAttribute('data-at')) - 0.0005 && read > 0;
      li.classList.toggle('is-passed', passed);
      if (passed) current = li;
    });
    routeItems.forEach(function (li) {
      var a = li.querySelector('a');
      if (li === current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (read >= TOTAL) finished = true;
    var idx = read > 0 ? currentIndex() : 0;
    if (idx !== lastSavedIndex || finished) {
      lastSavedIndex = idx;
      clearTimeout(saveTimer);
      saveTimer = setTimeout(persist, 600);
    }
  }
  function persist() {
    var idx = lastSavedIndex;
    if (idx <= 0 && !finished) return; // nothing worth returning to yet
    save(KEY_PLACE, JSON.stringify({
      id: blocks[idx].id,
      w: +blocks[idx].getAttribute('data-w'),
      done: finished,
      t: Date.now()
    }));
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; update(); });
  }

  /* ---------- Returning readers ---------- */
  var resume = document.getElementById('resume');
  var resumeText = document.getElementById('resume-text');
  var resumeActions = document.getElementById('resume-actions');

  function openingWords(el, n) {
    var words = el.textContent.replace(/\s+/g, ' ').trim().split(' ');
    var s = words.slice(0, n).join(' ').replace(/[,;:—.]+$/, '');
    return s + (words.length > n ? '…' : '');
  }
  function button(label, cls, fn) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'control ' + cls;
    b.textContent = label;
    b.addEventListener('click', fn);
    return b;
  }
  function hideResume() { resume.hidden = true; }

  function goTo(el) {
    measure();
    el.scrollIntoView({ block: 'start', behavior: 'auto' });
    el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }

  function offerResume() {
    if (location.hash && document.getElementById(location.hash.slice(1))) return;
    var raw = load(KEY_PLACE);
    if (!raw) return;
    var place;
    try { place = JSON.parse(raw); } catch (e) { return; }
    var el = place && place.id && document.getElementById(place.id);
    if (!el || !text.contains(el)) return;

    if (place.done) {
      var when = '';
      try {
        when = ' on ' + new Date(place.t).toLocaleDateString(undefined, { month: 'long', day: 'numeric' });
      } catch (e) {}
      resumeText.textContent = 'Welcome back. You read to the end' + when + '. The essay starts again below.';
      resumeActions.appendChild(button('Close this note', 'control-quiet', function () {
        hideResume();
        document.getElementById('title').setAttribute('tabindex', '-1');
        document.getElementById('title').focus();
      }));
      resume.hidden = false;
      return;
    }

    var mins = Math.round(place.w / WPM);
    resumeText.textContent = '';
    resumeText.appendChild(document.createTextNode('Welcome back. You left off at the paragraph beginning '));
    var q = document.createElement('q');
    q.textContent = openingWords(el, 7);
    resumeText.appendChild(q);
    resumeText.appendChild(document.createTextNode(
      mins >= 1 ? ', about ' + mins + (mins === 1 ? ' minute' : ' minutes') + ' into the essay.' : ', near the start.'));
    resumeActions.appendChild(button('Continue where I left off', 'control-primary', function () {
      hideResume();
      el.classList.add('left-off');
      goTo(el);
    }));
    resumeActions.appendChild(button('Start from the beginning', 'control-quiet', function () {
      hideResume();
      goTo(blocks[0]);
    }));
    resume.hidden = false;
  }

  /* ---------- Panels (non-modal) ---------- */
  var panels = [
    { button: document.getElementById('landmarks-button'), panel: route, open: function (o) { route.classList.toggle('is-open', o); } },
    { button: document.getElementById('text-button'), panel: document.getElementById('text-panel'), open: function (o) { this.panel.hidden = !o; } }
  ];
  function isOpen(p) { return p.button.getAttribute('aria-expanded') === 'true'; }
  function setOpen(p, open, returnFocus) {
    p.button.setAttribute('aria-expanded', String(open));
    p.open(open);
    if (!open && returnFocus) p.button.focus();
  }
  panels.forEach(function (p) {
    p.button.addEventListener('click', function () {
      var open = !isOpen(p);
      panels.forEach(function (other) { if (other !== p && isOpen(other)) setOpen(other, false); });
      setOpen(p, open);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    panels.forEach(function (p) {
      var a = document.activeElement;
      if (isOpen(p)) setOpen(p, false, !a || a === document.body || p.panel.contains(a) || a === p.button);
    });
  });
  document.addEventListener('click', function (e) {
    panels.forEach(function (p) {
      if (isOpen(p) && !p.panel.contains(e.target) && !p.button.contains(e.target)) setOpen(p, false);
    });
  });
  // Choosing a landmark in the narrow panel closes it and moves focus to that paragraph.
  route.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a) return;
    var target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target) return;
    e.preventDefault();
    if (isOpen(panels[0])) setOpen(panels[0], false);
    history.pushState(null, '', a.getAttribute('href'));
    goTo(target);
  });
  // Close a panel when focus leaves it and its button (keyboard users tabbing on).
  panels.forEach(function (p) {
    p.panel.addEventListener('focusout', function (e) {
      if (!isOpen(p)) return;
      var to = e.relatedTarget;
      if (to && !p.panel.contains(to) && to !== p.button) setOpen(p, false);
    });
  });

  /* ---------- Text size ---------- */
  var sizeValue = document.getElementById('size-value');
  var smaller = document.getElementById('smaller');
  var larger = document.getElementById('larger');
  var scaleIndex = Math.max(0, SCALES.indexOf(parseFloat(getComputedStyle(root).getPropertyValue('--scale')) || 1));
  function showScale() {
    sizeValue.textContent = Math.round(SCALES[scaleIndex] * 100) + '%';
    var focused = document.activeElement;
    smaller.disabled = scaleIndex === 0;
    larger.disabled = scaleIndex === SCALES.length - 1;
    // A button that just became disabled loses focus; hand it to its partner.
    if (focused === smaller && smaller.disabled) larger.focus();
    if (focused === larger && larger.disabled) smaller.focus();
  }
  function setScale(i) {
    // Keep the reader's place: remember the block at the reading line and where it sat.
    var idx = currentIndex();
    var atTop = window.scrollY < 10;
    var before = blocks[idx].getBoundingClientRect().top;
    var frac = (barHeight() + window.innerHeight * 0.2 - before) / (blocks[idx].offsetHeight || 1);
    scaleIndex = i;
    root.style.setProperty('--scale', SCALES[i]);
    save(KEY_SCALE, String(SCALES[i]));
    showScale();
    if (!atTop) {
      var after = blocks[idx].getBoundingClientRect().top;
      var shift = (barHeight() + window.innerHeight * 0.2) - frac * blocks[idx].offsetHeight;
      window.scrollBy(0, after - shift);
    }
    measure();
    update();
  }
  smaller.addEventListener('click', function () { if (scaleIndex > 0) setScale(scaleIndex - 1); });
  larger.addEventListener('click', function () { if (scaleIndex < SCALES.length - 1) setScale(scaleIndex + 1); });
  showScale();

  /* ---------- Appearance ---------- */
  var radios = Array.prototype.slice.call(document.querySelectorAll('input[name="theme"]'));
  var savedTheme = root.getAttribute('data-theme') || 'system';
  radios.forEach(function (r) {
    r.checked = r.value === savedTheme;
    r.addEventListener('change', function () {
      if (!r.checked) return;
      if (r.value === 'system') { root.removeAttribute('data-theme'); save(KEY_THEME, null); }
      else { root.setAttribute('data-theme', r.value); save(KEY_THEME, r.value); }
    });
  });

  /* ---------- Place status ---------- */
  var placeStatus = document.getElementById('place-status');
  var forget = document.getElementById('forget');
  if (!storageOK) {
    placeStatus.textContent = 'This browser is not letting the page keep your place, so it will start at the top next time. To come back to a paragraph, use a landmark link or bookmark the page after choosing one.';
    forget.hidden = true;
  }
  forget.addEventListener('click', function () {
    save(KEY_PLACE, null);
    finished = false;
    lastSavedIndex = -1;
    placeStatus.textContent = 'Your place is forgotten. The page will keep it again as you read on.';
  });

  /* ---------- Start ---------- */
  measure();
  offerResume();
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); update(); });
  window.addEventListener('load', function () { measure(); update(); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') { clearTimeout(saveTimer); persist(); }
  });
  window.addEventListener('pagehide', function () { clearTimeout(saveTimer); persist(); });
})();
