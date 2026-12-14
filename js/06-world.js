'use strict';
/* Halcyon Drift · 06-world.js
   World generation (islands, rocks, pickups) and runtime variables: scene, boat motion B,
   the character CH, input I, pause and fade.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= world gen ================= */
// The skyline follows camera travel. Coordinates are fixed to a stop so a return
// trip retraces the same headlands. A negative width faces the opposite way.

const ROUTE_LAYERS = [
  // stop, offset from stop, parallax, artwork, width, height
  ['breakwater', -120, 0.47, 0, -420, 80],
  ['islet', -70, 0.58, 0, 360, 72],
  ['harbor', 75, 0.72, -1, 920, 155],
  ['beacon', -65, 0.52, 0, -580, 118],
  ['lagoon', -760, 0.44, 1, -415, 78],
  ['lagoon', 80, 0.44, 1, 610, 140],
  ['observatory', -810, 0.47, 2, -420, 91],
  ['observatory', 50, 0.47, 2, 596, 153]
].map(([id, offset, speed, row, width, height]) => ({
  anchor: SEA_STOPS.find(s => s.id === id).x + offset,
  speed,
  row,
  width,
  height
}));

const W = {};
function genWorld() {
  const r = rng(42);
  W.clouds = [];
  for (let i = 0; i < 24; i++) W.clouds.push({ x: r() * 2800, y: 34 + r() * 86, s: 11 + r() * 13, f: 0.05 });
  for (let i = 0; i < 44; i++)
    W.clouds.push({ x: i * 64 + r() * 40, y: HZ - 12 - r() * 16, s: 13 + r() * 13, f: 0.09, bank: 1 });
  W.mesas = [];
  let x = -300;
  while (x < WORLD * 0.22 + 1600) {
    const w = 90 + r() * 170;
    W.mesas.push({ x, w, h: 14 + r() * 36, back: r() < 0.5 });
    x += w * 0.55 + r() * 110;
  }
  W.islands = [];
  x = -200;
  while (x < WORLD * 0.5 + 1600) {
    const w = 50 + r() * 120;
    W.islands.push({ x, w, h: 9 + r() * 22, n: 1 + Math.floor(r() * 4), seed: r() * 1e5, stack: r() < 0.25 });
    x += w + 90 + r() * 260;
  }
  W.feat = [];
  for (let i = 0; i < 20; i++)
    W.feat.push({ x: (2300 + r() * 1950) * 0.8, kind: 'spire', h: 40 + r() * 70, seed: r() * 1e5 });
  for (let i = 0; i < 24; i++)
    W.feat.push({ x: (4380 + r() * 1950) * 0.8, kind: 'crystal', h: 16 + r() * 40, seed: r() * 1e5 });
  W.fore = [];
  x = -100;
  while (x < WORLD * 1.25 + 1600) {
    W.fore.push({ x, kind: r() < 0.5 ? 'pad' : 'reed', s: 0.7 + r() * 0.6, q: r(), seed: r() * 1e5 });
    x += 36 + r() * 110;
  }
  W.stars = [];
  for (let i = 0; i < 130; i++) W.stars.push({ x: r(), y: r() * 0.9, s: r() < 0.1 ? 1.4 : 0.8, p: r() * TAU });
  W.sheen = [];
  for (let i = 0; i < 80; i++) W.sheen.push({ x: r() * 2000, d: r(), l: 4 + r() * 14, sp: 0.5 + r() });
}
function genPickups() {
  genHot();
  const r = rng(S.day * 977 + 13);
  W.pick = [];
  for (let i = 0; i < 30; i++) {
    const x = 760 + r() * (WORLD - 1000),
      z = zoneAt(x),
      q = r();
    const type =
      z === 0
        ? q < 0.6
          ? 'driftwood'
          : q < 0.95
            ? 'kelp'
            : 'bottle'
        : z === 1
          ? q < 0.35
            ? 'driftwood'
            : q < 0.7
              ? 'kelp'
              : q < 0.9
                ? 'scrap'
                : 'bottle'
          : q < 0.38
            ? 'glass'
            : q < 0.62
              ? 'scrap'
              : q < 0.82
                ? 'kelp'
                : 'bottle';
    W.pick.push({ x, type, i, ph: r() * TAU });
  }
}
const phase = () => (S.day + 2) % 7;
const zoneAt = x => (x < ZONES[1].x0 ? 0 : x < ZONES[2].x0 ? 1 : 2);

/* ================= game runtime ================= */
let scene = 'sea'; // sea | dive | cabin
const B = { v: 0, docked: false };
const CH = { f: 0, x: 30, tx: null, dir: 1, walk: 0, after: null, v: 0, amt: 0 };
const WALK = 40,
  STRIDE = 0.26; // walk speed (units/s) and step phase per unit walked
let deco = false,
  paused = false,
  fade = 0,
  fadeTo = null,
  lastZone = -1;
const floats = [];
const I = { l: 0, r: 0, u: 0, d: 0, act: 0 };
