/* Halfwheel booking prototype. No network, no real booking. */
(function () {
  "use strict";

  var SERVICES = [
    { id: "flat", name: "Flat tire repair", desc: "", price: 15, turn: "Same day" },
    { id: "brake", name: "Brake adjustment", desc: "", price: 25, turn: "Same day" },
    { id: "tune", name: "Basic tune-up", desc: "Gears, brakes, tire pressure, safety check.", price: 75, turn: "1 day" },
    { id: "drive", name: "Drivetrain clean", desc: "Chain, cassette, chainrings.", price: 60, turn: "1 day" },
    { id: "overhaul", name: "Full overhaul", desc: "Everything stripped, cleaned and rebuilt.", price: 225, turn: "3 days" },
    { id: "ebike", name: "E-bike diagnostic", desc: "Bring your charger.", price: 50, turn: "1 day" },
    { id: "unsure", name: "Not sure", desc: "Describe the problem and we will check it at drop-off. Inspection is free.", price: null, turn: "" }
  ];
  var BIKES = ["Road", "Mountain", "Hybrid", "E-bike", "Kids", "Other"];
  var SLOT_TIMES = ["8:00", "8:30", "9:00", "9:30", "10:00", "10:30", "11:00"];
  var CAPACITY = 3;
  var STEPS = ["service", "time", "details", "review"];
  var NEXT_LABEL = { service: "Next: pick a time", time: "Next: your details", details: "Next: check your tag", review: "Confirm booking" };
  var STORE_KEY = "halfwheel.rider";

  var MSG = {
    service: "Pick a service, or choose Not sure.",
    slot: "Pick a drop-off time.",
    name: "Enter your name so we know whose bike it is.",
    phone: "Enter a phone number so we can call you when it is ready.",
    email: "Check the email address, or leave it blank.",
    bike: "Pick the kind of bike.",
    filled: "That slot just filled. Pick another time."
  };

  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = {
    step: "service", reached: 0,
    service: null, problem: "",
    day: null, slot: null,
    name: "", phone: "", email: "", bike: null, note: "",
    remember: false, booked: null
  };

  /* ---------- Dates and slots (representative availability) ---------- */
  var fmtTimeRaw = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });
  var fmtTime = { format: function (d) { return fmtTimeRaw.format(d).replace(/\s/g, " "); } };
  var fmtWd = new Intl.DateTimeFormat(undefined, { weekday: "short" });
  var fmtDm = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short" });
  var fmtLong = new Intl.DateTimeFormat(undefined, { weekday: "long", day: "numeric", month: "long" });
  var fmtShort = new Intl.DateTimeFormat(undefined, { weekday: "short", day: "numeric", month: "short" });

  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildDays() {
    var now = new Date();
    var d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var days = [];
    var guard = 0;
    while (days.length < 10 && guard++ < 40) {
      var wd = d.getDay();
      if (wd >= 2 && wd <= 6) {
        var r = rng(d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate());
        var slots = [];
        SLOT_TIMES.forEach(function (t) {
          var hm = t.split(":");
          var at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +hm[0], +hm[1]);
          var x = r();
          var booked = x < 0.42 ? 0 : x < 0.66 ? 1 : x < 0.84 ? 2 : 3;
          if (at.getTime() - now.getTime() > 30 * 60000) slots.push({ key: t, at: at, booked: booked });
        });
        if (slots.length) days.push({ date: new Date(d), slots: slots });
      }
      d.setDate(d.getDate() + 1);
    }
    // One representative day is fully booked, so the empty state is reachable.
    if (days[2]) days[2].slots.forEach(function (s) { s.booked = CAPACITY; });
    return days;
  }
  var DAYS = buildDays();

  function left(s) { return CAPACITY - s.booked; }
  function dayLeft(day) { return day.slots.reduce(function (n, s) { return n + left(s); }, 0); }
  function firstOpenDay() {
    for (var i = 0; i < DAYS.length; i++) if (dayLeft(DAYS[i]) > 0) return i;
    return 0;
  }
  function nextOpenAfter(i) {
    for (var j = i + 1; j < DAYS.length; j++) if (dayLeft(DAYS[j]) > 0) return j;
    return -1;
  }
  function svc() { return SERVICES.filter(function (s) { return s.id === state.service; })[0] || null; }
  function chosenSlot() {
    if (state.day == null || !state.slot) return null;
    return DAYS[state.day].slots.filter(function (s) { return s.key === state.slot; })[0] || null;
  }

  /* ---------- Render: services ---------- */
  function renderServices() {
    var list = $("service-list");
    list.innerHTML = "";
    SERVICES.forEach(function (s) {
      var lab = document.createElement("label");
      lab.className = "opt" + (s.id === "unsure" ? " opt--unsure" : "");
      var priceHtml = s.price == null
        ? '<span class="opt__amt">Free</span><span class="opt__turn">inspection</span>'
        : '<span class="opt__amt">$' + s.price + '</span><span class="opt__turn">' + s.turn + "</span>";
      lab.innerHTML =
        '<input type="radio" name="service" value="' + s.id + '">' +
        '<span><span class="opt__name">' + s.name + "</span>" +
        (s.desc ? '<span class="opt__desc">' + s.desc + "</span>" : "") + "</span>" +
        '<span class="opt__price">' + priceHtml + "</span>";
      list.appendChild(lab);
    });
    list.addEventListener("change", function (e) {
      if (e.target.name !== "service") return;
      state.service = e.target.value;
      clearError("service");
      $("problem-wrap").hidden = state.service !== "unsure";
      if (state.service === "ebike" && !state.bike) { state.bike = "E-bike"; syncBikes(); }
      renderTag(); renderBar(); renderExpect();
    });
  }

  /* ---------- Render: days and slots ---------- */
  function renderDays() {
    var list = $("day-list");
    list.innerHTML = "";
    DAYS.forEach(function (day, i) {
      var n = dayLeft(day);
      var lab = document.createElement("label");
      lab.className = "day" + (n === 0 ? " is-full" : "");
      lab.innerHTML =
        '<input type="radio" name="day" value="' + i + '"' + (state.day === i ? " checked" : "") + ">" +
        '<span class="day__wd">' + fmtWd.format(day.date) + "</span>" +
        '<span class="day__d">' + fmtDm.format(day.date) + "</span>" +
        '<span class="day__left">' + (n === 0 ? "Full" : n + " spots") + "</span>";
      list.appendChild(lab);
    });
  }

  function renderSlots() {
    var list = $("slot-list");
    var empty = $("day-empty");
    list.innerHTML = "";
    var day = DAYS[state.day];
    $("slot-legend").textContent = "Time on " + fmtLong.format(day.date);
    if (dayLeft(day) === 0) {
      list.hidden = true; empty.hidden = false;
      $("day-empty-t").textContent = fmtLong.format(day.date) + " is fully booked.";
      var nx = nextOpenAfter(state.day);
      if (nx >= 0) {
        var first = DAYS[nx].slots.filter(function (s) { return left(s) > 0; })[0];
        $("day-empty-next").textContent = "Next day with room: " + fmtLong.format(DAYS[nx].date) + ", from " + fmtTime.format(first.at) + ".";
        $("day-empty-go").hidden = false;
        $("day-empty-go").textContent = "Show " + fmtLong.format(DAYS[nx].date);
        $("day-empty-go").dataset.day = nx;
      } else {
        $("day-empty-next").textContent = "The next 10 open days are full. Call the shop and we will find a time.";
        $("day-empty-go").hidden = true;
      }
      return;
    }
    list.hidden = false; empty.hidden = true;
    day.slots.forEach(function (s) {
      var n = left(s);
      var lab = document.createElement("label");
      lab.className = "slot" + (n === 0 ? " is-full" : n === 1 ? " is-low" : "");
      lab.innerHTML =
        '<input type="radio" name="slot" value="' + s.key + '"' + (n === 0 ? " disabled" : "") + (state.slot === s.key ? " checked" : "") + ">" +
        '<span class="slot__t">' + fmtTime.format(s.at) + "</span>" +
        '<span class="slot__left">' + (n === 0 ? "Full" : n === 1 ? "1 spot left" : n + " spots left") + "</span>";
      list.appendChild(lab);
    });
  }

  function pickDay(i, focusIt) {
    if (state.day !== i) { state.slot = null; }
    state.day = i;
    var r = document.querySelector('input[name="day"][value="' + i + '"]');
    if (r) { r.checked = true; if (focusIt) r.focus(); }
    clearError("slot");
    renderSlots(); renderTag(); renderBar();
  }

  /* ---------- Render: bikes ---------- */
  function renderBikes() {
    var list = $("bike-list");
    BIKES.forEach(function (b) {
      var lab = document.createElement("label");
      lab.className = "chip";
      lab.innerHTML = '<input type="radio" name="bike" value="' + b + '"><span>' + b + "</span>";
      list.appendChild(lab);
    });
    list.addEventListener("change", function (e) {
      state.bike = e.target.value; clearError("bike"); renderTag();
    });
  }
  function syncBikes() {
    Array.prototype.forEach.call(document.querySelectorAll('input[name="bike"]'), function (r) { r.checked = r.value === state.bike; });
  }

  /* ---------- The tag ---------- */
  var lastTag = {};
  function setTagValue(id, text) {
    var el = $(id);
    var blank = !text;
    if (lastTag[id] === text) return;
    lastTag[id] = text;
    el.classList.remove("is-writing");
    if (blank) {
      el.innerHTML = '<span class="sr">Not filled in yet</span>';
      el.classList.add("is-blank");
    } else {
      el.textContent = text;
      el.classList.remove("is-blank");
      void el.offsetWidth;
      el.classList.add("is-writing");
    }
  }
  function costText(s) {
    if (!s) return "";
    return s.price == null ? "Free inspection" : "$" + s.price + ", ready " + s.turn.toLowerCase();
  }
  function timeText() {
    var s = chosenSlot();
    if (!s) return "";
    return fmtShort.format(DAYS[state.day].date) + ", " + fmtTime.format(s.at);
  }
  function renderTag() {
    var s = svc();
    setTagValue("t-service", s ? s.name : "");
    setTagValue("t-cost", costText(s));
    setTagValue("t-time", timeText());
    setTagValue("t-name", state.name.trim());
    setTagValue("t-phone", state.phone.trim());
    setTagValue("t-bike", state.bike || "");
    var notes = [state.service === "unsure" ? state.problem.trim() : "", state.note.trim()].filter(Boolean).join(" ");
    document.querySelector('[data-row="note"]').hidden = !notes;
    setTagValue("t-note", notes);
  }

  function renderBar() {
    var s = svc();
    var sum = $("bar-sum");
    var parts = [];
    if (s) parts.push("<b>" + s.name + "</b> " + (s.price == null ? "free inspection" : "$" + s.price));
    var t = timeText();
    if (t) parts.push(t);
    sum.innerHTML = parts.length ? parts.join(", ") : "Prices and turnaround are on each service.";
    sum.hidden = state.step === "review";
  }

  function renderExpect() {
    var s = svc();
    var items = [];
    items.push("Drop off at 412 Linden Street at your time. We call you when it is ready.");
    if (s && s.price != null) items.push("Cost: $" + s.price + ". Usual turnaround: " + s.turn.toLowerCase() + ".");
    if (s && s.price == null) items.push("Inspection is free. We check it at drop-off.");
    if (s && s.id === "ebike") items.push("Bring your charger.");
    var html = items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
    $("expect").innerHTML = html;
    $("done-expect").innerHTML = html;
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Errors ---------- */
  var ERR_TARGET = {
    service: function () { return document.querySelector('input[name="service"]'); },
    slot: function () { return document.querySelector('input[name="slot"]:not(:disabled)') || document.querySelector('input[name="day"]:checked'); },
    name: function () { return $("name"); },
    phone: function () { return $("phone"); },
    email: function () { return $("email"); },
    bike: function () { return document.querySelector('input[name="bike"]'); }
  };
  function showError(key) {
    var el = $("err-" + key);
    el.textContent = MSG[key]; el.hidden = false;
    if (key === "service") $("fs-service").setAttribute("aria-describedby", "hint-service err-service");
    var inp = { name: 1, phone: 1, email: 1 }[key] ? $(key) : null;
    if (inp) inp.setAttribute("aria-invalid", "true");
    if (key === "service" || key === "slot" || key === "bike") {
      Array.prototype.forEach.call(document.querySelectorAll('input[name="' + key + '"]'), function (r) {
        r.setAttribute("aria-describedby", "err-" + key);
      });
    }
  }
  function clearError(key) {
    var el = $("err-" + key);
    if (!el || el.hidden) return;
    el.hidden = true; el.textContent = "";
    if (key === "service") $("fs-service").setAttribute("aria-describedby", "hint-service");
    var inp = { name: 1, phone: 1, email: 1 }[key] ? $(key) : null;
    if (inp) inp.removeAttribute("aria-invalid");
    Array.prototype.forEach.call(document.querySelectorAll('input[name="' + key + '"]'), function (r) { r.removeAttribute("aria-describedby"); });
  }
  function announce(text) {
    var a = $("announce");
    a.textContent = "";
    setTimeout(function () { a.textContent = text; }, 60);
  }
  function report(keys) {
    keys.forEach(showError);
    var t = ERR_TARGET[keys[0]]();
    if (t) t.focus();
    announce((keys.length > 1 ? keys.length + " things to fix. " : "") + keys.map(function (k) { return MSG[k]; }).join(" "));
  }

  function validate(step) {
    var bad = [];
    if (step === "service" && !state.service) bad.push("service");
    if (step === "time") { var s = chosenSlot(); if (!s || left(s) <= 0) bad.push("slot"); }
    if (step === "details") {
      if (!state.name.trim()) bad.push("name");
      if ((state.phone.match(/\d/g) || []).length < 7) bad.push("phone");
      if (state.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim())) bad.push("email");
      if (!state.bike) bad.push("bike");
    }
    return bad;
  }

  /* ---------- Navigation ---------- */
  function go(step, opts) {
    opts = opts || {};
    var idx = STEPS.indexOf(step);
    if (step !== "done" && idx > state.reached) return;
    var prev = state.step;
    state.step = step;
    Array.prototype.forEach.call(document.querySelectorAll(".step"), function (sec) {
      var on = sec.dataset.step === step;
      sec.hidden = !on;
      sec.classList.remove("is-entering");
      if (on && prev !== step) { void sec.offsetWidth; sec.classList.add("is-entering"); }
    });
    var form = $("booking");
    form.classList.toggle("is-review", step === "review");
    form.classList.toggle("is-done-state", step === "done");
    $("intro").classList.toggle("is-done", step === "done");
    $("intro").classList.toggle("is-later", step !== "service");
    $("steps").hidden = step === "done";
    Array.prototype.forEach.call(document.querySelectorAll("#steps button"), function (b, i) {
      if (b.dataset.goto === step) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      b.disabled = i > state.reached;
      b.classList.toggle("is-done", i < state.reached && b.dataset.goto !== step);
    });
    $("back").hidden = idx <= 0;
    $("next").textContent = NEXT_LABEL[step] || "";
    if (step === "time") {
      if (state.day == null) state.day = firstOpenDay();
      renderDays(); renderSlots();
    }
    if (step === "review") renderExpect();
    renderBar();
    measureBar();
    if (opts.push !== false) {
      try { history.pushState({ step: step }, "", "#" + step); } catch (e) { /* file:// or sandbox */ }
    }
    if (opts.focus !== false) {
      var h = document.querySelector('.step[data-step="' + step + '"] .q');
      if (h) {
        h.focus({ preventScroll: true });
        var top = form.getBoundingClientRect().top + window.scrollY - 8;
        if (window.scrollY > top || step === "done") window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
      }
    }
  }

  function next() {
    if (state.step === "review") return confirmBooking();
    var bad = validate(state.step);
    if (bad.length) return report(bad);
    if (state.step === "time") $("slot-alert").textContent = "";
    var i = STEPS.indexOf(state.step) + 1;
    // Coming back from a Change link: return to review once everything is filled.
    if (state.returnToReview && validateAllBefore(3)) { state.returnToReview = false; state.reached = 3; return go("review"); }
    state.reached = Math.max(state.reached, i);
    go(STEPS[i]);
  }
  function validateAllBefore(n) {
    for (var i = 0; i < n; i++) if (validate(STEPS[i]).length) return false;
    return true;
  }

  /* ---------- Confirm ---------- */
  var pending = false;
  function confirmBooking() {
    if (pending) return;
    for (var i = 0; i < 3; i++) {
      var bad = validate(STEPS[i]);
      if (bad.length) { go(STEPS[i]); return report(bad); }
    }
    pending = true;
    var btn = $("next");
    btn.setAttribute("aria-disabled", "true");
    btn.innerHTML = '<span class="dots">Booking</span>';
    announce("Booking your drop-off.");
    setTimeout(function () {
      pending = false;
      btn.removeAttribute("aria-disabled");
      var sim = $("sim-fill");
      if (sim.checked) {
        // Simulated race: someone else took the last spots.
        sim.checked = false;
        chosenSlot().booked = CAPACITY;
        state.slot = null;
        state.returnToReview = true;
        go("time");
        $("slot-alert").textContent = MSG.filled;
        return;
      }
      state.booked = { ref: "HW-" + (1000 + Math.floor(Math.random() * 9000)), slot: chosenSlot(), day: DAYS[state.day] };
      state.booked.slot.booked += 1;
      saveRider();
      var s = state.booked.slot;
      $("done-line").textContent = "Drop off on " + fmtLong.format(state.booked.day.date) + " at " + fmtTime.format(s.at) +
        ". We will call " + state.phone.trim() + " when it is ready. Reference " + state.booked.ref + ".";
      var ref = $("t-ref");
      ref.textContent = state.booked.ref;
      $("tag").classList.add("is-torn");
      renderExpect();
      go("done", { push: false });
      try { history.replaceState({ step: "done" }, "", "#booked"); } catch (e) {}
    }, 900);
  }

  function again() {
    state.service = null; state.problem = ""; state.slot = null; state.booked = null; state.reached = 0;
    state.note = "";
    $("problem").value = ""; $("note").value = "";
    $("problem-wrap").hidden = true;
    Array.prototype.forEach.call(document.querySelectorAll('input[name="service"]'), function (r) { r.checked = false; });
    $("tag").classList.remove("is-torn");
    $("t-ref").innerHTML = 'HW-<span class="blank" aria-hidden="true"></span><span class="sr">given when you book</span>';
    renderTag();
    go("service");
  }

  /* ---------- Remember me (opt-in, this device only) ---------- */
  function saveRider() {
    try {
      if (state.remember) localStorage.setItem(STORE_KEY, JSON.stringify({ name: state.name, phone: state.phone, email: state.email, bike: state.bike }));
      else localStorage.removeItem(STORE_KEY);
    } catch (e) { /* storage unavailable: nothing to remember */ }
  }
  function loadRider() {
    var r = null;
    try { r = JSON.parse(localStorage.getItem(STORE_KEY) || "null"); } catch (e) { r = null; }
    if (!r || !r.name) return;
    state.name = r.name || ""; state.phone = r.phone || ""; state.email = r.email || ""; state.bike = r.bike || null;
    state.remember = true;
    $("name").value = state.name; $("phone").value = state.phone; $("email").value = state.email;
    $("remember").checked = true;
    syncBikes();
    $("remembered").hidden = false;
  }

  /* ---------- Wiring ---------- */
  function measureBar() {
    var bar = $("bar");
    var sticky = getComputedStyle(bar).position === "sticky" && bar.offsetParent !== null;
    document.documentElement.style.setProperty("--bar-h", (sticky ? bar.offsetHeight : 0) + "px");
  }

  function init() {
    renderServices();
    renderBikes();
    loadRider();

    $("booking").addEventListener("submit", function (e) { e.preventDefault(); next(); });
    $("back").addEventListener("click", function () {
      var i = STEPS.indexOf(state.step);
      if (i > 0) go(STEPS[i - 1]);
    });
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-goto]");
      if (!b || b.disabled) return;
      if (b.classList.contains("change")) state.returnToReview = true;
      go(b.dataset.goto);
    });

    $("day-list").addEventListener("change", function (e) { pickDay(+e.target.value, false); });
    $("day-empty-go").addEventListener("click", function () { pickDay(+this.dataset.day, true); });
    $("slot-list").addEventListener("change", function (e) {
      state.slot = e.target.value; clearError("slot"); $("slot-alert").textContent = ""; renderTag(); renderBar();
    });

    $("problem").addEventListener("input", function () { state.problem = this.value; renderTag(); });
    $("note").addEventListener("input", function () { state.note = this.value; renderTag(); });
    ["name", "phone", "email"].forEach(function (k) {
      $(k).addEventListener("input", function () { state[k] = this.value; clearError(k); renderTag(); });
    });
    $("remember").addEventListener("change", function () { state.remember = this.checked; });
    $("forget").addEventListener("click", function () {
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      state.remember = false; $("remember").checked = false; $("remembered").hidden = true;
      state.name = state.phone = state.email = ""; state.bike = null;
      $("name").value = $("phone").value = $("email").value = "";
      syncBikes(); renderTag();
      $("name").focus();
      announce("Your details are forgotten on this phone.");
    });
    $("again").addEventListener("click", again);

    window.addEventListener("popstate", function (e) {
      if (state.step === "done") { try { history.replaceState({ step: "done" }, "", "#booked"); } catch (x) {} return; }
      var st = e.state && e.state.step;
      if (!st) st = "service";
      if (STEPS.indexOf(st) > state.reached) return;
      go(st, { push: false });
    });
    window.addEventListener("resize", measureBar);

    renderTag();
    renderBar();
    try { history.replaceState({ step: "service" }, "", location.pathname + location.search); } catch (e) {}
    go("service", { push: false, focus: false });
  }

  init();
})();
