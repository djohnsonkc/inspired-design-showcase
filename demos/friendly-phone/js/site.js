import { Phone } from './phone.js';
import { PERSONAS } from './data.js';
import { icon } from './icons.js';

const root = document.documentElement;
root.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => 1 - (1 - t) ** 3;
const $ = (s, el = document) => el.querySelector(s);

/* ---------- Sign icons and the year ---------- */

document.querySelectorAll('[data-icon]').forEach((n) => { n.innerHTML = icon(n.dataset.icon); });
document.querySelectorAll('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });

/* ---------- Phones: every illustration is the real component ---------- */

const phones = {};
document.querySelectorAll('[data-phone]').forEach((el) => {
  const kind = el.dataset.phone;
  const opts = { label: el.dataset.label };
  if (el.dataset.state) opts.initial = JSON.parse(el.dataset.state);
  if (kind === 'persona') Object.assign(opts, PERSONAS[el.dataset.persona]);
  if (kind === 'demo') {
    opts.interactive = true;
    opts.label = 'Friendly Phone, interactive demo';
    opts.onEvent = onDemoEvent;
  }
  if (kind === 'story') opts.label = 'Friendly Phone';
  (phones[kind] ||= []).push(new Phone(el, opts));
});
const demo = phones.demo[0];

/* ---------- Header: joins the dark hero, then turns to day ---------- */

const header = $('[data-header]');
const hero = $('[data-hero]');
const onScrollHeader = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 8);
  header.classList.toggle('is-dark', hero.getBoundingClientRect().bottom > header.getBoundingClientRect().bottom + 2);
};
addEventListener('scroll', onScrollHeader, { passive: true });
addEventListener('resize', onScrollHeader);
onScrollHeader();

/* ---------- Hero intro: the noise settles into six places ---------- */

const APP_COLORS = ['#E2574C', '#F2A541', '#4F9D69', '#3E7CB1', '#8A5CF6', '#D9488F', '#2BB3A3', '#6D7A8C', '#F06D3B', '#5B6CF0', '#A3B83A', '#C2457E'];
const SHAPES = ['50%', '18%', '50% 50% 10% 50%', '0', '50% 10%'];

function crowdHTML() {
  const badges = { 1: '3', 4: '12', 6: '1', 9: '99+', 13: '7', 17: '2', 20: '5' };
  let apps = '';
  for (let i = 0; i < 24; i++) {
    apps += `<span class="crowd__app" style="--a:${APP_COLORS[(i * 5) % APP_COLORS.length]};--r:${SHAPES[i % SHAPES.length]}">${badges[i] ? `<b>${badges[i]}</b>` : ''}</span>`;
  }
  return `<div class="crowd__banner"><i></i><span><b>Update installed</b>Some settings have moved.</span></div>${apps}`;
}

// Positions are relative to the phone: 50/50 is its center.
const NOISE = [
  { t: 'card', x: 4, y: 16, r: -4, title: 'Update available', body: 'Restart to finish installing.', a: '#3E7CB1' },
  { t: 'card', x: 96, y: 10, r: 3, title: 'Allow tracking?', body: 'This app would like to follow your activity.', a: '#8A5CF6' },
  { t: 'card', x: 100, y: 50, r: -2, title: 'Storage almost full', body: 'Manage your storage in Settings.', a: '#E2574C' },
  { t: 'card', x: 0, y: 58, r: 2, title: 'New look!', body: 'Swipe left to explore what’s changed.', a: '#2BB3A3' },
  { t: 'card', x: 92, y: 88, r: 4, title: 'Turn on suggestions?', body: 'Let us organize your apps for you.', a: '#F2A541' },
  { t: 'card', x: 8, y: 92, r: -3, title: 'Rate your experience', body: 'Tap a star. It only takes a minute.', a: '#D9488F' },
  { t: 'app', x: 28, y: 0, a: '#F06D3B', s: '18%' }, { t: 'app', x: 74, y: -2, a: '#5B6CF0' },
  { t: 'app', x: 112, y: 30, a: '#4F9D69', s: '0' }, { t: 'app', x: -10, y: 38, a: '#C2457E' },
  { t: 'app', x: 66, y: 102, a: '#A3B83A', s: '18%' }, { t: 'app', x: 34, y: 104, a: '#6D7A8C' },
  { t: 'app', x: 112, y: 72, a: '#E2574C', s: '50% 10%' }, { t: 'app', x: -12, y: 78, a: '#3E7CB1', s: '0' },
  { t: 'dot', x: 18, y: 32, v: '14' }, { t: 'dot', x: 84, y: 28, v: '3' }, { t: 'dot', x: 82, y: 70, v: '99+' }, { t: 'dot', x: 16, y: 74, v: '6' },
];

const noiseLayer = $('[data-noise]', hero);
const crowd = $('[data-crowd-layer]', hero);
const stage = $('[data-hero-stage]', hero);
const device = $('[data-hero-device]', hero);
const prelude = $('.hero__prelude', hero);
const main = $('.hero__main', hero);
const note = $('.hero__note', hero);
crowd.innerHTML = crowdHTML();

let introRunning = false;
let introRaf = 0;
let pieces = [];
let lift = 0;

function placeNoise() {
  const h = hero.getBoundingClientRect();
  const d = device.getBoundingClientRect();
  const p = prelude.getBoundingClientRect();
  const cx = d.left + d.width / 2 - h.left;
  const cy = d.top + d.height / 2 - h.top;
  const sx = Math.min(d.width * 0.9, h.width * 0.42);
  const sy = d.height * 0.52;
  const sideBySide = d.left > p.right;
  noiseLayer.innerHTML = NOISE.map((n) => {
    const style = `--rot:${n.r || 0}deg;--a:${n.a || ''};--r:${n.s || '50%'}`;
    if (n.t === 'card') return `<div class="noise noise--card" style="${style}"><i></i><span><b>${n.title}</b>${n.body}</span></div>`;
    if (n.t === 'app') return `<div class="noise noise--app" style="${style}"></div>`;
    return `<div class="noise noise--dot" style="${style}">${n.v}</div>`;
  }).join('');
  pieces = [...noiseLayer.children].map((el, i) => {
    const n = NOISE[i];
    const half = el.offsetWidth / 2;
    let x = cx + ((n.x - 50) / 50) * sx;
    let y = cy + ((n.y - 50) / 50) * sy;
    // Never cover the words people are reading.
    if (sideBySide) x = Math.max(x, p.right - h.left + half + 16);
    else y = Math.max(y, p.bottom - h.top + el.offsetHeight / 2 + 16);
    x = clamp(x, half + 8, h.width - half - 8);
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    const len = Math.hypot(x - cx, y - cy) || 1;
    return { el, dx: ((x - cx) / len) * 260, dy: ((y - cy) / len) * 200, rot: (n.r || 0) * 4, i };
  });
}

const tilesOf = () => [...demo.el.querySelectorAll('.ph-grid li, .ph-allapps')];
const seg = (t, a, b) => clamp((t - a) / (b - a));

function introFrame(t) {
  // 1. Noise arrives (0 to 0.8 s), holds, then leaves (1.35 to 2.15 s)
  pieces.forEach(({ el, dx, dy, rot, i }) => {
    const inn = ease(seg(t, 80 + i * 38, 330 + i * 38));
    const out = ease(seg(t, 1350 + (i % 6) * 40, 2050 + (i % 6) * 40));
    el.style.opacity = String(inn * (1 - out));
    el.style.transform = `translate(calc(-50% + ${dx * out}px), calc(-50% + ${dy * out}px)) rotate(calc(var(--rot) + ${rot * out}deg)) scale(${(0.85 + 0.15 * inn) * (1 - 0.2 * out)})`;
  });
  // 2. The crowded screen clears and the six places settle in order
  crowd.style.opacity = String(1 - ease(seg(t, 1350, 1700)));
  tilesOf().forEach((li, i) => {
    const s = ease(seg(t, 1500 + i * 55, 1950 + i * 55));
    li.style.opacity = String(s);
    li.style.transform = `translateY(${(1 - s) * 1.4}em) scale(${0.93 + 0.07 * s})`;
  });
  // 3. Words: the problem, then the answer
  const a = ease(seg(t, 0, 300)) * (1 - ease(seg(t, 1400, 1650)));
  prelude.style.opacity = String(a);
  prelude.style.transform = `translateY(${(1 - ease(seg(t, 0, 300))) * 12}px)`;
  // On narrow screens the phone stays up until the six places settle, then steps
  // down, and the headline arrives in the room it leaves.
  const late = lift ? LATE : 0;
  const m = ease(seg(t, 1650 + late, 2250 + late));
  main.style.opacity = String(m);
  main.style.transform = `translateY(${(1 - m) * 18}px)`;
  note.style.opacity = String(ease(seg(t, 2100 + late, 2500 + late)));
  // 4. First light: the sun comes up as the noise clears
  hero.style.setProperty('--dawn', (0.12 + 0.88 * ease(seg(t, 1250, 2450))).toFixed(3));
  // The phone arrives first
  const s = ease(seg(t, 0, 650));
  stage.style.opacity = String(s);
  stage.style.transform = `translateY(${(1 - s) * 28 - lift * (1 - ease(seg(t, 2300, 2900)))}px)`;
}

const INTRO_END = 2550;
const LATE = 800;

function finishIntro() {
  if (!introRunning) return;
  introRunning = false;
  cancelAnimationFrame(introRaf);
  noiseLayer.innerHTML = '';
  pieces = [];
  [crowd, prelude, main, note, stage, ...tilesOf()].forEach((el) => el.removeAttribute('style'));
  hero.style.removeProperty('--dawn');
  crowd.removeAttribute('style');
  root.classList.remove('intro');
  demo.el.inert = false;
  setTimeout(bounce, 250);
  setTimeout(nudge, 1150);
  ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((ev) => removeEventListener(ev, finishIntro, true));
}

function startIntro() {
  if (!root.classList.contains('intro')) return;
  if (reduce.matches) { root.classList.remove('intro'); return; }
  introRunning = true;
  demo.el.inert = true;
  // On narrow screens the phone waits below the copy, out of sight. For the intro it
  // stands just under the opening line, then steps down as the headline arrives.
  lift = wide.matches ? 0 : Math.max(0, device.getBoundingClientRect().top - prelude.getBoundingClientRect().bottom - 24);
  stage.style.transform = `translateY(${-lift}px)`;
  placeNoise();
  // Any input skips straight to the end: nobody waits on the show.
  ['keydown', 'pointerdown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, finishIntro, { capture: true, passive: true }));
  const t0 = performance.now();
  const tick = (now) => {
    if (!introRunning) return;
    const t = now - t0;
    introFrame(t);
    if (t >= INTRO_END + (lift ? LATE : 0)) finishIntro();
    else introRaf = requestAnimationFrame(tick);
  };
  introRaf = requestAnimationFrame(tick);
}

// Wait for fonts so the words and the noise are placed against the final layout.
(document.fonts?.ready || Promise.resolve()).then(startIntro);

/* ---------- The hero phone: rests at an angle, faces you in use ---------- */

let leaveTimer = 0;

function engage() {
  if (introRunning) return;
  clearTimeout(leaveTimer);
  hero.classList.remove('is-nudging');
  hero.classList.add('is-engaged');
}
function release() {
  clearTimeout(leaveTimer);
  leaveTimer = setTimeout(() => {
    if (!stage.matches(':hover') && !demo.el.contains(document.activeElement)) hero.classList.remove('is-engaged');
  }, 2200);
}
function startTrying() {
  if (hero.classList.contains('is-trying')) return;
  hero.classList.add('is-trying');
}

// Tell people the phone is real, in the words their input calls for.
const hintText = $('[data-hint-text]');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
const wide = matchMedia('(min-width: 60.01em)');
const setHint = () => {
  hintText.textContent = pointer.matches && wide.matches ? 'Move your pointer over the phone to try it.' : 'Tap the phone to try it.';
};
setHint();
pointer.addEventListener('change', setHint);
wide.addEventListener('change', setHint);

function bounce() {
  if (reduce.matches || hero.classList.contains('is-trying')) return;
  const cta = $('.hero__actions .btn--porch', hero);
  hero.classList.add('is-bouncing');
  cta.addEventListener('animationend', () => hero.classList.remove('is-bouncing'), { once: true });
}

function nudge() {
  if (reduce.matches || !wide.matches || hero.classList.contains('is-engaged')) return;
  hero.classList.add('is-nudging');
  device.addEventListener('animationend', () => hero.classList.remove('is-nudging'), { once: true });
}

stage.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') engage(); });
stage.addEventListener('pointerleave', release);
demo.el.addEventListener('focusin', engage);
demo.el.addEventListener('focusout', release);
demo.el.addEventListener('pointerdown', engage);
demo.el.addEventListener('click', startTrying);

// Every "Try the phone" brings you to the hero phone, facing you, ready to use.
// On narrow screens the phone sits below the copy, so the page glides to it.
document.querySelectorAll('[data-try]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  finishIntro();
  startTrying();
  glideTo(wide.matches ? 0 : device.getBoundingClientRect().top + scrollY - header.offsetHeight - 12);
  engage();
  const target = demo.state.view === 'home' ? $('.ph-tile', demo.el) : $('.ph-bar__title', demo.el);
  target?.focus({ preventScroll: true });
}));

/* ---------- Gliding between sections: one calm, eased move instead of the
   browser's rush. Longer trips take a little longer, never more than 1.4 s.
   Any wheel, touch or key hands the page straight back. ---------- */

let glideRaf = 0;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
function stopGlide() {
  cancelAnimationFrame(glideRaf);
  glideRaf = 0;
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => removeEventListener(ev, stopGlide, true));
}
function glideTo(y) {
  stopGlide();
  const to = clamp(Math.round(y), 0, root.scrollHeight - innerHeight);
  const from = scrollY;
  const dist = to - from;
  if (reduce.matches || Math.abs(dist) < 2) { scrollTo({ top: to, behavior: 'instant' }); return; }
  const dur = clamp(420 + Math.sqrt(Math.abs(dist)) * 14, 600, 1400);
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, stopGlide, { capture: true, passive: true }));
  const t0 = performance.now();
  const step = (now) => {
    const t = clamp((now - t0) / dur);
    scrollTo({ top: from + dist * easeInOut(t), behavior: 'instant' });
    if (t < 1) glideRaf = requestAnimationFrame(step);
    else stopGlide();
  };
  glideRaf = requestAnimationFrame(step);
}
// Where a section lands: its title, a breath below the sticky header (not the padding above it).
const LAND_GAP = 40;
function landingY(el) {
  if (el === hero) return 0;
  const anchor = el.querySelector('h2') || el;
  return anchor.getBoundingClientRect().top + scrollY - header.offsetHeight - LAND_GAP;
}

/* ---------- In-page links scroll without leaving a #hash in the address,
   so a refresh always starts at the top with the intro ---------- */

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.hasAttribute('data-try') || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const target = document.getElementById(a.getAttribute('href').slice(1));
  if (!target) return;
  e.preventDefault();
  finishIntro();
  glideTo(landingY(target));
  // Move focus with the view, as a normal anchor jump would.
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
  history.replaceState(null, '', location.pathname + location.search);
});

// A shared link to a section lands on it once fonts and phones have settled.
if (location.hash.length > 1) {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (target) (document.fonts?.ready || Promise.resolve()).then(() => requestAnimationFrame(() => scrollTo({ top: landingY(target), behavior: 'instant' })));
}

/* ---------- Places: the story phone follows the active passage ---------- */

const story = phones.story?.[0];
const passages = [...document.querySelectorAll('.passage')];
if (story && passages.length) {
  let current = null;
  const show = (passage) => {
    if (passage === current) return;
    current = passage;
    passages.forEach((p) => p.classList.toggle('is-active', p === passage));
    story.el.dataset.hl = passage.dataset.hl || '';
    story.go(JSON.parse(passage.dataset.state), { instant: reduce.matches });
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) show(e.target); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  passages.forEach((p) => io.observe(p));
}

/* ---------- The hero copy follows what's open on the phone ---------- */

const say = $('.hero__say');
const lede = $('[data-lede]');
const LEDES = {
  phone: 'Your favorite people come first, as big photo cards. Press a face and you’re calling. No lists to scroll, no menus to learn.',
  messages: 'See who wrote and what’s new before you open a thing. Read it, reply in a few words, and you’re done.',
  camera: 'Point and press the one big button. The picture saves itself to Photos, ready for the family.',
  photos: 'Pictures from your children and grandchildren wait in Shared with me, sorted by who sent them. One button sends any of them in a message.',
};
lede.hidden = false;
let ledeTimer = 0;
// With no text, the hero goes back to its promise.
function setLede(text) {
  clearTimeout(ledeTimer);
  if (!text) { say.classList.remove('is-context'); return; }
  if (say.classList.contains('is-context') && lede.textContent !== text && !reduce.matches) {
    lede.style.opacity = '0';
    ledeTimer = setTimeout(() => { lede.textContent = text; lede.style.opacity = ''; }, 180);
    return;
  }
  lede.textContent = text;
  say.classList.add('is-context');
}

function onDemoEvent(name, detail) {
  if (name === 'open') setLede(LEDES[detail.dest]);
  if (name === 'close') setLede(null);
}

/* ---------- Closing: the lights come on ---------- */

const closing = $('[data-closing]');
if (closing) {
  new IntersectionObserver(([e], obs) => {
    if (e.isIntersecting) { closing.classList.add('is-lit'); obs.disconnect(); }
  }, { threshold: 0.35 }).observe(closing);
}
