import { icon } from './icons.js';
import { createDemoData, toneOf, initials } from './data.js';

// Six places, chosen by the owner, that never move. All Apps is fixed below them.
export const LABELS = {
  phone: 'Phone', messages: 'Messages', camera: 'Camera', photos: 'Photos',
  navigation: 'Navigation', weather: 'Weather', games: 'Games', music: 'Music', calendar: 'Calendar',
};
export const DEFAULT_PLACES = ['phone', 'messages', 'camera', 'photos', 'navigation', 'weather'];
export const PLACES = DEFAULT_PLACES.map((id) => ({ id, label: LABELS[id] }));

const STUBS = {
  navigation: 'In the full concept, Navigation starts with places you’ve saved, like Home and Work.',
  weather: 'In the full concept, Weather shows today and the next few days in plain words and large numbers.',
  apps: 'In the full concept, All Apps lists everything else in alphabetical order.',
};

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const digits = (s) => String(s).replace(/\D/g, '');
const badgeText = (n) => (n > 99 ? '99+' : String(n));

function formatDial(d) {
  if (d.length <= 3) return d;
  if (d.length <= 7) return `${d.slice(0, 3)}-${d.slice(3)}`;
  if (d.length <= 10) return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
  return d;
}

function clock(t) {
  const s = Math.floor(t / 1000);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let uid = 0;

export class Phone {
  /**
   * @param {HTMLElement} screen  element that becomes the phone screen
   * @param {object} opts
   *   interactive: boolean  real controls, or an inert illustration
   *   data:        shared sample data (defaults to the demo set)
   *   label:       accessible description when used as an illustration
   *   initial:     starting state, e.g. { view: 'phone' }
   *   onEvent:     callback(name, detail) for things the page may track
   */
  constructor(screen, opts = {}) {
    this.el = screen;
    this.id = `ph${++uid}`;
    this.interactive = !!opts.interactive;
    this.places = (opts.places || DEFAULT_PLACES).map((id) => ({ id, label: LABELS[id] }));
    this.fixedBadges = opts.badges || null;
    this.data = opts.data || createDemoData();
    this.onEvent = opts.onEvent || (() => {});
    this.state = this.defaults();
    this.state.view = 'home';
    this.timers = new Set();
    this.build(opts.label);
    if (opts.initial) this.go(opts.initial, { instant: true });
  }

  defaults() {
    return {
      view: 'home',
      phone: { tab: 'favorites', sub: null, dial: '', dialHint: false, query: '' },
      messages: { sub: null, thread: null, query: '' },
      camera: { mode: 'photo', facing: 'rear', recording: false, recStart: 0, viewing: false },
      photos: { tab: 'shared', sub: null, who: null, source: null, index: 0 },
      call: null,
    };
  }

  contact(id) { return this.data.contacts.find((c) => c.id === id); }
  get missed() { return this.data.calls.filter((c) => c.type === 'missed' && !c.seen).length; }
  get unread() { return this.data.threads.reduce((n, t) => n + t.unread, 0); }
  get unseen() { return (this.data.photos || []).filter((p) => p.isNew).length; }

  /* ---------- structure ---------- */

  build(label) {
    const el = this.el;
    el.classList.add('ph');
    if (!this.interactive) {
      el.setAttribute('role', 'img');
      el.setAttribute('aria-label', label || 'Friendly Phone home screen');
      el.inert = true;
    } else {
      el.setAttribute('role', 'region');
      el.setAttribute('aria-label', label || 'Friendly Phone, interactive demo');
    }

    const tiles = this.places.map((p) => `
      <li><button type="button" class="ph-tile" data-act="open" data-dest="${p.id}" style="--c: var(--c-${p.id})">
        <span class="ph-tile__label">${p.label}</span>
        <span class="ph-disc">${icon(p.id)}<span class="ph-badge" data-badge="${p.id}" hidden></span></span>
      </button></li>`).join('');

    el.innerHTML = `
      <div class="ph-status" aria-hidden="true">
        <span class="ph-status__time" data-clock="short"></span>
        <span class="ph-status__right">Concept
          <svg viewBox="0 0 18 12" class="ph-signal"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
          <svg viewBox="0 0 27 13" class="ph-battery"><rect x="0.75" y="0.75" width="22.5" height="11.5" rx="3.5" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".5"/><rect x="2.6" y="2.6" width="18.8" height="7.8" rx="2"/><path d="M25 4.5v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".5"/></svg>
        </span>
      </div>
      <div class="ph-home">
        <div class="ph-clock">
          <p class="ph-clock__time" data-clock="short"></p>
          <p class="ph-clock__date" data-clock="date"></p>
        </div>
        <ul class="ph-grid" aria-label="Home">${tiles}</ul>
        <button type="button" class="ph-allapps" data-act="open" data-dest="apps">${icon('apps')}<span>All Apps</span></button>
      </div>
      <section class="ph-sheet" aria-labelledby="${this.id}-title" data-view=""></section>
      <div class="ph-flash" aria-hidden="true"></div>
      <p class="ph-toast" role="status" aria-live="polite"></p>
      <div class="ph-indicator" aria-hidden="true"></div>`;

    this.home = el.querySelector('.ph-home');
    this.sheet = el.querySelector('.ph-sheet');
    this.toastEl = el.querySelector('.ph-toast');
    this.flashEl = el.querySelector('.ph-flash');
    this.sheet.inert = true;

    // A photo whose real file is missing is replaced by its generated stand-in.
    el.addEventListener('error', (e) => {
      const t = e.target;
      if (t.dataset && t.dataset.scene && !t.dataset.fell) {
        MISSING.add(t.dataset.real);
        t.dataset.fell = '1';
        t.src = sceneURL(t.dataset.scene);
      }
    }, true);

    this.tick();
    this.clockTimer = setInterval(() => this.tick(), 20000);
    this.updateBadges();

    // Keep text proportional to the screen without breaking user text size:
    // 1em inside the phone = (screen width / 390) x the user's rem.
    new ResizeObserver(([e]) => {
      const w = e.contentBoxSize?.[0]?.inlineSize || e.contentRect.width;
      el.style.setProperty('--k', (w / 390).toFixed(4));
    }).observe(el);

    if (this.interactive) {
      el.addEventListener('click', (e) => this.onClick(e));
      el.addEventListener('input', (e) => this.onInput(e));
      el.addEventListener('keydown', (e) => this.onKey(e));
      el.addEventListener('submit', (e) => { e.preventDefault(); this.send(); });
    }
  }

  tick() {
    const now = new Date();
    const short = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(now).replace(/\s?[AP]M$/i, '');
    const date = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(now);
    this.el.querySelectorAll('[data-clock="short"]').forEach((n) => { n.textContent = short; });
    this.el.querySelectorAll('[data-clock="date"]').forEach((n) => { n.textContent = date; });
  }

  updateBadges() {
    const fixed = this.fixedBadges || {};
    const counts = {
      phone: [fixed.phone ?? this.missed, 'missed call', 'missed calls'],
      messages: [fixed.messages ?? this.unread, 'unread message', 'unread messages'],
      photos: [fixed.photos ?? this.unseen, 'new photo', 'new photos'],
    };
    for (const [dest, [n, one, many]] of Object.entries(counts)) {
      const b = this.el.querySelector(`[data-badge="${dest}"]`);
      if (!b) continue;
      const tile = b.closest('button');
      const label = LABELS[dest];
      b.hidden = n === 0;
      b.textContent = badgeText(n);
      if (n) tile.setAttribute('aria-label', `${label}, ${n} ${n === 1 ? one : many}`);
      else tile.removeAttribute('aria-label');
    }
  }

  /* ---------- navigation ---------- */

  // Drive the phone from outside (marketing illustrations) or inside.
  go(next, { instant = false } = {}) {
    // A newer destination always wins over a sheet still waiting to open.
    clearTimeout(this.pendingOpen);
    if (next.view === 'home') return this.close({ instant });
    const sameView = this.state.view === next.view;
    if (!sameView) {
      const fresh = this.defaults();
      Object.assign(this.state, { phone: fresh.phone, messages: fresh.messages, camera: fresh.camera, photos: fresh.photos });
    }
    if (next.phone) Object.assign(this.state.phone, next.phone);
    if (next.messages) Object.assign(this.state.messages, next.messages);
    if (next.camera) Object.assign(this.state.camera, next.camera);
    if (next.photos) Object.assign(this.state.photos, next.photos);
    if (sameView) return this.render();
    if (this.state.view !== 'home') {
      // Switching places: the current one slides away, then the next slides in.
      this.close({ instant });
      this.pendingOpen = setTimeout(() => this.open(next.view, null, { instant, keep: true }), instant || reduceMotion() ? 0 : 360);
      return;
    }
    this.open(next.view, null, { instant, keep: true });
  }

  open(dest, origin, { instant = false, keep = false } = {}) {
    // Reopening from Home always resets to the designated default.
    if (!keep) {
      const fresh = this.defaults();
      Object.assign(this.state, { phone: fresh.phone, messages: fresh.messages, camera: fresh.camera, photos: fresh.photos });
    }
    this.state.view = dest;
    this.origin = origin;
    this.sheet.dataset.view = dest;
    this.el.dataset.view = dest;
    this.render({ enter: false });
    if (instant) this.el.classList.add('ph--instant');
    this.sheet.inert = false;
    this.home.inert = true;
    void this.sheet.offsetWidth;
    this.sheet.classList.add('is-open');
    this.el.classList.add('has-sheet');
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => this.el.classList.remove('ph--instant')));
    if (this.interactive) this.focusTitle();
    if (dest === 'camera') this.afterCameraRender();
    this.onEvent('open', { dest });
  }

  close({ instant = false } = {}) {
    if (this.state.view === 'home') return;
    this.endCall(false);
    this.stopRecording(false);
    this.state.view = 'home';
    this.el.dataset.view = 'home';
    if (instant) this.el.classList.add('ph--instant');
    this.sheet.classList.remove('is-open');
    this.el.classList.remove('has-sheet');
    this.sheet.inert = true;
    this.home.inert = false;
    const done = () => {
      if (this.state.view === 'home') { this.sheet.innerHTML = ''; this.sheet.dataset.view = ''; }
    };
    if (instant || reduceMotion()) { done(); } else { setTimeout(done, 340); }
    if (instant) requestAnimationFrame(() => requestAnimationFrame(() => this.el.classList.remove('ph--instant')));
    this.onEvent('close');
    if (this.interactive && this.origin) this.origin.focus();
    else if (this.interactive) this.el.querySelector(`.ph-tile`)?.focus();
  }

  focusTitle() {
    requestAnimationFrame(() => this.sheet.querySelector('.ph-bar__title')?.focus({ preventScroll: true }));
  }

  reset() {
    this.endCall(false);
    this.stopRecording(false);
    this.data = createDemoData();
    this.lastPhoto = null;
    this.close({ instant: true });
    this.state = this.defaults();
    this.updateBadges();
  }

  /* ---------- rendering ---------- */

  // restore: false when the caller places focus itself (Back returns to an origin).
  render({ enter = true, focus = false, restore = true } = {}) {
    if (this.state.view === 'home') return;
    // Preserve focus and caret across re-renders.
    const active = document.activeElement;
    const key = this.sheet.contains(active) ? active.dataset.key : null;
    const sel = key && 'selectionStart' in active ? [active.selectionStart, active.selectionEnd] : null;

    const v = this.state.view;
    const html = v === 'phone' ? this.viewPhone()
      : v === 'messages' ? this.viewMessages()
      : v === 'camera' ? this.viewCamera()
      : v === 'photos' ? this.viewPhotos()
      : this.viewStub(v);
    this.sheet.innerHTML = html;
    if (enter && !reduceMotion()) this.sheet.querySelector('.ph-view')?.classList.add('ph-view--enter');

    // A new screen announces itself through its title; otherwise keep focus
    // where it was, and never let it fall back to the page body.
    const again = key && this.sheet.querySelector(`[data-key="${key}"]`);
    if (focus && this.interactive) this.focusTitle();
    else if (again) { again.focus({ preventScroll: true }); if (sel) again.setSelectionRange(...sel); }
    else if (key && restore && this.interactive) this.focusTitle();

    const log = this.sheet.querySelector('.ph-thread');
    if (log) log.scrollTop = log.scrollHeight;
    if (v === 'camera') this.afterCameraRender();
  }

  bar({ title, back = false, color }) {
    return `
      <header class="ph-bar">
        <button type="button" class="ph-bar__btn" data-act="${back ? 'back' : 'home'}" data-key="bar-${back ? 'back' : 'home'}">
          ${icon('back')}<span>${back ? 'Back' : 'Home'}</span>
        </button>
        <h2 class="ph-bar__title" id="${this.id}-title" tabindex="-1">${color ? `<span class="ph-dot" style="--c: var(--c-${color})">${icon(color)}</span>` : ''}<span>${esc(title)}</span></h2>
        <span aria-hidden="true"></span>
      </header>`;
  }

  photo(c, size = '') {
    const [a, b] = toneOf(c);
    const img = c.photo ? `<img src="${esc(c.photo)}" alt="" loading="lazy" decoding="async" onerror="this.remove()">` : '';
    const inner = `<span>${initials(c.name)}</span>${img}`;
    return `<span class="ph-photo ${size}" style="--t1:${a};--t2:${b}" aria-hidden="true">${inner}</span>`;
  }

  /* Phone */

  viewPhone() {
    const s = this.state.phone;
    if (this.state.call) return this.viewCall();
    if (s.sub === 'keypad') return this.viewKeypad();

    const tabs = [['favorites', 'Favorites'], ['recent', 'Recent'], ['all', 'All']];
    let panel = '';
    if (s.tab === 'favorites') {
      const favs = this.data.contacts.filter((c) => c.favorite);
      panel = `<ul class="ph-favs" aria-label="Favorite people">${favs.map((c) => `
        <li><button type="button" class="ph-fav" data-act="call" data-who="${c.id}" data-key="fav-${c.id}">
          ${this.photo(c, 'ph-photo--card')}
          <span class="ph-fav__name">${esc(c.name)}</span>
          <span class="ph-fav__call">${icon('phone')}Call</span>
        </button></li>`).join('')}</ul>`;
    } else if (s.tab === 'recent') {
      panel = this.data.calls.length ? `<ul class="ph-list" aria-label="Recent calls">${this.data.calls.map((call) => {
        const c = this.contact(call.who) || { name: call.number || 'Unknown', tone: 'slate' };
        const kind = { missed: 'Missed', incoming: 'Incoming', outgoing: 'Outgoing' }[call.type];
        return `<li><button type="button" class="ph-row ${call.type === 'missed' ? 'is-missed' : ''}" data-act="call" data-who="${call.who || ''}" data-number="${esc(call.number || '')}" data-key="rec-${call.id}">
          ${this.photo(c)}
          <span class="ph-row__main"><span class="ph-row__name">${esc(c.name)}</span>
          <span class="ph-row__sub">${icon(call.type, 'ic ic--sm')}${kind}</span></span>
          <span class="ph-row__meta">${esc(call.when)}</span>
        </button></li>`;
      }).join('')}</ul>` : `<p class="ph-empty">No calls yet. Calls you make and receive will show here.</p>`;
    } else {
      panel = `
        <div class="ph-search">
          <label class="ph-sr" for="${this.id}-q">Search name or number</label>
          ${icon('search')}
          <input id="${this.id}-q" type="search" inputmode="search" autocomplete="off" placeholder="Search name or number" value="${esc(s.query)}" data-input="contacts" data-key="q-contacts">
        </div>
        <div class="ph-results" data-results="contacts">${this.contactResults()}</div>`;
    }

    return `<div class="ph-view">
      ${this.bar({ title: 'Phone', color: 'phone' })}
      <div class="ph-body" id="${this.id}-panel" role="tabpanel" aria-labelledby="${this.id}-tab-${s.tab}" tabindex="-1">${panel}</div>
      <div class="ph-foot">
        <button type="button" class="ph-action" style="--c: var(--c-phone)" data-act="dial" data-key="dial">${icon('keypad')}Dial a number</button>
        <div class="ph-tabs" role="tablist" aria-label="Phone">${tabs.map(([id, label]) => `
          <button type="button" role="tab" class="ph-tab" id="${this.id}-tab-${id}" aria-selected="${s.tab === id}" aria-controls="${this.id}-panel" tabindex="${s.tab === id ? 0 : -1}" data-act="tab" data-tab="${id}" data-key="tab-${id}">${label}</button>`).join('')}
        </div>
      </div>
    </div>`;
  }

  contactResults() {
    const q = this.state.phone.query.trim().toLowerCase();
    const qd = digits(q);
    const list = [...this.data.contacts].sort((a, b) => a.name.localeCompare(b.name)).filter((c) => !q
      || c.name.toLowerCase().includes(q)
      || (c.full || '').toLowerCase().includes(q)
      || (c.nickname || '').toLowerCase().includes(q)
      || (qd && digits(c.number).includes(qd)));
    if (!list.length) {
      return `<p class="ph-empty">No one matches “${esc(this.state.phone.query.trim())}”. Check the spelling, or dial the number below.</p>`;
    }
    return `<ul class="ph-list" aria-label="Contacts">${list.map((c) => `
      <li><button type="button" class="ph-row" data-act="call" data-who="${c.id}" data-key="all-${c.id}">
        ${this.photo(c)}
        <span class="ph-row__main"><span class="ph-row__name">${esc(c.name)}</span><span class="ph-row__sub">${esc(c.number)}</span></span>
        <span class="ph-row__go">${icon('phone', 'ic ic--sm')}<span class="ph-sr">Call</span></span>
      </button></li>`).join('')}</ul>`;
  }

  viewKeypad() {
    const s = this.state.phone;
    const keys = [['1', ''], ['2', 'ABC'], ['3', 'DEF'], ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'], ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'], ['*', ''], ['0', '+'], ['#', '']];
    return `<div class="ph-view">
      ${this.bar({ title: 'Dial a number', back: true })}
      <div class="ph-body ph-body--keypad">
        <output class="ph-dial" data-dial aria-live="polite" aria-label="Number">${s.dial ? formatDial(s.dial) : '<span class="ph-dial__ph">Enter a number</span>'}</output>
        <p class="ph-hint" data-dial-hint ${s.dialHint ? '' : 'hidden'}>Type a number first, then press Call.</p>
        <div class="ph-keys">${keys.map(([k, l]) => `
          <button type="button" class="ph-key" data-act="key" data-k="${k}" data-key="k${k}" aria-label="${k === '*' ? 'Star' : k === '#' ? 'Pound' : k}"><span class="ph-key__d" aria-hidden="true">${k}</span>${l ? `<span class="ph-key__l" aria-hidden="true">${l}</span>` : ''}</button>`).join('')}
        </div>
      </div>
      <div class="ph-foot ph-foot--keypad">
        <button type="button" class="ph-ghost" data-act="del" data-key="del">${icon('backspace')}Delete</button>
        <button type="button" class="ph-action ph-action--call" style="--c: var(--c-phone)" data-act="dialcall" data-key="dialcall">${icon('phone')}Call</button>
      </div>
    </div>`;
  }

  viewCall() {
    const call = this.state.call;
    const c = this.contact(call.who) || { name: call.number, tone: 'slate' };
    const status = call.status === 'calling' ? 'Calling…' : clock(Date.now() - call.start);
    return `<div class="ph-view ph-call">
      <header class="ph-bar ph-bar--plain"><span></span><h2 class="ph-bar__title" id="${this.id}-title" tabindex="-1">Call</h2><span></span></header>
      <div class="ph-call__who">
        ${this.photo(c, 'ph-photo--xl')}
        <p class="ph-call__name">${esc(c.name)}</p>
        <p class="ph-call__status" data-call-status>${status}</p>
        <p class="ph-call__note">Demo call. Nothing is dialed.</p>
      </div>
      <div class="ph-call__ctrls">
        <button type="button" class="ph-round" aria-pressed="${!!call.mute}" data-act="mute" data-key="mute">${icon('mute')}<span>Mute</span></button>
        <button type="button" class="ph-round" aria-pressed="${!!call.speaker}" data-act="speaker" data-key="speaker">${icon('speaker')}<span>Speaker</span></button>
      </div>
      <div class="ph-foot">
        <button type="button" class="ph-action ph-action--end" data-act="endcall" data-key="endcall">${icon('end')}End call</button>
      </div>
    </div>`;
  }

  /* Messages */

  viewMessages() {
    const s = this.state.messages;
    if (s.sub === 'thread') return this.viewThread();
    if (s.sub === 'compose') return this.viewCompose();
    const rows = this.data.threads.map((t) => {
      const c = this.contact(t.who);
      const last = t.messages[t.messages.length - 1];
      const preview = t.draft ? `Draft: ${esc(t.draft)}`
        : last ? `${last.me ? 'You: ' : ''}${esc(last.text)}`
        : 'No messages yet';
      return `<li><button type="button" class="ph-row ph-row--msg ${t.unread ? 'is-unread' : ''}" data-act="thread" data-who="${t.who}" data-key="th-${t.who}">
        ${this.photo(c)}
        <span class="ph-row__main"><span class="ph-row__name">${esc(c.name)}</span>
        <span class="ph-row__sub">${preview}</span></span>
        <span class="ph-row__meta">${esc(t.when)}${t.unread ? `<span class="ph-count">${badgeText(t.unread)}<span class="ph-sr"> unread</span></span>` : ''}</span>
      </button></li>`;
    }).join('');
    return `<div class="ph-view">
      ${this.bar({ title: 'Messages', color: 'messages' })}
      <div class="ph-body">${rows ? `<ul class="ph-list" aria-label="Conversations">${rows}</ul>` : '<p class="ph-empty">No messages yet. Press New message to write to someone.</p>'}</div>
      <div class="ph-foot">
        <button type="button" class="ph-action" style="--c: var(--c-messages)" data-act="compose" data-key="compose">${icon('plus')}New message</button>
      </div>
    </div>`;
  }

  viewThread() {
    const t = this.data.threads.find((x) => x.who === this.state.messages.thread);
    const c = this.contact(t.who);
    const bubbles = t.messages.length
      ? t.messages.map((m) => `<li class="ph-bubble ${m.me ? 'is-me' : ''}"><span class="ph-sr">${m.me ? 'You' : esc(c.name)}: </span>${esc(m.text)}</li>`).join('')
      : `<li class="ph-empty">Write your first message to ${esc(c.name)} below.</li>`;
    return `<div class="ph-view">
      ${this.bar({ title: c.name, back: true })}
      <ol class="ph-body ph-thread" aria-label="Messages with ${esc(c.name)}">${bubbles}</ol>
      <form class="ph-compose" data-act-submit="send">
        <label class="ph-sr" for="${this.id}-msg">Message to ${esc(c.name)}</label>
        <textarea id="${this.id}-msg" rows="1" placeholder="Message" data-input="draft" data-key="draft">${esc(t.draft || '')}</textarea>
        <button type="submit" class="ph-send" data-key="send">${icon('send')}<span>Send</span></button>
      </form>
    </div>`;
  }

  viewCompose() {
    return `<div class="ph-view">
      ${this.bar({ title: 'New message', back: true })}
      <div class="ph-search">
        <label class="ph-sr" for="${this.id}-to">To: name or number</label>
        <span class="ph-search__to" aria-hidden="true">To</span>
        <input id="${this.id}-to" type="search" autocomplete="off" placeholder="Name or number" value="${esc(this.state.messages.query)}" data-input="recipients" data-key="q-to">
      </div>
      <div class="ph-body ph-results" data-results="recipients">${this.recipientResults()}</div>
    </div>`;
  }

  recipientResults() {
    const q = this.state.messages.query.trim().toLowerCase();
    const qd = digits(q);
    const match = (c) => !q || c.name.toLowerCase().includes(q) || (c.nickname || '').toLowerCase().includes(q) || (qd && digits(c.number).includes(qd));
    const sorted = [...this.data.contacts].sort((a, b) => a.name.localeCompare(b.name));
    const favs = sorted.filter((c) => c.favorite && match(c));
    const rest = sorted.filter((c) => !c.favorite && match(c));
    const row = (c) => `<li><button type="button" class="ph-row" data-act="pick" data-who="${c.id}" data-key="to-${c.id}">${this.photo(c)}<span class="ph-row__main"><span class="ph-row__name">${esc(c.name)}</span></span></button></li>`;
    if (!favs.length && !rest.length) return `<p class="ph-empty">No one matches “${esc(this.state.messages.query.trim())}”.</p>`;
    return `${favs.length ? `<h3 class="ph-group">Favorites</h3><ul class="ph-list">${favs.map(row).join('')}</ul>` : ''}
      ${rest.length ? `<h3 class="ph-group">All contacts</h3><ul class="ph-list">${rest.map(row).join('')}</ul>` : ''}`;
  }

  /* Camera */

  viewCamera() {
    const s = this.state.camera;
    if (s.viewing && this.lastPhoto) {
      return `<div class="ph-view ph-cam">
        ${this.bar({ title: 'Last photo', back: true })}
        <div class="ph-cam__viewer"><img src="${this.lastPhoto.src}" alt="Your last ${this.lastPhoto.kind}, taken with the ${this.lastPhoto.facing} camera in this demo"></div>
        <p class="ph-cam__saved">${icon('check', 'ic ic--sm')}Saved to Photos</p>
      </div>`;
    }
    const video = s.mode === 'video';
    const shutterLabel = video ? (s.recording ? 'Stop recording' : 'Start recording') : 'Take photo';
    return `<div class="ph-view ph-cam ${video ? 'is-video' : ''} ${s.recording ? 'is-recording' : ''}">
      ${this.bar({ title: 'Camera', color: 'camera' })}
      <div class="ph-cam__finder">
        <canvas aria-hidden="true"></canvas>
        <span class="ph-cam__tag">${s.facing === 'rear' ? 'Back camera' : 'Front camera'} (simulated)</span>
        <span class="ph-cam__rec" ${s.recording ? '' : 'hidden'}><span class="ph-cam__recdot" aria-hidden="true"></span>Recording <span data-rec>${clock(s.recording ? Date.now() - s.recStart : 0)}</span></span>
      </div>
      <div class="ph-seg" role="radiogroup" aria-label="Camera mode">
        <button type="button" role="radio" aria-checked="${!video}" tabindex="${video ? -1 : 0}" class="ph-seg__opt" data-act="mode" data-mode="photo" data-key="m-photo" ${s.recording ? 'disabled' : ''}>Photo</button>
        <button type="button" role="radio" aria-checked="${video}" tabindex="${video ? 0 : -1}" class="ph-seg__opt" data-act="mode" data-mode="video" data-key="m-video" ${s.recording ? 'disabled' : ''}>Video</button>
      </div>
      <div class="ph-cam__ctrls">
        <button type="button" class="ph-cam__side" data-act="lastphoto" data-key="last" ${this.lastPhoto ? '' : 'disabled'}>
          <span class="ph-cam__thumb">${this.lastPhoto ? `<img src="${this.lastPhoto.src}" alt="">` : ''}</span><span>Last photo</span>
        </button>
        <button type="button" class="ph-shutter ${video ? 'ph-shutter--video' : ''}" data-act="shutter" data-key="shutter" aria-label="${shutterLabel}"><span aria-hidden="true"></span></button>
        <button type="button" class="ph-cam__side" data-act="flip" data-key="flip" ${s.recording ? 'disabled' : ''}>
          <span class="ph-cam__flip">${icon('flip')}</span><span>Flip</span>
        </button>
      </div>
    </div>`;
  }

  afterCameraRender() {
    const canvas = this.sheet.querySelector('.ph-cam__finder canvas');
    if (!canvas) return;
    requestAnimationFrame(() => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      drawScene(canvas.getContext('2d'), canvas.width, canvas.height, this.state.camera.facing, this.shots || 0);
    });
  }

  /* Photos: what family sends comes first, sorted by who sent it */

  pic(p, alt = '') {
    const src = p.scene && MISSING.has(p.src) ? sceneURL(p.scene) : p.src;
    const fallback = p.scene ? ` data-scene="${p.scene}" data-real="${esc(p.src)}"` : '';
    return `<img class="ph-pic" src="${esc(src)}" alt="${esc(alt)}" decoding="async"${fallback}>`;
  }

  photosFrom(who) { return this.data.photos.filter((p) => p.from === who); }
  listFor(source) { return source === 'mine' ? this.photosFrom(null) : this.photosFrom(source); }

  viewPhotos() {
    const s = this.state.photos;
    if (s.sub === 'viewer') return this.viewPhoto();
    if (s.sub === 'album') return this.viewAlbum();
    const tabs = [['shared', 'Shared with me'], ['mine', 'My photos']];
    let panel;
    if (s.tab === 'shared') {
      const senders = [...new Set(this.data.photos.filter((p) => p.from).map((p) => p.from))];
      panel = senders.length ? `<ul class="ph-senders" aria-label="Shared with me, by person">${senders.map((who) => {
        const c = this.contact(who);
        const list = this.photosFrom(who);
        const fresh = list.filter((p) => p.isNew).length;
        return `<li><button type="button" class="ph-sender" data-act="album" data-who="${who}" data-key="al-${who}">
          <span class="ph-sender__head">${this.photo(c)}
            <span class="ph-sender__text"><span class="ph-sender__name">From ${esc(c.name)}</span>
            <span class="ph-sender__count">${list.length} ${list.length === 1 ? 'photo' : 'photos'}</span></span>
            ${fresh ? `<span class="ph-new">${fresh} new</span>` : ''}
          </span>
          <span class="ph-sender__strip">${list.slice(0, 3).map((p) => this.pic(p)).join('')}</span>
        </button></li>`;
      }).join('')}</ul>` : '<p class="ph-empty">When your family sends you photos, they’ll appear here, sorted by who sent them.</p>';
    } else {
      const mine = this.photosFrom(null);
      panel = mine.length ? this.photoGrid(mine, 'mine') : '<p class="ph-empty">Photos you take with Camera will appear here.</p>';
    }
    return `<div class="ph-view">
      ${this.bar({ title: 'Photos', color: 'photos' })}
      <div class="ph-body" id="${this.id}-ppanel" role="tabpanel" aria-labelledby="${this.id}-ptab-${s.tab}" tabindex="-1">${panel}</div>
      <div class="ph-foot">
        <div class="ph-tabs ph-tabs--2" role="tablist" aria-label="Photos">${tabs.map(([id, label]) => `
          <button type="button" role="tab" class="ph-tab" id="${this.id}-ptab-${id}" aria-selected="${s.tab === id}" aria-controls="${this.id}-ppanel" tabindex="${s.tab === id ? 0 : -1}" data-act="ptab" data-tab="${id}" data-key="ptab-${id}">${label}</button>`).join('')}
        </div>
      </div>
    </div>`;
  }

  photoGrid(list, source) {
    return `<ul class="ph-photos">${list.map((p, i) => `
      <li><button type="button" class="ph-thumb" data-act="photo" data-i="${i}" data-source="${source}" data-key="p-${p.id}">
        ${this.pic(p)}
        <span class="ph-thumb__title">${esc(p.title)}</span>
        <span class="ph-thumb__when">${esc(p.when)}</span>
        ${p.isNew ? '<span class="ph-new ph-new--on">New</span>' : ''}
      </button></li>`).join('')}</ul>`;
  }

  viewAlbum() {
    const c = this.contact(this.state.photos.who);
    return `<div class="ph-view">
      ${this.bar({ title: `From ${c.name}`, back: true })}
      <div class="ph-body">${this.photoGrid(this.photosFrom(c.id), c.id)}</div>
    </div>`;
  }

  viewPhoto() {
    const s = this.state.photos;
    const list = this.listFor(s.source);
    const p = list[s.index];
    const c = p.from && this.contact(p.from);
    return `<div class="ph-view">
      ${this.bar({ title: c ? `From ${c.name}` : 'My photos', back: true })}
      <div class="ph-body ph-viewer">
        <div class="ph-viewer__frame">${this.pic(p, p.title)}</div>
        <p class="ph-viewer__title">${esc(p.title)}</p>
        <p class="ph-viewer__when">${esc(p.when)}</p>
        <div class="ph-viewer__nav">
          <button type="button" class="ph-ghost" data-act="prev" data-key="prev" ${s.index === 0 ? 'disabled' : ''}>${icon('back')}Previous</button>
          <span class="ph-viewer__count">${s.index + 1} of ${list.length}</span>
          <button type="button" class="ph-ghost ph-ghost--next" data-act="next" data-key="next" ${s.index === list.length - 1 ? 'disabled' : ''}>Next${icon('back')}</button>
        </div>
      </div>
      <div class="ph-foot">
        <button type="button" class="ph-action" style="--c: var(--c-messages)" data-act="share" data-key="share">${icon('send')}Send in a message</button>
      </div>
    </div>`;
  }

  /* Stubs for places outside this round */

  viewStub(dest) {
    const label = dest === 'apps' ? 'All Apps' : LABELS[dest];
    const color = dest === 'apps' ? null : dest;
    return `<div class="ph-view">
      ${this.bar({ title: label, color })}
      <div class="ph-body ph-stub">
        <span class="ph-disc ph-disc--xl" style="--c: var(--c-${dest === 'apps' ? 'ink' : dest})">${icon(dest)}</span>
        <p class="ph-stub__title">${label} isn’t part of this demo</p>
        <p class="ph-stub__text">${STUBS[dest]} This demo covers Phone, Messages and Camera.</p>
      </div>
      <div class="ph-foot"><button type="button" class="ph-action ph-action--plain" data-act="home" data-key="stub-home">${icon('back')}Back to Home</button></div>
    </div>`;
  }

  /* ---------- interaction ---------- */

  onClick(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn || !this.el.contains(btn) || btn.disabled) return;
    const d = btn.dataset;
    switch (d.act) {
      case 'open': this.open(d.dest, btn); break;
      case 'home': this.close(); break;
      case 'back': this.back(); break;
      case 'tab': this.setTab(d.tab); break;
      case 'call': this.startCall(d.who || null, d.number || null); break;
      case 'dial': Object.assign(this.state.phone, { sub: 'keypad', dial: '', dialHint: false }); this.render({ focus: true }); break;
      case 'key': this.pressKey(d.k); break;
      case 'del': this.state.phone.dial = this.state.phone.dial.slice(0, -1); this.updateDial(); break;
      case 'dialcall':
        if (!this.state.phone.dial) { this.state.phone.dialHint = true; this.updateDial(); }
        else this.startCall(null, formatDial(this.state.phone.dial));
        break;
      case 'mute': case 'speaker':
        this.state.call[d.act] = !this.state.call[d.act];
        btn.setAttribute('aria-pressed', this.state.call[d.act]);
        break;
      case 'endcall': this.endCall(true); break;
      case 'thread': this.openThread(d.who); break;
      case 'compose': Object.assign(this.state.messages, { sub: 'compose', query: '' }); this.render({ focus: true }); break;
      case 'pick': this.pickRecipient(d.who); break;
      case 'mode': this.state.camera.mode = d.mode; this.render(); this.sheet.querySelector(`[data-key="m-${d.mode}"]`)?.focus(); break;
      case 'flip': this.state.camera.facing = this.state.camera.facing === 'rear' ? 'front' : 'rear'; this.render({ enter: false }); this.sheet.querySelector('[data-key="flip"]')?.focus(); break;
      case 'shutter': this.shutter(); break;
      case 'ptab':
        this.state.photos.tab = d.tab;
        this.render({ enter: false });
        this.sheet.querySelector(`[data-tab="${d.tab}"]`)?.focus();
        break;
      case 'album': {
        Object.assign(this.state.photos, { sub: 'album', who: d.who });
        this.render({ focus: true });
        // Opening a person's photos counts as seeing them (their previews were
        // already on the card): the badge clears now, the album still marks New.
        this.photosFrom(d.who).forEach((p) => { p.isNew = false; });
        this.updateBadges();
        this.onEvent('album', { who: d.who });
        break;
      }
      case 'photo':
        Object.assign(this.state.photos, { sub: 'viewer', source: d.source, index: Number(d.i) });
        this.render({ focus: true });
        break;
      case 'prev': case 'next': {
        const s = this.state.photos;
        const n = this.listFor(s.source).length;
        s.index = Math.max(0, Math.min(n - 1, s.index + (d.act === 'next' ? 1 : -1)));
        this.render({ enter: false });
        const keep = this.sheet.querySelector(`[data-key="${d.act}"]`);
        (keep && !keep.disabled ? keep : this.sheet.querySelector(`[data-key="${d.act === 'next' ? 'prev' : 'next'}"]`))?.focus();
        break;
      }
      case 'share':
        this.toast('Sending photos isn’t part of this demo');
        this.onEvent('share');
        break;
      case 'lastphoto': this.state.camera.viewing = true; this.render({ focus: true }); break;
      default: break;
    }
  }

  onInput(e) {
    const t = e.target;
    if (t.dataset.input === 'contacts') {
      this.state.phone.query = t.value;
      this.sheet.querySelector('[data-results="contacts"]').innerHTML = this.contactResults();
    } else if (t.dataset.input === 'recipients') {
      this.state.messages.query = t.value;
      this.sheet.querySelector('[data-results="recipients"]').innerHTML = this.recipientResults();
    } else if (t.dataset.input === 'draft') {
      const th = this.data.threads.find((x) => x.who === this.state.messages.thread);
      if (th) th.draft = t.value;
    }
  }

  onKey(e) {
    if (e.key === 'Escape' && this.state.view !== 'home') {
      e.preventDefault();
      if (this.state.call) return;
      const s = this.state;
      if (s.phone.sub || s.messages.sub || s.camera.viewing || s.photos.sub) this.back();
      else this.close();
      return;
    }
    // Tabs: arrow keys move between them.
    if (e.target.matches('.ph-tab') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      const photos = this.state.view === 'photos';
      const order = photos ? ['shared', 'mine'] : ['favorites', 'recent', 'all'];
      const i = order.indexOf(photos ? this.state.photos.tab : this.state.phone.tab);
      const next = order[(i + (e.key === 'ArrowRight' ? 1 : order.length - 1)) % order.length];
      if (photos) { this.state.photos.tab = next; this.render({ enter: false }); } else this.setTab(next);
      this.sheet.querySelector(`[data-tab="${next}"]`)?.focus();
      e.preventDefault();
    }
    // Photo and Video behave as one radio group: arrow keys switch.
    if (e.target.matches('.ph-seg__opt') && /^Arrow(Left|Right|Up|Down)$/.test(e.key) && !this.state.camera.recording) {
      const next = this.state.camera.mode === 'photo' ? 'video' : 'photo';
      this.state.camera.mode = next;
      this.render({ enter: false });
      this.sheet.querySelector(`[data-key="m-${next}"]`)?.focus();
      e.preventDefault();
    }
    if (e.key === 'Enter' && !e.shiftKey && e.target.dataset.input === 'draft') {
      e.preventDefault();
      this.send();
    }
    // Keypad accepts typed digits too.
    if (this.state.phone.sub === 'keypad' && !this.state.call && /^[0-9*#]$/.test(e.key) && !e.target.matches('input, textarea')) {
      this.pressKey(e.key);
    }
  }

  back() {
    const s = this.state;
    if (s.view === 'phone') { s.phone.sub = null; this.render({ focus: true }); }
    else if (s.view === 'messages') {
      const from = s.messages.sub;
      s.messages.sub = null;
      this.render({ restore: false });
      const target = from === 'thread' && s.messages.thread ? this.sheet.querySelector(`[data-key="th-${s.messages.thread}"]`) : this.sheet.querySelector('[data-key="compose"]');
      if (this.interactive) (target || this.sheet.querySelector('.ph-bar__title'))?.focus();
    } else if (s.view === 'camera') { s.camera.viewing = false; this.render({ restore: false }); this.sheet.querySelector('[data-key="last"]')?.focus(); }
    else if (s.view === 'photos') {
      const p = s.photos;
      const list = p.sub === 'viewer' ? this.listFor(p.source) : null;
      const from = p.sub;
      if (from === 'viewer') {
        if (p.source === 'mine') { p.sub = null; p.tab = 'mine'; } else p.sub = 'album';
      } else p.sub = null;
      this.render({ restore: false });
      const target = from === 'viewer' ? this.sheet.querySelector(`[data-key="p-${list[p.index].id}"]`) : this.sheet.querySelector(`[data-key="al-${p.who}"]`);
      if (this.interactive) (target || this.sheet.querySelector('.ph-bar__title'))?.focus();
    }
  }

  setTab(tab) {
    this.state.phone.tab = tab;
    if (tab === 'recent') {
      // Reviewing Recent clears the missed-call count.
      this.data.calls.forEach((c) => { c.seen = true; });
      this.updateBadges();
      this.onEvent('recent');
    }
    this.render({ enter: false });
    if (this.interactive) this.sheet.querySelector(`[data-tab="${tab}"]`)?.focus();
  }

  pressKey(k) {
    const s = this.state.phone;
    if (s.dial.length >= 15) return;
    s.dial += k;
    s.dialHint = false;
    this.updateDial();
  }

  updateDial() {
    const s = this.state.phone;
    const out = this.sheet.querySelector('[data-dial]');
    if (out) out.innerHTML = s.dial ? formatDial(s.dial) : '<span class="ph-dial__ph">Enter a number</span>';
    const hint = this.sheet.querySelector('[data-dial-hint]');
    if (hint) hint.hidden = !s.dialHint;
  }

  startCall(who, number) {
    const c = who && this.contact(who);
    this.state.call = { who, number: c ? c.number : number, status: 'calling', start: 0 };
    this.render({ focus: true });
    this.announce(`Calling ${c ? c.name : number}. This is a demo call.`);
    const t = setTimeout(() => {
      if (!this.state.call) return;
      Object.assign(this.state.call, { status: 'connected', start: Date.now() });
      this.updateCallClock();
      this.callTimer = setInterval(() => this.updateCallClock(), 1000);
    }, 1800);
    this.timers.add(t);
    this.onEvent('call', { who });
  }

  updateCallClock() {
    const n = this.sheet.querySelector('[data-call-status]');
    if (n && this.state.call?.status === 'connected') n.textContent = clock(Date.now() - this.state.call.start);
  }

  endCall(rerender) {
    if (!this.state.call) return;
    clearInterval(this.callTimer);
    this.timers.forEach(clearTimeout);
    this.timers.clear();
    const { who, number } = this.state.call;
    this.data.calls.unshift({ id: `c${Date.now()}`, who, number, type: 'outgoing', when: 'Just now', seen: true });
    this.state.call = null;
    this.state.phone.sub = null;
    if (rerender) { this.render({ focus: true }); this.announce('Call ended.'); }
  }

  openThread(who) {
    const t = this.data.threads.find((x) => x.who === who);
    // Reading a conversation clears only that conversation's count.
    if (t.unread) { t.unread = 0; this.updateBadges(); this.onEvent('read', { who }); }
    Object.assign(this.state.messages, { sub: 'thread', thread: who });
    this.render({ focus: true });
  }

  pickRecipient(who) {
    let t = this.data.threads.find((x) => x.who === who);
    if (!t) {
      t = { who, unread: 0, when: 'Now', messages: [] };
      this.data.threads.unshift(t);
    }
    this.openThread(who);
    requestAnimationFrame(() => this.sheet.querySelector('[data-key="draft"]')?.focus());
  }

  send() {
    const field = this.sheet.querySelector('[data-key="draft"]');
    const t = this.data.threads.find((x) => x.who === this.state.messages.thread);
    const text = field.value.trim();
    if (!text) { field.focus(); this.announce('Type a message first.'); return; }
    t.messages.push({ me: true, text });
    t.draft = '';
    t.when = 'Now';
    // Most recent conversation moves to the top of the list.
    this.data.threads = [t, ...this.data.threads.filter((x) => x !== t)];
    this.render({ enter: false });
    this.sheet.querySelector('[data-key="draft"]')?.focus();
    this.announce('Message sent in the demo.');
    this.onEvent('send', { who: t.who });
  }

  shutter() {
    const s = this.state.camera;
    if (s.mode === 'video') {
      if (s.recording) return this.stopRecording(true);
      s.recording = true;
      s.recStart = Date.now();
      this.render({ enter: false });
      this.sheet.querySelector('[data-key="shutter"]')?.focus();
      this.announce('Recording started.');
      this.recTimer = setInterval(() => {
        const n = this.sheet.querySelector('[data-rec]');
        if (n) n.textContent = clock(Date.now() - s.recStart);
      }, 1000);
      return;
    }
    this.capture('photo');
  }

  stopRecording(save) {
    const s = this.state.camera;
    if (!s.recording) return;
    clearInterval(this.recTimer);
    s.recording = false;
    if (save) this.capture('video');
  }

  capture(kind) {
    const canvas = this.sheet.querySelector('.ph-cam__finder canvas');
    if (!canvas) return;
    const thumb = document.createElement('canvas');
    thumb.width = 360;
    thumb.height = Math.round(360 * canvas.height / canvas.width);
    thumb.getContext('2d').drawImage(canvas, 0, 0, thumb.width, thumb.height);
    this.lastPhoto = { src: thumb.toDataURL('image/jpeg', 0.82), kind, facing: this.state.camera.facing === 'rear' ? 'back' : 'front' };
    this.shots = (this.shots || 0) + 1;
    this.data.photos.unshift({ id: `cap${Date.now()}`, from: null, title: kind === 'photo' ? 'Photo you took' : 'Video you took', when: 'Just now', src: this.lastPhoto.src });
    if (kind === 'photo') {
      this.flashEl.classList.remove('is-on');
      void this.flashEl.offsetWidth;
      this.flashEl.classList.add('is-on');
    }
    this.render({ enter: false });
    this.sheet.querySelector('[data-key="shutter"]')?.focus();
    this.toast(kind === 'photo' ? 'Photo saved to Photos' : 'Video saved to Photos');
    this.onEvent('capture', { kind });
  }

  toast(msg) {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('is-on');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastEl.classList.remove('is-on'), 2600);
  }

  announce(msg) {
    // Same polite region as the toast, without showing a visible toast.
    this.toastEl.classList.remove('is-on');
    this.toastEl.textContent = msg;
  }
}

/* A generated scene for the simulated viewfinder: soft, out-of-focus light. */
function drawScene(ctx, w, h, facing, seed) {
  let x = (seed + (facing === 'rear' ? 7 : 31)) * 9301 + 49297;
  const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const rear = facing === 'rear';
  const g = ctx.createLinearGradient(0, 0, 0, h);
  if (rear) {
    g.addColorStop(0, '#F5D8A6'); g.addColorStop(0.45, '#E7A86C'); g.addColorStop(0.62, '#7C8A55'); g.addColorStop(1, '#22331F');
  } else {
    g.addColorStop(0, '#4A3529'); g.addColorStop(0.6, '#2B1F19'); g.addColorStop(1, '#17110E');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Low sun or lamp.
  const sx = w * (rear ? 0.68 : 0.24), sy = h * (rear ? 0.36 : 0.3);
  const sun = ctx.createRadialGradient(sx, sy, 0, sx, sy, w * 0.75);
  sun.addColorStop(0, rear ? 'rgba(255,244,214,.95)' : 'rgba(255,196,120,.75)');
  sun.addColorStop(0.25, rear ? 'rgba(255,214,150,.35)' : 'rgba(255,160,80,.22)');
  sun.addColorStop(1, 'rgba(255,200,140,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, w, h);

  ctx.globalCompositeOperation = 'lighter';
  const n = 46;
  for (let i = 0; i < n; i++) {
    const r = w * (0.025 + rnd() * 0.09);
    const cx = rnd() * w;
    const cy = rear ? h * (0.08 + rnd() * 0.62) : h * (0.05 + rnd() * 0.85);
    const warm = rnd();
    const col = rear
      ? (cy > h * 0.55 ? `rgba(${150 + warm * 60},${190 + warm * 40},${110},` : `rgba(255,${200 + warm * 50},${140 + warm * 80},`)
      : `rgba(255,${150 + warm * 70},${70 + warm * 60},`;
    const b = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    const a = 0.12 + rnd() * 0.22;
    b.addColorStop(0, `${col}${a})`);
    b.addColorStop(0.82, `${col}${a * 0.85})`);
    b.addColorStop(1, `${col}0)`);
    ctx.fillStyle = b;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';

  // A soft foreground shape gives the frame a subject and depth.
  ctx.fillStyle = rear ? 'rgba(24,40,22,.55)' : 'rgba(10,7,5,.45)';
  ctx.beginPath();
  if (rear) {
    ctx.moveTo(0, h * 0.78);
    ctx.bezierCurveTo(w * 0.3, h * 0.7, w * 0.6, h * 0.86, w, h * 0.74);
    ctx.lineTo(w, h); ctx.lineTo(0, h);
  } else {
    ctx.ellipse(w * 0.5, h * 1.02, w * 0.46, h * 0.3, 0, 0, Math.PI * 2);
  }
  ctx.fill();
}


/* Generated stand-ins for family photos, used until real images are added. */
const MISSING = new Set();
const SCENE_CACHE = new Map();
const SCENES = {
  cake: { bg: ['#4A2C1E', '#24150E'], sun: [0.5, 0.56, 0.55, 'rgba(255,190,110,.75)'], ground: [0.74, '#6B4430'], bokeh: ['255,206,140', '255,170,100'], n: 30 },
  candles: { bg: ['#2E1A12', '#120A07'], sun: [0.5, 0.46, 0.4, 'rgba(255,214,150,.9)'], ground: [0.7, '#4A2A1C'], bokeh: ['255,220,150', '255,180,110'], n: 42, small: true },
  bike: { bg: ['#D4EAF7', '#9CCBEA', '#86B86B', '#4E7F3A'], sun: [0.78, 0.2, 0.45, 'rgba(255,250,220,.85)'], ground: [0.64, '#5E8F45'], bokeh: ['190,230,150', '255,250,210'], n: 14 },
  steps: { bg: ['#F2DCC0', '#D9B48E', '#A67B5B'], sun: [0.2, 0.3, 0.75, 'rgba(255,242,214,.8)'], ground: [0.76, '#8A6248'], bokeh: ['255,236,200'], n: 8 },
  park: { bg: ['#E2F0F7', '#B7DDEA', '#86B86B', '#3F6E35'], sun: [0.3, 0.16, 0.4, 'rgba(255,252,230,.85)'], ground: [0.6, '#6CA052'], bokeh: ['170,220,130', '120,180,90'], n: 22 },
  grad: { bg: ['#8ACBF2', '#4A98DC', '#2A6BB8'], sun: [0.72, 0.22, 0.45, 'rgba(255,255,240,.8)'], bokeh: ['255,214,90', '255,255,255', '255,120,150', '120,220,200'], n: 46, small: true },
  lake: { bg: ['#FCE3C0', '#F4B98A', '#6E9CC2', '#2D5A87'], sun: [0.6, 0.42, 0.4, 'rgba(255,236,190,.95)'], ground: [0.56, '#3C6F9C', true], bokeh: ['255,240,200'], n: 12 },
  roses: { bg: ['#4A7A42', '#1F3A1F'], bokeh: ['240,110,150', '255,160,180', '210,60,100', '150,200,120'], n: 34 },
  sunset: { bg: ['#2C2A5A', '#B4527A', '#F49A5C', '#FFD08A'], sun: [0.5, 0.72, 0.38, 'rgba(255,224,150,.95)'], ground: [0.82, '#2A1F33'], bokeh: ['255,200,140'], n: 10 },
  tomatoes: { bg: ['#5F8F45', '#2F5A2A'], bokeh: ['220,50,40', '240,90,60', '140,190,90'], n: 22, big: true },
};

function sceneURL(name) {
  if (SCENE_CACHE.has(name)) return SCENE_CACHE.get(name);
  const c = document.createElement('canvas');
  c.width = 480; c.height = 480;
  drawPhoto(c.getContext('2d'), 480, 480, SCENES[name] || SCENES.park, name);
  const url = c.toDataURL('image/jpeg', 0.8);
  SCENE_CACHE.set(name, url);
  return url;
}

function drawPhoto(ctx, w, h, s, name) {
  let x = [...name].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7);
  const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
  const g = ctx.createLinearGradient(0, 0, 0, h);
  s.bg.forEach((col, i) => g.addColorStop(i / (s.bg.length - 1), col));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  if (s.sun) {
    const [sx, sy, sr, col] = s.sun;
    const r = ctx.createRadialGradient(sx * w, sy * h, 0, sx * w, sy * h, sr * w);
    r.addColorStop(0, col);
    r.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = r;
    ctx.fillRect(0, 0, w, h);
  }
  if (s.ground) {
    const [gy, col, flat] = s.ground;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, gy * h);
    if (flat) ctx.lineTo(w, gy * h);
    else ctx.bezierCurveTo(w * 0.35, gy * h - h * 0.06, w * 0.65, gy * h + h * 0.05, w, gy * h - h * 0.02);
    ctx.lineTo(w, h); ctx.lineTo(0, h);
    ctx.fill();
  }
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < s.n; i++) {
    const r = w * (s.small ? 0.012 + rnd() * 0.035 : s.big ? 0.05 + rnd() * 0.08 : 0.025 + rnd() * 0.07);
    const cx = rnd() * w, cy = rnd() * h;
    const col = s.bokeh[Math.floor(rnd() * s.bokeh.length)];
    const a = 0.18 + rnd() * 0.3;
    const b = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    b.addColorStop(0, `rgba(${col},${a})`);
    b.addColorStop(0.8, `rgba(${col},${a * 0.8})`);
    b.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = b;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
}
