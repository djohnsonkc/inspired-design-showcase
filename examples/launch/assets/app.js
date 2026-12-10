/* Tessel Arc launch page behavior. No dependencies, no network requests. */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function reduced() { return reduceQuery.matches; }
  var saveData = !!(navigator.connection && navigator.connection.saveData);

  function storageGet(key) { try { return window.sessionStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, v) { try { window.sessionStorage.setItem(key, v); } catch (e) { /* ignore */ } }

  /* ---------- Header border once the page scrolls ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Signature: the room settles into one still line ---------- */
  var canvas = document.querySelector('.hush-canvas');
  var returning = storageGet('tessel-arrived') === '1';
  storageSet('tessel-arrived', '1');
  if (!returning && !reduced()) {
    root.classList.add('entering');
    setTimeout(function () { root.classList.remove('entering'); }, 1400);
  }

  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext('2d');
    var W = 0, H = 0, dpr = 1;
    var LINES = 22;
    var seeds = [];
    for (var i = 0; i < LINES; i++) {
      seeds.push({
        f1: 1.6 + Math.random() * 2.2, f2: 3.5 + Math.random() * 4, f3: 7 + Math.random() * 6,
        a1: .55 + Math.random() * .45, a2: .25 + Math.random() * .35, a3: .1 + Math.random() * .2,
        p: Math.random() * Math.PI * 2, s: .6 + Math.random() * .9
      });
    }
    var energy = reduced() ? 0 : 1;        // 1 = the full room, 0 = silence
    var settleMs = returning ? 900 : 2400; // shorter on a return visit
    var start = performance.now();
    var stir = 0;                          // added by pointer movement
    var running = false;
    var lastT = start;

    function size() {
      var r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width));
      H = Math.max(1, Math.round(r.height));
      canvas.width = W * dpr; canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      var cy = H / 2;
      var amp = Math.min(1, energy + stir) * (H * 0.46);
      var time = t / 1000;

      if (amp > 0.4) {
        ctx.lineWidth = 1;
        for (var i = 0; i < LINES; i++) {
          var s = seeds[i];
          ctx.strokeStyle = 'rgba(154, 150, 143, ' + (0.22 + 0.5 * Math.min(1, amp / (H * 0.46))) + ')';
          ctx.beginPath();
          for (var x = 0; x <= W; x += 6) {
            var u = x / W;
            var env = Math.pow(Math.sin(Math.PI * u), 1.6);
            var y = s.a1 * Math.sin(u * Math.PI * s.f1 + s.p + time * s.s)
                  + s.a2 * Math.sin(u * Math.PI * s.f2 - s.p * 1.3 + time * s.s * 1.7)
                  + s.a3 * Math.sin(u * Math.PI * s.f3 + s.p * .7 - time * 2.1);
            var py = cy + y * amp * env * 0.62;
            if (x === 0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
          }
          ctx.stroke();
        }
      }
      // The still line: always there, darkens as the room settles.
      var quiet = 1 - Math.min(1, amp / (H * 0.46));
      ctx.strokeStyle = 'rgba(27, 28, 30, ' + (0.25 + 0.75 * quiet) + ')';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, Math.round(cy) + 0.5);
      ctx.lineTo(W, Math.round(cy) + 0.5);
      ctx.stroke();
    }

    function frame(t) {
      var dt = Math.min(64, t - lastT); lastT = t;
      var k = Math.min(1, (t - start) / settleMs);
      energy = reduced() ? 0 : 1 - easeOutCubic(k);
      stir *= Math.exp(-dt / 520);
      if (stir < 0.002) stir = 0;
      draw(t);
      if (energy > 0.001 || stir > 0) {
        requestAnimationFrame(frame);
      } else {
        running = false;
        draw(t);
      }
    }

    function run() {
      if (running) return;
      running = true; lastT = performance.now();
      requestAnimationFrame(frame);
    }

    size();
    if (reduced()) { energy = 0; draw(0); } else { run(); }

    // Moving over the line stirs the room a little; it settles again by itself.
    var lastX = null, lastY = null;
    canvas.addEventListener('pointermove', function (e) {
      if (reduced()) return;
      if (lastX !== null) {
        var d = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        stir = Math.min(0.55, stir + d / 900);
        run();
      }
      lastX = e.clientX; lastY = e.clientY;
    });
    canvas.addEventListener('pointerleave', function () { lastX = lastY = null; });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { size(); draw(performance.now()); }, 120);
    });
    reduceQuery.addEventListener && reduceQuery.addEventListener('change', function () {
      if (reduced()) { energy = 0; stir = 0; draw(0); }
    });
  }

  /* ---------- Angle viewer ---------- */
  var angleGroup = document.querySelector('[data-angles]');
  if (angleGroup) {
    var buttons = Array.prototype.slice.call(angleGroup.querySelectorAll('button[data-shot]'));
    var shots = Array.prototype.slice.call(document.querySelectorAll('.shot[data-shot]'));
    function show(name) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.shot === name)); });
      shots.forEach(function (s) {
        var on = s.dataset.shot === name;
        s.classList.toggle('is-current', on);
        // Only the shown view is exposed, so the live region announces its caption.
        if (on) s.removeAttribute('aria-hidden'); else s.setAttribute('aria-hidden', 'true');
        if (on) {
          var img = s.querySelector('img');
          if (img && img.loading === 'lazy') img.loading = 'eager';
        }
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.dataset.shot); });
    });
    // Arrow keys move between views as a convenience; Tab still reaches every button.
    angleGroup.addEventListener('keydown', function (e) {
      var idx = buttons.indexOf(document.activeElement);
      if (idx < 0) return;
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % buttons.length;
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + buttons.length) % buttons.length;
      if (next !== null) { e.preventDefault(); buttons[next].focus(); show(buttons[next].dataset.shot); }
    });
    show('front');
    // Warm the other views once the section is near, so switching is instant.
    if ('IntersectionObserver' in window) {
      var warm = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
          shots.forEach(function (s) { var img = s.querySelector('img'); if (img) img.loading = 'eager'; });
          warm.disconnect();
        }
      }, { rootMargin: '400px 0px' });
      warm.observe(angleGroup);
    }
  }

  /* ---------- Quiet: the room and the noise cancelling modes ---------- */
  var quiet = document.querySelector('.quiet');
  var video = document.querySelector('.room-video');
  var toggle = document.querySelector('[data-room-toggle]');
  var note = document.querySelector('[data-room-note]');
  var says = document.querySelector('[data-mode-says]');
  var userPaused = reduced() || saveData; // never autoplay for these visitors
  var inView = false;
  var videoBroken = false;
  var sayings = {
    off: 'Off. The whole room comes through.',
    transparency: 'Transparency. The room is turned down; voices still come through.',
    anc: 'Noise cancelling. The room falls away.'
  };
  var rates = { off: 1, transparency: 0.55, anc: 0.3 };

  function mode() { return quiet ? quiet.getAttribute('data-mode') : 'off'; }

  function setToggleLabel() {
    if (!toggle) return;
    // The label follows the visitor's choice, not whether the clip is off screen.
    var paused = userPaused;
    toggle.textContent = paused ? 'Play the room' : 'Pause the room';
    toggle.setAttribute('aria-pressed', String(paused));
  }

  function wantPlay() { return inView && !userPaused && !videoBroken && mode() !== 'anc'; }

  function sync() {
    if (!video || videoBroken) return;
    video.playbackRate = rates[mode()] || 1;
    if (wantPlay()) {
      if (video.preload === 'none') video.preload = 'auto';
      var p = video.play();
      if (p && p.catch) p.catch(function () { /* autoplay refused: stay on the poster and offer Play */ userPaused = true; setToggleLabel(); });
    } else if (!video.paused) {
      // In noise cancelling mode, let the fade finish before stopping.
      var delay = mode() === 'anc' ? 800 : 0;
      setTimeout(function () { if (!wantPlay()) video.pause(); }, delay);
    }
  }

  function breakVideo() {
    videoBroken = true;
    if (video) video.style.display = 'none';
    if (toggle) toggle.hidden = true;
    if (note) note.hidden = false;
  }

  if (video) {
    var source = video.querySelector('source');
    if (source) source.addEventListener('error', breakVideo);
    video.addEventListener('error', breakVideo);
    if (!video.canPlayType || !video.canPlayType('video/mp4')) breakVideo();
    video.addEventListener('play', setToggleLabel);
    video.addEventListener('pause', setToggleLabel);
    if (toggle && !videoBroken) {
      toggle.hidden = false;
      setToggleLabel();
      toggle.addEventListener('click', function () {
        if (userPaused) {
          userPaused = false;
          if (mode() === 'anc') { setMode('off'); }
          sync();
        } else {
          userPaused = true;
          video.pause();
        }
        setToggleLabel();
      });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.25 }).observe(video);
    }
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && !video.paused) video.pause(); else sync();
    });
  }

  function setMode(m) {
    if (!quiet) return;
    quiet.setAttribute('data-mode', m);
    var input = quiet.querySelector('input[name="mode"][value="' + m + '"]');
    if (input) input.checked = true;
    if (says) says.textContent = sayings[m];
    sync();
  }

  if (quiet) {
    quiet.querySelectorAll('input[name="mode"]').forEach(function (input) {
      input.addEventListener('change', function () { if (input.checked) setMode(input.value); });
    });
    var checked = quiet.querySelector('input[name="mode"]:checked');
    if (checked && checked.value !== 'off') setMode(checked.value);
  }

  /* ---------- Pre-order: honest dialog, checkout is out of scope ---------- */
  var dialog = document.getElementById('checkout');
  var opener = null;
  document.querySelectorAll('[data-open-checkout]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      opener = btn;
      if (dialog && typeof dialog.showModal === 'function') {
        dialog.showModal();
        var first = dialog.querySelector('button');
        if (first) first.focus();
      } else if (dialog) {
        // Very old browsers: show the same text inline.
        dialog.setAttribute('open', '');
      }
    });
  });
  if (dialog) {
    dialog.addEventListener('close', function () { if (opener) opener.focus(); });
    // A click on the backdrop closes it too.
    dialog.addEventListener('click', function (e) {
      if (e.target !== dialog) return;
      var r = dialog.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dialog.close();
    });
  }
})();
