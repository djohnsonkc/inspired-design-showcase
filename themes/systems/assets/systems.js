/* Systems theme behavior. Every feature is an enhancement: the page reads and navigates without it. */
(function () {
  "use strict";

  var THEME_KEY = "inspired-design-showcase.theme";
  var THEME_ID = "systems";
  var THEME_IDS = ["editorial", "systems", "studio", "launch", "exhibit"];
  var SECTION_IDS = [
    "introduction", "what-it-is", "philosophy", "how-it-works", "ambition", "modes",
    "design-systems", "quality", "installation", "compatibility", "examples",
    "about-these-themes", "credits"
  ];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 860px)");

  function store(id) {
    try { window.localStorage.setItem(THEME_KEY, id); } catch (e) { /* storage unavailable: ignore */ }
  }

  /* Arriving on this page by any route records it as the last theme seen. */
  store(THEME_ID);

  /* The shared section in view: last section whose top is at or above 30% of the viewport height. */
  function sectionInView() {
    var limit = window.innerHeight * 0.3;
    var found = null;
    for (var i = 0; i < SECTION_IDS.length; i++) {
      var el = document.getElementById(SECTION_IDS[i]);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= limit && (!found || top >= found.top)) found = { id: SECTION_IDS[i], top: top };
    }
    return found ? found.id : null;
  }

  /* ---------- Theme switcher ---------- */
  var switcher = document.querySelector(".switcher");
  if (switcher) {
    switcher.addEventListener("click", function (ev) {
      var link = ev.target.closest("a[data-theme]");
      if (!link) return;
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      var id = link.getAttribute("data-theme");
      ev.preventDefault();
      if (id === THEME_ID) return; /* choosing the current theme does nothing */
      if (THEME_IDS.indexOf(id) !== -1) store(id);
      var section = sectionInView();
      var url = link.getAttribute("href").split("#")[0];
      window.location.href = section ? url + "#" + section : url;
    });
  }

  /* ---------- Copy buttons ---------- */
  var announcer = document.getElementById("announce");
  function announce(msg) {
    if (!announcer) return;
    announcer.textContent = "";
    window.setTimeout(function () { announcer.textContent = msg; }, 30);
  }
  function commandText(code) {
    var lines = code.querySelectorAll(".ln");
    if (!lines.length) return code.textContent;
    return Array.prototype.map.call(lines, function (l) { return l.textContent.replace(/\n$/, ""); }).join("\n");
  }
  function legacyCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function selectCode(code) {
    try {
      var range = document.createRange();
      range.selectNodeContents(code);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* selection unavailable */ }
  }

  Array.prototype.forEach.call(document.querySelectorAll(".cmd"), function (block) {
    var btn = block.querySelector(".copy");
    var code = block.querySelector("pre code");
    var msg = block.querySelector(".copy-msg");
    if (!btn || !code) return;
    var timer = null;
    btn.hidden = false;

    function settle(ok) {
      window.clearTimeout(timer);
      if (ok) {
        btn.textContent = "Copied";
        btn.setAttribute("data-state", "ok");
        if (msg) msg.hidden = true;
        announce("Copied to clipboard.");
        timer = window.setTimeout(function () {
          btn.textContent = "Copy";
          btn.removeAttribute("data-state");
        }, 2200);
      } else {
        btn.textContent = "Copy failed";
        btn.setAttribute("data-state", "fail");
        if (msg) {
          msg.textContent = "Copy failed. The command is selected: press Ctrl+C (or Command+C) to copy it.";
          msg.hidden = false;
        }
        selectCode(code);
        announce("Copy failed. The command is selected; copy it with your keyboard.");
        timer = window.setTimeout(function () {
          btn.textContent = "Copy";
          btn.removeAttribute("data-state");
        }, 4000);
      }
    }

    btn.addEventListener("click", function () {
      var text = commandText(code);
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { settle(true); }, function () { settle(legacyCopy(text)); });
      } else {
        settle(legacyCopy(text));
      }
    });
  });

  /* ---------- Mark the install block for this device ---------- */
  (function () {
    var p = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || "").toLowerCase();
    var os = null;
    if (p.indexOf("win") !== -1) os = "windows";
    else if (/mac|linux|x11|cros/.test(p) && !/android|iphone|ipad/.test(p)) os = "unix";
    if (!os) return;
    var block = document.querySelector('.os[data-os="' + os + '"] .this-device');
    if (block) block.hidden = false;
  })();

  /* ---------- Pipeline rail: scroll position and marker ---------- */
  var rail = document.getElementById("rail");
  var marker = rail && rail.querySelector(".rail-marker");
  var toggle = document.querySelector(".rail-toggle");
  var toggleCurrent = toggle && toggle.querySelector(".rail-toggle-current");
  var spyLinks = rail ? Array.prototype.slice.call(rail.querySelectorAll("a[data-spy]")) : [];
  var linkById = {};
  spyLinks.forEach(function (a) { linkById[a.getAttribute("data-spy")] = a; });
  var STEP_IDS = ["step-1", "step-2", "step-3", "step-4", "step-5", "step-6"];
  /* Which stage each parameter section belongs to, as stated in the content. */
  var STAGE_OF = { "modes": 0, "design-systems": 1, "ambition": 3, "quality": 5 };
  var currentKey = null;

  function activeKey() {
    var section = sectionInView() || "introduction";
    if (section === "how-it-works") {
      var limit = window.innerHeight * 0.3;
      var step = null;
      STEP_IDS.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= limit) step = id;
      });
      return step || section;
    }
    return section;
  }

  function placeMarker(link) {
    if (!marker || !link) return;
    var railBox = rail.getBoundingClientRect();
    var box = link.getBoundingClientRect();
    marker.style.height = box.height + "px";
    marker.style.setProperty("--marker-y", (box.top - railBox.top) + "px");
    rail.classList.add("has-marker");
  }

  function update() {
    var key = activeKey();
    if (key === currentKey) return;
    currentKey = key;
    spyLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
    var link = linkById[key];
    if (link) link.setAttribute("aria-current", "location");

    var stageIndex = -1;
    if (key.indexOf("step-") === 0) stageIndex = parseInt(key.slice(5), 10) - 1;
    else if (key in STAGE_OF) stageIndex = STAGE_OF[key];
    Array.prototype.forEach.call(rail.querySelectorAll(".pipe > li"), function (li, i) {
      li.classList.toggle("is-active", i === stageIndex);
    });

    placeMarker(link);
    if (toggleCurrent && link) {
      var label = link.textContent.replace(/^\d/, "").trim();
      toggleCurrent.textContent = stageIndex >= 0 && key.indexOf("step-") === 0 ? "Stage " + (stageIndex + 1) + ", " + label : label;
    }
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () { ticking = false; update(); });
  }

  if (rail) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", function () { currentKey = null; onScroll(); });
    window.addEventListener("hashchange", function () { currentKey = null; onScroll(); });
    /* Place the marker without sliding on first paint. */
    if (marker) marker.style.transition = "none";
    update();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { if (marker) marker.style.transition = ""; });
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { currentKey = null; update(); });
    }
  }

  /* Hover or focus on a stage's parameter link lights its branch in the rail. */
  Array.prototype.forEach.call(document.querySelectorAll(".stages .param a[data-param]"), function (a) {
    var target = rail && rail.querySelector('.branch a[data-param="' + a.getAttribute("data-param") + '"]');
    if (!target) return;
    function on() { target.classList.add("is-linked"); }
    function off() { target.classList.remove("is-linked"); }
    a.addEventListener("mouseenter", on);
    a.addEventListener("mouseleave", off);
    a.addEventListener("focus", on);
    a.addEventListener("blur", off);
  });

  /* ---------- Narrow widths: rail as a disclosure ---------- */
  if (toggle && rail) {
    function setOpen(open, returnFocus) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      rail.classList.toggle("is-open", open);
      if (!open && returnFocus) toggle.focus();
    }
    function syncMode() {
      toggle.hidden = !narrow.matches;
      if (!narrow.matches) setOpen(false, false);
    }
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    rail.addEventListener("click", function (ev) {
      if (narrow.matches && ev.target.closest("a")) setOpen(false, false);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false, true);
      }
    });
    if (narrow.addEventListener) narrow.addEventListener("change", syncMode);
    else if (narrow.addListener) narrow.addListener(syncMode);
    syncMode();
  }

  /* Keep scroll padding and the rail offset equal to the real top bar height (it wraps at large text sizes). */
  var topbar = document.querySelector(".topbar");
  function syncStickyHeight() {
    var root = document.documentElement;
    if (!topbar) return;
    if (narrow.matches) { root.style.removeProperty("--sticky-h"); return; }
    root.style.setProperty("--sticky-h", Math.ceil(topbar.getBoundingClientRect().height) + "px");
  }
  syncStickyHeight();
  window.addEventListener("resize", syncStickyHeight);
  if (window.ResizeObserver && topbar) new ResizeObserver(syncStickyHeight).observe(topbar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncStickyHeight);

  /* Smooth in-page jumps after load, unless the reader prefers reduced motion. */
  window.addEventListener("load", function () {
    if (!reduceMotion.matches) document.documentElement.classList.add("smooth");
  });
})();
