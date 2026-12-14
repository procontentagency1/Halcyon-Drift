'use strict';
/* Boardwalk scenery, independent side camera, and the lagoon sanctuary. */

let shoreCamera = 0;
// Promenade and harbor sprites keep their own cache so the many façades never evict each other or the
// sea's sprites. While a whole sea-view tile is being painted, parts paint straight into it.
const HARBOR_SPC = new Map();
let harborDirect = false;
function hcached(c, id, ver, x0, y0, w, h, paint) {
  if (harborDirect) paint(c);
  else cached(c, id, ver, x0, y0, w, h, paint, HARBOR_SPC, 480);
}
const SHORE_COOK_LOOK = {
  kit: 1,
  id: 'nightcook',
  h: 'short',
  b: 'broad',
  age: 'adult',
  skin: '#bc8f72',
  hair: '#352f47',
  hairStyle: 'bunscarf',
  hat: '#4d527f',
  cloth: 'skirt',
  c1: '#a96948',
  c2: '#d4ae74',
  pants: '#4d527f',
  sleeve: 'short'
};
// Upright phones frame about 150 units of promenade and fill the height with the terrace above and
// the water below; wide screens frame about 125 units of height so a two-storey shop fits under the HUD.
const shorePortrait = () => VH > VW * 1.05;
const shoreZoom = () => (shorePortrait() ? clamp(VW / 150, 2.6, 3.6) : clamp(VH / 134, 2.3, 3.3));
const shoreScreenY = () => VH * (shorePortrait() ? 0.64 : 0.8);
const SHORE_TERRACE_Y = SHORE_Y - 22;
const SHORE_TERRACE_SCALE = 0.8;
const shoreCameraTarget = () => {
  const width = VW / shoreZoom();
  return clamp(S.shore.x - width / 2, 0, Math.max(0, shoreEnd() - width));
};

function shoreSign(c, label, x, y, w, color = '#604258') {
  c.fillStyle = color;
  rr(c, x - w / 2, y - 6, w, 10, 2);
  c.fill();
  c.font = 'bold 5px sans-serif';
  c.textAlign = 'center';
  c.fillStyle = '#fff1d4';
  c.fillText(label, x, y + 1);
}

function shoreBuilding(c, x, y, width, wall, roof, label, light, style = 'gable') {
  const height = style === 'stall' ? 30 : style === 'chapel' ? 59 : 47;
  const left = x - width / 2;
  const top = y - height;
  c.lineWidth = 1.4;
  c.strokeStyle = '#493850';
  c.fillStyle = wall;
  rr(c, left, top, width, height, 2);
  c.fill();
  c.stroke();
  c.strokeStyle = '#57405a32';
  c.lineWidth = 0.55;
  for (let plank = top + 4; plank < y; plank += 4) {
    c.beginPath();
    c.moveTo(left + 1, plank);
    c.lineTo(left + width - 1, plank);
    c.stroke();
  }
  c.strokeStyle = '#493850';
  c.fillStyle = roof;
  c.lineWidth = 1.35;
  if (style === 'stall' || style === 'shop') {
    c.beginPath();
    c.moveTo(left - 1, top - 12);
    c.lineTo(left + width + 1, top - 12);
    c.lineTo(left + width + 4, top + 2);
    c.lineTo(left - 4, top + 2);
    c.closePath();
    c.fill();
    c.stroke();
    for (let r = left; r < left + width - 3; r += 10) {
      c.fillStyle = '#f3d4c2';
      c.fillRect(r, top - 11, 4, 12);
    }
  } else {
    c.beginPath();
    c.moveTo(left - 5, top + 1);
    c.lineTo(x, top - (style === 'chapel' ? 26 : 19));
    c.lineTo(left + width + 5, top + 1);
    c.closePath();
    c.fill();
    c.stroke();
    c.strokeStyle = '#edd2bb48';
    c.beginPath();
    c.moveTo(x - width * 0.31, top - 4);
    c.lineTo(x + width * 0.31, top - 4);
    c.moveTo(x - width * 0.19, top - 9);
    c.lineTo(x + width * 0.19, top - 9);
    c.stroke();
  }
  c.strokeStyle = '#493850';
  c.fillStyle = light ? '#f5d38b' : '#6e99aa';
  const glass = style === 'stall' ? width - 12 : width / 2 - 7;
  rr(c, left + 5, top + 8, glass, style === 'stall' ? 15 : 16, 2);
  c.fill();
  c.stroke();
  if (style === 'stall') {
    c.fillStyle = '#966657';
    c.fillRect(left + 3, y - 10, width - 6, 4);
  } else {
    c.fillStyle = '#735063';
    rr(c, x + 3, y - 25, 12, 24, 2);
    c.fill();
    c.stroke();
    c.fillStyle = '#eac390';
    c.fillRect(x + 11, y - 14, 2, 2);
  }
  if (style === 'boarded') {
    c.strokeStyle = '#aa825c';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(left + 6, top + 8);
    c.lineTo(x - 4, top + 23);
    c.moveTo(x + 2, y - 24);
    c.lineTo(x + 16, y - 6);
    c.stroke();
  }
  shoreSign(
    c,
    label,
    x,
    top - (style === 'stall' || style === 'shop' ? 15 : 5),
    Math.min(width + 5, label.length * 3.45 + 5)
  );
}

function shoreLamp(c, x, y, lit) {
  c.fillStyle = '#68516a';
  c.fillRect(x - 0.8, y - 23, 1.6, 23);
  if (lit) {
    const halo = c.createRadialGradient(x, y - 21, 1, x, y - 21, 16);
    halo.addColorStop(0, '#ffdc876e');
    halo.addColorStop(1, '#ffdc8700');
    c.fillStyle = halo;
    c.fillRect(x - 16, y - 37, 32, 32);
  }
  c.fillStyle = lit ? '#ffdf92' : '#ad8f77';
  rr(c, x - 3, y - 25, 6, 7, 1);
  c.fill();
  c.strokeStyle = '#5c445c';
  c.lineWidth = 0.8;
  c.stroke();
}

function shorePlanks(c, from, to, y) {
  c.fillStyle = '#79546b';
  for (let x = from + 10; x < to; x += 37) c.fillRect(x, y + 3, 3, 37);
  c.fillStyle = '#76536a';
  c.fillRect(from, y + 2, to - from, 8);
  c.fillStyle = '#c79b79';
  c.fillRect(from, y - 1, to - from, 5);
  c.fillStyle = '#eed0a6';
  for (let x = from + 2; x < to; x += 9) c.fillRect(x, y, 6, 0.6);
}

function drawHarborBackdrop(c, P, left, right) {
  const first = Math.floor(left / 225);
  for (let part = first; part <= Math.floor(right / 225); part++) {
    const start = part * 225;
    hcached(c, 'harbor-hills-' + part, PV + ':' + LIQ, start, 143, 225, 83, c => {
      c.save();
      c.beginPath();
      c.rect(start, 143, 225, 83);
      c.clip();
      for (let n = part - 1; n <= part + 1; n++) {
        const x = n * 225 + 115;
        const land = rng(n * 139 + 422);
        c.fillStyle = rgba(mixc(P.mi, P.sb, 0.38));
        ell(c, x, 208, 152, 31 + land() * 17);
        c.fill();
        c.fillStyle = rgba(mixc(P.gr, P.mi, 0.58 + P.li * 0.28));
        ell(c, x - 10, 218, 130, 27 + land() * 20);
        c.fill();
        for (const dx of [18, 61, 145]) {
          const tree = x - 95 + dx;
          const height = 14 + land() * 20;
          c.fillStyle = '#7e676f';
          c.fillRect(tree - 1.5, 208 - height, 3, height);
          c.fillStyle = rgba(mixc(P.gr, P.mi, 0.39 + P.li * 0.46));
          for (const [off, leaf] of [
            [-9, 4],
            [4, -4],
            [13, 4]
          ]) {
            ell(c, tree + off, 204 - height + leaf, 11 + land() * 6, 8 + land() * 5);
            c.fill();
          }
        }
      }
      c.restore();
    });
  }
  const lighthouse = 568;
  if (lighthouse > left - 25 && lighthouse < right + 25) {
    harborBlock(c, lighthouse - 3, 168, 6, 19, '#c1a6a7', 0.6);
    harborBlock(c, lighthouse - 4, 166, 8, 4, S.lit.b1 && P.li > 0.14 ? '#ffd98c' : '#97758b', 0.8);
  }
}

function drawPromenadeGround(c, P, left, right) {
  const tile = 72;
  const y = SHORE_Y;
  for (let x = Math.floor(left / tile) * tile; x < right; x += tile) {
    hcached(c, 'harbor-quay-' + x, PV + ':' + LIQ, x, y - 7, tile, 44, c => {
      // Deck boards seen slightly from above, then the damp stone face of the quay.
      drawHarborMaterial(
        c,
        'planks',
        { x, y: y - 6, w: tile, h: 11 },
        { seed: x + 315, wear: 0.29, palette: P, tint: HARBOR_PACK.ground }
      );
      c.fillStyle = 'rgba(255,244,222,.22)';
      c.fillRect(x, y - 6, tile, 1);
      harborBlock(c, x - 1, y + 4.5, tile + 2, 3.4, harborTone(P, '#8e6a5f'), 0);
      drawHarborMaterial(
        c,
        'stone',
        { x, y: y + 7.5, w: tile, h: 27 },
        { seed: x + 517, wear: 0.56, palette: P, tint: HARBOR_PACK.stone }
      );
      c.fillStyle = 'rgba(46,36,66,.3)';
      c.fillRect(x, y + 7.5, tile, 2);
      if (Math.abs(x + 36 - GANGWAY_X) > 50) {
        // A short iron bollard on the edge and a mooring ring on the face.
        c.fillStyle = harborTone(P, '#5a5268');
        c.strokeStyle = OUT;
        c.lineWidth = 0.7;
        c.beginPath();
        c.moveTo(x + 34, y + 1);
        c.lineTo(x + 34.6, y - 2.5);
        c.quadraticCurveTo(x + 33, y - 4.6, x + 36, y - 5);
        c.quadraticCurveTo(x + 39, y - 4.6, x + 37.4, y - 2.5);
        c.lineTo(x + 38, y + 1);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = 'rgba(255,240,220,.3)';
        c.fillRect(x + 35, y - 3.6, 0.8, 3.5);
        c.strokeStyle = harborTone(P, '#5e5670');
        c.lineWidth = 1;
        circ(c, x + 12, y + 16, 2.6);
        c.stroke();
      }
      c.fillStyle = 'rgba(111,140,96,.5)';
      for (let i = 0; i < 5; i++) {
        ell(c, x + 6 + i * 15, y + 33, 4 + (i % 3), 1.4);
        c.fill();
      }
    });
  }
}

function drawShoreStreet(c, P, left, right, houses, ty, s, id) {
  for (const house of houses) {
    const half = house.width * 0.5 * s + 14;
    if (house.x + half < left || house.x - half > right) continue;
    c.save();
    c.translate(house.x, ty);
    c.scale(s, s);
    c.translate(-house.x, -ty);
    const tall = house.tree ? 46 : house.height + 10 + house.width * 0.22 + 14;
    hcached(
      c,
      id + house.seed + '-' + Math.round(house.x),
      PV + ':' + LIQ,
      house.x - house.width / 2 - 16,
      ty - tall,
      house.width + 32,
      tall + 2,
      c => paintTerraceHouse(c, house, P, ty)
    );
    c.restore();
  }
}

function drawTerraceWall(c, P, left, right) {
  const ty = SHORE_TERRACE_Y;
  // The retaining wall and a hedge line along the terrace edge.
  const tile = 96;
  for (let x = Math.floor(left / tile) * tile; x < right; x += tile)
    hcached(c, 'terrace-wall-' + x, PV + ':' + LIQ, x, ty - 4, tile, SHORE_Y - ty + 2, c => {
      drawHarborMaterial(
        c,
        'stone',
        { x, y: ty, w: tile, h: SHORE_Y - ty - 2 },
        { seed: x + 911, wear: 0.4, palette: P, tint: '#b7aab0' }
      );
      c.fillStyle = 'rgba(46,36,66,.18)';
      c.fillRect(x, ty, tile, 3);
      const random = rng(x + 77);
      for (let hx0 = x; hx0 < x + tile; hx0 += 5) {
        c.fillStyle = harborTone(P, '#79a57e', random() * 0.3 - 0.15);
        ell(c, hx0, ty - 1, 4 + random() * 2, 2.8 + random() * 1.6);
        c.fill();
      }
    });
}

function drawShoreTerrace(c, P, left, right) {
  const ty = SHORE_TERRACE_Y;
  // The hill town climbs behind the upper street; it moves a little slower, like the far hills.
  const hill = ty - 34;
  const shift = shoreCamera * 0.25;
  // Upright phones see far above the roofs, so the hill climbs higher there with a second street.
  const high = shorePortrait();
  if (high) {
    const top = hill - 44;
    const back = shoreCamera * 0.4;
    c.save();
    c.translate(back, 0);
    c.fillStyle = rgba(mixc(P.gr, P.mi, 0.62 + P.li * 0.15));
    c.beginPath();
    c.moveTo(left - back - 40, ty);
    for (let x = left - back - 40; x <= right - back + 40; x += 20)
      c.lineTo(x, top - 26 - Math.sin(x * 0.009 + 2) * 18 - Math.sin(x * 0.031) * 5);
    c.lineTo(right - back + 40, ty);
    c.closePath();
    c.fill();
    drawShoreStreet(c, P, left - back, right - back, HARBOR_HILLTOP, top, 0.46, 'hilltop-');
    c.fillStyle = rgba(mixc(P.mi, P.sb, 0.65), 0.16 + P.li * 0.04);
    c.fillRect(left - back - 40, top - 70, right - left + 80, ty - top + 70);
    c.restore();
  }
  c.save();
  c.translate(shift, 0);
  const green = c.createLinearGradient(0, hill - 60, 0, ty);
  green.addColorStop(0, rgba(mixc(P.gr, P.mi, 0.5 + P.li * 0.2)));
  green.addColorStop(1, rgba(mixc(P.gr, P.mi, 0.3 + P.li * 0.3)));
  c.fillStyle = green;
  c.beginPath();
  c.moveTo(left - shift - 40, ty);
  for (let x = left - shift - 40; x <= right - shift + 40; x += 20)
    c.lineTo(x, hill - 10 - Math.sin(x * 0.011) * 14 - Math.sin(x * 0.027 + 1) * 6);
  c.lineTo(right - shift + 40, ty);
  c.closePath();
  c.fill();
  drawShoreStreet(c, P, left - shift, right - shift, HARBOR_HILLTOWN, hill, 0.6, 'hilltown-');
  const far = c.createLinearGradient(0, hill - 50, 0, ty);
  const mistFar = mixc(P.mi, P.sb, 0.6);
  far.addColorStop(0, rgba(mistFar, 0.1 + P.li * 0.04));
  far.addColorStop(1, rgba(mistFar, 0.24 + P.li * 0.06));
  c.fillStyle = far;
  c.fillRect(left - shift - 40, hill - 50, right - left + 80, ty - hill + 50);
  c.restore();
  drawShoreStreet(c, P, left, right, HARBOR_TERRACE, ty, SHORE_TERRACE_SCALE, 'terrace-');
  // Mist settles over the upper street so the quay reads in front of it.
  const haze = c.createLinearGradient(0, ty - 70, 0, ty);
  const mist = mixc(P.mi, P.sb, 0.55);
  haze.addColorStop(0, rgba(mist, 0));
  haze.addColorStop(1, rgba(mist, 0.16 + P.li * 0.08));
  c.fillStyle = haze;
  c.fillRect(left, ty - 70, right - left, 70);
  drawTerraceWall(c, P, left, right);
}

function promenadeBuilding(c, building, P, y) {
  const dusk = P.li > 0.18;
  const state = {
    closed: building.states.includes('closed') && (building.id === 'guild' || !nightStallOpen()),
    restored: building.states.includes('restored') && Object.values(S.leg.rest).some(Boolean)
  };
  const version = [
    PV,
    LIQ,
    Number(!!flowerArt({ li: P.li > 0.5 ? 1 : 0 })),
    Number(dusk),
    Number(state.closed),
    Number(state.restored)
  ].join(':');
  const extra = 30; // room for hanging signs, skiffs and taps beside a façade
  const lean = building.lean || 0;
  const tall = building.height + (building.rise || 20) + 24;
  hcached(
    c,
    'promenade-' + building.id,
    version,
    building.x - building.width / 2 - extra - lean,
    y - tall,
    building.width + extra * 2 + lean,
    tall + 8,
    c => paintHarborBuilding(c, building, P, y, state)
  );
}

function drawShoreScenery(c, P) {
  const left = shoreCamera - 24;
  const right = shoreCamera + VW / shoreZoom() + 24;
  const visible = (x, radius = 55) => x + radius > left && x - radius < right;
  const y = SHORE_Y;
  drawHarborBackdrop(c, P, left, right);
  drawShoreTerrace(c, P, left, right);

  for (const building of HARBOR_PACK.back)
    if (visible(building.x, building.width / 2 + 12)) promenadeBuilding(c, building, P, SHORE_TERRACE_Y);

  const front = HARBOR_PACK.buildings.filter(building =>
    visible(building.x, building.width / 2 + (building.lean || 0) + 16)
  );
  // Reflections reuse the façade sprites and are clipped past the damp face of the quay.
  c.save();
  c.beginPath();
  c.rect(left, y + 28, right - left, 55);
  c.clip();
  c.globalAlpha = P.li > 0.28 ? 0.17 : 0.23;
  c.translate(MO(Math.sin(T * 0.85) * 1.25, 0), y * 1.6 + 29);
  c.scale(1, -0.6);
  for (const building of front) promenadeBuilding(c, building, P, y);
  c.restore();

  drawPromenadeGround(c, P, left, right);
  for (const building of front) promenadeBuilding(c, building, P, y - 4);
  for (const building of front) drawShopTankFish(c, building, y - 4);
  if (P.li > 0.12) {
    c.save();
    c.globalCompositeOperation = 'lighter';
    for (const building of front)
      if (building.kit === 'storefront')
        for (const light of storefrontLights(building, y - 4)) {
          c.globalAlpha = light.a * Math.min(1, P.li * 1.5);
          c.drawImage(glowDot([255, 196, 120]), light.x - light.r, light.y - light.r, light.r * 2, light.r * 2);
        }
    c.restore();
  }
  const places = SHORE_PLACES;
  for (const [id, title, w] of [
    ['board', 'Gangway', 26],
    ['requests', 'Requests', 34],
    ['post', 'Penny’s post', 41],
    ['square', 'Festival square', 54]
  ]) {
    if (!visible(places[id])) continue;
    harborBlock(c, places[id] - 1, y - 24, 2, 24, harborTone(P, '#89645f'), 0.4);
    harborHangingSign(c, P, places[id], y - 18, title, 1);
  }
  if (visible(places.post)) {
    harborBlock(c, places.post + 8, y - 11, 12, 8, '#ae836d', 1.25);
    c.fillStyle = '#ead4b5';
    ell(c, places.post + 14, y - 6, 3, 2.2);
    c.fill();
  }
  if (visible(places.board)) {
    harborBlock(c, places.board - 11, y + 1, 22, 15, '#c5a186');
    c.fillStyle = '#e6c5a1';
    for (let line = 0; line < 4; line++) c.fillRect(places.board - 9, y + 3 + line * 3, 18, 0.6);
  }
  if (S.leg.rest.engine)
    for (const x of [places.board + 32, places.post + 23, places.stall - 51, places.square - 18])
      if (visible(x, 20)) shoreLamp(c, x, y - 3, P.li > 0.22);
  if (S.lit.b1) {
    for (const x of [places.slipway + 71, places.shop + 74, places.square + 25])
      if (visible(x, 20)) shoreLamp(c, x, y - 3, P.li > 0.14);
    if (visible(places.square)) {
      harborBlock(c, places.square + 11, y - 11, 17, 4, '#a77868');
      c.fillStyle = '#72585b';
      c.fillRect(places.square + 13, y - 7, 2, 7);
      c.fillRect(places.square + 24, y - 7, 2, 7);
    }
  }
  if (nightStallOpen() && visible(places.stall)) {
    const x = places.stall;
    c.strokeStyle = '#795868';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(x - 43, y - 40);
    c.quadraticCurveTo(x, y - 28, x + 43, y - 40);
    c.stroke();
    for (let i = -2; i <= 2; i++) {
      c.fillStyle = '#ffdc96';
      circ(c, x + i * 15, y - 33 - Math.abs(i) * 1.5, 1.15);
      c.fill();
    }
  }
  if (visible(places.shop) && !CALM) {
    for (let i = 0; i < 4; i++) {
      const t = (T * 0.38 + i / 4) % 1;
      c.fillStyle = rgba(P.cl, (1 - t) * 0.2);
      ell(c, places.shop + 46 + t * 9, y - 69 - t * 17, 2 + t * 3, 1.7 + t * 2);
      c.fill();
    }
  }
}

/* Sky, moon, far water and the wave lines: shared by the promenade and Gullrest Islet. */
function drawShoreSea(c, P) {
  drawSky(c, P);
  view(c);
  drawMoon(c, P);
  paintedSkyline(c, P);
  const water = c.createLinearGradient(0, HZ, 0, 360 + oy);
  water.addColorStop(0, rgba(P.sb));
  water.addColorStop(0.35, P.li > 0.25 ? '#4c6387' : '#80bfba');
  water.addColorStop(1, P.li > 0.25 ? '#243958' : '#407f9b');
  c.fillStyle = water;
  c.fillRect(0, HZ, VW, VH0 - HZ + oy);
  c.fillStyle = P.li > 0.24 ? '#555c83' : '#89a7b4';
  for (let i = -1; i < 6; i++) {
    const x = (i * 199 - shoreCamera * 0.4) % (VW + 199);
    ell(c, x, HZ + 2, 52 + (i % 3) * 8, 7 + (i % 3) * 2);
    c.fill();
  }
  c.strokeStyle = P.li > 0.25 ? '#adabd146' : '#f6ead65f';
  for (let y = 240; y < 360; y += 14) {
    c.beginPath();
    const wave = y + Math.sin(y + T * MO(0.8, 0)) * 2;
    c.moveTo(0, wave);
    c.lineTo(VW, wave);
    c.stroke();
  }
}
function renderShore(P) {
  if (isletOn()) return renderIslet(P);
  glows.length = 0;
  const c = ctx;
  drawShoreSea(c, P);
  const z = shoreZoom();
  c.setTransform(k * z, 0, 0, k * z, -shoreCamera * k * z, (shoreScreenY() - SHORE_Y * z) * k);
  drawShoreScenery(c, P);
  if (raftDue()) drawSunkenRaft(c, SHORE_PLACES.slipway - 58, SHORE_Y + 32);
  {
    for (const id of SHORE_NEIGHBORS.filter(npcAwake)) {
      const a = npcAt[id];
      drawPerson2(
        c,
        shoreResidentX(id),
        SHORE_Y,
        a?.dir || 1,
        a?.walk || 0,
        false,
        CALM ? 0 : a?.amt || 0,
        NPCS[id].look
      );
    }
    if (nightStallOpen()) drawPerson2(c, SHORE_PLACES.stall + 16, SHORE_Y - 8, -1, 0, false, 0, SHORE_COOK_LOOK);
    if (catAround()) drawPetBody(c, SHORE_PLACES.cat, SHORE_Y - 1, 'harbor');
    if (rustyAround()) drawPetBody(c, SHORE_PLACES.rusty, SHORE_Y - 1, 'puppy');
  }
  const { x } = S.shore;
  const y = SHORE_Y;
  const pet = shoreCompanion();
  if (pet) {
    if (pet.type === 'pip') drawPip(c, P, false, { x: SHORE_WALK.petX, y: y - 2 });
    else {
      const x = SHORE_WALK.petX;
      cached(c, 'pet2-' + pet.type, 0, x - 14, y - 16, 28, 17, c => drawPetBody(c, x, y - 1, pet.type));
    }
  }
  if (kettle)
    kettle.traveler(c, x, y, SHORE_WALK.dir, (SHORE_WALK.walk * Math.PI) / (STRIDE * 1.6 * 14), SHORE_WALK.moving);
  else drawPerson2(c, x, y, SHORE_WALK.dir, SHORE_WALK.walk, false, Number(SHORE_WALK.moving && !CALM));
  drawShoreRain(c);
}
function drawShoreRain(c) {
  if (S.wx === 'rain') {
    c.strokeStyle = '#cfe5f36b';
    c.beginPath();
    const progress = CALM ? 0 : T * 72;
    for (let i = 0; i < 42; i++) {
      const rx = shoreCamera + ((i * 49) % 293);
      const ry = 121 + ((i * 31 + progress) % 145);
      c.moveTo(rx, ry);
      c.lineTo(rx - 2, ry + 7);
    }
    c.stroke();
  }
}
function paintLagoonSanctuary(c, P) {
  const x = MIRA_HOUSE.x - camX;
  if (x < -76 || x > VW + 175) return;
  const y = MIRA_HOUSE.y;
  cached(c, 'lagoon-sanctuary', Number(P.li > 0.2), x - 175, y - 80, 251, 124, c => {
    shorePlanks(c, x - 174, x + 76, y);
    shoreSign(c, 'Sanctuary →', x - 114, y - 15, 34);
    shoreLamp(c, x - 153, y, P.li > 0.2);
    shoreBuilding(c, x, y, 62, '#9bc3a9', '#7b6984', 'Mira’s sanctuary', P.li > 0.2);
    c.fillStyle = '#a97d5e';
    c.fillRect(x + 36, y - 17, 33, 3);
    for (let dx = 37; dx < 70; dx += 7) c.fillRect(x + dx, y - 21, 2, 21);
    c.fillStyle = '#ca9369';
    c.fillRect(x + 51, y - 15, 15, 10);
    shoreLamp(c, x - 40, y, P.li > 0.2);
  });
  drawFriend(c, 'mira', y);
}

const SHORE_PANEL_ART = new Map();
function shorePanelHeader(id) {
  const key = id + ':' + Number(palette(S.time).li > 0.24);
  if (!SHORE_PANEL_ART.has(key)) {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 132;
    const c = canvas.getContext('2d');
    const P = palette(S.time);
    const place = HARBOR_PACK.buildings.find(building => building.id === id);
    const backdrop = place?.tint || '#c8adbd';
    const fill = c.createLinearGradient(0, 0, 0, 132);
    fill.addColorStop(0, rgba(mixc(P.sb, hx(backdrop), 0.55)));
    fill.addColorStop(1, backdrop);
    c.fillStyle = fill;
    c.fillRect(0, 0, 480, 132);
    c.scale(3, 2.55);
    if (place) {
      c.translate(88 - place.x, 0);
      paintHarborBuilding(c, place, P, 71, { closed: id === 'nightcook' && !nightStallOpen(), restored: true });
      const host = id === 'slipway' ? NPCS.tobi : NPCS[id];
      if (host) drawPerson2(c, place.x - 43, 52, 1, 0, false, 0, host.look);
      if (id === 'twins') {
        drawPerson2(c, place.x - 46, 52, 1, 0, false, 0, NPCS.kiki.look);
        drawPerson2(c, place.x - 31, 52, 1, 0, false, 0, NPCS.bas.look);
      }
      if (id === 'nightcook') drawPerson2(c, place.x - 40, 52, 1, 0, false, 0, SHORE_COOK_LOOK);
    } else {
      harborBlock(c, 66, 30, 3, 22, '#966e67');
      harborBlock(c, 55, 15, 25, 18, '#b38371', 2.8);
      harborBlock(c, 52, 12, 31, 4, '#77596d');
      c.fillStyle = '#fff0d2';
      ell(c, 67, 23, 4.9, 4.4);
      c.fill();
      ell(c, 72, 20, 2.9, 2.5);
      c.fill();
      c.fillStyle = '#8d5a5d';
      c.fillRect(74, 20.3, 3.7, 0.9);
      shoreSign(c, 'Penny’s post', 101, 32, 45);
    }
    SHORE_PANEL_ART.set(key, canvas.toDataURL('image/png'));
  }
  return `<img class="shore-panel-art" src="${SHORE_PANEL_ART.get(key)}" alt="">`;
}

/* ===== 0.7.2.3 the same harbor seen from the Kettle ===== */
// Sea-view people stand one unit lower than promenade people; the lamp carries the roosting gull
// (GULLS) and the crates carry the harbor cat (CAT), both at their old spots.
const SEA_HARBOR_DY = 1;
const SEA_LAMP_X = -135;
let seaStreets = null;
function seaHarborStreets() {
  // The promenade is longer than the sea-view harbor, so the streets behind are pressed closer together.
  seaStreets ??= {
    terrace: HARBOR_TERRACE.map(house => ({ ...house, x: house.x * 0.8 - 430 })),
    hill: HARBOR_HILLTOWN.map(house => ({ ...house, x: house.x * 0.8 - 430 }))
  };
  return seaStreets;
}
const SEA_TILE = 180;
function drawSeaHarborRow(c, P, left, right) {
  const state = [
    LIQ,
    Number(harborDaylight(P) > 0.5),
    Number(!!treeArt(P)),
    Number(!!flowerArt({ li: P.li > 0.5 ? 1 : 0 })),
    Number(nightStallOpen()),
    Number(Object.values(S.leg.rest).some(Boolean))
  ].join(':');
  // A light change affects every tile. Keep last frame's art while replacing one warm
  // tile per frame. A newly exposed tile must still paint immediately, even on a fast tow.
  const budget = spBudget;
  for (let x = -SEA_TILE * 3; x < 640; x += SEA_TILE) {
    if (x + SEA_TILE < left || x > right) continue;
    // A whole tile is costly to paint, so it follows the light every 20 game minutes, and the
    // tiles take turns (offset by a few minutes) instead of all repainting in the same frame.
    // In full daylight the materials, lamp state and window colors are constant.
    // Keep a stable daylight tile until the ambient tint returns.
    const step = !P.aa && !P.li ? 'day' : Math.floor((S.time + (x / SEA_TILE) * 4) / 20);
    cached(
      c,
      'sea-harbor-' + x,
      step + ':' + state,
      x,
      40,
      SEA_TILE,
      SHORE_Y - 2,
      c => {
        c.save();
        c.beginPath();
        c.rect(x, 40, SEA_TILE, SHORE_Y - 2);
        c.clip();
        harborDirect = true;
        try {
          paintSeaHarborRow(c, P, x - 2, x + SEA_TILE + 2);
        } finally {
          harborDirect = false;
          c.restore();
        }
      },
      HARBOR_SPC,
      480,
      spBudget === budget
    );
  }
  const marisol = HARBOR_PACK.buildings.find(building => building.id === 'marisol');
  drawShopTankFish(c, { ...marisol, x: marisol.sea }, SHORE_Y - 4);
}
function paintSeaHarborRow(c, P, left, right) {
  const from = Math.max(left, -460);
  const to = Math.min(right, 620);
  if (from >= to) return;
  const streets = seaHarborStreets();
  const ty = SHORE_TERRACE_Y;
  if (harborDaylight(P) <= 0.5) {
    c.fillStyle = rgba(mixc(P.gr, P.mi, 0.45 + P.li * 0.2));
    c.beginPath();
    c.moveTo(from - 30, ty);
    for (let x = from - 30; x <= to + 30; x += 20) c.lineTo(x, ty - 44 - Math.sin(x * 0.011) * 12);
    c.lineTo(to + 30, ty);
    c.closePath();
    c.fill();
    drawShoreStreet(c, P, from, to, streets.hill, ty - 34, 0.6, 'sea-hill-');
    const haze = c.createLinearGradient(0, ty - 90, 0, ty);
    haze.addColorStop(0, rgba(P.sb, 0));
    haze.addColorStop(0.72, rgba(mixc(P.mi, P.sb, 0.6), 0.33));
    haze.addColorStop(1, rgba(P.mi, 0.25));
    c.fillStyle = haze;
    c.fillRect(from - 30, ty - 90, to - from + 60, 90);
    drawShoreStreet(c, P, from, to, streets.terrace, ty, SHORE_TERRACE_SCALE, 'sea-terrace-');
  }
  const grove = treeArt(P);
  if (grove)
    for (const [x, h] of [
      [-342, 83],
      [-209, 63],
      [-112, 74],
      [38, 82],
      [143, 59],
      [254, 75],
      [333, 65],
      [414, 81]
    ]) {
      if (x + h / 2 > from && x - h / 2 < to) c.drawImage(grove, x - h / 2, ty + 7 - h, h, h);
    }
  drawTerraceWall(c, P, from, to);
  for (const building of HARBOR_PACK.back)
    if (building.sea + building.width > from && building.sea - building.width < to)
      promenadeBuilding(c, { ...building, x: building.sea }, P, ty);
  drawPromenadeGround(c, P, from, to);
  for (const building of HARBOR_PACK.buildings) {
    const half = building.width / 2 + (building.lean || 0) + 16;
    if (building.sea + half > from && building.sea - half < to)
      promenadeBuilding(c, { ...building, x: building.sea }, P, SHORE_Y - 4);
  }
  // The cat's crates and the gull's lamp.
  if (SEA_LAMP_X > from - 20 && SEA_LAMP_X < to + 20) {
    const random = rng(41);
    for (const [dx, dy, w] of [
      [2, 0, 13],
      [3, -8, 11],
      [5, -16, 9]
    ])
      harborProduceCrate(
        c,
        P,
        CAT.x - HARBOR_X - 8 + dx,
        SHORE_Y + dy,
        w,
        ['#e98c9c', '#f2c069', '#a9cf86'][-dy / 8],
        random
      );
    harborBlock(c, SEA_LAMP_X - 1, SHORE_Y - 47, 2.4, 47, harborTone(P, '#5e5670'), 0.6);
    harborBlock(c, SEA_LAMP_X - 4, SHORE_Y - 52, 8.4, 6.5, P.li > 0.15 ? '#ffe3a0' : harborTone(P, '#d6c19a'), 1.2);
    harborBlock(c, SEA_LAMP_X - 4.6, SHORE_Y - 53.5, 9.6, 2, harborTone(P, '#5e5670'), 0.6);
  }
}
