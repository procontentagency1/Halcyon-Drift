'use strict';
/* Year One calendar, event catalogue and festival goods. */
const FESTIVALS = [
  {
    id: 'kite',
    name: 'Beacon Kite Day',
    date: 7,
    stop: 'beacon',
    start: 600,
    end: 1020,
    host: 'Pell and Kiki',
    game: 'turn',
    target: 3,
    reward: 'Earn a Beacon ribbon.'
  },
  {
    id: 'flower',
    name: 'Flower Festival',
    date: 14,
    stop: 'harbor',
    start: 600,
    end: 1080,
    host: 'Marisol, Kiki and Bas',
    game: 'petals',
    target: 8,
    reward: 'Petal rice, a boat show and rare seeds.'
  },
  {
    id: 'lagoon',
    name: 'Lagoon Day',
    date: 32,
    stop: 'lagoon',
    start: 600,
    end: 1020,
    host: 'Mira',
    game: 'parade',
    target: 3,
    reward: 'Walk the parade and earn a Beacon ribbon.'
  },
  {
    id: 'glass',
    name: 'Moonglass Evening',
    date: 57,
    stop: 'observatory',
    start: 1020,
    end: 1380,
    host: 'Auntie Ondo',
    game: 'pairs',
    target: 3,
    reward: 'Learn Moonleaf poached fruit.'
  },
  {
    id: 'watch',
    name: 'Beacon Watch',
    date: 71,
    stop: 'beacon',
    start: 1020,
    end: 1380,
    host: 'Pell and Tobi',
    game: 'signals',
    target: 3,
    reward: 'Learn Warm kelp rice.'
  },
  {
    id: 'lantern',
    name: 'Lantern Festival',
    date: 84,
    stop: 'harbor',
    start: 1020,
    end: 1500,
    host: 'Marisol and the night cook',
    reward: 'Light lanterns for this year’s milestones.'
  }
];
const MOON_EVENTS = [
  {
    id: 'market',
    name: 'Moon Market',
    moon: 4,
    stop: 'harbor',
    start: 1080,
    end: 1500,
    host: 'Ondo and the night cook',
    reward: 'Seasonal food and festival goods.'
  },
  {
    id: 'contest',
    name: 'New Moon Fishing Contest',
    moon: 0,
    stop: 'beacon',
    start: 360,
    end: 720,
    host: 'Old Pell',
    reward: 'Land a 600 g fish for the cabin trophy.'
  },
  {
    id: 'sharing',
    name: 'Sharing Moon',
    stop: 'harbor',
    start: 1080,
    end: 1320,
    host: 'The night cook',
    reward: 'Share a meal to learn Sharing broth.'
  }
];
const FEST_DAYS = SEASON_LEN * 4;
const FRIEND_BIRTHDAYS = { marisol: 4, pell: 18, mira: 29, tobi: 45, kiki: 55, bas: 55, ondo: 75 };
const FRIEND_KEEPSAKES = {
  marisol: 'shopledger',
  tobi: 'planeiron',
  pell: 'watchmug',
  mira: 'sanctuarytile',
  kiki: 'kiteframe',
  bas: 'fishstorybox',
  ondo: 'ondoatlas'
};
const FEST_RECIPES = [
  { event: 'flower', id: 'petalrice', name: 'Petal rice', need: { seawheat: 1, radish: 1 }, food: 38, sell: 40 },
  {
    event: 'glass',
    id: 'poachedfruit',
    name: 'Moonleaf poached fruit',
    need: { sweetpotato: 1, tea: 1 },
    food: 42,
    sell: 43
  },
  { event: 'watch', id: 'warmkelprice', name: 'Warm kelp rice', need: { riceball: 1, kelp: 1 }, food: 45, sell: 28 },
  {
    event: 'sharing',
    id: 'sharingbroth',
    name: 'Sharing broth',
    need: { kelp: 1, seacorn: 1, fillet: 1 },
    food: 47,
    sell: 48
  }
];
for (const recipe of FEST_RECIPES) {
  ITEMS[recipe.id] = { name: recipe.name, food: recipe.food, sell: recipe.sell };
  GIFTABLE.push(recipe.id);
}
ITEMS.nightFishingLamp = { name: 'Night fishing lamp', gear: true };
const FEST_FURNISHINGS = {
  petalmat: { name: 'Petal mat', type: 'rug', comfort: 2, eventPrice: 180, tint: '#d494aa' },
  beaconribbon: { name: 'Beacon ribbon', type: 'wall', comfort: 2, tint: '#d7a856' },
  catchtrophy: { name: 'Moon catch trophy', type: 'small', comfort: 3, tint: '#b4c9d9' },
  shopledger: { name: 'Harbor shift ledger', type: 'small', comfort: 3, tint: '#b27970' },
  planeiron: { name: 'First plane iron', type: 'wall', comfort: 3, tint: '#9da6a7' },
  watchmug: { name: 'Watch mug', type: 'small', comfort: 3, tint: '#7798b6' },
  sanctuarytile: { name: 'Sanctuary porch tile', type: 'wall', comfort: 3, tint: '#90b698' },
  kiteframe: { name: 'Practice kite frame', type: 'wall', comfort: 3, tint: '#cf835e' },
  fishstorybox: { name: 'Fish story box', type: 'small', comfort: 3, tint: '#819eaa' },
  ondoatlas: { name: 'Ondo’s small atlas', type: 'small', comfort: 3, tint: '#a98ab6' }
};
Object.assign(FURN, FEST_FURNISHINGS);
const FISH_LAMP_NEED = { scrap: 3, glass: 1 };
const FISH_LAMP_PRICE = 180;

function newFestivalState() {
  return {
    results: {},
    unique: {},
    learned: {},
    pets: {},
    lines: {},
    years: {},
    contest: null,
    lamp: false,
    ribbonWinter: false
  };
}
