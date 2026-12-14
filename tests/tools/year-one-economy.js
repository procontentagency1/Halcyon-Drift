'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function loadTables(one=false) {
  const context = vm.createContext({ window: {}, location: { search: one?'?kettle=1':'' }, URLSearchParams });
  for (const file of ['01-utils', '02-data', '03-legacy-data', '03e-year-one']) {
    const filename = path.join(__dirname, '..', '..', 'js', file + '.js');
    const source = fs.readFileSync(filename, 'utf8');
    // Compare the original repair prices with the shipped One Kettle economy.
    vm.runInContext(one ? source : source.replace('const KETTLE_RELEASED = true;', 'const KETTLE_RELEASED = false;'), context, { filename });
  }
  return vm.runInContext('({ CROPS, ITEMS, FM, FURN, REST, BEACON1, YEAR_SOURCES, RECIPES_COOK, RECIPES_CRAFT, FLOAT_RECIPE, COMPOST_RECIPE, FUEL_DIST, FUEL_PRICE, FREE_FUEL_DAYS, yearDishes, cropInSeason, seasonOf, daysLeft, rng, GIFTABLE, NPCS })', context);
}

const data = loadTables(), kettleData=loadTables(true);
const goals = { firstHarvest: [5, 7], engine: [5, 7], sprinkler: [6, 10], beacon: [10, 15] };

function simulate(style, seed, mode='legacy') {
  const rush=mode==='build-first';
  const expanding=rush||mode==='growth';
  const one=mode!=='legacy';
  const tables=one?kettleData:data;
  let harvests=0, busyUntil=0;
  const upgrades=['hull','pump','secondBay','firstEnd','otherEnd','thirdBay'];
  const { CROPS, ITEMS, FM, REST, BEACON1, YEAR_SOURCES, FUEL_DIST, FUEL_PRICE, FREE_FUEL_DAYS, cropInSeason, daysLeft, rng } = tables;
  const random = rng(seed);
  const milestones = {};
  const seasons = Array.from({ length: 4 }, () => ({ crops: 0, fish: 0, finds: 0, seeds: 0, fuel: 0 }));
  const plots = Array.from({ length: style === 'fisher' ? 2 : style === 'mixed' ? 5 : 8 }, () => null);
  const boat = { coins: 150, fuel: 100, driftwood: 0, kelp: 0 };
  const nodeDays = {};
  const fishHeld = {};
  const supplies = BEACON1.flatMap(group => group.need);
  const needs = supplies.filter(row => row.k === 'fish');
  const soup = tables.RECIPES_COOK.find(row => row.id === 'soup').need;
  let galleyDay = 0;
  let starterSeeds = 10;
  let lowest = boat.coins;
  function buyJob(id, day) {
    if(one&&busyUntil>day)return false;
    const job = REST.find(job => job.id === id);
    const missing = Object.entries(job.mat).map(([item, n]) => [item, Math.max(0, n - (boat[item] || 0))]);
    const fallback = missing.reduce((sum, [item, n]) => sum + n * (ITEMS[item]?.fallback || 0), 0);
    if (missing.some(([item, n]) => n && !ITEMS[item]?.fallback) || boat.coins < job.cost + fallback) return false;
    boat.coins -= job.cost + fallback;
    for (const [item, n] of Object.entries(job.mat)) boat[item] = Math.max(0, (boat[item] || 0) - n);
    busyUntil=day+(one&&id==='coil'?2:job.nights||1);
    return busyUntil;
  }
  for (let day = 1; day <= 84; day++) {
    const season = seasons[Math.floor((day - 1) / 21)];
    let energy = 72;
    // A Gullrest trip for three boulders and a weekly sea glass find on the longer route.
    const distance = (style === 'fisher' ? 1200 : style === 'mixed' ? 900 : 650)+(one&&day===12?1200:0);
    if(one&&day===12){boat.coralstone=6;energy-=9}
    if(one&&day%7===0)boat.glass=(boat.glass||0)+1;
    if (day <= FREE_FUEL_DAYS) boat.fuel = 100;
    boat.fuel = Math.max(0, boat.fuel - distance / FUEL_DIST);
    if (boat.fuel < 24) {
      const cost = Math.min(boat.coins, Math.ceil((100 - boat.fuel) * FUEL_PRICE));
      boat.coins -= cost;
      boat.fuel = Math.min(100, boat.fuel + cost / FUEL_PRICE);
      season.fuel += cost;
    }
    for (let i = 0; i < plots.length; i++) {
      if(one&&i>=6&&day<12)continue;
      let plot = plots[i];
      if (plot && !cropInSeason(plot.id, day)) plot = plots[i] = null;
      if (plot && plot.left <= 0) {
        const cr = CROPS[plot.id];
        const value = cr.sell * (cr.dbl && random() < cr.dbl ? 2 : 1);
        season.crops += value;
        boat.coins += value;
        if(i<6)harvests++;
        milestones.firstHarvest ??= day;
        plot = plots[i] = cr.regrow ? { id: plot.id, left: cr.regrow } : null;
      }
      if (!plot && day >= 2) {
        const seedReserve = milestones.firstHarvest && !milestones.sprinkler ? 185 : 20;
        const allowed = Object.entries(CROPS).filter(([id, cr]) => !cr.rare && cropInSeason(id, day) &&
          cr.days < daysLeft(day) && boat.coins >= cr.seed + seedReserve);
        const best = allowed.sort(([, a], [, b]) => ((b.sell - b.seed) / b.days) - ((a.sell - a.seed) / a.days))[0];
        if (starterSeeds && cropInSeason('radish', day) && daysLeft(day) > CROPS.radish.days) {
          starterSeeds--;
          plot = plots[i] = { id: 'radish', left: CROPS.radish.days };
        } else if (best) {
          const [id, cr] = best;
          boat.coins -= cr.seed;
          season.seeds += cr.seed;
          plot = plots[i] = { id, left: cr.days };
        }
      }
      if (plot && energy > 0) {
        plot.left--;
        if (!(milestones.sprinkler <= day && i < (one?6:4))) energy--;
      }
    }
    for (const source of YEAR_SOURCES.filter(node => node.tool)) {
      if (day > 1 && energy >= source.count && !(nodeDays[source.id] > day)) {
        boat[source.item] += source.count;
        nodeDays[source.id] = day + source.days;
        energy -= source.count;
      }
    }
    const hauls = Math.min(energy / 4 | 0, style === 'fisher' ? 6 : style === 'mixed' ? 4 : 2);
    for (let i = 0; i < hauls; i++) {
      const fish = ['glassfin', 'puffcod', 'ribbon', 'mossback'][Math.floor(random() * 4)];
      const need = needs.find(row => row.id === fish)?.n || 0;
      if (!milestones.beacon && day >= 5 && (fishHeld[fish] || 0) < need) {
        fishHeld[fish] = (fishHeld[fish] || 0) + 1;
      } else if (!milestones.beacon && galleyDay && !boat.fillet && !boat.soup) {
        boat.fillet = 1;
      } else {
        season.fish += FM[fish].price;
        boat.coins += FM[fish].price;
      }
    }
    if (day >= 5 && !milestones.engine) milestones.engine = buyJob('engine', day) || undefined;
    if (milestones.firstHarvest && !milestones.sprinkler && (!one||(milestones.beacon&&harvests>=12))) milestones.sprinkler = buyJob('coil', day) || undefined;
    if (milestones.engine <= day && !galleyDay) galleyDay = buyJob('upper', day) || 0;
    if (galleyDay && galleyDay <= day && !milestones.beacon && !boat.soup &&
        Object.entries(soup).every(([id, count]) => (boat[id] || 0) >= count)) {
      for (const [id, count] of Object.entries(soup)) boat[id] -= count;
      boat.soup = 1;
    }
    if (milestones.engine <= day && !milestones.beacon && supplies.every(row =>
      (row.k === 'coins' ? boat.coins : row.k === 'fish' ? fishHeld[row.id] : boat[row.id]) >= row.n
    )) {
      for (const row of supplies) {
        if (row.k === 'coins') boat.coins -= row.n;
        else if (row.k === 'fish') fishHeld[row.id] -= row.n;
        else boat[row.id] -= row.n;
      }
      milestones.beacon = day;
    }
    // Compare a player saving for wicks at 8/12 with one who keeps spending on the hull.
    if(expanding&&milestones.beacon&&upgrades.length&&(rush||harvests<8||milestones.sprinkler)){
      const id=upgrades[0],finish=buyJob(id,day);
      if(finish){milestones[id]=finish;upgrades.shift()}
    }
    if (day % 3 === 0) {
      for (const item of ['kelp', 'driftwood']) if (boat[item] > 12) {
        const value = (boat[item] - 12) * ITEMS[item].sell;
        season.finds += value;
        boat.coins += value;
        boat[item] = 12;
      }
    }
    lowest = Math.min(lowest, boat.coins);
  }
  const timing = Object.fromEntries(Object.entries(goals).map(([id, [min, max]]) =>
    [id, milestones[id] >= min - 3 && milestones[id] <= max + 3]));
  if (one) timing.sprinkler = milestones.sprinkler >= 21 && milestones.sprinkler <= 42;
  // The optional spending stress case has the design's three-day tolerance.
  if (rush) timing.sprinkler = milestones.sprinkler >= 21 && milestones.sprinkler <= 45;
  if (expanding) timing.growth = milestones.thirdBay <= 84 && milestones.otherEnd <= 84;
  return { mode, style, seed, milestones, coins: boat.coins, lowest, seasons, timing };
}

function itemUses(id) {
  const { ITEMS, CROPS, GIFTABLE, yearDishes, FURN, RECIPES_COOK, REST, FLOAT_RECIPE, COMPOST_RECIPE } = data;
  const uses = new Set();
  if (ITEMS[id].sell >= 0) uses.add('sale');
  if (GIFTABLE.includes(id)) uses.add('gift');
  if (ITEMS[id].food) uses.add('eat');
  if (CROPS[id] || yearDishes.some(row => row[2].includes(id) || row[3] === id) || RECIPES_COOK.some(row => row.need[id]))
    uses.add('cook');
  if (Object.values(FURN).some(f => f.craft?.[id]) || FLOAT_RECIPE[id] || COMPOST_RECIPE[id]) uses.add('craft');
  if (REST.some(job => job.mat[id])) uses.add('repair');
  if (id === 'bait') uses.add('fishing');
  if (id === 'compost') uses.add('fertilize');
  return uses;
}

if (require.main === module) {
  const report = ['legacy','kettle','growth','build-first'].flatMap(mode=>['farmer', 'fisher', 'mixed'].flatMap(style => [31, 47, 83].map(seed => simulate(style, seed, mode))));
  console.log(JSON.stringify(report, null, 2));
  const shopLoops = Object.entries(data.RECIPES_COOK).map(([, row]) => ({
    output: row.id,
    cost: Object.entries(row.need).reduce((sum, [id, n]) => sum + (data.ITEMS[id]?.buy ?? data.ITEMS[id]?.fallback ?? Infinity) * n, 0)
  })).filter(entry => Number.isFinite(entry.cost));
  if (shopLoops.some(loop => data.ITEMS[loop.output].sell > loop.cost) ||
      report.some(run => run.lowest < 0 || run.seasons[3].fish + run.seasons[3].finds <= 0 ||
        Object.values(run.timing).some(ok => !ok))) process.exitCode = 1;
}

module.exports = { data, simulate, itemUses };
