/* Drawing the World: hero pull-back, maps menu, index highlights, deep-zoom viewer. No dependencies. */
(function () {
  'use strict';
  var doc = document;
  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
  var plates = Array.prototype.slice.call(doc.querySelectorAll('.plate'));
  var byId = {};
  plates.forEach(function (p) { byId[p.id] = p; });

  /* ---------------- Hero: scroll-linked pull-back ---------------- */
  var hero = doc.querySelector('.hero');
  var track = doc.querySelector('.hero-track');
  var win = doc.querySelector('.hero-window');
  var canvas = doc.querySelector('.hero-canvas');
  var heroOn = false, heroTick = false;
  var focus = track ? track.getAttribute('data-focus').split(',').map(Number) : null;

  function heroUpdate() {
    heroTick = false;
    if (!heroOn) return;
    var r = track.getBoundingClientRect();
    var frameH = win.offsetHeight;
    var span = Math.max(1, r.height - frameH - 40);
    var barH = doc.getElementById('top-bar').offsetHeight;
    var p = Math.min(1, Math.max(0, (barH + 16 - r.top) / span));
    var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
    var cw = canvas.offsetWidth, ch = canvas.offsetHeight;
    var ww = win.offsetWidth;
    // start: the detail region fills the window width
    var s0 = Math.max(1, Math.min(ww / (cw * focus[2]), 6));
    var s = Math.pow(s0, 1 - e);
    var fxp = focus[0] * cw, fyp = focus[1] * ch;
    var left = canvas.offsetLeft;
    var dx = (ww / 2 - (left + fxp)) * (1 - e);
    var dy = (ch / 2 - fyp) * (1 - e);
    canvas.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px) scale(' + s.toFixed(4) + ')';
  }
  function heroSchedule() { if (!heroTick) { heroTick = true; requestAnimationFrame(heroUpdate); } }
  function heroMode() {
    if (!hero) return;
    heroOn = !reduceMQ.matches;
    hero.classList.toggle('is-zoom', heroOn);
    if (heroOn) {
      canvas.style.setProperty('--fx', (focus[0] * 100) + '%');
      canvas.style.setProperty('--fy', (focus[1] * 100) + '%');
      heroUpdate();
    } else {
      canvas.style.transform = '';
    }
  }
  if (hero) {
    heroMode();
    window.addEventListener('scroll', heroSchedule, { passive: true });
    window.addEventListener('resize', heroSchedule);
    if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', heroMode);
  }

  /* ---------------- Maps menu (non-modal disclosure) ---------------- */
  var menuBtn = doc.querySelector('.maps-btn');
  var panel = doc.getElementById('maps-panel');
  function setMenu(open, returnFocus) {
    menuBtn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (!open && returnFocus) menuBtn.focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(panel.hidden); });
  panel.addEventListener('click', function (ev) { if (ev.target.closest('a')) setMenu(false); });
  doc.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !panel.hidden) { setMenu(false, true); }
  });
  doc.addEventListener('click', function (ev) {
    if (!panel.hidden && !ev.target.closest('.maps-menu')) setMenu(false);
  });
  doc.addEventListener('focusin', function (ev) {
    if (!panel.hidden && !ev.target.closest('.maps-menu') && !ev.target.closest('dialog')) setMenu(false);
  });

  /* ---------------- Where am I: header + menu current item ---------------- */
  var nowEl = doc.querySelector('.now');
  var nowDate = doc.querySelector('.now-date');
  var nowTitle = doc.querySelector('.now-title');
  var menuLinks = Array.prototype.slice.call(panel.querySelectorAll('a'));
  var current = null;
  function setCurrent(p) {
    if (p === current) return;
    current = p;
    menuLinks.forEach(function (a) {
      if (p && a.getAttribute('href') === '#' + p.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
    if (p) {
      nowDate.textContent = p.getAttribute('data-date');
      nowTitle.textContent = p.getAttribute('data-title');
    }
    nowEl.classList.toggle('is-on', !!p);
  }
  function whereAmI() {
    var line = window.innerHeight * 0.4, found = null;
    for (var i = 0; i < plates.length; i++) {
      var r = plates[i].getBoundingClientRect();
      if (r.top <= line && r.bottom > line) { found = plates[i]; break; }
    }
    setCurrent(found);
  }
  var whereTick = false;
  window.addEventListener('scroll', function () {
    if (!whereTick) { whereTick = true; requestAnimationFrame(function () { whereTick = false; whereAmI(); }); }
  }, { passive: true });
  whereAmI();

  /* ---------------- Time index: link <-> tick ---------------- */
  var ticks = {};
  Array.prototype.forEach.call(doc.querySelectorAll('.tick'), function (t) { ticks[t.getAttribute('data-year')] = t; });
  Array.prototype.forEach.call(doc.querySelectorAll('.index-list a'), function (a) {
    var t = ticks[a.getAttribute('data-year')];
    function on() { t && t.classList.add('is-hot'); }
    function off() { t && t.classList.remove('is-hot'); }
    a.addEventListener('mouseenter', on); a.addEventListener('mouseleave', off);
    a.addEventListener('focus', on); a.addEventListener('blur', off);
  });

  /* ---------------- Viewer ---------------- */
  var dlg = doc.getElementById('viewer');
  if (!dlg || typeof dlg.showModal !== 'function') return; // links fall back to the full image file
  var stage = dlg.querySelector('.v-stage');
  var img = dlg.querySelector('.v-img');
  var zoomOut = dlg.querySelector('[data-act="out"]');
  var zoomIn = dlg.querySelector('[data-act="in"]');
  var infoBtn = dlg.querySelector('[data-act="info"]');
  var info = dlg.querySelector('.v-info');
  var zoomEl = dlg.querySelector('.v-zoom');
  var loadEl = dlg.querySelector('.v-load');
  var wideMQ = window.matchMedia('(min-width: 60em)');

  var st = { i: -1, W: 1, H: 1, s: 1, x: 0, y: 0, fit: 1, max: 3 };
  var opener = null, loadToken = 0, infoChosen = null;

  function stageSize() { return { w: stage.clientWidth, h: stage.clientHeight }; }
  function clamp() {
    var z = stageSize(), w = st.W * st.s, h = st.H * st.s;
    st.x = w <= z.w ? (z.w - w) / 2 : Math.min(0, Math.max(z.w - w, st.x));
    st.y = h <= z.h ? (z.h - h) / 2 : Math.min(0, Math.max(z.h - h, st.y));
  }
  function render(animate) {
    clamp();
    stage.classList.toggle('is-anim', !!animate && !reduceMQ.matches);
    img.style.transform = 'translate(' + st.x.toFixed(2) + 'px,' + st.y.toFixed(2) + 'px) scale(' + st.s.toFixed(5) + ')';
    var pctTxt = Math.round(st.s * 100) + '% of full size';
    if (st.s <= st.fit * 1.001) pctTxt = 'Whole map';
    zoomEl.textContent = pctTxt;
    zoomOut.disabled = st.s <= st.fit * 1.001;
    zoomIn.disabled = st.s >= st.max * 0.999;
  }
  function computeFit() {
    var z = stageSize();
    st.fit = Math.min(z.w / st.W, z.h / st.H);
    st.max = Math.max(st.fit * 2, 3);
  }
  function zoomAt(factor, px, py, animate) {
    var ns = Math.min(st.max, Math.max(st.fit, st.s * factor));
    st.x = px - (px - st.x) * (ns / st.s);
    st.y = py - (py - st.y) * (ns / st.s);
    st.s = ns;
    render(animate);
  }
  function centre() { var z = stageSize(); return [z.w / 2, z.h / 2]; }
  function fitAll(animate) { computeFit(); st.s = st.fit; st.x = 0; st.y = 0; render(animate); }
  function lookAt(fx, fy, frac) {
    // show the loupe region filling about 70% of the shorter stage side
    computeFit();
    var z = stageSize();
    var regionPx = frac * st.W;
    st.s = Math.min(st.max, Math.max(st.fit, (Math.min(z.w, z.h) * 0.7) / regionPx));
    st.x = z.w / 2 - fx * st.W * st.s;
    st.y = z.h / 2 - fy * st.H * st.s;
    render(false);
  }

  function setInfo(open) {
    info.hidden = !open;
    infoBtn.setAttribute('aria-expanded', String(open));
    computeFit();
    if (st.s < st.fit) st.s = st.fit;
    render(false);
  }

  function load(i, mode) {
    var p = plates[i];
    st.i = i;
    st.W = +p.getAttribute('data-w'); st.H = +p.getAttribute('data-h');
    dlg.querySelector('.v-date').textContent = p.getAttribute('data-date');
    dlg.querySelector('.v-name').textContent = p.getAttribute('data-title');
    dlg.querySelector('.v-q').textContent = p.querySelector('.question').textContent;
    dlg.querySelector('.v-story').textContent = p.querySelector('.story').textContent;
    dlg.querySelector('.v-desc').textContent = p.querySelector('.desc').textContent;
    var holding = p.querySelector('.holding');
    dlg.querySelector('.v-maker').textContent = p.querySelector('.maker').textContent + (holding ? '. ' + holding.textContent : '');
    stage.setAttribute('aria-label', p.getAttribute('data-title') + '. ' + p.querySelector('.desc').textContent);
    img.style.width = st.W + 'px';
    img.style.height = st.H + 'px';
    img.style.backgroundColor = p.querySelector('.frame').style.backgroundColor;
    img.src = p.getAttribute('data-std');

    var token = ++loadToken;
    var full = new Image();
    var slow = setTimeout(function () { if (token === loadToken) loadEl.textContent = 'loading full detail…'; }, 400);
    full.onload = function () {
      clearTimeout(slow);
      if (token !== loadToken) return;
      img.src = full.src;
      loadEl.textContent = '';
    };
    full.onerror = function () {
      clearTimeout(slow);
      if (token !== loadToken) return;
      loadEl.textContent = 'full detail could not load, showing the standard image';
    };
    loadEl.textContent = '';
    full.src = p.getAttribute('data-full');

    dlg.querySelector('[data-act="prev"]').disabled = i === 0;
    dlg.querySelector('[data-act="next"]').disabled = i === plates.length - 1;
    history.replaceState(null, '', '#view-' + p.id);

    if (mode === 'detail') {
      var f = p.getAttribute('data-focus').split(',').map(Number);
      lookAt(f[0], f[1], f[2]);
    } else {
      fitAll(false);
    }
  }

  function open(i, mode, from) {
    opener = from || null;
    setMenu(false);
    var wantInfo = infoChosen !== null ? infoChosen : wideMQ.matches;
    info.hidden = !wantInfo;
    infoBtn.setAttribute('aria-expanded', String(wantInfo));
    if (!dlg.open) dlg.showModal();
    doc.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { load(i, mode); });
    stage.focus({ preventScroll: true });
  }
  function close() { if (dlg.open) dlg.close(); }
  dlg.addEventListener('close', function () {
    doc.documentElement.style.overflow = '';
    loadToken++;
    var p = plates[st.i];
    if (p) history.replaceState(null, '', '#' + p.id);
    if (!p) return;
    if (opener && p.contains(opener)) {
      opener.focus({ preventScroll: true }); // same map: back where they were
    } else {
      // moved to another map inside the viewer, or arrived by link: go to that map's plate
      p.scrollIntoView({ block: 'start' });
      p.querySelector('.examine').focus({ preventScroll: true });
    }
  });
  dlg.addEventListener('cancel', function () { /* Escape: native close, handled above */ });

  doc.addEventListener('click', function (ev) {
    var a = ev.target.closest('.js-view');
    if (!a || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    var p = a.closest('.plate');
    if (!p) return;
    ev.preventDefault();
    open(plates.indexOf(p), a.getAttribute('data-zoom') === 'detail' ? 'detail' : 'fit', a);
  });

  dlg.querySelector('.v-tools').addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b || b.disabled) return;
    var c = centre();
    switch (b.getAttribute('data-act')) {
      case 'in': zoomAt(1.6, c[0], c[1], true); break;
      case 'out': zoomAt(1 / 1.6, c[0], c[1], true); break;
      case 'fit': fitAll(true); break;
      case 'info': infoChosen = info.hidden; setInfo(info.hidden); break;
      case 'prev': if (st.i > 0) load(st.i - 1); break;
      case 'next': if (st.i < plates.length - 1) load(st.i + 1); break;
      case 'close': close(); break;
    }
  });

  // keyboard on the stage
  stage.addEventListener('keydown', function (ev) {
    var step = ev.shiftKey ? 240 : 80, c = centre(), k = ev.key, used = true;
    if (k === 'ArrowLeft') { st.x += step; render(true); }
    else if (k === 'ArrowRight') { st.x -= step; render(true); }
    else if (k === 'ArrowUp') { st.y += step; render(true); }
    else if (k === 'ArrowDown') { st.y -= step; render(true); }
    else if (k === '+' || k === '=' || k === 'Add') zoomAt(1.6, c[0], c[1], true);
    else if (k === '-' || k === '_' || k === 'Subtract') zoomAt(1 / 1.6, c[0], c[1], true);
    else if (k === '0' || k === 'Home') fitAll(true);
    else used = false;
    if (used) ev.preventDefault();
  });

  // wheel
  stage.addEventListener('wheel', function (ev) {
    ev.preventDefault();
    var r = stage.getBoundingClientRect();
    var d = ev.deltaY * (ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 400 : 1);
    zoomAt(Math.exp(-d * 0.0018), ev.clientX - r.left, ev.clientY - r.top, false);
  }, { passive: false });

  // pointers: drag to pan, two fingers to pinch, double tap / double click to zoom
  var pts = {}, pinch = null, lastTap = 0, moved = false;
  function count() { return Object.keys(pts).length; }
  function two() { var k = Object.keys(pts); return [pts[k[0]], pts[k[1]]]; }
  stage.addEventListener('pointerdown', function (ev) {
    stage.setPointerCapture(ev.pointerId);
    pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
    moved = false;
    if (count() === 2) {
      var t = two();
      pinch = { d: Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y), s: st.s };
    }
    stage.classList.add('is-dragging');
  });
  stage.addEventListener('pointermove', function (ev) {
    var prev = pts[ev.pointerId];
    if (!prev) return;
    var r = stage.getBoundingClientRect();
    if (count() === 1) {
      var dx = ev.clientX - prev.x, dy = ev.clientY - prev.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) moved = true;
      st.x += dx; st.y += dy;
      pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      render(false);
    } else if (count() === 2 && pinch) {
      var before = two();
      var mx0 = (before[0].x + before[1].x) / 2, my0 = (before[0].y + before[1].y) / 2;
      pts[ev.pointerId] = { x: ev.clientX, y: ev.clientY };
      var t = two();
      var mx = (t[0].x + t[1].x) / 2, my = (t[0].y + t[1].y) / 2;
      var d = Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y);
      st.x += mx - mx0; st.y += my - my0;
      moved = true;
      zoomAt((pinch.s * d / pinch.d) / st.s, mx - r.left, my - r.top, false);
    }
  });
  function up(ev) {
    if (!pts[ev.pointerId]) return;
    delete pts[ev.pointerId];
    if (count() < 2) pinch = null;
    if (count() === 0) stage.classList.remove('is-dragging');
    if (ev.type === 'pointerup' && !moved && ev.pointerType === 'touch') {
      var now = Date.now();
      if (now - lastTap < 300) {
        var r = stage.getBoundingClientRect();
        zoomAt(2, ev.clientX - r.left, ev.clientY - r.top, true);
        lastTap = 0;
      } else lastTap = now;
    }
  }
  stage.addEventListener('pointerup', up);
  stage.addEventListener('pointercancel', up);
  stage.addEventListener('dblclick', function (ev) {
    var r = stage.getBoundingClientRect();
    zoomAt(ev.shiftKey ? 0.5 : 2, ev.clientX - r.left, ev.clientY - r.top, true);
  });

  // keep the view sensible when the stage changes size
  if (window.ResizeObserver) {
    new ResizeObserver(function () {
      if (!dlg.open || st.i < 0) return;
      var wasFit = st.s <= st.fit * 1.001;
      computeFit();
      if (wasFit) st.s = st.fit;
      st.s = Math.max(st.s, st.fit);
      render(false);
    }).observe(stage);
  }

  /* ---------------- Deep links ---------------- */
  function fromHash() {
    var h = decodeURIComponent(location.hash.slice(1));
    if (h.indexOf('view-') === 0) {
      var p = byId[h.slice(5)];
      if (p) {
        p.scrollIntoView({ block: 'start' });
        open(plates.indexOf(p), 'fit', null);
      }
    }
  }
  fromHash();
  window.addEventListener('load', function () {
    requestAnimationFrame(function () { doc.documentElement.classList.add('is-ready'); });
  });
  window.addEventListener('hashchange', function () { if (!dlg.open) fromHash(); });
})();
