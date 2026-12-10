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
