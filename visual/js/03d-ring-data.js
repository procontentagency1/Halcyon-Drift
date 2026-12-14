'use strict';
/* Halcyon Drift · The home arc's sailing coordinates and stops. */

const RING_LENGTH = 44800;
const HOME_WEST = -620;
const HOME_EAST = 6100;
const FOG_BAND = 240;
const FOG_RETURN = 64;
const ENGINE_LIMIT = ZONES[1].x0 - 90;
const LOCAL_STOP = 150;
const SEA_STOPS = [
  { id: 'breakwater', name: 'Breakwater', short: 'Breakwater', x: -260, zone: 0, mark: '⌂' },
  // Gullrest Islet (0.7.3): x matches ISLET.x in 11d-islet.js; `off` sets where its landmark stands beside the Kettle
  { id: 'islet', name: 'Gullrest Islet', short: 'Gullrest', narrow: 'Islet', x: 100, zone: 0, mark: '◠', off: -110 },
  { id: 'harbor', name: 'Lantern Harbor', short: 'Harbor', x: DOCKS[0].x, zone: 0, mark: '⚓' },
  { id: 'beacon', name: 'Beacon One', short: 'Beacon One', narrow: 'Beacon', x: DOCKS[1].x, zone: 0, mark: '✧' },
  { id: 'lagoon', name: 'Coral Mesas Lagoon', short: 'Mesas Lagoon', narrow: 'Mesas', x: LAGOON_X, zone: 1, mark: '≈' },
  { id: 'observatory', name: 'Moonglass Flats', short: 'Flats', x: 5650, zone: 2, mark: '☾' }
];

const ringPosition = x => ((x % RING_LENGTH) + RING_LENGTH) % RING_LENGTH;
const ringDistance = (from, to, direction) => ringPosition((to - from) * direction);
const homeEast = restored => (restored ? HOME_EAST : ENGINE_LIMIT);

function validSailingPosition(x) {
  // WORLD is the upper bound accepted by older HD1 save codes.
  return Number.isFinite(x) && x >= HOME_WEST && x <= WORLD;
}
function resumeSailingPosition(x, restored) {
  if (!validSailingPosition(x)) return DOCKS[0].x;
  return clamp(x, HOME_WEST + FOG_RETURN, restored ? HOME_EAST - FOG_RETURN : ENGINE_LIMIT);
}
