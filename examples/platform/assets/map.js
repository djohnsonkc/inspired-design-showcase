/* Tidewell system map.
   One data model draws the map in two layouts (wide: data flows left to right;
   narrow: data flows top to bottom), runs the flow animation, and drives the
   explanation panel. Parts are real buttons; the drawing itself is hidden from
   assistive tech because the panel and the Docs section carry the same content. */
(function () {
  'use strict';

  var SVGNS = 'http://www.w3.org/2000/svg';

  var ORDER = ['ingest', 'store', 'transform', 'catalog', 'govern', 'serve'];

  var PARTS = {
    ingest:    { name: 'Ingest',    does: 'Brings data in from databases, files, event streams and SaaS apps.' },
    store:     { name: 'Store',     does: 'Keeps raw and modeled data in open table formats.' },
    transform: { name: 'Transform', does: 'Turns raw data into tested, versioned models using SQL or Python.' },
    catalog:   { name: 'Catalog',   does: 'Records every dataset, its owner, its schema and its lineage.' },
    govern:    { name: 'Govern',    does: 'Applies access policies, masking and retention, using what Catalog knows.' },
    serve:     { name: 'Serve',     does: 'Delivers data to dashboards, notebooks, applications and machine learning features through SQL and APIs.' }
  };
  var OUTSIDE = { sources: 'Your sources', uses: 'Your tools' };

  /* Positions in abstract units: a runs along the flow of data, c across it
     (c = -1 control plane, 0 data plane, 1 below the data plane). */
  var NODES = {
    sources:   { a: -0.05, c: 0, place: true },
    ingest:    { a: 1,   c: 0 },
    store:     { a: 2.2, c: 0 },
    serve:     { a: 3.4, c: 0 },
    uses:      { a: 4.45, c: 0, place: true },
    catalog:   { a: 1.6, c: -1 },
    govern:    { a: 2.8, c: -1 },
    transform: { a: 2.2, c: 1 }
  };

  var KIND_WORD = { data: 'data', meta: 'record about data', policy: 'policy' };

  var EDGES = [
    { id: 'src-ing', from: 'sources', to: 'ingest', kind: 'data', label: 'source records',
      pts: [[-0.05, 0], [1, 0]],
      why: 'Ingest brings data in from databases, files, event streams and SaaS apps.' },
    { id: 'ing-sto', from: 'ingest', to: 'store', kind: 'data', label: 'raw data',
      pts: [[1, 0], [2.2, 0]], at: { wide: [0, 0.6], narrow: [0, 0.6, -9, 0, 'end'] }, halo: true,
      why: 'Everything Ingest brings in lands in Store as raw data, in open table formats.' },
    { id: 'sto-tra', from: 'store', to: 'transform', kind: 'data', label: 'raw tables',
      pts: [[2.12, 0], [2.12, 1]], at: { wide: [0, 0.5, -9, 0, 'end'], narrow: [0, 0.5, 0, -27] },
      why: 'Transform reads raw tables from Store to build models.' },
    { id: 'tra-sto', from: 'transform', to: 'store', kind: 'data', label: 'tested models',
      pts: [[2.28, 1], [2.28, 0]], at: { wide: [0, 0.5, 9, 0, 'start'], narrow: [0, 0.5, 0, 26] },
      why: 'Transform writes its tested, versioned models back to Store, next to the raw data they came from.' },
    { id: 'sto-ser', from: 'store', to: 'serve', kind: 'data', label: 'tables',
      pts: [[2.2, 0], [3.4, 0]], at: { narrow: [0, 0.5, -9, 0, 'end'] },
      why: 'Serve reads tables from Store, so every tool downstream reads the same data.' },
    { id: 'ser-use', from: 'serve', to: 'uses', kind: 'data', label: 'SQL and APIs',
      pts: [[3.4, 0], [4.45, 0]],
      why: 'Serve delivers data to dashboards, notebooks, applications and machine learning features through SQL and APIs.' },
    { id: 'ing-cat', from: 'ingest', to: 'catalog', kind: 'meta', label: 'new datasets',
      pts: [[1, 0], [1, -1], [1.6, -1]],
      why: 'Catalog records each dataset Ingest brings in, with its schema.' },
    { id: 'sto-cat', from: 'store', to: 'catalog', kind: 'meta', label: 'tables, schemas',
      pts: [[2.1, 0], [2.1, 'jogA'], [1.7, 'jogA'], [1.7, -1]], at: { wide: [1, 0.5, 6, -13], narrow: [1, 0.5, -8, -10, 'end'] }, narrowLabel: 'tables,\nschemas',
      why: 'Catalog records every table in Store, its owner and its schema.' },
    { id: 'tra-cat', from: 'transform', to: 'catalog', kind: 'meta', label: 'lineage',
      pts: [[2.2, 1], [1.42, 1], [1.42, -1]], at: { wide: [1, 0.8, -9, 0, 'end'], narrow: [1, 0.2, 0, -12] },
      why: 'Each model Transform builds tells Catalog what it was built from. That is its lineage.' },
    { id: 'cat-gov', from: 'catalog', to: 'govern', kind: 'meta', label: 'owners, lineage',
      pts: [[1.6, -1], [2.8, -1]], at: { narrow: [0, 0.5, -9, 0, 'end'] }, narrowLabel: 'owners,\nlineage',
      why: 'Govern uses what Catalog knows (owners, schemas and lineage) to decide how each rule applies.' },
    { id: 'gov-sto', from: 'govern', to: 'store', kind: 'policy', label: 'access, retention',
      pts: [[2.7, -1], [2.7, 'jogB'], [2.3, 'jogB'], [2.3, 0]], at: { wide: [0, 0.5, -9, 0, 'end'], narrow: [0, 0, 34, -34, 'end'] }, narrowLabel: 'access,\nretention',
      why: 'Access policies and retention are applied in Store, where data is kept.' },
    { id: 'gov-ser', from: 'govern', to: 'serve', kind: 'policy', label: 'access, masking',
      pts: [[2.9, -1], [2.9, 'jogB'], [3.3, 'jogB'], [3.3, 0]], at: { wide: [0, 0.5, 9, 0, 'start'], narrow: [0, 0, 40, 36] }, narrowLabel: 'access,\nmasking',
      why: 'Access policies and masking are applied in Serve, where data is read.' }
  ];

  var LAYOUTS = {
    wide: {
      w: 1200, h: 500, r: 10,
      jog: { jogA: -0.56, jogB: -0.44 },
      map: function (a, c) { return [80 + a * 236, 255 + c * 160]; },
      part: [160, 70], place: [120, 150],
      band: { a0: 0.62, a1: 3.78, c0: -0.3, c1: 1.42 },
      labels: [
        { text: 'Control plane: what Tidewell records and enforces', x: 14, y: 36, cls: 'plane-label plane-label-control' },
        { text: 'Data plane: where data moves', x: 0, y: 0, cls: 'plane-label', bandCorner: true }
      ]
    },
    narrow: {
      w: 380, h: 660, r: 7,
      jog: { jogA: -0.56, jogB: -0.44 },
      map: function (a, c) { return [190 - c * 134, 44 + a * 130]; },
      part: [80, 48], place: [340, 56],
      band: { a0: 0.62, a1: 3.78, c0: -0.3, c1: 1.35 },
      labels: [
        { text: 'Control plane', x: 284, y: 136, cls: 'plane-label plane-label-control' },
        { text: 'Data plane', x: 8, y: 142, cls: 'plane-label' }
      ]
    }
  };

  /* ---------- elements ---------- */
  var mapEl = document.getElementById('map');
  if (!mapEl) return;
  var svg = mapEl.querySelector('.map-svg');
  var partButtons = {};
  Array.prototype.forEach.call(mapEl.querySelectorAll('.part'), function (b) { partButtons[b.dataset.part] = b; });
  var places = {};
  Array.prototype.forEach.call(mapEl.querySelectorAll('.place'), function (p) { places[p.dataset.node] = p; });
  var panel = document.getElementById('panel');
  var panelTitle = document.getElementById('panel-title');
  var panelBody = document.getElementById('panel-body');
  var panelKicker = document.getElementById('map-help');
  var statusEl = document.getElementById('map-status');
  var flowToggle = document.getElementById('flow-toggle');
  var overviewHTML = panelBody.innerHTML;
  var overviewTitle = panelTitle.textContent;
  var overviewKicker = panelKicker.textContent;

  var wideQuery = window.matchMedia('(min-width: 66.25rem)');
  var reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  var state = {
    layout: null,
    selected: null,
    playing: !reduceQuery.matches,
    userChoseFlow: false,
    visible: true,
    edgeEls: {},
    packets: []
  };

  /* ---------- geometry ---------- */
  function resolve(L, p) {
    var c = typeof p[1] === 'string' ? L.jog[p[1]] : p[1];
    return L.map(p[0], c);
  }

  function boxOf(L, id) {
    var n = NODES[id];
    var ctr = L.map(n.a, n.c);
    var size = n.place ? L.place : L.part;
    return { x: ctr[0] - size[0] / 2, y: ctr[1] - size[1] / 2, w: size[0], h: size[1], cx: ctr[0], cy: ctr[1] };
  }

  // Move a point that sits inside a box to the box edge, travelling in direction (dx, dy).
  function exitPoint(p, dir, b) {
    if (dir[0] > 0) return [b.x + b.w, p[1]];
    if (dir[0] < 0) return [b.x, p[1]];
    if (dir[1] > 0) return [p[0], b.y + b.h];
    return [p[0], b.y];
  }
  function entryPoint(p, dir, b) {
    if (dir[0] > 0) return [b.x, p[1]];
    if (dir[0] < 0) return [b.x + b.w, p[1]];
    if (dir[1] > 0) return [p[0], b.y];
    return [p[0], b.y + b.h];
  }
  function dirOf(p, q) {
    return [Math.sign(q[0] - p[0]), Math.sign(q[1] - p[1])];
  }

  function edgePoints(L, e) {
    var pts = e.pts.map(function (p) { return resolve(L, p); });
    var n = pts.length;
    var d0 = dirOf(pts[0], pts[1]);
    pts[0] = exitPoint(pts[0], d0, boxOf(L, e.from));
    var d1 = dirOf(pts[n - 2], pts[n - 1]);
    var end = entryPoint(pts[n - 1], d1, boxOf(L, e.to));
    var gap = 3; // room for the arrow tip
    pts[n - 1] = [end[0] - d1[0] * gap, end[1] - d1[1] * gap];
    return pts;
  }

  function roundedPath(pts, r) {
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (var i = 1; i < pts.length - 1; i++) {
      var p0 = pts[i - 1], p1 = pts[i], p2 = pts[i + 1];
      var l1 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      var l2 = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      var rr = Math.min(r, l1 / 2, l2 / 2);
      var a = [p1[0] - (p1[0] - p0[0]) / l1 * rr, p1[1] - (p1[1] - p0[1]) / l1 * rr];
      var b = [p1[0] + (p2[0] - p1[0]) / l2 * rr, p1[1] + (p2[1] - p1[1]) / l2 * rr];
      d += ' L' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' Q' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
    }
    var last = pts[pts.length - 1];
    return d + ' L' + last[0].toFixed(1) + ' ' + last[1].toFixed(1);
  }

  function labelPos(L, e, pts, layoutName) {
    var spec = e.at && e.at[layoutName];
    var seg, t, dx = null, dy = null, anchor = null;
    if (spec) { seg = spec[0]; t = spec[1]; dx = spec[2]; dy = spec[3]; anchor = spec[4]; }
    else {
      var best = 0, bl = -1;
      for (var i = 0; i < pts.length - 1; i++) {
        var l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
        if (l > bl) { bl = l; best = i; }
      }
      seg = best; t = 0.5;
    }
    var p = pts[seg], q = pts[seg + 1];
    var horizontal = Math.abs(q[1] - p[1]) < 0.5;
    if (dx == null) dx = horizontal ? 0 : 9;
    if (dy == null) dy = horizontal ? -13 : 0;
    if (!anchor) anchor = horizontal ? 'middle' : 'start';
    return [p[0] + (q[0] - p[0]) * t + dx, p[1] + (q[1] - p[1]) * t + dy, anchor];
  }

  function inBand(L, x, y) {
    var b = L.band;
    var p0 = L.map(b.a0, b.c0), p1 = L.map(b.a1, b.c1);
    var x0 = Math.min(p0[0], p1[0]), x1 = Math.max(p0[0], p1[0]);
    var y0 = Math.min(p0[1], p1[1]), y1 = Math.max(p0[1], p1[1]);
    return x >= x0 && x <= x1 && y >= y0 && y <= y1;
  }

  function el(name, attrs, parent) {
    var n = document.createElementNS(SVGNS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  /* ---------- drawing ---------- */
  function draw(layoutName) {
    var L = LAYOUTS[layoutName];
    state.layout = layoutName;
    mapEl.classList.toggle('is-narrow', layoutName === 'narrow');
    mapEl.style.aspectRatio = L.w + ' / ' + L.h;
    svg.setAttribute('viewBox', '0 0 ' + L.w + ' ' + L.h);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    var defs = el('defs', {}, svg);
    [['data', 'var(--channel)'], ['meta', 'var(--slate)'], ['policy', 'var(--magenta)'], ['dim', 'var(--dim)']].forEach(function (m) {
      var mk = el('marker', { id: 'arrow-' + m[0], viewBox: '0 0 10 10', refX: '9', refY: '5', markerWidth: '9', markerHeight: '9', markerUnits: 'userSpaceOnUse', orient: 'auto' }, defs);
      el('path', { d: 'M0.5 0.8 L9.5 5 L0.5 9.2 Z', style: 'fill:' + m[1] }, mk);
    });

    // The data plane: a shallow-water band with two depth contours.
    var b = L.band;
    var p0 = L.map(b.a0, b.c0), p1 = L.map(b.a1, b.c1);
    var bx = Math.min(p0[0], p1[0]), by = Math.min(p0[1], p1[1]);
    var bw = Math.abs(p1[0] - p0[0]), bh = Math.abs(p1[1] - p0[1]);
    var rr = layoutName === 'wide' ? 28 : 20;
    el('rect', { class: 'contour', x: bx - 12, y: by - 12, width: bw + 24, height: bh + 24, rx: rr + 12 }, svg);
    el('rect', { class: 'contour', x: bx - 6, y: by - 6, width: bw + 12, height: bh + 12, rx: rr + 6 }, svg);
    el('rect', { class: 'band', x: bx, y: by, width: bw, height: bh, rx: rr }, svg);

    L.labels.forEach(function (lb) {
      var x = lb.x, y = lb.y;
      if (lb.bandCorner) { x = bx + 16; y = by + bh - 14; }
      var t = el('text', { class: lb.cls, x: x, y: y }, svg);
      t.textContent = lb.text;
    });

    var gMeta = el('g', {}, svg), gData = el('g', {}, svg), gLabels = el('g', {}, svg), gPackets = el('g', {}, svg);
    state.edgeEls = {};
    state.packets = [];

    EDGES.forEach(function (e) {
      var pts = edgePoints(L, e);
      var d = roundedPath(pts, L.r);
      var g = el('g', { class: 'edge k-' + e.kind, 'data-edge': e.id }, e.kind === 'data' ? gData : gMeta);
      if (e.halo) el('path', { class: 'halo', d: d }, g);
      var line = el('path', { class: 'line', d: d, 'marker-end': 'url(#arrow-' + e.kind + ')' }, g);
      var lp = labelPos(L, e, pts, layoutName);
      var label = el('text', {
        class: 'edge-label ' + (inBand(L, lp[0], lp[1]) ? 'on-band' : 'on-paper'),
        x: lp[0].toFixed(1), y: lp[1].toFixed(1), 'text-anchor': lp[2], 'dominant-baseline': 'middle'
      }, gLabels);
      var lines = (layoutName === 'narrow' && e.narrowLabel ? e.narrowLabel : e.label).split('\n');
      lines.forEach(function (ln, i) {
        var ts = el('tspan', { x: lp[0].toFixed(1), dy: i === 0 ? (-(lines.length - 1) * 0.55) + 'em' : '1.1em' }, label);
        ts.textContent = ln;
      });
      state.edgeEls[e.id] = { g: g, line: line, label: label };

      var len = line.getTotalLength();
      var count = e.kind === 'data' ? Math.max(1, Math.round(len / 150)) : 1;
      var speed = e.kind === 'data' ? 56 : 34;
      for (var i = 0; i < count; i++) {
        var shape = e.kind === 'data'
          ? el('circle', { r: layoutName === 'wide' ? 4.5 : 4 }, gPackets)
          : el('rect', { width: 6, height: 6, x: -3, y: -3, transform: 'rotate(45)' }, gPackets);
        var wrap = el('g', { class: 'packet k-' + e.kind }, gPackets);
        wrap.appendChild(shape);
        state.packets.push({ edge: e.id, path: line, len: len, speed: speed, offset: (i / count) + (e.id.length % 5) * 0.13, node: wrap });
      }
    });

    // Position the HTML parts and places over the drawing.
    Object.keys(NODES).forEach(function (id) {
      var bx2 = boxOf(L, id);
      var node = NODES[id].place ? places[id] : partButtons[id];
      if (!node) return;
      node.style.left = (bx2.x / L.w * 100) + '%';
      node.style.top = (bx2.y / L.h * 100) + '%';
      node.style.width = (bx2.w / L.w * 100) + '%';
      node.style.height = (bx2.h / L.h * 100) + '%';
    });

    updateScale();
    applySelection(false);
    renderPackets(lastT);
  }

  function updateScale() {
    var L = LAYOUTS[state.layout];
    var s = mapEl.clientWidth / L.w;
    mapEl.style.setProperty('--s', s.toFixed(3));
  }

  /* ---------- flow animation ---------- */
  var lastT = 0, rafId = 0, startTime = null, elapsed = 0;

  function renderPackets(t) {
    state.packets.forEach(function (p) {
      var dist = ((t / 1000) * p.speed / p.len + p.offset) % 1;
      var pt = p.path.getPointAtLength(dist * p.len);
      p.node.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
    });
  }

  function frame(now) {
    if (startTime === null) startTime = now - elapsed;
    elapsed = now - startTime;
    lastT = elapsed;
    renderPackets(elapsed);
    rafId = requestAnimationFrame(frame);
  }

  function syncFlow() {
    var shouldRun = state.playing && state.visible && !document.hidden;
    mapEl.classList.toggle('is-still', !state.playing);
    flowToggle.textContent = state.playing ? 'Pause flow' : 'Play flow';
    if (shouldRun && !rafId) { startTime = null; rafId = requestAnimationFrame(frame); }
    if (!shouldRun && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
  }

  flowToggle.addEventListener('click', function () {
    state.playing = !state.playing;
    state.userChoseFlow = true;
    syncFlow();
  });
  reduceQuery.addEventListener('change', function () {
    if (!state.userChoseFlow) { state.playing = !reduceQuery.matches; syncFlow(); }
  });
  document.addEventListener('visibilitychange', syncFlow);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      state.visible = entries[0].isIntersecting;
      syncFlow();
    }).observe(mapEl);
  }

  /* ---------- selection ---------- */
  function connectionsOf(id) {
    return {
      inbound: EDGES.filter(function (e) { return e.to === id; }),
      outbound: EDGES.filter(function (e) { return e.from === id; })
    };
  }

  function applySelection() {
    var sel = state.selected;
    mapEl.classList.toggle('has-selection', !!sel);
    var linked = {};
    EDGES.forEach(function (e) {
      var on = sel && (e.from === sel || e.to === sel);
      var ref = state.edgeEls[e.id];
      if (!ref) return;
      ref.g.classList.toggle('is-on', !!on);
      ref.g.classList.toggle('is-off', !!sel && !on);
      ref.label.classList.toggle('is-on', !!on);
      ref.line.setAttribute('marker-end', 'url(#arrow-' + (sel && !on ? 'dim' : e.kind) + ')');
      if (on) { linked[e.from] = true; linked[e.to] = true; }
    });
    state.packets.forEach(function (p) {
      var e = EDGES.filter(function (x) { return x.id === p.edge; })[0];
      p.node.classList.toggle('is-off', !!sel && e.from !== sel && e.to !== sel);
    });
    ORDER.forEach(function (id) {
      var b = partButtons[id];
      b.setAttribute('aria-pressed', sel === id ? 'true' : 'false');
      b.classList.toggle('is-linked', !!sel && sel !== id && !!linked[id]);
      b.classList.toggle('is-far', !!sel && sel !== id && !linked[id]);
    });
  }

  function swatch(kind) {
    var cls = kind === 'data' ? 'key-data' : kind === 'meta' ? 'key-meta' : 'key-policy';
    return '<svg width="28" height="10" aria-hidden="true" focusable="false"><line x1="1" y1="5" x2="27" y2="5" class="' + cls + '"/></svg>';
  }

  function nameControl(id) {
    if (PARTS[id]) return '<button type="button" class="part-link" data-goto="' + id + '">' + PARTS[id].name + '</button>';
    return '<span class="outside-name">' + OUTSIDE[id] + '</span>';
  }

  function connItem(e, otherId) {
    return '<li class="conn">' + swatch(e.kind) +
      '<div class="conn-head">' + nameControl(otherId) + '<span class="conn-what">' + e.label + ' <span class="visually-hidden">(' + KIND_WORD[e.kind] + ')</span></span></div>' +
      '<p class="conn-why">' + e.why + '</p></li>';
  }

  function renderPanel(focusTarget) {
    var sel = state.selected;
    if (!sel) {
      panelKicker.textContent = overviewKicker;
      panelTitle.textContent = overviewTitle;
      panelBody.innerHTML = overviewHTML;
      bindOverview();
      return;
    }
    var part = PARTS[sel];
    var c = connectionsOf(sel);
    var idx = ORDER.indexOf(sel);
    var outHeading = sel === 'govern' ? 'Applies to' : 'Sends out';
    panelKicker.textContent = 'Part ' + (idx + 1) + ' of 6';
    panelTitle.textContent = part.name;
    var html = '<p class="panel-does">' + part.does + '</p><div class="panel-cols">';
    html += '<div class="panel-group"><h4>Takes in</h4><ul>' + c.inbound.map(function (e) { return connItem(e, e.from); }).join('') + '</ul></div>';
    html += '<div class="panel-group"><h4>' + outHeading + '</h4><ul>' + c.outbound.map(function (e) { return connItem(e, e.to); }).join('') + '</ul></div>';
    html += '</div><div class="panel-nav">';
    if (idx > 0) html += '<button type="button" class="button button-secondary" id="tour-prev">Previous: ' + PARTS[ORDER[idx - 1]].name + '</button>';
    if (idx < ORDER.length - 1) html += '<button type="button" class="button button-secondary" id="tour-next">Next: ' + PARTS[ORDER[idx + 1]].name + '</button>';
    html += '<button type="button" class="button button-quiet" id="tour-clear">Clear selection</button></div>';
    panelBody.innerHTML = html;

    var prev = document.getElementById('tour-prev');
    var next = document.getElementById('tour-next');
    if (prev) prev.addEventListener('click', function () { select(ORDER[idx - 1], 'tour-prev'); });
    if (next) next.addEventListener('click', function () { select(ORDER[idx + 1], 'tour-next'); });
    document.getElementById('tour-clear').addEventListener('click', function () {
      var was = state.selected;
      select(null);
      partButtons[was].focus();
    });
    Array.prototype.forEach.call(panelBody.querySelectorAll('[data-goto]'), function (b) {
      b.addEventListener('click', function () { select(b.dataset.goto, 'panel'); });
    });

    if (focusTarget) {
      var f = focusTarget === 'panel' ? panel : document.getElementById(focusTarget);
      if (!f) f = document.getElementById(focusTarget === 'tour-next' ? 'tour-prev' : 'tour-next') || panel;
      f.focus({ preventScroll: true });
    }
  }

  function bindOverview() {
    var start = document.getElementById('tour-start');
    if (start) start.addEventListener('click', function () { select('ingest', 'tour-next'); });
  }

  function select(id, focusTarget) {
    state.selected = id && PARTS[id] ? id : null;
    applySelection();
    renderPanel(focusTarget);
    if (state.selected) {
      var c = connectionsOf(state.selected);
      statusEl.textContent = PARTS[state.selected].name + ' selected: ' + c.inbound.length + ' connections in, ' + c.outbound.length + ' out. Details follow the map.';
    } else {
      statusEl.textContent = 'No part selected.';
    }
    try {
      var url = new URL(window.location.href);
      if (state.selected) url.searchParams.set('part', state.selected); else url.searchParams.delete('part');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (err) { /* file URLs or old browsers: selection still works */ }
  }

  ORDER.forEach(function (id) {
    partButtons[id].addEventListener('click', function () {
      select(state.selected === id ? null : id);
    });
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key !== 'Escape' || !state.selected) return;
    var t = ev.target;
    if (mapEl.contains(t) || panel.contains(t)) {
      var was = state.selected;
      select(null);
      partButtons[was].focus();
    }
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-show]'), function (b) {
    b.addEventListener('click', function () {
      var id = b.dataset.show;
      select(id);
      var smooth = !reduceQuery.matches;
      partButtons[id].focus({ preventScroll: true });
      mapEl.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
    });
  });

  /* ---------- demo form ---------- */
  var form = document.getElementById('demo-form');
  if (form) {
    var result = document.getElementById('form-result');
    var checks = [
      { id: 'f-name', test: function (v) { return v.trim() ? '' : 'Enter your name.'; } },
      { id: 'f-email', test: function (v) {
        if (!v.trim()) return 'Enter your work email.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@company.com.';
      } },
      { id: 'f-company', test: function (v) { return v.trim() ? '' : 'Enter your company name.'; } }
    ];
    function check(c) {
      var input = document.getElementById(c.id);
      var msg = c.test(input.value);
      var err = document.getElementById(c.id + '-error');
      err.textContent = msg;
      err.hidden = !msg;
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
      return !msg;
    }
    checks.forEach(function (c) {
      document.getElementById(c.id).addEventListener('input', function () {
        if (this.getAttribute('aria-invalid') === 'true') check(c);
      });
    });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      result.textContent = '';
      var firstBad = null;
      checks.forEach(function (c) { if (!check(c) && !firstBad) firstBad = c.id; });
      if (firstBad) { document.getElementById(firstBad).focus(); return; }
      result.textContent = 'Nothing was sent. Tidewell is a fictional product and this page is a design example, so there is no demo to book. On a real site, this is where you would see your booking confirmed.';
    });
  }

  /* ---------- start ---------- */
  function pickLayout() { return wideQuery.matches ? 'wide' : 'narrow'; }
  wideQuery.addEventListener('change', function () { draw(pickLayout()); });
  if ('ResizeObserver' in window) new ResizeObserver(updateScale).observe(mapEl);

  var initial = null;
  try { initial = new URL(window.location.href).searchParams.get('part'); } catch (err) { initial = null; }
  draw(pickLayout());
  if (initial && PARTS[initial]) { state.selected = initial; applySelection(); renderPanel(); }
  bindOverview();
  syncFlow();
})();
