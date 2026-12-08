'use strict';
/* Halcyon Drift · 04-state.js
   The saved game state S: newState() lists every field; save() and load() (with migrations).
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= state ================= */
const KEY = 'halcyon-drift-alpha-1';
function newState() {
  return {
    v: 1,
    pace: 1, // 0.5 pacing scales (see load)
    day: 1,
    time: 18 * 60,
    coins: 150,
    stamina: 100,
    fuel: 100,
    hull: 60,
    boatX: HARBOR_X + 40,
    zone: 0,
    hold: [],
    items: { driftwood: 2, kelp: 1, riceball: 2, bait: 3 },
    fishLog: {},
    goals: {},
    furn: { bench: 1, fern: 1, clock: 1 },
    placed: { l_big: 'bench' },
    walls: { upper: 'pine', living: 'moss', bed: 'pine' },
    ownWalls: ['pine', 'moss'],
    upg: { rod: 0, hold: 0, engine: 0, scraper: 0 },
    hearts: 0,
    talked: 0,
    gifted: 0,
    sold: {},
    soldTotal: 0,
    picked: [],
    notes: [],
    intro: 0,
    fr: {
      marisol: { p: 0, t: 0, g: 0, ev: [], known: [] },
      tobi: { p: 0, t: 0, g: 0, ev: [], known: [] },
      pell: { p: 0, t: 0, g: 0, ev: [], known: [] }
    },
    sk: { fishing: 0, sailing: 0 },
    pip: { fed: 0, find: null }, // Pip's breakfast day and what he found (12b-life.js)
    met: {},
    bc: {},
    lit: {},
    chart: BEACON_X + 400,
    req: null,
    td: { fish: 0, coins: 0, fx: 0, sx: 0, best: null },
    tips: {},
    leg: newLeg(false),
    gd: newGarden(false),
    seeds: {},
    news: null,
    deb: [
      { s: 0, t: 'barn' },
      { s: 2, t: 'barn' },
      { s: 4, t: 'barn' },
      { s: 6, t: 'moss' },
      { s: 8, t: 'drift' },
      { s: 11, t: 'guano' },
      { s: 12, t: 'drift' }
    ]
  };
}
let S = newState();
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
function load(d) {
  let o = d && d.day ? d : null;
  if (!o) {
    try {
      o = JSON.parse(localStorage.getItem(KEY) || 'null');
    } catch (e) {
      o = null;
    }
  }
  if (o && o.v === 1) {
    const fresh = newState();
    S = Object.assign(fresh, o);
    if (!o.fr) {
      S.fr = fresh.fr;
      S.fr.marisol.p = Math.min(200, (o.hearts || 0) * 10);
    }
    for (const id in fresh.fr) if (!S.fr[id]) S.fr[id] = newState().fr[id];
    S.chart = Math.max(S.chart, S.boatX + 300, BEACON_X + 400);
    // saves from before alpha 0.4 already have a restored Kettle; they get the roof pots and the raft as a gift
    if (!o.leg) {
      S.leg = newLeg(true);
      S.gd = newGarden(true);
      S.deb = [];
      S.seeds = { radish: 10 };
      S.news = { gift: 1 };
    }
    // before 0.5 a heart was 20 points and skills used a faster curve: keep every friend's hearts and every
    // skill's level, with the same share of progress toward the next one, on the new scales (02-data.js)
    if (!o.pace) {
      for (const f of Object.values(S.fr)) {
        const h = Math.min(10, Math.floor(f.p / 20));
        f.p = h >= 10 ? FR_AT[10] : Math.round(FR_AT[h] + ((f.p - h * 20) / 20) * (FR_AT[h + 1] - FR_AT[h]));
      }
      const old = l => Math.round(60 * Math.pow(l - 1, 1.6));
      for (const k in S.sk) {
        let l = 1;
        while (l < 10 && S.sk[k] >= old(l + 1)) l++;
        S.sk[k] =
          l >= 10 ? XPT[10] : Math.round(XPT[l] + ((S.sk[k] - old(l)) / (old(l + 1) - old(l))) * (XPT[l + 1] - XPT[l]));
      }
    }
    if (S.upg.scraper === undefined) S.upg.scraper = 0;
    if (!S.seeds) S.seeds = {};
    if (!S.deb) S.deb = [];
    S.hull = Math.min(S.hull, hullMax());
  }
}
