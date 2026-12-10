'use strict';
/* Halcyon Drift · Sailing through the home arc and turning back at its fog banks. */

const fogTurn = { side: 0, elapsed: 0, active: false };

function seaCameraX() {
  return clamp(S.boatX, HOME_WEST, Math.max(WORLD - VW * 0.6, HOME_EAST)) - VW * 0.4;
}

function edgeFog(x = S.boatX) {
  const west = clamp(1 - (x - HOME_WEST) / FOG_BAND, 0, 1);
  const east = clamp(1 - (HOME_EAST - x) / FOG_BAND, 0, 1);
  return east - west;
}

function openWaterTravel(from, to) {
  const innerWest = HOME_WEST + FOG_BAND;
  const innerEast = HOME_EAST - FOG_BAND;
  return Math.abs(clamp(from, innerWest, innerEast) - clamp(to, innerWest, innerEast));
}

function beginFogTurn(side) {
  fogTurn.side = side;
  fogTurn.elapsed = 0;
  fogTurn.active = true;
  B.v = 0;
  B.docked = false;
  toast("Too thick to see. Let's turn back.");
  AU.sfx('ringFog');
}

function advanceFogTurn(dt, dir) {
  if (!fogTurn.active) {
    if (!edgeFog()) fogTurn.side = 0;
    return false;
  }
  if (dir * fogTurn.side < -0.12) {
    fogTurn.active = false;
    return false;
  }
  fogTurn.elapsed += dt;
  const progress = clamp((fogTurn.elapsed - 0.12) / 1.08, 0, 1);
  const x =
    (fogTurn.side < 0 ? HOME_WEST : HOME_EAST) - fogTurn.side * FOG_RETURN * (progress * progress * (3 - 2 * progress));
  B.v = (x - S.boatX) / dt;
  S.boatX = x;
  if (progress >= 1) {
    fogTurn.active = false;
    B.v = 0;
  }
  return true;
}

function seaCruiseSpeed(route, dolphins = false, eng = UPG.engine.lv[S.upg.engine], ls = slv('sailing')) {
  let speed = 92 * eng.spd * (1 + 0.02 * (ls - 1)) * (route ? (ls >= 8 ? 1.7 : 1.5) : 1);
  if (dolphins) speed *= DOLPHIN_SPEED;
  // an empty tank stops the engine; the action button offers a free tow (towHome)
  if (S.fuel <= 0 && !route && !dolphins) speed = 0;
  if (!S.leg.rest.engine) speed *= 0.8;
  const load = barnN();
  if (load >= 7) speed *= 0.9;
  else if (load >= 5) speed *= 0.95;
  return speed;
}

function ringCruiseTime(from, to, distance) {
  const lo = Math.min(from, to);
  const hi = Math.max(from, to);
  const carried = S.lit.b1 ? Math.max(0, Math.min(hi, ROUTE1[1]) - Math.max(lo, ROUTE1[0])) : 0;
  return (distance - carried) / seaCruiseSpeed(false) + (carried ? carried / seaCruiseSpeed(true) : 0);
}

function cruiseLabel(seconds) {
  if (!isFinite(seconds)) return 'no fuel'; // an empty tank: the engine is stopped until a tow or a refill
  if (seconds < 1) return '< 1 s';
  if (seconds <= 60) return Math.ceil(seconds) + ' s';
  return Math.ceil(seconds / 60) + ' min';
}

function ringDestination(x) {
  const right = homeEast(S.leg.rest.engine);
  if (x < HOME_WEST || x > right) return null;
  const from = S.boatX;
  const left = ringDistance(from, x, -1);
  const east = ringDistance(from, x, 1);
  if (left <= ringDistance(from, HOME_WEST, -1)) return { direction: -1, distance: left };
  if (east <= ringDistance(from, right, 1)) return { direction: 1, distance: east };
  return null;
}

function ringNeighbors() {
  const x = S.boatX;
  let local = null;
  for (const stop of SEA_STOPS) {
    if (stop.x > homeEast(S.leg.rest.engine) || Math.abs(stop.x - x) > LOCAL_STOP) continue;
    if (!local || Math.abs(stop.x - x) < Math.abs(local.x - x)) local = stop;
  }
  const side = direction => {
    const east = direction > 0;
    const edge = east ? homeEast(S.leg.rest.engine) : HOME_WEST;
    let nearest = null;
    let distance = ringDistance(x, edge, direction);
    for (const stop of SEA_STOPS) {
      if (stop === local) continue;
      const away = ringDistance(x, stop.x, direction);
      if (away > 0 && away < distance) {
        nearest = stop;
        distance = away;
      }
    }
    if (nearest) return { ...nearest, eta: cruiseLabel(ringCruiseTime(x, nearest.x, distance)) };
    if (east && edge === ENGINE_LIMIT)
      return { name: 'Engine limit', short: 'Engine limit', narrow: 'Engine', eta: 'Ask Tobi' };
    return {
      name: 'Fog',
      short: 'Fog',
      eta:
        fogTurn.active && fogTurn.side === direction ? 'Turning back' : cruiseLabel(ringCruiseTime(x, edge, distance))
    };
  };
  const zone = zoneAt(x);
  const name = ZONES[zone].name;
  return {
    left: side(-1),
    center: local || { name, short: name, narrow: ['Shallows', 'Mesas', 'Flats'][zone] },
    right: side(1)
  };
}

// An empty tank (0.6.3.2): no crawling home. Old Pell tows the Kettle to Lantern Harbor, where Marisol sells
// fuel, for free; it takes half an hour of the day.
function towHome() {
  const home = DOCKS[0];
  B.v = 0;
  fogTurn.active = false;
  S.boatX = home.x;
  camX = seaCameraX();
  S.time = Math.min(S.time + 30, 26 * 60 - 1);
  AU.sfx('dock');
  toast('Old Pell towed the Kettle to Lantern Harbor. Marisol sells fuel by the dock.');
  save();
}
const needsTow = () => scene === 'sea' && S.fuel <= 0 && !inRoute() && !(nearDock() && nearDock().id === 'harbor');

let arrivalStop = null;
function ringArrival() {
  if (arrivalStop && Math.abs(S.boatX - arrivalStop.x) <= 220) return;
  arrivalStop =
    SEA_STOPS.find(stop => stop.id !== 'harbor' && stop.id !== 'beacon' && Math.abs(S.boatX - stop.x) <= LOCAL_STOP) ||
    null;
  if (arrivalStop) AU.sfx(arrivalStop.id);
}
