/* Editorial theme: theme switcher behavior and copy buttons. Everything here enhances plain links and text. */
(function () {
  "use strict";

  var KEY = "inspired-design-showcase.theme";
  var CURRENT = "editorial";
  var SECTION_IDS = [
    "introduction", "what-it-is", "philosophy", "how-it-works", "ambition",
    "modes", "design-systems", "quality", "installation", "compatibility",
    "examples", "about-these-themes", "credits"
  ];

  function store(id) {
    try { window.localStorage.setItem(KEY, id); } catch (e) { /* storage unavailable: navigation continues */ }
  }

  // Arriving on this page by any route records it as the last theme seen.
  store(CURRENT);

  // The last shared section whose top is at or above 30 percent of the viewport height.
  function sectionInView() {
    var line = window.innerHeight * 0.3;
    var found = null;
    var bestTop = -Infinity;
    for (var i = 0; i < SECTION_IDS.length; i++) {
      var el = document.getElementById(SECTION_IDS[i]);
      if (!el) continue;
      var top = el.getBoundingClientRect().top;
      if (top <= line && top > bestTop) { bestTop = top; found = SECTION_IDS[i]; }
    }
    return found;
  }

  var switcher = document.querySelector('nav[aria-label="Theme"]');
  if (switcher) {
    switcher.addEventListener("click", function (event) {
      var link = event.target.closest("a[data-theme]");
      if (!link) return;
      // Let new-tab and new-window clicks behave natively.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      var id = link.getAttribute("data-theme");
      if (id === CURRENT) return; // Choosing the current theme does nothing.
      store(id);
      var section = sectionInView();
      var url = link.getAttribute("href");
      window.location.href = section ? url + "#" + section : url;
    });
  }

  // Sticky bar: a rule once the page scrolls; on narrow screens it tucks away while reading down.
  document.documentElement.classList.add("js");
  var bar = document.getElementById("top");
  if (bar) {
    var narrow = window.matchMedia("(max-width: 60rem)");
    var lastY = window.scrollY;
    var ticking = false;
    function update() {
      ticking = false;
      var y = window.scrollY;
      if (y > 4) bar.setAttribute("data-scrolled", ""); else bar.removeAttribute("data-scrolled");
      if (!narrow.matches || y < bar.offsetHeight || y < lastY - 2) {
        bar.removeAttribute("data-tucked");
      } else if (y > lastY + 2 && !bar.contains(document.activeElement)) {
        bar.setAttribute("data-tucked", "");
      }
      lastY = y;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    bar.addEventListener("focusin", function () { bar.removeAttribute("data-tucked"); });
    update();
  }

  // Copy buttons, shown only when script runs.
  var announce = document.getElementById("announce");
  function say(text) {
    if (!announce) return;
    announce.textContent = "";
    window.setTimeout(function () { announce.textContent = text; }, 50);
  }

  function selectText(node) {
    try {
      var range = document.createRange();
      range.selectNodeContents(node);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) { /* nothing more to do */ }
  }

  function legacyCopy(text) {
    try {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(area);
      return ok;
    } catch (e) { return false; }
  }

  var buttons = document.querySelectorAll("button.copy[data-copy]");
  Array.prototype.forEach.call(buttons, function (button) {
    var source = document.getElementById(button.getAttribute("data-copy"));
    if (!source) return;
    var code = source.querySelector("code") || source;
    var note = button.parentNode.querySelector(".command__note");
    var text = button.querySelector(".copy__text") || button;
    var timer = null;
    button.hidden = false;

    function show(state) {
      window.clearTimeout(timer);
      button.setAttribute("data-state", state);
      if (state === "done") {
        text.textContent = "Copied";
        if (note) note.textContent = "";
        say("Copied to the clipboard.");
      } else {
        text.textContent = "Copy failed";
        if (note) note.textContent = "Select the text and copy it.";
        selectText(code);
        say("Copy failed. The text is selected; copy it with your keyboard.");
      }
      timer = window.setTimeout(function () {
        button.removeAttribute("data-state");
        text.textContent = "Copy";
        if (note) note.textContent = "";
      }, state === "done" ? 2500 : 8000);
    }

    button.addEventListener("click", function () {
      var value = code.textContent;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(
          function () { show("done"); },
          function () { show(legacyCopy(value) ? "done" : "failed"); }
        );
      } else {
        show(legacyCopy(value) ? "done" : "failed");
      }
    });
  });
})();
