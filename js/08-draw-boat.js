'use strict';
/* Halcyon Drift · 08-draw-boat.js
   Drawing the Kettle, its interior scene, and people.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= boat ================= */
let boatPos = { x: 0, y: WL };
function drawBoat(c, P) {
  const bx = S.boatX - camX,
    by = WL + Math.sin(T * 1.3) * MO(1.2, 0.35);
  boatPos = { x: bx, y: by };
  if (bx < -200 || bx > VW + 200) return;
  c.save();
  c.translate(bx, by);
  c.rotate(Math.sin(T * 0.9) * MO(0.008, 0.002));
  const hull = '#f2ebd8',
    hullS = '#d9ccb0',
    trim = '#3b3458',
    red = '#c95b45',
    wood = '#9a6236',
    woodD = '#6d4428',
    woodL = '#c08a5a',
    wall = '#f7f0de',
    wallS = '#ddd2b8',
    roof = '#7a5a40',
    roofL = '#a07a58';
  const glass = mixcS([143, 179, 230], [255, 215, 122], P.li);
  c.lineJoin = 'round';
  const L = S.leg,
    R = L.rest;
  // smoke (a coughing, sooty puff until Tobi patches the engine)
  if (L.tarp)
    for (let i = 0; i < 4; i++) {
      const ph = (T * 0.35 + i / 4) % 1;
      c.fillStyle = R.engine ? `rgba(255,255,255,${0.55 * (1 - ph)})` : `rgba(120,110,130,${0.6 * (1 - ph)})`;
      circ(
        c,
        8 + ph * 14 + Math.sin(ph * 6 + i) * 2,
        -162 - ph * 36,
        (3 + ph * 6) * (R.engine ? 1 : 1 + 0.35 * (i % 2))
      );
      c.fill();
    }
  cached(
    c,
    'boat',
    `${LIQ}:${L.tarp}${R.upper}${R.hull}${R.mast}${L.patched}:${S.gd.ver}:${S.deb.map(d => d.s + d.t).join()}:${L.clutter.includes(4)}`,
    -126,
    -172,
    270,
    184,
    c => {
      boatBody(c, P, glass);
      if (L.tarp) drawDebris(c, 1, 0);
      drawNet(c);
    }
  );
  if (L.tarp) {
    drawDebris(c, 0, 1);
    drawMailbox(c);
  }
  if (scene !== 'shore' || shoreCompanion()?.type !== 'pip') drawPip(c, P, false);
  drawPets(c, false);
  const fw = Math.sin(T * 4) * 2;
  c.fillStyle = R.mast ? '#f5c6e7' : '#a9a2b4';
  c.beginPath();
  c.moveTo(111, -112);
  c.quadraticCurveTo(120, -110 + fw, 128 - (R.mast ? 0 : 5), -108 + fw * 0.5);
  c.quadraticCurveTo(120, -104 + fw, 111, -104);
  c.closePath();
  c.fill();
  if (L.tarp) {
    for (let i = 0; i < 3; i++) {
      if (R.upper) pane(bx - 80 + i * 26, by - 123, 18, 14, 2);
      pane(bx - 92 + i * 28, by - 70, 20, 16, 2);
    }
    pane(bx + 5, by - 60, 8, 8, 4);
  }
  if (R.mast) {
    pane(bx + 107, by - 120, 6, 5, 1.5);
    if (P.li > 0.1) glows.push({ x: bx + 110, y: by - 118, r: 30, c: [255, 220, 130], a: 0.7 * P.li });
  }
  if (scene !== 'shore') drawPerson(c, 92, -29, 1, STY.chr ? 0 : B.v * 0.05, true, 0);
  c.restore();
}
function boatBody(c, P, glass) {
  const hull = '#f2ebd8',
    hullS = '#d9ccb0',
    trim = '#3b3458',
    red = '#c95b45',
    wood = '#9a6236',
    woodD = '#6d4428',
    woodL = '#c08a5a',
    wall = '#f7f0de',
    wallS = '#ddd2b8',
    roof = '#7a5a40',
    roofL = '#a07a58';
  c.lineJoin = 'round';
  // chimney
  c.fillStyle = '#5f5070';
  rr(c, 3, -160, 10, 24, 2);
  c.fill();
  c.fillStyle = '#4a3f5c';
  rr(c, 1, -163, 14, 4, 1.5);
  c.fill();
  // Grandpa's roof pots (the garden that sails with you)
  for (let i = 0; i < 4; i++) {
    const px = -80 + i * 14;
    c.fillStyle = '#c8664a';
    c.beginPath();
    c.moveTo(px - 6.5, -146.5);
    c.lineTo(px + 6.5, -146.5);
    c.lineTo(px + 5, -138.5);
    c.lineTo(px - 5, -138.5);
    c.closePath();
    c.fill();
    c.strokeStyle = OUT;
    c.lineWidth = 0.7;
    c.stroke();
    c.fillStyle = '#e08a6a';
    c.fillRect(px - 6.5, -146.5, 13, 1.4);
    drawPlot(c, S.gd.pots[i], px, -146);
  }
  c.save();
  c.translate(-14, -139);
  c.rotate(-0.2);
  c.fillStyle = '#4a78cc';
  rr(c, 0, -9, 22, 9, 1.5);
  c.fill();
  c.fillStyle = '#a9c4f2';
  c.fillRect(1.5, -8, 19, 1);
  c.fillStyle = '#2f4f9a';
  c.fillRect(7, -9, 0.8, 9);
  c.fillRect(14, -9, 0.8, 9);
  c.restore();
  // upper floor
  c.fillStyle = roof;
  rr(c, -94, -138, 118, 7, 3);
  c.fill();
  c.fillStyle = roofL;
  c.fillRect(-92, -138, 114, 1.5);
  if (STY.tex) {
    c.fillStyle = 'rgba(60,35,25,.5)';
    for (let i = 0; i < 23; i++) c.fillRect(-90 + i * 5 + (i % 2) * 2, -135.5, 0.7, 3.5);
    c.fillRect(-93, -134, 116, 0.6);
  }
  {
    c.fillStyle = wall;
    rr(c, -88, -131, 106, 43, 2);
    c.fill();
    c.fillStyle = wallS;
    c.fillRect(4, -131, 14, 43);
    if (STY.tex) texWall(c, -88, -131, 106, 43, 21);
    const up = S.leg.rest.upper;
    for (let i = 0; i < 3; i++) {
      const wx = -80 + i * 26;
      c.fillStyle = trim;
      rr(c, wx - 1.5, -124.5, 21, 17, 3);
      c.fill();
      c.fillStyle = up ? glass : '#4a4f6e';
      rr(c, wx, -123, 18, 14, 2);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.45)';
      c.fillRect(wx + 2, -121, 1.5, 10);
      c.fillStyle = trim;
      c.fillRect(wx + 8.5, -123, 1, 14);
      if (!up) {
        c.fillStyle = '#a27150';
        c.save();
        c.translate(wx + 9, -116);
        c.rotate(-0.35);
        c.fillRect(-12, -2, 24, 4);
        c.rotate(0.7);
        c.fillRect(-12, -2, 24, 4);
        c.restore();
      }
    }
    c.fillStyle = '#9fd3e8';
    circ(c, -6, -100, 1);
    c.fill();
  }
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  rr(c, -88, -131, 106, 43, 2);
  c.stroke();
  // slab between floors + balcony rail
  c.fillStyle = roof;
  rr(c, -106, -88, 152, 5, 2);
  c.fill();
  c.fillStyle = roofL;
  c.fillRect(-104, -88, 148, 1.2);
  c.strokeStyle = woodD;
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(20, -100);
  c.lineTo(44, -100);
  for (let i = 0; i < 5; i++) {
    c.moveTo(21 + i * 5.8, -100);
    c.lineTo(21 + i * 5.8, -88);
  }
  c.stroke();
  // lower floor
  {
    c.fillStyle = wall;
    rr(c, -100, -83, 140, 57, 2);
    c.fill();
    c.fillStyle = wallS;
    c.fillRect(22, -83, 18, 57);
    if (STY.tex) texWall(c, -100, -83, 140, 57, 22);
    for (let i = 0; i < 3; i++) {
      const wx = -92 + i * 28;
      c.fillStyle = trim;
      rr(c, wx - 1.5, -71.5, 23, 19, 3);
      c.fill();
      c.fillStyle = glass;
      rr(c, wx, -70, 20, 16, 2);
      c.fill();
      c.fillStyle = 'rgba(255,255,255,.45)';
      c.fillRect(wx + 2, -68, 1.5, 12);
      c.fillStyle = trim;
      c.fillRect(wx + 9.5, -70, 1, 16);
      c.fillRect(wx, -62.5, 20, 1);
      c.fillStyle = '#c95b45';
      rr(c, wx - 1, -53, 22, 4, 1.5);
      c.fill();
      c.fillStyle = '#7cc873';
      for (let j = 0; j < 4; j++) {
        circ(c, wx + 3 + j * 5, -54, 2.4);
        c.fill();
      }
    }
    c.fillStyle = trim;
    rr(c, -1, -66, 20, 40, 2);
    c.fill();
    c.fillStyle = wood;
    rr(c, 1, -64, 16, 38, 1.5);
    c.fill();
    c.fillStyle = woodL;
    c.fillRect(3, -62, 12, 1);
    c.fillStyle = glass;
    rr(c, 5, -60, 8, 8, 4);
    c.fill();
    c.fillStyle = '#ffd76a';
    circ(c, 14.5, -44, 1.2);
    c.fill();
    c.strokeStyle = red;
    c.lineWidth = 3;
    circ(c, 30, -56, 5.5);
    c.stroke();
    c.strokeStyle = '#fff';
    c.lineWidth = 3;
    c.setLineDash([3.5, 5]);
    circ(c, 30, -56, 5.5);
    c.stroke();
    c.setLineDash([]);
  }
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  rr(c, -100, -83, 140, 57, 2);
  c.stroke();
  // stern ladder & barrel
  c.strokeStyle = woodD;
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(-112, -88);
  c.lineTo(-112, -27);
  c.moveTo(-105, -88);
  c.lineTo(-105, -27);
  for (let y = -84; y < -28; y += 7) {
    c.moveTo(-112, y);
    c.lineTo(-105, y);
  }
  c.stroke();
  // hull
  c.beginPath();
  c.moveTo(-118, -27);
  c.lineTo(100, -27);
  c.quadraticCurveTo(126, -28, 140, -36);
  c.quadraticCurveTo(132, -8, 106, 7);
  c.lineTo(-104, 9);
  c.quadraticCurveTo(-118, 4, -120, -10);
  c.closePath();
  c.fillStyle = hull;
  c.fill();
  c.save();
  c.clip();
  c.fillStyle = hullS;
  c.fillRect(-130, -6, 280, 20);
  c.fillStyle = red;
  c.fillRect(-130, -19, 280, 4);
  c.fillStyle = '#e07a62';
  c.fillRect(-130, -19, 280, 1);
  c.fillStyle = trim;
  c.fillRect(-130, 3, 280, 8);
  if (STY.tex) {
    const rh = rng(55);
    c.fillStyle = 'rgba(120,95,70,.35)';
    for (const py2 of [-23.5, -11, -1.5]) {
      c.fillRect(-130, py2, 280, 0.6);
      for (let px2 = -120 + rh() * 20; px2 < 140; px2 += 26 + rh() * 22)
        c.fillRect(px2, py2 + 0.6, 0.6, py2 === -23.5 ? 3.9 : py2 === -11 ? 5 : 4.5);
    }
    c.fillStyle = 'rgba(90,70,60,.55)';
    for (let px2 = -114; px2 < 128; px2 += 7) {
      circ(c, px2, -25.2, 0.45);
      c.fill();
    }
    speck(c, -125, -27, 265, 36, 320, 'D', 0.2, 56, 0.8);
    speck(c, -125, -4, 265, 8, 140, 'D', 0.2, 57, 0.9);
    c.strokeStyle = 'rgba(255,255,255,.35)';
    c.lineWidth = 0.5;
    c.beginPath();
    for (let i = 0; i < 14; i++) {
      const sx2 = -110 + rh() * 220,
        sy2 = -24 + rh() * 18;
      c.moveTo(sx2, sy2);
      c.lineTo(sx2 + 3 + rh() * 5, sy2 + (rh() - 0.5) * 0.8);
    }
    c.stroke();
    c.fillStyle = 'rgba(255,255,255,.25)';
    c.fillRect(-130, -26.6, 280, 0.8);
    c.beginPath();
    c.moveTo(-118, -27);
    c.lineTo(100, -27);
    c.quadraticCurveTo(126, -28, 140, -36);
    c.quadraticCurveTo(132, -8, 106, 7);
    c.lineTo(-104, 9);
    c.quadraticCurveTo(-118, 4, -120, -10);
    c.closePath();
  }
  if (!S.leg.rest.hull) {
    c.fillStyle = 'rgba(120,80,60,.28)';
    for (const sx of [-70, -30, 50, 92]) {
      c.fillRect(sx, -14, 3, 16);
      c.fillRect(sx + 4, -10, 1.6, 12);
    }
    for (const hx of [-52, 26]) {
      if (S.leg.patched) {
        c.fillStyle = '#c9a274';
        c.fillRect(hx - 9, -15.5, 18, 6);
        c.fillStyle = '#5a4a4a';
        for (const nx of [-7, 7]) {
          circ(c, hx + nx, -12.5, 0.7);
          c.fill();
        }
      } else {
        c.fillStyle = '#3b3048';
        c.fillRect(hx - 8, -14.5, 16, 4);
        c.fillStyle = 'rgba(255,255,255,.2)';
        c.fillRect(hx - 8, -14.5, 16, 0.7);
      }
    }
  }
  c.restore();
  c.strokeStyle = OUT;
  c.lineWidth = 1.2;
  c.stroke();
  c.fillStyle = woodD;
  rr(c, -120, -29, 222, 3.5, 1.5);
  c.fill();
  c.fillStyle = woodL;
  c.fillRect(-118, -29, 218, 1);
  for (let i = 0; i < 4; i++) {
    const px = -84 + i * 44;
    c.fillStyle = trim;
    circ(c, px, -8, 3.6);
    c.fill();
    c.fillStyle = glass;
    circ(c, px, -8, 2.4);
    c.fill();
  }
  c.strokeStyle = trim;
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(124, -26);
  c.quadraticCurveTo(122, -16, 128, -12);
  c.stroke();
  c.fillStyle = trim;
  circ(c, 128, -12, 1.6);
  c.fill();
  // front deck rail
  c.strokeStyle = woodD;
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(44, -42);
  c.lineTo(122, -42);
  for (let i = 0; i < 8; i++) {
    c.moveTo(46 + i * 10.6, -42);
    c.lineTo(46 + i * 10.6, -29);
  }
  c.stroke();
  drawWorkbench(c);
  // mast + lantern + flag
  c.strokeStyle = woodD;
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(110, -29);
  c.lineTo(110, -114);
  c.stroke();
  c.fillStyle = trim;
  rr(c, 105, -122, 10, 9, 2);
  c.fill();
  c.fillStyle = S.leg.rest.mast ? mixcS([255, 242, 192], [255, 228, 138], P.li) : '#6a6478';
  rr(c, 107, -120, 6, 5, 1.5);
  c.fill();
  c.fillStyle = trim;
  c.fillRect(104, -124, 12, 2.5);
  if (!S.leg.tarp) drawTarp(c);
}
function drawPerson(c, x, y, dir, walk, rod, amt = 0) {
  if (STY.chr) return drawPerson2(c, x, y, dir, walk, rod, amt);
  c.save();
  c.translate(x, y);
  c.scale(dir, 1);
  const sw = Math.sin(walk * 10) * 1.6;
  c.fillStyle = 'rgba(30,20,60,.25)';
  ell(c, 0, 0, 6, 1.4);
  c.fill();
  c.fillStyle = '#3b3458';
  rr(c, -3.2 + sw * 0.3, -8, 2.6, 8, 1);
  c.fill();
  rr(c, 0.6 - sw * 0.3, -8, 2.6, 8, 1);
  c.fill();
  c.fillStyle = '#e8a23a';
  rr(c, -4.5, -17, 9, 10, 3);
  c.fill();
  c.fillStyle = '#f2c060';
  c.fillRect(-4.5, -15, 9, 1.4);
  c.fillStyle = '#f0c39a';
  circ(c, 0, -21.5, 4.4);
  c.fill();
  c.fillStyle = '#7a4a30';
  c.beginPath();
  c.arc(0, -22.5, 4.8, Math.PI * 1.05, Math.PI * 2.05);
  c.fill();
  rr(c, -5, -23, 3, 5, 1.5);
  c.fill();
  c.fillStyle = '#3b3458';
  circ(c, 2.2, -21.4, 0.7);
  c.fill();
  c.fillStyle = '#f08a8a';
  circ(c, 2.8, -19.6, 0.9);
  c.fill();
  c.fillStyle = '#f0c39a';
  rr(c, 2.5, -15, 3, 6, 1.5);
  c.fill();
  c.restore();
}
function texWall(c, x, y, w, h, seed) {
  c.fillStyle = 'rgba(150,125,95,.16)';
  for (let i = x + 4; i < x + w; i += 6) c.fillRect(i, y + 3, 0.6, h - 3);
  speck(c, x, y, w, h, (w * h) / 9, 'D', 0.11, seed);
  c.fillStyle = 'rgba(60,40,60,.13)';
  c.fillRect(x, y, w, 3.5);
  c.fillStyle = 'rgba(60,40,60,.08)';
  c.fillRect(x, y + h - 3, w, 3);
}
function drawPerson2(c, x, y, dir, walk, rod, amt = 0, o = null) {
  const q = o || {},
    iph = q.ph || 0,
    th = T * 2.2 + iph,
    blink = (T + iph) % 4.3 < 0.12;
  if (q.kit) return drawKitPerson(c, x, y, dir, walk, amt, q, th, blink, rod);
  // standing still: the only motion is a sub-pixel breath, so the pose is cached in 16 breath steps
  // (the reflection pass reuses the same cache at its own scale: one image copy per person)
  if (amt < 0.01) {
    const n = 16,
      qi = ((Math.round((th / TAU) * n) % n) + n) % n;
    cached(
      c,
      'pp' + iph + (dir > 0 ? 'r' : 'l') + (rod ? 'R' : '') + qi + (blink ? 'b' : ''),
      0,
      x - 10,
      y - 37,
      20,
      40,
      c => personRaw(c, x, y, dir, walk, rod, 0, q, (qi / n) * TAU, blink),
      PSC,
      420
    );
    return;
  }
  personRaw(c, x, y, dir, walk, rod, amt, q, th, blink);
}
function personRaw(c, x, y, dir, walk, rod, amt, q, th, blink) {
  // walk: step phase (advances with distance walked); amt: 0 standing .. 1 full walk
  const L = 'rgba(46,34,70,.85)',
    ph = walk,
    sn = Math.sin(ph);
  const br = -amt * (1 + Math.cos(2 * ph)) * 0.5 * MO(0.42, 0.2) + (1 - amt) * Math.sin(th) * MO(0.22, 0.1);
  const skin = q.skin || '#f2c49c',
    skinS = q.skin ? mixcS(hexc(q.skin), [150, 80, 60], 0.25) : '#dfa57e',
    hair = q.hair || '#6e4129',
    hairL = q.hairL || '#a0663f',
    shirt = q.shirt || '#e9a63c',
    shirtS = q.shirtS || '#c9832a',
    denim = q.denim || '#46689f',
    denimS = q.denimS || '#34507f',
    boot = q.boot || '#5a3a2a';
  c.save();
  c.translate(x, y);
  c.scale(dir * 1.16, 1.16);
  c.lineJoin = 'round';
  c.lineCap = 'round';
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  c.fillStyle = 'rgba(30,20,60,.25)';
  ell(c, 0, 0, 6.6, 1.5);
  c.fill();
  // legs (back then front)
  for (const [hx, off, dk] of [
    [-1.45, Math.PI, true],
    [1.95, 0, false]
  ]) {
    const a = Math.sin(ph + off) * 0.42 * amt,
      lift = Math.max(0, Math.cos(ph + off)) * 1.3 * amt,
      len = 7.2 - lift;
    c.save();
    c.translate(hx, -9.2 + br * 0.3);
    c.rotate(-a);
    c.fillStyle = dk ? denimS : denim;
    c.beginPath();
    c.rect(-1.45, 0, 2.9, len);
    c.fill();
    c.stroke();
    c.fillStyle = '#6f8fc4';
    c.fillRect(-1.45, len - 1.4, 2.9, 1.1);
    c.restore();
    const ax2 = hx + Math.sin(a) * len,
      ay = -9.2 + br * 0.3 + Math.cos(a) * len;
    c.save();
    c.translate(ax2, ay);
    c.rotate(lift * 0.14);
    const lx = -1.45,
      tp = -0.3;
    c.fillStyle = boot;
    c.beginPath();
    c.moveTo(lx - 0.2, tp);
    c.lineTo(lx + 2.9, tp);
    c.quadraticCurveTo(lx + 4.6, tp + 0.3, lx + 4.4, tp + 2);
    c.lineTo(lx - 0.3, tp + 2);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#3a2520';
    c.fillRect(lx - 0.3, tp + 1.5, 4.7, 0.6);
    c.restore();
  }
  // back arm
  c.save();
  c.translate(-3.7, -16.6 + br);
  c.rotate(-sn * 0.26 * amt);
  c.fillStyle = shirtS;
  c.beginPath();
  c.rect(-1.2, -0.3, 2.3, 4);
  c.fill();
  c.stroke();
  c.fillStyle = skinS;
  c.beginPath();
  c.rect(-1, 3.6, 1.9, 3.6);
  c.fill();
  c.stroke();
  c.restore();
  // torso shirt
  c.fillStyle = shirt;
  c.beginPath();
  c.moveTo(-4.4, -9);
  c.lineTo(-4.6, -16.6 + br);
  c.quadraticCurveTo(-4.4, -18.6 + br, -2, -18.8 + br);
  c.lineTo(2.2, -18.8 + br);
  c.quadraticCurveTo(4.6, -18.6 + br, 4.6, -16.4 + br);
  c.lineTo(4.4, -9);
  c.closePath();
  c.fill();
  c.stroke();
  c.strokeStyle = 'rgba(150,85,20,.5)';
  c.beginPath();
  c.moveTo(-3.6, -16 + br);
  c.quadraticCurveTo(-2.4, -15 + br, -3.4, -13.6 + br);
  c.stroke();
  c.strokeStyle = L;
  // overalls bib + waist
  c.fillStyle = denim;
  c.beginPath();
  c.moveTo(-3.1, -14.6 + br);
  c.lineTo(3.1, -14.6 + br);
  c.lineTo(3.7, -9.6);
  c.lineTo(4.4, -8.6);
  c.lineTo(-4.4, -8.6);
  c.lineTo(-3.7, -9.6);
  c.closePath();
  c.fill();
  c.stroke();
  c.strokeStyle = 'rgba(255,230,170,.6)';
  c.lineWidth = 0.3;
  c.setLineDash([0.6, 0.6]);
  c.beginPath();
  c.moveTo(-2.6, -14 + br);
  c.lineTo(2.6, -14 + br);
  c.lineTo(3.1, -10);
  c.moveTo(-2.6, -14 + br);
  c.lineTo(-3.1, -10);
  c.stroke();
  c.setLineDash([]);
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  c.fillStyle = denimS;
  c.fillRect(-1.5, -12.8 + br, 3, 2.1);
  c.fillStyle = '#e8574a';
  c.fillRect(-0.9, -13.1 + br, 0.6, 1);
  c.strokeStyle = denimS;
  c.lineWidth = 0.95;
  c.beginPath();
  c.moveTo(-2.5, -14.4 + br);
  c.lineTo(-3, -18.4 + br);
  c.moveTo(2.5, -14.4 + br);
  c.lineTo(2, -18.4 + br);
  c.stroke();
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  c.fillStyle = '#ffd76a';
  circ(c, -2.5, -14.3 + br, 0.5);
  c.fill();
  circ(c, 2.5, -14.3 + br, 0.5);
  c.fill();
  // scarf
  const fl = Math.sin(th) * MO(0.45, 0.2) - amt * 0.7;
  if (q.scarf !== 0) {
    c.fillStyle = q.scarf || '#d9564a';
    c.beginPath();
    c.moveTo(-2.8, -18.1 + br);
    c.quadraticCurveTo(-5.5, -17 + fl + br, -6.8, -15 + fl + br);
    c.lineTo(-5.4, -14.8 + fl + br);
    c.quadraticCurveTo(-4.4, -16.4 + br, -2.4, -16.9 + br);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-3.6, -19.6 + br);
    c.quadraticCurveTo(0, -18.3 + br, 3.8, -19.6 + br);
    c.lineTo(3.6, -17.4 + br);
    c.quadraticCurveTo(0, -16.3 + br, -3.4, -17.4 + br);
    c.closePath();
    c.fill();
    c.stroke();
    c.fillStyle = '#f6e6be';
    c.fillRect(-0.4, -19 + br, 0.7, 1.8);
    c.fillRect(1.6, -19.2 + br, 0.7, 1.8);
  }
  // head
  const hy = -23.6 + br;
  if (q.bun) {
    c.fillStyle = hair;
    circ(c, -3.4, hy - 3.6, 2.4);
    c.fill();
    c.stroke();
  }
  c.fillStyle = skin;
  circ(c, 0.4, hy, 4.7);
  c.fill();
  c.stroke();
  c.save();
  circ(c, 0.4, hy, 4.7);
  c.clip();
  c.fillStyle = 'rgba(200,120,90,.28)';
  circ(c, -1.4, hy + 2.4, 4.2);
  c.fill();
  c.restore();
  // hair
  c.fillStyle = hair;
  c.beginPath();
  c.moveTo(-4.4, hy + 2.6);
  c.quadraticCurveTo(-5.8, hy - 2.4, -2.4, hy - 4.8);
  c.quadraticCurveTo(1.6, hy - 6.4, 4.4, hy - 3.2);
  c.quadraticCurveTo(5.6, hy - 1.6, 5, hy - 0.6);
  c.lineTo(3.6, hy - 1.7);
  c.lineTo(3.4, hy - 0.5);
  c.lineTo(2.2, hy - 1.9);
  c.lineTo(1.4, hy - 0.8);
  c.lineTo(0.6, hy - 2.2);
  c.quadraticCurveTo(-0.6, hy - 1.6, -1, hy + 0.2);
  c.quadraticCurveTo(-2.2, hy + 1.4, -2.2, hy + 3.4);
  c.quadraticCurveTo(-3.6, hy + 3.6, -4.4, hy + 2.6);
  c.closePath();
  c.fill();
  c.stroke();
  c.strokeStyle = hairL;
  c.lineWidth = 0.45;
  c.beginPath();
  c.moveTo(-3, hy - 3.6);
  c.quadraticCurveTo(0, hy - 5.4, 3, hy - 3.6);
  c.moveTo(-4, hy - 0.8);
  c.quadraticCurveTo(-3.6, hy - 2.8, -2, hy - 3.8);
  c.stroke();
  c.strokeStyle = 'rgba(40,20,20,.45)';
  c.beginPath();
  c.moveTo(-3.4, hy + 2.2);
  c.quadraticCurveTo(-3.8, hy, -3, hy - 1.6);
  c.stroke();
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  // ear
  c.fillStyle = skin;
  ell(c, -1.3, hy + 0.6, 1, 1.3);
  c.fill();
  c.stroke();
  c.fillStyle = skinS;
  ell(c, -1.2, hy + 0.7, 0.4, 0.6);
  c.fill();
  // face
  if (blink) {
    c.strokeStyle = '#2e2640';
    c.lineWidth = 0.55;
    c.beginPath();
    c.moveTo(1.9, hy + 0.4);
    c.quadraticCurveTo(2.6, hy + 0.9, 3.3, hy + 0.4);
    c.stroke();
  } else {
    c.fillStyle = '#2e2640';
    ell(c, 2.7, hy + 0.3, 0.72, 1.05);
    c.fill();
    c.fillStyle = '#fff';
    circ(c, 2.95, hy - 0.1, 0.3);
    c.fill();
  }
  c.strokeStyle = hair;
  c.lineWidth = 0.5;
  c.beginPath();
  c.moveTo(1.8, hy - 1.4);
  c.quadraticCurveTo(2.7, hy - 1.9, 3.6, hy - 1.4);
  c.stroke();
  c.fillStyle = 'rgba(240,110,110,.5)';
  ell(c, 2.6, hy + 2, 1.2, 0.65);
  c.fill();
  c.strokeStyle = skinS;
  c.lineWidth = 0.45;
  c.beginPath();
  c.moveTo(4.9, hy + 0.4);
  c.quadraticCurveTo(5.4, hy + 1, 4.8, hy + 1.4);
  c.stroke();
  c.strokeStyle = '#8a4a3a';
  c.beginPath();
  c.moveTo(2.9, hy + 2.7);
  c.quadraticCurveTo(3.4, hy + 3.1, 3.9, hy + 2.6);
  c.stroke();
  c.lineWidth = 0.5;
  c.strokeStyle = L;
  if (q.beard) {
    c.fillStyle = q.beard;
    c.beginPath();
    c.moveTo(-0.6, hy + 1);
    c.quadraticCurveTo(-0.4, hy + 5.6, 2.4, hy + 5.4);
    c.quadraticCurveTo(5, hy + 5, 5, hy + 1.6);
    c.quadraticCurveTo(3.4, hy + 2.2, 3.4, hy + 3.4);
    c.quadraticCurveTo(2.2, hy + 2.4, 1.2, hy + 2.6);
    c.quadraticCurveTo(0.4, hy + 1.6, -0.6, hy + 1);
    c.closePath();
    c.fill();
    c.stroke();
  }
  if (q.cap) {
    c.fillStyle = q.cap;
    c.beginPath();
    c.moveTo(-4.4, hy - 1.4);
    c.quadraticCurveTo(-4, hy - 6.6, 0.6, hy - 6.4);
    c.quadraticCurveTo(4.8, hy - 6.2, 5, hy - 2);
    c.closePath();
    c.fill();
    c.stroke();
    rr(c, 2, hy - 2.6, 5.2, 1.3, 0.6);
    c.fill();
    c.stroke();
  }
  // front arm: rolled sleeve, forearm, hand
  const ax = rod ? 1 : 0;
  c.save();
  c.translate(3.65, -16.8 + br);
  c.rotate(rod ? 0 : sn * 0.3 * amt);
  c.fillStyle = shirt;
  c.beginPath();
  c.rect(-1.25, -0.2, 2.5, 3.6);
  c.fill();
  c.stroke();
  c.fillStyle = '#f6c873';
  c.beginPath();
  c.rect(-1.35, 2.9, 2.7, 1.1);
  c.fill();
  c.stroke();
  c.fillStyle = skin;
  c.translate(-0.05, 4);
  c.rotate(rod ? -0.5 : sn * 0.12 * amt);
  c.beginPath();
  c.rect(-1, 0, 2, 3.6);
  c.fill();
  c.stroke();
  circ(c, ax * 0.1, 4.2, 1.15);
  c.fill();
  c.stroke();
  c.restore();
  c.restore();
}
function wallpaper(c, id, x, y, w, h) {
  const p = WALLS[id] || WALLS.pine;
  c.save();
  rr(c, x, y, w, h, 1);
  c.clip();
  c.fillStyle = p.a;
  c.fillRect(x, y, w, h);
  c.fillStyle = p.b;
  c.strokeStyle = p.b;
  if (p.kind === 'boards') for (let i = x + 5; i < x + w; i += 7) c.fillRect(i, y, 1, h);
  else if (p.kind === 'dots') {
    const r = rng(7);
    for (let i = 0; i < (w * h) / 26; i++) {
      circ(c, x + r() * w, y + r() * h, 0.9);
      c.fill();
    }
  } else if (p.kind === 'stripes') for (let i = x; i < x + w; i += 9) c.fillRect(i, y, 4, h);
  else if (p.kind === 'waves') {
    c.lineWidth = 1;
    for (let yy = y + 5; yy < y + h; yy += 8) {
      c.beginPath();
      for (let xx = x; xx <= x + w; xx += 2) c.lineTo(xx, yy + Math.sin(xx * 0.35) * 1.6);
      c.stroke();
    }
  } else if (p.kind === 'stars') {
    const r = rng(3);
    for (let i = 0; i < (w * h) / 40; i++) {
      c.globalAlpha = 0.4 + r() * 0.6;
      circ(c, x + r() * w, y + r() * h, 0.5 + r() * 0.8);
      c.fill();
    }
    c.globalAlpha = 1;
  }
  c.fillStyle = 'rgba(40,20,40,.12)';
  c.fillRect(x, y, w, 4);
  c.restore();
}
function drawWorkbench(c) {
  c.fillStyle = '#9a6236';
  rr(c, 54, -44, 26, 4, 1);
  c.fill();
  c.fillStyle = '#6d4428';
  c.fillRect(56, -40, 2.5, 11);
  c.fillRect(76, -40, 2.5, 11);
  c.fillStyle = '#8f98a8';
  c.fillRect(60, -48, 7, 4);
  c.fillStyle = '#c95b45';
  c.fillRect(70, -47, 6, 3);
}

// The cabin uses the boat's local floor coordinates with its own interior stage and lighting.
function renderCabin(P) {
  const c = ctx;
  const cameraY = WL - 77;
  camX = S.boatX + CABIN_CENTER - VW / 2;
  boatPos = { x: S.boatX - camX, y: WL };
  fx = VW / 2;
  fy = cameraY;
  glows = [];
  panes = [];
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = '#2b233b';
  c.fillRect(0, 0, cv.width, cv.height);
  view(c);
  c.save();
  c.translate(boatPos.x, boatPos.y);
  const upper = S.leg.rest.upper;
  const version = `${PV}:${upper}:${deco}:${S.leg.clutter.join()}:${JSON.stringify(S.placed)}:${JSON.stringify(S.walls)}`;
  cached(c, 'interior', version, -116, -142, 250, 136, c => {
    cabinBake = true;
    paintCabinInterior(c, P, upper);
    cabinBake = false;
  });
  cabinLive(c, P);
  drawPets(c, true);
  drawPip(c, P, true);
  drawPerson2(c, CH.x, FLOORS[CH.f].y, CH.dir, CH.walk, false, CH.amt);
  c.restore();

  c.globalCompositeOperation = 'lighter';
  for (const g of glows) {
    c.globalAlpha = g.a;
    c.drawImage(glowDot(g.c), g.x - g.r, g.y - g.r, g.r * 2, g.r * 2);
  }
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
}
function paintCabinInterior(c, P, upper) {
  c.fillStyle = '#201a32';
  rr(c, -110, -90, 242, 84, 10);
  c.fill();
  c.fillStyle = '#52384a';
  rr(c, -106, -87, 234, 65, 5);
  c.fill();
  c.fillStyle = '#52384a';
  rr(c, -94, -137, 118, 53, 5);
  c.fill();

  wallpaper(c, 'pine', 39, -83, 83, 56);
  drawRoomsLower(c, P);
  if (upper) drawRoomUpper(c, P);
  else drawBoardedUpper(c);

  // Workshop boards, a broad window and the exit to the deck.
  c.fillStyle = '#936144';
  c.fillRect(-102, -28, 226, 4);
  c.fillStyle = '#c08c61';
  c.fillRect(-102, -28, 226, 1);
  c.fillStyle = '#4d3545';
  c.fillRect(-100, -23, 222, 8);
  c.fillStyle = '#664650';
  for (let x = -96; x < 122; x += 12) c.fillRect(x, -22, 8, 1);
  c.fillStyle = '#6d493d';
  rr(c, 50, -75, 43, 22, 3);
  c.fill();
  const sky = c.createLinearGradient(0, -72, 0, -56);
  sky.addColorStop(0, rgba(P.sm));
  sky.addColorStop(1, rgba(P.wt));
  c.fillStyle = sky;
  rr(c, 53, -72, 37, 16, 2);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,.30)';
  c.fillRect(56, -70, 1.5, 10);
  c.fillRect(75, -70, 1.5, 10);
  c.fillStyle = '#6d493d';
  c.fillRect(70.5, -73, 2, 18);
  c.fillRect(52, -63, 39, 1.5);
  drawWorkbench(c);
  drawNet(c);

  const { x, y, w, h } = CABIN_EXIT;
  c.fillStyle = '#523547';
  rr(c, x - 2, y - 2, w + 4, h + 2, 3);
  c.fill();
  c.fillStyle = '#89b4ad';
  rr(c, x, y, w, h, 2);
  c.fill();
  c.fillStyle = '#688787';
  c.fillRect(x + 4, y + 5, w - 8, h - 10);
  c.fillStyle = '#ffe0a6';
  circ(c, x + w - 4, y + h / 2, 1.5);
  c.fill();
}

/* The cabin sprite leaves out animated details, which cabinLive draws on top. */
let cabinBake = false;
function stoveFlame(c) {
  const fl = 0.7 + 0.3 * Math.sin(T * 9);
  c.fillStyle = `rgba(255,${(140 + 40 * fl) | 0},70,1)`;
  ell(c, -73, -97, 6 * fl, 3);
  c.fill();
}
// the fish tank's swimming fish, and the plant and glint in front of it
function tankFront(c) {
  drawFish(c, FM.wrasse, -1 + Math.sin(T) * 3, -13, 7, Math.cos(T) > 0 ? 1 : -1, T);
  c.fillStyle = '#7cc873';
  rr(c, 4, -10, 1.6, 5, 0.8);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,.5)';
  c.fillRect(-6.5, -18.5, 1, 11);
}
function cabinLive(c, P) {
  if (S.leg.rest.upper) {
    stoveFlame(c);
    glows.push({ x: boatPos.x - 73, y: boatPos.y - 98, r: 22, c: [255, 150, 70], a: 0.5 });
    glows.push({ x: boatPos.x - 2, y: boatPos.y - 118, r: 26, c: [255, 220, 140], a: 0.18 + 0.22 * P.li });
  }
  glows.push({ x: boatPos.x - 58, y: boatPos.y - 62, r: 46, c: [255, 210, 150], a: 0.08 + 0.14 * P.li });
  for (const s of SLOTS) {
    if (S.placed[s.id] !== 'tank' || (s.room === 'upper' && !S.leg.rest.upper)) continue;
    c.save();
    c.translate(s.x, s.y);
    c.strokeStyle = OUT;
    c.lineWidth = 0.7;
    tankFront(c);
    c.restore();
  }
}
function drawRoomUpper(c, P) {
  wallpaper(c, S.walls.upper, -88, -131, 106, 43);
  c.fillStyle = '#9a6a46';
  c.fillRect(-88, -90, 106, 2.5);
  // window
  c.fillStyle = '#3b3458';
  rr(c, -31, -122, 22, 17, 3);
  c.fill();
  const g = c.createLinearGradient(0, -120, 0, -107);
  g.addColorStop(0, rgba(P.sm));
  g.addColorStop(1, rgba(P.sb));
  c.fillStyle = g;
  rr(c, -29, -120, 18, 13, 2);
  c.fill();
  c.fillStyle = '#3b3458';
  c.fillRect(-20.5, -120, 1, 13);
  c.fillStyle = '#f5c6e7';
  rr(c, -33, -124, 26, 4, 2);
  c.fill();
  // stove
  c.fillStyle = '#4a3f5c';
  rr(c, -84, -110, 22, 22, 3);
  c.fill();
  c.fillStyle = '#3b3458';
  rr(c, -81, -104, 16, 10, 2);
  c.fill();
  if (!cabinBake) stoveFlame(c);
  c.fillStyle = '#6b5a78';
  c.fillRect(-77, -131, 5, 21);
  c.fillStyle = '#8f98a8';
  rr(c, -82, -114, 10, 5, 2);
  c.fill();
  // shelf with jars
  c.fillStyle = '#6d4428';
  c.fillRect(-58, -125, 30, 2);
  const jc = ['#4fd3e3', '#ffd76a', '#f5c6e7', '#7cc873', '#f08a6c'];
  for (let i = 0; i < 5; i++) {
    c.fillStyle = jc[i];
    rr(c, -57 + i * 6, -131 + (i % 2), 4.5, 6 - (i % 2), 1.2);
    c.fill();
  }
  // hanging lamp
  c.strokeStyle = '#3b3458';
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(-2, -131);
  c.lineTo(-2, -122);
  c.stroke();
  c.fillStyle = '#ffd76a';
  c.beginPath();
  c.arc(-2, -120, 4, Math.PI, TAU);
  c.fill();
  // ladder hatch top
  c.fillStyle = '#5a3a2a';
  c.fillRect(-21, -90, 10, 2.5);
  drawSlots(c, P, 'upper');
}
function drawRoomsLower(c, P) {
  wallpaper(c, S.walls.living, -100, -83, 80, 57);
  wallpaper(c, S.walls.bed, -20, -83, 60, 57);
  c.fillStyle = 'rgba(80,50,30,.35)';
  c.fillRect(-100, -40, 140, 12);
  c.fillStyle = '#b07a4a';
  c.fillRect(-100, -41, 140, 1.5);
  c.fillStyle = '#8a5a3a';
  c.fillRect(-100, -29.5, 140, 3.5);
  // divider with doorway
  c.fillStyle = '#6d4428';
  c.fillRect(-21.5, -83, 3, 16);
  c.fillRect(-23, -68, 6, 2);
  // porthole bedroom
  c.fillStyle = '#3b3458';
  circ(c, 0, -62, 7);
  c.fill();
  const g = c.createLinearGradient(0, -68, 0, -56);
  g.addColorStop(0, rgba(P.sm));
  g.addColorStop(1, rgba(P.sb));
  c.fillStyle = g;
  circ(c, 0, -62, 5.4);
  c.fill();
  // ladder
  c.strokeStyle = '#8a5a3a';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(-20, -28);
  c.lineTo(-20, -92);
  c.moveTo(-12, -28);
  c.lineTo(-12, -92);
  for (let y = -34; y > -92; y -= 7) {
    c.moveTo(-20, y);
    c.lineTo(-12, y);
  }
  c.stroke();
  // bed
  c.fillStyle = '#8a5a3a';
  rr(c, -9, -46, 4, 18, 1.5);
  c.fill();
  rr(c, 24, -40, 4, 12, 1.5);
  c.fill();
  c.fillStyle = '#9a6a46';
  rr(c, -8, -36, 35, 6, 2);
  c.fill();
  c.fillStyle = '#f7f0de';
  rr(c, -5, -43, 11, 6, 3);
  c.fill();
  c.fillStyle = '#f5a6c8';
  rr(c, 2, -41, 25, 6, 3);
  c.fill();
  c.fillStyle = '#ffd1e4';
  for (let i = 0; i < 4; i++) c.fillRect(5 + i * 6, -40, 2.5, 4);
  // lamp in living (warm ambient)
  drawSlots(c, P, 'living');
  drawSlots(c, P, 'bed');
  drawClutter(c);
}
function drawSlots(c, P, room) {
  for (const s of SLOTS) {
    if (s.room !== room) continue;
    const id = S.placed[s.id];
    if (id) drawFurn(c, id, s.x, s.y, P);
    if (deco && scene === 'cabin') {
      const b = slotBox(s);
      c.save();
      c.setLineDash([3, 2]);
      c.lineWidth = 0.9;
      c.strokeStyle = id ? 'rgba(255,215,106,.9)' : 'rgba(255,255,255,.9)';
      c.fillStyle = id ? 'rgba(255,215,106,.12)' : 'rgba(255,255,255,.14)';
      rr(c, b.x, b.y, b.w, b.h, 3);
      c.fill();
      c.stroke();
      c.setLineDash([]);
      if (!id) {
        c.fillStyle = '#fff';
        c.font = '600 9px Fredoka, sans-serif';
        c.textAlign = 'center';
        c.fillText('+', b.x + b.w / 2, b.y + b.h / 2 + 3);
      }
      c.restore();
    }
  }
}
function slotBox(s) {
  if (s.type === 'wall') return { x: s.x - 10, y: s.y - 9, w: 20, h: 18 };
  if (s.type === 'rug') return { x: s.x - 22, y: s.y - 3, w: 44, h: 6 };
  if (s.type === 'big') return { x: s.x - 22, y: s.y - 24, w: 44, h: 22 };
  return { x: s.x - 7, y: s.y - 22, w: 14, h: 22 };
}
function drawFurn(c, id, x, y, P) {
  c.save();
  c.translate(x, y);
  c.strokeStyle = OUT;
  c.lineWidth = 0.7;
  const li = P ? P.li : 0;
  const seasonalColors = {
    harborstool: '#a6785e',
    shellchime: '#e5c5a0',
    tulipframe: '#c58fba',
    tidecloth: '#70a897',
    shallowsplanter: '#a58c68',
    cornbasket: '#d5b779',
    buoylamp: '#99bde3',
    starflowerjar: '#e5c76c',
    decklantern: '#dd9f69',
    tidalcushion: '#809cca'
  };
  if (seasonalColors[id]) {
    const type = FURN[id].type;
    c.fillStyle = seasonalColors[id];
    if (type === 'rug') rr(c, -22, -3, 44, 4, 2);
    else if (type === 'wall') rr(c, -7, -9, 14, 13, 2);
    else if (type === 'plant') rr(c, -6, -10, 12, 9, 3);
    else rr(c, -9, -12, 18, 11, 3);
    c.fill();
    c.stroke();
    c.fillStyle = FURN[id].light && li > 0.2 ? '#fff0ae' : '#eedccb';
    ell(c, 0, type === 'rug' ? -1 : -6, type === 'rug' ? 13 : 4, type === 'rug' ? 0.6 : 2);
    c.fill();
    if (type === 'plant') {
      c.fillStyle = id === 'starflowerjar' ? '#e8c268' : '#82b18a';
      for (const dx of [-3, 0, 3]) {
        ell(c, dx, -14 - (dx === 0 ? 2 : 0), 2.2, 4.3);
        c.fill();
      }
    }
    c.restore();
    return;
  }
  if (FEST_FURNISHINGS[id]) {
    const art = FEST_FURNISHINGS[id];
    c.fillStyle = id === 'beaconribbon' && S.yearEvents.ribbonWinter ? '#b6cae6' : art.tint;
    const box = art.type === 'rug' ? [-19, -4, 38, 5] : art.type === 'wall' ? [-6, -12, 12, 14] : [-8, -10, 16, 10];
    rr(c, ...box, 2);
    c.fill();
    c.stroke();
    c.strokeStyle = '#ffeace';
    c.beginPath();
    c.moveTo(box[0] + 3, box[1] + 3);
    c.lineTo(box[0] + box[2] - 3, box[1] + 3);
    c.stroke();
    c.restore();
    return;
  }
  switch (id) {
    case 'pierbookend':
      c.fillStyle = '#a48168';
      c.fillRect(-10, -2, 20, 2);
      for (const [i, color] of ['#56839a', '#c08875', '#d8b575'].entries()) {
        c.fillStyle = color;
        rr(c, i * 4 - 6, -9 - i * 1.5, 4, 8 + i * 1.5, 0.5);
        c.fill();
        c.stroke();
      }
      break;
    case 'awningrunner':
      c.fillStyle = '#ba747e';
      rr(c, -20, -3, 40, 5, 2.5);
      c.fill();
      c.stroke();
      c.fillStyle = '#ebd2b4';
      for (const stripe of [-15, -7, 1, 9]) c.fillRect(stripe, -2.5, 3, 3.5);
      break;
    case 'harborchartframe':
      c.fillStyle = '#b08c6c';
      rr(c, -10, -12, 20, 15, 1.4);
      c.fill();
      c.stroke();
      c.fillStyle = '#f4dfb8';
      c.fillRect(-8, -10, 16, 11);
      c.strokeStyle = '#6993a1';
      c.beginPath();
      c.ellipse(0, -4.5, 5.5, 3.5, 0, 0, TAU);
      c.stroke();
      c.fillStyle = '#ac6b6d';
      c.fillRect(2, -2, 1.5, 1.5);
      break;
    case 'jettypot':
      c.fillStyle = '#6ca99e';
      rr(c, -6, -8, 12, 8, 2);
      c.fill();
      c.stroke();
      c.fillStyle = '#d4e1bc';
      c.fillRect(-5, -6, 10, 1);
      c.fillStyle = '#6c927a';
      for (const leaf of [-3, 0, 3]) {
        ell(c, leaf, -11 - (leaf === 0 ? 3 : 0), 2.2, 5);
        c.fill();
      }
      break;
    case 'teatray':
      c.fillStyle = '#ae795d';
      rr(c, -10, -4, 20, 4, 1.5);
      c.fill();
      c.stroke();
      c.fillStyle = '#e5c49c';
      for (const cup of [-4, 4]) {
        rr(c, cup - 2.5, -8, 5, 5, 1.5);
        c.fill();
        c.stroke();
      }
      break;
    case 'wharflamp':
      c.fillStyle = '#916750';
      rr(c, -4.5, -11, 9, 15, 2);
      c.fill();
      c.stroke();
      c.fillStyle = li > 0.2 ? '#ffdf92' : '#ebcb95';
      rr(c, -3, -8, 6, 8, 1.5);
      c.fill();
      c.stroke();
      break;
    case 'bench':
      c.fillStyle = '#8a5a3a';
      c.fillRect(-17, -9, 3, 9);
      c.fillRect(14, -9, 3, 9);
      c.fillStyle = '#a27150';
      rr(c, -19, -11, 38, 4, 2);
      c.fill();
      c.stroke();
      rr(c, -19, -20, 38, 4, 2);
      c.fill();
      c.stroke();
      c.fillStyle = '#8a5a3a';
      c.fillRect(-15, -16, 2, 5);
      c.fillRect(13, -16, 2, 5);
      break;
    case 'sofa':
      c.fillStyle = '#c98fbd';
      c.fillRect(-18, -3, 3, 3);
      c.fillRect(15, -3, 3, 3);
      c.fillStyle = '#e9a9d2';
      rr(c, -20, -21, 40, 12, 6);
      c.fill();
      c.stroke();
      c.fillStyle = '#f5c6e7';
      rr(c, -21, -12, 42, 9, 4);
      c.fill();
      c.stroke();
      c.fillStyle = '#e9a9d2';
      rr(c, -23, -15, 7, 12, 3.5);
      c.fill();
      c.stroke();
      rr(c, 16, -15, 7, 12, 3.5);
      c.fill();
      c.stroke();
      c.fillStyle = '#ffe7a0';
      rr(c, -10, -18, 8, 7, 3);
      c.fill();
      c.fillStyle = '#bfe9e4';
      rr(c, 3, -18, 8, 7, 3);
      c.fill();
      break;
    case 'armchair':
      c.fillStyle = '#4f7a3e';
      c.fillRect(-12, -3, 2.5, 3);
      c.fillRect(9.5, -3, 2.5, 3);
      c.fillStyle = '#6f9a4a';
      rr(c, -12, -22, 24, 13, 6);
      c.fill();
      c.stroke();
      c.fillStyle = '#86b45a';
      rr(c, -13, -12, 26, 9, 4);
      c.fill();
      c.stroke();
      c.fillStyle = '#6f9a4a';
      rr(c, -16, -15, 6, 12, 3);
      c.fill();
      c.stroke();
      rr(c, 10, -15, 6, 12, 3);
      c.fill();
      c.stroke();
      break;
    case 'teatable':
      c.fillStyle = '#8a5a3a';
      c.fillRect(-1, -9, 2.5, 9);
      c.fillRect(-5, -1, 11, 1.5);
      c.fillStyle = '#c08a5a';
      ell(c, 0, -10, 8, 2);
      c.fill();
      c.stroke();
      c.fillStyle = '#f7f0de';
      rr(c, -3, -16, 7, 5, 2.5);
      c.fill();
      c.stroke();
      c.fillRect(3.5, -14, 2.5, 1.2);
      c.fillStyle = '#5fbfbf';
      c.fillRect(-1, -17, 3, 1.4);
      break;
    case 'lamp':
      c.fillStyle = '#3b3458';
      c.fillRect(-0.8, -20, 1.6, 20);
      c.fillRect(-4, -1.5, 8, 1.5);
      for (let i = 0; i < 5; i++) {
        c.fillStyle = ['#bff3ff', '#f5c6e7', '#c4b0f2', '#9fe9f0', '#ffe7a0'][i];
        ell(c, -4 + i * 2, -22 + (i % 2), 2.6, 3.4);
        c.fill();
      }
      c.fillStyle = `rgba(255,236,170,${0.5 + li * 0.5})`;
      circ(c, 0, -19, 2.2);
      c.fill();
      glowsLocal(x, y - 20, 22, [255, 214, 150], 0.12 + 0.2 * li);
      break;
    case 'tank':
      c.fillStyle = '#6d4428';
      rr(c, -9, -5, 18, 5, 1);
      c.fill();
      const tg = c.createLinearGradient(0, -20, 0, -5);
      tg.addColorStop(0, '#aef0fa');
      tg.addColorStop(1, '#3fb8d0');
      c.fillStyle = tg;
      rr(c, -8, -20, 16, 15, 2);
      c.fill();
      c.stroke();
      if (!cabinBake) tankFront(c);
      break;
    case 'fern':
      c.fillStyle = '#c95b45';
      c.beginPath();
      c.moveTo(-5, -8);
      c.lineTo(5, -8);
      c.lineTo(4, 0);
      c.lineTo(-4, 0);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = '#4f9d5a';
      c.lineWidth = 1.4;
      for (let i = -3; i <= 3; i++) {
        c.beginPath();
        c.moveTo(0, -8);
        c.quadraticCurveTo(i * 2, -18, i * 3.4, -16 + Math.abs(i));
        c.stroke();
      }
      break;
    case 'glowplant':
      c.fillStyle = '#5f86a8';
      rr(c, -5, -7, 10, 7, 2);
      c.fill();
      c.stroke();
      c.strokeStyle = '#4f9d6a';
      c.lineWidth = 1;
      for (let i = -1; i <= 1; i++) {
        c.beginPath();
        c.moveTo(i * 2, -7);
        c.lineTo(i * 3.5, -18 - (i === 0 ? 4 : 0));
        c.stroke();
        c.fillStyle = `rgba(255,${(230 - li * 10) | 0},${(160 - li * 30) | 0},1)`;
        ell(c, i * 3.5, -20 - (i === 0 ? 4 : 0), 1.8, 2.6);
        c.fill();
      }
      glowsLocal(x, y - 20, 18, [255, 230, 150], 0.1 + 0.25 * li);
      break;
    case 'clock':
      c.fillStyle = '#c9a14a';
      circ(c, 0, 0, 7.5);
      c.fill();
      c.stroke();
      c.fillStyle = '#fbf6ea';
      circ(c, 0, 0, 5.8);
      c.fill();
      c.strokeStyle = '#3b3458';
      c.lineWidth = 0.9;
      {
        const m = S.time % 60,
          h = (S.time / 60) % 12;
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(Math.sin((h / 12) * TAU) * 3.2, -Math.cos((h / 12) * TAU) * 3.2);
        c.moveTo(0, 0);
        c.lineTo(Math.sin((m / 60) * TAU) * 4.6, -Math.cos((m / 60) * TAU) * 4.6);
        c.stroke();
      }
      break;
    case 'painting':
      c.fillStyle = '#c9a14a';
      rr(c, -10, -8, 20, 15, 1.5);
      c.fill();
      c.stroke();
      {
        const g = c.createLinearGradient(0, -6, 0, 5);
        g.addColorStop(0, '#5a5bd4');
        g.addColorStop(1, '#f7b6c8');
        c.fillStyle = g;
        c.fillRect(-8, -6, 16, 11);
      }
      c.fillStyle = '#c4eef7';
      circ(c, -2, -2, 3.6);
      c.fill();
      c.fillStyle = '#3fb8d0';
      c.fillRect(-8, 2, 16, 3);
      break;
    case 'ondolantern':
      c.fillStyle = '#a6d3ba';
      rr(c, -6, -8, 12, 15, 3);
      c.fill();
      c.stroke();
      c.fillStyle = '#e9cc81';
      c.fillRect(-2, -4, 4, 7);
      break;
    case 'bluesticker':
      drawFish(c, FM.glassfin, 0, 0, 13, 1, 0);
      break;
    case 'starsticker':
      c.fillStyle = '#ffe187';
      c.beginPath();
      c.moveTo(0, -8);
      c.lineTo(2, -2);
      c.lineTo(8, 0);
      c.lineTo(2, 2);
      c.lineTo(0, 8);
      c.lineTo(-2, 2);
      c.lineTo(-8, 0);
      c.lineTo(-2, -2);
      c.closePath();
      c.fill();
      c.stroke();
      break;
    case 'buoyprint':
      c.fillStyle = '#bae0dd';
      rr(c, -9, -8, 18, 16, 1);
      c.fill();
      c.stroke();
      c.fillStyle = '#e49057';
      c.fillRect(-3, -4, 6, 9);
      break;
    case 'chart':
      c.fillStyle = '#f6e6be';
      rr(c, -10, -8, 20, 15, 1);
      c.fill();
      c.stroke();
      c.fillStyle = '#5a3a2a';
      const r = rng(5);
      for (let i = 0; i < 9; i++) {
        circ(c, -8 + r() * 16, -6 + r() * 11, 0.6);
        c.fill();
      }
      c.strokeStyle = 'rgba(90,58,42,.6)';
      c.beginPath();
      c.moveTo(-6, 3);
      c.lineTo(-1, -3);
      c.lineTo(5, -1);
      c.stroke();
      break;
    case 'trophy':
      c.fillStyle = '#8a5a3a';
      rr(c, -11, -6, 22, 12, 3);
      c.fill();
      c.stroke();
      drawFish(c, FM.velvetray, 0, 0, 16, 1, 0);
      break;
    case 'kelprug':
      c.fillStyle = '#5f9a55';
      ell(c, 0, 0, 21, 2.6);
      c.fill();
      c.strokeStyle = '#8cc673';
      c.lineWidth = 0.8;
      ell(c, 0, 0, 16, 1.6);
      c.stroke();
      break;
    case 'coralrug':
      c.fillStyle = '#f08a6c';
      ell(c, 0, 0, 21, 2.6);
      c.fill();
      c.fillStyle = '#ffd1c0';
      for (let i = -15; i <= 15; i += 6) c.fillRect(i, -1.6, 2.4, 3.2);
      break;
  }
  c.restore();
}
function glowsLocal(lx, ly, r, col, a) {
  if (scene === 'cabin' || zoomT > 0.1) glows.push({ x: boatPos.x + lx, y: boatPos.y + ly, r, c: col, a });
}
