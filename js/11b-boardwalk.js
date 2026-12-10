'use strict';
/* Lantern Harbor walking, interactions and voyage state. */

const SHORE_WALK = { target: null, follow: null, dir: 1, walk: 0, moving: false, step: 0, petX: 0 };
const shoreAtBerth = x => Math.abs(x - DOCKS[0].x) <= 1;
const canStepAshore = () => scene === 'sea' && S.intro && shoreAtBerth(S.boatX) && Math.abs(B.v) < 1;
const nightStallOpen = (time = S.time) => time >= NIGHT_STALL.opens && time < NIGHT_STALL.closes;
const nightStallHours = () => '5 PM–midnight';

function shorePosition(data) {
  const shore = data.shore;
  if (!shore || shore.berth !== 'harbor' || !shoreAtBerth(data.boatX) || !Number.isFinite(shore.x)) return null;
  const floor = Object.hasOwn(SHORE_FLOORS, shore.floor) ? shore.floor : 'pier';
  const { min, max } = SHORE_FLOORS[floor];
  return { berth: 'harbor', floor, x: floor === shore.floor ? clamp(shore.x, min, max) : GANGWAY_X };
}
function validShoreSave(data) {
  return (
    (data.shore == null ||
      (data.shore.berth === 'harbor' &&
        Object.hasOwn(SHORE_FLOORS, data.shore.floor) &&
        Number.isFinite(data.shore.x) &&
        shoreAtBerth(data.boatX))) &&
    (data.shorePet == null || ['pip', 'stay'].includes(data.shorePet) || Object.hasOwn(PET_TYPES, data.shorePet)) &&
    (data.lagoonVisited == null || typeof data.lagoonVisited === 'boolean') &&
    (data.miraMoveNotice == null || typeof data.miraMoveNotice === 'boolean') &&
    (data.stallRumour == null ||
      (Number.isSafeInteger(data.stallRumour.day) &&
        data.stallRumour.day > 0 &&
        data.stallRumour.day <= data.day &&
        NIGHT_RUMOURS.some(rumour => rumour.id === data.stallRumour.id)))
  );
}
function cancelShoreWalk() {
  SHORE_WALK.target = null;
  SHORE_WALK.follow = null;
  SHORE_WALK.moving = false;
}
function startShore() {
  scene = 'shore';
  cancelShoreWalk();
  SHORE_WALK.petX = S.shore.x - 12;
  shoreCamera = shoreCameraTarget();
  B.v = 0;
  B.docked = true;
}
function stepAshore() {
  if (!canStepAshore()) return;
  if (!pnl.hidden) closePanel();
  S.shore = { berth: 'harbor', floor: 'pier', x: GANGWAY_X };
  for (const key in I) I[key] = 0;
  startShore();
  AU.sfx('gangway');
  save();
}
function boardKettle() {
  cancelShoreWalk();
  S.shore = null;
  scene = 'sea';
  B.docked = true;
  B.v = 0;
  for (const key in I) I[key] = 0;
  camX = seaCameraX();
  AU.sfx('gangway');
  save();
}
function changeShoreFloor() {
  cancelShoreWalk();
  S.shore.floor = S.shore.floor === 'pier' ? 'upper' : 'pier';
  S.shore.x = STAIR_X;
  SHORE_WALK.petX = STAIR_X - 25;
  save();
}

const SHORE_POINTS = [
  { id: 'board', x: GANGWAY_X, label: 'Board the Kettle', run: boardKettle },
  { id: 'slipway', x: 75, label: 'Visit slipway', run: () => openHarbor('tobi') },
  { id: 'rusty', x: 119, label: 'Pat Rusty', show: () => rustyAround(), run: () => patRusty() },
  { id: 'cat', x: 142, label: 'Visit harbor cat', show: () => catAround(), run: () => openHarborCat() },
  { id: 'shop', x: 206, label: 'Open shop', run: () => openHarbor('buy') },
  { id: 'requests', x: 338, label: 'Read requests', run: () => openHarbor('requests') },
  { id: 'post', x: 377, label: 'Check mail', run: () => openLog('mail') },
  { id: 'stairs', x: STAIR_X, label: 'Go up', run: changeShoreFloor },
  { id: 'houseboat', x: 472, label: 'Visit Kiki and Bas', run: () => openTwins() },
  { id: 'stall', x: 534, label: 'Visit night stall', run: () => openNightStall() },
  {
    id: 'festival',
    x: 580,
    label: 'Festival square',
    show: () => localFestivals().some(event => event.stop === 'harbor'),
    run: () => openFestivalSquare()
  },
  { id: 'down', floor: 'upper', x: STAIR_X, label: 'Go down', run: changeShoreFloor },
  { id: 'guild', floor: 'upper', x: 463, label: 'Read Guild sign', run: () => toast('Beacon Guild house · Boarded') },
  { id: 'musholla', floor: 'upper', x: 506, label: 'Read musholla sign', run: () => toast('Harbor musholla') },
  { id: 'chapel', floor: 'upper', x: 548, label: 'Read chapel sign', run: () => toast('Harbor chapel') }
];
const SHORE_NEIGHBORS = ['marisol', 'tobi', 'kiki', 'bas'];
function shoreResidentX(id) {
  const offset = npcX(id) - HARBOR_X;
  if (id === 'marisol') return S.wx === 'rain' ? 216 : clamp(226 + offset * 0.37, 173, 277);
  if (id === 'tobi') return S.wx === 'rain' ? 65 : clamp(118 + offset * 0.57, 47, 228);
  return S.wx === 'rain' ? (id === 'kiki' ? 462 : 478) : clamp(452 + offset * 0.53, 465, 518);
}
function shorePoints() {
  const floor = S.shore.floor;
  const points = SHORE_POINTS.filter(p => (p.floor || 'pier') === floor && (!p.show || p.show()));
  if (floor === 'pier') {
    for (const id of SHORE_NEIGHBORS.filter(npcAwake))
      points.push({
        id,
        x: shoreResidentX(id),
        resident: true,
        label: 'Talk to ' + NPCS[id].name,
        run: () => visitShoreResident(id)
      });
  }
  return points;
}
function shoreActions() {
  return shorePoints()
    .filter(p => Math.abs(p.x - S.shore.x) <= 13)
    .sort((a, b) => (b.id === 'board') - (a.id === 'board') || Math.abs(a.x - S.shore.x) - Math.abs(b.x - S.shore.x));
}
function visitShoreResident(id) {
  const pet = shoreCompanion();
  if (pet && S.tips['shore-pet-' + id] !== S.day) {
    S.tips['shore-pet-' + id] = S.day;
    toast(`${NPCS[id].name}: Hello there, ${pet.name}.`);
  }
  if (id === 'kiki' || id === 'bas') openTwins(id);
  else openHarbor('friends', '#npc-' + id);
}
function shoreCompanion() {
  if (S.shorePet === 'stay') return null;
  if (S.shorePet === 'pip') return { type: 'pip', name: 'Pip' };
  const aboard = petsAboard();
  return (
    aboard.find(pet => pet.type === S.shorePet) || aboard[0] || (S.pip.follow ? { type: 'pip', name: 'Pip' } : null)
  );
}
function updateShore(dt) {
  const shore = S.shore;
  const walk = SHORE_WALK;
  const { min, max } = SHORE_FLOORS[shore.floor];
  const steering = I.r - I.l;
  if (steering) cancelShoreWalk();
  const remaining = walk.target === null ? 0 : walk.target - shore.x;
  const motion = steering * WALK * dt || Math.sign(remaining) * Math.min(Math.abs(remaining), WALK * dt);
  const oldX = shore.x;
  shore.x = clamp(oldX + motion, min, max);
  walk.moving = oldX !== shore.x;
  if (walk.moving) {
    walk.dir = Math.sign(motion);
    walk.walk += Math.abs(motion) * STRIDE * 1.6;
    walk.step += Math.abs(motion);
    if (walk.step >= 8) {
      walk.step = 0;
      AU.sfx('plank');
    }
  }
  const petGap = shore.x - walk.dir * 13 - walk.petX;
  walk.petX += Math.sign(petGap) * Math.min(Math.abs(petGap), WALK * 1.15 * dt);
  if (walk.target === shore.x) {
    const target = shorePoints().find(p => p.id === walk.follow && Math.abs(p.x - shore.x) <= 13);
    cancelShoreWalk();
    if (target) target.run();
  }
  if (scene === 'shore') {
    const target = shoreCameraTarget();
    shoreCamera = CALM ? target : lerp(shoreCamera, target, 1 - Math.exp(-dt * 6));
    shoreCamera = clamp(shoreCamera, 0, Math.max(0, 600 - VW / shoreZoom()));
  }
}
function shoreTap(px, py) {
  const scale = (k * shoreZoom()) / dpr;
  const x = px / scale + shoreCamera;
  const y = ((py * dpr) / k - oy - 224) / shoreZoom() + SHORE_FLOORS[S.shore.floor].y;
  const floor = SHORE_FLOORS[S.shore.floor];
  const reach = Math.max(10, 22 / scale);
  const candidates = shorePoints().filter(
    p => Math.abs(p.x - x) <= reach && y >= floor.y - (p.resident ? 36 : 54) && y <= floor.y + reach
  );
  const target = candidates.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  cancelShoreWalk();
  if (target || Math.abs(y - floor.y) <= 30) {
    SHORE_WALK.target = clamp(target?.x ?? x, floor.min, floor.max);
    SHORE_WALK.follow = target?.id ?? null;
  }
}
