/* Maximalist theme: plates, section bar, composer and copy. No network requests. */
(function () {
  'use strict';

  var reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* Word textures, built from manifesto strings already on the page. Decorative. */
  document.querySelectorAll('[data-texture]').forEach(function (el) {
    var words = el.getAttribute('data-texture').split('|');
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 48; i++) {
      var s = document.createElement('span');
      s.textContent = words[i % words.length];
      frag.appendChild(s);
      frag.appendChild(document.createTextNode(' '));
    }
    el.appendChild(frag);
  });

  /* Signature: plates register, then follow the pointer by depth. */
  var plates = document.querySelector('.plates');
  if (plates) {
    var all = plates.querySelectorAll('.plate');
    var last = all[all.length - 1];
    var settle = function () { plates.classList.add('settled'); };
    if (reduceMQ.matches || !last) { settle(); }
    else {
      last.addEventListener('animationend', settle, { once: true });
      setTimeout(settle, 2600);
    }
    var hero = document.getElementById('opening');
    var frame = 0, px = 0, py = 0;
    var apply = function () {
      frame = 0;
      plates.style.setProperty('--mx', px.toFixed(3));
      plates.style.setProperty('--my', py.toFixed(3));
    };
    hero.addEventListener('pointermove', function (e) {
      if (reduceMQ.matches || e.pointerType !== 'mouse' || !plates.classList.contains('settled')) return;
      var r = hero.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - 0.5) * 2;
      py = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!frame) frame = requestAnimationFrame(apply);
    });
    hero.addEventListener('pointerleave', function () {
      px = 0; py = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    });
  }

  /* Headings lock into register the first time their section appears. */
  var heads = document.querySelectorAll('.h2[data-reg]');
  if ('IntersectionObserver' in window && !reduceMQ.matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('reg'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    heads.forEach(function (h) { io.observe(h); });
  } else {
    heads.forEach(function (h) { h.classList.add('reg'); });
  }

  /* Section bar: current section and the Sections menu. */
  var ids = ['opening', 'this-theme', 'manifesto', 'how-it-works', 'evidence',
    'eight-designers', 'try-it', 'install', 'questions', 'footer'];
  var names = {
    'opening': 'Opening', 'this-theme': 'This theme', 'manifesto': 'What the skill believes',
    'how-it-works': 'From brief to hand-off', 'evidence': 'How it was tested',
    'eight-designers': 'Same words, eight designers', 'try-it': 'Write a brief',
    'install': 'Install', 'questions': 'Questions', 'footer': 'Credits and links'
  };
  var current = document.getElementById('bar-current');
  var btn = document.getElementById('sections-btn');
  var panel = document.getElementById('sections-panel');
  var panelLinks = panel.querySelectorAll('a');
  var ticking = false;
  var updateCurrent = function () {
    ticking = false;
    var line = window.innerHeight * 0.35, found = ids[0];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.getBoundingClientRect().top <= line) found = ids[i];
    }
    if (current.textContent !== names[found]) current.textContent = names[found];
    panelLinks.forEach(function (a) {
      if (a.getAttribute('href') === '#' + found) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateCurrent); }
  }, { passive: true });
  updateCurrent();

  var setOpen = function (open, refocus) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    panel.hidden = !open;
    if (!open && refocus) btn.focus();
  };
  btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { setOpen(false, true); }
  });
  document.addEventListener('click', function (e) {
    if (!panel.hidden && !e.target.closest('.bar-menu')) setOpen(false);
  });
  document.addEventListener('focusin', function (e) {
    if (!panel.hidden && !e.target.closest('.bar-menu')) setOpen(false);
  });

  /* Copy helper with the manifesto's copied and failed states. */
  var selectText = function (el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  };
  var copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard not available'));
  };

  /* Brief composer */
  var form = document.getElementById('composer');
  var out = document.getElementById('brief-out');
  var copyBtn = document.getElementById('copy-brief');
  var status = document.getElementById('brief-status');
  var audiences = [
    { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  ];
  var copyTimer = 0;
  var value = function (name) {
    var c = form.querySelector('input[name="' + name + '"]:checked');
    return c ? c.value : null;
  };
  var render = function () {
    var a = value('audience'), f = value('feel'), m = value('ambition');
    clearTimeout(copyTimer);
    copyBtn.textContent = 'Copy brief';
    copyBtn.classList.remove('is-done');
    status.textContent = '';
    status.className = 'status';
    if (a === null && f === null && m === null) {
      out.dataset.state = 'empty';
      out.textContent = 'Pick an audience, a feel and an ambition to write your brief.';
      copyBtn.disabled = true;
      return;
    }
    if (a === null || f === null || m === null) {
      var missing = [];
      if (a === null) missing.push('an audience');
      if (f === null) missing.push('a feel');
      if (m === null) missing.push('an ambition');
      out.dataset.state = 'partial';
      out.textContent = 'Still to pick: ' + missing.join(', ') + '.';
      copyBtn.disabled = true;
      return;
    }
    var aud = audiences[Number(a)];
    out.dataset.state = 'filled';
    out.textContent = 'Use the inspired-design skill.\n' +
      'Build ' + aud.thing + ' for ' + aud.who + ' so they can ' + aud.job + '.\n' +
      'Personality: ' + f.toLowerCase() + '.\n' +
      'Ambition: ' + m + '.\n' +
      'Mode: Create. Design system: none.\n' +
      'Done when: [write one checkable criterion].';
    copyBtn.disabled = false;
  };
  form.addEventListener('change', render);
  form.addEventListener('reset', function () { setTimeout(render, 0); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  copyBtn.addEventListener('click', function () {
    if (out.dataset.state !== 'filled') return;
    copyText(out.textContent).then(function () {
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('is-done');
      status.className = 'status is-ok';
      status.textContent = 'Copied';
      clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        copyBtn.textContent = 'Copy brief';
        copyBtn.classList.remove('is-done');
        status.textContent = '';
      }, 2000);
    }, function () {
      status.className = 'status is-error';
      status.textContent = 'Could not copy. Select the brief and copy it yourself.';
      selectText(out);
    });
  });
  render();

  /* Install copy buttons */
  var installStatus = document.getElementById('install-status');
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    var timer = 0;
    var label = b.getAttribute('data-label');
    b.addEventListener('click', function () {
      var src = document.getElementById(b.getAttribute('data-copy'));
      copyText(src.textContent).then(function () {
        b.textContent = 'Copied';
        b.classList.add('is-done');
        installStatus.className = 'status is-ok';
        installStatus.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(function () {
          b.textContent = label;
          b.classList.remove('is-done');
          installStatus.textContent = '';
        }, 2000);
      }, function () {
        installStatus.className = 'status is-error';
        installStatus.textContent = 'Could not copy. Select the text and copy it yourself.';
        selectText(src);
      });
    });
  });
})();
