/* Halfwheel Bike Repair: booking prototype. No network requests; nothing is sent. */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // English page, so English dates, in the visitor's own English variant where we can tell.
  var LOCALE = ((navigator.languages || [navigator.language || 'en']).filter(function (l) { return /^en\b/i.test(l); })[0]) || 'en';

  /* ---------- Real content from the brief ---------- */
  var SERVICES = {
    flat:       { name: 'Flat tire repair',  price: 15,  days: 0 },
    brakes:     { name: 'Brake adjustment',  price: 25,  days: 0 },
    tuneup:     { name: 'Basic tune-up',     price: 75,  days: 1 },
    drivetrain: { name: 'Drivetrain clean',  price: 60,  days: 1 },
    overhaul:   { name: 'Full overhaul',     price: 225, days: 3 },
    ebike:      { name: 'E-bike diagnostic', price: 50,  days: 1, bring: 'Bring your charger.' },
    unsure:     { name: 'Not sure',          price: null, days: null }
  };
  var STEPS = ['service', 'time', 'details', 'review'];
  var STEP_TITLES = { service: 'Service', time: 'Drop-off time', details: 'Your details', review: 'Review', done: 'Booked' };
  var OPEN_DOW = [2, 3, 4, 5, 6];            // Tuesday to Saturday
  var SLOT_TIMES = [[8, 0], [8, 30], [9, 0], [9, 30], [10, 0], [10, 30], [11, 0]];
  var CAP = 3;                               // bikes per slot
  var SHOW_DAYS = 10;

  /* ---------- Formatting ---------- */
  // Non-breaking spaces keep "December 16" and "8:00 AM" on one line.
  function fmtDay(d) { return d.toLocaleDateString(LOCALE, { weekday: 'long', month: 'long', day: 'numeric' }).replace(/ (\d{1,2})\b/g, ' $1').replace(/(\d{1,2}) (?=[A-Z])/g, '$1 '); }
  function fmtTime(h, m) { return new Date(2000, 0, 1, h, m).toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' }).replace(/\s/g, ' '); }
  var moneyFmt = new Intl.NumberFormat(LOCALE, { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 });
  function money(n) { return moneyFmt.format(n); }
  function slotLabel(i) { return fmtTime(SLOT_TIMES[i][0], SLOT_TIMES[i][1]); }

  /* ---------- Dates ---------- */
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function fromIso(s) { var p = s.split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function isOpen(d) { return OPEN_DOW.indexOf(d.getDay()) !== -1; }
  function nextOpenDays(from, n) {
    var d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    var out = [];
    while (out.length < n) { d.setDate(d.getDate() + 1); if (isOpen(d)) out.push(new Date(d)); }
    return out;
  }
  function addOpenDays(date, n) {
    var d = new Date(date), c = 0;
    while (c < n) { d.setDate(d.getDate() + 1); if (isOpen(d)) c++; }
    return d;
  }

  /* ---------- Sample availability (representative data, labeled in the footer) ---------- */
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  var DAYS = nextOpenDays(new Date(), SHOW_DAYS);
  var avail = {};
  DAYS.forEach(function (d, i) {
    var key = iso(d);
    avail[key] = SLOT_TIMES.map(function (t, j) {
      var h = hash(key + '#' + j) % 10;
      return h < 3 ? 3 : h < 5 ? 2 : h < 7 ? 1 : 0;   // bikes already booked
    });
    if (i === 2) avail[key] = avail[key].map(function () { return CAP; }); // one fully booked day
  });
  (function () { // first day always has a mix, so its states are visible
    var a = avail[iso(DAYS[0])];
    a[0] = 2; a[1] = 3; a[3] = Math.min(a[3], 1);
  })();

  /* ---------- State, kept across Back, browser back and reload ---------- */
  var KEY = 'halfwheel-booking-v1';
  var blank = function () {
    return { service: '', problem: '', day: '', slot: -1, name: '', phone: '', email: '', bike: '', note: '', ref: '', booked: false, filled: [] };
  };
  var state = blank();
  try {
    var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (saved && typeof saved === 'object') state = Object.assign(blank(), saved);
  } catch (e) { /* storage unavailable: start fresh */ }
  (state.filled || []).forEach(function (f) { if (avail[f.day]) avail[f.day][f.slot] = CAP; });
  if (state.day && !avail[state.day]) { state.day = ''; state.slot = -1; }
  if (state.day && state.slot >= 0 && avail[state.day][state.slot] >= CAP && !state.booked) state.slot = -1;
  if (!SERVICES[state.service]) state.service = '';

  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }

  function openCount(key) { return avail[key].filter(function (b) { return b < CAP; }).length; }

  /* ---------- Elements ---------- */
  var form = $('#booking');
  var announcer = $('#announcer');
  var tag = $('#tag');
  var stamp = $('#stamp');
  var current = null;

  function announce(msg) {
    announcer.textContent = '';
    window.setTimeout(function () { announcer.textContent = msg; }, 60);
  }

  /* ---------- Static text that depends on locale ---------- */
  $('#hours').textContent = 'Open Tuesday to Saturday, ' + fmtTime(8, 0) + ' to ' + fmtTime(18, 0);
  $('#step-time .step-sub').textContent = 'Drop-off is ' + fmtTime(8, 0) + ' to ' + fmtTime(11, 0) +
    ', every 30 minutes, up to 3 bikes in each slot.';

  /* ---------- Derived values ---------- */
  function readyText(long) {
    var s = SERVICES[state.service];
    if (!s) return '';
    if (s.days === null) return 'Depends on what we find';
    if (!state.day) return s.days === 0 ? 'Same day as drop-off' : (s.days + (s.days === 1 ? ' day' : ' days') + ' after drop-off');
    var d = fromIso(state.day);
    if (s.days === 0) return long ? 'the same day, ' + fmtDay(d) : fmtDay(d) + ' (same day)';
    return fmtDay(addOpenDays(d, s.days));
  }
  function dropoffText() {
    if (!state.day || state.slot < 0) return '';
    return fmtDay(fromIso(state.day)) + ', ' + slotLabel(state.slot);
  }
  function priceText() {
    var s = SERVICES[state.service];
    if (!s) return '';
    return s.price === null ? 'Free inspection' : money(s.price);
  }
  function serviceText() {
    var s = SERVICES[state.service];
    if (!s) return '';
    return s.price === null ? 'Not sure: check it at drop-off' : s.name;
  }
  function noteText() {
    var parts = [];
    if (state.service === 'unsure' && state.problem.trim()) parts.push('Problem: ' + state.problem.trim());
    if (state.note.trim()) parts.push(state.note.trim());
    return parts.join('\n');
  }
  function phoneValid() { var n = state.phone.replace(/\D/g, '').length; return n >= 7 && n <= 15; }
  function emailValid() { var e = state.email.trim(); return !e || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }
  function detailsValid() { return state.name.trim() !== '' && phoneValid() && emailValid(); }

  /* ---------- The repair tag ---------- */
  var lastValues = {};
  function setLine(line, value, writeAnim) {
    var row = $('.tl[data-line="' + line + '"]', tag);
    var tv = $('.tv', row);
    var filled = !!value;
    row.classList.toggle('is-filled', filled);
    var btn = $('.tag-change', row);
    if (btn) btn.hidden = !filled || state.booked;
    if (tv.textContent !== value) {
      tv.textContent = value;
      tv.style.whiteSpace = line === 'note' ? 'pre-line' : '';
      if (filled && writeAnim && lastValues[line] !== value) {
        row.classList.remove('just-written');
        void row.offsetWidth;
        row.classList.add('just-written');
        window.setTimeout(function () { row.classList.remove('just-written'); }, 700);
      }
    }
    lastValues[line] = value;
    return filled;
  }
  function updateTag(anim) {
    var a = anim !== false;
    var n = 0;
    n += setLine('service', serviceText(), a);
    n += setLine('price', priceText(), a);
    n += setLine('dropoff', dropoffText(), a);
    n += setLine('ready', state.day ? readyText(false) : '', a);
    n += setLine('name', state.name.trim(), a);
    n += setLine('phone', phoneValid() ? state.phone.trim() : '', a);
    n += setLine('bike', state.bike, a);
    n += setLine('note', noteText(), a);
    document.body.setAttribute('data-filled', n ? '1' : '0');
    $('#tag-ref').textContent = state.booked ? state.ref : ' ';
  }

  /* ---------- Step 1: service ---------- */
  var unsureBox = $('#unsure-box');
  function syncService() {
    $$('input[name="service"]').forEach(function (r) { r.checked = r.value === state.service; });
    unsureBox.hidden = state.service !== 'unsure';
    $('#f-problem').value = state.problem;
  }
  form.addEventListener('change', function (e) {
    var t = e.target;
    if (t.name === 'service') {
      state.service = t.value;
      unsureBox.hidden = state.service !== 'unsure';
      if (state.service === 'ebike' && !state.bike) { state.bike = 'E-bike'; syncBike(); }
      hideErr('service');
      renderReady();
      updateTag(); save();
    } else if (t.name === 'day') {
      state.day = t.value; state.slot = -1;
      hideErr('slot'); $('#err-filled').hidden = true;
      renderSlots(); renderReady(); updateTag(); save();
    } else if (t.name === 'slot') {
      state.slot = Number(t.value);
      hideErr('slot'); $('#err-filled').hidden = true;
      $$('.slot.just-filled').forEach(function (s) { s.classList.remove('just-filled'); });
      updateTag(); save();
    } else if (t.name === 'bike') {
      state.bike = t.value; updateTag(); save();
    }
  });

  /* ---------- Step 2: days and slots ---------- */
  var dayGrid = $('#day-grid');
  var slotGrid = $('#slot-grid');
  function renderDays() {
    dayGrid.innerHTML = '';
    OPEN_DOW.forEach(function (dow) {
      var ref = new Date(2024, 0, 7 + dow); // 7 Jan 2024 was a Sunday
      var h = document.createElement('div');
      h.className = 'day-wk'; h.setAttribute('aria-hidden', 'true');
      h.textContent = ref.toLocaleDateString(LOCALE, { weekday: 'short' });
      dayGrid.appendChild(h);
    });
    var lead = OPEN_DOW.indexOf(DAYS[0].getDay());
    for (var i = 0; i < lead; i++) {
      var blankCell = document.createElement('div'); blankCell.setAttribute('aria-hidden', 'true');
      dayGrid.appendChild(blankCell);
    }
    DAYS.forEach(function (d) {
      var key = iso(d), open = openCount(key);
      var label = document.createElement('label');
      label.className = 'day' + (open ? '' : ' is-full');
      var input = document.createElement('input');
      input.type = 'radio'; input.name = 'day'; input.value = key;
      input.checked = state.day === key;
      input.setAttribute('aria-label', fmtDay(d) + ', ' + (open ? open + (open === 1 ? ' time open' : ' times open') : 'full'));
      var face = document.createElement('span');
      face.className = 'day-face'; face.setAttribute('aria-hidden', 'true');
      face.innerHTML = '<span class="day-num"></span><span class="day-mon"></span><span class="day-left"></span>';
      $('.day-num', face).textContent = d.getDate();
      $('.day-mon', face).textContent = d.toLocaleDateString(LOCALE, { month: 'short' });
      $('.day-left', face).textContent = open ? open + ' open' : 'Full';
      label.appendChild(input); label.appendChild(face);
      dayGrid.appendChild(label);
    });
  }
  function renderSlots() {
    slotGrid.innerHTML = '';
    var full = $('#day-full');
    full.hidden = true;
    if (!state.day) { $('#slots-legend').textContent = 'Time'; return; }
    var d = fromIso(state.day);
    $('#slots-legend').textContent = 'Time on ' + fmtDay(d);
    if (!openCount(state.day)) {
      var next = DAYS.filter(function (x) { return x > d && openCount(iso(x)); })[0] ||
                 DAYS.filter(function (x) { return openCount(iso(x)); })[0];
      $('#day-full-msg').textContent = 'No drop-off times left on ' + fmtDay(d) + '.';
      var btn = $('#next-open-day');
      if (next) {
        btn.hidden = false;
        btn.textContent = 'Show ' + fmtDay(next);
        btn.dataset.day = iso(next);
      } else { btn.hidden = true; }
      full.hidden = false;
      return;
    }
    SLOT_TIMES.forEach(function (t, j) {
      var booked = avail[state.day][j], left = CAP - booked, isFull = left <= 0;
      var label = document.createElement('label');
      label.className = 'slot' + (isFull ? ' is-full' : '');
      var input = document.createElement('input');
      input.type = 'radio'; input.name = 'slot'; input.value = String(j);
      input.disabled = isFull;
      input.checked = state.slot === j;
      input.setAttribute('aria-label', slotLabel(j) + ', ' + (isFull ? 'full' : left + ' of 3 spaces left'));
      var face = document.createElement('span');
      face.className = 'slot-face'; face.setAttribute('aria-hidden', 'true');
      var hooks = '';
      for (var k = 0; k < CAP; k++) hooks += '<i class="' + (k < booked ? 'taken' : '') + '"></i>';
      face.innerHTML = '<span class="slot-time"></span><span class="slot-cap"><span class="hooks">' + hooks + '</span><span class="cap-t"></span></span>';
      $('.slot-time', face).textContent = slotLabel(j);
      $('.cap-t', face).textContent = isFull ? 'Full' : left + ' left';
      label.appendChild(input); label.appendChild(face);
      slotGrid.appendChild(label);
    });
  }
  $('#next-open-day').addEventListener('click', function () {
    var key = this.dataset.day;
    state.day = key; state.slot = -1; save();
    var r = $('input[name="day"][value="' + key + '"]');
    if (r) r.checked = true;
    renderSlots(); renderReady(); updateTag();
    var first = $('input[name="slot"]:not(:disabled)');
    if (first) first.focus();
    announce('Showing times for ' + fmtDay(fromIso(key)) + '.');
  });
  function renderReady() {
    var p = $('#ready-note');
    var s = SERVICES[state.service];
    if (!s || !state.day || !openCount(state.day)) { p.hidden = true; return; }
    p.hidden = false;
    p.innerHTML = '';
    if (s.days === null) {
      p.textContent = 'How long it takes depends on what we find when you drop it off. We call when it is ready.';
      return;
    }
    p.appendChild(document.createTextNode(s.name + ' is usually ready '));
    var b = document.createElement('strong'); b.textContent = readyText(true);
    p.appendChild(b);
    p.appendChild(document.createTextNode('. We call when it is.'));
  }

  /* ---------- Step 3: details ---------- */
  var fields = { name: $('#f-name'), phone: $('#f-phone'), email: $('#f-email'), note: $('#f-note') };
  function syncDetails() {
    Object.keys(fields).forEach(function (k) { fields[k].value = state[k]; });
    syncBike();
  }
  function syncBike() { $$('input[name="bike"]').forEach(function (r) { r.checked = r.value === state.bike; }); }
  Object.keys(fields).forEach(function (k) {
    fields[k].addEventListener('input', function () {
      state[k] = fields[k].value;
      if (fields[k].getAttribute('aria-invalid') === 'true') {
        var ok = k === 'name' ? state.name.trim() !== '' : k === 'phone' ? phoneValid() : k === 'email' ? emailValid() : true;
        if (ok) hideErr(k);
      }
      updateTag(false); save();
    });
    fields[k].addEventListener('change', function () { updateTag(true); });
  });
  $('#f-problem').addEventListener('input', function () { state.problem = this.value; updateTag(false); save(); });
  $('#f-problem').addEventListener('change', function () { updateTag(true); });

  /* ---------- Errors ---------- */
  function showErr(k) {
    $('#err-' + k).hidden = false;
    if (fields[k]) fields[k].setAttribute('aria-invalid', 'true');
  }
  function hideErr(k) {
    $('#err-' + k).hidden = true;
    if (fields[k]) fields[k].removeAttribute('aria-invalid');
  }
  function errText(k) { return $('#err-' + k + ' span').textContent; }

  function validate(step) {
    var problems = [], focusEl = null;
    if (step === 'service') {
      if (!state.service) {
        showErr('service'); problems.push(errText('service'));
        focusEl = $('input[name="service"]');
      }
    } else if (step === 'time') {
      if (!state.day || state.slot < 0) {
        showErr('slot'); problems.push(errText('slot'));
        focusEl = $('input[name="slot"]:not(:disabled)') || (!$('#next-open-day').hidden && $('#next-open-day')) || $('input[name="day"]');
      }
    } else if (step === 'details') {
      ['name', 'phone', 'email'].forEach(function (k) {
        var ok = k === 'name' ? state.name.trim() !== '' : k === 'phone' ? phoneValid() : emailValid();
        if (ok) { hideErr(k); return; }
        showErr(k); problems.push(errText(k));
        if (!focusEl) focusEl = fields[k];
      });
    }
    if (problems.length) {
      announce((problems.length > 1 ? problems.length + ' things to fix. ' : '') + problems.join(' '));
      if (focusEl) focusEl.focus();
      return false;
    }
    return true;
  }

  /* ---------- Steps and history ---------- */
  function firstBlocked(target) {
    var idx = STEPS.indexOf(target);
    if (idx >= 1 && !state.service) return 'service';
    if (idx >= 2 && (!state.day || state.slot < 0)) return 'time';
    if (idx >= 3 && !detailsValid()) return 'details';
    return target;
  }

  function showStep(step, opts) {
    opts = opts || {};
    var prevIdx = current ? (current === 'done' ? 4 : STEPS.indexOf(current)) : -1;
    var idx = step === 'done' ? 4 : STEPS.indexOf(step);
    $$('.step').forEach(function (s) { s.hidden = s.getAttribute('data-step') !== step; s.classList.remove('enter-fwd', 'enter-back'); });
    var el = $('#step-' + step);
    if (current && current !== step && !reduceMotion.matches) {
      void el.offsetWidth;
      el.classList.add(idx >= prevIdx ? 'enter-fwd' : 'enter-back');
    }
    current = step;
    document.body.setAttribute('data-step', step);

    $$('#steps li').forEach(function (li, i) {
      var st = $('.s-state', li);
      li.classList.toggle('is-done', i < idx);
      if (i === idx) { li.setAttribute('aria-current', 'step'); st.textContent = ', current step'; }
      else { li.removeAttribute('aria-current'); st.textContent = i < idx ? ', done' : ''; }
    });

    document.title = STEP_TITLES[step] + ' | Book a repair drop-off | Halfwheel Bike Repair';
    if (step === 'time') {
      if (!state.day) { // start on the first day that still has room
        var firstOpen = DAYS.filter(function (x) { return openCount(iso(x)); })[0];
        if (firstOpen) { state.day = iso(firstOpen); save(); }
      }
      renderDays(); renderSlots(); renderReady();
    }
    if (step === 'review') renderExpect($('#expect'), false);
    if (step === 'done') renderDone();
    updateTag(false);

    var hash = '#' + (step === 'done' ? 'booked' : step);
    if (opts.push === true && location.hash !== hash) history.pushState({ step: step }, '', hash);
    else if (opts.push === 'replace') history.replaceState({ step: step }, '', hash);

    if (opts.focus !== false) {
      var target = opts.focusEl || $('#h-' + step);
      if (!opts.focusEl) window.scrollTo(0, 0);
      target.focus({ preventScroll: !opts.focusEl });
    }
  }

  function goTo(step, opts) {
    showStep(firstBlocked(step), Object.assign({ push: true }, opts || {}));
  }

  form.addEventListener('click', function (e) {
    var next = e.target.closest('[data-next]');
    var back = e.target.closest('[data-back]');
    if (next) {
      if (validate(current)) goTo(next.getAttribute('data-next'));
    } else if (back) {
      showStep(back.getAttribute('data-back'), { push: true });
    }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  // Enter in a text field moves forward rather than reloading the page
  form.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && e.target.matches('input[type="text"], input[type="tel"], input[type="email"]')) {
      e.preventDefault();
      var btn = $('#step-' + current + ' [data-next]');
      if (btn) btn.click();
    }
  });

  $$('.tag-change').forEach(function (b) {
    b.addEventListener('click', function () {
      var step = b.getAttribute('data-goto');
      var field = b.getAttribute('data-field');
      var focusEl = null;
      if (field === 'bike') focusEl = $('input[name="bike"]:checked') || $('input[name="bike"]');
      else if (field) focusEl = $('#' + field);
      showStep(firstBlocked(step), { push: true, focusEl: firstBlocked(step) === step ? focusEl : null });
      if (step === 'service') { var r = $('input[name="service"]:checked'); if (r) r.focus(); }
      if (step === 'time') { var s = $('input[name="slot"]:checked'); if (s) s.focus(); }
    });
  });

  window.addEventListener('popstate', function () { route(false); });

  function route(initial) {
    if (state.booked) { showStep('done', { push: 'replace', focus: !initial }); return; }
    var h = location.hash.replace('#', '');
    var step = STEPS.indexOf(h) !== -1 ? h : 'service';
    var allowed = firstBlocked(step);
    showStep(allowed, { push: initial || allowed !== step ? 'replace' : false, focus: !initial });
  }

  /* ---------- Review ---------- */
  var ICON = '<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  function li(list, text) {
    var item = document.createElement('li');
    item.innerHTML = ICON + '<span></span>';
    $('span', item).textContent = text;
    list.appendChild(item);
  }
  function renderExpect(list, done) {
    list.innerHTML = '';
    var s = SERVICES[state.service];
    if (!s || !state.day || state.slot < 0) return;
    var when = fmtDay(fromIso(state.day)) + ' at ' + slotLabel(state.slot);
    if (!done) li(list, 'Bring the bike to 412 Linden Street on ' + when + '.');
    else li(list, 'Bring the bike to 412 Linden Street.');
    if (s.price === null) {
      li(list, 'Inspection is free. We check it at drop-off and tell you what it needs.');
    } else {
      li(list, s.name + ' is ' + money(s.price) + ', usually ready ' + readyText(true) + '.');
    }
    if (s.bring) li(list, s.bring);
    if (!done) li(list, 'We call ' + state.phone.trim() + ' when it is ready.');
  }
  function renderDone() {
    var msg = $('#done-msg');
    msg.innerHTML = '';
    var parts = [
      ['Drop off on ', fmtDay(fromIso(state.day))],
      [' at ', slotLabel(state.slot)],
      ['. We will call ', state.phone.trim()],
      [' when it is ready. Reference ', state.ref],
      ['.', null]
    ];
    parts.forEach(function (p) {
      msg.appendChild(document.createTextNode(p[0]));
      if (p[1]) { var b = document.createElement('strong'); b.textContent = p[1]; msg.appendChild(b); }
    });
    renderExpect($('#expect-done'), true);
    $('#stamp-ref').textContent = state.ref;
    stamp.hidden = false;
  }

  /* ---------- Confirm ---------- */
  var confirmBtn = $('#confirm');
  var busy = false;
  confirmBtn.addEventListener('click', function () {
    if (busy) return;
    if (firstBlocked('review') !== 'review') { goTo('review'); return; }
    busy = true;
    confirmBtn.setAttribute('aria-disabled', 'true');
    var pendingTimer = window.setTimeout(function () {
      confirmBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Booking your drop-off…</span>';
    }, 150);
    announce('Booking your drop-off.');
    window.setTimeout(function () {
      window.clearTimeout(pendingTimer);
      busy = false;
      confirmBtn.removeAttribute('aria-disabled');
      confirmBtn.textContent = 'Book drop-off';
      var sim = $('#sim-filled');
      if (sim.checked || avail[state.day][state.slot] >= CAP) {
        // The slot filled while they were booking.
        sim.checked = false;
        avail[state.day][state.slot] = CAP;
        state.filled.push({ day: state.day, slot: state.slot });
        var lost = state.slot;
        state.slot = -1; save();
        showStep('time', { push: true, focus: false });
        var tile = $('input[name="slot"][value="' + lost + '"]');
        if (tile) tile.closest('.slot').classList.add('just-filled');
        var banner = $('#err-filled');
        banner.hidden = false;
        window.scrollTo(0, 0);
        banner.focus({ preventScroll: true });
        announce(banner.textContent.trim());
        return;
      }
      state.ref = 'HW-' + String(1000 + Math.floor(Math.random() * 9000));
      state.booked = true; save();
      showStep('done', { push: true });
      tag.classList.remove('is-stamped'); stamp.classList.remove('is-landing');
      void tag.offsetWidth;
      stamp.classList.add('is-landing'); tag.classList.add('is-stamped');
      announce('You are booked. Reference ' + state.ref + '.');
    }, 900);
  });

  /* ---------- Start over and book another ---------- */
  var restart = $('#restart'), restartBox = $('#restart-confirm');
  restart.addEventListener('click', function () {
    var open = restartBox.hidden;
    restartBox.hidden = !open;
    restart.setAttribute('aria-expanded', String(open));
    if (open) $('#restart-no').focus();
  });
  $('#restart-no').addEventListener('click', function () {
    restartBox.hidden = true; restart.setAttribute('aria-expanded', 'false'); restart.focus();
  });
  $('#restart-yes').addEventListener('click', function () {
    var filled = state.filled;
    state = blank(); state.filled = filled; save();
    restartBox.hidden = true; restart.setAttribute('aria-expanded', 'false');
    $$('[aria-invalid]').forEach(function (f) { f.removeAttribute('aria-invalid'); });
    $$('.err-msg').forEach(function (m) { m.hidden = true; });
    syncService(); syncDetails(); lastValues = {};
    showStep('service', { push: true });
    announce('Cleared. Pick a service to start again.');
  });
  $('#another').addEventListener('click', function () {
    // Regulars: keep who you are, clear the bike and the booking.
    var keep = { name: state.name, phone: state.phone, email: state.email, filled: state.filled };
    state = Object.assign(blank(), keep); save();
    stamp.hidden = true; stamp.classList.remove('is-landing'); tag.classList.remove('is-stamped');
    syncService(); syncDetails(); lastValues = {};
    showStep('service', { push: true });
    announce('Your name and phone are kept. Pick a service for the next bike.');
  });

  /* ---------- Escape closes the start-over question ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !restartBox.hidden) { $('#restart-no').click(); }
  });

  /* ---------- Start ---------- */
  syncService();
  syncDetails();
  updateTag(false);
  route(true);
})();
