/* Studio theme behavior: theme switcher, copy buttons, the thread. */
(function () {
  'use strict';

  var STORAGE_KEY = 'inspired-design-showcase.theme';
  var THIS_THEME = 'studio';
  var KNOWN = ['editorial', 'systems', 'studio', 'launch', 'exhibit'];

  function store(id) {
    if (KNOWN.indexOf(id) === -1) return;
    try { window.localStorage.setItem(STORAGE_KEY, id); } catch (e) { /* storage unavailable: ignore */ }
  }

  // Arriving on this page by any route records it as the last theme seen.
  store(THIS_THEME);

  /* ---------- Theme switcher ---------- */

  // The last shared section whose top is at or above 30 percent of the viewport height.
  function sectionInView() {
    var line = window.innerHeight * 0.3;
    var sections = document.querySelectorAll('[data-section][id]');
    var found = null;
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= line) found = sections[i];
    }
    return found ? found.id : '';
  }

  var switcherLinks = document.querySelectorAll('.switcher a[data-theme]');
  Array.prototype.forEach.call(switcherLinks, function (link) {
    link.addEventListener('click', function (event) {
      var id = link.getAttribute('data-theme');
      if (link.getAttribute('aria-current') === 'page') {
        event.preventDefault();
        return; // choosing the current theme does nothing
      }
      store(id);
      // Let modified clicks (new tab or window) behave as ordinary links.
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var base = link.href.split('#')[0];
      var section = sectionInView();
      window.location.href = section ? base + '#' + section : base;
    });
  });

  /* ---------- Copy buttons ---------- */

  var announcer = document.getElementById('announcer');
  function announce(message) {
    if (!announcer) return;
    announcer.textContent = '';
    window.setTimeout(function () { announcer.textContent = message; }, 50);
  }

  function legacyCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  function selectText(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* ignore */ }
  }

  function setState(button, state) {
    var label = button.querySelector('.label');
    var context = button.querySelector('.vh');
    var contextText = context ? context.textContent : '';
    window.clearTimeout(button._timer);
    if (state === 'done') {
      label.textContent = 'Copied';
      button.setAttribute('data-state', 'done');
      announce('Copied' + contextText.replace(/^ the/, ': the') + '.');
    } else if (state === 'fail') {
      label.textContent = 'Not copied';
      button.setAttribute('data-state', 'fail');
      announce('Could not copy. The text is selected; copy it with your keyboard or menu.');
    }
    button._timer = window.setTimeout(function () {
      label.textContent = 'Copy';
      button.removeAttribute('data-state');
    }, 2400);
  }

  var copyButtons = document.querySelectorAll('button[data-copy]');
  Array.prototype.forEach.call(copyButtons, function (button) {
    var target = document.getElementById(button.getAttribute('data-copy'));
    if (!target) return;
    // Wrap the visible word so it can change without losing the hidden context.
    var first = button.firstChild;
    if (first && first.nodeType === 3) {
      var span = document.createElement('span');
      span.className = 'label';
      span.textContent = first.textContent;
      button.replaceChild(span, first);
    }
    button.hidden = false;
    button.addEventListener('click', function () {
      var text = target.textContent;
      var fail = function () { selectText(target); setState(button, 'fail'); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () {
          setState(button, 'done');
        }, function () {
          if (legacyCopy(text)) setState(button, 'done'); else fail();
        });
      } else if (legacyCopy(text)) {
        setState(button, 'done');
      } else {
        fail();
      }
    });
  });

  /* ---------- The thread ---------- */

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  var threaded = document.querySelector('.threaded-inner');
  var thread = document.querySelector('.thread');
  var blocks = document.querySelectorAll('.threaded .block');
  if (!threaded || !thread) return;

  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    var reachLine = vh * 0.6;
    var rect = thread.getBoundingClientRect();
    var reach = rect.height ? (reachLine - rect.top) / rect.height : 1;
    // At the very end of the page, finish the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) reach = 1;
    reach = Math.max(0, Math.min(1, reach));
    thread.style.setProperty('--reach', reach.toFixed(4));
    var endY = rect.top + reach * rect.height;
    for (var i = 0; i < blocks.length; i++) {
      var h = blocks[i].querySelector('.knot');
      if (!h) continue;
      var top = h.getBoundingClientRect().top;
      blocks[i].classList.toggle('is-reached', top <= endY);
    }
  }
  function request() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  function enable() {
    document.documentElement.classList.add('thread-live');
    update();
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
  }
  function disable() {
    document.documentElement.classList.remove('thread-live');
    window.removeEventListener('scroll', request);
    window.removeEventListener('resize', request);
  }

  // Under reduced motion the thread is shown complete and still.
  if (!reduce || !reduce.matches) enable();
  if (reduce && reduce.addEventListener) {
    reduce.addEventListener('change', function (e) { if (e.matches) disable(); else enable(); });
  }
  // Fonts change layout; recompute once they arrive.
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(request);
})();
