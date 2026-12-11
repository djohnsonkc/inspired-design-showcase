/* Luxury theme: the brief composer and the install copy button.
   Runs entirely in the page. No network requests. */
(function () {
  'use strict';

  var AUDIENCES = {
    clinic: { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    essay: { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    warehouse: { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    plants: { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  };
  var EMPTY = 'Pick an audience, a feel and an ambition to write your brief.';
  var FAILED = 'Could not copy. Select the brief and copy it yourself.';

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return Promise.reject(new Error('Clipboard not available'));
  }

  function selectContents(el) {
    var range = document.createRange();
    range.selectNodeContents(el);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  // ---------- Composer ----------
  var form = document.getElementById('composer');
  if (form) {
    var out = document.getElementById('out');
    var copyBtn = document.getElementById('copy-brief');
    var resetBtn = document.getElementById('start-over');
    var status = document.getElementById('brief-status');
    var timer = null;

    function value(name) {
      var el = form.querySelector('input[name="' + name + '"]:checked');
      return el ? el.value : null;
    }

    function clearCopied() {
      if (timer) { clearTimeout(timer); timer = null; }
      copyBtn.textContent = 'Copy brief';
      status.textContent = '';
      status.classList.remove('is-error');
    }

    function render() {
      clearCopied();
      var a = value('audience'), f = value('feel'), m = value('ambition');
      if (!a && !f && !m) {
        out.textContent = EMPTY;
        out.classList.add('is-pending');
        copyBtn.disabled = true;
        return;
      }
      if (!a || !f || !m) {
        var missing = [];
        if (!a) missing.push('an audience');
        if (!f) missing.push('a feel');
        if (!m) missing.push('an ambition');
        out.textContent = 'Still to pick: ' + missing.join(', ') + '.';
        out.classList.add('is-pending');
        copyBtn.disabled = true;
        return;
      }
      var aud = AUDIENCES[a];
      out.textContent =
        'Use the inspired-design skill.\n' +
        'Build ' + aud.thing + ' for ' + aud.who + ' so they can ' + aud.job + '.\n' +
        'Personality: ' + f.toLowerCase() + '.\n' +
        'Ambition: ' + m + '.\n' +
        'Mode: Create. Design system: none.\n' +
        'Done when: [write one checkable criterion].';
      out.classList.remove('is-pending');
      copyBtn.disabled = false;
    }

    form.addEventListener('change', render);
    form.addEventListener('submit', function (e) { e.preventDefault(); });

    copyBtn.addEventListener('click', function () {
      if (copyBtn.disabled) return;
      var text = out.textContent;
      copyText(text).then(function () {
        copyBtn.textContent = 'Copied';
        status.classList.remove('is-error');
        status.textContent = 'Copied';
        if (timer) clearTimeout(timer);
        timer = setTimeout(function () {
          copyBtn.textContent = 'Copy brief';
          status.textContent = '';
          timer = null;
        }, 2000);
      }, function () {
        status.classList.add('is-error');
        status.textContent = FAILED;
        selectContents(out);
      });
    });

    resetBtn.addEventListener('click', function () {
      form.reset();
      render();
    });

    render();
  }

  // ---------- Install command ----------
  var installBtn = document.getElementById('copy-install');
  if (installBtn) {
    var cmd = document.getElementById('cmd-install');
    var installStatus = document.getElementById('install-status');
    var installTimer = null;
    installBtn.addEventListener('click', function () {
      copyText(cmd.textContent).then(function () {
        installBtn.textContent = 'Copied';
        installStatus.classList.remove('is-error');
        installStatus.textContent = 'Copied';
        if (installTimer) clearTimeout(installTimer);
        installTimer = setTimeout(function () {
          installBtn.textContent = 'Copy command';
          installStatus.textContent = '';
        }, 2000);
      }, function () {
        installStatus.classList.add('is-error');
        installStatus.textContent = 'Could not copy. Select the command and copy it yourself.';
        selectContents(cmd);
      });
    });
  }
})();
