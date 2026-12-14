'use strict';
/* Halcyon Drift · 09-draw-sea.js
   Drawing fish, composing the sea scene (layers, reflections, glows), and ambient life.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= fish drawing ================= */
function drawFish(c, f, x, y, L, dir, t) {
  c.save();
  c.translate(x, y);
  c.scale(dir, 1);
  const wag = Math.sin(t * 9) * 0.18,
    col = f.c;
  if (f.glow) {
    const g = c.createRadialGradient(0, 0, 0, 0, 0, L * 0.9);
    g.addColorStop(0, hexA(f.glow, 0.35));
    g.addColorStop(1, hexA(f.glow, 0));
    c.fillStyle = g;
    circ(c, 0, 0, L * 0.9);
    c.fill();
  }
  const bodyGrad = ry => {
    const g = c.createLinearGradient(0, -ry, 0, ry);
    g.addColorStop(0, col[2]);
    g.addColorStop(0.5, col[1]);
    g.addColorStop(1, col[0]);
    return g;
  };
  if (f.shape === 'eel') {
    c.lineCap = 'round';
    c.strokeStyle = col[1];
    c.lineWidth = L * 0.12;
    c.beginPath();
    for (let i = 0; i <= 12; i++) {
      const px = L * 0.5 - (i * L) / 12,
        py = Math.sin(t * 5 + i * 0.7) * L * 0.06 * (i / 12);
      i ? c.lineTo(px, py) : c.moveTo(px, py);
    }
    c.stroke();
    c.fillStyle = f.glow || '#fff';
    for (let i = 2; i < 12; i += 2) {
      const px = L * 0.5 - (i * L) / 12,
        py = Math.sin(t * 5 + i * 0.7) * L * 0.06 * (i / 12);
      circ(c, px, py, L * 0.025);
      c.fill();
    }
    c.fillStyle = '#fff';
    circ(c, L * 0.44, -L * 0.02, L * 0.03);
    c.fill();
  } else if (f.shape === 'jelly') {
    const pu = 1 + Math.sin(t * 3) * 0.08;
    c.fillStyle = hexA(col[1], 0.75);
    c.beginPath();
    c.ellipse(0, 0, L * 0.4 * pu, (L * 0.32) / pu, 0, Math.PI, TAU);
    c.fill();
    c.strokeStyle = hexA(col[2], 0.7);
    c.lineWidth = L * 0.03;
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.moveTo(i * L * 0.12, 0);
      c.quadraticCurveTo(i * L * 0.12 + Math.sin(t * 3 + i) * L * 0.1, L * 0.3, i * L * 0.1, L * 0.6);
      c.stroke();
    }
    c.fillStyle = hexA(col[0], 0.8);
    ell(c, -L * 0.1, -L * 0.18, L * 0.1, L * 0.05);
    c.fill();
  } else if (f.shape === 'ray') {
    const fl = Math.sin(t * 4) * 0.3;
    c.fillStyle = bodyGrad(L * 0.1);
    c.beginPath();
    c.moveTo(L * 0.4, 0);
    c.quadraticCurveTo(0, -L * (0.42 + fl * 0.3), -L * 0.3, 0);
    c.quadraticCurveTo(0, L * (0.12 - fl * 0.1), L * 0.4, 0);
    c.fill();
    c.strokeStyle = col[2];
    c.lineWidth = L * 0.025;
    c.beginPath();
    c.moveTo(-L * 0.3, 0);
    c.quadraticCurveTo(-L * 0.55, Math.sin(t * 3) * L * 0.06, -L * 0.75, 0);
    c.stroke();
    c.fillStyle = '#fff';
    circ(c, L * 0.26, -L * 0.06, L * 0.03);
    c.fill();
  } else {
    const ry = L * (f.shape === 'round' ? 0.3 : f.shape === 'tuna' ? 0.2 : 0.16);
    c.fillStyle = col[1];
    c.beginPath();
    c.moveTo(-L * 0.38, 0);
    c.lineTo(-L * 0.58, -ry * (f.shape === 'tuna' ? 1.3 : 1) + wag * L * 0.3);
    c.quadraticCurveTo(-L * 0.5, wag * L * 0.2, -L * 0.58, ry * (f.shape === 'tuna' ? 1.3 : 1) + wag * L * 0.3);
    c.closePath();
    c.fill();
    c.fillStyle = col[2];
    c.beginPath();
    c.moveTo(-L * 0.05, -ry * 0.9);
    c.quadraticCurveTo(-L * 0.2, -ry * 1.6, -L * 0.28, -ry * 0.7);
    c.closePath();
    c.fill();
    c.fillStyle = bodyGrad(ry);
    c.beginPath();
    c.ellipse(0, 0, L * 0.42, ry, 0, 0, TAU);
    c.fill();
    if (f.stripes) {
      c.fillStyle = hexA(col[2], 0.55);
      for (let i = -1; i <= 1; i++) {
        c.beginPath();
        c.ellipse(i * L * 0.14, 0, L * 0.03, ry * 0.9, 0, 0, TAU);
        c.fill();
      }
    }
    if (f.shape === 'tuna') {
      c.fillStyle = hexA('#ffffff', 0.8);
      const r = rng(11);
      for (let i = 0; i < 6; i++) {
        circ(c, -L * 0.25 + r() * L * 0.45, -ry * 0.6 + r() * ry * 0.5, L * 0.012 + 0.3);
        c.fill();
      }
    }
    c.fillStyle = hexA('#ffffff', 0.35);
    c.beginPath();
    c.ellipse(L * 0.05, -ry * 0.45, L * 0.22, ry * 0.18, 0, 0, TAU);
    c.fill();
    c.fillStyle = col[2];
    c.beginPath();
    c.ellipse(-L * 0.02, ry * 0.35, L * 0.08, ry * 0.2, 0.5 + wag, 0, TAU);
    c.fill();
    c.fillStyle = '#fff';
    circ(c, L * 0.26, -ry * 0.2, Math.max(1, L * 0.045));
    c.fill();
    c.fillStyle = '#1f1a3a';
    circ(c, L * 0.27, -ry * 0.2, Math.max(0.6, L * 0.026));
    c.fill();
  }
  c.restore();
}
const hexA = (h, a) => rgba(hx(h), a);

/* ================= sea scene render ================= */
// near things (piers, boat, lighthouse) only live in a band around the waterline: tint and copy just that band
function nearBand(s, h) {
  return [
    Math.max(0, Math.floor(toPxY(WL - 216) * s)),
    Math.min(h, Math.ceil(toPxY(WL + (ONE_KETTLE && S.leg.rest.pump && s === 1 ? 96 : 22)) * s))
  ];
}
// Only the full-size pass draws people. Speech is composited after the mirror copy.
let nearS = 1;
function paintNear(x, cvs, s, P) {
  nearS = s;
  const [y0, y1] = nearBand(s, cvs.height);
  x.setTransform(1, 0, 0, 1, 0, 0);
  // Nothing survives between frames. Full clears let the browser discard the old
  // backing store instead of copying it while the previous reflection is in flight.
  x.clearRect(0, 0, cvs.width, cvs.height);
  view(x, s);
  drawHarbor(x, P);
  paintLagoonSanctuary(x, P);
  drawRingLandmarks(x);
  drawYearSources(x);
  drawRaft(x, P);
  drawBeacon(x, P);
  drawBuoys(x, P);
  drawOndo(x, P);
  drawPickups(x, P);
  drawBoat(x, P);
  drawGulls(x);
  if (zoomT < 0.5 && S.leg.tarp) drawPenny(x);
  const tintA = P.aa * (zoomT > 0.5 ? 0.35 : 0.62);
  if (tintA > 0.01) {
    x.setTransform(1, 0, 0, 1, 0, 0);
    x.globalCompositeOperation = 'source-atop';
    x.fillStyle = rgba(P.am, tintA);
    x.fillRect(0, y0, cvs.width, y1 - y0);
    x.globalCompositeOperation = 'source-over';
    if (P.li > 0.05) {
      view(x, s);
      x.fillStyle = `rgba(255,214,122,${P.li})`;
      for (const p of panes) {
        rr(x, p[0], p[1], p[2], p[3], p[4]);
        x.fill();
      }
    }
  }
}
function renderSea(P) {
  // Paint the lit harbor and boat together before projecting the reflection.
  glows = [];
  panes = [];
  const daylight = harborDaylight(P);
  paintNear(nc, near, 1, P);
  // main: sky
  const c = ctx;
  c.setTransform(1, 0, 0, 1, 0, 0);
  drawSky(c, P);
  view(c);
  if (daylight < 1) {
    drawClouds(c, P, false);
    drawMoon(c, P);
    drawMesas(c, P, true);
  }
  // reflection canvas
  const hzPx = clamp(Math.floor(toPxY(HZ)), 0, cv.height),
    hzR = Math.floor(hzPx * RS);
  rc.setTransform(1, 0, 0, 1, 0, 0);
  rc.clearRect(0, 0, refl.width, refl.height);
  view(rc, RS);
  rc.translate(0, 2 * HZ);
  rc.scale(1, -1);
  if (daylight < 1) drawMoon(rc, P);
  mirrorScenery = hzR < refl.height;
  try {
    if (daylight < 1) {
      drawClouds(c, P, true);
      if (mirrorScenery && cloudArt(P)) paintedSkyline(rc, P, true);
      drawMesas(c, P, false);
      drawCoasts(c, P);
      drawFeatures(c, P);
    }
    drawIslands(c, P, daylight);
    if (daylight) {
      drawHarborDistance(c, daylight, P);
      if (mirrorScenery) drawHarborDistance(rc, daylight, P);
    }
  } finally {
    mirrorScenery = false;
  }
  if (zoomT < 0.5 && S.ev?.id === 'rainbow') drawSurprise(c);
  drawShooting(c, P);
  drawBirds(c, P);
  const wlPx = toPxY(WL);
  rc.setTransform(1, 0, 0, -1, 0, 2 * wlPx * RS);
  rc.globalAlpha = 0.9;
  // Only pixels above the waterline that can land inside the viewport contribute.
  // Mirror the already lit layer, including the moving actors, at the original half resolution.
  const [top, bottomNear] = nearBand(1, near.height);
  const first = Math.max(top, Math.floor(2 * wlPx - cv.height) - 2);
  const height = Math.min(bottomNear, Math.ceil(wlPx)) - first;
  if (height > 0) rc.drawImage(near, 0, first, near.width, height, 0, first * RS, near.width * RS, height * RS);
  rc.globalAlpha = 1;
  // water
  view(c);
  const bottom = VH - oy + 40 / zoom;
  const wg = c.createLinearGradient(0, HZ, 0, VH0 + 20);
  const shallows = daylight ? mixc(P.wt, [40, 162, 151], daylight * 0.78) : P.wt;
  wg.addColorStop(0, rgba(mixc(shallows, P.sb, 0.35)));
  wg.addColorStop(0.25, rgba(shallows));
  wg.addColorStop(1, rgba(daylight ? mixc(P.wb, [12, 128, 138], daylight * 0.86) : P.wb));
  c.fillStyle = wg;
  c.fillRect(fx - VW / zoom, HZ, (VW * 2) / zoom + 400, bottom - HZ + 400);
  // reflection strips with ripple
  // ripple the half-res reflection row by row, then lay it on the water in one draw
  const sh = Math.max(1, Math.round(3 * dpr * RS)),
    kr = k * RS,
    rh = refl.height - hzR;
  wc.setTransform(1, 0, 0, 1, 0, 0);
  wc.clearRect(0, 0, wcv.width, wcv.height);
  for (let y = hzR; y < refl.height; y += sh) {
    const d = (y - hzR) / kr;
    const off =
      Math.sin(T * 1.7 + d * 0.23) * (1 + 0.45 * Math.sin(d * 2.37 + T)) * (0.43 + d * 0.016) * kr * MO(1, 0.35);
    wc.drawImage(refl, 0, y, refl.width, sh, off, y, refl.width, sh);
  }
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 0.46;
  if (rh > 0) c.drawImage(wcv, 0, hzR, wcv.width, rh, 0, hzR / RS, wcv.width / RS, rh / RS);
  c.globalAlpha = 1;
  // sheen & moon path
  view(c);
  const mx = VW * 0.26 - camX * 0.012;
  c.fillStyle = rgba(mixc(P.mo, [255, 255, 255], 0.5), 0.42 + P.li * 0.15);
  c.beginPath();
  for (let i = 0; i < 16; i++) {
    const y = HZ + 3 + i * 4.2,
      w = (16 - i * 0.5) * (0.6 + 0.4 * Math.sin(T * 3 + i * 1.7));
    c.rect(mx - w / 2 + Math.sin(T + i) * 3, y, w, 1.1);
  }
  c.fill();
  const shc = rgba(mixc(P.wt, [255, 255, 255], 0.55), 0.35);
  if (STY.tex) {
    const highlights = new Path2D();
    c.fillStyle = rgba(mixc(P.wb, [20, 20, 60], 0.3), 0.25);
    c.beginPath();
    for (const s of W.sheen) {
      const f = 0.3 + s.d * 0.9;
      const x = ((((s.x * 1.7 - camX * f) % (VW + 60)) + VW + 60) % (VW + 60)) - 30;
      const y = HZ + 6 + s.d * (VH0 - HZ + 30);
      c.rect(x + 20, y + 2, 3 + s.l * 0.6, 0.7);
      highlights.rect(x, y, 2 + s.l * 0.3, 0.6);
    }
    c.fill();
    c.fillStyle = rgba(mixc(P.wt, [255, 255, 255], 0.4), 0.3);
    c.fill(highlights);
  }
  c.fillStyle = shc;
  c.beginPath();
  for (const s of W.sheen) {
    const y = HZ + 3 + s.d * s.d * (VH0 - HZ + 30);
    const f = 0.3 + s.d * 0.9;
    let x = ((((s.x - camX * f + T * MO(6, 2.4) * s.sp) % (VW + 60)) + VW + 60) % (VW + 60)) - 30;
    c.rect(x, y, s.l * (0.5 + s.d), 0.9 + s.d * 0.6);
  }
  c.fill();
  // Broken sun path below the quay, batched into one fill.
  c.fillStyle = rgba([255, 236, 167], 0.64 - P.li * 0.29);
  c.beginPath();
  for (let i = 0; i < 35; i++) {
    const t = T * MO(2, 0.18) + i * 4.86;
    const width = 2 + (1 + Math.sin(t)) * (2 + i * 0.1);
    c.rect(mx + Math.cos(i * 23.7) * (0.38 * i + 4) - width / 2, WL + 9 + i * 3.3 + Math.sin(t) * 0.75, width, 0.75);
  }
  c.fill();
  drawJumps(c, P);
  // near composite
  c.setTransform(1, 0, 0, 1, 0, 0);
  {
    const [b0, b1] = nearBand(1, near.height);
    if (b1 > b0) c.drawImage(near, 0, b0, near.width, b1 - b0, 0, b0, near.width, b1 - b0);
  }
  // waterline overlay
  view(c);
  const wlg = c.createLinearGradient(0, WL - 1, 0, WL + 14);
  wlg.addColorStop(0, rgba(P.wt, 0.0));
  wlg.addColorStop(0.25, rgba(P.wt, 0.55));
  wlg.addColorStop(1, rgba(P.wb, 0.2));
  c.fillStyle = wlg;
  c.fillRect(fx - VW / zoom - 50, WL, (VW * 2) / zoom + 400, 14);
  c.fillStyle = rgba(mixc(P.wt, [255, 255, 255], 0.6), 0.55);
  for (let i = -2; i < 3; i++)
    c.fillRect(boatPos.x - 120 + i * 50 + Math.sin(T * 2 + i) * 4, WL + 3 + (i % 2) * 2, 26, 1);
  drawRoute(c, P);
  drawHot(c, P);
  drawWake(c, P);
  if (zoomT < 0.5) {
    if (S.ev?.id !== 'rainbow') drawSurprise(c);
    drawFisherTow(c);
  }
  // glows
  c.globalCompositeOperation = 'lighter';
  for (const g of glows) {
    // one pre-made soft dot per color instead of a new radial gradient for every light, every frame
    const sp = glowDot(g.c);
    c.globalAlpha = Math.min(1, g.a);
    c.drawImage(sp, g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
    if (g.y < WL && zoomT < 0.5) {
      const ry = 2 * WL - g.y,
        rw = g.r * 0.8 * 0.6,
        rhh = g.r * 0.8 * 1.5;
      c.globalAlpha = Math.min(1, g.a * 0.35);
      c.drawImage(sp, g.x - rw, ry - rhh, rw * 2, rhh * 2);
    }
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  drawBeam(c, P);
  // foreground
  const fa = 1 - zoomT;
  if (fa > 0.02) drawFore(c, P, fa);
  // floats
  c.textAlign = 'center';
  c.font = '600 11px Fredoka, sans-serif';
  for (const f of floats) {
    if (f.i) continue; // Gullrest Islet draws its own
    const a = 1 - f.t / 1.6;
    c.fillStyle = `rgba(255,255,255,${a})`;
    c.strokeStyle = `rgba(40,30,90,${a * 0.6})`;
    c.lineWidth = 3;
    const x = f.x - camX,
      y = f.y - f.t * 18;
    c.strokeText(f.txt, x, y);
    c.fillText(f.txt, x, y);
  }
  drawGatherUI(c);
  drawWeather(c);
  if (edgeFog()) drawRingFog(c);
  view(c);
  drawSaying(c);
}
function drawFore(c, P, a) {
  drawFore0(c, P, a);
  drawFlies(c, P, a);
}
function drawFore0(c, P, a) {
  view(c);
  c.globalAlpha = a;
  const bot = VH - oy,
    top = WL + 34;
  for (const f of W.fore) {
    const x = f.x - camX * MO(1.25, 1.1);
    if (x < -40 || x > VW + 40) continue;
    if (f.kind === 'pad') {
      const y = top + f.q * (bot - top - 8) + Math.sin(T * 1.4 + f.seed) * 0.7;
      const s = f.s * (0.7 + ((y - top) / (bot - top)) * 0.6);
      c.fillStyle = '#4f9d5a';
      ell(c, x, y + 1, 13 * s, 3.4 * s);
      c.fill();
      c.fillStyle = '#94bf55';
      ell(c, x, y, 12 * s, 3 * s);
      c.fill();
      c.fillStyle = rgba(P.wt);
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 8 * s, y - 2 * s);
      c.lineTo(x + 9 * s, y + 1 * s);
      c.closePath();
      c.fill();
      if (f.q > 0.7) {
        c.fillStyle = '#ffd1e8';
        circ(c, x - 4 * s, y - 2 * s, 2.4 * s);
        c.fill();
        c.fillStyle = '#fff';
        circ(c, x - 4 * s, y - 2.6 * s, 1.2 * s);
        c.fill();
      }
    } else {
      const h = (20 + f.q * 26) * f.s,
        sway = Math.sin(T * 1.2 + f.seed) * MO(3, 1.2);
      c.strokeStyle = '#4f9d6a';
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(x, bot + 4);
      c.quadraticCurveTo(x + sway * 0.3, bot - h * 0.5, x + sway, bot - h);
      c.stroke();
      c.fillStyle = '#6bc07a';
      c.beginPath();
      c.ellipse(x - 5 + sway * 0.3, bot - h * 0.45, 7, 2, -0.6, 0, TAU);
      c.fill();
      c.beginPath();
      c.ellipse(x + 5 + sway * 0.4, bot - h * 0.62, 7, 2, 0.6, 0, TAU);
      c.fill();
      const bc = mixc([246, 241, 214], [255, 228, 138], P.li);
      c.fillStyle = rgba(bc);
      ell(c, x + sway, bot - h - 5, 3.6, 6);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.7)';
      ell(c, x + sway - 1, bot - h - 7, 1, 2.4);
      c.fill();
      if (P.li > 0.1) {
        c.globalCompositeOperation = 'lighter';
        const g = c.createRadialGradient(x + sway, bot - h - 5, 0, x + sway, bot - h - 5, 20);
        g.addColorStop(0, `rgba(255,224,140,${0.5 * P.li * a})`);
        g.addColorStop(1, 'rgba(255,224,140,0)');
        c.fillStyle = g;
        circ(c, x + sway, bot - h - 5, 20);
        c.fill();
        c.globalCompositeOperation = 'source-over';
      }
    }
  }
  c.globalAlpha = 1;
}

/* ================= ambient life (animation) ================= */
const FX = {
  birds: [],
  shoot: [],
  jumps: [],
  rings: [],
  foam: [],
  spark: [],
  flies: [],
  bt: 4,
  st: 5,
  jt: 3,
  ft: 0,
  rt: 0
};
let GLOW = null;
const GDOT = {};
function glowDot(col) {
  const key = col.join();
  let g = GDOT[key];
  if (g) return g;
  g = GDOT[key] = document.createElement('canvas');
  g.width = g.height = 128;
  const x = g.getContext('2d'),
    gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, rgba(col, 1));
  gr.addColorStop(1, rgba(col, 0));
  x.fillStyle = gr;
  x.fillRect(0, 0, 128, 128);
  return g;
}
function glowSprite() {
  if (GLOW) return GLOW;
  const g = document.createElement('canvas');
  g.width = g.height = 32;
  const x = g.getContext('2d'),
    gr = x.createRadialGradient(16, 16, 0, 16, 16, 16);
  gr.addColorStop(0, 'rgba(255,240,170,1)');
  gr.addColorStop(0.25, 'rgba(255,226,130,.55)');
  gr.addColorStop(1, 'rgba(255,220,120,0)');
  x.fillStyle = gr;
  x.fillRect(0, 0, 32, 32);
  return (GLOW = g);
}
// Shared by the voyage and the read-only composition lab.
function updateSkyLife(dt, P, sea) {
  const rnd = Math.random;
  // birds (day & dusk)
  FX.bt -= dt;
  if (FX.bt <= 0 && sea && P.li < 0.55 && FX.birds.length < MO(3, 1)) {
    FX.bt = MO(9, 20) + rnd() * 16;
    const dir = rnd() < 0.5 ? 1 : -1,
      n = 2 + Math.floor(rnd() * 5),
      m = [];
    for (let i = 0; i < n; i++)
      m.push({
        dx: -i * 9 * dir + (rnd() - 0.5) * 4,
        dy: (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 3 + rnd() * 2,
        ph: rnd() * TAU
      });
    FX.birds.push({
      x: dir > 0 ? -40 : VW + 40,
      y: 43 + rnd() * 56,
      dir,
      sp: 22 + rnd() * 16,
      s: 0.8 + rnd() * 0.5,
      m
    });
  }
  for (const b of FX.birds) {
    b.x += b.dir * b.sp * dt;
    b.y += Math.sin(T * 0.6 + b.sp) * dt * 3;
  }
  FX.birds = FX.birds.filter(b => b.x > -120 && b.x < VW + 120);
  // shooting stars (night)
  FX.st -= dt;
  if (FX.st <= 0 && sea && P.li > 0.55) {
    FX.st = MO(6, 18) + rnd() * 14;
    const dir = rnd() < 0.5 ? 1 : -1;
    FX.shoot.push({
      x: VW * (0.2 + rnd() * 0.6),
      y: 14 + rnd() * 70,
      vx: dir * (170 + rnd() * 90),
      vy: 65 + rnd() * 35,
      t: 0
    });
  }
  for (const q of FX.shoot) {
    q.t += dt;
    q.x += q.vx * dt;
    q.y += q.vy * dt;
  }
  FX.shoot = FX.shoot.filter(q => q.t < 0.9);
}
function updateFX(dt) {
  const P = palette(S.time),
    sea = scene !== 'dive',
    rnd = Math.random;
  updateSkyLife(dt, P, sea);
  // fish jumping
  FX.jt -= dt;
  const atSurface = scene === 'sea' || scene === 'aboard';
  if (FX.jt <= 0 && atSurface) {
    FX.jt = MO(2.5, 7) + rnd() * 5;
    let sx = 40 + rnd() * (VW - 80);
    const bxs = S.boatX - camX;
    if (Math.abs(sx - bxs) > 150) {
      const y = HZ + 14 + rnd() * (WL - HZ - 8),
        s = 0.45 + ((y - HZ) / (WL - HZ)) * 0.7,
        z = zoneAt(S.boatX);
      FX.jumps.push({
        x: sx + camX,
        y,
        s,
        dir: rnd() < 0.5 ? 1 : -1,
        t: 0,
        c: z === 1 ? '#f6a6b8' : z === 2 ? '#9fe9f0' : '#f5c060'
      });
      ring(sx + camX, y, s, 0.8);
      AU.sfx('plip', s);
    }
  }
  for (const j of FX.jumps) {
    const was = j.t;
    j.t += dt;
    if (was < 1 && j.t >= 1) {
      ring(j.x + j.dir * 22 * j.s, j.y, j.s, 1);
      AU.sfx('plip', j.s * 0.9);
    }
  }
  FX.jumps = FX.jumps.filter(j => j.t < 1.05);
  // boat wake & idle ripples
  if (atSurface) {
    const sp = Math.abs(B.v),
      d = Math.sign(B.v);
    if (sp > 8) {
      FX.ft -= dt;
      while (FX.ft <= 0) {
        FX.ft += (0.045 * 60) / Math.max(30, sp);
        FX.foam.push({
          x: S.boatX - 116 + rnd() * 8,
          y: WL + 1 + rnd() * 5,
          vx: -d * (10 + rnd() * 14),
          r: 1.5 + rnd() * 2.5,
          t: 0,
          life: 1.1 + rnd() * 0.8
        });
        if (d > 0 || rnd() < 0.4)
          FX.foam.push({
            x: S.boatX + (d > 0 ? 128 : -112) + rnd() * 6,
            y: WL - 1 + rnd() * 4,
            vx: -d * (4 + rnd() * 10) + (rnd() - 0.5) * 10,
            r: 1 + rnd() * 1.8,
            t: 0,
            life: 0.6 + rnd() * 0.5
          });
      }
    }
    FX.rt -= dt;
    if (FX.rt <= 0) {
      FX.rt = sp > 8 ? 0.5 : 1.7;
      ring(S.boatX - 110 + rnd() * 6, WL + 4, 1, sp > 8 ? 0.9 : 0.6);
      if (sp < 8) ring(S.boatX + 120, WL + 3, 0.9, 0.5);
    }
  }
  for (const f of FX.foam) {
    f.t += dt;
    f.x += f.vx * dt;
    f.vx *= Math.exp(-dt * 1.5);
  }
  FX.foam = FX.foam.filter(f => f.t < f.life);
  for (const r of FX.rings) r.t += dt;
  FX.rings = FX.rings.filter(r => r.t < 1.6);
  for (const p of FX.spark) {
    p.t += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 60 * dt;
  }
  FX.spark = FX.spark.filter(p => p.t < 0.9);
  // fireflies (night)
  if (!FX.flies.length)
    for (let i = 0; i < 26; i++) FX.flies.push({ x: rnd() * 1400, y: rnd(), ph: rnd() * TAU, sp: 0.5 + rnd() });
}
function ring(x, y, s, a) {
  FX.rings.push({ x, y, s, a, t: 0 });
}
function sparkBurst(x, y, n, col) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * TAU,
      v = 20 + Math.random() * 40;
    FX.spark.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, t: 0, c: col });
  }
}
function drawShooting(c, P) {
  for (const q of FX.shoot) {
    const a = Math.sin((q.t / 0.9) * Math.PI),
      len = 0.16,
      tx = q.x - q.vx * len,
      ty = q.y - q.vy * len;
    const g = c.createLinearGradient(q.x, q.y, tx, ty);
    g.addColorStop(0, `rgba(255,250,230,${a})`);
    g.addColorStop(1, 'rgba(255,250,230,0)');
    c.strokeStyle = g;
    c.lineWidth = 1.4;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(q.x, q.y);
    c.lineTo(tx, ty);
    c.stroke();
    c.fillStyle = `rgba(255,255,255,${a})`;
    circ(c, q.x, q.y, 1.1);
    c.fill();
  }
}
function drawBirds(c, P) {
  if (!FX.birds.length) return;
  c.strokeStyle = rgba(mixc(P.md, P.st, 0.35), 0.85);
  c.lineWidth = 2;
  c.lineCap = 'round';
  c.lineJoin = 'round';
  for (const b of FX.birds)
    for (const m of b.m) {
      const x = b.x + m.dx * b.s,
        y = b.y + m.dy * b.s,
        glide = Math.sin(T * 0.8 + m.ph) > -0.2 ? 1 : 0.25,
        f = (Math.sin(T * 9 + m.ph) * 2.6 * glide + 1) * b.s,
        w = 5.4 * b.s;
      c.beginPath();
      c.moveTo(x - w, y - f);
      c.quadraticCurveTo(x - w * 0.45, y - f * 0.2 - 0.6, x, y);
      c.quadraticCurveTo(x + w * 0.45, y - f * 0.2 - 0.6, x + w, y - f);
      c.stroke();
      if (P.li < 0.45) {
        c.save();
        c.strokeStyle = '#fff5dc';
        c.lineWidth = 1.15 * b.s;
        c.stroke();
        c.restore();
      }
    }
}
function drawJumps(c, P) {
  view(c);
  const wc = rgba(mixc(P.wt, [255, 255, 255], 0.6));
  for (const r of FX.rings) {
    const x = r.x - camX,
      u = r.t / 1.6;
    if (x < -60 || x > VW + 60) continue;
    c.strokeStyle = wc;
    c.globalAlpha = (1 - u) * 0.55 * r.a;
    c.lineWidth = 0.9;
    const rx = (3 + u * 22) * r.s;
    c.beginPath();
    c.ellipse(x, r.y, rx, rx * 0.26, 0, 0, TAU);
    c.stroke();
    if (u > 0.15) {
      c.beginPath();
      c.ellipse(x, r.y, rx * 0.55, rx * 0.55 * 0.26, 0, 0, TAU);
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  for (const j of FX.jumps) {
    const u = Math.min(1, j.t),
      x = j.x - camX + j.dir * u * 22 * j.s,
      y = j.y - Math.sin(u * Math.PI) * 17 * j.s,
      ang = Math.atan2(-Math.cos(u * Math.PI) * 17 * Math.PI, j.dir * 22);
    c.save();
    c.translate(x, y);
    c.rotate(ang);
    c.scale(j.s, j.s * j.dir);
    c.fillStyle = j.c;
    ell(c, 0, 0, 5, 2.2);
    c.fill();
    c.beginPath();
    c.moveTo(-4, 0);
    c.lineTo(-8, -2.6);
    c.lineTo(-8, 2.6);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.6)';
    c.fillRect(-1, -1.4, 4, 0.8);
    c.restore();
    if (u < 0.25 || u > 0.8) {
      c.fillStyle = wc;
      for (let i = 0; i < 4; i++) {
        const k2 = (u < 0.25 ? u : 1 - u) * 4;
        circ(c, x + (i - 1.5) * 2.4 * j.s, y + 2 - k2 * (2 + (i % 2) * 2) * j.s, 0.7 * j.s);
        c.fill();
      }
    }
  }
}
function drawWake(c, P) {
  if (!FX.foam.length && !FX.spark.length) return;
  view(c);
  const wc = mixc(P.wt, [255, 255, 255], 0.75);
  for (const f of FX.foam) {
    const x = f.x - camX,
      u = f.t / f.life;
    if (x < -20 || x > VW + 20) continue;
    c.fillStyle = rgba(wc, (1 - u) * 0.7);
    ell(c, x, f.y + u * 3, f.r * (1 + u * 1.6), f.r * 0.45 * (1 + u));
    c.fill();
  }
  for (const p of FX.spark) {
    const x = p.x - camX,
      a = 1 - p.t / 0.9;
    c.fillStyle = p.c || `rgba(255,240,190,${a})`;
    c.globalAlpha = a;
    c.save();
    c.translate(x, p.y);
    c.rotate(p.t * 5);
    c.beginPath();
    c.moveTo(0, -2.4);
    c.lineTo(0.6, -0.6);
    c.lineTo(2.4, 0);
    c.lineTo(0.6, 0.6);
    c.lineTo(0, 2.4);
    c.lineTo(-0.6, 0.6);
    c.lineTo(-2.4, 0);
    c.lineTo(-0.6, -0.6);
    c.closePath();
    c.fill();
    c.restore();
  }
  c.globalAlpha = 1;
}
function drawFlies(c, P, a) {
  if (P.li < 0.25) return;
  const spr = glowSprite(),
    bot = VH - oy;
  c.globalCompositeOperation = 'lighter';
  for (let fi = 0; fi < FX.flies.length; fi += CALM ? 2 : 1) {
    const f = FX.flies[fi],
      W2 = VW + 80;
    const x = ((((f.x - camX * 1.1 + Math.sin(T * MO(0.5, 0.25) * f.sp + f.ph) * 30) % W2) + W2) % W2) - 40;
    const y = WL + 8 + f.y * (bot - WL - 14) + Math.sin(T * 1.3 * f.sp + f.ph * 2) * 8,
      bl = 0.5 + 0.5 * Math.sin(T * 2.4 * f.sp + f.ph * 3);
    c.globalAlpha = a * P.li * (0.25 + 0.75 * bl);
    c.drawImage(spr, x - 6, y - 6, 12, 12);
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
}
