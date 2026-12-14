'use strict';
/* Halcyon Drift · Seasonal economy data and shared inventory rules. */

const cropInSeason = (id, day) => !!CROPS[id]?.seasons.includes(seasonOf(day));
const yearDishes = [
  ['springslaw', 'Spring slaw', ['radish', 'lettuce'], 'kelp', 26, 34],
  ['deckstew', 'Deckhand’s stew', ['potato', 'moonbean'], 'fillet', 44, 44],
  ['gardenfritter', 'Garden fritter', ['cauli', 'seapea'], 'kelp', 38, 42],
  ['pearltea', 'Pearl tea', ['pearlberry', 'misttulip'], 'kelp', 28, 40],
  ['sunmeloncup', 'Sunmelon cup', ['sunmelon', 'brambleberry'], 'kelp', 32, 48],
  ['emberskillet', 'Ember skillet', ['glasstomato', 'emberpepper'], 'fillet', 46, 48],
  ['griddlecake', 'Griddle cake', ['seacorn', 'seawheat'], 'kelp', 34, 44],
  ['lanternbroth', 'Lantern broth', ['starflower', 'lanterngourd'], 'kelp', 41, 55],
  ['moonroast', 'Moon roast', ['moonpumpkin', 'kelpberry'], 'fillet', 48, 51],
  ['dockbake', 'Dockside bake', ['duskgrape', 'sweetpotato'], 'kelp', 45, 57],
  ['autumnskillet', 'Autumn skillet', ['redbeet', 'inkeggplant'], 'fillet', 42, 48],
  ['shallotsoup', 'Shallot soup', ['pearlartichoke', 'autumnshallot'], 'kelp', 43, 54]
];
for (const [id, name, , , food, sell] of yearDishes) ITEMS[id] = { name, food, sell };
Object.assign(ITEMS, {
  plaindish: { name: 'Plain dish', food: 18, sell: 8 },
  compost: { name: 'Compost', sell: 3 },
  steadyfloat: { name: 'Steady float', gear: true },
  // 0.7.3: split from the coral boulders on Gullrest Islet; worth more used than sold
  coralstone: { name: 'Coral stone', sell: 3, fallback: 10 }
});
Object.assign(FURN, {
  harborstool: { name: 'Harbor stool', type: 'small', comfort: 2, craft: { driftwood: 4, scrap: 1 } },
  shellchime: { name: 'Shell wind chime', type: 'wall', comfort: 2, craft: { shell: 3, driftwood: 1 } },
  tulipframe: { name: 'Pressed tulip frame', type: 'wall', comfort: 2, craft: { misttulip: 1, driftwood: 2 } },
  tidecloth: { name: 'Tidecloth mat', type: 'rug', comfort: 2, craft: { kelp: 3, moss: 2 } },
  shallowsplanter: { name: 'Shallows planter', type: 'plant', comfort: 2, craft: { driftwood: 2, compost: 1 } },
  cornbasket: { name: 'Corn-braid basket', type: 'small', comfort: 2, craft: { seacorn: 1, kelp: 2 } },
  buoylamp: { name: 'Glass buoy lamp', type: 'small', comfort: 3, craft: { glass: 2, scrap: 2 }, light: 1 },
  starflowerjar: { name: 'Starflower jar', type: 'plant', comfort: 2, craft: { starflower: 1, glass: 1 } },
  decklantern: { name: 'Deck lantern', type: 'wall', comfort: 3, craft: { lanterngourd: 1, scales: 2 }, light: 1 },
  tidalcushion: { name: 'Tidal cushion', type: 'small', comfort: 2, price: 160 },
  coralplanter: { name: 'Coral planter', type: 'plant', comfort: 3, craft: { coralstone: 4, kelp: 1 } },
  stonelantern: { name: 'Stone lantern', type: 'small', comfort: 3, craft: { coralstone: 3, glass: 1 }, light: 1 }
});
RECIPES_CRAFT.push(
  'harborstool',
  'shellchime',
  'tulipframe',
  'tidecloth',
  'shallowsplanter',
  'cornbasket',
  'buoylamp',
  'starflowerjar',
  'decklantern',
  'steadyfloat',
  'coralplanter',
  'stonelantern'
);
const FLOAT_RECIPE = { driftwood: 2, scrap: 1, shell: 1 };
const COMPOST_RECIPE = { guano: 2, kelp: 1 };
for (const id of Object.keys(ITEMS)) {
  if (ITEMS[id].sell !== undefined && !GIFTABLE.includes(id)) GIFTABLE.push(id);
}
for (const [i, id] of Object.keys(CROPS).entries()) {
  if (!Object.values(NPCS).some(person => person.likes.includes(id) || person.loves.includes(id)))
    NPCS[['marisol', 'tobi', 'pell'][i % 3]].likes.push(id);
}
NPCS.marisol.likes.push(...yearDishes.map(row => row[0]), 'plaindish');
const YEAR_SOURCES = [
  { id: 'log-west', x: 715, item: 'driftwood', tool: 'hook', count: 3, days: 3 },
  { id: 'kelp-west', x: 1040, item: 'kelp', tool: 'sickle', count: 3, days: 2 },
  { id: 'log-east', x: 1350, item: 'driftwood', tool: 'hook', count: 3, days: 3 },
  { id: 'kelp-east', x: 1680, item: 'kelp', tool: 'sickle', count: 3, days: 2 },
  { id: 'wash', x: 760, item: 'driftwood', tool: null, count: 3 }
];
/* Gullrest Islet (0.7.3): which snags and boulders were worked and when, today's glints and the tide pool. */
const isletState = () => ({ seen: 0, snags: {}, rocks: {}, glints: { day: 0, taken: [] }, pool: 0 });
function validIslet(i) {
  const map = v => v && typeof v === 'object' && !Array.isArray(v);
  const count = (v, max = 1e6) => Number.isSafeInteger(v) && v >= 0 && v <= max;
  const spots = m =>
    map(m) && Object.entries(m).every(([id, q]) => id.length < 20 && map(q) && count(q.day) && count(q.left, 4));
  return (
    map(i) &&
    [0, 1].includes(i.seen) &&
    spots(i.snags) &&
    spots(i.rocks) &&
    map(i.glints) &&
    count(i.glints.day) &&
    Array.isArray(i.glints.taken) &&
    i.glints.taken.length <= 12 &&
    i.glints.taken.every(n => count(n, 12)) &&
    count(i.pool)
  );
}
const yearState = () => ({
  quality: {},
  learned: [],
  tools: false,
  sources: {},
  washDay: 0,
  rareStock: {},
  float: false,
  requests: []
});

function cropLots(id, state = S) {
  const total = state.items[id] || 0;
  const { silver = 0, gold = 0 } = state.year.quality[id] || {};
  return { normal: total - silver - gold, silver, gold };
}
const cropPrice = (id, grade) => Math.round(CROPS[id].sell * { normal: 1, silver: 1.25, gold: 1.5 }[grade]);
function cropAllocation(id, count, grade) {
  const lots = cropLots(id);
  const taken = {};
  let remaining = count;
  for (const key of grade ? [grade] : ['normal', 'silver', 'gold']) {
    const used = Math.min(remaining, lots[key]);
    if (used > 0) taken[key] = used;
    remaining -= used;
  }
  return { lots, taken, remaining };
}

function cropUseHint(need) {
  const lines = Object.entries(need).flatMap(([id, count]) => {
    if (!CROPS[id]) return [];
    return Object.entries(cropAllocation(id, count).taken).map(([grade, n]) => n + ' ' + grade + ' ' + CROPS[id].name);
  });
  return lines.length ? 'Uses ' + lines.join(' · ') : '';
}

function spendItem(id, count, grade) {
  if ((S.items[id] || 0) < count) return false;
  if (CROPS[id]) {
    const { lots, taken, remaining } = cropAllocation(id, count, grade);
    if (remaining) return false;
    for (const [key, quantity] of Object.entries(taken)) lots[key] -= quantity;
    S.year.quality[id] = { silver: lots.silver, gold: lots.gold };
  }
  S.items[id] -= count;
  return true;
}

function validYearRequest(q) {
  if (
    !q ||
    !Object.hasOwn(NPCS, q.npc) ||
    !Number.isSafeInteger(q.day) ||
    q.day < 1 ||
    !Number.isSafeInteger(q.n) ||
    q.n < 1 ||
    q.n > (q.item === 'coralstone' ? 5 : 3) ||
    ![0, 1].includes(q.done)
  )
    return false;
  if (q.fish) return (!q.kind || q.kind === 'fish') && Object.hasOwn(FM, q.fish);
  if (q.kind === 'parcel') return q.n === 1 && !q.item;
  if (q.kind === 'crop') return Object.hasOwn(CROPS, q.item) && q.n <= 2;
  if (q.kind === 'meal') return !!ITEMS[q.item]?.food && q.n === 1;
  if (q.kind === 'craft' && q.item === 'coralstone') return q.n >= 3;
  return (
    q.kind === 'craft' &&
    q.n === 1 &&
    (Object.hasOwn(ITEMS, q.item) ? Number.isFinite(ITEMS[q.item].sell) : !!FURN[q.item]?.craft)
  );
}

function validYearState(state) {
  const y = state.year;
  const map = value => value && typeof value === 'object' && !Array.isArray(value);
  const count = value => Number.isSafeInteger(value) && value >= 0;
  return (
    map(y) &&
    map(y.quality) &&
    map(y.sources) &&
    map(y.rareStock) &&
    typeof y.tools === 'boolean' &&
    typeof y.float === 'boolean' &&
    count(y.washDay) &&
    (!y.float || (state.items?.steadyfloat > 0 && state.upg?.rod > 0)) &&
    Object.entries(y.quality).every(
      ([id, q]) =>
        Object.hasOwn(CROPS, id) &&
        map(q) &&
        count(q.silver) &&
        count(q.gold) &&
        q.silver + q.gold <= (state.items?.[id] || 0)
    ) &&
    Object.entries(y.sources).every(
      ([id, q]) =>
        YEAR_SOURCES.some(source => source.id === id) && map(q) && count(q.taken) && q.taken <= 3 && count(q.day)
    ) &&
    Object.entries(y.rareStock).every(
      ([id, q]) =>
        Object.hasOwn(CROPS, id) && CROPS[id].rare && map(q) && count(q.taken) && q.taken <= 2 && count(q.day)
    ) &&
    Array.isArray(y.learned) &&
    y.learned.every(id => yearDishes.some(row => row[0] === id)) &&
    Array.isArray(y.requests) &&
    y.requests.length <= 2 &&
    new Set(y.requests.map(q => q?.day)).size === y.requests.length &&
    y.requests.every(q => validYearRequest(q) && !q.done && q.day <= state.day)
  );
}

function sourceStock(source) {
  const spent = S.year.sources[source.id];
  if (!source.tool && S.year.washDay !== S.day) return 0;
  const renewed = !spent || (source.tool ? spent.day + source.days <= S.day : spent.day !== S.day);
  return source.count - (renewed ? 0 : spent.taken);
}
function nearbyYearSource() {
  if (!still() || !S.leg.tarp) return null;
  return YEAR_SOURCES.find(s => (!s.tool || S.year.tools) && sourceStock(s) && Math.abs(S.boatX - s.x) <= 85);
}
function drawYearSources(c) {
  for (const source of YEAR_SOURCES) {
    const x = source.x - camX;
    if (x < -30 || x > VW + 30 || (!source.tool && S.year.washDay !== S.day)) continue;
    const left = sourceStock(source);
    cached(c, 'year-source-' + source.id, left, x - 24, WL - 25, 48, 31, ctx => {
      ctx.strokeStyle = '#4a5565';
      ctx.fillStyle = source.tool === 'sickle' ? '#6da087' : '#b89370';
      for (let i = 0; i < Math.max(1, left); i++) {
        const xx = x - 13 + i * 11;
        if (source.tool === 'sickle') {
          ctx.beginPath();
          ctx.ellipse(xx, WL - 5, 4, 5 + left * 4, 0.25, 0, Math.PI * 2);
        } else rr(ctx, xx - 3, WL - 4 - i * 3, 17, 5, 2);
        ctx.fill();
        ctx.stroke();
      }
    });
  }
}

function ondoSeasonalSeed() {
  const dayInSeason = ((S.day - 1) % SEASON_LEN) + 1;
  if (![3, 6].includes(dayInSeason)) return null;
  const id = ['pearlberry', null, 'pearlartichoke'][seasonOf(S.day)];
  if (!id) return null;
  const bought = S.year.rareStock[id];
  return { id, left: 2 - (bought?.day === S.day ? bought.taken : 0) };
}

function tackleHTML() {
  const next = UPG.rod.lv[S.upg.rod + 1];
  let h = `<h3>${UPG.rod.lv[S.upg.rod].name}</h3><p>${S.upg.rod} tackle slots</p>`;
  if (next)
    h += `<p>${next.name} · ${next.cost} coins${Object.keys(next.mat).length ? ` · Needs ${needStr(next.mat)}` : ''}${costHint(next.cost, next.mat)}
    <button class="btn" data-act="gear-rod" ${S.coins < next.cost || !haveNeed(next.mat) ? 'disabled' : ''}>Upgrade rod</button></p>`;
  if (S.items.steadyfloat)
    h += `<p>Steady float · reduces tension while reeling${S.upg.rod ? '' : costHint(0, {}, 'Upgrade your rod to unlock a tackle slot.')}
    <button class="btn" data-act="gear-float" ${S.upg.rod ? '' : 'disabled'}>${S.year.float ? 'Unequip' : 'Equip'}</button></p>`;
  if (!S.met.steadyFloat) {
    S.met.steadyFloat = 1;
    save();
  }
  return h + '<p>Pell’s Steady float recipe is at your workbench.</p>';
}
function tackleAct(button) {
  if (button.dataset.act === 'gear-rod') {
    const next = UPG.rod.lv[S.upg.rod + 1];
    if (!next || S.coins < next.cost || !haveNeed(next.mat)) return false;
    S.coins -= next.cost;
    useNeed(next.mat);
    S.upg.rod++;
    goal('rod2');
  } else if (button.dataset.act === 'gear-float' && S.upg.rod && S.items.steadyfloat) S.year.float = !S.year.float;
  else return false;
  save();
  return true;
}
