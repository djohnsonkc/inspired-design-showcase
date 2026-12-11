/* Inspired Design showcase: Playful theme. Brief composer and copy buttons. No network. */
(function () {
  'use strict';

  var AUDIENCE = {
    clinic: { thing: 'a booking page', who: 'first-time clinic patients', job: 'pick a time without calling' },
    essay: { thing: 'an essay page', who: 'readers of a long essay', job: 'read comfortably to the end' },
    warehouse: { thing: 'a shipments dashboard', who: 'shift leads in a warehouse', job: 'see which shipments are late first' },
    plants: { thing: 'a plant swap site', who: 'neighbors swapping plants', job: 'offer a cutting and find one nearby' }
  };

  var form = document.getElementById('composer');
  if (!form) return;
  var out = document.getElementById('brief-out');
  var slip = document.getElementById('slip');
  var copyBtn = document.getElementById('copy-brief');
  var errorMsg = document.getElementById('copy-error');
  var status = document.getElementById('brief-status');
  var copiedTimer = null;
  var lastChanged = null;

  function value(name) {
    var el = form.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function fill(cls, text, changed) {
    var s = el('span', 'fill ' + cls + (changed ? ' inked' : ''), text);
    return s;
  }

  function render() {
    var a = value('audience'), f = value('feel'), m = value('ambition');
    clearTimeout(copiedTimer);
    copyBtn.textContent = 'Copy brief';
    errorMsg.hidden = true;
    out.textContent = '';

    if (!a && !f && !m) {
      slip.setAttribute('data-state', 'empty');
      out.appendChild(el('p', 'slip-msg', 'Pick an audience, a feel and an ambition to write your brief.'));
      copyBtn.disabled = true;
      return;
    }
    if (!a || !f || !m) {
      slip.setAttribute('data-state', 'partial');
      var missing = [];
      if (!a) missing.push('an audience');
      if (!f) missing.push('a feel');
      if (!m) missing.push('an ambition');
      out.appendChild(el('p', 'slip-msg', 'Still to pick: ' + missing.join(', ') + '.'));
      copyBtn.disabled = true;
      return;
    }

    slip.setAttribute('data-state', 'filled');
    var aud = AUDIENCE[a];
    var pre = el('pre', 'brief');
    pre.id = 'brief-text';
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', 'Your brief');
    pre.appendChild(document.createTextNode('Use the inspired-design skill.\nBuild '));
    pre.appendChild(fill('fill-a', aud.thing, lastChanged === 'audience'));
    pre.appendChild(document.createTextNode(' for '));
    pre.appendChild(fill('fill-a', aud.who, lastChanged === 'audience'));
    pre.appendChild(document.createTextNode(' so they can '));
    pre.appendChild(fill('fill-a', aud.job, lastChanged === 'audience'));
    pre.appendChild(document.createTextNode('.\nPersonality: '));
    pre.appendChild(fill('fill-f', f.toLowerCase(), lastChanged === 'feel'));
    pre.appendChild(document.createTextNode('.\nAmbition: '));
    pre.appendChild(fill('fill-m', m, lastChanged === 'ambition'));
    pre.appendChild(document.createTextNode('.\nMode: Create. Design system: none.\nDone when: [write one checkable criterion].'));
    out.appendChild(pre);
    copyBtn.disabled = false;
  }

  function press(input) {
    var label = input.closest('.stamp');
    if (!label) return;
    label.classList.remove('pressing');
    void label.offsetWidth; // restart the press so the next choice interrupts cleanly
    label.classList.add('pressing');
  }

  form.addEventListener('change', function (e) {
    if (e.target && e.target.name) {
      lastChanged = e.target.name;
      press(e.target);
    }
    render();
  });
  form.addEventListener('animationend', function (e) {
    var label = e.target.closest && e.target.closest('.stamp');
    if (label) label.classList.remove('pressing');
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  form.addEventListener('reset', function () {
    // After the browser clears the radios.
    setTimeout(function () {
      lastChanged = null;
      render();
      status.textContent = 'Pick an audience, a feel and an ambition to write your brief.';
      var first = form.querySelector('input[name="audience"]');
      if (first) first.focus();
    }, 0);
  });

  function selectText(node) {
    try {
      var r = document.createRange();
      r.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(r);
    } catch (e) { /* nothing more to do */ }
  }

  function copyText(text) {
    if (!navigator.clipboard || !window.isSecureContext) return Promise.reject(new Error('no clipboard'));
    return navigator.clipboard.writeText(text);
  }

  copyBtn.addEventListener('click', function () {
    var pre = document.getElementById('brief-text');
    if (!pre) return;
    var text = pre.textContent;
    copyText(text).then(function () {
      errorMsg.hidden = true;
      slip.setAttribute('data-state', 'copied');
      copyBtn.textContent = 'Copied';
      status.textContent = 'Copied';
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(function () {
        copyBtn.textContent = 'Copy brief';
        slip.setAttribute('data-state', 'filled');
        status.textContent = '';
      }, 2000);
    }, function () {
      errorMsg.hidden = false;
      status.textContent = errorMsg.textContent;
      pre.focus();
      selectText(pre);
    });
  });

  render();

  // Install command copy.
  var cmdStatus = document.getElementById('cmd-status');
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    var target = document.getElementById(btn.getAttribute('data-copy'));
    var msg = document.querySelector('[data-msg-for="' + btn.getAttribute('data-copy') + '"]');
    var label = btn.textContent;
    var t = null;
    btn.addEventListener('click', function () {
      copyText(target.textContent.trim()).then(function () {
        if (msg) msg.hidden = true;
        btn.textContent = 'Copied';
        cmdStatus.textContent = 'Copied';
        clearTimeout(t);
        t = setTimeout(function () { btn.textContent = label; cmdStatus.textContent = ''; }, 2000);
      }, function () {
        if (msg) { msg.hidden = false; cmdStatus.textContent = msg.textContent; }
        selectText(target);
      });
    });
  });
})();
