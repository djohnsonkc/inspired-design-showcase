/* Editorial theme: the brief composer and the install copy button.
   Runs entirely in the page. No network requests. */
(function () {
  'use strict';

  var AUDIENCES = [
    { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  ];

  var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
  var FAILED = 'Could not copy. Select the brief and copy it yourself.';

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
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand && document.execCommand('copy');
        ta.remove();
        if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (e) { reject(e); }
    });
  }

  // ---- Brief composer ----
  var form = document.getElementById('composer');
  if (form) {
    var out = document.getElementById('brief');
    var copyBtn = document.getElementById('copy-brief');
    var status = document.getElementById('brief-status');
    var copiedTimer = null;

    function value(name) {
      var el = form.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }

    function render() {
      var a = value('audience'), f = value('feel'), m = value('ambition');
      if (copiedTimer) { clearTimeout(copiedTimer); copiedTimer = null; }
      copyBtn.textContent = 'Copy brief';
      status.textContent = '';
      out.classList.remove('is-empty', 'is-partial', 'is-filled');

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
      out.classList.add('is-filled');
      copyBtn.disabled = false;
    }

    form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('reset', function () {
      // Let the browser clear the radios first, then show the empty state.
      setTimeout(function () {
        render();
        var first = form.querySelector('input[name="audience"]');
        if (first) first.focus();
      }, 0);
    });

    copyBtn.addEventListener('click', function () {
      if (copyBtn.disabled) return;
      copyText(out.textContent).then(function () {
        copyBtn.textContent = 'Copied';
        status.textContent = 'Copied';
        copiedTimer = setTimeout(function () {
          copyBtn.textContent = 'Copy brief';
          status.textContent = '';
          copiedTimer = null;
        }, 2000);
      }, function () {
        status.textContent = FAILED;
        selectText(out);
      });
    });

    render();
  }

  // ---- Install command copy ----
  var installBtn = document.getElementById('copy-install');
  if (installBtn) {
    var installStatus = document.getElementById('install-status');
    var cmd = document.getElementById(installBtn.getAttribute('data-target'));
    var t = null;
    installBtn.addEventListener('click', function () {
      if (t) { clearTimeout(t); t = null; }
      copyText(cmd.textContent).then(function () {
        installBtn.textContent = 'Copied';
        installStatus.textContent = 'Copied';
        t = setTimeout(function () {
          installBtn.textContent = 'Copy command';
          installStatus.textContent = '';
        }, 2000);
      }, function () {
        installStatus.textContent = 'Could not copy. Select the command and copy it yourself.';
        selectText(cmd);
      });
    });
  }
})();
