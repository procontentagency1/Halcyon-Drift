'use strict';
/* Halcyon Drift · 03-legacy-data.js
   Alpha 0.4 data: crops, restoration jobs (REST), debris spots (DSL), cabin clutter (CLUT),
   and the starting garden and Kettle state.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= legacy (alpha 0.4): Grandpa Wren's Kettle, upkeep and the garden ================= */
const CROPS = {
  radish: { name: 'Bubble radish', seed: 15, days: 4, sell: 32, l: '#6fbf63', seasons: [0] },
  lettuce: { name: 'Kelp lettuce', seed: 30, days: 5, sell: 55, l: '#5ea85e', seasons: [0] },
  potato: { name: 'Tide potato', seed: 40, days: 6, sell: 68, l: '#6fae5a', seasons: [0], dbl: .25 },
  moonbean: { name: 'Moonbean', seed: 50, days: 9, sell: 24, l: '#5f9a6a', seasons: [0], regrow: 3 },
  cauli: { name: 'Coral cauliflower', seed: 70, days: 11, sell: 165, l: '#79b86a', seasons: [0] },
  pearlberry: { name: 'Pearlberry', seed: 90, days: 7, sell: 55, l: '#b083bd', seasons: [0], regrow: 4, rare: 1 },
  seapea: { name: 'Sea pea', seed: 36, days: 6, sell: 22, l: '#7da965', seasons: [0], regrow: 3 },
  misttulip: { name: 'Mist tulip', seed: 24, days: 5, sell: 48, l: '#be8ab9', seasons: [0] },
  sunmelon: { name: 'Sunmelon', seed: 65, days: 9, sell: 133, l: '#dfaa5c', seasons: [1] },
  brambleberry: { name: 'Bramble berry', seed: 48, days: 7, sell: 28, l: '#a96689', seasons: [1], regrow: 3 },
  glasstomato: { name: 'Glass tomato', seed: 42, days: 6, sell: 25, l: '#df806f', seasons: [1], regrow: 3 },
  emberpepper: { name: 'Ember pepper', seed: 46, days: 7, sell: 29, l: '#e0805c', seasons: [1], regrow: 3 },
  seacorn: { name: 'Sea corn', seed: 55, days: 8, sell: 30, l: '#d9ae5f', seasons: [1, 2], regrow: 3 },
  seawheat: { name: 'Sea wheat', seed: 20, days: 4, sell: 39, l: '#cfb872', seasons: [1, 2] },
  starflower: { name: 'Starflower', seed: 30, days: 6, sell: 60, l: '#eccd70', seasons: [1] },
  lanterngourd: { name: 'Lantern gourd', seed: 58, days: 8, sell: 113, l: '#e5a360', seasons: [1] },
  moonpumpkin: { name: 'Moon pumpkin', seed: 75, days: 10, sell: 158, l: '#d58c62', seasons: [2] },
  kelpberry: { name: 'Kelp berry', seed: 50, days: 7, sell: 28, l: '#798eb7', seasons: [2], regrow: 3 },
  duskgrape: { name: 'Dusk grape', seed: 55, days: 8, sell: 31, l: '#9980b2', seasons: [2], regrow: 3 },
  sweetpotato: { name: 'Sweet potato', seed: 39, days: 6, sell: 75, l: '#ad7554', seasons: [2] },
  redbeet: { name: 'Red beet', seed: 28, days: 5, sell: 55, l: '#bb6682', seasons: [2] },
  inkeggplant: { name: 'Ink eggplant', seed: 48, days: 7, sell: 36, l: '#805e99', seasons: [2], regrow: 4 },
  pearlartichoke: { name: 'Pearl artichoke', seed: 90, days: 10, sell: 188, l: '#a3a8bf', seasons: [2], rare: 1 },
  autumnshallot: { name: 'Autumn shallot', seed: 25, days: 4, sell: 50, l: '#d59379', seasons: [2] },
};
for (const [id, cr] of Object.entries(CROPS)) ITEMS[id] = { name: cr.name, sell: cr.sell, crop: 1 };
Object.assign(ITEMS, { shell: { name: 'Shells', sell: 5 }, moss: { name: 'Sea moss', sell: 2 }, guano: { name: 'Guano', sell: 1 } });
GIFTABLE.push('shell', ...Object.keys(CROPS));
NPCS.marisol.likes.push('radish', 'lettuce', 'shell'); NPCS.tobi.likes.push('cauli', 'potato'); NPCS.pell.likes.push('moonbean', 'radish');
UPG.scraper = { name: 'Scraper', lv: [{ name: "Grandpa's scraper" }, { name: 'Copper scraper', cost: 400, mat: { scrap: 2 }, desc: 'one more material from every spot' }, { name: 'Brass scraper', cost: 1200, mat: { glass: 2, scrap: 3 }, desc: 'one tap also clears the spots next to it' }] };
const SEASON_LEN = 21;
const seasonOf = d => Math.floor((d - 1) / SEASON_LEN) % 4;
const daysLeft = d => SEASON_LEN - (d - 1) % SEASON_LEN; // counting today

const KETTLE_RELEASED = false;
const ONE_KETTLE = KETTLE_RELEASED || new URLSearchParams(location.search).get('kettle') === '1';
const RAFT_X = ONE_KETTLE ? 768 : 628, RAFT_W = 190;
const REST = [
  { id: 'upper', name: 'Open up the galley', text: 'Pry the boards off the upper floor so you can cook again.', cost: 150, mat: { driftwood: 6 } },
  { id: 'engine', name: 'Patch the engine', text: 'No more coughing, and the Kettle can sail past the Shallows.', cost: 250, mat: { driftwood: 4, kelp: 3 } },
  { id: 'hull', name: 'Re-plank the hull', text: 'New planks and pitch, so the hull can be mended all the way to 100.', cost: 350, mat: { driftwood: 10 } },
  { id: 'mast', name: 'Rewire the mast lamps', text: 'The Kettle glows at night again.', cost: 200, mat: { scales: 4, glass: 1 } },
  ONE_KETTLE ? { id:'coil',name:'Greenhouse wicks',text:'Water six greenhouse beds at dawn.',cost:750,mat:{driftwood:8,coralstone:6} } : { id: 'coil', name: 'Roof sprinkler', text: 'Waters all four roof pots each morning.', cost: 320, mat: { driftwood: 2 } },
  { id: 'petCorner', name: 'Pet Corner', text: 'Build a cozy berth for a third pet.', cost: 450, mat: { driftwood: 8, kelp: 3 } }];
if (ONE_KETTLE) REST.push({ id:'pump', name:'Pump out the hold', text:'Drain the passage and fit one dry bay.', cost:360, mat:{driftwood:6,scrap:2} });
// spots on the Kettle where things grow overnight (boat-local coordinates)
const DSL = [{ x: -92, y: -3, k: 'hull' }, { x: -56, y: -2, k: 'hull' }, { x: -20, y: -2, k: 'hull' }, { x: 16, y: -2, k: 'hull' }, { x: 52, y: -3, k: 'hull' }, { x: 88, y: -4, k: 'hull' },
  { x: -74, y: -29, k: 'deck' }, { x: -34, y: -29, k: 'deck' }, { x: 28, y: -29, k: 'deck' },
  { x: -98, y: -88, k: 'roof' }, { x: 32, y: -88, k: 'roof' }, { x: -24, y: -138, k: 'roof' }, { x: 132, y: -9, k: 'bow' }];
// Keep the saved spot indices and scraper yields across both silhouettes.
if (ONE_KETTLE) [[-112,-9],[-72,-9],[-34,-9],[29,-9],[66,-9],[105,-9],[-92,-29],[-33,-29],[46,-29],[-86,-119],[83,-119],[-29,-119],[145,-20]].forEach(([x,y],i)=>Object.assign(DSL[i],{x,y}));
const DTY = { hull: ['barn'], deck: ['moss', 'moss', 'drift'], roof: ['guano', 'guano', 'moss'], bow: ['drift'] };
const DYIELD = { barn: 'shell', moss: 'moss', guano: 'guano', drift: 'driftwood' };
// Grandpa's junk in the cabin on day one (floor 0, x position)
// x is boat-local. Keep clutter away from the deck's far right end, which sits under the action button on
// small phones. end: 1 means nothing lies between it and the end of the deck, so standing there counts as next to it.
const CLUT = [{ x: -80, k: 'crate' }, { x: -52, k: 'dust' }, { x: 8, k: 'bed' }, { x: 30, k: 'web' }, { x: 90, k: 'net', end: 1 }];
function newGarden(restored) {
  const raft = []; for (let i = 0; i < 24; i++) raft.push(i < 6 ? { st: 'empty' } : { st: 'cov', cov: i % 3 === 1 ? 'drift' : 'barn' });
  return { pots: (ONE_KETTLE && !restored ? [0,1,2,3,4,5] : [0,1,2,3]).map(() => ({ st: restored ? 'empty' : 'dead' })), raft, ver: 0, sel: 'radish', useG: 0, useM: 0 };
}
function newLeg(restored) {
  return restored ? { tarp: 1, clutter: [], rest: { upper: 1, engine: 1, hull: 1, mast: 1 }, pend: null, patched: 0, planted: 1, watered: 1, met: 1 }
    : { tarp: 0, clutter: [0, 1, 2, 3, 4], rest: { upper: 0, engine: 0, hull: 0, mast: 0 }, pend: null, patched: 0, planted: 0, watered: 0, met: 0 };
}
const MARISOL_MEET = [['Marisol', "Ahoy there! You must be... oh. You're Wren's grandchild, aren't you? You have his eyes."],
  ['Marisol', "I'm Marisol. I run the shop. Your grandpa sat on my stool every single morning for thirty years."],
  ['Marisol', "The Kettle's been under that tarp since he passed. She's a mess, but she floats. Mostly."],
  ['Marisol', ONE_KETTLE ? 'Ten bubble radish seeds and his old scraper. Wren knew that glass would need a scrub.' : 'He left these with me for you: bubble radish seeds for his roof pots, and his old scraper.'],
  ['You', "Thank you. I'll take good care of her."],
  ['Marisol', ONE_KETTLE ? 'Lift the tarp. Try the greenhouse on the left. His bed’s upstairs when you’re tired.' : 'Pull off the tarp, sweep out the cabin and get some sleep. Tomorrow the harbor can show you the rest.']];

const KETTLE_ROOMS = ['Porch','Galley','Greenhouse','Pet Corner',"Grandpa's cabin",'Bedroom','Workshop','Aquarium','Storage',null,'Sea bedroom'];
const KETTLE_FRAMES = ['Upper left','Upper right','Deck left','Deck right','Bow','Stern','Hold left','Hold right','Outer hold'];
const REPAIR_PLANS = { teatable:{driftwood:6,scrap:2}, clock:{scrap:3,glass:1}, chart:{scales:3,glass:2}, armchair:{driftwood:8,moss:6} };
if (ONE_KETTLE) REST.push(
  {id:'secondBay', name:'Second hold bay', text:'Dry the other side and swap hold rooms.',cost:480,mat:{driftwood:8,glass:2},growth:true},
  {id:'firstEnd',name:'First extension',text:'Add a room and unlock room swaps and accents.',cost:950,mat:{driftwood:12,scrap:4},growth:true,nights:2},
  {id:'otherEnd',name:'Other extension',text:'Choose a roof and chimney for your new silhouette.',cost:1550,mat:{driftwood:18,scrap:6,glass:2},growth:true,nights:2},
  {id:'thirdBay',name:'Third hold bay',text:'Sleep beside the passing fish.',cost:780,mat:{driftwood:10,scrap:4},growth:true,nights:2}
);
