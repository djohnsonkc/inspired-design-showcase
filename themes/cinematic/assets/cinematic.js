/* Cinematic theme: scroll-linked staging and the brief composer. No network requests. */
(function () {
  'use strict';
  var root = document.documentElement;

  /* ---------- Scene strip: mark the scene holding the line 35% down ---------- */
  var sceneEls = Array.prototype.slice.call(document.querySelectorAll('[data-scene]'));
  var stripLinks = {};
  Array.prototype.forEach.call(document.querySelectorAll('.strip a'), function (a) {
    stripLinks[a.getAttribute('href').slice(1)] = a;
  });
  var currentId = null;
  function markStrip(vh) {
    var line = vh * 0.35, id = sceneEls[0].id;
    for (var i = 0; i < sceneEls.length; i++) {
      var r = sceneEls[i].getBoundingClientRect();
      if (r.top <= line) id = sceneEls[i].id;
    }
    if (id !== currentId) {
      if (currentId && stripLinks[currentId]) stripLinks[currentId].removeAttribute('aria-current');
      if (stripLinks[id]) stripLinks[id].setAttribute('aria-current', 'step');
      currentId = id;
    }
  }

  /* ---------- Staging: only when motion is welcome ---------- */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var wide = window.matchMedia('(min-width: 900px)');
  var opening = document.getElementById('opening');
  var pan = document.querySelector('[data-pan]');
  var board = document.querySelector('[data-track]');
  var shots = Array.prototype.slice.call(document.querySelectorAll('[data-shot]'));
  var lit = sceneEls.concat(shots);
  var travel = 0, ticking = false;

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function litFor(r, vh) {
    var c = vh / 2;
    if (r.top <= c && r.bottom >= c) return 1;
    var d = r.top > c ? r.top - c : c - r.bottom;
    return clamp(1 - d / (vh * 0.6));
  }
  function measure() {
    travel = 0;
    if (!root.classList.contains('cine') || !wide.matches || !pan) { if (pan) pan.style.removeProperty('--travel'); return; }
    var stage = pan.firstElementChild;
    var cs = getComputedStyle(stage);
    var inner = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    travel = Math.max(0, Math.round(board.scrollWidth - inner));
    pan.style.setProperty('--travel', travel + 'px');
  }
  function frame() {
    ticking = false;
    var vh = window.innerHeight;
    markStrip(vh);
    if (!root.classList.contains('cine')) return;
    var r = opening.getBoundingClientRect();
    var span = r.height - vh;
    opening.style.setProperty('--p', span > 0 ? clamp(-r.top / span).toFixed(4) : 0);
    for (var i = 0; i < lit.length; i++) {
      lit[i].style.setProperty('--lit', litFor(lit[i].getBoundingClientRect(), vh).toFixed(3));
    }
    if (travel > 0) {
      var pr = pan.getBoundingClientRect();
      pan.style.setProperty('--pp', clamp(-pr.top / travel).toFixed(4));
    }
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }

  function setMode() {
    if (reduce.matches) {
      root.classList.remove('cine');
      opening.style.removeProperty('--p');
      lit.forEach(function (el) { el.style.removeProperty('--lit'); });
    } else {
      root.classList.add('cine');
    }
    measure();
    frame();
  }
  function onChange(mq, fn) { if (mq.addEventListener) mq.addEventListener('change', fn); else mq.addListener(fn); }
  onChange(reduce, setMode);
  onChange(wide, function () { measure(); frame(); });

  // Keep the hash target in place when layout height changes on load.
  var hash = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  setMode();
  if (hash) hash.scrollIntoView();

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', function () { measure(); request(); });

  /* ---------- Copy helper ---------- */
  function selectText(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return Promise.reject(new Error('Clipboard not available'));
  }

  /* ---------- Brief composer ---------- */
  var form = document.getElementById('compose');
  var out = document.getElementById('out');
  var copyBtn = document.getElementById('copy-brief');
  var status = document.getElementById('brief-status');
  var AUD = {
    clinic: ['a booking page', 'first-time clinic patients', 'pick a time without calling'],
    essay: ['an essay page', 'readers of a long essay', 'read comfortably to the end'],
    warehouse: ['a shipments dashboard', 'shift leads in a warehouse', 'see which shipments are late first'],
    plants: ['a plant swap site', 'neighbors swapping plants', 'offer a cutting and find one nearby']
  };
  var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
  var copiedTimer = null;

  function val(name) {
    var c = form.querySelector('input[name="' + name + '"]:checked');
    return c ? c.value : '';
  }
  function render() {
    var a = val('audience'), f = val('feel'), m = val('ambition');
    clearTimeout(copiedTimer);
    copyBtn.textContent = 'Copy brief';
    status.textContent = '';
    if (!a && !f && !m) {
      out.textContent = EMPTY; out.setAttribute('data-state', 'empty'); copyBtn.disabled = true; return;
    }
    if (!a || !f || !m) {
      var miss = [];
      if (!a) miss.push('an audience');
      if (!f) miss.push('a feel');
      if (!m) miss.push('an ambition');
      out.textContent = 'Still to pick: ' + miss.join(', ') + '.';
      out.setAttribute('data-state', 'partial'); copyBtn.disabled = true; return;
    }
    var t = AUD[a];
    out.textContent =
      'Use the inspired-design skill.\n' +
      'Build ' + t[0] + ' for ' + t[1] + ' so they can ' + t[2] + '.\n' +
      'Personality: ' + f.toLowerCase() + '.\n' +
      'Ambition: ' + m + '.\n' +
      'Mode: Create. Design system: none.\n' +
      'Done when: [write one checkable criterion].';
    out.setAttribute('data-state', 'filled');
    copyBtn.disabled = false;
  }
  form.addEventListener('change', render);
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function () { setTimeout(render, 0); });
  copyBtn.addEventListener('click', function () {
    if (copyBtn.disabled) return;
    copyText(out.textContent).then(function () {
      copyBtn.textContent = 'Copied';
      status.textContent = 'Copied';
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(function () { copyBtn.textContent = 'Copy brief'; status.textContent = ''; }, 2000);
    }, function () {
      status.textContent = 'Could not copy. Select the brief and copy it yourself.';
      selectText(out);
    });
  });
  render();

  /* ---------- Install command copy ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    var src = document.getElementById(btn.getAttribute('data-copy'));
    var msg = btn.closest('.route').querySelector('.status');
    var label = btn.getAttribute('data-label');
    var timer = null;
    btn.addEventListener('click', function () {
      copyText(src.textContent).then(function () {
        btn.textContent = 'Copied'; msg.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(function () { btn.textContent = label; msg.textContent = ''; }, 2000);
      }, function () {
        msg.textContent = 'Could not copy. Select the command and copy it yourself.';
        selectText(src);
      });
    });
  });
})();
