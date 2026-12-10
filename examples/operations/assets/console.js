/* Grid overview console prototype. All data is representative and simulated here. */
(function () {
  "use strict";

  var OPERATOR = { name: "R. Osei", ini: "RO" };
  var SEV = { 3: "High", 2: "Medium", 1: "Low" };
  var MARK = { 3: "m-high", 2: "m-medium", 1: "m-low" };
  var nf = new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  var nf2 = new Intl.NumberFormat(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  /* ---------- Time ---------- */
  function secs(hms) { var p = hms.split(":").map(Number); return p[0] * 3600 + p[1] * 60 + (p[2] || 0); }
  function hms(s) {
    s = ((s % 86400) + 86400) % 86400;
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return [h, m, x].map(function (n) { return String(n).padStart(2, "0"); }).join(":");
  }
  var now = secs("14:03:20");

  /* ---------- Static grid data (representative) ---------- */
  var LOAD = 6842, PEAK = 7310, CAPACITY = 8120;
  var MIX = [["Gas", 2960], ["Wind", 1740], ["Nuclear", 1100], ["Hydro", 520], ["Solar", 410], ["Coal", 112]];
  var ZONES = [
    { id: "north", name: "North", mw: 1920, subs: ["Halvern", "Corrin", "Tallis"], ties: "Halvern tie" },
    { id: "east", name: "East", mw: 2240, subs: ["Brannock", "Ellery", "Ostrander", "Ivers"], ties: "Ostrander tie" },
    { id: "south", name: "South", mw: 1610, subs: ["Calder", "Sedge", "Larkin"], ties: "Calder tie" },
    { id: "west", name: "West", mw: 1072, subs: ["Pell Creek", "Wyeth", "Kettle Rock"], ties: "None" }
  ];

  /* ---------- Scenarios ---------- */
  function shiftAlarms() {
    return [
      { id: "a1", time: "14:02:11", sev: 3, cat: "interties", zone: "south", panel: "p-interties",
        msg: "Calder tie at 93% of limit. Review import schedule.", src: "Calder tie",
        facts: [["Flow now", "510 MW import"], ["Limit", "550 MW"]] },
      { id: "a2", time: "13:58:40", sev: 3, cat: "lines", zone: "east", panel: "p-lines",
        msg: "345 kV Brannock to Ellery loading 94%. N-1 contingency violated if Ellery T2 trips.", src: "345 kV Brannock to Ellery",
        facts: [["Loading now", "94% of rating"], ["Contingency", "Ellery T2 trip"]] },
      { id: "a3", time: "13:41:05", sev: 2, cat: "telemetry", zone: "west", panel: "p-telemetry",
        msg: "Wyeth substation breaker 52-14 failed to report status. Last good value 13:39:50.", src: "Wyeth substation, breaker 52-14",
        facts: [["Status now", "No data"], ["Last good value", "13:39:50"]] },
      { id: "a4", time: "13:20:17", sev: 1, cat: "forecast", zone: "west", panel: "p-load",
        msg: "Wind forecast revised: West zone output expected to fall 210 MW by 15:00.", src: "Wind forecast, West zone",
        facts: [["Change", "−210 MW"], ["By", "15:00"]] }
    ];
  }

  function floodAlarms() {
    var subs = ["Tallis", "Corrin", "Sedge", "Ivers", "Kettle Rock", "Larkin", "Hadley Flats", "Morrow Gap", "Pomfret", "Quill", "Ostrander", "Halvern"];
    var zoneOf = { Tallis: "north", Corrin: "north", Halvern: "north", Sedge: "south", Larkin: "south", Ivers: "east", Ostrander: "east", "Kettle Rock": "west", "Hadley Flats": "south", "Morrow Gap": "east", Pomfret: "north", Quill: "west" };
    var list = shiftAlarms();
    var t = secs("14:02:58");
    var other = { name: "J. Park", ini: "JP" };
    for (var i = 0; i < 24; i++) {
      var s = subs[i % subs.length], s2 = subs[(i + 5) % subs.length];
      var kind = i % 4, a;
      if (kind === 0) a = { sev: i % 8 === 0 ? 3 : 2, cat: "lines", panel: "p-lines",
        msg: "138 kV " + s + " bus voltage " + nf1.format(129.8 - (i % 5) * 0.6) + " kV, below 0.95 per unit.", src: s + " 138 kV bus" };
      else if (kind === 1) a = { sev: 2, cat: "telemetry", panel: "p-telemetry",
        msg: "RTU at " + s + " substation: " + (3 + i % 6) + " points not updated for 30 s.", src: s + " RTU" };
      else if (kind === 2) a = { sev: i % 3 === 0 ? 2 : 1, cat: "lines", panel: "p-lines",
        msg: "138 kV " + s + " to " + s2 + " loading " + (82 + i % 7) + "%.", src: "138 kV " + s + " to " + s2 };
      else a = { sev: 1, cat: "telemetry", panel: "p-telemetry",
        msg: s + " breaker " + (40 + i) + "-" + (10 + i % 9) + " status mismatch with last command.", src: s + " breaker " + (40 + i) + "-" + (10 + i % 9) };
      a.id = "f" + i; a.time = hms(t); a.zone = zoneOf[s] || "north";
      a.facts = [["Source", a.src]];
      if (i % 5 === 3) a.ack = { by: other.name, ini: other.ini, time: hms(t + 40) };
      list.push(a);
      t -= 37 + (i * 13) % 50;
    }
    return list;
  }

  var SCEN = {
    shift: {
      alarms: shiftAlarms,
      ties: [["Halvern tie", 340, "import", 600], ["Ostrander tie", 180, "export", 400], ["Calder tie", 510, "import", 550, "a1"]],
      lines: [["Brannock to Ellery", 345, 94, "a2", null], ["Pell Creek to Wyeth", 138, 88, null, "14:02:39"]],
      subsTotal: 47, lost: [["Wyeth", "13:39:50", "a3"]],
      stale: [["Pell Creek to Wyeth line flow", "14:02:39"]],
      forecast: { text: "West zone wind output expected to fall 210 MW by 15:00.", alarm: "a4" },
      lastClear: null
    },
    flood: null,
    clear: {
      alarms: function () { return []; },
      ties: [["Halvern tie", 340, "import", 600], ["Ostrander tie", 180, "export", 400], ["Calder tie", 430, "import", 550]],
      lines: [["Brannock to Ellery", 345, 82, null, null]],
      subsTotal: 47, lost: [], stale: [],
      forecast: null,
      lastClear: "13:59:02"
    }
  };
  SCEN.flood = Object.assign({}, SCEN.shift, { alarms: floodAlarms });

  /* ---------- State ---------- */
  var st = {
    scen: "shift", alarms: [], selected: null,
    filterSev: "all", unackOnly: false, paused: false,
    freqIdx: 0, freqTime: now, zoneOpen: null
  };
  var FREQ = [59.97, 59.97, 59.96, 59.97, 59.98, 59.97, 59.96, 59.97];

  function S() { return SCEN[st.scen]; }
  function byId(id) { for (var i = 0; i < st.alarms.length; i++) if (st.alarms[i].id === id) return st.alarms[i]; return null; }
  function sorted(list) {
    return list.slice().sort(function (a, b) { return b.sev - a.sev || secs(b.time) - secs(a.time); });
  }
  function visible() {
    return sorted(st.alarms).filter(function (a) {
      if (st.filterSev !== "all" && String(a.sev) !== st.filterSev) return false;
      if (st.unackOnly && a.ack) return false;
      return true;
    });
  }
  function msgHtml(s) { return esc(s).replace(/N-1/g, '<span class="nw">N-1</span>'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function mark(sev, open, cls) {
    return '<svg class="mk sev-' + sev + (open ? " open" : "") + (cls ? " " + cls : "") + '" aria-hidden="true" focusable="false"><use href="#' + MARK[sev] + '"/></svg>';
  }
  function icon(id) { return '<svg aria-hidden="true" focusable="false"><use href="#' + id + '"/></svg>'; }
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Annunciator strip ---------- */
  var WINDOWS = [
    { id: "frequency", label: "Frequency", href: "#p-frequency" },
    { id: "load", label: "Load and reserve", href: "#p-load" },
    { id: "interties", label: "Interties", href: "#p-interties" },
    { id: "lines", label: "Lines", href: "#p-lines" },
    { id: "telemetry", label: "Telemetry", href: "#p-telemetry" },
    { id: "forecast", label: "Forecast", href: "#p-load" }
  ];
  function buildStrip() {
    $("strip").innerHTML = WINDOWS.map(function (w) {
      return '<li><a class="win" id="win-' + w.id + '" href="' + w.href + '" data-state="normal">' +
        '<span class="win-label">' + w.label + '</span>' +
        '<span class="win-value"></span>' +
        '<span class="win-state"></span></a></li>';
    }).join("");
  }
  function windowValue(id) {
    var s = S();
    if (id === "frequency") return nf2.format(FREQ[st.freqIdx]) + " Hz";
    if (id === "load") return nf.format(LOAD) + " of " + nf.format(CAPACITY) + " MW, reserve 11.1%";
    if (id === "interties") {
      var top = s.ties.slice().sort(function (a, b) { return b[1] / b[3] - a[1] / a[3]; })[0];
      return top[0].replace(" tie", "") + " " + Math.round(top[1] / top[3] * 100) + "% of limit";
    }
    if (id === "lines") { var l = s.lines[0]; return l[0] + " " + l[2] + "%"; }
    if (id === "telemetry") {
      return s.lost.length ? s.lost.map(function (x) { return x[0]; }).join(", ") + " lost" : (s.subsTotal + " of " + s.subsTotal + " reporting");
    }
    if (id === "forecast") return s.forecast ? "West wind −210 MW by 15:00" : "No revisions";
    return "";
  }
  function updateStrip() {
    WINDOWS.forEach(function (w) {
      var el = $("win-" + w.id);
      var inCat = st.alarms.filter(function (a) { return a.cat === w.id; });
      var un = inCat.filter(function (a) { return !a.ack; });
      var state = "normal", sev = 0, text = "Normal";
      if (un.length) {
        state = "lit"; sev = Math.max.apply(null, un.map(function (a) { return a.sev; }));
        text = SEV[sev] + ", unacknowledged" + (un.length > 1 ? " (" + un.length + ")" : "");
      } else if (inCat.length) {
        state = "acked"; sev = Math.max.apply(null, inCat.map(function (a) { return a.sev; }));
        text = SEV[sev] + ", acknowledged" + (inCat.length > 1 ? " (" + inCat.length + ")" : "");
      }
      el.dataset.state = state; el.dataset.sev = String(sev);
      el.querySelector(".win-value").textContent = windowValue(w.id);
      el.querySelector(".win-state").innerHTML = (sev ? mark(sev, state === "acked") : "") + "<span>" + text + "</span>";
    });
  }

  /* ---------- Alarm list ---------- */
  function ackText(a) { return a.ack ? a.ack.ini + " " + a.ack.time : ""; }
  function renderList(keepFocus) {
    var vis = visible();
    var list = $("alarm-list"), empty = $("alarm-empty");
    var hadFocus = keepFocus || list.contains(document.activeElement);
    if (!vis.some(function (a) { return a.id === st.selected; })) st.selected = vis.length ? vis[0].id : null;

    list.innerHTML = vis.map(function (a) {
      var sel = a.id === st.selected;
      return '<div class="alarm ' + (a.ack ? "is-acked" : "is-unack") + '" role="option" id="opt-' + a.id + '" data-id="' + a.id + '" aria-selected="' + sel + '" tabindex="' + (sel ? 0 : -1) + '">' +
        '<span class="a-time num">' + a.time + '</span>' +
        '<span class="a-sev">' + mark(a.sev, !!a.ack) + SEV[a.sev] + '</span>' +
        '<span class="a-msg">' + msgHtml(a.msg) + '</span>' +
        '<span class="a-ack">' + (a.ack
          ? '<span class="vh">Acknowledged by ' + esc(a.ack.by) + ' at </span><span class="who" aria-hidden="true">' + esc(a.ack.ini) + '</span><span class="num">' + a.ack.time + '</span>'
          : "Unacknowledged") + '</span></div>';
    }).join("");
    list.hidden = vis.length === 0;
    document.querySelector(".list-head").hidden = vis.length === 0;

    if (!st.alarms.length) {
      empty.hidden = false;
      empty.innerHTML = "<p><strong>No active alarms.</strong></p><p>" + (S().lastClear ? "Last alarm cleared at <span class=\"num\">" + S().lastClear + "</span>. " : "") + "New alarms appear here and light their window in the status strip.</p>";
    } else if (!vis.length) {
      empty.hidden = false;
      var what = st.filterSev === "all" ? "" : SEV[st.filterSev] + " ";
      empty.innerHTML = "<p><strong>No " + (st.unackOnly ? "unacknowledged " : "") + what + "alarms.</strong></p><p>" +
        st.alarms.length + " active alarms are hidden by the filter. <button type=\"button\" class=\"link-btn\" id=\"show-all\">Show all alarms</button></p>";
      $("show-all").addEventListener("click", function () { setFilter("all", false); $("alarm-list").querySelector('[aria-selected="true"]').focus(); });
    } else {
      empty.hidden = true; empty.innerHTML = "";
    }
    $("list-help").hidden = vis.length === 0;

    if (hadFocus && st.selected) { var o = $("opt-" + st.selected); if (o) o.focus(); }
    renderDetail();
  }

  function renderDetail() {
    var a = byId(st.selected), body = $("detail-body");
    if (!a) { body.innerHTML = ""; $("detail").hidden = true; return; }
    $("detail").hidden = false;
    var panelName = { "p-interties": "Interties", "p-lines": "Lines near limit", "p-telemetry": "Telemetry", "p-load": "Load and reserve" }[a.panel];
    var zone = ZONES.filter(function (z) { return z.id === a.zone; })[0];
    var facts = [["Raised", '<span class="num">' + a.time + "</span>"], ["Zone", zone ? zone.name : ""]]
      .concat(a.facts.map(function (f) { return [f[0], esc(f[1])]; }));
    body.innerHTML =
      '<div class="d-wrap">' +
      '<div class="d-head"><div>' +
      '<p class="d-top">' + mark(a.sev, !!a.ack) + '<span class="sev-word">' + SEV[a.sev] + '</span><span>' + esc(a.src) + '</span></p>' +
      '<p class="d-msg">' + msgHtml(a.msg) + '</p></div>' +
      '<div class="d-actions">' +
      (a.ack
        ? '<p class="ack-done" id="ack-done" tabindex="-1">' + mark(a.sev, true) + '<span>Acknowledged by <strong>' + esc(a.ack.by) + ' (' + esc(a.ack.ini) + ')</strong> at <span class="num">' + a.ack.time + '</span></span></p>'
        : '<button type="button" class="btn-ack" id="btn-ack" data-id="' + a.id + '">Acknowledge</button>') +
      '</div></div>' +
      '<dl class="d-facts">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("") + '</dl>' +
      '<a class="d-link" href="#' + a.panel + '">Show ' + panelName + ' panel</a>' +
      '</div>';
    var b = $("btn-ack");
    if (b) b.addEventListener("click", function () { acknowledge(a.id, true); });
  }

  function select(id, focus) {
    st.selected = id;
    var list = $("alarm-list");
    Array.prototype.forEach.call(list.children, function (o) {
      var on = o.dataset.id === id;
      o.setAttribute("aria-selected", on); o.tabIndex = on ? 0 : -1;
      if (on && focus) { o.focus(); o.scrollIntoView({ block: "nearest" }); }
    });
    renderDetail();
  }

  function acknowledge(id, fromButton) {
    var a = byId(id);
    if (!a || a.ack) return;
    a.ack = { by: OPERATOR.name, ini: OPERATOR.ini, time: hms(now) };
    announce("Acknowledged by " + OPERATOR.name + " at " + a.ack.time + ": " + a.msg);
    renderAll(true);
    if (fromButton) {
      var o = $("opt-" + st.selected);
      if (o) o.focus(); else if ($("ack-done")) $("ack-done").focus();
    }
  }

  function announce(t) { var el = $("announce"); el.textContent = ""; setTimeout(function () { el.textContent = t; }, 30); }

  /* Listbox keyboard: arrows, Home, End, A to acknowledge. */
  $("alarm-list").addEventListener("keydown", function (e) {
    var opts = Array.prototype.slice.call(this.querySelectorAll('[role="option"]'));
    var i = opts.findIndex(function (o) { return o.dataset.id === st.selected; });
    var j = null;
    if (e.key === "ArrowDown") j = Math.min(opts.length - 1, i + 1);
    else if (e.key === "ArrowUp") j = Math.max(0, i - 1);
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = opts.length - 1;
    else if ((e.key === "a" || e.key === "A") && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); acknowledge(st.selected, false); return; }
    if (j !== null && opts[j]) { e.preventDefault(); select(opts[j].dataset.id, true); }
  });
  $("alarm-list").addEventListener("click", function (e) {
    var o = e.target.closest('[role="option"]');
    if (o) select(o.dataset.id, true);
  });

  /* Filters */
  function setFilter(sev, unack) {
    st.filterSev = sev; st.unackOnly = unack;
    $("f-unack").checked = unack;
    document.querySelectorAll(".seg-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.sev === sev)); });
    renderList(false);
  }
  document.querySelectorAll(".seg-btn").forEach(function (b) {
    b.addEventListener("click", function () { setFilter(b.dataset.sev, st.unackOnly); });
  });
  $("f-unack").addEventListener("change", function () { setFilter(st.filterSev, this.checked); });

  function renderCounts() {
    var c = { all: st.alarms.length, 3: 0, 2: 0, 1: 0 }, u = { 3: 0, 2: 0, 1: 0 }, un = 0;
    st.alarms.forEach(function (a) { c[a.sev]++; if (!a.ack) { u[a.sev]++; un++; } });
    document.querySelectorAll("[data-count]").forEach(function (el) { el.textContent = c[el.dataset.count]; });
    $("unack-count").textContent = un + " of " + st.alarms.length;
    var parts = [3, 2, 1].filter(function (s) { return u[s]; }).map(function (s) { return u[s] + " " + SEV[s]; });
    $("alarm-summary").textContent = st.alarms.length
      ? st.alarms.length + " active. " + (un ? un + " unacknowledged: " + parts.join(", ") + "." : "All acknowledged.")
      : "None active.";
  }

  /* ---------- State panels ---------- */
  function meter(pct, sev) {
    return '<div class="meter"><div class="meter-track"><div class="meter-fill' + (sev ? " sev-" + sev : "") + '" style="width:' + Math.min(100, pct) + '%"></div><div class="meter-limit"></div></div>' +
      '<span class="meter-val num">' + Math.round(pct) + "%</span></div>";
  }
  function alarmFor(id) { return id ? byId(id) : null; }
  function flagFor(a) {
    if (!a) return "";
    return '<span class="flag' + (a.ack ? " plain" : "") + '">' + SEV[a.sev] + (a.ack ? ", acknowledged" : ", unacknowledged") + "</span>";
  }
  function staleChip(since) {
    var age = now - secs(since);
    if (age <= 30) return "";
    return '<span class="stale">' + icon("m-clock") + '<span>Stale <span class="num">' + age + "</span>&nbsp;s</span></span>";
  }
  function lostChip(since) { return '<span class="lost">' + icon("m-lost") + '<span>No data, lost since <span class="num">' + since + "</span></span></span>"; }

  /* Parts that change every second. None of them holds a focusable element. */
  function renderLive() {
    var s = S();
    var f = FREQ[st.freqIdx];
    $("freq-val").textContent = nf2.format(f);
    $("freq-mark").style.left = ((f - 59.9) / 0.2 * 100) + "%";
    $("freq-state").textContent = (f >= 59.95 && f <= 60.05) ? "Normal" : "Outside normal band";
    $("freq-time").textContent = hms(st.freqTime);
    renderLines(s);
    renderTelemetry(s);
  }

  function renderPanels() {
    var s = S();
    renderLive();
    // Load
    $("lb-fill").style.width = (LOAD / CAPACITY * 100) + "%";
    $("lb-peak").style.left = (PEAK / CAPACITY * 100) + "%";
    var fa = s.forecast ? alarmFor(s.forecast.alarm) : null;
    $("forecast-note").innerHTML = s.forecast
      ? '<p class="note sev-' + fa.sev + '">' + mark(fa.sev, !!fa.ack) + "<span><strong>Forecast revised.</strong> " + esc(s.forecast.text) + " " + flagFor(fa) + "</span></p>"
      : "";
    // Interties
    $("ties").innerHTML = s.ties.map(function (t) {
      var a = alarmFor(t[4]), pct = t[1] / t[3] * 100;
      return '<tr class="' + (a ? "row-abn" : "") + '"><td><span class="name">' + (a ? mark(a.sev, !!a.ack) : "") + t[0] + "</span>" + flagFor(a) + "</td>" +
        '<td class="r"><span class="num">' + nf.format(t[1]) + "</span>&nbsp;MW<br><span class=\"sub\">" + t[2] + "</span></td>" +
        '<td class="r"><span class="num">' + nf.format(t[3]) + "</span>&nbsp;MW</td>" +
        "<td>" + meter(pct, a && a.sev) + "</td></tr>";
    }).join("");
    renderZonesAndMix();
  }

  function renderLines(s) {
    $("lines").innerHTML = s.lines.map(function (l) {
      var a = alarmFor(l[3]);
      return '<tr class="' + (a ? "row-abn" : "") + '"><td><span class="name">' + (a ? mark(a.sev, !!a.ack) : "") + l[0] + "</span>" + flagFor(a) +
        (l[4] ? staleChip(l[4]) : "") + (a && a.sev === 3 && l[3] === "a2" ? '<span class="flag plain">N-1 violated if Ellery T2 trips</span>' : "") + "</td>" +
        '<td class="r num">' + l[1] + "</td><td>" + meter(l[2], a && a.sev) + "</td></tr>";
    }).join("") || '<tr><td colspan="3">No lines above 80% of rating.</td></tr>';
  }

  function renderTelemetry(s) {
    var reporting = s.subsTotal - s.lost.length;
    var items = s.lost.map(function (x) { return "<li><span>" + x[0] + " substation" + flagFor(alarmFor(x[2])) + "</span>" + lostChip(x[1]) + "</li>"; })
      .concat(s.stale.map(function (x) {
        var chip = staleChip(x[1]);
        return chip ? "<li><span>" + x[0] + '<span class="flag plain">Last update <span class="num">' + x[1] + "</span></span></span>" + chip + "</li>" : "";
      }));
    $("telemetry").innerHTML = '<p class="reading"><span class="num big">' + reporting + '</span> <span class="unit">of ' + s.subsTotal + " substations reporting</span></p>" +
      (items.join("") ? '<ul class="tele-list">' + items.join("") + "</ul>" : '<p class="sub">All points updated within 30 s.</p>');
  }

  function renderZonesAndMix() {
    $("zones").innerHTML = ZONES.map(function (z) {
      var za = st.alarms.filter(function (a) { return a.zone === z.id; });
      var un = za.filter(function (a) { return !a.ack; });
      var top = (un.length ? un : za).reduce(function (m, a) { return a.sev > m ? a.sev : m; }, 0);
      var cond = za.length
        ? mark(top, !un.length) + " " + (un.length ? un.length + " unacknowledged" : za.length + " acknowledged")
        : "Normal";
      var open = st.zoneOpen === z.id;
      return "<tr><td><button type=\"button\" class=\"zone-btn\" data-zone=\"" + z.id + "\" aria-expanded=\"" + open + "\" aria-controls=\"zone-detail\">" +
        '<svg class="chev" viewBox="0 0 10 10" aria-hidden="true"><path d="M3 1.5 7 5 3 8.5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>' + z.name + "</button></td>" +
        '<td class="r"><span class="num">' + nf.format(z.mw) + "</span>&nbsp;MW</td>" +
        '<td class="r num">' + Math.round(z.mw / LOAD * 100) + "%</td>" +
        '<td><span class="name">' + cond + "</span></td></tr>";
    }).join("");
    renderZoneDetail();
    // Mix
    $("mix").innerHTML = MIX.map(function (m) {
      var pct = m[1] / LOAD * 100;
      return "<tr><td>" + m[0] + '</td><td class="r"><span class="num">' + nf.format(m[1]) + "</span>&nbsp;MW</td>" +
        '<td class="r num">' + nf1.format(pct) + "%</td>" +
        '<td><div class="meter"><div class="meter-track"><div class="meter-fill" style="width:' + pct + '%"></div></div></div></td></tr>';
    }).join("");
  }

  function renderZoneDetail() {
    var box = $("zone-detail");
    var z = ZONES.filter(function (x) { return x.id === st.zoneOpen; })[0];
    if (!z) { box.hidden = true; box.innerHTML = ""; return; }
    var s = S();
    var lostMap = {}; s.lost.forEach(function (x) { lostMap[x[0]] = x[1]; });
    var za = sorted(st.alarms.filter(function (a) { return a.zone === z.id; }));
    box.hidden = false;
    box.innerHTML = '<h3 id="zd-h">' + z.name + " zone</h3>" +
      '<p class="zd-sub"><span class="num">' + nf.format(z.mw) + "</span>&nbsp;MW, " + Math.round(z.mw / LOAD * 100) + "% of system load. Interties: " + z.ties + ".</p>" +
      "<ul>" + z.subs.map(function (n) {
        return "<li><span>" + n + " substation</span>" + (lostMap[n] ? lostChip(lostMap[n]) : "<span>Reporting</span>") + "</li>";
      }).join("") + "</ul>" +
      (za.length ? '<ul aria-label="Alarms in ' + z.name + ' zone">' + za.slice(0, 6).map(function (a) {
        return '<li><span class="name">' + mark(a.sev, !!a.ack) + SEV[a.sev] + ": " + esc(a.src) + "</span>" +
          '<button type="button" class="link-btn" data-goto="' + a.id + '">Open alarm</button></li>';
      }).join("") + (za.length > 6 ? "<li><span>and " + (za.length - 6) + " more in the alarm list</span></li>" : "") + "</ul>"
        : '<p class="zd-sub" style="margin-top:8px">No active alarms in this zone.</p>');
  }

  $("zones").addEventListener("click", function (e) {
    var b = e.target.closest(".zone-btn"); if (!b) return;
    st.zoneOpen = st.zoneOpen === b.dataset.zone ? null : b.dataset.zone;
    renderPanels();
    var nb = document.querySelector('.zone-btn[data-zone="' + b.dataset.zone + '"]'); if (nb) nb.focus();
  });
  $("zone-detail").addEventListener("click", function (e) {
    var b = e.target.closest("[data-goto]"); if (!b) return;
    var id = b.dataset.goto;
    if (!visible().some(function (a) { return a.id === id; })) setFilter("all", false);
    renderList(false);
    select(id, true);
  });

  /* ---------- Render all, scenarios, simulation ---------- */
  function renderAll(keepFocus) {
    renderCounts();
    updateStrip();
    renderList(keepFocus);
    renderPanels();
  }

  function loadScenario(name) {
    st.scen = name;
    st.alarms = SCEN[name].alarms();
    st.selected = null; st.zoneOpen = null;
    setFilter("all", false);
    renderAll(false);
  }

  $("scenario").addEventListener("change", function () { loadScenario(this.value); announce("Scenario changed: " + this.options[this.selectedIndex].text); });
  $("reset").addEventListener("click", function () {
    var keepSel = st.selected;
    st.alarms = SCEN[st.scen].alarms();
    st.selected = keepSel;
    renderAll(false);
    announce("Acknowledgements reset.");
  });
  $("pause").addEventListener("click", function () {
    st.paused = !st.paused;
    this.setAttribute("aria-pressed", String(st.paused));
    this.textContent = st.paused ? "Resume simulation" : "Pause simulation";
  });

  function tick() {
    if (st.paused) return;
    now += 1;
    $("clock").textContent = hms(now);
    if (now % 3 === 0) { st.freqIdx = (st.freqIdx + 1) % FREQ.length; st.freqTime = now; }
    updateStrip();
    renderLive();
  }

  buildStrip();
  loadScenario("shift");
  setInterval(tick, 1000);

  // Test hook for the prototype's own checks: ?t=HH:MM:SS sets the clock, ?paused pauses.
  var q = new URLSearchParams(location.search);
  if (q.get("t")) { now = secs(q.get("t")); $("clock").textContent = hms(now); renderPanels(); }
  if (q.has("paused")) $("pause").click();
})();
