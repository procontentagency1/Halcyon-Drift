'use strict';
/* Seeded surfaces for Lantern Harbor and later town style packs. */

const HARBOR_MATERIALS = {
  planks: { name: 'Wooden planks', tint: '#c5956f', paint: paintHarborPlanks },
  brick: { name: 'Brick', tint: '#c98d81', paint: paintHarborBrick },
  stone: { name: 'Field stone', tint: '#aaadb2', paint: paintHarborStone },
  plaster: { name: 'Painted plaster', tint: '#b8c9ac', paint: paintHarborPlaster },
  shingles: { name: 'Shingles and tiles', tint: '#a68ca7', paint: paintHarborShingles },
  metal: { name: 'Corrugated metal', tint: '#9eb2ae', paint: paintHarborMetal },
  canvas: { name: 'Awning canvas', tint: '#dda2a2', paint: paintHarborCanvas },
  glass: { name: 'Glass', tint: '#acd6d9', paint: paintHarborGlass }
};

function drawHarborMaterial(c, id, box, options) {
  const { x, y, w, h } = box;
  const { seed, wear, palette: P, tint = HARBOR_MATERIALS[id].tint, vertical = false } = options;
  const color = mixc(hx(tint), hx('#838281'), wear * 0.19);
  const ambient = mixc(color, P.am, P.aa * 0.33);
  const base = mixc(ambient, hx('#434265'), P.li * 0.45);
  const shade = (amount, alpha = 1) =>
    rgba(mixc(base, hx(amount < 0 ? '#544659' : '#fff3dd'), Math.abs(amount)), alpha);
  const random = rng(seed);
  const stroke = (color, width, points) => {
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.stroke();
  };
  c.save();
  c.translate(x, y);
  c.beginPath();
  c.rect(0, 0, w, h);
  c.clip();
  if (id === 'planks' && vertical) {
    c.translate(w, 0);
    c.rotate(Math.PI / 2);
    paintHarborPlanks(c, { w: h, h: w, wear, random, shade, stroke, P });
  } else HARBOR_MATERIALS[id].paint(c, { w, h, wear, random, shade, stroke, P });

  if (w > 8 && h > 6 && !vertical) {
    const wash = c.createLinearGradient(0, 0, w, h);
    wash.addColorStop(0, shade(0.95, 0.26));
    wash.addColorStop(0.58, shade(0.35, 0.07));
    wash.addColorStop(1, shade(-0.8, 0.28));
    c.fillStyle = wash;
    c.fillRect(0, 0, w, h);
  }
  c.fillStyle = shade(-0.34, 0.17 + wear * 0.09);
  for (let i = 0; i < Math.ceil((w * h) / 68); i++) {
    const sx = random() * w;
    const sy = random() * h;
    const size = 0.18 + random() * 0.38;
    c.fillRect(sx, sy, size, size);
  }
  c.restore();
}

function paintHarborPlanks(c, { w, h, wear, random, shade, stroke }) {
  for (let y = 0; y < h; y += 9) {
    c.fillStyle = shade((random() - 0.5) * 0.2);
    c.fillRect(0, y, w, 9);
    stroke(shade(-0.18), 0.55, [
      [0, y + 8.7],
      [w, y + 8.7]
    ]);
    stroke(shade(0.24), 0.6, [
      [0, y + 0.9],
      [w, y + 0.9]
    ]);
    for (let x = -18 + random() * 34; x < w; x += 43 + random() * 35) {
      const knot = x + 13 + random() * 9;
      stroke(shade(-0.2), 0.5, [
        [x, y + 1],
        [x, y + 8]
      ]);
      c.fillStyle = shade(-0.42, 0.8);
      c.fillRect(x + 1.6, y + 2.3, 1, 0.8);
      c.fillRect(x + 1.6, y + 6.2, 1, 0.8);
      stroke(shade(-0.22, 0.56), 0.55, [
        [knot, y + 4],
        [knot + 7, y + 3.4],
        [knot + 25, y + 4]
      ]);
      if (random() < 0.25 + wear * 0.34) {
        c.strokeStyle = shade(-0.34, 0.55);
        c.lineWidth = 0.45;
        ell(c, knot + 5, y + 4.3, 3.8, 1.3);
        c.stroke();
      }
      if (random() < wear * 0.65)
        stroke(shade(0.66, 0.64), 0.85, [
          [x + 4, y + 7],
          [x + 11, y + 6.1],
          [x + 17, y + 7]
        ]);
    }
  }
}

function paintHarborBrick(c, { w, h, wear, random, shade }) {
  c.fillStyle = shade(0.52);
  c.fillRect(0, 0, w, h);
  for (let row = 0; row * 8 < h; row++) {
    const y = row * 8;
    for (let x = (row % 2) * 9 - 18; x < w; x += 18) {
      c.fillStyle = shade((random() - 0.52) * 0.32);
      rr(c, x + 0.45, y + 0.45, 17.05, 7.1, 0.8);
      c.fill();
      c.fillStyle = shade(-0.25, 0.5);
      c.fillRect(x + 1, y + 6.8, 15.4, 0.6);
      if (random() < wear * 0.32) {
        c.fillStyle = random() < 0.5 ? shade(0.57, 0.64) : 'rgba(105,126,83,.48)';
        c.fillRect(x + 1, y + 5.6, 3 + random() * 3, 1.6);
      }
    }
  }
}

function paintHarborStone(c, { w, h, wear, random, shade, stroke }) {
  c.fillStyle = shade(-0.21);
  c.fillRect(0, 0, w, h);
  for (let row = 0; row * 12 < h; row++) {
    const y = row * 12 + 0.7;
    for (let x = -17 + (row % 2) * 8; x < w; ) {
      const length = 14 + random() * 13;
      const height = 9 + random() * 1.7;
      c.fillStyle = shade((random() - 0.58) * 0.34);
      c.beginPath();
      c.moveTo(x + 4, y);
      c.lineTo(x + length - 4, y + random() * 1.8);
      c.quadraticCurveTo(x + length, y + 3, x + length - 0.5, y + height - 2);
      c.lineTo(x + length - 4, y + height);
      c.lineTo(x + 3, y + height - random() * 1.9);
      c.quadraticCurveTo(x, y + height - 2, x + 0.4, y + 2);
      c.closePath();
      c.fill();
      stroke(shade(0.28, 0.52), 0.65, [
        [x + 5, y + 1.4],
        [x + length - 5, y + 2]
      ]);
      if (random() < 0.08 + wear * 0.46) {
        c.fillStyle = 'rgba(111,129,89,.48)';
        ell(c, x + length * 0.52, y + height, length * 0.28, 1.4);
        c.fill();
      }
      x += length + 0.9;
    }
  }
  const damp = c.createLinearGradient(0, h * 0.64, 0, h);
  damp.addColorStop(0, shade(-0.4, 0));
  damp.addColorStop(1, shade(-0.51, 0.43 + 0.18 * wear));
  c.fillStyle = damp;
  c.fillRect(0, h * 0.64, w, h * 0.36);
}

function paintHarborPlaster(c, { w, h, wear, random, shade, stroke }) {
  c.fillStyle = shade(0.04);
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < Math.ceil((w * h) / 290); i++) {
    c.fillStyle = shade(i % 2 ? 0.42 : -0.34, 0.06 + wear * 0.065);
    ell(c, random() * w, random() * h, 4 + random() * 13, 1.5 + random() * 7);
    c.fill();
  }
  for (let i = 0; i < Math.ceil((w / 42) * wear); i++) {
    const x = random() * w;
    const y = random() * h * 0.58;
    stroke(shade(-0.43, 0.58), 0.52, [
      [x, y],
      [x - 2, y + 6],
      [x + 2, y + 9],
      [x + 1, y + 16]
    ]);
    stroke(shade(-0.39, 0.22), 1.2, [
      [x + 5, 0],
      [x + 5.8, h * 0.58]
    ]);
  }
}

function paintHarborShingles(c, { w, h, wear, random, shade }) {
  c.fillStyle = shade(-0.25);
  c.fillRect(0, 0, w, h);
  for (let row = 0; row * 8 < h; row++) {
    for (let x = (row % 2) * 7 - 14; x < w; x += 14) {
      const y = row * 8 + (random() - 0.5) * wear * 1.45;
      c.fillStyle = shade((random() - 0.55) * 0.32);
      rr(c, x + 0.4, y, 13.4, 7.8, 1.6);
      c.fill();
      c.fillStyle = shade(0.45, 0.52);
      c.fillRect(x + 0.9, y + 5.8, 12, 0.65);
      if (random() < wear * 0.27) {
        c.fillStyle = 'rgba(104,130,84,.48)';
        ell(c, x + 5, y + 6.5, 3 + random() * 2, 1.35);
        c.fill();
      }
    }
  }
}

function paintHarborMetal(c, { w, h, wear, random, shade }) {
  for (let x = 0; x < w; x += 5) {
    const ridge = c.createLinearGradient(x, 0, x + 5, 0);
    ridge.addColorStop(0, shade(-0.3));
    ridge.addColorStop(0.4, shade(0.31));
    ridge.addColorStop(1, shade(-0.21));
    c.fillStyle = ridge;
    c.fillRect(x, 0, 5, h);
    if (x % 20 !== 0) continue;
    c.fillStyle = shade(-0.48);
    c.fillRect(x + 2, 6, 1.2, 1.2);
    if (random() < wear * 0.85) {
      const rust = c.createLinearGradient(0, 8, 0, 10 + h * 0.72);
      rust.addColorStop(0, 'rgba(151,86,61,.68)');
      rust.addColorStop(1, 'rgba(151,86,61,0)');
      c.fillStyle = rust;
      c.fillRect(x + 1.8, 8, 1.7, h);
    }
  }
}

function paintHarborCanvas(c, { w, h, wear, random, shade, stroke }) {
  c.fillStyle = shade(0.4);
  c.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 22) {
    const fold = c.createLinearGradient(x, 0, x + 12, 0);
    fold.addColorStop(0, shade(-0.18));
    fold.addColorStop(0.48, shade(0.04));
    fold.addColorStop(1, shade(-0.08));
    c.fillStyle = fold;
    c.fillRect(x + (wear * random()) / 2, 0, 12, h);
  }
  for (let x = 1; x < w; x += 2.4)
    stroke(shade(-0.25, 0.16), 0.36, [
      [x, 0],
      [x, h]
    ]);
  for (let y = 1; y < h; y += 2.3)
    stroke(shade(0.46, 0.31), 0.38, [
      [0, y],
      [w, y]
    ]);
  stroke(shade(-0.3, 0.65), 0.55, [
    [0, h - 2],
    [w, h - 2]
  ]);
  if (wear > 0.4) {
    c.fillStyle = shade(0.72, 0.5);
    for (let x = 0; x < w; x += 2 + random() * 4) c.fillRect(x, h - 1.9, 0.6, 0.5 + random() * 1.5);
  }
}

function paintHarborGlass(c, { w, h, wear, random, shade, stroke, P }) {
  const glass = c.createLinearGradient(0, 0, 0, h);
  glass.addColorStop(0, shade(-0.24));
  glass.addColorStop(0.58, P.li < 0.2 ? '#ffe4a2' : shade(0.2));
  glass.addColorStop(1, shade(-0.1));
  c.fillStyle = glass;
  c.fillRect(0, 0, w, h);
  // Lamps are lit inside after dusk: the panes turn amber before the reflections go on top.
  if (P.li > 0.2) {
    const lamp = c.createLinearGradient(0, 0, 0, h);
    lamp.addColorStop(0, `rgba(255,196,120,${Math.min(0.85, (P.li - 0.2) * 1.3)})`);
    lamp.addColorStop(1, `rgba(255,226,160,${Math.min(0.95, (P.li - 0.2) * 1.5)})`);
    c.fillStyle = lamp;
    c.fillRect(0, 0, w, h);
  }
  if (P.li > 0.25) {
    const windowLight = c.createRadialGradient(w * 0.53, h * 0.61, 2, w * 0.53, h * 0.61, w * 0.56);
    windowLight.addColorStop(0, rgba(hx('#ffe1a0'), P.li * 0.82));
    windowLight.addColorStop(1, 'rgba(248,182,113,0)');
    c.fillStyle = windowLight;
    c.fillRect(0, 0, w, h);
  }
  for (const offset of [0.12, 0.63]) {
    const x = w * offset;
    stroke(shade(0.76, 0.46 - wear * 0.17), 2.3, [
      [x, 0],
      [x - h * 0.73, h]
    ]);
    stroke(shade(0.92, 0.57 - wear * 0.17), 0.7, [
      [x + 4, 0],
      [x + 4 - h * 0.73, h]
    ]);
  }
  for (let i = 0; i < Math.ceil((w / 14) * wear); i++) {
    c.fillStyle = shade(0.54, 0.23);
    ell(c, random() * w, random() * h, 4 + random() * 8, 1 + random() * 2);
    c.fill();
  }
}
