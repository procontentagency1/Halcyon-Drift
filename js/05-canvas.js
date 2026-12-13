'use strict';
/* Halcyon Drift · 05-canvas.js
   Colors by time of day (palette), the canvases and screen size, and the sprite cache cached().
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= palette ================= */
// one keyframe per time of day (h = hour); prettier-ignore keeps it a readable table
// prettier-ignore
const NIGHT = { st: '#0c0e33', sm: '#1b2058', sb: '#3a4287', cl: '#574e96', cs: '#37357e', ch: '#8076b8', mo: '#e2f7ff', ms: '#9fd3e8', f1: '#2a3374', f2: '#232c66', mi: '#1b3550', md: '#122640', gr: '#2a5560', wt: '#27498c', wb: '#0d1d45', am: '#1e2468', aa: .5, li: 1 };
// prettier-ignore
const PK = [
  { h: 0, ...NIGHT }, { h: 4.6, ...NIGHT },
  { h: 5.9, st: '#3a3f9e', sm: '#8d7fd0', sb: '#f4b3b5', cl: '#ffcfd6', cs: '#c99bd6', ch: '#fff0f0', mo: '#f4f0ff', ms: '#c4b8e8', f1: '#a092d4', f2: '#8c7fc6', mi: '#5a6f99', md: '#3f5482', gr: '#93b88a', wt: '#a2b4e6', wb: '#4c62a8', am: '#ffb4b4', aa: .12, li: .45 },
  { h: 7.5, st: '#3f45c2', sm: '#7473e0', sb: '#c3b6f2', cl: '#fbd0ea', cs: '#cba7ea', ch: '#fff4fb', mo: '#c4eef7', ms: '#8fd2e6', f1: '#9aa0ea', f2: '#8790e0', mi: '#4a8f78', md: '#2f6f70', gr: '#82cc7a', wt: '#6fd8e6', wb: '#2a8cc0', am: '#ffffff', aa: 0, li: 0 },
  { h: 12, st: '#383cbc', sm: '#6766dd', sb: '#a49df1', cl: '#f7c6e7', cs: '#c6a2ea', ch: '#fff3fb', mo: '#b8ecf6', ms: '#86d0e3', f1: '#8f96e6', f2: '#7b86dc', mi: '#3f8a6e', md: '#2b6a6b', gr: '#7cc873', wt: '#55d4e5', wb: '#1b80b6', am: '#ffffff', aa: 0, li: 0 },
  { h: 16.5, st: '#3a3ab6', sm: '#7468da', sb: '#c3a2ea', cl: '#fcc6dc', cs: '#c99bd8', ch: '#fff0f2', mo: '#cdeef6', ms: '#9ad0e3', f1: '#9a92e0', f2: '#8681d6', mi: '#4a8770', md: '#326870', gr: '#8cc673', wt: '#6ccfe2', wb: '#2479b2', am: '#ffd9b0', aa: .05, li: 0 },
  { h: 18.6, st: '#36299a', sm: '#9a58bb', sb: '#ffab8e', cl: '#ffc1a4', cs: '#d27fb3', ch: '#ffe7cf', mo: '#ffe9dd', ms: '#f0b7c8', f1: '#9b6cc4', f2: '#8559b5', mi: '#594f88', md: '#3d3a6e', gr: '#9a7fb4', wt: '#ec9fbd', wb: '#5a4aa6', am: '#ff9a7a', aa: .14, li: .55 },
  { h: 20.2, st: '#1a1a55', sm: '#4a3a8c', sb: '#8a5aa8', cl: '#8a68b0', cs: '#57478e', ch: '#b08cc4', mo: '#f1f0ff', ms: '#b7bfe6', f1: '#4a3f8c', f2: '#3c3580', mi: '#2c3a62', md: '#1f2a50', gr: '#3f5a72', wt: '#5a5aa8', wb: '#1c2560', am: '#3a2f80', aa: .35, li: .9 },
  { h: 21.5, ...NIGHT }, { h: 27, ...NIGHT }];
const PCOL = ['st', 'sm', 'sb', 'cl', 'cs', 'ch', 'mo', 'ms', 'f1', 'f2', 'mi', 'md', 'gr', 'wt', 'wb', 'am'];
for (const k of PK) for (const p of PCOL) k[p] = hx(k[p]);
function palette(min) {
  const h = min / 60;
  let i = 0;
  while (i < PK.length - 2 && PK[i + 1].h <= h) i++;
  const a = PK[i],
    b = PK[i + 1],
    t = clamp((h - a.h) / (b.h - a.h), 0, 1),
    P = {};
  for (const p of PCOL) P[p] = mixc(a[p], b[p], t);
  P.aa = lerp(a.aa, b.aa, t);
  P.li = lerp(a.li, b.li, t);
  return P;
}

/* ================= canvases ================= */
const cv = $('#cv'),
  ctx = cv.getContext('2d', { alpha: false }); // every frame paints the whole screen, so no transparency is needed
const near = document.createElement('canvas'),
  nc = near.getContext('2d');
const refl = document.createElement('canvas'),
  rc = refl.getContext('2d');
// reflections are soft and rippled, so they render at half resolution (about 4x fewer pixels)
const RS = 0.5,
  wcv = document.createElement('canvas'),
  wc = wcv.getContext('2d');
let dpr = 1,
  VW = 640,
  VH = 360,
  oy = 0,
  k = 1,
  nativeK = 1,
  camX = 0,
  zoom = 1,
  zoomT = 0,
  fx = 0,
  fy = 0,
  T = 0;
function resize() {
  const w = innerWidth,
    h = innerHeight;
  dpr = Math.min(devicePixelRatio || 1, 2);
  if (w * h * dpr * dpr > 2.8e6) dpr = Math.sqrt(2.8e6 / (w * h));
  // Record the unthrottled resolution before rounding the adaptive canvas dimensions.
  const nativeHeight = Math.round(h * dpr);
  dpr *= QS;
  for (const c of [cv, near]) {
    c.width = Math.round(w * dpr);
    c.height = Math.round(h * dpr);
  }
  const asp = w / h;
  VW = Math.max(480, VH0 * asp);
  VH = VW / asp;
  oy = (VH - VH0) * 0.5;
  if (STY.pix) {
    dpr = (VH * STY.pix) / h;
    for (const c of [cv, near]) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    cv.style.imageRendering = 'pixelated';
  }
  for (const c of [refl, wcv]) {
    c.width = Math.ceil(cv.width * RS);
    c.height = Math.ceil(cv.height * RS);
  }
  k = cv.height / VH;
  nativeK = STY.pix ? k : nativeHeight / VH;
}
function cabinZoom() {
  return Math.min(1.85, (VW - 96) / 242);
}
// One world-to-device projection for the water, near layer, reflections and close-ups.
let seaLens = null;
function view(c, s = 1) {
  if (seaLens) {
    const { scale, x, y } = seaLens;
    c.setTransform(scale * s, 0, 0, scale * s, x * s, y * s);
    return;
  }
  c.setTransform(k * s, 0, 0, k * s, 0, k * oy * s);
  c.translate(fx, fy);
  c.scale(zoom, zoom);
  c.translate(-fx, -fy);
}
const toPxY = y => (seaLens ? seaLens.y + y * seaLens.scale : (oy + fy + (y - fy) * zoom) * k);

/* ================= sprite cache =================
   Heavy art that barely changes (moon, clouds, mesas, island rock, the boat's body, the harbor, the
   lighthouse) is painted once into an offscreen canvas and stamped every frame. Colors follow the
   time of day in small steps (PV), and only a few stale sprites are refreshed per frame, so there is
   never a hitch. Everything that moves is still drawn live on top. */
// Only the parallax layers between the back mesas and the birds also appear in the water.
let mirrorScenery = false;
const SPC = new Map();
let spBudget = 0,
  PV = 0,
  LIQ = 0;
const PSC = new Map();
function cached(c, id, ver, x0, y0, w, h, paint, store = SPC, cap = 160, refresh = true) {
  const m = c.getTransform();
  // A change of output resolution must not rebuild the whole town. Keep the sea sprites
  // at their original density and let drawImage resample them for the lens and mirror.
  const sea = (scene === 'sea' || seaLens) && (c === nc || c === rc || c === ctx);
  const density = sea ? nativeK / (seaLens?.scale ?? k) : 1;
  const q = (Math.hypot(m.a, m.b) * density) / (c === rc ? RS : 1);
  if (!q) return;
  const key = id + '@' + q.toFixed(4);
  let e = store.get(key);
  if (!e || (refresh && e.ver !== ver && spBudget > 0)) {
    if (!e) {
      if (spBudget <= -8) {
        paint(c);
        // On a cold start there is no sprite to copy yet.
        if (mirrorScenery && c === ctx) paint(rc);
        return;
      }
      e = { cv: document.createElement('canvas'), ver: null };
      store.set(key, e);
      if (store.size > cap) store.delete(store.keys().next().value);
    }
    spBudget--;
    const pw = Math.ceil(w * q) + 2,
      ph = Math.ceil(h * q) + 2;
    if (e.cv.width !== pw || e.cv.height !== ph) {
      e.cv.width = pw;
      e.cv.height = ph;
    }
    const x = e.cv.getContext('2d');
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.clearRect(0, 0, pw, ph);
    x.setTransform(q, 0, 0, q, 1 - x0 * q, 1 - y0 * q);
    const gl = glows.length,
      pn = panes.length;
    paint(x);
    glows.length = gl;
    panes.length = pn;
    e.ver = ver;
    e.pw = pw;
    e.ph = ph;
  }
  let dx = x0 - 1 / q,
    dy = y0 - 1 / q;
  if (m.b === 0 && m.c === 0) {
    const X = m.a * dx + m.e,
      Y = m.d * dy + m.f;
    dx += (Math.round(X) - X) / m.a;
    dy += (Math.round(Y) - Y) / m.d;
  } // land on whole pixels: a 1:1 copy, no blur
  c.drawImage(e.cv, dx, dy, e.pw / q, e.ph / q);
  // Stamp the very same animation pose without a second traversal or a second cache.
  if (mirrorScenery && c === ctx) rc.drawImage(e.cv, dx, dy, e.pw / q, e.ph / q);
}
