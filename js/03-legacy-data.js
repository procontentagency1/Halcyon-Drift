'use strict';
/* Halcyon Drift · 03-legacy-data.js
   Alpha 0.4 data: crops, restoration jobs (REST), debris spots (DSL), cabin clutter (CLUT),
   and the starting garden and Kettle state.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= legacy (alpha 0.4): Grandpa Wren's Kettle, upkeep and the garden ================= */
const CROPS = {
  radish: { name: 'Bubble radish', seed: 15, days: 4, sell: 32, l: '#6fbf63' },
  lettuce: { name: 'Kelp lettuce', seed: 30, days: 5, sell: 55, l: '#5ea85e' },
  potato: { name: 'Tide potato', seed: 40, days: 6, sell: 68, l: '#6fae5a', dbl: .25 },
  moonbean: { name: 'Moonbean', seed: 50, days: 9, regrow: 3, sell: 24, l: '#5f9a6a' },
  cauli: { name: 'Coral cauliflower', seed: 70, days: 11, sell: 165, l: '#79b86a' }};
for (const [id, cr] of Object.entries(CROPS)) ITEMS[id] = { name: cr.name, sell: cr.sell, crop: 1 };
Object.assign(ITEMS, { shell: { name: 'Shells', sell: 5 }, moss: { name: 'Sea moss', sell: 2 }, guano: { name: 'Guano', sell: 1 } });
GIFTABLE.push('shell', ...Object.keys(CROPS));
NPCS.marisol.likes.push('radish', 'lettuce', 'shell'); NPCS.tobi.likes.push('cauli', 'potato'); NPCS.pell.likes.push('moonbean', 'radish');
UPG.scraper = { name: 'Scraper', lv: [{ name: "Grandpa's scraper" }, { name: 'Copper scraper', cost: 400, mat: { scrap: 2 }, desc: 'one more material from every spot' }, { name: 'Brass scraper', cost: 1200, mat: { glass: 2, scrap: 3 }, desc: 'one tap also clears the spots next to it' }] };
const SEASON_LEN = 21;
const seasonOf = d => Math.floor((d - 1) / SEASON_LEN) % 4;
const daysLeft = d => SEASON_LEN - (d - 1) % SEASON_LEN; // counting today
const RAFT_X = 628, RAFT_W = 190;
const REST = [
  { id: 'upper', name: 'Open up the galley', text: 'Pry the boards off the upper floor so you can cook again.', cost: 150, mat: { driftwood: 6 } },
  { id: 'engine', name: 'Patch the engine', text: 'No more coughing, and the Kettle can sail past the Shallows.', cost: 250, mat: { driftwood: 4, kelp: 3 } },
  { id: 'hull', name: 'Re-plank the hull', text: 'New planks and pitch, so the hull can be mended all the way to 100.', cost: 350, mat: { driftwood: 10 } },
  { id: 'mast', name: 'Rewire the mast lamps', text: 'The Kettle glows at night again.', cost: 200, mat: { scales: 4, glass: 1 } },
  { id: 'coil', name: 'Roof sprinkler', text: 'Waters all four roof pots each morning.', cost: 320, mat: { driftwood: 2 } },
  { id: 'petCorner', name: 'Pet Corner', text: 'Build a cozy berth for a third pet.', cost: 450, mat: { driftwood: 8, kelp: 3 } }];
// spots on the Kettle where things grow overnight (boat-local coordinates)
const DSL = [{ x: -92, y: -3, k: 'hull' }, { x: -56, y: -2, k: 'hull' }, { x: -20, y: -2, k: 'hull' }, { x: 16, y: -2, k: 'hull' }, { x: 52, y: -3, k: 'hull' }, { x: 88, y: -4, k: 'hull' },
  { x: -74, y: -29, k: 'deck' }, { x: -34, y: -29, k: 'deck' }, { x: 28, y: -29, k: 'deck' },
  { x: -98, y: -88, k: 'roof' }, { x: 32, y: -88, k: 'roof' }, { x: -24, y: -138, k: 'roof' }, { x: 132, y: -9, k: 'bow' }];
const DTY = { hull: ['barn'], deck: ['moss', 'moss', 'drift'], roof: ['guano', 'guano', 'moss'], bow: ['drift'] };
const DYIELD = { barn: 'shell', moss: 'moss', guano: 'guano', drift: 'driftwood' };
// Grandpa's junk in the cabin on day one (floor 0, x position)
// x is boat-local. Keep clutter away from the deck's far right end, which sits under the action button on
// small phones. end: 1 means nothing lies between it and the end of the deck, so standing there counts as next to it.
const CLUT = [{ x: -80, k: 'crate' }, { x: -52, k: 'dust' }, { x: 8, k: 'bed' }, { x: 30, k: 'web' }, { x: 90, k: 'net', end: 1 }];
function newGarden(restored) {
  const raft = []; for (let i = 0; i < 24; i++) raft.push(i < 6 ? { st: 'empty' } : { st: 'cov', cov: i % 3 === 1 ? 'drift' : 'barn' });
  return { pots: [0, 1, 2, 3].map(() => ({ st: restored ? 'empty' : 'dead' })), raft, ver: 0, sel: 'radish', useG: 0, useM: 0 };
}
function newLeg(restored) {
  return restored ? { tarp: 1, clutter: [], rest: { upper: 1, engine: 1, hull: 1, mast: 1 }, pend: null, patched: 0, planted: 1, watered: 1, met: 1 }
    : { tarp: 0, clutter: [0, 1, 2, 3, 4], rest: { upper: 0, engine: 0, hull: 0, mast: 0 }, pend: null, patched: 0, planted: 0, watered: 0, met: 0 };
}
const MARISOL_MEET = [['Marisol', "Ahoy there! You must be... oh. You're Wren's grandchild, aren't you? You have his eyes."],
  ['Marisol', "I'm Marisol. I run the shop. Your grandpa sat on my stool every single morning for thirty years."],
  ['Marisol', "The Kettle's been under that tarp since he passed. She's a mess, but she floats. Mostly."],
  ['Marisol', 'He left these with me for you: bubble radish seeds for his roof pots, and his old scraper.'],
  ['You', "Thank you. I'll take good care of her."],
  ['Marisol', 'Pull off the tarp, sweep out the cabin and get some sleep. Tomorrow the harbor can show you the rest.']];
