'use strict';
/* Halcyon Drift · Home-water landmarks and the two veil banks. */

function ringStone(c, points, color) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.fillStyle = color;
  c.fill();
  c.strokeStyle = '#69566e';
  c.lineWidth = 1.5;
  c.stroke();
}

function ringBoarded(c, x, y, w, h) {
  c.fillStyle = '#584857';
  c.fillRect(x, y, w, h);
  c.fillStyle = '#bc9471';
  c.fillRect(x - 2, y + 3, w + 4, 4);
  c.fillRect(x - 2, y + h - 7, w + 4, 4);
  c.fillStyle = '#6d554d';
  for (const xx of [x + 1, x + w - 3]) {
    c.fillRect(xx, y + 4, 2, 2);
    c.fillRect(xx, y + h - 6, 2, 2);
  }
}

/* Gullrest Islet from the sea: a low sandy islet with its pink rock arch, boulders and driftwood snags. */
function paintRingIslet(c) {
  c.scale(0.8, 1); // narrower than the other landmarks, so it clears the harbor row
  ringStone(
    c,
    [
      [-126, 0],
      [-100, -7],
      [-60, -10],
      [-10, -9],
      [50, -10],
      [100, -7],
      [128, 0]
    ],
    '#ead4a6'
  );
  ringStone(
    c,
    [
      [20, -9],
      [18, -30],
      [30, -50],
      [52, -56],
      [72, -44],
      [78, -9],
      [66, -9],
      [64, -30],
      [50, -36],
      [38, -28],
      [36, -9]
    ],
    '#d9a3a8'
  );
  for (const [x, w, h] of [
    [-70, 20, 18],
    [-38, 15, 13],
    [-100, 12, 9]
  ])
    ringStone(
      c,
      [
        [x - w, -8],
        [x - w * 0.8, -h * 0.7 - 8],
        [x, -h - 8],
        [x + w * 0.8, -h * 0.6 - 8],
        [x + w, -8]
      ],
      '#f0a590'
    );
  c.strokeStyle = '#69566e';
  c.lineWidth = 1.2;
  c.fillStyle = '#d6cabb';
  for (const [x, lean] of [
    [-12, -0.3],
    [96, 0.35]
  ]) {
    c.save();
    c.translate(x, -9);
    c.rotate(lean);
    c.fillRect(-2, -22, 4, 22);
    c.strokeRect(-2, -22, 4, 22);
    c.restore();
  }
  c.fillStyle = '#7fae8a';
  for (const [x, w] of [
    [-112, 9],
    [110, 8],
    [2, 7]
  ]) {
    c.beginPath();
    c.ellipse(x, -13, w, 5, 0, 0, TAU);
    c.fill();
    c.stroke();
  }
}

function paintRingLandmark(c, id) {
  if (id === 'islet') return paintRingIslet(c);
  const west = id === 'breakwater';
  const flats = id === 'observatory';
  if (west) {
    ringStone(
      c,
      [
        [-136, 0],
        [-121, -13],
        [-99, -15],
        [-78, -30],
        [-48, -27],
        [-35, -15],
        [-17, -18],
        [5, -12],
        [36, -16],
        [74, -14],
        [95, -8],
        [132, -6],
        [141, 0]
      ],
      '#9b8ea4'
    );
    ringStone(
      c,
      [
        [-114, -13],
        [-95, -43],
        [-74, -47],
        [-58, -63],
        [-40, -51],
        [-26, -21],
        [-37, -13]
      ],
      '#b3a1b3'
    );
    c.fillStyle = '#62556e';
    ell(c, -67, -23, 19, 19);
    c.fill();
    c.fillRect(-86, -23, 38, 11);
    ringBoarded(c, -83, -29, 32, 17);
    ringStone(
      c,
      [
        [-6, -13],
        [-6, -47],
        [24, -67],
        [53, -47],
        [53, -13]
      ],
      '#e1ba91'
    );
    ringStone(
      c,
      [
        [-12, -46],
        [21, -72],
        [35, -68],
        [60, -45],
        [50, -42],
        [24, -61],
        [-4, -43]
      ],
      '#af695e'
    );
    c.fillStyle = '#a67b78';
    c.fillRect(35, -79, 8, 21);
    ringBoarded(c, 12, -43, 24, 29);
  } else if (flats) {
    ringStone(
      c,
      [
        [-127, 0],
        [-106, -12],
        [-67, -14],
        [-52, -23],
        [22, -23],
        [53, -19],
        [81, -11],
        [122, -5],
        [133, 0]
      ],
      '#bcb0d4'
    );
    c.fillStyle = '#decadf';
    c.fillRect(-42, -54, 84, 40);
    c.strokeStyle = '#69566e';
    c.strokeRect(-42, -54, 84, 40);
    c.beginPath();
    c.ellipse(0, -54, 43, 32, 0, Math.PI, 0);
    c.closePath();
    c.fillStyle = '#cdc4ee';
    c.fill();
    c.stroke();
    c.beginPath();
    c.ellipse(0, -54, 26, 32, 0, Math.PI, 0);
    c.strokeStyle = '#9b88bc';
    c.stroke();
    ringStone(
      c,
      [
        [-8, -87],
        [0, -96],
        [8, -87],
        [0, -80]
      ],
      '#f2d897'
    );
    ringBoarded(c, -13, -44, 26, 28);
    c.fillStyle = '#9587bb';
    c.fillRect(-34, -45, 10, 12);
    c.fillRect(24, -45, 10, 12);
  } else {
    for (const [x, y, s] of [
      [-86, -2, 1],
      [94, -1, 0.8]
    ]) {
      c.save();
      c.translate(x, y);
      c.scale(s, s);
      ringStone(
        c,
        [
          [-57, 0],
          [-48, -11],
          [-34, -14],
          [-27, -34],
          [-12, -49],
          [1, -45],
          [9, -29],
          [25, -26],
          [32, -15],
          [51, -11],
          [57, 0]
        ],
        '#cf9bb4'
      );
      ringStone(
        c,
        [
          [-43, -8],
          [-31, -19],
          [-14, -18],
          [-6, -29],
          [6, -26],
          [8, -15],
          [38, -10],
          [49, 0]
        ],
        '#edbec0'
      );
      c.restore();
    }
    c.strokeStyle = '#c6eee0';
    c.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(-24 + i * 9, -5 - i * 3);
      c.quadraticCurveTo(-4, 1 - i * 3, 17 + i * 5, -5 - i * 3);
      c.stroke();
    }
  }
  const grainRng = rng(west ? 72 : flats ? 19 : 46);
  c.fillStyle = 'rgba(255,239,222,.49)';
  for (let i = 0; i < 78; i++) {
    const x = (grainRng() - 0.5) * 175;
    const y = -1 - grainRng() * (Math.abs(x) < 48 && id !== 'lagoon' ? 11 : 4);
    c.fillRect(x, y, 1 + grainRng() * 3, 1);
  }
}

function drawRingLandmarks(c) {
  for (const stop of SEA_STOPS) {
    if (stop.id === 'harbor' || stop.id === 'beacon') continue;
    // Set the shoreline beside the Kettle so the landmark shows through a portrait viewport.
    const x = stop.x + (stop.off ?? 170) - camX;
    if (x < -165 || x > VW + 165) continue;
    cached(c, 'ring-' + stop.id, 1, x - 154, WL - 104, 308, 106, ctx => {
      ctx.translate(x, WL);
      paintRingLandmark(ctx, stop.id);
    });
  }
}

let ringVeil = null;
function drawRingFog(c) {
  const fog = edgeFog();
  if (!fog) return;
  if (!ringVeil) {
    ringVeil = document.createElement('canvas');
    ringVeil.width = 512;
    ringVeil.height = 240;
    const g = ringVeil.getContext('2d');
    const base = g.createLinearGradient(0, 0, 512, 0);
    base.addColorStop(0.22, 'rgba(230,224,242,0)');
    base.addColorStop(0.54, 'rgba(230,224,242,.16)');
    base.addColorStop(0.78, 'rgba(230,224,242,.69)');
    base.addColorStop(1, 'rgba(240,236,248,.95)');
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 240);
    for (const [x, y, w, h, a] of [
      [444, 84, 238, 34, 0.44],
      [470, 133, 245, 27, 0.52],
      [505, 181, 168, 42, 0.38]
    ]) {
      g.save();
      g.translate(x, y);
      g.scale(w, h);
      const mist = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      mist.addColorStop(0, `rgba(255,249,247,${a})`);
      mist.addColorStop(1, 'rgba(255,249,247,0)');
      g.fillStyle = mist;
      g.fillRect(-1, -1, 2, 2);
      g.restore();
    }
  }
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  const strength = Math.abs(fog);
  c.fillStyle = `rgba(70,57,91,${strength * 0.07})`;
  c.fillRect(0, 0, cv.width, cv.height);
  if (fog < 0) {
    c.translate(cv.width, 0);
    c.scale(-1, 1);
  }
  c.globalAlpha = strength * (morningFog() ? 0.68 : 0.9);
  const drift = MO(Math.sin(T * 0.48) * 3, 0) * dpr;
  c.drawImage(ringVeil, 0, -4 * dpr + drift, cv.width, cv.height + 8 * dpr);
  c.restore();
}
