'use strict';
/* Boardwalk scenery, independent side camera, and the lagoon sanctuary. */

let shoreCamera = 0;
const shoreZoom = () => clamp(VW / 207, 2, 2.85);
const shoreCameraTarget = () => {
  const width = VW / shoreZoom();
  return clamp(S.shore.x - width / 2, 0, Math.max(0, 600 - width));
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

function drawShoreScenery(c, P) {
  const dusk = P.li > 0.19;
  const stall = nightStallOpen();
  const restored = Object.values(S.leg.rest).some(Boolean);
  const engine = !!S.leg.rest.engine;
  const beacon = !!S.lit.b1;
  const stage = Number(dusk) + 2 * Number(stall) + 4 * Number(restored) + 8 * Number(engine) + 16 * Number(beacon);
  cached(c, 'boardwalk', stage, -8, 62, 616, 221, c => {
    shorePlanks(c, 420, 560, 166);
    shoreBuilding(c, 464, 166, 38, '#a193a9', '#6d577a', 'Guild house', false, 'boarded');
    shoreBuilding(c, 505, 166, 34, '#a4beab', '#61867e', 'Musholla', dusk);
    shoreBuilding(c, 547, 166, 37, '#c4a7ab', '#725777', 'Chapel', dusk, 'chapel');
    shorePlanks(c, 0, 600, 224);
    shoreBuilding(c, 75, 224, 64, '#cba789', '#8a6970', 'Tobi’s slipway', dusk);
    shoreBuilding(c, 206, 224, 62, '#e1c6ab', '#be777e', 'Marisol’s', dusk, 'shop');
    shoreBuilding(c, 472, 224, 49, '#b4bacc', '#897394', 'Houseboat', dusk);
    shoreBuilding(c, 534, 224, 43, '#b69070', stall ? '#8e717f' : '#79667b', 'Night Stall', stall, 'stall');
    shoreSign(c, 'Festival square', 581, 204, 39, '#84626a');
    for (const [x, label] of [
      [338, 'Requests'],
      [377, 'Penny’s post']
    ]) {
      c.fillStyle = '#795b58';
      c.fillRect(x - 1, 210, 2, 14);
      shoreSign(c, label, x, 209, 31);
    }
    c.strokeStyle = '#78576a';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(413, 224);
    c.lineTo(434, 166);
    c.stroke();
    for (let rung = 0; rung < 10; rung++) {
      c.fillStyle = '#e0b992';
      c.fillRect(408 + rung * 2.1, 223 - rung * 5.8, 13, 1.7);
    }
    shoreSign(c, 'Upper walk', 430, 194, 28);
    c.fillStyle = '#d3b38d';
    c.fillRect(GANGWAY_X - 10, 222, 21, 13);
    shoreSign(c, 'Kettle', GANGWAY_X, 213, 24);
    c.fillStyle = restored ? '#c78371' : '#897584';
    ell(c, 32, 221, 16, 4);
    c.fill();
    if (!restored) c.fillRect(48, 216, 10, 7);
    if (engine) for (const x of [156, 285, 404, 514, 567]) shoreLamp(c, x, 224, dusk);
    if (beacon) {
      for (const x of [422, 485, 526, 559]) shoreLamp(c, x, 166, dusk);
      c.fillStyle = '#9c6c5c';
      c.fillRect(571, 216, 19, 4);
      c.fillRect(572, 218, 2, 6);
      c.fillRect(586, 218, 2, 6);
    }
  });
}
function renderShore(P) {
  glows.length = 0;
  const c = ctx;
  drawSky(c, P);
  view(c);
  drawMoon(c, P);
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
  const z = shoreZoom();
  c.setTransform(k * z, 0, 0, k * z, -shoreCamera * k * z, (oy + 224 - SHORE_FLOORS[S.shore.floor].y * z) * k);
  drawShoreScenery(c, P);
  const event = localFestivals()[0];
  if (event) {
    const count = event.id === 'lantern' ? lanternLights().filter(([, lit]) => lit).length : 9;
    cached(c, 'shore-festival-' + event.id, count, 483, 178, 121, 34, c => {
      shoreSign(c, event.name, 551, 188, 93);
      festivalBunting(c, 512, 197, event, count);
    });
  }
  if (Math.abs(S.shore.x - GANGWAY_X) < 145) {
    c.save();
    c.translate(GANGWAY_X - 23, 252 - WL * 0.35);
    c.scale(0.42, 0.35);
    const camera = camX;
    camX = S.boatX;
    drawBoat(c, P);
    camX = camera;
    c.restore();
  }
  if (S.shore.floor === 'pier') {
    for (const id of SHORE_NEIGHBORS.filter(npcAwake)) {
      const a = npcAt[id];
      drawPerson2(c, shoreResidentX(id), 224, a?.dir || 1, a?.walk || 0, false, CALM ? 0 : a?.amt || 0, NPCS[id].look);
    }
    if (nightStallOpen())
      drawPerson2(c, 545, 214, -1, 0, false, 0, {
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
      });
    if (catAround()) drawPetBody(c, 142, 222, 'harbor');
    if (rustyAround()) drawPetBody(c, 119, 222, 'puppy');
  }
  const { x, floor } = S.shore;
  const y = SHORE_FLOORS[floor].y;
  const pet = shoreCompanion();
  if (pet) {
    if (pet.type === 'pip') drawPip(c, P, false, { x: SHORE_WALK.petX, y: y - 2 });
    else {
      const x = SHORE_WALK.petX;
      cached(c, 'pet2-' + pet.type, 0, x - 14, y - 16, 28, 17, c => drawPetBody(c, x, y - 1, pet.type));
    }
  }
  drawPerson2(c, x, y, SHORE_WALK.dir, SHORE_WALK.walk, false, Number(SHORE_WALK.moving && !CALM));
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
