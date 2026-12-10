'use strict';
/* Lantern Harbor boardwalk coordinates, trade hours and cabin furnishings. */

const SHORE_FLOORS = {
  pier: { min: 0, max: 600, y: 224 },
  upper: { min: 420, max: 560, y: 166 }
};
const GANGWAY_X = 300;
const STAIR_X = 430;
const NIGHT_STALL = { opens: 17 * 60, closes: 24 * 60, menu: { tea: 12, soup: 65 } };
const SHORE_FURN = {
  pierbookend: { name: 'Pier bookends', type: 'small', price: 120, comfort: 1 },
  awningrunner: { name: 'Awning runner', type: 'rug', price: 175, comfort: 2 },
  harborchartframe: { name: 'Framed harbor chart', type: 'wall', price: 180, comfort: 2 },
  jettypot: { name: 'Glazed jetty pot', type: 'plant', price: 190, comfort: 2 },
  teatray: { name: 'Stall tea tray', type: 'small', price: 145, comfort: 2 },
  wharflamp: { name: 'Wharf wall lamp', type: 'wall', price: 270, comfort: 3, light: 1 }
};
Object.assign(FURN, SHORE_FURN);

const NIGHT_RUMOURS = [
  { id: 'shallows', text: 'Try the Shallows for an easy catch. Something small will come close if you wait.' },
  { id: 'pell', text: 'Pell has tackle at Beacon One. Ask him what suits the rod you have.' },
  { id: 'flats', engine: true, text: 'Try the Flats under a full moon. Different fish come up after dark.' },
  { id: 'logs', tools: true, text: 'A hook and a slow boat will get driftwood out of a log jam.' },
  { id: 'kelp', tools: true, text: 'Ease up beside the kelp beds. The sickle does the rest.' },
  { id: 'mira', engine: true, text: 'Mira has a little jetty at the Mesas lagoon. She makes room for pets there.' }
];

const MIRA_MOVE_LETTER = {
  id: 'mira-lagoon',
  title: 'A jetty of our own',
  text: 'The pets have a little more room at the lagoon. Look for the green house with the fence when the Kettle can sail out here. Bring a familiar face if you like. — Mira'
};
