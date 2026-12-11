'use strict';
/* Lantern Harbor walking, interactions and voyage state. */

const SHORE_WALK = { target: null, follow: null, dir: 1, walk: 0, moving: false, step: 0, petX: 0 };
const shoreAtBerth = x => Math.abs(x - DOCKS[0].x) <= 1;
const canStepAshore = () => scene === 'sea' && S.intro && shoreAtBerth(S.boatX) && Math.abs(B.v) < 1;
const nightStallOpen = (time = S.time) => time >= NIGHT_STALL.opens && time < NIGHT_STALL.closes;
const nightStallHours = () => '5 PM–midnight';

function shorePosition(data) {
  const shore = data.shore;
  if (shore?.berth === 'islet')
    return Number.isFinite(shore.x) && Math.abs(data.boatX - ISLET.x) <= ISLET.reach
      ? { berth: 'islet', floor: 'promenade', x: clamp(shore.x, 0, ISLET.end) }
      : null;
  if (!shore || shore.berth !== 'harbor' || !shoreAtBerth(data.boatX) || !Number.isFinite(shore.x)) return null;
  let x = shore.x;
  if (shore.floor === 'upper') x = SHORE_PLACES.square;
  else if (shore.floor === 'pier') {
    const closest = OLD_PIER_PLACES.reduce((best, current) =>
      Math.abs(current[0] - x) < Math.abs(best[0] - x) ? current : best
    );
    x = SHORE_PLACES[closest[1]];
  } else if (shore.floor !== 'promenade') x = GANGWAY_X;
  return { berth: 'harbor', floor: 'promenade', x: clamp(x, 0, SHORE_END) };
}
function validShoreSave(data) {
  return (
    (data.shore == null ||
      (data.shore.berth === 'islet' &&
        Number.isFinite(data.shore.x) &&
        Math.abs(data.boatX - ISLET.x) <= ISLET.reach) ||
      (data.shore.berth === 'harbor' &&
        ['pier', 'upper', 'promenade'].includes(data.shore.floor) &&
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
  S.shore = { berth: 'harbor', floor: 'promenade', x: GANGWAY_X };
  for (const key in I) I[key] = 0;
  startShore();
  AU.sfx('gangway');
  save();
}
function boardKettle() {
  const fromIslet = isletOn();
  cancelShoreWalk();
  S.shore = null;
  scene = 'sea';
  B.docked = !fromIslet;
  B.v = 0;
  for (const key in I) I[key] = 0;
  camX = seaCameraX();
  AU.sfx('gangway');
  save();
}
const SHORE_POINTS = [
  { id: 'board', label: 'Board the Kettle', run: boardKettle },
  { id: 'slipway', label: 'Visit slipway', run: () => openHarbor('tobi'), height: 52 },
  { id: 'rusty', label: 'Pat Rusty', show: () => rustyAround(), run: () => patRusty() },
  { id: 'cat', label: 'Visit harbor cat', show: () => catAround(), run: () => openHarborCat() },
  { id: 'shop', label: 'Open shop', run: () => openHarbor('buy'), height: 92 },
  { id: 'requests', label: 'Read requests', run: () => openHarbor('requests') },
  { id: 'post', label: 'Check mail', run: () => openLog('mail') },
  { id: 'houseboat', label: 'Visit Kiki and Bas', run: () => openTwins(), height: 55 },
  { id: 'guild', label: 'Read Guild sign', run: () => toast('Beacon Guild house · Boarded'), height: 67 },
  { id: 'stall', label: 'Visit night stall', run: () => openNightStall(), height: 48 },
  { id: 'square', label: 'Read square sign', run: () => toast('Festival square') },
  {
    id: 'musholla',
    label: 'Read musholla sign',
    run: () => toast('Harbor musholla · A quiet place to pray'),
    height: 82
  },
  { id: 'chapel', label: 'Read chapel sign', run: () => toast('Harbor chapel · A quiet place to pray'), height: 90 }
].map(point => ({ ...point, x: SHORE_PLACES[point.id] }));
const SHORE_NEIGHBORS = ['marisol', 'tobi', 'kiki', 'bas'];
function shoreResidentX(id) {
  const offset = npcX(id) - HARBOR_X;
  if (id === 'marisol') return SHORE_PLACES.shop + (S.wx === 'rain' ? 26 : clamp(31 + (offset + 178) * 0.23, 23, 43));
  if (id === 'tobi') return offset < -200 && S.wx !== 'rain' ? SHORE_PLACES.shop - 34 : SHORE_PLACES.slipway - 26;
  return (
    SHORE_PLACES.houseboat + (id === 'kiki' ? -31 : 28) + (S.wx === 'rain' ? 0 : clamp((offset - 60) * 0.08, -4, 4))
  );
}
function shorePoints() {
  if (isletOn()) return isletPoints();
  const points = SHORE_POINTS.filter(p => !p.show || p.show());
  for (const id of SHORE_NEIGHBORS.filter(npcAwake))
    points.push({
      id,
      x: shoreResidentX(id),
      height: 35,
      label: NPCS[id].name + ' · Talk',
      run: () => visitShoreResident(id)
    });
  return points;
}
// The action buttons only offer what is in reach, nearest first. Boarding has its own fixed button
// (the Cabin button's place, labelled Kettle), so the big button never swaps to it (owner, 0.7.2.3).
function shoreActions() {
  if (isletOn()) return isletActions();
  return shorePoints()
    .filter(p => p.id !== 'board' && Math.abs(p.x - S.shore.x) <= SHORE_REACH)
    .sort((a, b) => Math.abs(a.x - S.shore.x) - Math.abs(b.x - S.shore.x));
}
function visitShoreResident(id) {
  const pet = shoreCompanion();
  if (pet && S.tips['shore-pet-' + id] !== S.day) {
    S.tips['shore-pet-' + id] = S.day;
    toast(`${NPCS[id].name}: Hello there, ${pet.name}.`);
  }
  if (id === 'kiki' || id === 'bas') openTwins(id);
  else if (id === 'tobi') openHarbor('tobi');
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
  const steering = I.r - I.l;
  if (steering) cancelShoreWalk();
  const remaining = walk.target === null ? 0 : walk.target - shore.x;
  const motion = steering * WALK * dt || Math.sign(remaining) * Math.min(Math.abs(remaining), WALK * dt);
  const oldX = shore.x;
  shore.x = clamp(oldX + motion, 0, shoreEnd());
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
    const target = shorePoints().find(p => p.id === walk.follow && Math.abs(p.x - shore.x) <= SHORE_REACH);
    cancelShoreWalk();
    if (target) target.run();
  }
  if (scene === 'shore' && isletOn()) isletUpdate();
  if (scene === 'shore') {
    const target = shoreCameraTarget();
    shoreCamera = CALM ? target : lerp(shoreCamera, target, 1 - Math.exp(-dt * 6));
    shoreCamera = clamp(shoreCamera, 0, Math.max(0, shoreEnd() - VW / shoreZoom()));
  }
}
function shoreTap(px, py) {
  const scale = (k * shoreZoom()) / dpr;
  const x = px / scale + shoreCamera;
  const y = ((py * dpr) / k - shoreScreenY()) / shoreZoom() + SHORE_Y;
  const reach = Math.max(10, 22 / scale);
  const candidates = shorePoints().filter(
    p => Math.abs(p.x - x) <= reach && y >= SHORE_Y - (p.height || 38) && y <= SHORE_Y + reach
  );
  const target = candidates.sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  cancelShoreWalk();
  if (target || Math.abs(y - SHORE_Y) <= 30) {
    SHORE_WALK.target = clamp(target?.x ?? x, 0, shoreEnd());
    SHORE_WALK.follow = target?.id ?? null;
  }
}
