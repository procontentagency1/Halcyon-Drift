'use strict';
/* Lantern Harbor boardwalk coordinates, trade hours and cabin furnishings. */

const SHORE_END = 1130;
const SHORE_Y = 224;
const SHORE_REACH = 14;
const SHORE_PLACES = {
  shop: 96,
  cat: 205,
  rusty: 245,
  slipway: 346,
  board: 505,
  requests: 585,
  post: 629,
  houseboat: 692,
  guild: 793,
  stall: 898,
  musholla: 974,
  square: 1032,
  chapel: 1091
};
const GANGWAY_X = SHORE_PLACES.board;
// The same row seen from the Kettle: `sea` is a building's x relative to HARBOR_X in the sea view,
// so both views show one harbor in one order (owner, 10 December 2026).
const OLD_PIER_PLACES = [
  [75, 'slipway'],
  [119, 'rusty'],
  [142, 'cat'],
  [206, 'shop'],
  [300, 'board'],
  [338, 'requests'],
  [377, 'post'],
  [472, 'houseboat'],
  [534, 'stall'],
  [580, 'square']
];
const HARBOR_PACK = {
  ground: '#c8ad8f',
  stone: '#aa9c9c',
  signs: '#694954',
  roof: '#655572',
  buildings: [
    {
      id: 'slipway',
      kit: 'workshop',
      x: 346,
      sea: -58,
      width: 121,
      height: 56,
      floors: 1,
      roof: 'shed',
      wall: 'planks',
      family: 'walnut',
      tint: '#d78450',
      cap: '#9c6d6a',
      front: 'tools',
      sign: 'Tobi’s slipway',
      seed: 113,
      wear: 0.48,
      hero: 'skiff',
      props: ['barrel'],
      states: ['restored']
    },
    {
      id: 'marisol',
      kit: 'storefront',
      planters: [
        [-46, 40, 32],
        [46, 40, 32]
      ],
      x: 96,
      sea: -232,
      width: 142,
      height: 66,
      ground: 40,
      rise: 26,
      lean: 22,
      chimney: 0.78,
      dormer: true,
      tank: true,
      lower: '#8fb7a9',
      shutter: '#c98f8f',
      floors: 2,
      roof: 'hip',
      wall: 'plaster',
      family: 'mint',
      tint: '#ffe0aa',
      cap: '#be5144',
      front: 'market',
      sign: 'Marisol’s',
      seed: 349,
      wear: 0.14,
      hero: 'fish',
      props: ['pots', 'crate'],
      states: ['dusk']
    },
    {
      id: 'twins',
      kit: 'cottage',
      planters: [[-21, 3, 27]],
      sea: 88,
      x: 692,
      width: 86,
      height: 60,
      floors: 1,
      roof: 'flat',
      wall: 'planks',
      family: 'lilac',
      tint: '#f0c5a4',
      cap: '#727491',
      front: 'houseboat',
      sign: 'The twins',
      seed: 683,
      wear: 0.22,
      hero: 'bunting',
      props: ['pots'],
      states: ['dusk']
    },
    {
      id: 'guild',
      rise: 54,
      kit: 'guild',
      planters: [
        [-32, 3, 32],
        [31, 3, 24]
      ],
      sea: 230,
      x: 793,
      width: 88,
      height: 66,
      floors: 2,
      roof: 'tower',
      wall: 'brick',
      family: 'rose',
      tint: '#debf9d',
      cap: '#795c79',
      front: 'boarded',
      sign: 'Beacon Guild',
      seed: 811,
      wear: 0.94,
      hero: 'tower',
      props: ['barrel'],
      states: ['closed']
    },
    {
      id: 'nightcook',
      kit: 'stall',
      sea: 335,
      x: 898,
      width: 87,
      height: 42,
      floors: 1,
      roof: 'gable',
      wall: 'planks',
      family: 'honey',
      tint: '#d7aa7a',
      cap: '#a76374',
      front: 'stall',
      sign: 'Night Stall',
      seed: 917,
      wear: 0.3,
      hero: 'lanterns',
      props: ['crate'],
      states: ['dusk', 'closed']
    }
  ],
  back: [
    {
      id: 'musholla',
      kit: 'musholla',
      sea: 405,
      x: 974,
      width: 61,
      height: 40,
      floors: 1,
      roof: 'gable',
      wall: 'plaster',
      family: 'jade',
      tint: '#9cb9ac',
      cap: '#608881',
      front: 'quiet',
      sign: 'Musholla',
      seed: 1013,
      wear: 0.18,
      hero: 'dome',
      props: [],
      states: ['dusk']
    },
    {
      id: 'chapel',
      kit: 'chapel',
      sea: 480,
      x: 1091,
      width: 52,
      height: 46,
      floors: 1,
      roof: 'gable',
      wall: 'plaster',
      family: 'lavender',
      tint: '#c7b7c7',
      cap: '#7e688b',
      front: 'quiet',
      sign: 'Chapel',
      seed: 1093,
      wear: 0.22,
      hero: 'archedWindow',
      props: [],
      states: ['dusk']
    }
  ]
};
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
