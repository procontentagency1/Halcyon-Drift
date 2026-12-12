'use strict';
/* Halcyon Drift · 11d-islet.js
   Gullrest Islet (0.7.3): a small islet west of the harbor to wade ashore on and gather stone.
   It reuses the promenade's scene ('shore'), movement, camera and Kettle button; S.shore.berth is 'islet'.
   West is stone (this islet, later the forge and the caves), east is wood, kelp and the beacon.
   All files share one scope and load in order from index.html; see AGENTS.md. */

const ISLET = { x: 100, reach: 48, end: 560, landing: 38 };
const ISLET_SNAGS = [
  { id: 'snag1', x: 150 },
  { id: 'snag2', x: 322 },
  { id: 'snag3', x: 498 }
];
const ISLET_ROCKS = [
  { id: 'rock1', x: 214 },
  { id: 'rock2', x: 268 },
  { id: 'rock3', x: 404 },
  { id: 'rock4', x: 452 }
];
const ISLET_POOL = { x: 366 };
const SNAG_PULLS = 3;
const SNAG_RENEW = 3; // dawns until a toppled snag is back
const ROCK_CHIPS = 3;
const ROCK_RENEW = 4;

const isletOn = () => S.shore?.berth === 'islet';
const shoreEnd = () => (isletOn() ? ISLET.end : SHORE_END);
const canWadeAshore = () =>
  scene === 'sea' && S.intro && S.leg.tarp && Math.abs(S.boatX - ISLET.x) <= ISLET.reach && still() && !fogTurn.active;

/* ---- what is left to gather, from the saved dates ---- */
function snagLeft(id) {
  const q = S.islet.snags[id];
  if (!q) return SNAG_PULLS;
  return q.left > 0 ? q.left : S.day >= q.day + SNAG_RENEW ? SNAG_PULLS : 0;
}
function rockLeft(id) {
  const q = S.islet.rocks[id];
  if (!q) return ROCK_CHIPS;
  return q.left > 0 ? q.left : S.day >= q.day + ROCK_RENEW ? ROCK_CHIPS : 0;
}
/* The day's glints on the sand: three to five shells, now and then sea glass, one more after rain. */
function isletGlints() {
  const r = rng(S.day * 977 + 31),
    list = [];
  const at = () => 60 + r() * (ISLET.end - 120);
  for (let n = 3 + Math.floor(r() * 3); n > 0; n--) list.push({ i: list.length, x: at(), item: 'shell' });
  if (r() < 0.3) list.push({ i: list.length, x: at(), item: 'glass' });
  if (S.wx === 'rain') list.push({ i: list.length, x: at(), item: 'glass' });
  const g = S.islet.glints;
  if (g.day !== S.day) {
    g.day = S.day;
    g.taken = [];
  }
  return list.filter(q => !g.taken.includes(q.i));
}

/* ---- the points you can reach (like the promenade's SHORE_POINTS) ---- */
const snagSource = snag => ({
  id: 'snag-' + snag.id,
  x: snag.x,
  islet: true,
  item: 'driftwood',
  tool: 'hook',
  land: clean => snagLand(snag.id, snag.x, clean)
});
function isletPoints() {
  const pts = [];
  for (const s of ISLET_SNAGS)
    if (snagLeft(s.id))
      pts.push({
        id: s.id,
        x: s.x,
        height: 44,
        hold: true,
        label: GA ? 'Let go' : 'Pull snag',
        run: () => hookPress(snagSource(s))
      });
  for (const r of ISLET_ROCKS)
    if (rockLeft(r.id)) pts.push({ id: r.id, x: r.x, height: 30, label: 'Chip boulder', run: () => chipRock(r) });
  if (S.islet.pool !== S.day)
    pts.push({ id: 'pool', x: ISLET_POOL.x, height: 14, label: 'Turn a stone', run: turnStone });
  for (const g of isletGlints())
    pts.push({ id: 'glint' + g.i, x: g.x, height: 16, label: 'Pick up', run: () => pickGlint(g) });
  return pts;
}
const isletActions = () =>
  isletPoints()
    .filter(p => Math.abs(p.x - S.shore.x) <= SHORE_REACH)
    .sort((a, b) => Math.abs(a.x - S.shore.x) - Math.abs(b.x - S.shore.x));

/* ---- landing and leaving ---- */
function wadeAshore() {
  if (!canWadeAshore()) return;
  if (!pnl.hidden) closePanel();
  S.shore = { berth: 'islet', floor: 'promenade', x: ISLET.landing };
  for (const key in I) I[key] = 0;
  startShore();
  B.docked = false;
  AU.sfx('gangway');
  if (!S.islet.seen) {
    S.islet.seen = 1;
    toast('Gullrest Islet · a quiet place to gather stone');
  }
  save();
}

/* ---- the played actions ---- */
function spendEnergy() {
  if (S.stamina < 1) {
    toast('Rest or eat something before gathering.');
    return false;
  }
  S.stamina--;
  return true;
}
function snagLand(id, x, clean) {
  const left = snagLeft(id);
  if (!left || !spendEnergy()) return false;
  const now = left - 1;
  S.islet.snags[id] = { day: S.day, left: now };
  ISL_FX.shake[id] = T;
  if (now > 0) {
    floats.push({ x, y: SHORE_Y - 40, txt: now === 1 ? 'It leans…' : 'It shakes', t: 0, i: 1 });
    AU.sfx('plank');
  } else {
    gatherGain('driftwood', 3 + (Math.random() < 0.5 ? 1 : 0), x, SHORE_Y - 20, true);
    AU.sfx('chime');
  }
  save();
  return true;
}
function chipRock(rock) {
  const left = rockLeft(rock.id);
  if (!left || !spendEnergy()) return;
  const chips = S.upg.scraper >= 2 ? 2 : 1;
  const now = Math.max(0, left - chips);
  S.islet.rocks[rock.id] = { day: S.day, left: now };
  ISL_FX.shake[rock.id] = T;
  if (!S.tips.rock) {
    S.tips.rock = 1;
    toast('Tap the boulder three times and it splits.');
  }
  if (now > 0) {
    AU.sfx('snap');
    sparkBurst(rock.x, SHORE_Y - 12, 4, '#f6d3c4');
  } else {
    const stones = 2 + (S.upg.scraper >= 1 ? 1 : 0);
    gatherGain('coralstone', stones, rock.x, SHORE_Y - 18, true);
    if (Math.random() < 0.15) gatherGain('glass', 1, rock.x + 12, SHORE_Y - 18, true);
    AU.sfx('chime');
  }
  save();
}
function pickGlint(g) {
  const gl = S.islet.glints;
  if (gl.taken.includes(g.i)) return;
  gl.taken.push(g.i);
  gatherGain(g.item, 1, g.x, SHORE_Y - 10, g.item === 'glass');
  AU.sfx('pickup');
  save();
}
const POOL_FINDS = [
  [0.45, 'shell'],
  [0.7, 'crab'],
  [0.88, 'scrap'],
  [1, 'glass']
];
function turnStone() {
  if (S.islet.pool === S.day) return;
  S.islet.pool = S.day;
  const r = Math.random(),
    find = POOL_FINDS.find(([p]) => r < p)[1];
  AU.sfx('plip');
  if (find === 'crab') toast('A small crab sidesteps out of the pool, quite offended, and goes back under.');
  else gatherGain(find, 1, ISLET_POOL.x, SHORE_Y - 14, find === 'glass');
  save();
}
/* Walking over a glint picks it up. */
function isletUpdate() {
  for (const g of isletGlints()) if (Math.abs(g.x - S.shore.x) < 6) return pickGlint(g);
}

/* ---- drawing ---- */
const ISL_FX = { shake: {} };
const isletToScreen = (x, y) => {
  const z = shoreZoom(),
    sc = (k * z) / dpr;
  return { x: (x - shoreCamera) * sc, y: (((y - SHORE_Y) * z + shoreScreenY()) * k) / dpr };
};
const sandTop = x => {
  const edge = Math.min(x, ISLET.end - x);
  const cap = clamp((26 - edge) / 26, 0, 1);
  return SHORE_Y - 4 - Math.sin(x * 0.045) * 1.6 + cap * cap * 30;
};

function paintSandTile(c, P, x0, w) {
  const y = SHORE_Y,
    steps = Math.ceil(w / 4);
  const body = (color, off) => {
    c.beginPath();
    c.moveTo(x0, y + 26);
    for (let i = 0; i <= steps; i++) {
      const x = Math.min(x0 + i * 4, x0 + w);
      c.lineTo(x, Math.min(y + 26, sandTop(x) + off));
    }
    c.lineTo(x0 + w, y + 26);
    c.closePath();
    c.fillStyle = color;
    c.fill();
  };
  body(harborTone(P, '#e6d0a0'), 0);
  body(harborTone(P, '#d8bd8c'), 9);
  body(harborTone(P, '#bba17c'), 17);
  c.beginPath();
  for (let i = 0; i <= steps; i++) {
    const x = Math.min(x0 + i * 4, x0 + w);
    i ? c.lineTo(x, sandTop(x)) : c.moveTo(x, sandTop(x));
  }
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  c.stroke();
  const r = rng(Math.round(x0) + 77);
  for (let i = 0; i < 16; i++) {
    const x = x0 + r() * w,
      top = sandTop(x);
    if (top > y + 14) continue;
    c.fillStyle = r() < 0.5 ? harborTone(P, '#b79c78') : harborTone(P, '#f6ead0');
    c.fillRect(x, top + 3 + r() * 10, 1 + r() * 2, 1);
  }
  // tide lines on the damp sand and a scalloped band of foam at the waterline
  c.strokeStyle = 'rgba(255,248,235,.55)';
  c.lineWidth = 0.7;
  for (let i = 0; i < 3; i++) {
    const x = x0 + 6 + i * 23 + r() * 8;
    c.beginPath();
    c.moveTo(x, y + 14);
    c.quadraticCurveTo(x + 9, y + 12, x + 18, y + 14.5);
    c.stroke();
  }
  c.fillStyle = 'rgba(255,255,255,.55)';
  for (let x = x0; x < x0 + w; x += 7) {
    ell(c, x + 3, y + 25.5, 4.4, 1.4);
    c.fill();
  }
}
function paintShrub(c, P, x, y, s) {
  c.strokeStyle = OUT;
  c.lineWidth = 0.7;
  c.fillStyle = harborTone(P, '#7f6a63');
  c.beginPath();
  c.moveTo(x - 1.5, y);
  c.quadraticCurveTo(x + 1, y - 9 * s, x + 8 * s, y - 14 * s);
  c.lineTo(x + 9.5 * s, y - 12 * s);
  c.quadraticCurveTo(x + 4, y - 7 * s, x + 2, y);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = harborTone(P, '#79a186');
  for (const [dx, dy, w, h] of [
    [9, -15, 8, 5],
    [14, -12, 7, 4.5],
    [5, -12, 6, 4]
  ]) {
    ell(c, x + dx * s, y + dy * s, w * s, h * s);
    c.fill();
    c.stroke();
  }
  c.fillStyle = harborTone(P, '#a5c9a1');
  ell(c, x + 8 * s, y - 16.5 * s, 4 * s, 1.6 * s);
  c.fill();
}
function paintRockArch(c, P, x, y) {
  const body = harborTone(P, '#d6a3a6'),
    light = harborTone(P, '#efc6c0'),
    dark = harborTone(P, '#b27f8c');
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  c.fillStyle = body;
  c.beginPath();
  c.moveTo(x - 46, y);
  c.quadraticCurveTo(x - 50, y - 30, x - 34, y - 46);
  c.quadraticCurveTo(x - 10, y - 66, x + 18, y - 54);
  c.quadraticCurveTo(x + 44, y - 42, x + 46, y);
  c.lineTo(x + 28, y);
  c.quadraticCurveTo(x + 28, y - 26, x + 4, y - 30);
  c.quadraticCurveTo(x - 20, y - 26, x - 22, y);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = light;
  c.beginPath();
  c.moveTo(x - 34, y - 46);
  c.quadraticCurveTo(x - 10, y - 66, x + 18, y - 54);
  c.quadraticCurveTo(x - 6, y - 56, x - 30, y - 38);
  c.closePath();
  c.fill();
  c.fillStyle = dark;
  c.beginPath();
  c.moveTo(x + 28, y);
  c.quadraticCurveTo(x + 28, y - 26, x + 4, y - 30);
  c.quadraticCurveTo(x + 20, y - 24, x + 22, y);
  c.closePath();
  c.fill();
  const r = rng(Math.round(x));
  c.fillStyle = 'rgba(255,255,255,.28)';
  for (let i = 0; i < 14; i++) c.fillRect(x - 40 + r() * 80, y - 48 + r() * 46, 1 + r() * 2, 1);
}
function paintSnag(c, P, x, y, left) {
  const col = harborTone(P, '#cfc3b3'),
    hi = harborTone(P, '#f0e6d6'),
    lo = harborTone(P, '#9d9186');
  const lean = [0, 0.34, 0.18, 0][left] ?? 0;
  c.save();
  c.translate(x, y);
  c.rotate(lean);
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  // bleached logs: tapered and a little bent, with a stub of branch and a pale cut end
  for (const [dx, a, len, wd, bend] of [
    [-12, -0.34, 31, 6.5, -3],
    [-1, 0.04, 39, 7.5, 2.5],
    [10, 0.44, 29, 6, 3]
  ].slice(0, left || 1)) {
    c.save();
    c.translate(dx, 0);
    c.rotate(a);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(-wd / 2, 0);
    c.quadraticCurveTo(-wd / 2 + bend, -len / 2, -wd * 0.3, -len);
    c.lineTo(wd * 0.3, -len);
    c.quadraticCurveTo(wd / 2 + bend, -len / 2, wd / 2, 0);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = hi;
    ell(c, 0, -len, wd * 0.3, 1.3);
    c.fill();
    c.stroke();
    c.fillStyle = lo;
    c.fillRect(wd / 2 - 2.4 + bend * 0.4, -len * 0.8, 1, len * 0.6);
    c.fillStyle = hi;
    c.fillRect(-wd / 2 + 1.2 + bend * 0.4, -len * 0.85, 1, len * 0.55);
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(wd / 2 + bend * 0.5, -len * 0.55);
    c.lineTo(wd / 2 + 7, -len * 0.7);
    c.lineTo(wd / 2 + 6.4, -len * 0.62);
    c.lineTo(wd / 2 + bend * 0.5, -len * 0.42);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
  c.restore();
}
function paintBoulder(c, P, x, y, left, seed) {
  const body = harborTone(P, '#f0a590'),
    top = harborTone(P, '#ffd3c1'),
    under = harborTone(P, '#cf7e72');
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  if (left <= 0) return; // split: the stones are in the Bag
  const r = rng(seed);
  c.fillStyle = body;
  c.beginPath();
  c.moveTo(x - 17, y + 1);
  c.quadraticCurveTo(x - 20, y - 12, x - 9, y - 19);
  c.quadraticCurveTo(x + 2, y - 25, x + 13, y - 17);
  c.quadraticCurveTo(x + 21, y - 9, x + 18, y + 1);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = under;
  c.beginPath();
  c.moveTo(x - 17, y + 1);
  c.quadraticCurveTo(x, y - 6, x + 18, y + 1);
  c.lineTo(x + 18, y + 1);
  c.closePath();
  c.fill();
  c.fillStyle = top;
  ell(c, x - 3, y - 17, 8, 2.6);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,.35)';
  for (let i = 0; i < 6; i++) c.fillRect(x - 13 + r() * 26, y - 17 + r() * 15, 1 + r() * 1.6, 1);
  c.strokeStyle = harborTone(P, '#8f4d58');
  c.lineWidth = 0.9;
  if (left <= 2) {
    c.beginPath();
    c.moveTo(x - 3, y - 22);
    c.lineTo(x - 1, y - 15);
    c.lineTo(x - 5, y - 9);
    c.lineTo(x - 3, y - 1);
    c.stroke();
  }
  if (left <= 1) {
    c.beginPath();
    c.moveTo(x + 4, y - 20);
    c.lineTo(x + 7, y - 12);
    c.lineTo(x + 3, y - 6);
    c.lineTo(x + 8, y);
    c.stroke();
  }
}
function paintPool(c, P, x, y) {
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  c.fillStyle = harborTone(P, '#a98d92');
  ell(c, x, y + 1, 17, 5.5);
  c.fill();
  c.stroke();
  c.fillStyle = P.li > 0.25 ? '#35507a' : '#7fc7cc';
  ell(c, x, y + 0.5, 13, 3.6);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,.4)';
  ell(c, x - 4, y - 0.3, 4, 0.9);
  c.fill();
}
function drawIsletGull(c, x, y, flap) {
  c.strokeStyle = '#fbf4ef';
  c.lineWidth = 1.5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 6, y + flap * 3);
  c.quadraticCurveTo(x - 3, y - 3 - flap * 2, x, y);
  c.quadraticCurveTo(x + 3, y - 3 - flap * 2, x + 6, y + flap * 3);
  c.stroke();
  c.lineCap = 'butt';
}
function paintStandingGull(c, P, x, y) {
  c.strokeStyle = OUT;
  c.lineWidth = 0.7;
  c.fillStyle = harborTone(P, '#f7f1ee');
  ell(c, x, y - 4.5, 4.4, 3);
  c.fill();
  c.stroke();
  circ(c, x + 3.6, y - 8, 1.9);
  c.fill();
  c.stroke();
  c.fillStyle = harborTone(P, '#8f9ab0');
  c.beginPath();
  c.moveTo(x - 4, y - 5);
  c.lineTo(x - 8, y - 4);
  c.lineTo(x - 3, y - 3);
  c.fill();
  c.fillStyle = '#e8b25a';
  c.fillRect(x + 5, y - 8, 2.5, 1);
  c.fillRect(x - 0.5, y - 2, 0.8, 2);
  c.fillRect(x + 1.5, y - 2, 0.8, 2);
}

function drawIsletScenery(c, P) {
  const left = shoreCamera - 40,
    right = shoreCamera + VW / shoreZoom() + 40;
  const ver = PV + ':' + LIQ;
  // the rock arch stands behind the sand
  hcached(c, 'islet-arch', ver, 400, SHORE_Y - 70, 100, 76, c => paintRockArch(c, P, 450, SHORE_Y + 1));
  for (const [i, sx] of [70, 188, 296, 470, 536].entries())
    hcached(c, 'islet-shrub' + i, ver, sx - 4, SHORE_Y - 30, 32, 34, c =>
      paintShrub(c, P, sx, SHORE_Y - 2, 0.9 + (i % 3) * 0.18)
    );
  for (let x = Math.floor(Math.max(0, left) / 72) * 72; x < Math.min(ISLET.end, right); x += 72)
    hcached(c, 'islet-sand-' + x, ver, x, SHORE_Y - 12, 73, 42, c => paintSandTile(c, P, x, 73));
  hcached(c, 'islet-gulls', ver, 100, SHORE_Y - 14, 220, 18, c => {
    paintStandingGull(c, P, 118, SHORE_Y - 3);
    paintStandingGull(c, P, 292, SHORE_Y - 4);
    paintStandingGull(c, P, 304, SHORE_Y - 3);
  });
  hcached(c, 'islet-pool', ver, ISLET_POOL.x - 20, SHORE_Y - 8, 40, 14, c =>
    paintPool(c, P, ISLET_POOL.x, SHORE_Y - 2)
  );
  const shake = id => {
    const age = T - (ISL_FX.shake[id] ?? -9);
    return age < 0.4 && !CALM ? Math.sin(age * 55) * (1 - age / 0.4) * 1.6 : 0;
  };
  for (const s of ISLET_SNAGS) {
    const l = snagLeft(s.id);
    if (l) {
      c.save();
      c.translate(shake(s.id), 0);
      hcached(c, 'islet-' + s.id + '-' + l, ver, s.x - 30, SHORE_Y - 50, 60, 54, c =>
        paintSnag(c, P, s.x, SHORE_Y - 2, l)
      );
      c.restore();
    }
  }
  for (const r of ISLET_ROCKS) {
    const l = rockLeft(r.id);
    if (l) {
      c.save();
      c.translate(shake(r.id), 0);
      hcached(c, 'islet-' + r.id + '-' + l, ver, r.x - 24, SHORE_Y - 30, 48, 34, c =>
        paintBoulder(c, P, r.x, SHORE_Y - 2, l, r.x)
      );
      c.restore();
    }
  }
  // glints twinkle live; a ring shows the tide pool still holds a find
  for (const g of isletGlints()) {
    const tw = CALM ? 0.8 : 0.55 + 0.45 * Math.sin(T * 4 + g.x);
    c.fillStyle = g.item === 'glass' ? `rgba(160,240,255,${tw})` : `rgba(255,246,226,${tw})`;
    c.beginPath();
    c.arc(g.x, SHORE_Y - 3, g.item === 'glass' ? 2.2 : 1.8, 0, TAU);
    c.fill();
    c.fillRect(g.x - 0.4, SHORE_Y - 8, 0.8, 10 * tw);
  }
  if (S.islet.pool !== S.day && !CALM) {
    c.strokeStyle = `rgba(255,255,255,${0.35 + 0.25 * Math.sin(T * 3)})`;
    c.lineWidth = 0.7;
    ell(c, ISLET_POOL.x, SHORE_Y - 1.5, 17 + Math.sin(T * 3) * 1.5, 5);
    c.stroke();
  }
  // two gulls cross the sky
  for (let i = 0; i < 2; i++) {
    const gx = ((T * (CALM ? 0 : 9) + i * 260) % (ISLET.end + 160)) - 80,
      gy = 120 + i * 18 + Math.sin(T * 0.7 + i) * 3;
    drawIsletGull(c, ISLET.end - gx, gy, CALM ? 0 : Math.sin(T * 5 + i * 2));
  }
}

function renderIslet(P) {
  glows.length = 0;
  const c = ctx;
  drawShoreSea(c, P);
  const z = shoreZoom();
  c.setTransform(k * z, 0, 0, k * z, -shoreCamera * k * z, (shoreScreenY() - SHORE_Y * z) * k);
  drawIsletScenery(c, P);
  const { x } = S.shore,
    y = SHORE_Y - 2;
  const pet = shoreCompanion();
  if (pet) {
    if (pet.type === 'pip') drawPip(c, P, false, { x: SHORE_WALK.petX, y: y - 2 });
    else {
      const px = SHORE_WALK.petX;
      cached(c, 'pet2-' + pet.type, 0, px - 14, y - 16, 28, 17, c => drawPetBody(c, px, y - 1, pet.type));
    }
  }
  if (kettle)
    kettle.traveler(c, x, y, SHORE_WALK.dir, (SHORE_WALK.walk * Math.PI) / (STRIDE * 1.6 * 14), SHORE_WALK.moving);
  else drawPerson2(c, x, y, SHORE_WALK.dir, SHORE_WALK.walk, false, Number(SHORE_WALK.moving && !CALM));
  if (GA?.src.islet) drawHookGauge(c, x, y - 50, 15, clamp(GA.t / HOOK_ARC, 0, 1), GA.hold, 0.5);
  c.textAlign = 'center';
  c.font = '600 5px Fredoka, sans-serif';
  for (const f of floats) {
    if (!f.i) continue;
    const a = 1 - f.t / 1.6;
    c.fillStyle = `rgba(255,255,255,${a})`;
    c.strokeStyle = `rgba(40,30,90,${a * 0.6})`;
    c.lineWidth = 1.6;
    c.strokeText(f.txt, f.x, f.y - f.t * 8);
    c.fillText(f.txt, f.x, f.y - f.t * 8);
  }
  drawShoreRain(c);
}
