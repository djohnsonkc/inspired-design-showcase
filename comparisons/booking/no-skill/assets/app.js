/* Halfwheel Bike Repair: booking prototype. No network, no real booking. */
(function () {
  "use strict";

  var SERVICES = [
    { id: "flat", name: "Flat tire repair", price: 15, turn: "Usually same day", what: "Tire is flat, or keeps going soft." },
    { id: "brakes", name: "Brake adjustment", price: 25, turn: "Usually same day", what: "Brakes squeal, rub, or pull a long way before they bite." },
    { id: "tuneup", name: "Basic tune-up", price: 75, turn: "Usually 1 day", what: "Gears, brakes, tire pressure and a safety check. Good if it has been a while." },
    { id: "drivetrain", name: "Drivetrain clean", price: 60, turn: "Usually 1 day", what: "Chain, cassette and chainrings. For a black, gritty or noisy chain." },
    { id: "overhaul", name: "Full overhaul", price: 225, turn: "Usually 3 days", what: "Everything stripped, cleaned and rebuilt." },
    { id: "ebike", name: "E-bike diagnostic", price: 50, turn: "Usually 1 day", what: "Motor, battery or display acting up. Bring your charger." },
    { id: "unsure", name: "Not sure", price: null, turn: "Inspection at drop-off", what: "Describe the problem and we will check it at drop-off. Inspection is free." }
  ];
  var BIKES = [
    { id: "road", name: "Road" }, { id: "mountain", name: "Mountain" }, { id: "hybrid", name: "Hybrid" },
    { id: "ebike", name: "E-bike" }, { id: "kids", name: "Kids" }, { id: "other", name: "Other" }
  ];
  var TIMES = ["8:00", "8:30", "9:00", "9:30", "10:00", "10:30", "11:00"];
  var CAP = 3;
  var DOW = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- Days and slot availability (made up, stable per date) ---------- */
  function iso(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }
  function fromIso(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  var DAYS = (function () {
    var out = [], d = new Date(); d.setHours(0, 0, 0, 0);
    while (out.length < 10) {
      d.setDate(d.getDate() + 1);
      var w = d.getDay();
      if (w >= 2 && w <= 6) out.push(iso(d));
    }
    return out;
  })();

  var takenOverride = {}; // "day|time" -> booked count, for slots that fill during booking
  function booked(day, time) {
    var key = day + "|" + time;
    if (key in takenOverride) return takenOverride[key];
    var idx = DAYS.indexOf(day);
    if (idx === 2) return CAP; // one day fully booked, to show that state
    var n = hash(key) % 5; // 0..4
    if (idx === 0) n += 1; // the next day is busiest
    return Math.min(CAP, n === 4 ? CAP : n);
  }
  function left(day, time) { return CAP - booked(day, time); }
  function openTimes(day) { return TIMES.filter(function (t) { return left(day, t) > 0; }); }

  function dayLong(s) { var d = fromIso(s); return DOW[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()]; }
  function dayShort(s) { var d = fromIso(s); return DOW[d.getDay()].slice(0, 3) + " " + d.getDate() + " " + MON[d.getMonth()].slice(0, 3); }

  /* ---------- State ---------- */
  var blank = function () {
    return { step: 1, service: null, unsure: "", day: null, time: null, name: "", phone: "", email: "", bike: null, note: "", fromReview: false, booking: null };
  };
  var state = blank();
  try {
    var saved = JSON.parse(sessionStorage.getItem("halfwheel-booking") || "null");
    if (saved && typeof saved === "object") {
      state = Object.assign(blank(), saved);
      if (state.day && DAYS.indexOf(state.day) < 0) { state.day = null; state.time = null; }
    }
  } catch (e) { /* storage unavailable; start fresh */ }
  function save() { try { sessionStorage.setItem("halfwheel-booking", JSON.stringify(state)); } catch (e) {} }

  function service() { return SERVICES.filter(function (s) { return s.id === state.service; })[0] || null; }
  function bike() { return BIKES.filter(function (b) { return b.id === state.bike; })[0] || null; }
  function priceText(s) { return s.price === null ? "Free check" : "$" + s.price; }

  /* ---------- Build static choices ---------- */
  var clock = '<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5V8l2.4 1.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  $("services-list").innerHTML = SERVICES.map(function (s) {
    return '<div class="svc' + (s.id === "unsure" ? " svc--unsure" : "") + '">' +
      '<input type="radio" name="service" id="svc-' + s.id + '" value="' + s.id + '" aria-describedby="svc-' + s.id + '-d">' +
      '<label for="svc-' + s.id + '">' +
        '<span class="svc__name">' + esc(s.name) + '</span>' +
        '<span class="svc__price">' + (s.price === null ? "Free check" : "$" + s.price) + '</span>' +
        '<span class="svc__what" id="svc-' + s.id + '-d">' + esc(s.what) + ' <span class="svc__time">' + clock + esc(s.turn) + '</span></span>' +
      '</label></div>';
  }).join("");

  $("bikes").innerHTML = BIKES.map(function (b) {
    return '<div class="chip"><input type="radio" name="bike" id="bike-' + b.id + '" value="' + b.id + '"><label for="bike-' + b.id + '">' + esc(b.name) + '</label></div>';
  }).join("");

  function renderDays() {
    $("days").innerHTML = DAYS.map(function (d) {
      var n = openTimes(d).length, full = n === 0, dt = fromIso(d);
      var spoken = dayLong(d) + ", " + (full ? "fully booked" : n + (n === 1 ? " time" : " times") + " open");
      return '<div class="day' + (full ? " day--full" : "") + '">' +
        '<input type="radio" name="day" id="day-' + d + '" value="' + d + '"' + (state.day === d ? " checked" : "") + '>' +
        '<label for="day-' + d + '"><span class="sr-only">' + spoken + '</span>' +
        '<span aria-hidden="true" class="day__dow">' + DOW[dt.getDay()].slice(0, 3) + '</span>' +
        '<span aria-hidden="true" class="day__num">' + dt.getDate() + '</span>' +
        '<span aria-hidden="true" class="day__left">' + (full ? "Full" : n + " open") + '</span></label></div>';
    }).join("");
  }

  function renderSlots() {
    var d = state.day, full = d && openTimes(d).length === 0;
    $("day-full").hidden = !full;
    $("slots-set").hidden = !d || full;
    if (!d) return;
    if (full) {
      var next = DAYS.slice(DAYS.indexOf(d) + 1).filter(function (x) { return openTimes(x).length; })[0];
      $("day-full").innerHTML = '<p><strong>' + dayLong(d) + ' is fully booked.</strong> ' +
        (next ? 'The next day with room is ' + dayLong(next) + '.' : 'Try another day.') + '</p>' +
        (next ? '<button type="button" class="btn btn--quiet" data-goto-day="' + next + '">Show ' + dayLong(next) + '</button>' : "");
      return;
    }
    $("slots-legend").textContent = "Time on " + dayLong(d);
    $("slots").innerHTML = TIMES.map(function (t) {
      var n = left(d, t), id = "slot-" + t.replace(":", "");
      var txt = n === 0 ? "Full" : n === 1 ? "1 spot left" : n + " spots";
      return '<div class="slot"><input type="radio" name="time" id="' + id + '" value="' + t + '"' +
        (n === 0 ? " disabled" : "") + (state.time === t && n > 0 ? " checked" : "") + '>' +
        '<label for="' + id + '"><span class="slot__time">' + t + '</span><span class="slot__left' + (n === 1 ? " is-low" : "") + '">' +
        '<span class="sr-only">, </span>' + txt + '</span></label></div>';
    }).join("");
  }

  /* ---------- Summary: tag rows ---------- */
  function rows(forReview) {
    var s = service(), b = bike();
    var change = function (step, what) {
      return '<button type="button" class="linkish" data-change="' + step + '">Change<span class="sr-only"> ' + what + '</span></button>';
    };
    var empty = '<span class="tag__empty">Not chosen yet</span>';
    var out = "";
    out += '<div class="tag__row"><dt>Repair</dt><dd><span class="tag__val">' +
      (s ? esc(s.name) + '<small>' + priceText(s) + ' · ' + esc(s.turn.toLowerCase()) + '</small>' +
        (s.id === "unsure" && state.unsure ? '<small>“' + esc(state.unsure) + '”</small>' : "") : empty) +
      '</span>' + (s && state.step !== 1 ? change(1, "repair") : "") + '</dd></div>';
    out += '<div class="tag__row"><dt>Drop-off</dt><dd><span class="tag__val">' +
      (state.day && state.time ? esc(dayLong(state.day)) + '<small>at ' + state.time + ', 412 Linden Street</small>' : empty) +
      '</span>' + (state.time && state.step !== 2 ? change(2, "drop-off time") : "") + '</dd></div>';
    if (forReview || state.step >= 3) {
      out += '<div class="tag__row"><dt>We call</dt><dd><span class="tag__val">' +
        (state.phone ? esc(state.name) + '<small>' + esc(state.phone) + (state.email ? '<br>' + esc(state.email) : "") + '</small>' : empty) +
        '</span>' + (forReview ? change(3, "contact details") : "") + '</dd></div>';
      out += '<div class="tag__row"><dt>Bike</dt><dd><span class="tag__val">' +
        (b ? esc(b.name) + (state.note ? '<small>' + esc(state.note) + '</small>' : "") : empty) +
        '</span>' + (forReview ? change(3, "bike details") : "") + '</dd></div>';
    }
    return out;
  }

  function renderTicket() {
    $("ticket-rows").innerHTML = rows(false);
  }

  function renderReview() {
    var s = service();
    var total = s ? (s.price === null ? "Free inspection" : "$" + s.price) : "";
    $("review").innerHTML = '<div class="tag"><span class="tag__hole" aria-hidden="true"></span>' +
      '<h3 class="tag__title">Your repair tag</h3><dl class="tag__rows">' + rows(true) + '</dl>' +
      '<p class="tag__total"><span>' + (s && s.price === null ? "Cost" : "Price for this repair") + '</span><b>' + total + '</b></p>' +
      (s && s.id === "unsure" ? '<p class="tag__foot">We check it at drop-off. The inspection is free.</p>' : "") +
      (s && s.id === "ebike" ? '<p class="tag__foot">Bring your charger.</p>' : "") +
      '</div>';
  }

  function renderSum() {
    var s = service();
    $("sum-1").innerHTML = s ? '<strong>' + esc(s.name) + '</strong>' + priceText(s) + ' · ' + esc(s.turn.toLowerCase()) : "Pick one to continue";
    var when = state.day && state.time ? '<strong>' + dayShort(state.day) + ', ' + state.time + '</strong>' : "";
    $("sum-2").innerHTML = when ? when + (s ? esc(s.name) + ' · ' + priceText(s) : "") : "Pick a day and time";
    $("sum-3").innerHTML = when ? when + (s ? esc(s.name) : "") : "";
  }

  /* ---------- Steps and navigation ---------- */
  var labels = { 1: "Repair", 2: "Drop-off", 3: "Your details", 4: "Check and book", 5: "Booked" };

  function maxReachable() {
    if (!state.service) return 1;
    if (!state.day || !state.time || left(state.day, state.time) < 1) return 2;
    if (!state.name.trim() || !state.phone.trim() || !state.bike) return 3;
    return 4;
  }

  function show(step, opts) {
    opts = opts || {};
    if (state.booking) step = 5;
    else step = Math.min(step, maxReachable());
    state.step = step;
    for (var i = 1; i <= 5; i++) $("step-" + i).hidden = i !== step;
    $("intro").classList.toggle("is-compact", step !== 1);
    $("intro").classList.toggle("is-done", step === 5);
    $("progress").hidden = step === 5;
    $("layout").classList.toggle("is-wide", step >= 4);
    var lis = document.querySelectorAll("#progress li");
    for (var j = 0; j < lis.length; j++) {
      var n = +lis[j].getAttribute("data-step");
      lis[j].className = n < step ? "is-done" : n === step ? "is-current" : "";
      if (n === step) lis[j].setAttribute("aria-current", "step"); else lis[j].removeAttribute("aria-current");
      var lab = lis[j].querySelector(".progress__label");
      lab.innerHTML = esc(labels[n]) + (n < step ? '<span class="sr-only"> (done)</span>' : "");
    }
    // Go buttons say where they lead; when editing from review, they lead back there.
    var goLabels = { 1: "Next: drop-off time", 2: "Next: your details", 3: "Next: check and book" };
    for (var k = 1; k <= 3; k++) {
      $("step-" + k).querySelector(".btn--go").textContent = state.fromReview ? "Save and go back to check" : goLabels[k];
    }
    if (step === 2) { renderDays(); renderSlots(); }
    if (step === 4) renderReview();
    if (step === 5) renderDone();
    renderTicket();
    renderSum();
    document.title = (step === 5 ? "Booked" : "Step " + step + " of 4: " + labels[step]) + ": Halfwheel Bike Repair";
    if (opts.push) { try { history.pushState({ step: step }, ""); } catch (e) {} }
    if (opts.focus !== false && !opts.initial) {
      var h = $("h-" + step);
      h.focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
    save();
  }

  function go(step) { clearErrors(state.step); show(step, { push: true }); }

  /* ---------- Errors ---------- */
  function clearErrors(step) {
    var box = $("errors-" + step);
    if (box) { box.hidden = true; box.innerHTML = ""; box.removeAttribute("role"); }
    if (step === 3) ["name", "phone", "email", "bike"].forEach(function (f) { fieldError(f, null); });
  }
  function showErrors(step, items, title) {
    var box = $("errors-" + step);
    var head = title || (items.length === 1 ? "Fix this to continue" : "Fix " + items.length + " things to continue");
    box.innerHTML = '<h3 id="errors-' + step + '-h">' + esc(head) + '</h3><ul>' + items.map(function (it) {
      return '<li><a href="#' + it.target + '" data-focus="' + it.target + '">' + esc(it.text) + '</a></li>';
    }).join("") + '</ul>';
    box.setAttribute("aria-labelledby", "errors-" + step + "-h");
    box.setAttribute("role", "alert");
    box.hidden = false;
    box.focus({ preventScroll: true });
    box.scrollIntoView({ block: "center" });
  }
  function fieldError(f, msg) {
    var el = $(f + "-error");
    var input = f === "bike" ? null : $(f);
    el.hidden = !msg;
    el.textContent = msg || "";
    if (f === "bike") {
      $("f-bike").classList.toggle("is-invalid", !!msg);
      var radios = document.querySelectorAll('input[name="bike"]');
      for (var i = 0; i < radios.length; i++) { if (msg) radios[i].setAttribute("aria-invalid", "true"); else radios[i].removeAttribute("aria-invalid"); }
      return;
    }
    var hint = $(f + "-hint");
    var ids = [];
    if (msg) ids.push(f + "-error");
    if (hint) ids.push(f + "-hint");
    if (ids.length) input.setAttribute("aria-describedby", ids.join(" ")); else input.removeAttribute("aria-describedby");
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest("[data-focus]");
    if (a) {
      e.preventDefault();
      var t = $(a.getAttribute("data-focus"));
      if (t) { t.focus({ preventScroll: true }); t.scrollIntoView({ block: "center" }); }
      return;
    }
    var c = e.target.closest("[data-change]");
    if (c) {
      if (state.step === 4) state.fromReview = true;
      go(+c.getAttribute("data-change"));
      return;
    }
    if (e.target.closest("[data-back]")) {
      if (state.fromReview) { state.fromReview = false; go(4); return; }
      go(state.step - 1);
      return;
    }
    var g = e.target.closest("[data-goto-day]");
    if (g) {
      state.day = g.getAttribute("data-goto-day");
      state.time = null;
      renderDays(); renderSlots(); renderSum(); save();
      var r = $("day-" + state.day);
      r.focus();
      announce(dayLong(state.day) + ". " + openTimes(state.day).length + " times open.");
    }
  });

  var liveTimer;
  function announce(msg) {
    var live = $("live");
    live.textContent = "";
    clearTimeout(liveTimer);
    liveTimer = setTimeout(function () { live.textContent = msg; }, 60);
  }

  /* ---------- Step 1 ---------- */
  function syncService() {
    var r = state.service && $("svc-" + state.service);
    if (r) r.checked = true;
    $("unsure-box").hidden = state.service !== "unsure";
    $("unsure-text").value = state.unsure;
  }
  $("services-list").addEventListener("change", function (e) {
    state.service = e.target.value;
    $("unsure-box").hidden = state.service !== "unsure";
    if (state.service === "ebike" && !state.bike) state.bike = "ebike";
    clearErrors(1);
    renderSum(); renderTicket(); save();
  });
  $("pick-unsure").addEventListener("click", function () {
    var r = $("svc-unsure");
    r.checked = true;
    state.service = "unsure";
    $("unsure-box").hidden = false;
    clearErrors(1);
    renderSum(); renderTicket(); save();
    $("unsure-text").focus();
    $("unsure-text").scrollIntoView({ block: "center" });
  });
  $("unsure-text").addEventListener("input", function (e) { state.unsure = e.target.value; renderTicket(); save(); });
  $("step-1").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!state.service) {
      showErrors(1, [{ target: "svc-flat", text: "Pick a service, or choose Not sure." }]);
      return;
    }
    state.unsure = $("unsure-text").value.trim();
    afterStep(2);
  });

  function afterStep(next) {
    if (state.fromReview && maxReachable() >= 4) { state.fromReview = false; go(4); }
    else go(next);
  }

  /* ---------- Step 2 ---------- */
  $("days").addEventListener("change", function (e) {
    state.day = e.target.value;
    if (state.time && left(state.day, state.time) < 1) state.time = null;
    clearErrors(2);
    renderSlots(); renderSum(); renderTicket(); save();
    var n = openTimes(state.day).length;
    announce(n ? dayLong(state.day) + ". " + n + (n === 1 ? " time" : " times") + " open." : dayLong(state.day) + " is fully booked.");
  });
  $("slots").addEventListener("change", function (e) {
    state.time = e.target.value;
    clearErrors(2);
    renderSum(); renderTicket(); save();
  });
  $("step-2").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!state.day || !state.time || left(state.day, state.time) < 1) {
      var full = state.day && openTimes(state.day).length === 0;
      var first = full ? "day-" + state.day : state.day ? "slot-" + openTimes(state.day)[0].replace(":", "") : "day-" + DAYS[0];
      showErrors(2, [{ target: first, text: full ? dayLong(state.day) + " is fully booked. Pick another day." : "Pick a drop-off time." }]);
      return;
    }
    afterStep(3);
  });

  /* ---------- Step 3 ---------- */
  function syncDetails() {
    $("name").value = state.name; $("phone").value = state.phone; $("email").value = state.email; $("note").value = state.note;
    var r = state.bike && $("bike-" + state.bike);
    if (r) r.checked = true;
  }
  ["name", "phone", "email", "note"].forEach(function (f) {
    $(f).addEventListener("input", function (e) {
      state[f] = e.target.value;
      if ($(f).getAttribute("aria-invalid")) fieldError(f, null);
      save();
    });
  });
  $("bikes").addEventListener("change", function (e) { state.bike = e.target.value; fieldError("bike", null); save(); });

  function checkDetails() {
    var errs = [];
    var name = state.name.trim(), phone = state.phone.trim(), email = state.email.trim();
    var digits = phone.replace(/\D/g, "");
    if (!name) errs.push({ f: "name", target: "name", text: "Enter your name so we know whose bike it is." });
    if (!phone) errs.push({ f: "phone", target: "phone", text: "Enter a phone number so we can call you when it is ready." });
    else if (digits.length < 7 || digits.length > 15) errs.push({ f: "phone", target: "phone", text: "That phone number looks incomplete. Enter the full number, with area code." });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push({ f: "email", target: "email", text: "Check the email address, or leave it empty. It is optional." });
    if (!state.bike) errs.push({ f: "bike", target: "bike-road", text: "Pick the type of bike. If it is none of these, choose Other." });
    return errs;
  }
  $("step-3").addEventListener("submit", function (e) {
    e.preventDefault();
    ["name", "phone", "email", "bike"].forEach(function (f) { fieldError(f, null); });
    var errs = checkDetails();
    if (errs.length) {
      errs.forEach(function (x) { fieldError(x.f, x.text); });
      showErrors(3, errs);
      return;
    }
    state.name = state.name.trim(); state.phone = state.phone.trim(); state.email = state.email.trim(); state.note = state.note.trim();
    afterStep(4);
  });

  /* ---------- Step 4: book ---------- */
  $("step-4").addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = e.target.querySelector(".btn--book");
    btn.disabled = true;
    btn.textContent = "Booking…";
    setTimeout(function () {
      btn.disabled = false;
      btn.textContent = "Book drop-off";
      if ($("sim-fill").checked || left(state.day, state.time) < 1) {
        $("sim-fill").checked = false;
        var gone = dayLong(state.day) + " at " + state.time;
        takenOverride[state.day + "|" + state.time] = CAP;
        state.time = null;
        state.fromReview = true;
        show(2, { push: true, focus: false });
        var open = openTimes(state.day);
        var target = open.length ? "slot-" + open[0].replace(":", "") : "day-" + state.day;
        showErrors(2, [{ target: target, text: "That slot just filled. Pick another time." }], "Sorry, " + gone + " is gone");
        return;
      }
      state.booking = { ref: "HW-" + (1000 + Math.floor(Math.random() * 9000)) };
      state.fromReview = false;
      try { history.replaceState({ step: 5 }, ""); } catch (err) {}
      show(5);
    }, 600);
  });

  $("cancel-open").addEventListener("click", function () {
    var open = $("cancel-panel").hidden;
    $("cancel-panel").hidden = !open;
    this.setAttribute("aria-expanded", String(open));
    if (open) $("cancel-yes").focus();
  });
  $("cancel-no").addEventListener("click", function () {
    $("cancel-panel").hidden = true;
    $("cancel-open").setAttribute("aria-expanded", "false");
    $("cancel-open").focus();
  });
  $("cancel-yes").addEventListener("click", function () {
    state = blank();
    resetForms();
    $("cancel-panel").hidden = true;
    $("cancel-open").setAttribute("aria-expanded", "false");
    show(1, { push: true });
    announce("Cleared. Start again whenever you are ready.");
  });

  function resetForms() {
    ["step-1", "step-3"].forEach(function (id) { $(id).reset(); });
    syncService(); syncDetails();
  }

  /* ---------- Done ---------- */
  function renderDone() {
    var s = service(), b = state.booking;
    $("done-line").textContent = "Drop off on " + dayLong(state.day) + " at " + state.time + ". We will call " + state.phone + " when it is ready. Reference " + b.ref + ".";
    $("done-tag").innerHTML = '<div class="tag"><span class="tag__hole" aria-hidden="true"></span>' +
      '<h3 class="tag__title">Repair tag</h3><p class="tag__ref">' + b.ref + '</p><dl class="tag__rows">' +
      '<div class="tag__row"><dt>Repair</dt><dd><span class="tag__val">' + esc(s.name) + '<small>' + priceText(s) + ' · ' + esc(s.turn.toLowerCase()) + '</small></span></dd></div>' +
      '<div class="tag__row"><dt>Drop-off</dt><dd><span class="tag__val">' + esc(dayShort(state.day)) + ', ' + state.time + '</span></dd></div>' +
      '<div class="tag__row"><dt>Name</dt><dd><span class="tag__val">' + esc(state.name) + '</span></dd></div>' +
      '</dl></div>';
    var items = [
      "Bring the bike to 412 Linden Street at " + state.time + ". Tell us the name " + state.name + " or reference " + b.ref + ".",
      s.id === "unsure" ? "We check it at drop-off and talk you through what it needs. The inspection is free." :
        s.name + " is " + priceText(s) + ", " + s.turn.toLowerCase() + " from drop-off.",
      "We will call " + state.phone + " when it is ready to collect. We are open Tuesday to Saturday, 8:00 to 18:00."
    ];
    if (s.id === "ebike" || state.bike === "ebike") items.splice(1, 0, "Bring your charger.");
    $("done-list").innerHTML = items.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  }
  $("book-another").addEventListener("click", function () {
    var keep = { name: state.name, phone: state.phone, email: state.email };
    state = Object.assign(blank(), keep);
    resetForms();
    show(1, { push: true });
  });

  /* ---------- Browser back and forward ---------- */
  window.addEventListener("popstate", function (e) {
    var step = e.state && e.state.step ? e.state.step : 1;
    if (state.booking) step = 5;
    clearErrors(state.step);
    show(step, { push: false });
  });

  /* ---------- Start ---------- */
  syncService();
  syncDetails();
  if (!state.day) state.day = DAYS.filter(function (d) { return openTimes(d).length; })[0];
  try { history.replaceState({ step: state.step }, ""); } catch (e) {}
  show(state.step, { initial: true });
})();
