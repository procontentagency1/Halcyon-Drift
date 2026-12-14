'use strict';
/* Data-driven promenade shopfronts. The calling scene caches each finished building. */

function harborSurface(c, id, x, y, w, h, building, P, tint) {
  drawHarborMaterial(
    c,
    id,
    { x, y, w, h },
    {
      seed: building.seed,
      wear: building.wear,
      palette: P,
      tint,
      vertical: id === 'planks' && building.front === 'tools'
    }
  );
}

function harborBlock(c, x, y, w, h, color, radius = 1.5) {
  c.fillStyle = color;
  c.strokeStyle = OUT;
  c.lineWidth = 0.85;
  rr(c, x, y, w, h, radius);
  c.fill();
  c.stroke();
}

function harborRoof(c, building, P, x, top, w) {
  const kind = building.roof;
  const depth = kind === 'flat' ? 5 : kind === 'shed' ? 13 : 17;
  c.save();
  c.beginPath();
  c.moveTo(x - 5, top + 2);
  if (kind === 'hip') {
    c.lineTo(x + w * 0.24, top - depth);
    c.lineTo(x + w * 0.8, top - depth);
  } else if (kind === 'gable' || kind === 'tower') c.lineTo(x + w * 0.5, top - depth);
  else {
    c.lineTo(x - 3, top - depth);
    c.lineTo(x + w + 3, top - (kind === 'shed' ? 4 : depth));
  }
  c.lineTo(x + w + 5, top + 2);
  c.closePath();
  c.strokeStyle = OUT;
  c.lineWidth = 1.6;
  c.stroke();
  c.clip();
  harborSurface(c, 'shingles', x - 5, top - depth, w + 10, depth + 2, building, P, building.cap);
  c.restore();
  harborBlock(c, x - 5, top + 1, w + 10, 3.6, '#875867', 0.8);
}

function harborWindow(c, building, P, x, y, w, h, arch = false) {
  const frame = P.li > 0.48 ? '#63546d' : '#8c645f';
  c.save();
  if (arch) {
    c.beginPath();
    c.moveTo(x, y + h);
    c.lineTo(x, y + 7);
    c.quadraticCurveTo(x + w / 2, y - 7, x + w, y + 7);
    c.lineTo(x + w, y + h);
    c.closePath();
  } else rr(c, x, y, w, h, 1.5);
  c.strokeStyle = frame;
  c.lineWidth = 2.4;
  c.stroke();
  c.clip();
  harborSurface(c, 'glass', x, y, w, h, building, P);
  const sun = c.createLinearGradient(x, y, x + w, y + h);
  sun.addColorStop(0, '#fff7bdc9');
  sun.addColorStop(0.65, '#ffe49937');
  sun.addColorStop(1, '#f89e5077');
  c.fillStyle = sun;
  c.fillRect(x, y, w, h);
  c.fillStyle = frame;
  c.fillRect(x + w * 0.5 - 0.7, y, 1.4, h);
  c.fillRect(x, y + h * 0.51, w, 1.3);
  c.restore();
  harborBlock(c, x - 1.5, y + h - 0.8, w + 3, 2.8, frame, 0.5);
}

function harborDoor(c, x, y, w, h, boarded) {
  harborBlock(c, x, y, w, h, '#744f5f');
  harborBlock(c, x + 2, y + 2, w - 4, h * 0.39, boarded ? '#735965' : '#a4acaf');
  c.fillStyle = '#f4d092';
  c.fillRect(x + w - 4, y + h * 0.58, 1.6, 1.6);
  if (boarded) {
    c.save();
    c.translate(x + 2, y + h * 0.26);
    c.rotate(0.27);
    harborBlock(c, -4, 0, w + 8, 4, '#a2826b', 0.4);
    harborBlock(c, 0, 9, w + 4, 4, '#a78d79', 0.4);
    c.restore();
  }
}

function harborAwning(c, building, P, x, y, w) {
  c.save();
  c.beginPath();
  c.moveTo(x + 2, y);
  c.lineTo(x + w - 2, y);
  c.lineTo(x + w + 2, y + 8.5);
  for (let n = 8; n > 0; n--) {
    const left = x - 2 + ((n - 1) * (w + 4)) / 8;
    c.quadraticCurveTo(left + (w + 4) / 16, y + 14, left, y + 8.5);
  }
  c.closePath();
  c.strokeStyle = OUT;
  c.lineWidth = 1.25;
  c.stroke();
  c.clip();
  harborSurface(c, 'canvas', x - 3, y, w + 6, 13, building, P, building.cap);
  c.restore();
}

function harborCounter(c, building, P, x, y, w, closed) {
  harborBlock(c, x, y - 32, w, 32, closed ? '#7e6470' : P.li > 0.35 ? '#986b63' : '#80646b');
  harborSurface(c, 'planks', x + 2, y - 30, w - 4, closed ? 26 : 23, building, P, closed ? '#916f64' : '#bf8e77');
  if (!closed) {
    const colors = ['#d59a90', '#b9d4a6', '#f3cd86', '#9bb5c2', '#bb9dbc'];
    const random = rng(building.seed);
    if (building.front === 'tools') {
      for (let i = 0; i < 6; i++) {
        const hook = x + 8 + (i * (w - 16)) / 6;
        c.strokeStyle = '#695059';
        c.lineWidth = 1.35;
        c.beginPath();
        c.moveTo(hook, y - 26);
        c.lineTo(hook + 1, y - 17);
        c.stroke();
        harborBlock(c, hook - 2, y - 27, 4 + (i % 3), 2, '#b5a7a0', 0.4);
      }
    } else {
      for (const row of [19, 10]) {
        harborBlock(c, x + 3, y - row, w - 6, 1.4, '#785463', 0.3);
        for (let offset = 6; offset < w - 7; offset += 7 + Math.round(random() * 4)) {
          const height = 3 + random() * 3;
          const jar = x + offset;
          harborBlock(c, jar, y - row - height, 4, height, colors[Math.floor(random() * colors.length)], 0.8);
          c.fillStyle = '#744f59';
          c.fillRect(jar + 0.3, y - row - height - 0.6, 3.4, 1);
        }
      }
    }
  }
  harborBlock(c, x - 2, y - 5, w + 4, 4.7, '#af7d65');
}

function harborHero(c, building, P, y, restored) {
  const x = building.x;
  switch (building.hero) {
    case 'fish': {
      c.save();
      c.translate(x - 1, y - 50);
      c.fillStyle = '#e7d8a8';
      c.strokeStyle = OUT;
      c.lineWidth = 1;
      ell(c, 0, 0, 16, 5);
      c.fill();
      c.stroke();
      c.beginPath();
      c.moveTo(13, 0);
      c.lineTo(22, -5);
      c.lineTo(21, 5);
      c.closePath();
      c.fill();
      c.stroke();
      c.fillStyle = '#554258';
      circ(c, -9, -0.5, 0.95);
      c.fill();
      c.restore();
      break;
    }
    case 'skiff':
      c.fillStyle = restored ? '#8bafaa' : '#c78c75';
      c.strokeStyle = OUT;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(x - 51, y - 12);
      c.lineTo(x - 14, y - 12);
      c.quadraticCurveTo(x - 18, y - 4, x - 25, y - 4);
      c.lineTo(x - 45, y - 4);
      c.closePath();
      c.fill();
      c.stroke();
      harborBlock(c, x - 47, y - 4, 30, 2.2, '#806461');
      break;
    case 'bunting':
      for (let i = 0; i < 6; i++) {
        c.fillStyle = ['#d495a3', '#f0cd9d', '#91b9ae'][i % 3];
        c.beginPath();
        c.moveTo(x - 31 + i * 11, y - 42);
        c.lineTo(x - 25 + i * 11, y - 42);
        c.lineTo(x - 28 + i * 11, y - 37);
        c.fill();
      }
      break;
    case 'tower':
      harborBlock(c, x - 33, y - 70, 21, 31, '#9b8093');
      harborRoof(c, { ...building, roof: 'gable' }, P, x - 33, y - 70, 21);
      harborWindow(c, building, P, x - 28, y - 65, 10, 13, true);
      break;
    case 'lanterns':
      for (const dx of [-32, 31]) {
        c.strokeStyle = OUT;
        c.beginPath();
        c.moveTo(x + dx, y - 31);
        c.lineTo(x + dx, y - 24);
        c.stroke();
        harborBlock(c, x + dx - 2.7, y - 24, 5.4, 6, P.li > 0.24 ? '#ffe094' : '#c38264');
      }
      break;
    case 'dome':
      c.fillStyle = '#78a099';
      c.strokeStyle = OUT;
      c.lineWidth = 1.1;
      c.beginPath();
      c.moveTo(x - 15, y - 39);
      c.quadraticCurveTo(x - 15, y - 51, x, y - 54);
      c.quadraticCurveTo(x + 15, y - 51, x + 15, y - 39);
      c.closePath();
      c.fill();
      c.stroke();
      break;
    case 'archedWindow':
      harborWindow(c, building, P, x - 6, y - 29, 12, 15, true);
      break;
  }
}

function paintHarborBuilding(c, building, P, y, state) {
  const kit = {
    storefront: paintStorefront,
    workshop: paintWorkshop,
    cottage: paintCottage,
    guild: paintGuild,
    stall: paintStall,
    musholla: paintMusholla,
    chapel: paintChapel
  }[building.kit];
  if (kit) {
    kit(c, building, P, y, state);
    for (const [dx, up, width] of building.planters || []) windowBox(c, building.x + dx, y - up, width, P.li > 0.5);
    return;
  }
  const { width: w, height: h } = building;
  const x = building.x - w / 2;
  harborBlock(c, x - 1, y - h, w + 2, h, HARBOR_PACK.ground);
  harborSurface(c, building.wall, x, y - h, w, h, building, P, building.tint);
  harborRoof(c, building, P, x, y - h, w);
  if (building.front === 'market' || building.front === 'tools' || building.front === 'stall') {
    const counterX = x + w * 0.14;
    const counterW = w * 0.71;
    harborCounter(c, building, P, counterX, y - 1, counterW, state.closed);
    if (building.front !== 'tools') harborAwning(c, building, P, counterX - 3, y - 40, counterW + 6);
    if (building.floors > 1)
      for (const offset of [0.19, 0.69]) harborWindow(c, building, P, x + offset * w, y - 55, w * 0.13, 12);
  } else {
    harborWindow(c, building, P, x + 9, y - h + 8, w * 0.24, h * 0.39, building.roof === 'tower');
    harborDoor(c, x + w * 0.63, y - 22, w * 0.16, 22, building.front === 'boarded');
  }
  harborHero(c, building, P, y, state.restored);
  for (const prop of building.props) {
    const px = x + w - 10;
    if (prop === 'pots') {
      harborBlock(c, px - 4, y - 5, 7, 5, '#c28673');
      c.fillStyle = '#739982';
      for (const dx of [-5, -1, 3]) {
        ell(c, px + dx, y - 7, 2, 3);
        c.fill();
      }
    } else if (prop === 'barrel') harborBlock(c, x - 4, y - 8, 9, 8, '#9a7464', 3);
    else harborBlock(c, x + 5, y - 7, 9, 7, '#bd936a');
  }
  const signY = building.hero === 'fish' ? y - 60 : y - h + 5;
  shoreSign(c, building.sign, building.x, signY, Math.min(w - 12, building.sign.length * 4.1 + 8), HARBOR_PACK.signs);
}

/* ===== 0.7.2.2 storefront and terrace houses ===== */
// A colour seen in the game's light: the same ambient tint and night shade the materials use.
function harborTone(P, color, light = 0, alpha = 1) {
  let base = mixc(hx(color), P.am, P.aa * 0.33);
  base = mixc(base, hx('#434265'), P.li * 0.45);
  if (light) base = mixc(base, hx(light < 0 ? '#3e3450' : '#fff3dd'), Math.abs(light));
  return rgba(base, alpha);
}

function harborShape(c, fill, points, line = 1) {
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  c.closePath();
  c.fillStyle = fill;
  c.fill();
  if (line) {
    c.strokeStyle = OUT;
    c.lineWidth = line;
    c.stroke();
  }
}

// A soft band of shade under an overhang, so roofs and awnings sit on the wall instead of floating.
function harborEaveShade(c, x, y, w, depth, alpha = 0.3) {
  const shade = c.createLinearGradient(0, y, 0, y + depth);
  shade.addColorStop(0, `rgba(48,36,70,${alpha})`);
  shade.addColorStop(1, 'rgba(48,36,70,0)');
  c.fillStyle = shade;
  c.fillRect(x, y, w, depth);
}

function harborGlow(c, x, y, radius, strength) {
  if (strength <= 0) return;
  const glow = c.createRadialGradient(x, y, 0.5, x, y, radius);
  glow.addColorStop(0, `rgba(255,214,140,${0.55 * strength})`);
  glow.addColorStop(0.45, `rgba(255,190,120,${0.2 * strength})`);
  glow.addColorStop(1, 'rgba(255,190,120,0)');
  c.fillStyle = glow;
  c.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

// A shuttered window with a sill and an optional flower box.
function harborShutterWindow(c, b, P, x, y, w, h, flowers, random) {
  const shutter = harborTone(P, b.shutter || '#7d9aa6');
  for (const side of [x - w * 0.42, x + w + 0.4]) {
    harborBlock(c, side, y - 0.5, w * 0.42, h + 1, shutter, 0.6);
    c.strokeStyle = harborTone(P, b.shutter || '#7d9aa6', -0.3, 0.7);
    c.lineWidth = 0.4;
    for (let line = y + 2.5; line < y + h - 1; line += 2.2) {
      c.beginPath();
      c.moveTo(side + 0.9, line);
      c.lineTo(side + w * 0.42 - 0.9, line);
      c.stroke();
    }
  }
  harborWindow(c, b, P, x, y, w, h);
  harborEaveShade(c, x - 1, y + 1.4, w + 2, 3, 0.22);
  if (!flowers) return;
  harborBlock(c, x - 2, y + h + 1.2, w + 4, 4, harborTone(P, '#a7745f'), 0.8);
  const petals = ['#f2a7b4', '#fff0d6', '#f6c66f', '#c9a2df'];
  for (let i = 0; i < Math.round(w / 2.4); i++) {
    const fx = x - 1 + random() * (w + 2);
    c.fillStyle = harborTone(P, '#6f9e72', random() * 0.2 - 0.1);
    ell(c, fx, y + h + 0.9, 1.6, 1.3);
    c.fill();
    if (random() < 0.6) {
      c.fillStyle = harborTone(P, petals[Math.floor(random() * petals.length)]);
      circ(c, fx + random() - 0.5, y + h - 0.2 - random(), 0.8);
      c.fill();
    }
  }
}

function harborRoofShape(c, b, P, x, top, w, rise, kind, overhang = 6) {
  const left = x - overhang;
  const right = x + w + overhang;
  const points =
    kind === 'gable'
      ? [
          [left, top + 1.5],
          [x + w / 2, top - rise],
          [right, top + 1.5]
        ]
      : kind === 'shed'
        ? [
            [left, top + 1.5],
            [left + 2, top - rise],
            [right, top - rise * 0.35],
            [right, top + 1.5]
          ]
        : [
            [left, top + 1.5],
            [x + Math.min(w * 0.18, rise * 0.9), top - rise],
            [x + w - Math.min(w * 0.18, rise * 0.9), top - rise],
            [right, top + 1.5]
          ];
  c.save();
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  c.closePath();
  c.clip();
  harborSurface(c, 'shingles', left, top - rise - 1, right - left, rise + 3, b, P, b.roofTint || b.cap);
  // Light from the upper left: the right half of a gable falls into soft shade.
  if (kind === 'gable') {
    c.fillStyle = 'rgba(52,40,78,.16)';
    c.fillRect(x + w / 2, top - rise, w / 2 + overhang, rise + 2);
  }
  c.restore();
  c.beginPath();
  c.moveTo(...points[0]);
  for (const point of points.slice(1)) c.lineTo(...point);
  c.closePath();
  c.strokeStyle = OUT;
  c.lineWidth = 1.2;
  c.stroke();
  harborBlock(c, left - 0.5, top + 0.5, right - left + 1, 2.6, harborTone(P, '#7c5464'), 0.6);
}

function harborChimney(c, b, P, x, y, h) {
  harborBlock(c, x, y - h, 8, h, harborTone(P, '#b07f72'), 0.6);
  c.save();
  c.beginPath();
  c.rect(x + 0.6, y - h + 0.6, 6.8, h - 1.2);
  c.clip();
  harborSurface(c, 'brick', x, y - h, 8, h, b, P, '#c08a7b');
  c.restore();
  harborBlock(c, x - 1.2, y - h - 2, 10.4, 2.8, harborTone(P, '#76606e'), 0.6);
}

// The shop's back wall, shelves and stock, lit warmly from inside.
function harborShopInterior(c, b, P, x, y, w, h, random) {
  const inside = c.createLinearGradient(0, y, 0, y + h);
  inside.addColorStop(0, harborTone(P, '#6a4f5c'));
  inside.addColorStop(0.55, harborTone(P, '#a37b6c'));
  inside.addColorStop(1, harborTone(P, '#c09479'));
  c.fillStyle = inside;
  c.fillRect(x, y, w, h);
  // Back wall boards.
  c.strokeStyle = 'rgba(60,40,62,.22)';
  c.lineWidth = 0.5;
  for (let bx = x + 5; bx < x + w; bx += 7) {
    c.beginPath();
    c.moveTo(bx, y);
    c.lineTo(bx, y + h);
    c.stroke();
  }
  harborGlow(c, x + w * 0.5, y + h * 0.42, w * 0.55, 0.55 + P.li * 0.6);
  const stock = ['#e4a0a0', '#b9d6a4', '#f4cf84', '#a7c4d6', '#c9a8d4', '#f1e4c4', '#e8b483'];
  const shelves = [y + h * 0.22, y + h * 0.46];
  for (const sy of shelves) {
    for (let ix = x + 3; ix < x + w - 5; ) {
      const kind = random();
      const color = stock[Math.floor(random() * stock.length)];
      if (kind < 0.55) {
        const jh = 3.4 + random() * 2.6;
        const jw = 3 + random() * 1.4;
        harborBlock(c, ix, sy - jh, jw, jh, harborTone(P, color), 0.9);
        c.fillStyle = 'rgba(255,250,235,.45)';
        c.fillRect(ix + 0.7, sy - jh + 1, 0.7, jh - 1.8);
        harborBlock(c, ix - 0.2, sy - jh - 1.1, jw + 0.4, 1.3, harborTone(P, '#7a5a5e'), 0.3);
        ix += jw + 1 + random() * 1.4;
      } else if (kind < 0.8) {
        // A tea or spice tin (no bottles: the harbor sells no alcohol, and bottles read as it).
        harborBlock(c, ix, sy - 4.6, 4.2, 4.6, harborTone(P, color, -0.08), 0.6);
        harborBlock(c, ix - 0.3, sy - 5.4, 4.8, 1.2, harborTone(P, '#c9a86a'), 0.3);
        ix += 5.4;
      } else {
        c.fillStyle = harborTone(P, '#d9bf98');
        c.strokeStyle = OUT;
        c.lineWidth = 0.6;
        c.beginPath();
        c.moveTo(ix, sy);
        c.quadraticCurveTo(ix - 0.5, sy - 5, ix + 2.5, sy - 6);
        c.lineTo(ix + 4.5, sy - 6);
        c.quadraticCurveTo(ix + 7.5, sy - 5, ix + 7, sy);
        c.closePath();
        c.fill();
        c.stroke();
        ix += 8.5;
      }
    }
    harborBlock(c, x + 1, sy, w - 2, 1.8, harborTone(P, '#7c5662'), 0.4);
    c.fillStyle = 'rgba(48,32,58,.25)';
    c.fillRect(x + 1, sy + 1.8, w - 2, 1.6);
  }
  // Herbs drying from the beam.
  for (let hx0 = x + 6; hx0 < x + w - 4; hx0 += 9 + random() * 6) {
    c.strokeStyle = 'rgba(70,52,64,.6)';
    c.lineWidth = 0.35;
    c.beginPath();
    c.moveTo(hx0, y);
    c.lineTo(hx0, y + 3);
    c.stroke();
    c.fillStyle = harborTone(P, random() < 0.5 ? '#7fa874' : '#b4a66a');
    ell(c, hx0, y + 4.6, 1.4, 2.3);
    c.fill();
  }
}

function harborProduceCrate(c, P, x, y, w, fruit, random) {
  harborBlock(c, x, y - 6, w, 6, harborTone(P, '#c29266'), 0.8);
  c.strokeStyle = 'rgba(92,62,60,.5)';
  c.lineWidth = 0.45;
  c.beginPath();
  c.moveTo(x + 0.8, y - 3);
  c.lineTo(x + w - 0.8, y - 3);
  c.stroke();
  for (let i = 0; i < w / 2.2; i++) {
    c.fillStyle = harborTone(P, fruit, random() * 0.24 - 0.12);
    circ(c, x + 1.6 + random() * (w - 3.2), y - 6.3 - random() * 1.4, 1.35);
    c.fill();
  }
  c.fillStyle = 'rgba(255,250,235,.4)';
  for (let i = 0; i < w / 4; i++) {
    circ(c, x + 1.6 + random() * (w - 3.2), y - 7 - random(), 0.4);
    c.fill();
  }
}

function harborSack(c, P, x, y, color) {
  c.fillStyle = harborTone(P, color);
  c.strokeStyle = OUT;
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(x - 4, y);
  c.quadraticCurveTo(x - 5.4, y - 6, x - 2, y - 8.5);
  c.lineTo(x + 2, y - 8.5);
  c.quadraticCurveTo(x + 5.4, y - 6, x + 4, y);
  c.closePath();
  c.fill();
  c.stroke();
  c.strokeStyle = harborTone(P, '#8a6a58');
  c.beginPath();
  c.moveTo(x - 2.2, y - 7.4);
  c.lineTo(x + 2.2, y - 7.4);
  c.stroke();
}

function harborPottedPlant(c, P, x, y, random, size = 1) {
  harborShape(
    c,
    harborTone(P, '#c47f68'),
    [
      [x - 3.2 * size, y - 5 * size],
      [x + 3.2 * size, y - 5 * size],
      [x + 2.4 * size, y],
      [x - 2.4 * size, y]
    ],
    0.6
  );
  for (let i = 0; i < 7; i++) {
    c.fillStyle = harborTone(P, '#6f9c76', random() * 0.3 - 0.15);
    ell(c, x + (random() - 0.5) * 6 * size, y - (6 + random() * 5) * size, 2 * size, 1.5 * size);
    c.fill();
  }
  if (random() < 0.7) {
    c.fillStyle = harborTone(P, '#f3b3c0');
    for (let i = 0; i < 3; i++) {
      circ(c, x + (random() - 0.5) * 5 * size, y - (8 + random() * 4) * size, 0.9 * size);
      c.fill();
    }
  }
}

function harborWallLantern(c, P, x, y) {
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(x - 4, y - 3);
  c.lineTo(x, y - 3);
  c.lineTo(x, y);
  c.stroke();
  const lit = P.li > 0.18;
  if (lit) harborGlow(c, x, y + 4, 16, Math.min(1, P.li * 1.6));
  harborShape(
    c,
    lit ? '#ffe3a0' : harborTone(P, '#c9a87e'),
    [
      [x - 2.6, y],
      [x + 2.6, y],
      [x + 2, y + 6],
      [x - 2, y + 6]
    ],
    0.7
  );
  harborBlock(c, x - 3, y - 0.8, 6, 1.6, harborTone(P, '#5d4a5e'), 0.4);
}

// The hero shopfront: open stall on the ground floor, a lived-in floor above, a roof with a dormer.
function paintStorefront(c, b, P, y, state) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const x1 = x0 + w;
  const ground = b.ground || 40;
  const top = y - b.height;
  const night = P.li;

  // Contact shadow on the quay.
  c.fillStyle = 'rgba(46,36,66,.2)';
  ell(c, b.x, y + 1.2, w * 0.56, 3.2);
  c.fill();

  // Lean-to store on the left.
  const lean = b.lean || 0;
  if (lean) {
    const lx = x0 - lean;
    harborBlock(c, lx, y - 27, lean + 2, 27, harborTone(P, '#a98c7e'));
    harborSurface(c, 'planks', lx + 0.6, y - 26.4, lean, 26, b, P, '#b39684');
    harborDoor(c, lx + lean * 0.22, y - 20, lean * 0.5, 20, false);
    harborRoofShape(c, { ...b, roofTint: '#8f8ba3' }, P, lx, y - 27, lean + 2, 7, 'shed', 3);
  }

  // Walls: painted plaster above, boards below, a stone plinth at the foot.
  harborBlock(c, x0, top, w, b.height, harborTone(P, b.tint));
  harborSurface(c, 'plaster', x0 + 0.6, top + 0.6, w - 1.2, b.height - ground, b, P, b.tint);
  harborSurface(c, 'planks', x0 + 0.6, y - ground, w - 1.2, ground - 4, b, P, b.lower || b.tint);
  harborSurface(c, 'stone', x0 + 0.6, y - 4.5, w - 1.2, 4.5, b, P, '#b3a6a4');
  // Corner boards and the floor band.
  for (const cx of [x0 - 1, x1 - 3]) harborBlock(c, cx, top, 4, b.height - 4, harborTone(P, '#f0e2c8', -0.06), 0.6);
  harborBlock(c, x0 - 2.5, y - ground - 3.5, w + 5, 4.5, harborTone(P, '#8a6258'), 0.6);
  harborEaveShade(c, x0, y - ground + 1, w, 4, 0.28);

  // The open shopfront.
  const ox = x0 + 13;
  const ow = w - 26;
  const oTop = y - ground + 9;
  const oBottom = y - 4.5;
  harborShopInterior(c, b, P, ox, oTop, ow, oBottom - oTop, random);
  // Shade cast by the awning over the top of the opening.
  harborEaveShade(c, ox, oTop, ow, 9, 0.45);
  // Posts and brackets.
  for (const px of [ox - 4, ox + ow]) {
    harborBlock(c, px, oTop - 2, 4, oBottom - oTop + 2, harborTone(P, '#9b7163'), 0.6);
    harborSurface(c, 'planks', px + 0.5, oTop - 1.5, 3, oBottom - oTop + 1, b, P, '#a77a66');
  }
  harborBlock(c, ox - 5, oTop - 3, ow + 10, 3.4, harborTone(P, '#8a6258'), 0.5);

  // Counter with produce baskets, a brass scale and a sweet jar.
  const cTop = y - 13;
  harborBlock(c, ox + 1, cTop, ow - 2, oBottom - cTop, harborTone(P, '#a27461'));
  harborSurface(c, 'planks', ox + 1.6, cTop + 2, ow - 3.2, oBottom - cTop - 2.4, b, P, '#bb8a6f', true);
  harborBlock(c, ox - 1, cTop - 1.8, ow + 2, 2.8, harborTone(P, '#d2a47f', 0.1), 0.6);
  const fruits = ['#e98c9c', '#f2c069', '#a9cf86', '#e6a36d'];
  // Marisol's fish tank sits on the left of the counter (her lunch spot, and Penny's letter).
  const tank = b.tank ? shopTank(b, y) : null;
  if (tank) {
    harborBlock(c, tank.x - 1.4, tank.y - 1.4, tank.w + 2.8, tank.h + 2.8, harborTone(P, '#6f5662'), 1.4);
    const water = c.createLinearGradient(0, tank.y, 0, tank.y + tank.h);
    water.addColorStop(0, P.li > 0.3 ? '#5a86a0' : '#8fd0d6');
    water.addColorStop(1, P.li > 0.3 ? '#2f5878' : '#4f9fb4');
    c.fillStyle = water;
    c.fillRect(tank.x, tank.y, tank.w, tank.h);
    c.fillStyle = '#e8d6a8';
    c.fillRect(tank.x, tank.y + tank.h - 2, tank.w, 2);
    for (let i = 0; i < 5; i++) {
      c.fillStyle = i % 2 ? '#7cc873' : '#5fae74';
      rr(c, tank.x + 2 + i * 5.6, tank.y + tank.h - 6 - (i % 2) * 2.5, 1.4, 6 + (i % 2) * 2.5, 0.7);
      c.fill();
    }
  }
  for (let i = 0; i < 4; i++) {
    const bx = ox + (tank ? tank.w + 8 : 6) + i * ((ow - 34 - (tank ? tank.w + 2 : 0)) / 4);
    harborShape(
      c,
      harborTone(P, '#c99a64'),
      [
        [bx, cTop - 1.8],
        [bx + 9, cTop - 1.8],
        [bx + 8, cTop + 2],
        [bx + 1, cTop + 2]
      ],
      0.6
    );
    for (let f = 0; f < 6; f++) {
      c.fillStyle = harborTone(P, fruits[i], random() * 0.2 - 0.1);
      circ(c, bx + 1.6 + random() * 5.8, cTop - 2.4 - random() * 1.5, 1.3);
      c.fill();
    }
  }
  const sx = ox + ow - 15;
  c.strokeStyle = harborTone(P, '#b38a4c');
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(sx, cTop - 1.8);
  c.lineTo(sx, cTop - 9);
  c.moveTo(sx - 5, cTop - 8);
  c.lineTo(sx + 5, cTop - 8);
  c.stroke();
  for (const side of [-5, 5]) {
    c.fillStyle = harborTone(P, '#e1b65f');
    ell(c, sx + side, cTop - 4.6, 3, 1);
    c.fill();
  }
  harborBlock(c, sx + 7, cTop - 7.5, 5, 5.7, 'rgba(220,240,245,.55)', 1.4);
  c.fillStyle = harborTone(P, '#f29db0');
  for (let i = 0; i < 4; i++) {
    circ(c, sx + 8.3 + (i % 2) * 2.3, cTop - 3.2 - Math.floor(i / 2) * 1.6, 0.8);
    c.fill();
  }

  // Awning: striped, scalloped, and deep enough to cast a shadow.
  const aTop = oTop - 6;
  const aDrop = 12;
  c.save();
  c.beginPath();
  c.moveTo(ox - 6, aTop);
  c.lineTo(ox + ow + 6, aTop);
  c.lineTo(ox + ow + 10, aTop + aDrop);
  const scallops = Math.round((ow + 20) / 9);
  for (let n = scallops; n > 0; n--) {
    const left = ox - 10 + ((n - 1) * (ow + 20)) / scallops;
    c.quadraticCurveTo(left + (ow + 20) / scallops / 2, aTop + aDrop + 4.5, left, aTop + aDrop);
  }
  c.closePath();
  c.clip();
  harborSurface(c, 'canvas', ox - 11, aTop, ow + 22, aDrop + 6, b, P, '#fbefdc');
  c.fillStyle = harborTone(P, b.cap, 0, 0.92);
  const stripe = (ow + 20) / scallops;
  for (let n = 0; n < scallops; n += 2) {
    const sx0 = ox - 10 + n * stripe;
    c.beginPath();
    c.moveTo(sx0 + 4 + n * 0.2, aTop);
    c.lineTo(sx0 + 4 + n * 0.2 + stripe * 0.9, aTop);
    c.lineTo(sx0 + stripe, aTop + aDrop + 5);
    c.lineTo(sx0, aTop + aDrop + 5);
    c.closePath();
    c.fill();
  }
  const fold = c.createLinearGradient(0, aTop, 0, aTop + aDrop + 5);
  fold.addColorStop(0, 'rgba(255,248,235,.25)');
  fold.addColorStop(0.7, 'rgba(255,248,235,0)');
  fold.addColorStop(1, 'rgba(60,40,70,.18)');
  c.fillStyle = fold;
  c.fillRect(ox - 11, aTop, ow + 22, aDrop + 6);
  c.restore();
  c.beginPath();
  c.moveTo(ox - 6, aTop);
  c.lineTo(ox + ow + 6, aTop);
  c.lineTo(ox + ow + 10, aTop + aDrop);
  for (let n = scallops; n > 0; n--) {
    const left = ox - 10 + ((n - 1) * (ow + 20)) / scallops;
    c.quadraticCurveTo(left + (ow + 20) / scallops / 2, aTop + aDrop + 4.5, left, aTop + aDrop);
  }
  c.closePath();
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  c.stroke();
  harborBlock(c, ox - 7, aTop - 1.6, ow + 14, 2.4, harborTone(P, '#7c5464'), 0.5);

  // Upper floor: shuttered windows with flower boxes, and the carved sign between them.
  const wy = top + 7;
  const ww = 14;
  const wh = b.height - ground - 18;
  harborShutterWindow(c, b, P, x0 + 18, wy, ww, wh, true, random);
  harborShutterWindow(c, b, P, x1 - 18 - ww, wy, ww, wh, true, random);
  const signW = Math.min(52, w - 2 * (18 + ww + 10));
  const signY = wy + 1;
  harborBlock(c, b.x - signW / 2 + 1.5, signY + 1.5, signW, 13, 'rgba(48,36,66,.22)', 2.5);
  harborBlock(c, b.x - signW / 2, signY, signW, 13, harborTone(P, '#8b5d55'), 2.5);
  harborSurface(c, 'planks', b.x - signW / 2 + 1.5, signY + 1.5, signW - 3, 10, b, P, '#e8cfa6');
  c.save();
  c.translate(b.x - signW / 2 + 8, signY + 6.5);
  c.fillStyle = harborTone(P, '#7fb3b6');
  c.strokeStyle = OUT;
  c.lineWidth = 0.6;
  ell(c, 0, 0, 4.4, 2.2);
  c.fill();
  c.stroke();
  harborShape(
    c,
    harborTone(P, '#7fb3b6'),
    [
      [3.6, 0],
      [6.8, -2.4],
      [6.6, 2.4]
    ],
    0.6
  );
  c.fillStyle = OUT;
  circ(c, -2.4, -0.3, 0.45);
  c.fill();
  c.restore();
  c.font = 'bold 6.4px Georgia, serif';
  c.textAlign = 'center';
  c.fillStyle = harborTone(P, '#5b3a48');
  c.fillText(b.sign, b.x + 4, signY + 8.9);

  // Roof with a dormer and a chimney.
  const rise = b.rise || 24;
  harborEaveShade(c, x0, top, w, 6, 0.34);
  if (b.chimney) harborChimney(c, b, P, x0 + w * b.chimney, top - rise * 0.45, rise * 0.75);
  harborRoofShape(c, b, P, x0, top, w, rise, b.roof === 'gable' ? 'gable' : 'hip', 7);
  if (b.dormer) {
    const dx = b.x - 10;
    const dTop = top - rise * 0.72;
    harborBlock(c, dx, dTop, 20, rise * 0.62, harborTone(P, b.tint, 0.08));
    harborSurface(c, 'plaster', dx + 0.6, dTop + 0.6, 18.8, rise * 0.62 - 1.2, b, P, b.tint);
    harborWindow(c, b, P, dx + 5, dTop + 3, 10, rise * 0.62 - 6.5, true);
    harborRoofShape(c, b, P, dx, dTop, 20, 9, 'gable', 3);
  }

  // Wall lanterns either side of the opening.
  harborWallLantern(c, P, ox - 8, oTop - 1);
  harborWallLantern(c, P, ox + ow + 8, oTop - 1);
  // Warm light spilling from the shop across the boards in the evening.
  if (night > 0.15) {
    const spill = c.createRadialGradient(b.x, y + 1, 2, b.x, y + 1, ow * 0.65);
    spill.addColorStop(0, `rgba(255,205,130,${0.32 * Math.min(1, night * 1.4)})`);
    spill.addColorStop(1, 'rgba(255,205,130,0)');
    c.fillStyle = spill;
    c.save();
    c.scale(1, 0.18);
    c.fillRect(b.x - ow, (y - 6) / 0.18, ow * 2, 40 / 0.18);
    c.restore();
  }

  // Life at the door: produce crates, seed sacks, potted plants and a chalk board.
  harborProduceCrate(c, P, x0 + 2, y, 12, '#e98c9c', random);
  harborProduceCrate(c, P, x0 + 4, y - 6.4, 9, '#a9cf86', random);
  harborSack(c, P, x0 + 20, y, '#dcc49d');
  harborPottedPlant(c, P, x1 - 6, y, random, 1.1);
  harborPottedPlant(c, P, x1 + 4, y, random, 0.8);
  // Drainpipe down the right corner.
  harborBlock(c, x1 - 6.5, top + 2, 2.2, b.height - 6, harborTone(P, '#8c8ea2'), 0.6);
}

/* ===== 0.7.2.2 terrace houses behind the promenade ===== */
const HARBOR_TERRACE_TINTS = ['#e4c6a8', '#b9cfb6', '#c9b6d4', '#e9b8a8', '#a9c4cf', '#ead6a2', '#d5b1b8', '#bfd3c1'];
const HARBOR_TERRACE_ROOFS = ['#a66e72', '#7f7699', '#8d6a7d', '#6f8495', '#b07a64'];
function harborStreet(seed, skipBack) {
  const random = rng(seed);
  const houses = [];
  const skip = skipBack ? HARBOR_PACK.back.map(b => [b.x - b.width / 2 - 14, b.x + b.width / 2 + 14]) : [];
  for (let x = -30; x < SHORE_END + 40; ) {
    const width = 34 + Math.round(random() * 26);
    const center = x + width / 2;
    if (skip.some(([from, to]) => center + width / 2 > from && center - width / 2 < to)) {
      x += 14;
      continue;
    }
    const tree = random() < 0.22;
    if (tree) {
      houses.push({ tree: true, x: x + 10, seed: Math.floor(random() * 9999), width: 20 });
      x += 18;
      continue;
    }
    houses.push({
      x: center,
      width,
      height: 26 + Math.round(random() * 22),
      roof: ['gable', 'hip', 'gable', 'shed'][Math.floor(random() * 4)],
      tint: HARBOR_TERRACE_TINTS[Math.floor(random() * HARBOR_TERRACE_TINTS.length)],
      cap: HARBOR_TERRACE_ROOFS[Math.floor(random() * HARBOR_TERRACE_ROOFS.length)],
      wall: ['plaster', 'plaster', 'planks', 'brick'][Math.floor(random() * 4)],
      shutter: ['#7d9aa6', '#a7848f', '#8fa585', '#b49a6e'][Math.floor(random() * 4)],
      chimney: random() < 0.5 ? 0.2 + random() * 0.6 : 0,
      balcony: random() < 0.3,
      seed: Math.floor(random() * 9999),
      wear: 0.1 + random() * 0.4
    });
    x += width - 2 + Math.round(random() * 3);
  }
  return houses;
}
const HARBOR_TERRACE = harborStreet(7213, true);
const HARBOR_HILLTOWN = harborStreet(4421, false);
const HARBOR_HILLTOP = harborStreet(9157, false);

function paintTerraceTree(c, t, P, y) {
  const foliage = treeArt(P);
  if (foliage) {
    c.drawImage(foliage, t.x - 22, y - 45, 44, 46);
    return;
  }
  const random = rng(t.seed);
  harborBlock(c, t.x - 1.6, y - 20, 3.2, 20, harborTone(P, '#7f6470'), 0.8);
  for (let i = 0; i < 9; i++) {
    c.fillStyle = harborTone(P, '#7fae84', random() * 0.3 - 0.2);
    ell(c, t.x + (random() - 0.5) * 22, y - 26 - random() * 16, 7 + random() * 5, 6 + random() * 4);
    c.fill();
  }
  if (random() < 0.5) {
    c.fillStyle = harborTone(P, '#f5c3cf');
    for (let i = 0; i < 12; i++) {
      circ(c, t.x + (random() - 0.5) * 24, y - 22 - random() * 22, 0.9);
      c.fill();
    }
  }
}

function paintTerraceHouse(c, h, P, y) {
  if (h.tree) return paintTerraceTree(c, h, P, y);
  const random = rng(h.seed);
  const x0 = h.x - h.width / 2;
  const top = y - h.height;
  const rise = 10 + h.width * 0.22;
  if (h.chimney) harborChimney(c, h, P, x0 + h.width * h.chimney, top - rise * 0.4, rise * 0.7);
  harborBlock(c, x0, top, h.width, h.height, harborTone(P, h.tint));
  harborSurface(c, h.wall, x0 + 0.6, top + 0.6, h.width - 1.2, h.height - 1.2, h, P, h.tint);
  harborEaveShade(c, x0, top, h.width, 5, 0.3);
  harborRoofShape(c, h, P, x0, top, h.width, rise, h.roof, 4);
  const rows = h.height > 36 ? 2 : 1;
  const cols = Math.max(1, Math.floor((h.width - 6) / 15));
  const ww = 7;
  for (let r = 0; r < rows; r++)
    for (let col = 0; col < cols; col++) {
      const wx = x0 + (h.width - cols * 15) / 2 + col * 15 + 4;
      const wy = top + 6 + r * 17;
      if (r === rows - 1 && col === cols - 1 && rows * cols > 1) {
        harborDoor(c, wx, y - 15, 8, 15, false);
        continue;
      }
      harborShutterWindow(c, h, P, wx, wy, ww, 9, random() < 0.5, random);
    }
  if (h.balcony) {
    harborBlock(c, x0 + 4, top + 16, h.width - 8, 1.8, harborTone(P, '#8a6258'), 0.4);
    c.strokeStyle = harborTone(P, '#8a6258');
    c.lineWidth = 0.6;
    for (let bx = x0 + 5; bx < x0 + h.width - 4; bx += 2.4) {
      c.beginPath();
      c.moveTo(bx, top + 17.8);
      c.lineTo(bx, top + 22);
      c.stroke();
    }
    harborBlock(c, x0 + 4, top + 21.6, h.width - 8, 1.4, harborTone(P, '#8a6258'), 0.4);
  }
}

// Where a storefront's lamps hang, for the additive evening glow drawn over the cached façade.
function storefrontLights(b, y) {
  const ox = b.x - b.width / 2 + 13;
  const ow = b.width - 26;
  const lamp = y - (b.ground || 40) + 11;
  return [
    { x: ox - 8, y: lamp, r: 20, a: 0.55 },
    { x: ox + ow + 8, y: lamp, r: 20, a: 0.55 },
    { x: b.x, y: y - 14, r: ow * 0.5, a: 0.2 }
  ];
}

function shopTank(b, y) {
  const ox = b.x - b.width / 2 + 13;
  return { x: ox + 3, y: y - 13 - 15.5, w: 28, h: 13.5 };
}
// The tank's fish swim live in front of the cached shopfront; small tail poses are cached.
function drawShopTankFish(c, b, y) {
  if (!b.tank) return;
  const tank = shopTank(b, y);
  const poses = 12;
  for (const [i, fishId] of ['puffcod', 'wrasse', 'sunsnapper'].entries()) {
    const x = tank.x + 4 + ((T * MO(1, 0.65) * (3 + i * 2) + i * 9) % (tank.w - 8));
    const fy = tank.y + 3.5 + i * 3;
    const pose = MO(Math.round(((T + i) * 9 * poses) / TAU) % poses, 0);
    cached(
      c,
      `shop-tank-${fishId}-${pose}`,
      0,
      x - 4,
      fy - 3,
      8,
      6,
      c => drawFish(c, FM[fishId], x, fy, 4.6, i % 2 ? 1 : -1, (pose * TAU) / (9 * poses)),
      AQUARIUM_SPRITES,
      96
    );
  }
  c.fillStyle = 'rgba(255,255,255,.4)';
  c.fillRect(tank.x + 1.5, tank.y + 1, 0.8, tank.h - 4);
}

/* ===== 0.7.2.3 the rest of the promenade ===== */
// A small board hanging from an iron bracket: the name is part of the building, not a label on it.
function harborHangingSign(c, P, x, y, label, side = 1) {
  c.font = 'bold 4.6px Georgia, serif';
  const w = Math.max(18, c.measureText(label).width + 7);
  c.strokeStyle = OUT;
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(x, y - 6);
  c.lineTo(x + side * (w * 0.5 + 2), y - 6);
  c.moveTo(x + side * 3, y - 6);
  c.lineTo(x, y - 3);
  c.stroke();
  const sx = x + side * (w * 0.5 + 1) - w / 2;
  c.beginPath();
  c.moveTo(sx + 3, y - 6);
  c.lineTo(sx + 3, y - 3.5);
  c.moveTo(sx + w - 3, y - 6);
  c.lineTo(sx + w - 3, y - 3.5);
  c.stroke();
  harborBlock(c, sx, y - 3.5, w, 7.5, harborTone(P, '#8b5d55'), 1.6);
  harborSurface(c, 'planks', sx + 1, y - 2.5, w - 2, 5.5, { seed: label.length * 31, wear: 0.2 }, P, '#ecd3a8');
  c.textAlign = 'center';
  c.fillStyle = harborTone(P, '#5b3a48');
  c.fillText(label, sx + w / 2, y + 2.1);
}

function harborWalls(c, b, P, x, top, w, h, material, tint) {
  harborBlock(c, x, top, w, h, harborTone(P, tint));
  harborSurface(c, material, x + 0.6, top + 0.6, w - 1.2, h - 1.2, b, P, tint);
}

function harborShadow(c, x, y, w) {
  c.fillStyle = 'rgba(46,36,66,.2)';
  ell(c, x, y + 1.2, w * 0.56, 3);
  c.fill();
}

// Tobi's slipway: a timber workshop with an open bay, a tool wall and a skiff on its cradle.
function paintWorkshop(c, b, P, y, state) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w);
  harborWalls(c, b, P, x0, top, w, b.height, 'planks', b.tint);
  for (const cx of [x0 - 1, x0 + w - 3]) harborBlock(c, cx, top, 4, b.height, harborTone(P, '#8d6656'), 0.6);
  // The open bay.
  const bx = x0 + 10;
  const bw = w * 0.62;
  const bTop = top + 15;
  const inside = c.createLinearGradient(0, bTop, 0, y);
  inside.addColorStop(0, harborTone(P, '#4f3d4c'));
  inside.addColorStop(1, harborTone(P, '#8a6a5c'));
  c.fillStyle = inside;
  c.fillRect(bx, bTop, bw, y - bTop - 1);
  harborGlow(c, bx + bw / 2, bTop + 14, bw * 0.5, 0.4 + P.li * 0.5);
  // Tool wall: saws, hammers, a coil of rope, a lantern.
  harborBlock(c, bx + 4, bTop + 5, bw - 8, 1.4, harborTone(P, '#7c5662'), 0.3);
  for (let i = 0; i < 7; i++) {
    const tx = bx + 8 + i * ((bw - 16) / 7);
    c.strokeStyle = harborTone(P, '#d8c7b6');
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(tx, bTop + 6.4);
    c.lineTo(tx, bTop + 12 + (i % 3) * 2);
    c.stroke();
    if (i % 3 === 0) harborBlock(c, tx - 2.2, bTop + 6.4, 4.4, 2.2, harborTone(P, '#9aa1ad'), 0.4);
    else if (i % 3 === 1)
      harborShape(
        c,
        harborTone(P, '#bfc3c9'),
        [
          [tx - 1, bTop + 7],
          [tx + 3.5, bTop + 8],
          [tx + 3.5, bTop + 15],
          [tx - 1, bTop + 13]
        ],
        0.5
      );
  }
  c.strokeStyle = harborTone(P, '#d9b780');
  c.lineWidth = 1.2;
  for (const r of [4.2, 3, 1.8]) {
    circ(c, bx + bw - 9, bTop + 19, r);
    c.stroke();
  }
  // Workbench with planks and a vice.
  harborBlock(c, bx + 4, y - 12, bw * 0.48, 3, harborTone(P, '#a77a62'), 0.6);
  for (const lx of [bx + 6, bx + bw * 0.48]) harborBlock(c, lx, y - 9, 2, 8, harborTone(P, '#7c5a52'), 0.3);
  harborBlock(c, bx + 9, y - 15, 14, 3, harborTone(P, '#d4b08a'), 0.4);
  // Posts and a lintel beam across the bay.
  for (const px of [bx - 3, bx + bw]) harborBlock(c, px, bTop - 2, 4, y - bTop + 1, harborTone(P, '#8d6656'), 0.6);
  harborBlock(c, bx - 4, bTop - 4, bw + 8, 4, harborTone(P, '#7c5464'), 0.6);
  harborEaveShade(c, bx, bTop, bw, 7, 0.4);
  // A shuttered window on the right part of the wall.
  harborShutterWindow(c, b, P, x0 + w * 0.8 - 6, top + 18, 12, 12, true, random);
  // Shed roof in corrugated metal with an overhang.
  c.save();
  const left = x0 - 6;
  const right = x0 + w + 6;
  c.beginPath();
  c.moveTo(left, top + 2);
  c.lineTo(left + 2, top - 13);
  c.lineTo(right, top - 5);
  c.lineTo(right, top + 2);
  c.closePath();
  c.clip();
  harborSurface(c, 'metal', left, top - 14, right - left, 17, b, P, b.roof === 'shed' ? '#9fb4b0' : b.cap);
  c.restore();
  harborShape(
    c,
    'rgba(0,0,0,0)',
    [
      [left, top + 2],
      [left + 2, top - 13],
      [right, top - 5],
      [right, top + 2]
    ],
    1.1
  );
  harborEaveShade(c, x0, top + 2, w, 5, 0.3);
  // Skiff on a cradle, freshly painted once the Kettle's restoration has begun.
  const sx = x0 - 6;
  for (const cx of [sx + 10, sx + 36])
    harborShape(
      c,
      harborTone(P, '#8a6656'),
      [
        [cx - 4, y],
        [cx + 4, y],
        [cx + 2, y - 6],
        [cx - 2, y - 6]
      ],
      0.6
    );
  harborShape(
    c,
    harborTone(P, state.restored ? '#86b2ad' : '#c98f78'),
    [
      [sx - 4, y - 14],
      [sx + 44, y - 14],
      [sx + 38, y - 5],
      [sx + 4, y - 5]
    ],
    0.9
  );
  harborBlock(c, sx - 3, y - 15.5, 46, 2.2, harborTone(P, '#f2e3c6'), 0.5);
  harborBlock(c, sx + 8, y - 10.5, 26, 1.4, harborTone(P, '#f2e3c6', -0.05), 0.3);
  // Timber stack and a barrel by the door.
  for (let i = 0; i < 4; i++)
    harborBlock(
      c,
      x0 + w - 24,
      y - 3 - i * 2.6,
      20 - (i % 2) * 3,
      2.6,
      harborTone(P, '#c49a72', random() * 0.2 - 0.1),
      0.4
    );
  harborBlock(c, x0 + w - 2, y - 9, 8, 9, harborTone(P, '#9a7464'), 2.5);
  harborHangingSign(c, P, x0 + w - 2, top + 12, b.sign, 1);
  harborWallLantern(c, P, bx - 7, bTop + 1);
}

// The twins' cottage: narrow, two storeys, round windows, bunting and their small treasures.
function paintCottage(c, b, P, y) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w);
  harborWalls(c, b, P, x0, top, w, b.height, 'planks', b.tint);
  harborSurface(c, 'stone', x0 + 0.6, y - 4, w - 1.2, 4, b, P, '#b3a6a4');
  harborBlock(c, x0 - 2, top + 26, w + 4, 3, harborTone(P, '#7e6a86'), 0.5);
  // Round windows upstairs, a door and a big window below.
  for (const wx of [x0 + w * 0.28, x0 + w * 0.72]) {
    c.fillStyle = harborTone(P, '#6f5a76');
    circ(c, wx, top + 13, 6.4);
    c.fill();
    c.save();
    circ(c, wx, top + 13, 5);
    c.clip();
    harborSurface(c, 'glass', wx - 5, top + 8, 10, 10, b, P);
    c.restore();
    c.strokeStyle = OUT;
    c.lineWidth = 0.9;
    circ(c, wx, top + 13, 6.4);
    c.stroke();
  }
  harborDoor(c, x0 + w * 0.62, y - 24, 12, 20, false);
  harborShutterWindow(c, b, P, x0 + 10, y - 22, 16, 12, true, random);
  // Flat roof with a rail, potted plants and a kite.
  harborBlock(c, x0 - 4, top - 3, w + 8, 4, harborTone(P, b.cap), 0.8);
  c.strokeStyle = harborTone(P, '#8a6258');
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(x0 - 2, top - 10);
  c.lineTo(x0 + w + 2, top - 10);
  for (let rx = x0 - 2; rx <= x0 + w + 2; rx += 5) {
    c.moveTo(rx, top - 10);
    c.lineTo(rx, top - 3);
  }
  c.stroke();
  harborPottedPlant(c, P, x0 + 8, top - 3, random, 0.9);
  harborPottedPlant(c, P, x0 + w - 10, top - 3, random, 0.8);
  c.strokeStyle = 'rgba(80,60,80,.6)';
  c.lineWidth = 0.4;
  c.beginPath();
  c.moveTo(x0 + w * 0.5, top - 4);
  c.quadraticCurveTo(x0 + w * 0.7, top - 20, x0 + w * 0.85, top - 30);
  c.stroke();
  harborShape(
    c,
    harborTone(P, '#f0c46e'),
    [
      [x0 + w * 0.85, top - 36],
      [x0 + w * 0.85 + 5, top - 30],
      [x0 + w * 0.85, top - 24],
      [x0 + w * 0.85 - 5, top - 30]
    ],
    0.7
  );
  // Bunting across the front.
  for (let i = 0; i < 8; i++) {
    const fx = x0 + 3 + i * ((w - 6) / 8);
    c.fillStyle = harborTone(P, ['#d495a3', '#f0cd9d', '#91b9ae'][i % 3]);
    c.beginPath();
    c.moveTo(fx, top + 1 + Math.sin(i) * 0.6);
    c.lineTo(fx + (w - 6) / 8 - 1, top + 1);
    c.lineTo(fx + (w - 6) / 16, top + 6);
    c.closePath();
    c.fill();
  }
  // A toy boat, a net and a bucket by the door.
  harborShape(
    c,
    harborTone(P, '#e48f7f'),
    [
      [x0 + w - 2, y - 5],
      [x0 + w + 12, y - 5],
      [x0 + w + 9, y],
      [x0 + w + 1, y]
    ],
    0.6
  );
  harborBlock(c, x0 + w + 5.5, y - 12, 1, 7, harborTone(P, '#7a5a5e'), 0.2);
  harborShape(
    c,
    harborTone(P, '#fff2dc'),
    [
      [x0 + w + 6.5, y - 12],
      [x0 + w + 11, y - 6],
      [x0 + w + 6.5, y - 6]
    ],
    0.4
  );
  harborShape(
    c,
    harborTone(P, '#8fb6c6'),
    [
      [x0 - 9, y - 6],
      [x0 - 2, y - 6],
      [x0 - 3, y],
      [x0 - 8, y]
    ],
    0.6
  );
  harborHangingSign(c, P, x0 + w * 0.62 + 2, y - 31, b.sign, 1);
}

// The Beacon Guild house: brick, two storeys and a lantern tower, boarded up until the Guild wakes.
function paintGuild(c, b, P, y, state) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w + 20);
  // The tower on the left, taller than the house.
  const tx = x0 - 6;
  const tw = 26;
  const tTop = top - 30;
  harborWalls(c, b, P, tx, tTop, tw, y - tTop, 'brick', '#b48d88');
  harborWindow(c, b, P, tx + 7, tTop + 8, 12, 15, true);
  harborRoofShape(c, { ...b, roofTint: '#385874' }, P, tx, tTop, tw, 18, 'gable', 3);
  harborBlock(c, tx + tw / 2 - 1, tTop - 26, 2, 9, harborTone(P, '#5e5670'), 0.4);
  // The house.
  harborWalls(c, b, P, x0 + 18, top, w - 18, b.height, 'brick', b.tint);
  harborSurface(c, 'stone', x0 + 18.6, y - 6, w - 19.2, 6, b, P, '#a99d9f');
  harborBlock(c, x0 + 16, top + 30, w - 14, 3.4, harborTone(P, '#a49497'), 0.6);
  harborEaveShade(c, x0 + 18, top, w - 18, 6, 0.32);
  harborRoofShape(c, { ...b, roofTint: '#385874' }, P, x0 + 18, top, w - 18, 20, 'hip', 5);
  for (const wx of [x0 + 28, x0 + w - 22]) {
    harborWindow(c, b, P, wx, top + 9, 12, 16, true);
    if (state.closed) {
      c.save();
      c.translate(wx - 2, top + 13);
      c.rotate(0.18);
      harborBlock(c, 0, 0, 16, 3, harborTone(P, '#a2826b'), 0.4);
      harborBlock(c, 1, 6, 15, 3, harborTone(P, '#a78d79'), 0.4);
      c.restore();
    }
  }
  harborDoor(c, x0 + w * 0.56, y - 26, 15, 26, state.closed);
  // A stone lintel with the Guild's name, and ivy creeping over the corner.
  harborBlock(c, x0 + w * 0.56 - 6, y - 31, 27, 5, harborTone(P, '#cbbdb7'), 0.6);
  c.font = 'bold 3.4px Georgia, serif';
  c.textAlign = 'center';
  c.fillStyle = harborTone(P, '#6e5a64');
  c.fillText('BEACON GUILD', x0 + w * 0.56 + 7.5, y - 27.6);
  for (let i = 0; i < 40; i++) {
    c.fillStyle = harborTone(P, '#6f9a70', random() * 0.3 - 0.15);
    ell(c, x0 + w - 4 - random() * 12 * (1 - i / 50), top + 4 + i * 1.6 + random() * 2, 1.6, 1.2);
    c.fill();
  }
  harborBlock(c, x0 + w - 6, y - 8, 9, 8, harborTone(P, '#9a7464'), 2.5);
}

// Kai's night stall: a timber kiosk with a counter, a steaming pot and paper lanterns.
function paintStall(c, b, P, y, state) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w);
  harborWalls(c, b, P, x0, top, w, b.height, 'planks', b.tint);
  const ox = x0 + 7;
  const ow = w - 14;
  const oTop = top + 9;
  if (state.closed) {
    harborWalls(c, b, P, ox, oTop, ow, y - 12 - oTop, 'planks', '#b48a6c');
    for (let sx = ox + 4; sx < ox + ow; sx += 8) harborBlock(c, sx, oTop, 0.8, y - 12 - oTop, 'rgba(70,50,60,.3)', 0);
  } else {
    harborShopInterior(c, b, P, ox, oTop, ow, y - 12 - oTop, random);
    // A pot on the stove and bowls on the shelf.
    harborBlock(c, ox + ow - 18, y - 20, 12, 8, harborTone(P, '#5e5670'), 2);
    harborBlock(c, ox + ow - 19, y - 21.5, 14, 2, harborTone(P, '#6d6580'), 0.6);
  }
  harborEaveShade(c, ox, oTop, ow, 6, 0.4);
  harborBlock(c, x0 - 2, y - 13, w + 4, 3, harborTone(P, '#c08f6c', 0.08), 0.6);
  harborSurface(c, 'planks', x0, y - 10, w, 10, b, P, '#a77a62');
  // Stools in front.
  for (const sx of [x0 + 14, x0 + w * 0.5, x0 + w - 14]) {
    harborBlock(c, sx - 4, y - 7, 8, 1.8, harborTone(P, '#c49a72'), 0.6);
    harborBlock(c, sx - 0.6, y - 5.4, 1.2, 5.4, harborTone(P, '#7c5a52'), 0.2);
  }
  harborRoofShape(c, { ...b, roofTint: b.cap }, P, x0, top, w, 14, 'gable', 6);
  harborHangingSign(c, P, x0 + w - 2, top + 8, b.sign, 1);
  // Paper lanterns along the eave.
  for (let i = 0; i < 5; i++) {
    const lx = x0 + 6 + i * ((w - 12) / 4);
    c.strokeStyle = OUT;
    c.lineWidth = 0.4;
    c.beginPath();
    c.moveTo(lx, top + 1);
    c.lineTo(lx, top + 3);
    c.stroke();
    const lit = P.li > 0.15 && !state.closed;
    if (lit) harborGlow(c, lx, top + 6, 8, P.li);
    c.fillStyle = lit ? '#ffd98f' : harborTone(P, ['#e7a0a0', '#f0cd9d', '#a9c8d6'][i % 3]);
    ell(c, lx, top + 6, 2.4, 3);
    c.fill();
    c.stroke();
  }
}

// The harbor musholla: a small white-green prayer room with a dome, arches and a porch with a tap.
function paintMusholla(c, b, P, y) {
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w);
  harborWalls(c, b, P, x0, top, w, b.height, 'plaster', b.tint);
  harborBlock(c, x0 - 2, top - 3, w + 4, 4, harborTone(P, '#e9e2cf'), 0.6);
  // The dome.
  harborShape(
    c,
    harborTone(P, b.cap),
    [
      [b.x - 15, top - 2],
      [b.x - 15, top - 8],
      [b.x - 8, top - 18],
      [b.x, top - 21],
      [b.x + 8, top - 18],
      [b.x + 15, top - 8],
      [b.x + 15, top - 2]
    ],
    1
  );
  c.fillStyle = 'rgba(255,250,235,.25)';
  ell(c, b.x - 6, top - 12, 3, 6);
  c.fill();
  harborBlock(c, b.x - 0.6, top - 27, 1.2, 6, harborTone(P, '#b9a46a'), 0.2);
  // Arched windows and door under a little porch.
  for (const wx of [x0 + 6, x0 + w - 16]) harborWindow(c, b, P, wx, top + 10, 10, 14, true);
  harborDoor(c, b.x - 6, y - 22, 12, 22, false);
  harborBlock(c, b.x - 12, y - 27, 24, 3, harborTone(P, '#e9e2cf'), 0.6);
  // A tap for washing and a rack of sandals by the door.
  harborBlock(c, x0 - 6, y - 12, 2, 12, harborTone(P, '#8c8ea2'), 0.4);
  harborBlock(c, x0 - 6, y - 12, 5, 1.6, harborTone(P, '#8c8ea2'), 0.4);
  harborBlock(c, b.x + 9, y - 4, 12, 3, harborTone(P, '#a77a62'), 0.4);
  for (let i = 0; i < 3; i++)
    harborBlock(c, b.x + 10 + i * 3.6, y - 5.6, 2.8, 1.4, harborTone(P, ['#7d9aa6', '#c98f8f', '#b49a6e'][i]), 0.6);
}

// The harbor chapel: lavender plaster, a pointed window and a small bell gable.
function paintChapel(c, b, P, y) {
  const random = rng(b.seed);
  const w = b.width;
  const x0 = b.x - w / 2;
  const top = y - b.height;
  harborShadow(c, b.x, y, w);
  harborWalls(c, b, P, x0, top, w, b.height, 'plaster', b.tint);
  harborRoofShape(c, { ...b, roofTint: b.cap }, P, x0, top, w, 22, 'gable', 4);
  // Bell gable on the ridge.
  harborWalls(c, b, P, b.x - 5, top - 34, 10, 12, 'plaster', b.tint);
  harborShape(
    c,
    harborTone(P, b.cap),
    [
      [b.x - 7, top - 33],
      [b.x, top - 40],
      [b.x + 7, top - 33]
    ],
    0.8
  );
  c.fillStyle = harborTone(P, '#4f4058');
  c.fillRect(b.x - 3, top - 31, 6, 7);
  c.fillStyle = harborTone(P, '#d7b062');
  ell(c, b.x, top - 26.5, 2.2, 2.4);
  c.fill();
  // A pointed window above the door, and side windows.
  c.save();
  c.beginPath();
  c.moveTo(b.x - 6, top + 22);
  c.lineTo(b.x - 6, top + 10);
  c.quadraticCurveTo(b.x - 6, top + 4, b.x, top + 1);
  c.quadraticCurveTo(b.x + 6, top + 4, b.x + 6, top + 10);
  c.lineTo(b.x + 6, top + 22);
  c.closePath();
  c.clip();
  harborSurface(c, 'glass', b.x - 6, top + 1, 12, 21, b, P);
  c.restore();
  harborBlock(c, b.x - 7, top + 21.5, 14, 2, harborTone(P, '#8b6f86'), 0.3);
  harborDoor(c, b.x - 6, y - 18, 12, 18, false);
  for (const wx of [x0 + 4, x0 + w - 11]) harborWindow(c, b, P, wx, top + 12, 7, 12, true);
  harborPottedPlant(c, P, x0 + 3, y, random, 0.8);
  harborPottedPlant(c, P, x0 + w - 3, y, random, 0.8);
}
