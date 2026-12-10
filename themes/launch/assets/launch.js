/* Launch theme behaviour: theme switcher (contract in themes/README.md) and copy buttons.
   Everything here is an enhancement; the page reads and navigates without it. */
(function () {
  'use strict';

  var KEY = 'inspired-design-showcase.theme';
  var THIS_THEME = 'launch';
  var SECTION_IDS = [
    'introduction', 'what-it-is', 'philosophy', 'how-it-works', 'ambition', 'modes',
    'design-systems', 'quality', 'installation', 'compatibility', 'examples',
    'about-these-themes', 'credits'
  ];

  function store(id) {
    try { window.localStorage.setItem(KEY, id); } catch (e) { /* storage unavailable: ignore */ }
  }

  // Arriving on this page by any route records it as the last theme seen.
  store(THIS_THEME);

  // Smooth in-page scrolling only once the reader interacts, so a fragment
  // arrival lands on its section at once.
  function enableSmooth() {
    document.documentElement.classList.add('smooth');
    window.removeEventListener('pointerdown', enableSmooth, true);
    window.removeEventListener('keydown', enableSmooth, true);
  }
  window.addEventListener('pointerdown', enableSmooth, true);
  window.addEventListener('keydown', enableSmooth, true);

  // The shared section in view: the one whose top is at or above 30% of the
  // viewport height and lowest on the page among those.
  function sectionInView() {
    var limit = window.innerHeight * 0.3;
    var best = null;
    var bestTop = -Infinity;
    for (var i = 0; i < SECTION_IDS.length; i++) {
      var el = document.getElementById(SECTION_IDS[i]);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= limit && top > bestTop) { best = SECTION_IDS[i]; bestTop = top; }
    }
    return best;
  }

  /* ---------- Theme switcher (disclosure) ---------- */
  var nav = document.querySelector('.switcher');
  if (nav) {
    var btn = nav.querySelector('.switcher-btn');
    var list = nav.querySelector('.switcher-list');

    btn.hidden = false;
    nav.classList.add('is-disclosure');

    var setOpen = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('open', open);
    };
    var isOpen = function () { return btn.getAttribute('aria-expanded') === 'true'; };

    btn.addEventListener('click', function () { setOpen(!isOpen()); });

    nav.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && isOpen()) {
        e.preventDefault();
        setOpen(false);
        btn.focus();
      }
    });

    // Non-modal: close when focus or a click moves elsewhere; never trap focus.
    nav.addEventListener('focusout', function (e) {
      if (isOpen() && e.relatedTarget && !nav.contains(e.relatedTarget)) setOpen(false);
    });
    document.addEventListener('click', function (e) {
      if (isOpen() && !nav.contains(e.target)) setOpen(false);
    });

    list.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[data-theme]') : null;
      if (!a) return;
      // Let the browser handle new-tab and new-window clicks as ordinary links.
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var id = a.getAttribute('data-theme');
      e.preventDefault();
      if (id === THIS_THEME) {
        // Choosing the current theme does nothing.
        setOpen(false);
        btn.focus();
        return;
      }
      store(id);
      var section = sectionInView();
      var target = a.href.split('#')[0] + (section ? '#' + section : '');
      window.location.href = target;
    });
  }

  /* ---------- Copy buttons ---------- */
  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function selectNode(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* ignore */ }
  }

  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');

  Array.prototype.forEach.call(document.querySelectorAll('button[data-copy]'), function (button) {
    var code = document.getElementById(button.getAttribute('data-copy'));
    var msg = button.parentNode.querySelector('.copy-msg');
    var label = button.firstChild; // the visible "Copy" text node
    var timer = null;
    if (!code) return;
    button.hidden = false;

    function report(ok) {
      clearTimeout(timer);
      if (ok) {
        label.nodeValue = 'Copied';
        button.classList.add('is-done');
        msg.classList.remove('is-error');
        msg.textContent = 'Copied to the clipboard.';
        timer = setTimeout(function () {
          label.nodeValue = 'Copy';
          button.classList.remove('is-done');
          msg.textContent = '';
        }, 2400);
      } else {
        selectNode(code);
        msg.classList.add('is-error');
        msg.textContent = 'Could not copy automatically. The text is selected: press ' +
          (isMac ? 'Command+C' : 'Ctrl+C') + ' to copy it.';
      }
    }

    button.addEventListener('click', function () {
      var text = code.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { report(true); },
          function () { report(legacyCopy(text)); }
        );
      } else {
        report(legacyCopy(text));
      }
    });
  });
})();
