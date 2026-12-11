/* Retro theme: thumb index tracking, brief composer and copy controls. No network requests. */
(function () {
  'use strict';

  // ---------- Thumb index: mark the section that holds a line 35% down the viewport ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.thumbs a'));
  var sections = tabs.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  var currentIdx = -1;
  var ticking = false;

  function updateTabs() {
    ticking = false;
    var line = window.innerHeight * 0.35;
    var idx = 0;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].getBoundingClientRect().top <= line) idx = i;
    }
    // At the very end of the page, the last section is the one being read.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) idx = sections.length - 1;
    if (idx === currentIdx) return;
    currentIdx = idx;
    tabs.forEach(function (a, i) {
      if (i === idx) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(updateTabs); }
  }
  if (tabs.length) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    updateTabs();
  }

  // ---------- Copy helper ----------
  function selectText(el) {
    try {
      var range = document.createRange();
      range.selectNodeContents(el);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* selection unavailable */ }
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard not available'));
  }

  var FAIL = 'Could not copy. Select the brief and copy it yourself.';

  // ---------- Brief composer ----------
  var form = document.getElementById('composer');
  if (form) {
    var AUDIENCES = [
      { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
      { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
      { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
      { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
    ];
    var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
    var out = document.getElementById('brief-out');
    var copyBtn = document.getElementById('copy-brief');
    var status = document.getElementById('brief-status');
    var revertTimer = null;

    function value(name) {
      var el = form.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }

    function render() {
      var a = value('audience'), f = value('feel'), m = value('ambition');
      window.clearTimeout(revertTimer);
      copyBtn.textContent = 'Copy brief';
      status.textContent = '';
      status.classList.remove('is-error');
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
        out.classList.add('is-empty');
        copyBtn.disabled = true;
        return;
      }
      var aud = AUDIENCES[Number(a)];
      out.textContent =
        'Use the inspired-design skill.\n' +
        'Build ' + aud.thing + ' for ' + aud.who + ' so they can ' + aud.job + '.\n' +
        'Personality: ' + f.toLowerCase() + '.\n' +
        'Ambition: ' + m + '.\n' +
        'Mode: Create. Design system: none.\n' +
        'Done when: [write one checkable criterion].';
      out.classList.remove('is-empty');
      copyBtn.disabled = false;
    }

    form.addEventListener('change', render);
    form.addEventListener('reset', function () {
      // Let the browser clear the radios first, then show the empty state.
      window.setTimeout(render, 0);
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    copyBtn.addEventListener('click', function () {
      if (copyBtn.disabled) return;
      var text = out.textContent;
      copyText(text).then(function () {
        copyBtn.textContent = 'Copied';
        status.classList.remove('is-error');
        status.textContent = 'Copied';
        window.clearTimeout(revertTimer);
        revertTimer = window.setTimeout(function () {
          copyBtn.textContent = 'Copy brief';
          status.textContent = '';
        }, 2000);
      }, function () {
        status.classList.add('is-error');
        status.textContent = FAIL;
        selectText(out);
      });
    });

    render();
  }

  // ---------- Install command copy ----------
  var cmdBtn = document.getElementById('copy-cmd');
  if (cmdBtn) {
    var cmd = document.getElementById('install-cmd');
    var cmdStatus = document.getElementById('cmd-status');
    var cmdTimer = null;
    cmdBtn.addEventListener('click', function () {
      copyText(cmd.textContent.trim()).then(function () {
        cmdBtn.textContent = 'Copied';
        cmdStatus.classList.remove('is-error');
        cmdStatus.textContent = 'Copied';
        window.clearTimeout(cmdTimer);
        cmdTimer = window.setTimeout(function () {
          cmdBtn.textContent = 'Copy command';
          cmdStatus.textContent = '';
        }, 2000);
      }, function () {
        cmdStatus.classList.add('is-error');
        cmdStatus.textContent = 'Could not copy. Select the command and copy it yourself.';
        selectText(cmd);
      });
    });
  }
})();
