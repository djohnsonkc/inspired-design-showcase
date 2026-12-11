/*
 * Inspired Design showcase: theme switcher.
 * One shared component for all eight themes. See switcher/README.md for the contract.
 * No dependencies, no network requests beyond its own stylesheet and local thumbnails.
 */
(function () {
  'use strict';

  // Set to true once switcher/thumbs/<id>.jpg exist for every theme.
  var THUMBNAILS = true;

  var THEMES = [
    { id: 'cinematic', name: 'Cinematic', brief: 'The manifesto unfolds as a scroll-driven story.', ambition: 'Showpiece' },
    { id: 'swiss', name: 'Swiss', brief: 'A strict grid and precise typography.', ambition: 'Balanced' },
    { id: 'brutalist', name: 'Brutalist', brief: 'Raw, loud and deliberately unpolished, but fully usable.', ambition: 'Balanced' },
    { id: 'editorial', name: 'Editorial', brief: 'Quiet, book-like, still and literate.', ambition: 'Quiet' },
    { id: 'maximalist', name: 'Maximalist', brief: 'Layered, rich and dense.', ambition: 'Showpiece' },
    { id: 'retro', name: 'Retro', brief: 'A print-era technical manual.', ambition: 'Balanced' },
    { id: 'luxury', name: 'Luxury', brief: 'Minimal restraint as the showpiece.', ambition: 'Showpiece' },
    { id: 'playful', name: 'Playful', brief: 'Warm, illustrated and interactive.', ambition: 'Balanced' }
  ];

  var SECTION_IDS = ['opening', 'this-theme', 'manifesto', 'how-it-works', 'evidence',
    'eight-designers', 'try-it', 'install', 'questions', 'footer'];

  var STORE_KEY = 'inspired-design-showcase:last-theme';
  var DEFAULT_TINT = { bg: '#16161a', text: '#f4f4f5', accent: '#9ecbff' };

  var script = document.currentScript ||
    document.querySelector('script[src*="switcher/switcher.js"]');
  if (!script) return;

  var scriptUrl = new URL(script.getAttribute('src'), document.baseURI);
  var siteRoot = new URL('../', scriptUrl);          // folder that holds switcher/
  var cssUrl = new URL('switcher.css', scriptUrl).href;
  var currentId = script.getAttribute('data-theme') || 'cinematic';
  var current = THEMES.filter(function (t) { return t.id === currentId; })[0] || THEMES[0];

  function themeUrl(id) {
    var path = id === 'cinematic' ? '' : 'themes/' + id + '/';
    // On file:// a folder URL shows a directory listing, so point at the file.
    if (siteRoot.protocol === 'file:') path += 'index.html';
    return new URL(path, siteRoot);
  }

  // ---- Last theme: remembered only to mark it in the panel. ----
  var lastId = null;
  try {
    lastId = window.localStorage.getItem(STORE_KEY);
    window.localStorage.setItem(STORE_KEY, current.id);
  } catch (e) { /* storage unavailable: no marker, nothing else changes */ }
  if (lastId === current.id) lastId = null;

  // ---- Reader's place: the section last viewed while scrolling. ----
  var section = null;
  if (location.hash && SECTION_IDS.indexOf(location.hash.slice(1)) !== -1) {
    section = location.hash.slice(1);
  }

  function readSection() {
    var probe = window.innerHeight * 0.35;
    var atBottom = window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
    var best = null, bestTop = -Infinity, nearest = null, nearestDist = Infinity;
    for (var i = 0; i < SECTION_IDS.length; i++) {
      var el = document.getElementById(SECTION_IDS[i]);
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (atBottom) {
        // At the end of the page the last visible section is the one being read.
        if (r.top < window.innerHeight && r.bottom > 0 && r.top > bestTop) {
          best = SECTION_IDS[i]; bestTop = r.top;
        }
        continue;
      }
      if (r.top <= probe && r.bottom > probe && r.top > bestTop) {
        best = SECTION_IDS[i]; bestTop = r.top;
      }
      var d = Math.min(Math.abs(r.top - probe), Math.abs(r.bottom - probe));
      if (d < nearestDist) { nearest = SECTION_IDS[i]; nearestDist = d; }
    }
    return best || nearest;
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      var s = readSection();
      if (s && s !== section) { section = s; refreshLinks(); }
    });
  }

  function withSection(url) {
    var u = new URL(url.href);
    u.hash = section ? section : '';
    return u.href;
  }

  // ---- Tint: three custom properties, contrast checked. ----
  function toRgb(value, probeEl) {
    probeEl.style.color = '';
    probeEl.style.color = value;
    var m = getComputedStyle(probeEl).color.match(/[\d.]+/g);
    if (!m || m.length < 3) return null;
    return { r: +m[0], g: +m[1], b: +m[2], a: m.length > 3 ? +m[3] : 1 };
  }
  function lum(c) {
    function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
    return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
  }
  function ratio(a, b) {
    var l1 = lum(a), l2 = lum(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function checkTint(host) {
    var cs = getComputedStyle(document.documentElement);
    var raw = {
      bg: cs.getPropertyValue('--switcher-bg').trim(),
      text: cs.getPropertyValue('--switcher-text').trim(),
      accent: cs.getPropertyValue('--switcher-accent').trim()
    };
    if (!raw.bg && !raw.text && !raw.accent) return;
    var probeEl = document.createElement('span');
    probeEl.style.display = 'none';
    document.body.appendChild(probeEl);
    var bg = toRgb(raw.bg || DEFAULT_TINT.bg, probeEl);
    var text = toRgb(raw.text || DEFAULT_TINT.text, probeEl);
    var accent = toRgb(raw.accent || DEFAULT_TINT.accent, probeEl);
    probeEl.remove();
    var ok = bg && text && accent && bg.a === 1 && text.a === 1 && accent.a === 1 &&
      ratio(text, bg) >= 4.5 && ratio(accent, bg) >= 3;
    if (!ok) {
      host.setAttribute('data-tint', 'rejected');
      if (window.console) console.warn('Theme switcher: tint rejected (needs opaque colors, text 4.5:1 and accent 3:1 against background). Using the default tint.');
    }
  }

  // ---- Build ----
  var host = document.createElement('inspired-switcher');
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = cssUrl;
  root.appendChild(link);

  var wrap = document.createElement('div');
  wrap.className = 'sw';
  wrap.setAttribute('data-open', 'false');

  var panel = document.createElement('nav');
  panel.className = 'sw-panel';
  panel.id = 'sw-panel';
  panel.setAttribute('aria-label', 'Themes');
  panel.hidden = true;

  var head = document.createElement('div');
  head.className = 'sw-head';
  head.innerHTML = '<p class="sw-title">Themes</p><p class="sw-sub">Same words. Different designer.</p>';
  panel.appendChild(head);

  var list = document.createElement('ul');
  list.className = 'sw-list';
  var anchors = [];

  THEMES.forEach(function (t) {
    var li = document.createElement('li');
    var a = document.createElement('a');
    a.className = 'sw-item';
    a.href = themeUrl(t.id).href;
    a.setAttribute('data-id', t.id);
    if (t.id === current.id) {
      a.setAttribute('aria-current', 'page');
      a.classList.add('is-current');
    }
    if (THUMBNAILS) {
      var img = document.createElement('img');
      img.className = 'sw-thumb';
      img.alt = '';
      img.width = 96;
      img.height = 60;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.setAttribute('data-src', new URL('thumbs/' + t.id + '.jpg', scriptUrl).href);
      a.appendChild(img);
    }
    var text = document.createElement('span');
    text.className = 'sw-text';
    var name = document.createElement('span');
    name.className = 'sw-name';
    name.textContent = t.name;
    text.appendChild(name);
    if (t.id === current.id) {
      var cur = document.createElement('span');
      cur.className = 'sw-badge sw-badge-current';
      cur.textContent = 'Current';
      text.appendChild(document.createTextNode(' '));
      text.appendChild(cur);
    } else if (t.id === lastId) {
      var last = document.createElement('span');
      last.className = 'sw-badge';
      last.textContent = 'Last visited';
      text.appendChild(document.createTextNode(' '));
      text.appendChild(last);
    }
    var brief = document.createElement('span');
    brief.className = 'sw-brief';
    brief.textContent = t.brief + ' ' + t.ambition + '.';
    text.appendChild(brief);
    a.appendChild(text);
    li.appendChild(a);
    list.appendChild(li);
    anchors.push({ el: a, url: themeUrl(t.id) });
  });
  panel.appendChild(list);

  var button = document.createElement('button');
  button.type = 'button';
  button.className = 'sw-button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'sw-panel');
  button.innerHTML = '<span class="sw-label"></span>' +
    '<svg class="sw-chevron" aria-hidden="true" focusable="false" viewBox="0 0 12 12" width="12" height="12">' +
    '<path d="M2.5 7.5 6 4l3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  button.querySelector('.sw-label').textContent = 'Theme: ' + current.name;

  // Button first in the DOM so Tab moves from it into the panel; CSS shows the panel above.
  wrap.appendChild(button);
  wrap.appendChild(panel);
  root.appendChild(wrap);

  function refreshLinks() {
    anchors.forEach(function (x) { x.el.href = withSection(x.url); });
  }

  var thumbsLoaded = false;
  function loadThumbs() {
    if (thumbsLoaded || !THUMBNAILS) return;
    thumbsLoaded = true;
    Array.prototype.forEach.call(root.querySelectorAll('img[data-src]'), function (img) {
      img.src = img.getAttribute('data-src');
    });
  }

  function isOpen() { return wrap.getAttribute('data-open') === 'true'; }

  function open() {
    if (isOpen()) return;
    var s = readSection();
    if (s) section = s;
    refreshLinks();
    loadThumbs();
    panel.hidden = false;
    // Next frame so the entrance transition runs from the closed state.
    window.requestAnimationFrame(function () { wrap.setAttribute('data-open', 'true'); });
    button.setAttribute('aria-expanded', 'true');
    var cur = panel.querySelector('.is-current');
    if (cur && cur.scrollIntoView) cur.scrollIntoView({ block: 'nearest' });
  }

  function close(returnFocus) {
    if (!isOpen() && panel.hidden) return;
    wrap.setAttribute('data-open', 'false');
    button.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    if (returnFocus) button.focus();
  }

  button.addEventListener('click', function () {
    if (button.getAttribute('aria-expanded') === 'true') close(false); else open();
  });

  // Escape closes from the button or anywhere in the panel; focus returns to the button.
  wrap.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      e.preventDefault();
      e.stopPropagation();
      close(true);
    }
  });

  // Escape also works while focus is elsewhere, as long as the panel is open.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      var inside = document.activeElement === host || document.activeElement === document.body;
      close(inside);
    }
  });

  // Non-modal: focus moving into the page, or a click outside, closes the panel.
  wrap.addEventListener('focusout', function (e) {
    var to = e.relatedTarget;
    if (to && !host.contains(to) && !root.contains(to)) close(false);
  });
  document.addEventListener('pointerdown', function (e) {
    if (button.getAttribute('aria-expanded') !== 'true') return;
    var path = e.composedPath ? e.composedPath() : [];
    if (path.indexOf(host) === -1) close(false);
  });

  // Any other link on the page that points at a theme also keeps the reader's place.
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var u;
    try { u = new URL(a.href); } catch (err) { return; }
    if (u.hash) return;
    for (var i = 0; i < anchors.length; i++) {
      var t = anchors[i].url;
      if (u.origin === t.origin && u.pathname === t.pathname) {
        var s = readSection();
        if (s) section = s;
        a.href = withSection(t);
        return;
      }
    }
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  function mount() {
    document.body.appendChild(host);
    checkTint(host);
    if (!section) section = readSection();
    refreshLinks();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
