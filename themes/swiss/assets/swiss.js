/* Inspired Design: Swiss theme. Grid overlay, index position, brief composer, copy. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- Grid overlay ---------- */
  var toggle = document.querySelector('.grid-toggle');
  var cols = document.querySelectorAll('.grid-overlay span');
  for (var i = 0; i < cols.length; i++) cols[i].style.setProperty('--i', i);
  if (toggle) {
    toggle.addEventListener('click', function () {
      var on = toggle.getAttribute('aria-pressed') !== 'true';
      toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
      root.classList.toggle('grid-on', on);
    });
  }

  /* ---------- Index: mark the section being read ---------- */
  var ids = ['opening', 'this-theme', 'manifesto', 'how-it-works', 'evidence',
    'eight-designers', 'try-it', 'install', 'questions', 'footer'];
  var list = document.querySelector('.index-list');
  var links = {};
  ids.forEach(function (id) {
    var a = list && list.querySelector('a[href="#' + id + '"]');
    if (a) links[id] = a;
  });
  var marker = document.createElement('span');
  marker.className = 'index-marker';
  marker.setAttribute('aria-hidden', 'true');
  if (list) list.appendChild(marker);

  var currentId = null;
  function readSection() {
    var probe = window.innerHeight * 0.35;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atBottom) return 'footer';
    var best = ids[0];
    for (var j = 0; j < ids.length; j++) {
      var el = document.getElementById(ids[j]);
      if (el && el.getBoundingClientRect().top <= probe) best = ids[j];
    }
    return best;
  }
  function place() {
    var a = links[currentId];
    if (!a || !list) return;
    var y = a.offsetTop;
    marker.style.setProperty('--y', y + 'px');
    marker.style.width = a.offsetWidth + 'px';
    marker.style.left = a.offsetLeft + 'px';
    marker.classList.add('is-on');
  }
  function update() {
    var id = readSection();
    if (id === currentId) return;
    if (currentId && links[currentId]) links[currentId].removeAttribute('aria-current');
    currentId = id;
    if (links[id]) links[id].setAttribute('aria-current', 'true');
    place();
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; update(); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { place(); onScroll(); }, { passive: true });
  window.addEventListener('load', function () {
    update();
    /* Smooth scrolling only for in-page jumps after arrival, so #id links land at once. */
    window.setTimeout(function () { root.classList.add('is-ready'); }, 50);
  });
  update();

  /* ---------- Copy helper ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard not available'));
  }
  function selectNode(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* selection unavailable */ }
  }

  /* ---------- Brief composer ---------- */
  var AUDIENCES = {
    clinic: { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    essay: { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    warehouse: { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    plants: { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  };
  var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
  var form = document.getElementById('composer');
  var out = document.getElementById('brief');
  var copyBtn = document.getElementById('copy-brief');
  var status = document.getElementById('brief-status');
  var copiedTimer = null;

  function value(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }
  function setOutput(text, state) {
    if (out.textContent === text && out.getAttribute('data-state') === state) return;
    out.textContent = text;
    out.setAttribute('data-state', state);
    out.classList.remove('is-swapping');
    void out.offsetWidth;
    out.classList.add('is-swapping');
  }
  function resetCopy() {
    if (copiedTimer) { clearTimeout(copiedTimer); copiedTimer = null; }
    copyBtn.textContent = 'Copy brief';
    copyBtn.classList.remove('is-done');
  }
  function render() {
    var a = value('audience'), f = value('feel'), m = value('ambition');
    resetCopy();
    status.textContent = '';
    if (!a && !f && !m) {
      setOutput(EMPTY, 'empty');
      copyBtn.disabled = true;
      return;
    }
    if (!a || !f || !m) {
      var missing = [];
      if (!a) missing.push('an audience');
      if (!f) missing.push('a feel');
      if (!m) missing.push('an ambition');
      setOutput('Still to pick: ' + missing.join(', ') + '.', 'partial');
      copyBtn.disabled = true;
      return;
    }
    var aud = AUDIENCES[a];
    var text = 'Use the inspired-design skill.\n' +
      'Build ' + aud.thing + ' for ' + aud.who + ' so they can ' + aud.job + '.\n' +
      'Personality: ' + f.toLowerCase() + '.\n' +
      'Ambition: ' + m + '.\n' +
      'Mode: Create. Design system: none.\n' +
      'Done when: [write one checkable criterion].';
    setOutput(text, 'filled');
    copyBtn.disabled = false;
  }

  if (form) {
    form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('reset', function () {
      window.setTimeout(render, 0);
    });
    copyBtn.addEventListener('click', function () {
      if (out.getAttribute('data-state') !== 'filled') return;
      var text = out.textContent;
      copyText(text).then(function () {
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('is-done');
        status.classList.add('vh');
        status.textContent = 'Copied';
        copiedTimer = window.setTimeout(function () {
          copyBtn.textContent = 'Copy brief';
          copyBtn.classList.remove('is-done');
          status.textContent = '';
          copiedTimer = null;
        }, 2000);
      }, function () {
        status.classList.remove('vh');
        status.textContent = 'Could not copy. Select the brief and copy it yourself.';
        selectNode(out);
      });
    });
    render();
  }

  /* ---------- Install command copy ---------- */
  var installBtn = document.getElementById('copy-install');
  var installCmd = document.getElementById('install-cmd');
  var installStatus = document.getElementById('install-status');
  var installTimer = null;
  if (installBtn && installCmd) {
    installBtn.addEventListener('click', function () {
      copyText(installCmd.textContent.trim()).then(function () {
        if (installTimer) clearTimeout(installTimer);
        installBtn.textContent = 'Copied';
        installBtn.classList.add('is-done');
        installStatus.classList.add('vh');
        installStatus.textContent = 'Copied';
        installTimer = window.setTimeout(function () {
          installBtn.textContent = 'Copy command';
          installBtn.classList.remove('is-done');
          installStatus.textContent = '';
        }, 2000);
      }, function () {
        installStatus.classList.remove('vh');
        installStatus.textContent = 'Could not copy. Select the command and copy it yourself.';
        selectNode(installCmd);
      });
    });
  }
})();
