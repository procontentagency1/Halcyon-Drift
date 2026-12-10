'use strict';
/* Halcyon Drift · 07-draw-world.js
   Drawing the sky, sea, islands, the harbor, the beacon, buoys and pickups.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= drawing: sky & world ================= */
const SKY = { cv: document.createElement('canvas'), v: -1, h: 0 };
function drawSky(c, P) {
  c.setTransform(k, 0, 0, k, 0, 0);
  const hzs = toPxY(HZ) / k;
  const sh = Math.ceil((hzs + 2) * k);
  if (SKY.v !== PV || SKY.h !== sh) {
    SKY.v = PV;
    SKY.h = sh;
    SKY.cv.width = 2;
    SKY.cv.height = sh;
    const x = SKY.cv.getContext('2d'),
      g = x.createLinearGradient(0, 0, 0, hzs * k);
    g.addColorStop(0, rgba(P.st));
    g.addColorStop(0.55, rgba(P.sm));
    g.addColorStop(1, rgba(P.sb));
    x.fillStyle = g;
    x.fillRect(0, 0, 2, sh);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.drawImage(SKY.cv, 0, 0, 2, sh, 0, 0, cv.width, sh);
  c.setTransform(k, 0, 0, k, 0, 0);
  if (P.li > 0.05) {
    for (const s of W.stars) {
      const a = P.li * (0.55 + 0.45 * Math.sin(T * 1.7 + s.p)) * (1 - s.y * 0.6);
      if (a < 0.03) continue;
      c.fillStyle = `rgba(230,236,255,${a})`;
      c.fillRect(s.x * VW, s.y * hzs * 0.8, s.s, s.s);
    }
  }
}
function drawMoon(c, P) {
  const r = 74,
    x = VW * 0.26 - camX * 0.012,
    y = 96,
    ph = phase(),
    lit = LIT[ph];
  const halo = c.createRadialGradient(x, y, r * 0.8, x, y, r * 1.9);
  halo.addColorStop(0, rgba(P.mo, 0.22 + P.li * 0.2));
  halo.addColorStop(1, rgba(P.mo, 0));
  c.fillStyle = halo;
  circ(c, x, y, r * 1.9);
  c.fill();
  cached(c, 'moon', PV * 8 + ph, x - r - 2, y - r - 2, r * 2 + 4, r * 2 + 4, c => moonDisc(c, P, x, y, r, ph, lit));
}
function moonDisc(c, P, x, y, r, ph, lit) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, rgba(mixc(P.mo, [255, 255, 255], 0.4)));
  g.addColorStop(0.7, rgba(P.mo));
  g.addColorStop(1, rgba(P.ms));
  c.fillStyle = g;
  circ(c, x, y, r);
  c.fill();
  c.save();
  circ(c, x, y, r);
  c.clip();
  const cr = rng(9);
  c.fillStyle = rgba(P.ms, 0.45);
  for (let i = 0; i < 9; i++) {
    const a = cr() * TAU,
      d = cr() * r * 0.75;
    circ(c, x + Math.cos(a) * d, y + Math.sin(a) * d, 3 + cr() * 9);
    c.fill();
  }
  if (STY.tex) {
    const r2 = rng(19);
    for (let i = 0; i < 7; i++) {
      const a = r2() * TAU,
        d = r2() * r * 0.8,
        cx = x + Math.cos(a) * d,
        cy = y + Math.sin(a) * d,
        cr2 = 2 + r2() * 5;
      c.strokeStyle = rgba(mixc(P.mo, [255, 255, 255], 0.5), 0.5);
      c.lineWidth = 0.8;
      c.beginPath();
      c.arc(cx, cy, cr2, Math.PI * 0.1, Math.PI * 0.9);
      c.stroke();
      c.fillStyle = rgba(P.ms, 0.35);
      circ(c, cx, cy - 0.6, cr2 * 0.8);
      c.fill();
    }
    speck(c, x - r, y - r, r * 2, r * 2, 520, 'D', 0.3, 31);
    speck(c, x - r, y - r, r * 2, r * 2, 200, 'L', 0.25, 32);
  }
  if (lit < 1) {
    const dx = (ph < 4 ? -1 : 1) * 2 * r * lit;
    c.fillStyle = rgba(mixc(P.sm, P.st, 0.3), 0.86);
    circ(c, x + dx, y, r * 1.02);
    c.fill();
  }
  c.restore();
}
const PUFF = [
  [0, 0, 1],
  [-1.1, 0.35, 0.72],
  [1.1, 0.3, 0.8],
  [0.5, -0.55, 0.7],
  [-0.55, -0.42, 0.62],
  [2, 0.5, 0.55],
  [-2, 0.55, 0.5]
];
function cloud(c, x, y, s, P, sd = 0) {
  if (STY.tex) return cloudT(c, x, y, s, P, sd);
  c.fillStyle = rgba(P.cs);
  for (const q of PUFF) {
    circ(c, x + q[0] * s, y + q[1] * s + s * 0.28, q[2] * s);
    c.fill();
  }
  c.fillStyle = rgba(P.cl);
  for (const q of PUFF) {
    circ(c, x + q[0] * s, y + q[1] * s, q[2] * s);
    c.fill();
  }
  c.fillStyle = rgba(P.ch, 0.85);
  for (const q of PUFF)
    if (q[1] < 0) {
      circ(c, x + q[0] * s - s * 0.14, y + q[1] * s - s * 0.16, q[2] * s * 0.55);
      c.fill();
    }
  c.fillStyle = rgba(P.cs);
  rr(c, x - s * 2.3, y + s * 0.5, s * 4.6, s * 0.4, s * 0.2);
  c.fill();
}
function cloudT(c, x, y, s, P, sd) {
  let j = 0;
  c.fillStyle = rgba(P.cs);
  for (const q of PUFF) {
    blob(c, x + q[0] * s, y + q[1] * s + s * 0.28, q[2] * s, sd * 31 + j++);
    c.fill();
  }
  j = 0;
  c.fillStyle = rgba(P.cl);
  for (const q of PUFF) {
    blob(c, x + q[0] * s, y + q[1] * s, q[2] * s, sd * 31 + 50 + j++);
    c.fill();
  }
  j = 0;
  c.fillStyle = rgba(P.ch, 0.8);
  for (const q of PUFF)
    if (q[1] < 0) {
      blob(c, x + q[0] * s - s * 0.14, y + q[1] * s - s * 0.16, q[2] * s * 0.55, sd * 31 + 90 + j++);
      c.fill();
    }
  c.fillStyle = rgba(P.cs);
  c.beginPath();
  c.moveTo(x - s * 2.3, y + s * 0.9);
  c.quadraticCurveTo(x - s * 2.4, y + s * 0.5, x - s * 1.6, y + s * 0.5);
  c.lineTo(x + s * 1.9, y + s * 0.52);
  c.quadraticCurveTo(x + s * 2.4, y + s * 0.55, x + s * 2.3, y + s * 0.9);
  c.closePath();
  c.fill();
  // stipple shading on the underside + sparkle on top
  const r = rng(sd * 13 + 7),
    dk = rgba(mixc(P.cs, P.st, 0.25)),
    lt = rgba(P.ch);
  for (let i = 0; i < s * 3.2; i++) {
    const q = PUFF[i % PUFF.length],
      a = r() * TAU,
      d = Math.sqrt(r()) * q[2] * s * 0.92,
      px = x + q[0] * s + Math.cos(a) * d,
      py = y + q[1] * s + Math.sin(a) * d;
    if (Math.sin(a) > 0.15) {
      c.fillStyle = dk;
      c.globalAlpha = 0.45;
      c.fillRect(px, py, 0.9, 0.9);
    } else if (r() < 0.35) {
      c.fillStyle = lt;
      c.globalAlpha = 0.7;
      c.fillRect(px, py, 0.8, 0.8);
    }
  }
  c.globalAlpha = 1;
}
function drawClouds(c, P, bank) {
  const CW = 2800;
  for (let qi = 0; qi < W.clouds.length; qi++) {
    const q = W.clouds[qi];
    if (!!q.bank !== bank) continue;
    let x = ((((q.x - camX * q.f + T * (bank ? 1.5 : 3)) % CW) + CW) % CW) - 200;
    if (x < -160 || x > VW + 160) continue;
    const s = q.s;
    cached(c, 'cl' + qi, PV, x - s * 2.75, q.y - s * 1.45, s * 5.5, s * 2.95, c => cloud(c, x, q.y, s, P, qi));
  }
}
function mesaPath(c, x, w, h) {
  c.beginPath();
  c.moveTo(x, HZ + 1);
  c.lineTo(x + w * 0.1, HZ - h + 5);
  c.quadraticCurveTo(x + w * 0.12, HZ - h, x + w * 0.2, HZ - h);
  c.lineTo(x + w * 0.8, HZ - h);
  c.quadraticCurveTo(x + w * 0.88, HZ - h, x + w * 0.9, HZ - h + 5);
  c.lineTo(x + w, HZ + 1);
  c.closePath();
}
function drawMesas(c, P, back) {
  const col = back ? mixc(P.f1, P.sb, 0.25) : P.f2;
  for (const m of W.mesas) {
    if (m.back !== back) continue;
    const x = m.x - camX * (back ? 0.16 : 0.22);
    if (x > VW + 20 || x + m.w < -20) continue;
    cached(c, 'me' + m.x + (back ? 'b' : 'f'), PV, x - 2, HZ - m.h - 3, m.w + 4, m.h + 6, c =>
      mesaBody(c, P, m, x, col)
    );
  }
}
function mesaBody(c, P, m, x, col) {
  {
    c.fillStyle = rgba(col);
    mesaPath(c, x, m.w, m.h);
    c.fill();
    c.fillStyle = rgba(mixc(col, P.ch, 0.18));
    rr(c, x + m.w * 0.16, HZ - m.h, m.w * 0.55, 2, 1);
    c.fill();
    c.fillStyle = rgba(mixc(col, P.st, 0.12));
    c.fillRect(x + m.w * 0.2, HZ - m.h * 0.45, m.w * 0.6, 1.2);
    if (STY.tex) {
      c.save();
      mesaPath(c, x, m.w, m.h);
      c.clip();
      const r = rng(m.x * 7 + 3),
        dk = rgba(mixc(col, P.md, 0.3), 0.55);
      c.fillStyle = dk;
      for (let yy = HZ - m.h + 4; yy < HZ; yy += 3 + r() * 4) {
        let xx = x + r() * 10;
        while (xx < x + m.w) {
          const l = 6 + r() * 26;
          c.fillRect(xx, yy, l, 0.7);
          xx += l + 3 + r() * 12;
        }
      }
      speck(c, x, HZ - m.h, m.w, m.h, (m.w * m.h) / 30, 'L', 0.4, m.x + 11);
      c.fillStyle = rgba(mixc(col, P.md, 0.25), 0.35);
      c.beginPath();
      c.moveTo(x + m.w * 0.62, HZ - m.h);
      c.lineTo(x + m.w * 0.9, HZ - m.h);
      c.lineTo(x + m.w, HZ + 1);
      c.lineTo(x + m.w * 0.72, HZ + 1);
      c.closePath();
      c.fill();
      c.restore();
    }
  }
}
function zoneTint(z, base, P) {
  return z === 1 ? mixc(base, [226, 132, 140], 0.35) : z === 2 ? mixc(base, [150, 214, 236], 0.35) : base;
}
const ISLAND_PALM_SPRITES = new Map();
function drawIslands(c, P) {
  for (const s of W.islands) {
    const x = s.x - camX * 0.5;
    if (x > VW + 60 || x + s.w < -60) continue;
    const z = zoneAt((s.x - VW / 2) / 0.5 + VW / 2);
    const rock = zoneTint(z, P.mi, P),
      dark = zoneTint(z, P.md, P),
      grass = z === 1 ? mixc(P.gr, [244, 150, 190], 0.5) : z === 2 ? mixc(P.gr, [160, 236, 240], 0.5) : P.gr;
    const y = HZ + 2,
      h = s.stack ? s.h * 2.4 : s.h,
      w = s.stack ? s.w * 0.45 : s.w;
    cached(c, 'is' + s.seed, PV, x - 2, y - h - 10, w + 4, h + 13, c =>
      islandBody(c, s, x, y, w, h, rock, dark, grass)
    );
    const r = rng(s.seed);
    for (let i = 0; i < s.n; i++) {
      const tx = x + w * (0.15 + 0.7 * r()),
        th = 12 + r() * 22,
        lean = (r() - 0.5) * 10 + Math.sin(T * 0.9 + (s.seed % 7) + i * 1.3) * MO(1.3, 0.5),
        cw = 8 + r() * 7;
      // Round sway to a fifth of a world unit, below one screen pixel at normal phone scale.
      const sway = Math.round(lean * 5);
      const ty = y - h;
      cached(
        c,
        `island-palm-${s.seed}-${i}-${sway}`,
        Math.floor(PV / 4),
        tx - 28,
        ty - th - 9,
        56,
        th + 11,
        ctx => paintIslandPalm(ctx, tx, ty, th, sway / 5, cw, dark, grass),
        ISLAND_PALM_SPRITES,
        224
      );
    }
  }
}
function paintIslandPalm(c, tx, y, th, lean, cw, dark, grass) {
  c.strokeStyle = rgba(dark);
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(tx, y - 2);
  c.quadraticCurveTo(tx + lean * 0.2, y - th * 0.6, tx + lean, y - th);
  c.stroke();
  c.fillStyle = rgba(mixc(grass, dark, 0.45));
  ell(c, tx + lean, y - th + 1.5, cw, 3);
  c.fill();
  c.fillStyle = rgba(grass);
  ell(c, tx + lean, y - th - 0.5, cw * 0.92, 2.6);
  c.fill();
  ell(c, tx + lean, y - th - 4, cw * 0.62, 2.2);
  c.fill();
  c.fillStyle = rgba(mixc(grass, [255, 255, 255], 0.4));
  ell(c, tx + lean - cw * 0.25, y - th - 5, cw * 0.3, 0.9);
  c.fill();
}
function islandBody(c, s, x, y, w, h, rock, dark, grass) {
  {
    c.fillStyle = rgba(rock);
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + w * 0.08, y - h);
    c.lineTo(x + w * 0.92, y - h);
    c.lineTo(x + w, y);
    c.closePath();
    c.fill();
    c.fillStyle = rgba(dark);
    c.beginPath();
    c.moveTo(x + w * 0.62, y - h);
    c.lineTo(x + w * 0.92, y - h);
    c.lineTo(x + w, y);
    c.lineTo(x + w * 0.7, y);
    c.closePath();
    c.fill();
    if (STY.tex) {
      const rt = rng(s.seed + 5);
      c.save();
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + w * 0.08, y - h);
      c.lineTo(x + w * 0.92, y - h);
      c.lineTo(x + w, y);
      c.closePath();
      c.clip();
      c.strokeStyle = rgba(dark, 0.55);
      c.lineWidth = 0.7;
      c.beginPath();
      for (let i = 0; i < (w * h) / 34; i++) {
        const hx2 = x + rt() * w,
          hy = y - rt() * h,
          l = 2 + rt() * 3;
        c.moveTo(hx2, hy);
        c.lineTo(hx2 - l * 0.5, hy + l);
      }
      c.stroke();
      c.strokeStyle = rgba(mixc(dark, [40, 30, 60], 0.3), 0.5);
      c.lineWidth = 0.8;
      c.beginPath();
      for (let i = 0; i < 2 + w / 40; i++) {
        let cx = x + w * (0.15 + rt() * 0.7),
          cy = y - h + 3;
        c.moveTo(cx, cy);
        for (let j = 0; j < 4; j++) {
          cx += (rt() - 0.5) * 4;
          cy += 2 + rt() * 3;
          c.lineTo(cx, cy);
        }
      }
      c.stroke();
      speck(c, x, y - h, w, h, (w * h) / 16, 'L', 0.35, s.seed + 9);
      c.restore();
    }
    c.fillStyle = rgba(grass);
    rr(c, x + w * 0.02, y - h - 4, w * 0.96, 6, 3);
    c.fill();
    if (STY.tex) {
      const rt = rng(s.seed + 15);
      c.fillStyle = rgba(grass);
      c.beginPath();
      for (let gx = x + w * 0.03; gx < x + w * 0.97; gx += 1.6 + rt() * 2.4) {
        const gh = 1.5 + rt() * 3;
        c.moveTo(gx - 0.9, y - h - 3);
        c.lineTo(gx + (rt() - 0.5) * 1.4, y - h - 3 - gh);
        c.lineTo(gx + 0.9, y - h - 3);
      }
      c.fill();
      c.fillStyle = rgba(mixc(grass, dark, 0.45), 0.7);
      for (let gx = x + w * 0.04; gx < x + w * 0.96; gx += 2 + rt() * 4)
        c.fillRect(gx, y - h + 1 + rt() * 1.2, 1.4 + rt() * 2, 0.8);
    }
    c.fillStyle = rgba(mixc(grass, [255, 255, 255], 0.35));
    rr(c, x + w * 0.1, y - h - 4, w * 0.5, 1.6, 1);
    c.fill();
  }
}
const SEA_FEATURE_SPRITES = new Map();
function drawFeatures(c, P) {
  for (const f of W.feat) {
    const x = f.x - camX * 0.8;
    if (x < -60 || x > VW + 60) continue;
    // The spires and crystals have seeded, static silhouettes. Keep their live night glow separate.
    cached(
      c,
      'sea-feature-' + f.seed,
      PV,
      x - 43,
      HZ - f.h - 8,
      86,
      f.h + 16,
      ctx => paintSeaFeature(ctx, P, f, x),
      SEA_FEATURE_SPRITES,
      80
    );
    if (f.kind === 'crystal' && P.li > 0.2 && c === ctx)
      glows.push({ x, y: HZ - f.h * 0.4, r: 20 + f.h * 0.5, c: [190, 240, 255], a: 0.3 * P.li });
  }
}
function paintSeaFeature(c, P, f, x) {
  const r = rng(f.seed);
  if (f.kind === 'spire') {
    const col = mixc([238, 140, 170], P.sb, 0.3 + (1 - P.li) * 0.05),
      dk = mixc(col, P.md, 0.35),
      n = 1 + Math.floor(r() * 3);
    for (let j = 0; j < n; j++) {
      const sx = x + j * 9,
        h = f.h * (1 - j * 0.25),
        bend = (r() - 0.5) * 26,
        bw = 9 - j * 2;
      c.fillStyle = rgba(j % 2 ? dk : col);
      c.beginPath();
      c.moveTo(sx - bw, HZ + 2);
      c.quadraticCurveTo(sx - bw * 0.4 + bend * 0.3, HZ - h * 0.6, sx + bend, HZ - h);
      c.quadraticCurveTo(sx + bw * 0.5 + bend * 0.3, HZ - h * 0.55, sx + bw, HZ + 2);
      c.closePath();
      c.fill();
      c.fillStyle = rgba(mixc(col, [255, 255, 255], 0.4), 0.6);
      for (let q = 1; q < 4; q++) c.fillRect(sx - bw * (1 - q / 4) * 0.9 + (bend * q) / 6, HZ - (h * q) / 4, 3, 1.2);
    }
  } else {
    const col = mixc([170, 236, 248], P.sb, 0.25),
      n = 3 + Math.floor(r() * 3);
    for (let j = 0; j < n; j++) {
      const sx = x + (j - n / 2) * 6 + r() * 4,
        h = f.h * (0.4 + r() * 0.6),
        a = (r() - 0.5) * 0.5,
        w = 3 + r() * 3;
      c.save();
      c.translate(sx, HZ + 3);
      c.rotate(a);
      c.fillStyle = rgba(col, 0.9);
      c.beginPath();
      c.moveTo(-w, 0);
      c.lineTo(-w, -h * 0.8);
      c.lineTo(0, -h);
      c.lineTo(w, -h * 0.8);
      c.lineTo(w, 0);
      c.closePath();
      c.fill();
      c.fillStyle = rgba([255, 255, 255], 0.55);
      c.fillRect(-w + 0.8, -h * 0.78, 1.2, h * 0.74);
      c.restore();
    }
  }
}

/* ================= near objects ================= */
let glows = [],
  panes = [];
function pane(x, y, w, h, r) {
  panes.push([x, y, w, h, r]);
}
const AQUARIUM_SPRITES = new Map();
function drawHarbor(c, P) {
  const x0 = HARBOR_X - camX;
  if (x0 < -460 || x0 > VW + 420) return;
  // The people have separate bounds. Skip the heavy pier sprite once its own edge is offscreen.
  const pierLeft = x0 - 352,
    pierWidth = 524;
  if (pierLeft < VW + 2 && pierLeft + pierWidth > -2)
    cached(c, 'harbor', LIQ, pierLeft, WL - 134, pierWidth, 150, c => harborBody(c, P, x0));
  const px0 = x0 - 340,
    py = WL - 22,
    sx = px0 + 16,
    sy = py - 5 - 70,
    lx = px0 + 205,
    ax = sx + 12,
    ay = sy + 22,
    aw = 74,
    ah = 34;
  if (ax + aw > -24 && ax < VW + 24) {
    // Keep each fish's path smooth, but reuse its small tail poses in the main view and reflection.
    const poses = 12;
    for (const [i, fishId] of ['puffcod', 'wrasse', 'sunsnapper'].entries()) {
      const x = ax + 12 + ((T * MO(1, 0.65) * (8 + i * 5) + i * 30) % (aw - 24));
      const y = ay + 10 + i * 8;
      const pose = MO(Math.round(((T + i) * 9 * poses) / TAU) % poses, 0);
      cached(
        c,
        `aquarium-${fishId}-${pose}`,
        0,
        x - 10,
        y - 8,
        20,
        16,
        c => drawFish(c, FM[fishId], x, y, 12, i % 2 ? 1 : -1, (pose * TAU) / (9 * poses)),
        AQUARIUM_SPRITES,
        96
      );
    }
    cached(c, 'aquarium-front', 0, ax, ay, aw + 2, ah, c => {
      c.fillStyle = 'rgba(255,255,255,.35)';
      c.fillRect(ax + 4, ay + 3, 2, ah - 8);
      c.fillStyle = '#7cc873';
      for (let i = 0; i < 5; i++) {
        rr(c, ax + 6 + i * 15, ay + ah - 8 - (i % 2) * 4, 3, 8 + (i % 2) * 4, 1.5);
        c.fill();
      }
    });
  }
  pane(sx + 108, sy + 32, 12, 9, 2);
  pane(sx + 142, sy + 24, 18, 14, 2);
  pane(lx - 1.5, py - 56.5, 5, 4, 1);
  if (P.li > 0.1) {
    glows.push({ x: lx + 1, y: py - 54, r: 34, c: [255, 210, 120], a: 0.55 * P.li });
    glows.push({ x: sx + 120, y: sy + 34, r: 40, c: [255, 200, 110], a: 0.35 * P.li });
  }
  drawMiraHouse(c);
  for (const id of ['mira', 'kiki', 'bas']) drawFriend(c, id, py - 5);
  drawCat(c);
  drawRusty(c);
  drawFriend(c, 'marisol', py - 5); // where their routine has them (12b-life.js)
  drawFriend(c, 'tobi', py - 5);
}
function harborBody(c, P, x0) {
  const px0 = x0 - 340,
    px1 = x0 + 160,
    py = WL - 22;
  c.fillStyle = '#5b3f3a';
  for (let x = px0 + 8; x < px1; x += 34) {
    rr(c, x, py, 5, 34, 1.5);
    c.fill();
  }
  c.fillStyle = '#9a6a46';
  rr(c, px0, py - 5, px1 - px0, 6, 2);
  c.fill();
  c.fillStyle = '#c08a5a';
  c.fillRect(px0 + 2, py - 5, px1 - px0 - 4, 1.4);
  if (STY.tex) {
    const rp = rng(4);
    c.fillStyle = 'rgba(70,40,30,.55)';
    for (let x = px0 + 6; x < px1; x += 10 + rp() * 8) c.fillRect(x, py - 3.6, 0.7, 4.6);
    c.fillStyle = 'rgba(70,40,30,.3)';
    for (let i = 0; i < 40; i++) c.fillRect(px0 + rp() * (px1 - px0), py - 2.5 + rp() * 3, 3 + rp() * 9, 0.5);
    c.fillStyle = 'rgba(40,30,40,.25)';
    c.fillRect(px0, py + 1, px1 - px0, 1.5);
    speck(c, px0, py, px1 - px0, 34, 140, 'D', 0.35, 6, 1);
  }
  // shop
  const sx = px0 + 16,
    sw = 172,
    sh = 70,
    sy = py - 5 - sh;
  c.fillStyle = '#efe6cf';
  rr(c, sx, sy, sw, sh, 3);
  c.fill();
  c.fillStyle = '#d9ccb0';
  c.fillRect(sx + sw - 36, sy, 36, sh);
  if (STY.tex) {
    c.fillStyle = 'rgba(120,95,70,.16)';
    for (let i = sx + 6; i < sx + sw; i += 6.5) c.fillRect(i, sy + 6, 0.7, sh - 6);
    speck(c, sx, sy, sw, sh, 260, 'D', 0.3, 8, 0.9);
    c.fillStyle = 'rgba(60,40,60,.14)';
    c.fillRect(sx, sy + 5, sw, 4);
    c.fillStyle = 'rgba(60,40,60,.12)';
    c.fillRect(sx, sy + sh - 4, sw, 4);
  }
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  rr(c, sx, sy, sw, sh, 3);
  c.stroke();
  c.save();
  c.translate(sx + 30, sy - 14);
  c.rotate(-0.18);
  for (let i = 0; i < 3; i++) {
    c.fillStyle = '#4a78cc';
    rr(c, i * 26, 0, 24, 9, 1.5);
    c.fill();
    c.fillStyle = '#a9c4f2';
    c.fillRect(i * 26 + 2, 1.5, 20, 1);
    c.fillStyle = '#2f4f9a';
    c.fillRect(i * 26 + 8, 0, 0.8, 9);
    c.fillRect(i * 26 + 16, 0, 0.8, 9);
  }
  c.restore();
  c.fillStyle = '#c95b45';
  rr(c, sx - 8, sy - 6, sw + 16, 9, 3);
  c.fill();
  for (let i = 0; i < 18; i++) {
    c.fillStyle = i % 2 ? '#fff4e6' : '#c95b45';
    c.beginPath();
    c.arc(sx - 4 + i * 10.4, sy + 3, 5.2, 0, Math.PI);
    c.fill();
  }
  // aquarium window
  const ax = sx + 12,
    ay = sy + 22,
    aw = 74,
    ah = 34;
  const ag = c.createLinearGradient(0, ay, 0, ay + ah);
  ag.addColorStop(0, '#9ff0f6');
  ag.addColorStop(1, '#3fb8d0');
  c.fillStyle = '#3b3458';
  rr(c, ax - 2, ay - 2, aw + 4, ah + 4, 4);
  c.fill();
  c.fillStyle = ag;
  rr(c, ax, ay, aw, ah, 3);
  c.fill();
  // door & window
  c.fillStyle = '#3b3458';
  rr(c, sx + 102, sy + 26, 24, sh - 26, 2);
  c.fill();
  c.fillStyle = '#9a6236';
  rr(c, sx + 104, sy + 28, 20, sh - 28, 1);
  c.fill();
  c.fillStyle = mixcS([150, 190, 230], [255, 215, 122], P.li);
  rr(c, sx + 108, sy + 32, 12, 9, 2);
  c.fill();
  c.fillStyle = '#3b3458';
  rr(c, sx + 140, sy + 22, 22, 18, 3);
  c.fill();
  c.fillStyle = mixcS([150, 190, 230], [255, 215, 122], P.li);
  rr(c, sx + 142, sy + 24, 18, 14, 2);
  c.fill();
  // sign
  c.fillStyle = '#7a5a40';
  rr(c, sx + 46, sy - 30, 86, 17, 4);
  c.fill();
  c.fillStyle = '#f6e6be';
  c.font = '600 11px Fredoka, sans-serif';
  c.textAlign = 'center';
  c.fillText("Marisol's", sx + 89, sy - 18);
  // crates
  c.fillStyle = '#b07a4a';
  rr(c, sx + sw + 8, py - 17, 14, 12, 2);
  c.fill();
  rr(c, sx + sw + 24, py - 17, 14, 12, 2);
  c.fill();
  rr(c, sx + sw + 16, py - 29, 14, 12, 2);
  c.fill();
  c.strokeStyle = 'rgba(80,50,30,.5)';
  c.lineWidth = 0.8;
  for (const [a, b] of [
    [8, 17],
    [24, 17],
    [16, 29]
  ]) {
    c.beginPath();
    c.moveTo(sx + sw + a, py - b);
    c.lineTo(sx + sw + a + 14, py - b + 12);
    c.stroke();
  }
  // Tobi's slipway shed
  const tx = px0 + 232;
  c.fillStyle = '#8a5a3a';
  rr(c, tx, py - 46, 56, 41, 2);
  c.fill();
  c.fillStyle = '#6d4428';
  for (let i = 0; i < 7; i++) c.fillRect(tx + 3 + i * 8, py - 44, 1, 38);
  c.fillStyle = '#4a6a8a';
  c.beginPath();
  c.moveTo(tx - 6, py - 44);
  c.lineTo(tx + 28, py - 62);
  c.lineTo(tx + 62, py - 44);
  c.closePath();
  c.fill();
  c.fillStyle = '#f6e6be';
  rr(c, tx + 8, py - 38, 40, 11, 3);
  c.fill();
  c.fillStyle = '#5a3a2a';
  c.font = '600 8px Fredoka, sans-serif';
  c.fillText('Tobi · Ships', tx + 28, py - 30);
  // lamp post
  const lx = px0 + 205;
  c.fillStyle = '#3b3458';
  c.fillRect(lx, py - 52, 2, 47);
  rr(c, lx - 3, py - 58, 8, 7, 2);
  c.fill();
  c.fillStyle = mixcS([240, 230, 200], [255, 228, 138], P.li);
  rr(c, lx - 1.5, py - 56.5, 5, 4, 1);
  c.fill();
}

function drawRoute(c, P) {
  if (!S.lit.b1) return;
  const a0 = ROUTE1[0] - camX,
    a1 = ROUTE1[1] - camX;
  if (a1 < -20 || a0 > VW + 20) return;
  const x0 = Math.max(a0, -20),
    x1 = Math.min(a1, VW + 20),
    al = 0.22 + 0.25 * P.li;
  for (let i = 0; i < 3; i++) {
    const y = WL + 4 + i * 6;
    c.fillStyle = `rgba(255,214,110,${al * (1 - i * 0.25)})`;
    for (let x = x0 - ((T * MO(40, 14) + i * 23) % 46); x < x1; x += 46) {
      const w = 22 + 6 * Math.sin(x * 0.07 + i);
      if (x + w < x0 || x > x1) continue;
      rr(c, Math.max(x, x0), y + Math.sin(T * 2 + x * 0.05) * 1, Math.min(w, x1 - x), 1.6, 0.8);
      c.fill();
    }
  }
  if (P.li > 0.1)
    for (let x = Math.ceil((camX + x0) / 160) * 160; x < camX + x1; x += 160)
      glows.push({ x: x - camX, y: WL + 8, r: 26, c: [255, 210, 120], a: 0.2 * P.li });
}
function drawHot(c, P) {
  for (const h of W.hot || []) {
    const x = h.x - camX;
    if (x < -60 || x > VW + 60) continue;
    for (let i = 0; i < 3; i++) {
      const k = (T * 0.5 + i / 3) % 1;
      c.strokeStyle = `rgba(255,255,255,${0.45 * (1 - k)})`;
      c.lineWidth = 1;
      ell(c, x, WL + 10, 10 + k * 32, (10 + k * 32) * 0.22);
      c.stroke();
    }
    const r = rng((Math.floor(T * 2) + h.x) | 0);
    c.fillStyle = 'rgba(255,255,255,.75)';
    for (let i = 0; i < 4; i++) {
      circ(c, x + (r() - 0.5) * 34, WL + 8 + r() * 6, 0.8 + r() * 1.2);
      c.fill();
    }
    if (P.li > 0.1) glows.push({ x, y: WL + 10, r: 22, c: [140, 240, 255], a: 0.25 * P.li });
  }
}
function drawBeacon(c, P) {
  const bx = BEACON_X - camX;
  if (bx < -300 || bx > VW + 560) return;
  const ix = bx + 690,
    py = WL - 18,
    lit = !!S.lit.b1;
  cached(c, 'beacon', LIQ * 2 + (lit ? 1 : 0), bx - 126, WL - 206, 572, 222, c => beaconBody(c, P, bx, lit));
  const hx = ix - 400,
    hy0 = WL - 50,
    tx = ix - 316,
    tb = WL - 50,
    th = 118;
  pane(hx + 7, hy0 - 24, 12, 10, 2);
  if (P.li > 0.1) glows.push({ x: hx + 13, y: hy0 - 19, r: 26, c: [255, 200, 110], a: 0.35 * P.li });
  if (lit) {
    glows.push({ x: tx, y: tb - th - 10, r: 46, c: [255, 220, 130], a: 0.75 });
    beam = { x: tx, y: tb - th - 10 };
  } else {
    // Dim, not dark: Pell has kept a weak, slow blink going for forty years (steady with Reduce motion)
    const pulse = CALM ? 0.45 : Math.max(0, Math.sin(T * 1.3)) ** 4;
    c.fillStyle = `rgba(255,214,140,${0.3 + 0.6 * pulse})`;
    circ(c, tx, tb - th - 10, 2.4);
    c.fill();
    glows.push({ x: tx, y: tb - th - 10, r: 20, c: [255, 210, 130], a: 0.1 + 0.35 * pulse });
  }
  // Old Pell on the pier
  drawFriend(c, 'pell', py - 5);
  if (!S.met.pell) {
    const a = 0.6 + 0.4 * Math.sin(T * 3);
    const my = py - 52 + Math.sin(T * 2) * MO(1.5, 0.5);
    c.fillStyle = '#fff8e6';
    c.strokeStyle = OUT;
    c.lineWidth = 1;
    rr(c, bx + 193, my - 12, 14, 14, 5);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(bx + 197, my + 2);
    c.lineTo(bx + 200, my + 6);
    c.lineTo(bx + 203, my + 2);
    c.fill();
    c.fillStyle = '#e8574a';
    c.font = '700 12px Fredoka, sans-serif';
    c.textAlign = 'center';
    c.fillText('!', bx + 200, my);
    glows.push({ x: bx + 200, y: my - 5, r: 16, c: [255, 220, 140], a: 0.3 * a });
  }
}
function beaconBody(c, P, bx, lit) {
  const ix = bx + 690,
    py = WL - 18;
  // pier
  const p0 = bx - 120,
    p1 = bx + 270;
  c.fillStyle = '#5b3f3a';
  for (let x = p0 + 6; x < p1; x += 30) {
    rr(c, x, py, 5, 30, 1.5);
    c.fill();
  }
  c.fillStyle = '#9a6a46';
  rr(c, p0, py - 5, p1 - p0, 6, 2);
  c.fill();
  c.fillStyle = '#c08a5a';
  c.fillRect(p0 + 2, py - 5, p1 - p0 - 4, 1.4);
  if (STY.tex) {
    c.fillStyle = 'rgba(70,40,30,.5)';
    for (let x = p0 + 8; x < p1; x += 13) c.fillRect(x, py - 3.6, 0.7, 4.6);
  }
  // rocks
  c.fillStyle = '#7a7090';
  c.beginPath();
  c.moveTo(ix - 460, WL + 4);
  c.quadraticCurveTo(ix - 452, WL - 34, ix - 410, WL - 44);
  c.lineTo(ix - 335, WL - 52);
  c.quadraticCurveTo(ix - 280, WL - 50, ix - 264, WL - 26);
  c.lineTo(ix - 252, WL + 4);
  c.closePath();
  c.fill();
  c.fillStyle = '#5e5676';
  c.beginPath();
  c.moveTo(ix - 310, WL - 51);
  c.quadraticCurveTo(ix - 276, WL - 48, ix - 264, WL - 26);
  c.lineTo(ix - 252, WL + 4);
  c.lineTo(ix - 300, WL + 4);
  c.closePath();
  c.fill();
  if (STY.tex) speck(c, ix - 460, WL - 52, 210, 56, 160, 'D', 0.35, 21, 1);
  c.fillStyle = '#7cc873';
  rr(c, ix - 444, WL - 50, 150, 6, 3);
  c.fill();
  c.fillStyle = '#5ea85e';
  rr(c, ix - 430, WL - 46, 120, 3, 1.5);
  c.fill();
  // Pell's hut
  const hx = ix - 400,
    hy0 = WL - 50;
  c.fillStyle = '#d9c7a4';
  rr(c, hx, hy0 - 34, 46, 34, 2);
  c.fill();
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  rr(c, hx, hy0 - 34, 46, 34, 2);
  c.stroke();
  c.fillStyle = '#3d4f7a';
  c.beginPath();
  c.moveTo(hx - 6, hy0 - 32);
  c.lineTo(hx + 23, hy0 - 50);
  c.lineTo(hx + 52, hy0 - 32);
  c.closePath();
  c.fill();
  c.fillStyle = '#6d4428';
  rr(c, hx + 27, hy0 - 22, 12, 22, 1.5);
  c.fill();
  c.fillStyle = mixcS([150, 190, 230], [255, 215, 122], P.li);
  rr(c, hx + 7, hy0 - 24, 12, 10, 2);
  c.fill();
  c.fillStyle = '#5a4a4a';
  c.fillRect(hx + 34, hy0 - 52, 5, 12);
  // lighthouse
  const tx = ix - 316,
    tb = WL - 50,
    th = 118;
  c.fillStyle = '#f2ebd8';
  c.beginPath();
  c.moveTo(tx - 17, tb);
  c.lineTo(tx - 11, tb - th);
  c.lineTo(tx + 11, tb - th);
  c.lineTo(tx + 17, tb);
  c.closePath();
  c.fill();
  c.save();
  c.clip();
  c.fillStyle = '#c95b45';
  for (let i = 0; i < 3; i++) c.fillRect(tx - 20, tb - 26 - i * 36, 40, 14);
  c.fillStyle = 'rgba(60,40,60,.14)';
  c.fillRect(tx + 3, tb - th, 20, th);
  if (STY.tex) speck(c, tx - 17, tb - th, 34, th, 90, 'D', 0.3, 31, 0.9);
  c.restore();
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(tx - 17, tb);
  c.lineTo(tx - 11, tb - th);
  c.lineTo(tx + 11, tb - th);
  c.lineTo(tx + 17, tb);
  c.stroke();
  c.fillStyle = '#3b3458';
  rr(c, tx - 5, tb - 20, 10, 20, 2);
  c.fill();
  rr(c, tx - 15, tb - th - 3, 30, 4, 1.5);
  c.fill();
  const lamp = lit ? '#ffe08a' : '#8f9ab0';
  c.fillStyle = lamp;
  rr(c, tx - 8, tb - th - 17, 16, 14, 2);
  c.fill();
  c.strokeStyle = '#3b3458';
  c.lineWidth = 1.2;
  for (const d of [-8, -2.7, 2.7, 8]) {
    c.beginPath();
    c.moveTo(tx + d, tb - th - 17);
    c.lineTo(tx + d, tb - th - 3);
    c.stroke();
  }
  c.fillStyle = '#3b3458';
  c.beginPath();
  c.moveTo(tx - 11, tb - th - 17);
  c.lineTo(tx, tb - th - 28);
  c.lineTo(tx + 11, tb - th - 17);
  c.closePath();
  c.fill();
  c.fillRect(tx - 0.8, tb - th - 33, 1.6, 6);
}
let beam = null;
function drawBeam(c, P) {
  if (!beam) return;
  const a = T * MO(0.7, 0.25),
    len = 520,
    sp = 0.09,
    k = Math.cos(a);
  c.save();
  c.globalCompositeOperation = 'lighter';
  c.translate(beam.x, beam.y);
  const w = Math.abs(k),
    dirn = k >= 0 ? 1 : -1,
    al = (0.12 + 0.2 * (1 - P.li * 0)) * (0.35 + 0.65 * w) * (0.55 + P.li * 0.45);
  const g = c.createLinearGradient(0, 0, dirn * len * w, 0);
  g.addColorStop(0, `rgba(255,230,150,${al})`);
  g.addColorStop(1, 'rgba(255,230,150,0)');
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(0, -2);
  c.lineTo(dirn * len * w, -len * sp * (0.4 + w));
  c.lineTo(dirn * len * w, len * sp * (0.4 + w) * 0.6);
  c.lineTo(0, 2);
  c.closePath();
  c.fill();
  c.restore();
  beam = null;
}
const mixcS = (a, b, t) => rgba(mixc(a, b, t));
const hexc = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
function drawBuoys(c, P) {
  for (const bx of [ZONES[1].x0, ZONES[2].x0, ...(buoyRace && buoyRace.day === S.day ? [RACE_BUOY] : [])]) {
    const x = bx - camX;
    if (x < -30 || x > VW + 30) continue;
    const y = WL - 4 + Math.sin(T * 2 + bx) * 1.5;
    c.fillStyle = bx === RACE_BUOY ? '#e89950' : '#e8574a';
    c.beginPath();
    c.moveTo(x - 7, y);
    c.lineTo(x - 4, y - 18);
    c.lineTo(x + 4, y - 18);
    c.lineTo(x + 7, y);
    c.closePath();
    c.fill();
    c.fillStyle = '#fff';
    c.fillRect(x - 5.2, y - 11, 10.4, 4);
    c.fillStyle = '#3b3458';
    c.fillRect(x - 1, y - 26, 2, 8);
    const on = Math.sin(T * 3) > 0;
    c.fillStyle = on ? '#ffe48a' : '#a08a50';
    circ(c, x, y - 27, 2.5);
    c.fill();
    if (on) glows.push({ x, y: y - 27, r: 16, c: [255, 220, 120], a: 0.35 + P.li * 0.4 });
  }
}
function drawPickups(c, P) {
  for (const p of W.pick) {
    if (S.picked.includes(p.i)) continue;
    const x = p.x - camX;
    if (x < -30 || x > VW + 30) continue;
    const y = WL - 2 + Math.sin(T * 2 + p.ph) * 1.6;
    drawItemShape(c, p.type, x, y, 1);
    const a = 0.5 + 0.5 * Math.sin(T * 4 + p.ph);
    c.fillStyle = `rgba(255,255,255,${a})`;
    c.beginPath();
    c.moveTo(x, y - 18);
    c.lineTo(x + 1.4, y - 14.4);
    c.lineTo(x + 5, y - 13);
    c.lineTo(x + 1.4, y - 11.6);
    c.lineTo(x, y - 8);
    c.lineTo(x - 1.4, y - 11.6);
    c.lineTo(x - 5, y - 13);
    c.lineTo(x - 1.4, y - 14.4);
    c.closePath();
    c.fill();
  }
}
function drawItemShape(c, type, x, y, s) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  if (type === 'driftwood') {
    c.fillStyle = '#a27150';
    rr(c, -12, -4, 24, 7, 3.5);
    c.fill();
    c.stroke();
    c.fillStyle = '#c8976c';
    c.fillRect(-9, -2.5, 14, 1);
    c.fillStyle = '#7a5038';
    circ(c, 10, -0.5, 2);
    c.fill();
  } else if (type === 'kelp') {
    c.fillStyle = '#4e9a5a';
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.ellipse(i * 3.4, -4, 2.4, 6, i * 0.25, 0, TAU);
      c.fill();
    }
    c.fillStyle = '#7cc873';
    ell(c, 0, -1, 9, 3);
    c.fill();
  } else if (type === 'scrap') {
    c.fillStyle = '#8f98a8';
    rr(c, -8, -10, 16, 12, 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#6a7284';
    c.fillRect(-8, -5, 16, 2);
    c.fillStyle = '#c9a14a';
    circ(c, -4, -8, 1.2);
    c.fill();
    circ(c, 4, -8, 1.2);
    c.fill();
  } else if (type === 'glass') {
    c.fillStyle = '#aef0fa';
    c.beginPath();
    c.moveTo(-5, 1);
    c.lineTo(-3, -12);
    c.lineTo(1, -15);
    c.lineTo(4, -10);
    c.lineTo(5, 1);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#fff';
    c.fillRect(-1.5, -11, 1, 9);
  } else if (type === 'bottle') {
    c.fillStyle = 'rgba(170,230,210,.9)';
    rr(c, -6, -8, 12, 9, 4);
    c.fill();
    c.stroke();
    c.fillRect(4, -6, 5, 4);
    c.fillStyle = '#f6e6be';
    c.fillRect(-3, -6, 6, 5);
    c.fillStyle = '#9a6236';
    c.fillRect(9, -5.5, 2, 3);
  } else if (type === 'scales') {
    for (let i = 0; i < 4; i++) {
      c.fillStyle = ['#bff3ff', '#f5c6e7', '#c4b0f2', '#9fe9f0'][i];
      ell(c, -6 + i * 4, -4 - (i % 2) * 3, 4, 3);
      c.fill();
    }
  } else if (type === 'fillet') {
    c.fillStyle = '#ffb6a0';
    ell(c, 0, -4, 11, 5);
    c.fill();
    c.stroke();
    c.strokeStyle = '#fff3ea';
    c.beginPath();
    for (let i = -6; i < 8; i += 4) {
      c.moveTo(i, -8);
      c.lineTo(i - 2, 0);
    }
    c.stroke();
  } else if (type === 'grilled') {
    c.fillStyle = '#e8e2d4';
    ell(c, 0, 0, 13, 3.5);
    c.fill();
    c.fillStyle = '#d0784a';
    ell(c, 0, -4, 10, 4.5);
    c.fill();
    c.strokeStyle = '#7a3a20';
    c.lineWidth = 1.2;
    c.beginPath();
    for (let i = -6; i < 8; i += 4) {
      c.moveTo(i, -8);
      c.lineTo(i - 3, -1);
    }
    c.stroke();
  } else if (type === 'soup') {
    c.fillStyle = '#e8e2d4';
    c.beginPath();
    c.arc(0, -6, 11, 0, Math.PI);
    c.fill();
    c.stroke();
    c.fillStyle = '#7cc873';
    ell(c, 0, -6, 10, 2.4);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.7)';
    for (let i = -1; i <= 1; i++) {
      c.beginPath();
      c.ellipse(i * 4, -13, 1, 3, 0, 0, TAU);
      c.fill();
    }
  } else if (CROPS[type] && CROPS[type].seasons.some(season => season > 0)) {
    c.fillStyle = CROPS[type].l;
    ell(c, 0, -5, 8, 5);
    c.fill();
    c.stroke();
    c.fillStyle = '#99bd80';
    ell(c, 2, -11, 3, 1.5);
    c.fill();
  } else if (type === 'steadyfloat') {
    c.fillStyle = '#f6dfb2';
    ell(c, 0, -7, 5, 8);
    c.fill();
    c.stroke();
    c.fillStyle = '#ce7488';
    rr(c, -4, -7, 8, 5, 2);
    c.fill();
  } else if (type === 'compost') {
    c.fillStyle = '#7a584b';
    rr(c, -7, -11, 14, 12, 3);
    c.fill();
    c.stroke();
    c.fillStyle = '#adc778';
    c.fillRect(-3, -8, 6, 3);
  } else if (type === 'plaindish' || yearDishes.some(row => row[0] === type)) {
    c.fillStyle = '#f5e5cd';
    ell(c, 0, -2, 11, 4);
    c.fill();
    c.stroke();
    c.fillStyle = '#d4a36e';
    ell(c, 0, -5, 7, 3.5);
    c.fill();
    c.fillStyle = '#8dbc85';
    ell(c, 2, -7, 3, 1);
    c.fill();
  } else if (type === 'riceball') {
    c.fillStyle = '#fbf6ea';
    c.beginPath();
    c.moveTo(0, -14);
    c.quadraticCurveTo(11, 0, 8, 1);
    c.lineTo(-8, 1);
    c.quadraticCurveTo(-11, 0, 0, -14);
    c.fill();
    c.stroke();
    c.fillStyle = '#2f4a3a';
    rr(c, -5, -5, 10, 6, 1);
    c.fill();
  } else if (type === 'tea') {
    c.fillStyle = '#f6efe0';
    rr(c, -6, -10, 12, 11, 3);
    c.fill();
    c.stroke();
    c.strokeStyle = '#f6efe0';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(7, -5, 3, -1.4, 1.4);
    c.stroke();
    c.fillStyle = '#9fc070';
    c.fillRect(-5, -9, 10, 2);
  } else if (type === 'shell') {
    for (const [dx, col] of [
      [-5, '#f6dcc8'],
      [5, '#f5c6d8']
    ]) {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(dx, 0);
      c.arc(dx, 0, 6.5, Math.PI * 1.05, Math.PI * 1.95);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = 'rgba(150,100,90,.6)';
      c.beginPath();
      for (let a = 1.2; a < 1.9; a += 0.17) {
        c.moveTo(dx, 0);
        c.lineTo(dx + Math.cos(a * Math.PI) * 6, Math.sin(a * Math.PI) * 6);
      }
      c.stroke();
      c.strokeStyle = OUT;
    }
  } else if (type === 'moss') {
    c.fillStyle = '#5f9a4e';
    ell(c, 0, -3, 11, 5);
    c.fill();
    c.stroke();
    c.fillStyle = '#86c06a';
    for (const [dx, dy] of [
      [-5, -5],
      [2, -6],
      [6, -3],
      [-1, -2]
    ]) {
      circ(c, dx, dy, 2);
      c.fill();
    }
  } else if (type === 'guano') {
    c.fillStyle = '#c9b08a';
    rr(c, -8, -12, 16, 13, 4);
    c.fill();
    c.stroke();
    c.fillStyle = '#a08a68';
    c.fillRect(-4, -14, 8, 3);
    c.fillStyle = '#fbf8f0';
    ell(c, -1, -6, 5, 2.6);
    c.fill();
  } else if (type === 'radish') {
    c.fillStyle = '#6fbf63';
    ell(c, -3, -12, 2.4, 5);
    c.fill();
    ell(c, 3, -12, 2.4, 5);
    c.fill();
    c.fillStyle = '#f07aa0';
    ell(c, 0, -3, 6.5, 5.5);
    c.fill();
    c.stroke();
    c.fillStyle = '#ffd1e0';
    c.fillRect(-3, -6, 2, 2);
  } else if (type === 'lettuce') {
    c.fillStyle = '#5ea85e';
    circ(c, 0, -5, 8.5);
    c.fill();
    c.stroke();
    c.fillStyle = '#8fd86a';
    circ(c, -1, -6, 5.5);
    c.fill();
    c.fillStyle = '#c4f0a0';
    circ(c, -2, -7, 2.4);
    c.fill();
  } else if (type === 'potato') {
    c.fillStyle = '#d8b07a';
    ell(c, 0, -4, 9, 6);
    c.fill();
    c.stroke();
    c.fillStyle = '#b08a5a';
    for (const [dx, dy] of [
      [-4, -5],
      [2, -2],
      [4, -6]
    ]) {
      circ(c, dx, dy, 0.9);
      c.fill();
    }
  } else if (type === 'moonbean') {
    c.fillStyle = '#c4b8f6';
    for (const dx of [-5, 0, 5]) {
      ell(c, dx, -5, 2.6, 7);
      c.fill();
      c.stroke();
    }
    c.fillStyle = '#5f9a6a';
    c.fillRect(-6, -13, 12, 2);
  } else if (type === 'cauli') {
    c.fillStyle = '#79b86a';
    ell(c, -6, -3, 5, 3);
    c.fill();
    ell(c, 6, -3, 5, 3);
    c.fill();
    c.fillStyle = '#fff0ea';
    circ(c, 0, -6, 7.5);
    c.fill();
    c.stroke();
    c.fillStyle = '#f5a6a0';
    for (const [dx, dy] of [
      [-3, -8],
      [2, -5],
      [1, -10],
      [-1, -4]
    ]) {
      circ(c, dx, dy, 1.2);
      c.fill();
    }
  } else if (type === 'bait') {
    c.fillStyle = '#ffd76a';
    c.beginPath();
    c.moveTo(0, -12);
    c.quadraticCurveTo(7, -4, 0, 1);
    c.quadraticCurveTo(-7, -4, 0, -12);
    c.fill();
    c.stroke();
    c.fillStyle = 'rgba(255,240,180,.8)';
    circ(c, -1, -5, 2);
    c.fill();
  }
  c.restore();
}
