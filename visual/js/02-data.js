'use strict';
/* Halcyon Drift · 02-data.js
   Game data: world size and zones, fish, items, furniture, wallpaper, cabin layout, upgrades,
   recipes, goals, logbook notes, seasons, docks, people (NPCS), skills.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= constants & data ================= */
const VH0 = 360, HZ = 196, WL = 252, WORLD = 6400, HARBOR_X = 430;
const ZONES = [
  { name: 'Lantern Shallows', x0: 0, x1: 2200, sub: 'Home waters' },
  { name: 'Coral Mesas', x0: 2200, x1: 4300, sub: 'Warm lagoons and pink stone' },
  { name: 'Moonglass Flats', x0: 4300, x1: WORLD, sub: 'The glass blooms at night' }];
const PHASES = ['New moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full moon', 'Waning gibbous', 'Last quarter'];
const LIT = [0.06, 0.28, 0.5, 0.76, 1, 0.76, 0.5];

// easy: 1 marks a common fish (under 75 coins): a longer bite and a line that never snaps (0.6.2)
const FISH = [
  { id: 'glassfin', name: 'Glassfin', zones: [0, 1, 2], d: [0, 22], time: 'any', price: 12, easy: 1, w: 10, size: [8, 16], pull: .7, shape: 'slim', c: ['#e2fcff', '#7fd6ee', '#3d9fc0'] },
  { id: 'puffcod', name: 'Puffcod', zones: [0], d: [6, 32], time: 'day', price: 24, easy: 1, w: 8, size: [18, 34], pull: 1, shape: 'round', c: ['#ffeeb4', '#f5b04a', '#c97a2a'] },
  { id: 'ribbon', name: 'Ribbon minnow', zones: [0], d: [0, 16], time: 'twilight', price: 22, easy: 1, w: 6, size: [10, 18], pull: .9, shape: 'slim', c: ['#ffe3f1', '#f59ac8', '#c25a95'] },
  { id: 'mossback', name: 'Mossback', zones: [0, 1], d: [14, 42], time: 'any', price: 34, easy: 1, w: 5, size: [24, 40], pull: 1.15, shape: 'round', c: ['#e0f4bc', '#7cb85a', '#4a7f3a'] },
  { id: 'lanterneel', name: 'Lantern eel', zones: [0, 1], d: [28, 70], time: 'night', price: 62, easy: 1, w: 5, size: [40, 80], pull: 1.3, shape: 'eel', c: ['#c4d4ff', '#5262b0', '#2a3070'], glow: '#ffe48a' },
  { id: 'wrasse', name: 'Coral wrasse', zones: [1], d: [8, 32], time: 'day', price: 46, easy: 1, w: 7, size: [16, 28], pull: 1.1, shape: 'slim', c: ['#ffdccf', '#f08a6c', '#3fb8b0'], stripes: 1 },
  { id: 'sunsnapper', name: 'Sunsnapper', zones: [1, 2], d: [4, 26], time: 'twilight', price: 88, w: 4, size: [22, 38], pull: 1.35, shape: 'round', c: ['#fff2b8', '#ffb340', '#e0602a'] },
  { id: 'velvetray', name: 'Velvet ray', zones: [1], d: [26, 62], time: 'any', price: 125, w: 3, size: [50, 90], pull: 1.5, shape: 'ray', c: ['#ebdcff', '#8a6ad0', '#4e3a96'] },
  { id: 'prismsmelt', name: 'Prism smelt', zones: [2], d: [8, 40], time: 'day', price: 70, easy: 1, w: 6, size: [12, 22], pull: 1.05, shape: 'slim', c: ['#f4fbff', '#a6e6ff', '#c79cf0'], stripes: 1 },
  { id: 'moonbream', name: 'Moonscale bream', zones: [2], d: [18, 56], time: 'night', price: 140, w: 5, size: [28, 44], pull: 1.45, shape: 'round', c: ['#f6fbff', '#bccff2', '#6a7fc0'], glow: '#d8f6ff' },
  { id: 'glassjelly', name: 'Glass jelly', zones: [2], d: [40, 96], time: 'night', price: 175, w: 3, size: [20, 36], pull: 1.2, shape: 'jelly', c: ['#ffe9f7', '#f5a6d8', '#c070b0'], glow: '#ffc6ec' },
  { id: 'starback', name: 'Starback tuna', zones: [2], d: [50, 112], time: 'any', price: 260, w: 2.2, size: [70, 120], pull: 1.8, shape: 'tuna', c: ['#d4e3ff', '#3a4f9a', '#1c2660'] },
  { id: 'amadaughter', name: "Ama's Daughter", zones: [2], d: [92, 132], time: 'fullnight', price: 1500, w: 1.4, size: [140, 190], pull: 2.1, shape: 'tuna', c: ['#ffffff', '#c4f0fa', '#7fb8d8'], glow: '#e8fbff', legend: 1 }];
const FM = Object.fromEntries(FISH.map(f => [f.id, f]));
// Running costs (0.6.3.2): sailing should cost far less than a catch earns. Fuel: 1 unit per FUEL_DIST
// world units (about 0.46 a second on the first engine), refilled at FUEL_PRICE coins a unit; the tank is
// topped up free each morning for the first FREE_FUEL_DAYS days. The hull wears 1 point per HULL_DIST.
// With an empty tank the Kettle can still crawl at CRAWL_SPEED (0.6.3.3), or call a free tow.
const CRAWL_SPEED = 30;
const FUEL_DIST = 200, FUEL_PRICE = 0.8, FREE_FUEL_DAYS = 7, HULL_DIST = 1560;
const LOVES = ['sunsnapper', 'moonbream', 'wrasse'];

const ITEMS = {
  driftwood: { name: 'Driftwood', sell: 4, fallback: 12 }, kelp: { name: 'Kelp', sell: 3, fallback: 9 }, scrap: { name: 'Scrap metal', sell: 10, fallback: 30 },
  glass: { name: 'Sea glass', sell: 18 }, scales: { name: 'Fish scales', sell: 2 },
  fillet: { name: 'Raw fillet', sell: 6, food: 8 }, grilled: { name: 'Grilled fillet', sell: 18, food: 28 },
  soup: { name: 'Kelp soup', sell: 30, food: 50 }, riceball: { name: 'Rice ball', sell: 10, food: 30, buy: 30 },
  tea: { name: 'Moonleaf tea', sell: 4, food: 15, buy: 12 }, bait: { name: 'Glow bait', sell: 2, buy: 25, pack: 5 }};
const FURN = {
  bench: { name: 'Driftwood bench', type: 'big', comfort: 3 },
  sofa: { name: 'Puff sofa', type: 'big', comfort: 7, price: 420 },
  armchair: { name: 'Moss armchair', type: 'big', comfort: 5, price: 280 },
  teatable: { name: 'Tea table', type: 'small', comfort: 3, price: 180 },
  lamp: { name: 'Scale lamp', type: 'small', comfort: 4, craft: { scales: 4, driftwood: 2 }, light: 1 },
  tank: { name: 'Glass tank', type: 'small', comfort: 8, craft: { glass: 3, scrap: 2 } },
  fern: { name: 'Fern pot', type: 'plant', comfort: 2, price: 70 },
  glowplant: { name: 'Glowbulb plant', type: 'plant', comfort: 4, craft: { glass: 1, kelp: 3 }, light: 1 },
  clock: { name: 'Brass clock', type: 'wall', comfort: 2, price: 120 },
  painting: { name: 'Moon painting', type: 'wall', comfort: 4, price: 240 },
  chart: { name: 'Star chart', type: 'wall', comfort: 3, price: 200 },
  trophy: { name: 'Fish trophy', type: 'wall', comfort: 6, craft: { rare: 1, driftwood: 3 } },
  kelprug: { name: 'Kelp rug', type: 'rug', comfort: 3, craft: { kelp: 5 } },
  ondolantern: { name: 'Stormglass lantern', type: 'wall', comfort: 4 },
  bluesticker: { name: 'Blue Fish sticker', type: 'wall', comfort: 1 },
  starsticker: { name: 'Hidden Star sticker', type: 'wall', comfort: 1 },
  buoyprint: { name: 'Regatta print', type: 'wall', comfort: 3 },
  coralrug: { name: 'Coral rug', type: 'rug', comfort: 5, price: 300 }};
const WALLS = {
  pine: { name: 'Pine boards', comfort: 0, a: '#c48e5e', b: '#ad774a', kind: 'boards' },
  moss: { name: 'Moss weave', comfort: 0, a: '#739e4c', b: '#8cba5c', kind: 'dots' },
  lilac: { name: 'Lilac stripes', comfort: 2, price: 260, a: '#cdbaf0', b: '#b9a3e6', kind: 'stripes' },
  foam: { name: 'Sea-foam waves', comfort: 2, price: 320, a: '#bfe9e4', b: '#93d3cc', kind: 'waves' },
  blush: { name: 'Coral blush', comfort: 2, price: 280, a: '#f6c6b6', b: '#eaa592', kind: 'dots' },
  stars: { name: 'Starry night', comfort: 3, price: 520, a: '#2d3172', b: '#ffe7a0', kind: 'stars' }};
const SLOTS = [
  { id: 'l_rug', type: 'rug', room: 'living', x: -58, y: -27 },
  { id: 'l_big', type: 'big', room: 'living', x: -62, y: -28 },
  { id: 'l_wall1', type: 'wall', room: 'living', x: -82, y: -60 },
  { id: 'l_wall2', type: 'wall', room: 'living', x: -44, y: -62 },
  { id: 'l_small', type: 'small', room: 'living', x: -31, y: -28 },
  { id: 'l_plant', type: 'plant', room: 'living', x: -93, y: -28 },
  { id: 'b_wall', type: 'wall', room: 'bed', x: 20, y: -64 },
  { id: 'b_small', type: 'small', room: 'bed', x: 33, y: -28 },
  { id: 'u_wall', type: 'wall', room: 'upper', x: -50, y: -114 },
  { id: 'u_small', type: 'small', room: 'upper', x: -50, y: -88 },
  { id: 'u_plant', type: 'plant', room: 'upper', x: 8, y: -88 }];
const ROOMS = { living: { x: -100, y: -84, w: 80, h: 56, name: 'Living room' }, bed: { x: -20, y: -84, w: 60, h: 56, name: 'Bedroom' }, upper: { x: -88, y: -132, w: 106, h: 44, name: 'Galley' }};
const INTER = [{ id: 'bed', f: 0, x: 8, label: 'Sleep' }, { id: 'stove', f: 1, x: -72, label: 'Cook' }, { id: 'bench', f: 0, x: 66, label: 'Craft' }, { id: 'ladder', f: 0, x: -16, label: 'Climb' }, { id: 'ladder', f: 1, x: -16, label: 'Climb' }];
const FLOORS = [{ y: -28, x0: -94, x1: 118 }, { y: -88, x0: -82, x1: 12 }];
const UPG = {
  rod: { name: 'Fishing rod', lv: [{ name: 'Old rod', depth: 45, pow: 1 }, { name: 'Reinforced rod', depth: 85, pow: 1.15, cost: 800, mat: {} }, { name: 'Deepline rod', depth: 140, pow: 1.3, cost: 2400, mat: { glass: 4 } }] },
  hold: { name: 'Fish hold', lv: [{ name: 'Small hold', cap: 10 }, { name: 'Wide hold', cap: 16, cost: 900, mat: { driftwood: 6 } }, { name: 'Grand hold', cap: 24, cost: 2000, mat: { scrap: 4 } }] },
  engine: { name: 'Engine', lv: [{ name: 'Sputter engine', spd: 1, eff: 1 }, { name: 'Tidal engine', spd: 1.35, eff: .7, cost: 1500, mat: { scrap: 4 } }] }};
const RECIPES_CRAFT = ['lamp', 'kelprug', 'glowplant', 'tank', 'trophy'];
ITEMS.broth = { name: 'Shallows broth', food: 34, sell: 14 };
const RECIPES_COOK = [{ id: 'grilled', need: { fillet: 1 } }, { id: 'soup', need: { fillet: 1, kelp: 2 } }, { id: 'tea', need: { kelp: 1 } }, { id: 'broth', need: { kelp: 2 } }];
const GOALS = [
  { id: 'cast', text: 'Cast a line from the Kettle', coins: 20 },
  { id: 'firstfish', text: 'Catch your first fish', coins: 50 },
  { id: 'pell', text: 'Meet Old Pell at Beacon One', coins: 50 },
  { id: 'sell5', text: "Sell 5 fish at Marisol's shop", bait: 5 },
  { id: 'decor', text: 'Place furniture in the cabin', coins: 60 },
  { id: 'cook', text: 'Cook a meal on the galley stove', coins: 40 },
  { id: 'friend3', text: 'Reach 3 hearts with a friend', coins: 150 },
  { id: 'beacon1', text: 'Relight Beacon One', coins: 500 },
  { id: 'mesas', text: 'Sail east to Coral Mesas', coins: 100 },
  { id: 'fish5', text: 'Reach Fishing level 5', coins: 200 },
  { id: 'night', text: 'Catch a fish after 8 PM', coins: 100 },
  { id: 'rod2', text: "Buy Tobi's reinforced rod", coins: 150 },
  { id: 'flats', text: 'Reach Moonglass Flats', coins: 150 },
  { id: 'homey', text: 'Make the Kettle Homey (20 comfort)', coins: 200 },
  { id: 'species8', text: 'Log 8 different species', coins: 300 },
  { id: 'legend', text: "Catch Ama's Daughter under a full moon", coins: 2000 }];
const NOTES = [
  'Day one of the logbook. The Kettle leaks from the stern, but she floats, and she is mine.',
  'The beacons used to hum. You could hear them from the harbor on still nights. Now only the gulls.',
  "Marisol's coffee is terrible and I would cross the whole sea for it.",
  'Saw the Tidefolk again near the Mesas. They sang until the water glowed. I did not dare row closer.',
  'Ama is close this year. Old Pell says the Long Tide will be a big one.',
  'Something huge sang under the Flats tonight. If the old stories are true, the Wayfins are coming home.',
  'Whoever reads this: take care of her. Patch the stern, feed Pip, and leave the lantern on.'];
const TALK = [
  ["Wren's boat! I'd know that stripe anywhere. Bring me fish and I'll keep the coffee warm.", 'Tobi says the stern still creaks. He says that about everything.'],
  ['Pip waved a claw at me this morning. I think that crab likes you.', 'Sunsnappers show up at dawn and dusk out by the Mesas. I love them grilled.'],
  ['Wren used to say the sea gives back what you give it. He mostly meant fish guts.', 'The glass out on the Flats only glows at night. Bring a lamp and a strong rod.'],
  ["Old Pell swears he saw a light out past the Flats under the last full moon. Ama's Daughter, he says.", "You've made that boat feel like a home again. He'd be proud."]];

/* ================= story, friends, beacons, skills ================= */
const SEASONS = ['Spring', 'Summer', 'Autumn', 'Winter'];
const BEACON_X = 1900;
const LAGOON_X = 3600, MIRA_HOUSE_X = LAGOON_X + 167;
const DOCKS = [{ id: 'harbor', x: HARBOR_X + 40 }, { id: 'beacon', x: BEACON_X + 40 }];
const ROUTE1 = [HARBOR_X + 150, BEACON_X - 60];
const GIFTABLE = ['driftwood', 'kelp', 'scrap', 'glass', 'scales', 'fillet', 'grilled', 'soup', 'riceball', 'tea'];
const NPCS = {
  marisol: { name: 'Marisol', role: "Runs the shop at Lantern Harbor. Wren's oldest friend.", loves: ['sunsnapper', 'moonbream', 'wrasse'], likes: ['glassfin', 'puffcod', 'ribbon', 'tea', 'grilled'], hates: ['scrap', 'scales'],
    perks: { 3: 'Pays 10% more for every fish', 6: "Gives you Wren's moon painting" }, look: { kit: 1, id: 'marisol', ph: 1.3, h: 'medium', b: 'round', age: 'adult', skin: '#d9a27a', hair: '#3a2626', hairStyle: 'bunscarf', hat: '#f5c6e7', cloth: 'skirt', c1: '#f3e3c6', c2: '#3fa8a0', skirt: '#7a5a86', sleeve: 'long', prop: 'pot', idle: 'pour' },
    lines: [["Wren's boat! I'd know that stripe anywhere. Bring me fish and I'll keep the coffee warm.", 'Tobi says the stern still creaks. He says that about everything.'],
      ['Pip waved a claw at me this morning. I think that crab likes you.', 'Sunsnappers show up at dawn and dusk out by the Mesas. I love them grilled.'],
      ['Wren used to say the sea gives back what you give it. He mostly meant fish guts.', 'The glass out on the Flats only glows at night. Bring a strong rod.'],
      ["You've made that boat feel like a home again. He'd be proud.", 'Save me the first lantern at the festival, would you?']],
    events: { 2: [['Marisol', 'Close the door, would you? The wind gets into the coffee.'], ['Marisol', 'Wren used to sit right on that stool. Every morning, same stool, same terrible joke about the weather.'], ['Marisol', 'When the beacons went dark he was the only one from the harbor who kept sailing out. Everyone else just... stopped visiting.'], ['Marisol', "It's nice to have someone on that stool again."]],
      4: [['Marisol', 'I found this in the back. A festival poster, forty years old.'], ['Marisol', 'Seven towns, all their lanterns on the water at once. I was nine. I thought the sea was on fire.'], ['Marisol', "If Pell's beacon ever shines again... maybe we could have a little festival. Just the harbor, to start."], ['You', "I'd like that."]] } },
  tobi: { name: 'Tobi', role: 'Shipwright. Gruff, fair, and secretly soft.', loves: ['scrap', 'glass'], likes: ['driftwood', 'grilled', 'riceball', 'mossback'], hates: ['kelp', 'tea'],
    perks: { 3: 'Upgrades and repairs cost 20% less', 6: 'Hull repairs are free' }, look: { kit: 1, id: 'tobi', ph: 2.6, h: 'tall', b: 'broad', age: 'adult', skin: '#c98a5e', hair: '#2a2430', hairStyle: 'capbeard', beard: '#2a2430', hat: '#c95b45', cloth: 'overalls', c1: '#6a6f86', c2: '#b0603a', pants: '#b0603a', legs: 'rolled', sleeve: 'short', prop: 'hammer', idle: 'tap' },
    lines: [["Hm. Wren's boat. Don't scratch her.", "Bring scrap if you want better parts. Coin alone doesn't build anything."],
      ['The stern still creaks. I can hear it from here.', 'A good hull is quiet. Yours talks too much.'],
      ["You keep her cleaner than Wren did. Don't tell him I said that.", "I built the Kettle's first engine. Ugly thing. Ran for thirty years."],
      ["When the routes were lit I had six boats a week on that slipway. Now it's you. You're enough.", "Bring me sea glass and I'll make you something that sings."]],
    events: { 2: [['Tobi', 'You want to know why I stopped sailing.'], ['Tobi', 'The night the beacons went out I was halfway to Coralcourt. No light. No current. I drifted for three days.'], ['Tobi', 'Wren found me. Towed me home with that same rattling Kettle.'], ['Tobi', 'So. I fix her boat. That is how it is.']],
      4: [['Tobi', 'Here. A star chart. I used it on the old routes.'], ['Tobi', "Hang it in the Kettle. It is not a gift. It is... navigation equipment."], ['You', 'Thank you, Tobi.'], ['Tobi', 'Hm.']] } },
  pell: { name: 'Old Pell', role: "Keeper of Beacon One. Wren's partner in stubbornness.", loves: ['tea', 'soup', 'lanterneel'], likes: ['glassfin', 'mossback', 'grilled', 'riceball', 'puffcod'], hates: ['scrap', 'glass'],
    perks: { 3: 'Tows you home for free, and nothing spoils', 6: 'Gives you 5 glow bait and a Glowbulb plant' }, look: { kit: 1, id: 'pell', ph: 0.7, h: 'medium', b: 'slim', age: 'elder', skin: '#e8b892', hair: '#e6e2ec', hairStyle: 'elderwhite', beard: '#f1eef4', brow: '#d8d4e0', cloth: 'coat', c1: '#34467a', c2: '#c9a24a', pants: '#5a4a3e', sleeve: 'long', prop: 'lantern', idle: 'lift' },
    lines: [['Mind the third plank. And the fifth.', "Wren talked about you, you know. Said his grandchild would come."],
      ["Puffcod bite in daylight, ribbons at dawn and dusk. The sea keeps a schedule, even if I don't.", 'Tea? No? More for me.'],
      ['On still nights you could hear the beacon hum from the harbor. Like a kettle about to boil.', 'Ama looks close tonight. She always did like to watch.'],
      ['Seven beacons. Seven towns. And one stubborn old man who never left his post.', 'Thank you for coming out here. It gets quiet.']],
    events: { 2: [['Old Pell', 'Sit a moment. Look there, past the Flats.'], ['Old Pell', 'Some nights something huge sings out there. Wren called them Wayfins.'], ['Old Pell', 'He thought the beacons scared them off. I thought he was mad.'], ['Old Pell', 'Lately I am less sure.']],
      4: [['Old Pell', 'Wren left this with me. Said to give it to whoever kept the Kettle afloat a while.'], ['Old Pell', 'A page of his logbook. Go on, read it later. I already know what it says.']] } }};
const PELL_MEET = [['Old Pell', "Well now. That stripe, that rattle... the Kettle! You must be Wren's grandchild."], ['Old Pell', "I'm Pell. I keep Beacon One. Forty years I've kept her blinking. Barely."],
  ['Old Pell', 'Wren and I swore we would light it again, so the harbor could see the other towns and the Lantern Festival could come back.'], ['Old Pell', "The stair is rotten, the lamp is dry, and I'm too stiff to fish. But you're not."],
  ['Old Pell', "Bring what's on this list and we'll light her together. No hurry. The sea has waited this long."]];
const PELL_LIGHT = [['Old Pell', 'Steady now. Strike it. Gently.'], ['Old Pell', '...'], ['Old Pell', 'Ha! Forty years! Look at her shine!'], ['Old Pell', 'Look at the water. The route is waking up. Ride it home and you will feel it.'], ['Old Pell', 'Wren would have cried. I am not crying. It is the wind.']];
const BEACON1 = [
  { id: 'catch', name: 'A shallows catch', text: 'Fish from the home waters, morning to dusk.', need: [{ k: 'fish', id: 'glassfin', n: 2 }, { k: 'fish', id: 'puffcod', n: 1 }, { k: 'fish', id: 'ribbon', n: 1 }] },
  { id: 'stair', name: 'Wood for the stair', text: 'The tower stair rotted through. Driftwood planks and kelp rope will do.', need: [{ k: 'item', id: 'driftwood', n: 6 }, { k: 'item', id: 'kelp', n: 4 }] },
  { id: 'oil', name: 'Lamp oil and a hot meal', text: 'Oil for the great lamp, and soup, because Pell forgets to eat.', need: [{ k: 'coins', n: 300 }, { k: 'item', id: 'soup', n: 1 }] }];
// Pacing (0.5): like other farming games, the first levels come fast and later ones slow down.
// XPT[l] is the total XP needed to reach skill level l; FR_AT[h] is the friendship points needed for h hearts.
// A day of steady fishing gives about 250 XP, so level 5 comes around day 5 and level 10 after about two seasons.
const XPT = [0, 0, 100, 300, 650, 1150, 1900, 3000, 4600, 6900, 10000];
const FR_AT = [0, 30, 70, 120, 180, 250, 340, 450, 580, 730, 900];
// what friends give: a chat once a day, a gift up to once a day and twice a week
const FR_GAIN = { chat: 10, love: 40, like: 20, meh: 8, hate: -10, request: 25, gifts: 2 };
const SKILLS = {
  fishing: { name: 'Fishing', each: '+6% time to hook, +3% reel power, 3% less line strain', p5: 'Steady line: the line holds much longer when it glows red', p8: 'Keen eye: 15% chance a catch gains a star' },
  sailing: { name: 'Sailing', each: '+2% speed, 4% less fuel and hull wear', p5: 'Long reach: scoop up floating things from farther away', p8: 'Route rider: Lantern Routes carry you even faster' }};
