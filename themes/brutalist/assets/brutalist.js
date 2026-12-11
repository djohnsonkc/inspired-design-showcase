/*
 * Inspired Design showcase: Brutalist theme behavior.
 * 1. The CSS switch: turns this page's own stylesheet off and on (the signature moment).
 * 2. The brief composer, with the states the manifesto defines.
 * 3. Copy buttons for the install command and the example prompt.
 * Everything runs in the page. No network requests.
 */
(function () {
  'use strict';

  /* ---------- clipboard, with an honest failure path ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard not available'));
  }
  function selectContents(el) {
    var sel = window.getSelection();
    if (!sel) return;
    var range = document.createRange();
    range.selectNodeContents(el);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  /* ---------- 1. the CSS switch ---------- */
  var sheet = document.getElementById('page-css');
  var toggle = document.getElementById('css-toggle');
  var cssState = document.getElementById('css-state');
  if (sheet && toggle) {
    toggle.addEventListener('click', function () {
      var off = !sheet.disabled;
      sheet.disabled = off;
      toggle.setAttribute('aria-pressed', off ? 'true' : 'false');
      toggle.textContent = off ? "Turn this page's CSS back on" : "Turn off this page's CSS";
      cssState.textContent = off
        ? 'CSS is off.'
        : 'CSS is on.';
      // The layout changes under the reader; keep the switch where they can see it.
      toggle.scrollIntoView({ block: 'center' });
      toggle.focus();
    });
  }

  /* ---------- 2. the brief composer ---------- */
  var AUDIENCES = [
    { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  ];
  var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
  var COPY_LABEL = 'Copy brief';

  var form = document.getElementById('composer');
  var out = document.getElementById('brief-out');
  var copyBtn = document.getElementById('copy-brief');
  var resetBtn = document.getElementById('reset-brief');
  var status = document.getElementById('brief-status');
  var copiedTimer = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function picked(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  function clearStatus() {
    status.textContent = '';
    status.classList.remove('is-error');
    if (copiedTimer) { clearTimeout(copiedTimer); copiedTimer = null; }
    copyBtn.textContent = COPY_LABEL;
  }

  function render(fromChange) {
    var a = picked('audience');
    var f = picked('feel');
    var m = picked('ambition');
    clearStatus();
    out.classList.remove('is-empty', 'is-partial', 'flash');

    if (a === null && f === null && m === null) {
      out.textContent = EMPTY;
      out.classList.add('is-empty');
      copyBtn.disabled = true;
      return;
    }
    if (a === null || f === null || m === null) {
      var missing = [];
      if (a === null) missing.push('an audience');
      if (f === null) missing.push('a feel');
      if (m === null) missing.push('an ambition');
      out.textContent = 'Still to pick: ' + missing.join(', ') + '.';
      out.classList.add('is-partial');
      copyBtn.disabled = true;
      return;
    }
    var aud = AUDIENCES[+a];
    out.textContent =
      'Use the inspired-design skill.\n' +
      'Build ' + aud.thing + ' for ' + aud.who + ' so they can ' + aud.job + '.\n' +
      'Personality: ' + f.toLowerCase() + '.\n' +
      'Ambition: ' + m + '.\n' +
      'Mode: Create. Design system: none.\n' +
      'Done when: [write one checkable criterion].';
    copyBtn.disabled = false;
    if (fromChange && !reduceMotion) {
      void out.offsetWidth; // restart the flash
      out.classList.add('flash');
    }
  }

  if (form && out) {
    form.addEventListener('change', function () { render(true); });
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    copyBtn.addEventListener('click', function () {
      var text = out.textContent;
      copyText(text).then(function () {
        clearStatus();
        copyBtn.textContent = 'Copied';
        status.textContent = 'Copied. The brief is on your clipboard.';
        copiedTimer = setTimeout(function () {
          copyBtn.textContent = COPY_LABEL;
          status.textContent = '';
          copiedTimer = null;
        }, 2000);
      }, function () {
        clearStatus();
        status.classList.add('is-error');
        status.textContent = 'Could not copy. Select the brief and copy it yourself.';
        selectContents(out);
      });
    });

    resetBtn.addEventListener('click', function () {
      form.reset();
      render(false);
      var first = form.querySelector('input[name="audience"]');
      if (first) first.focus();
    });

    render(false);
  }

  /* ---------- 3. copy the install command and the prompt ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.copy-cmd'), function (btn) {
    var src = document.getElementById(btn.getAttribute('data-copy'));
    var note = btn.parentNode.querySelector('.status');
    var label = btn.textContent;
    var timer = null;
    btn.addEventListener('click', function () {
      if (timer) { clearTimeout(timer); timer = null; }
      note.classList.remove('is-error');
      copyText(src.textContent).then(function () {
        btn.textContent = 'Copied';
        note.textContent = 'Copied to your clipboard.';
        timer = setTimeout(function () { btn.textContent = label; note.textContent = ''; }, 2000);
      }, function () {
        btn.textContent = label;
        note.classList.add('is-error');
        note.textContent = 'Could not copy. Select the text and copy it yourself.';
        selectContents(src);
      });
    });
  });
})();
