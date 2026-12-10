/* Exhibit theme behavior. Everything here enhances content already in the HTML. */
(function () {
  'use strict';

  var THEME_KEY = 'inspired-design-showcase.theme';
  var TRIED_KEY = 'inspired-design-showcase.exhibit.tried';
  var VISITED_KEY = 'inspired-design-showcase.exhibit.entered';
  var THEME_ID = 'exhibit';
  var SECTION_IDS = ['introduction', 'what-it-is', 'philosophy', 'how-it-works', 'ambition', 'modes',
    'design-systems', 'quality', 'installation', 'compatibility', 'examples', 'about-these-themes', 'credits'];
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function store(kind, key, value) {
    try { window[kind].setItem(key, value); return true; } catch (e) { return false; }
  }
  function read(kind, key) {
    try { return window[kind].getItem(key); } catch (e) { return null; }
  }

  /* Arriving on this page stores this theme */
  store('localStorage', THEME_KEY, THEME_ID);

  /* ---------- Section in view (contract rule) ---------- */
  var sections = SECTION_IDS.map(function (id) { return document.getElementById(id); }).filter(Boolean);
  function sectionInView() {
    var line = window.innerHeight * 0.3;
    var current = null;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s; });
    return current;
  }

  /* ---------- Disclosures in the bar ---------- */
  var openDisclosure = null;
  function setupDisclosure(btn, panel) {
    function close(returnFocus) {
      btn.setAttribute('aria-expanded', 'false');
      panel.classList.remove('is-open');
      if (openDisclosure && openDisclosure.btn === btn) openDisclosure = null;
      if (returnFocus) btn.focus();
    }
    function open() {
      if (openDisclosure && openDisclosure.btn !== btn) openDisclosure.close(false);
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
      openDisclosure = { btn: btn, panel: panel, close: close };
    }
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-expanded') === 'true') close(false); else open();
    });
    var wrap = btn.parentNode;
    wrap.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { e.preventDefault(); close(true); }
    });
    wrap.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !wrap.contains(e.relatedTarget)) close(false);
    });
    return close;
  }
  var themeBtn = $('#theme-btn'), themeList = $('#theme-list');
  var planBtn = $('#plan-btn'), planList = $('#plan-list');
  var closeTheme = setupDisclosure(themeBtn, themeList);
  var closePlan = setupDisclosure(planBtn, planList);
  document.addEventListener('click', function (e) {
    if (openDisclosure && !openDisclosure.btn.parentNode.contains(e.target)) openDisclosure.close(false);
  });
  $$('a', planList).forEach(function (a) { a.addEventListener('click', function () { closePlan(false); }); });

  /* ---------- Theme switcher ---------- */
  $$('a[data-theme]', themeList).forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return;
      var id = a.getAttribute('data-theme');
      e.preventDefault();
      if (id === THEME_ID) { closeTheme(true); return; } /* choosing the current theme does nothing but close the list */
      store('localStorage', THEME_KEY, id);
      var s = sectionInView();
      var url = a.getAttribute('href') + (s ? '#' + s.id : '');
      window.location.href = url;
    });
  });

  /* ---------- Where am I ---------- */
  var whereRoom = $('#whereami-room');
  var roomLinks = $$('[data-room]');
  var lastId = null;
  function updateHere() {
    var s = sectionInView() || sections[0];
    if (!s || s.id === lastId) return;
    lastId = s.id;
    whereRoom.textContent = s.getAttribute('data-name') || s.id;
    roomLinks.forEach(function (l) {
      var here = l.getAttribute('data-room') === s.id;
      l.classList.toggle('is-here', here);
      if (l.closest('#plan-list')) {
        if (here) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
      }
    });
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; updateHere(); });
  }, { passive: true });
  window.addEventListener('resize', updateHere);
  window.addEventListener('hashchange', function () { lastId = null; updateHere(); });

  /* ---------- Tried marks ---------- */
  var tried = {};
  (read('sessionStorage', TRIED_KEY) || '').split(',').forEach(function (id) { if (id) tried[id] = true; });
  function paintTried() {
    $$('[data-tried-for]').forEach(function (el) {
      var on = !!tried[el.getAttribute('data-tried-for')];
      el.textContent = on ? 'tried' : 'not tried';
      el.classList.toggle('is-tried', on);
    });
  }
  function markTried(id) {
    if (tried[id]) return;
    tried[id] = true;
    store('sessionStorage', TRIED_KEY, Object.keys(tried).join(','));
    paintTried();
  }
  paintTried();

  function flash(el) {
    el.classList.remove('is-flash');
    void el.offsetWidth;
    el.classList.add('is-flash');
  }
  function say(el, text) { el.textContent = text; flash(el); }

  /* ---------- Philosophy: three disciplines ---------- */
  (function () {
    var names = { ux: 'UX foundations', intel: 'Design intelligence', craft: 'Thoughtful craftsmanship' };
    var order = ['ux', 'intel', 'craft'];
    var stand = $('.stand'), out = $('#philo-readout');
    var buttons = $$('.switch');
    function lower(s) { return s.replace(/\b(Design|Thoughtful)\b/g, function (w) { return w.toLowerCase(); }); }
    function list(arr) {
      if (arr.length === 1) return arr[0];
      return arr.slice(0, -1).join(', ') + ' and ' + arr[arr.length - 1];
    }
    function render() {
      var off = order.filter(function (k) { return $('.switch[data-leg="' + k + '"]').getAttribute('aria-pressed') === 'false'; });
      var on = order.filter(function (k) { return off.indexOf(k) < 0; });
      $$('.leg', stand).forEach(function (leg) { leg.classList.toggle('is-off', off.indexOf(leg.getAttribute('data-leg')) >= 0); });
      var state = 'stand';
      if (off.length === 1) state = off[0] === 'ux' ? 'tilt-left' : off[0] === 'craft' ? 'tilt-right' : 'sag';
      else if (off.length > 1) state = 'fall';
      stand.setAttribute('data-state', state);
      var text;
      if (off.length === 0) text = 'All three disciplines are on, and the work stands. Switch one off.';
      else if (off.length === 1) text = names[off[0]] + ' is off. The work fails here, and ' + lower(list(on.map(function (k) { return names[k]; }))) + ' do not excuse it. All three are essential.';
      else if (off.length === 2) text = list(off.map(function (k) { return names[k]; })) + ' are off. Each failure counts on its own; ' + lower(names[on[0]]) + ' does not excuse either.';
      else text = 'All three disciplines are off. Nothing holds the work up.';
      say(out, text);
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        markTried('philosophy');
        render();
      });
    });
  })();

  /* ---------- How it works: scale to the job ---------- */
  (function () {
    var depth = $('.depth'), out = $('#job-readout');
    var text = {
      'new': 'A new product, page or flow: every step.',
      component: 'A component: a short version of the process.',
      fix: 'A small fix: scope preserved.',
      audit: 'An audit: read-only.'
    };
    $$('input[name="job"]').forEach(function (r) {
      r.addEventListener('change', function () {
        depth.setAttribute('data-job', r.value);
        say(out, text[r.value]);
        markTried('how-it-works');
      });
    });
  })();

  /* ---------- Ambition: the knob ---------- */
  (function () {
    var knob = $('.knob'), spec = $('.specimen'), page = $('.spec-page'), out = $('#ambition-readout');
    var rows = $$('#ambition .table tbody tr');
    var idx = { quiet: 0, balanced: 1, showpiece: 2 };
    var text = {
      quiet: 'Quiet. Finish lives in states, typography and detail. The signature moment may be still.',
      balanced: 'Balanced, the default. One signature moment people clearly notice, plus designed transitions for the main state changes.',
      showpiece: 'Showpiece. The signature moment is the centerpiece, where the brief supports it. Accessibility and reduced motion still apply.'
    };
    function set(level, announce) {
      knob.setAttribute('data-level', level);
      spec.setAttribute('data-level', level);
      page.classList.remove('is-swap'); void page.offsetWidth; page.classList.add('is-swap');
      rows.forEach(function (tr, i) { tr.classList.toggle('is-lit', i === idx[level]); });
      if (announce) say(out, text[level] + ' What gets built: unchanged, the same 5 parts.');
    }
    $$('input[name="ambition"]').forEach(function (r) {
      r.addEventListener('change', function () { set(r.value, true); markTried('ambition'); });
    });
    set('balanced', false);

    var sorterOut = $('#sorter-readout');
    var words = {
      quiet: { kind: 'scale', text: '“quiet” is a word about stakes or scale. Ambition can be inferred from it, and the inference is stated.' },
      launch: { kind: 'scale', text: '“launch” is a word about stakes or scale. Ambition can be inferred from it, and the inference is stated.' },
      playful: { kind: 'personality', text: '“playful” is a personality word. Ambition is never inferred from it.' },
      exploratory: { kind: 'personality', text: '“exploratory” is a personality word. Ambition is never inferred from it.' },
      blank: { kind: 'blank', text: 'Blank, with no words about stakes or scale: Balanced, the default.' }
    };
    $$('.word').forEach(function (b) {
      b.setAttribute('data-kind', words[b.getAttribute('data-word')].kind);
      b.addEventListener('click', function () {
        $$('.word').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
        say(sorterOut, words[b.getAttribute('data-word')].text);
        markTried('ambition');
      });
    });
  })();

  /* ---------- Modes ---------- */
  (function () {
    var box = $('.modebox'), out = $('#mode-readout');
    var rows = $$('#modes .table tbody tr');
    var order = ['create', 'extend', 'refine', 'audit'];
    var text = {
      create: 'Create: a new surface with no existing visual language to follow.',
      extend: 'Extend: add to an existing product or design system.',
      refine: 'Refine: improve something that exists without changing what it does.',
      audit: 'Audit: review and report, without editing unless asked.'
    };
    function set(mode, announce) {
      box.setAttribute('data-mode', mode);
      rows.forEach(function (tr, i) { tr.classList.toggle('is-lit', order[i] === mode); });
      if (announce) say(out, text[mode]);
    }
    $$('input[name="mode"]').forEach(function (r) {
      r.addEventListener('change', function () { set(r.value, true); markTried('modes'); });
    });
    set('create', false);
  })();

  /* ---------- Design systems ---------- */
  (function () {
    var tray = $('.tray'), out = $('#policy-readout');
    var rows = $$('#design-systems .table tbody tr');
    var order = ['strict', 'controlled', 'free'];
    var text = {
      strict: 'Strict: approved components and semantic tokens only. The gap is reported, not papered over. The default for an established system.',
      controlled: 'Controlled extension: follow the system and propose a justified, labeled addition to fill the gap.',
      free: 'Creative freedom: define a coherent visual language for this audience and task, as reusable tokens. The default for new work.'
    };
    function set(p, announce) {
      tray.setAttribute('data-policy', p);
      rows.forEach(function (tr, i) { tr.classList.toggle('is-lit', order[i] === p); });
      if (announce) say(out, text[p]);
    }
    $$('input[name="policy"]').forEach(function (r) {
      r.addEventListener('change', function () { set(r.value, true); markTried('design-systems'); });
    });
    set('strict', false);
  })();

  /* ---------- Quality gate ---------- */
  (function () {
    var groups = ['foundation', 'identity', 'polish'];
    var label = { foundation: 'Foundation', identity: 'Identity', polish: 'Polish' };
    var val = { pass: 'Pass', needs: 'Needs work', nv: 'Not verified' };
    var out = $('#gate-readout');
    function current(g) { var c = $('input[name="g-' + g + '"]:checked'); return c ? c.value : 'nv'; }
    function render() {
      var st = groups.map(current);
      var lines = [];
      lines.push(groups.map(function (g, i) { return (i + 1) + ' ' + label[g] + ': ' + val[st[i]] + '.'; }).join(' '));
      var firstFail = st.indexOf('needs');
      groups.forEach(function (g, i) {
        var row = $('.gate-row[data-group="' + g + '"]');
        var unexcused = firstFail >= 0 && i > firstFail && st[i] === 'pass';
        row.classList.toggle('is-unexcused', unexcused);
        if (unexcused) lines.push(label[g] + "’s Pass does not excuse " + label[groups[firstFail]] + "’s Needs work.");
      });
      if (st.indexOf('nv') >= 0) {
        var nv = groups.filter(function (g, i) { return st[i] === 'nv'; }).map(function (g) { return label[g]; });
        lines.push((nv.length === 1 ? nv[0] + ' is' : nv.join(' and ') + ' are') + ' reported as Not verified, never claimed as Pass.');
      }
      if (st.every(function (s) { return s === 'pass'; })) lines.push('All three groups pass, each with its evidence.');
      out.innerHTML = '';
      lines.forEach(function (t) { var p = document.createElement('p'); p.textContent = t; out.appendChild(p); });
      flash(out);
    }
    $$('.gate input').forEach(function (r) {
      r.addEventListener('change', function () { render(); markTried('quality'); });
    });
  })();

  /* ---------- Copy commands ---------- */
  (function () {
    var status = $('#copy-status');
    function fallbackCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    function selectCode(code) {
      var range = document.createRange(); range.selectNodeContents(code);
      var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    }
    $$('.code[data-copy]').forEach(function (block) {
      var btn = $('.copy', block), code = $('code', block), btnText = $('.copy-text', btn);
      var timer;
      function result(ok) {
        clearTimeout(timer);
        btn.classList.toggle('is-ok', ok); btn.classList.toggle('is-fail', !ok);
        btnText.textContent = ok ? 'Copied' : 'Failed';
        if (ok) status.textContent = 'Copied ' + btn.getAttribute('data-label') + '.';
        else { selectCode(code); status.textContent = 'Copy failed. The text is selected; press Ctrl+C or Command+C to copy it.'; }
        markTried('installation');
        timer = setTimeout(function () { btnText.textContent = 'Copy'; btn.classList.remove('is-ok', 'is-fail'); }, 2400);
      }
      btn.addEventListener('click', function () {
        var text = code.textContent;
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(text).then(function () { result(true); }, function () { result(fallbackCopy(text)); });
        } else {
          result(fallbackCopy(text));
        }
      });
    });
  })();

  /* ---------- Entrance: rooms light in reading order, once per visit ---------- */
  (function () {
    var plan = $('.hallplan');
    if (!plan || reduceMotion || location.hash || read('sessionStorage', VISITED_KEY)) return;
    store('sessionStorage', VISITED_KEY, '1');
    var links = $$('.room-link', plan);
    links.forEach(function (l, i) { l.style.transitionDelay = (i * 40) + 'ms'; });
    plan.classList.add('is-entering');
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        plan.classList.remove('is-entering');
        plan.classList.add('is-lit');
        setTimeout(function () { links.forEach(function (l) { l.style.transitionDelay = ''; }); }, 900);
      });
    });
  })();

  /* ---------- Keep focused controls clear of the sticky bar ---------- */
  var bar = $('.bar');
  document.addEventListener('focusin', function (e) {
    if (!bar || bar.contains(e.target)) return;
    var r = e.target.getBoundingClientRect();
    var h = bar.getBoundingClientRect().bottom;
    if (r.top < h + 8) window.scrollBy({ top: r.top - h - 16, behavior: 'instant' });
  });

  /* ---------- Arrival with a fragment ---------- */
  function arrive() {
    var id = location.hash.slice(1);
    var target = id && document.getElementById(id);
    if (target && SECTION_IDS.indexOf(id) >= 0) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    lastId = null; updateHere();
  }
  if (document.readyState === 'complete') arrive(); else window.addEventListener('load', arrive);
  updateHere();
})();
