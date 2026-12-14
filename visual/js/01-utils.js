'use strict';
/* Halcyon Drift · 01-utils.js
   Small helpers used everywhere: math, random, HTML escaping, shape and texture drawing.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= utils ================= */
const $ = s => document.querySelector(s);
// Device-wide settings (not part of a voyage): Reduce motion, Relaxed fishing and text size.
const SETS_KEY = 'visual:halcyon-drift-settings';
const SETS = (() => {
  let o = {};
  try {
    o = JSON.parse(localStorage.getItem(SETS_KEY) || '{}') || {};
  } catch (e) {}
  return o;
})();
function setPref(k, v) {
  SETS[k] = v;
  try {
    localStorage.setItem(SETS_KEY, JSON.stringify(SETS));
  } catch (e) {}
}
let CALM =
  SETS.calm !== undefined
    ? !!SETS.calm
    : !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function setCalm(v) {
  CALM = v;
  document.body.classList.toggle('calm', v);
  setPref('calm', v ? 1 : 0);
}
// Relaxed fishing: every fish but the legends forgives a late hook and never snaps the line.
let RELAXED = !!SETS.relaxed;
function setRelaxed(v) {
  RELAXED = !!v;
  setPref('relaxed', v ? 1 : 0);
}
// Text size scales the panels and the HUD's words (Normal 1, Large 1.15, Larger 1.3).
const TEXT_SIZES = [
  ['Normal', 1],
  ['Large', 1.15],
  ['Larger', 1.3]
];
function setTextSize(v) {
  if (!TEXT_SIZES.some(t => t[1] === v)) v = 1;
  setPref('text', v);
  document.documentElement.style.setProperty('--ts', v);
}
// Screen layout (0.6.3.1): Button size scales every HUD button; Hand mirrors the bottom row.
const HUD_SIZES = [
  ['Small', 0.85],
  ['Normal', 1],
  ['Large', 1.18]
];
function setHudSize(v) {
  if (!HUD_SIZES.some(t => t[1] === v)) v = 1;
  setPref('hs', v);
  document.documentElement.style.setProperty('--hs', v);
}
function setHand(v) {
  v = v === 'left' ? 'left' : 'right';
  setPref('hand', v);
  document.getElementById('hud').classList.toggle('lefty', v === 'left');
}
const MO = (full, calm) => (CALM ? calm : full);
const STY = (() => {
  const q = new URLSearchParams(location.search);
  return { tex: q.get('tex') !== '0', pix: +q.get('pix') || 0, chr: q.get('chr') !== '0' };
})();
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const hx = h => {
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgba = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const mixc = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
function rng(seed) {
  let s = (Math.abs(Math.floor(seed)) % 2147483646) + 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}
const esc = s =>
  String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]);
const fmt = n => Math.round(n).toLocaleString('en-US');
function rr(c, x, y, w, h, r) {
  if (STY.tex && typeof r === 'number') r *= 0.45;
  c.beginPath();
  if (c.roundRect) c.roundRect(x, y, w, h, r);
  else c.rect(x, y, w, h);
}
function circ(c, x, y, r) {
  c.beginPath();
  c.arc(x, y, Math.max(0, r), 0, TAU);
}
function ell(c, x, y, rx, ry) {
  c.beginPath();
  c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, TAU);
}
const OUT = 'rgba(59,52,88,.85)';
/* ---- texture helpers (lab) ---- */
const SPK = {};
function speckTile(light) {
  const key = light ? 'l' : 'd';
  if (SPK[key]) return SPK[key];
  const t = document.createElement('canvas');
  t.width = t.height = 96;
  const x = t.getContext('2d'),
    r = rng(light ? 11 : 23);
  x.fillStyle = light ? '#fff' : '#2a2034';
  for (let i = 0; i < 520; i++) {
    x.globalAlpha = 0.35 + r() * 0.65;
    x.fillRect(Math.floor(r() * 96), Math.floor(r() * 96), r() < 0.25 ? 2 : 1, 1);
  }
  return (SPK[key] = t);
}
const SPKP = new WeakMap();
function speck(c, x, y, w, h, n, col, a, seed) {
  const light = col === 'L';
  let m = SPKP.get(c);
  if (!m) SPKP.set(c, (m = {}));
  const k2 = light ? 'l' : 'd';
  const pat = m[k2] || (m[k2] = c.createPattern(speckTile(light), 'repeat'));
  const dens = Math.min(1.6, (n / (w * h)) * 18),
    ox = (seed * 37) % 96,
    oy2 = (seed * 53) % 96;
  c.save();
  c.globalAlpha *= a * dens * (light ? 1 : 0.8);
  c.translate(x - ox, y - oy2);
  c.fillStyle = pat;
  c.fillRect(ox, oy2, w, h);
  c.restore();
}
function blob(c, x, y, rad, seed) {
  const r = rng(seed),
    n = 11,
    pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const d = rad * (0.93 + r() * 0.12);
    pts.push([x + Math.cos(a) * d, y + Math.sin(a) * d]);
  }
  c.beginPath();
  const m0 = [(pts[0][0] + pts[n - 1][0]) / 2, (pts[0][1] + pts[n - 1][1]) / 2];
  c.moveTo(m0[0], m0[1]);
  for (let i = 0; i < n; i++) {
    const a = pts[i],
      b = pts[(i + 1) % n];
    c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  }
  c.closePath();
}
let GRAIN = null;
function grain() {
  if (GRAIN) return GRAIN;
  const g = document.createElement('canvas');
  g.width = g.height = 160;
  const x = g.getContext('2d'),
    d = x.createImageData(160, 160),
    r = rng(77);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = 128 + (r() - 0.5) * 190 + (r() < 0.015 ? 60 : 0);
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return (GRAIN = g);
}
