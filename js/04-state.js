'use strict';
/* Halcyon Drift · 04-state.js
   The saved game state S: newState() lists every field; save() and load() (with migrations).
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= state ================= */
/* Voyages (save slots): Voyage 1 keeps the key every older save used; Voyages 2 and 3 add ':2' and ':3'.
   The active voyage is remembered on the device. KEY always names the active voyage's save. */
const visualStudy = new URLSearchParams(location.search).get('lab') === '1';
const midway = !KETTLE_RELEASED && ONE_KETTLE && new URLSearchParams(location.search).get('midway') === '1';
const previewPrefix = midway ? 'midway:' : ONE_KETTLE && !KETTLE_RELEASED ? 'one-kettle:' : '';
const VOYAGES = 3,
  VOY_KEY = previewPrefix + 'halcyon-drift-voyage';
const voyKey = n => previewPrefix + (n > 1 ? `halcyon-drift-alpha-1:${n}` : 'halcyon-drift-alpha-1');
// Seed a separate copy once. Deleting a preview voyage must not resurrect it on reload.
if (previewPrefix && !midway && !visualStudy) {
  try {
    if (!localStorage.getItem(VOY_KEY + ':seeded')) {
      for (const key of [VOY_KEY, ...Array.from({ length: VOYAGES }, (_, i) => voyKey(i + 1))]) {
        const source = localStorage.getItem(key.slice(previewPrefix.length));
        if (source !== null && localStorage.getItem(key) === null) localStorage.setItem(key, source);
      }
      localStorage.setItem(VOY_KEY + ':seeded', '1');
    }
  } catch (e) {
    /* Storage may be disabled. The preview still uses its own keys. */
  }
}
let VOY = (() => {
  try {
    const n = +localStorage.getItem(VOY_KEY);
    if (n >= 1 && n <= VOYAGES) return n;
  } catch (e) {}
  return 1;
})();
let KEY = voyKey(VOY);
let savedAt = 0; // performance.now() of the last save, for the helm's "saved a moment ago"
function newPets() {
  return {
    companions: [],
    catVisits: 0,
    firstVisit: 0,
    lastVisit: 0,
    catGift: false,
    nextGift: 0,
    turtleRescued: false,
    turtleGift: false,
    nextTurtleGift: 0
  };
}
// Frame numbers never change. Furniture and fittings belong to the purpose, not the frame.
function boatLayout(k, rest) {
  const types = k.rooms?.slice() || [4, 1, 2, 6, null, null, null, null, null];
  if (rest.pump && !k.rooms) types[k.bay] = k.purpose;
  return {
    types,
    parts: [k.bow, k.stern, rest.thirdBay ? 2 : rest.pump ? 1 : 0],
    bay: rest.pump && !rest.secondBay ? k.bay : 0,
    roof: k.roof,
    stack: k.stack,
    color: k.color,
    accents: k.accents
  };
}
function growBoat(k, id, fit, rest) {
  const rooms = boatLayout(k, rest).types;
  if (id === 'pump') rooms[k.bay] = k.purpose;
  if (id === 'secondBay') rooms[13 - k.bay] = 15 - k.purpose;
  if (id === 'thirdBay') rooms[8] = 10;
  if (id === 'firstEnd' || id === 'otherEnd') {
    rooms[fit.frame] = fit.type;
    k[fit.frame === 4 ? 'bow' : 'stern'] = fit.level;
  }
  k.rooms = rooms;
}
function validBoat(raw, leg) {
  const k = { ...newKettle(), ...raw },
    r = leg.rest;
  if (
    ![k.bow, k.stern].every(v => [0, 1, 2].includes(v)) ||
    +!!k.bow + +!!k.stern !== +!!r.firstEnd + +!!r.otherEnd ||
    (r.otherEnd && !r.firstEnd) ||
    (r.secondBay && !r.pump) ||
    (r.thirdBay && (!r.secondBay || !r.firstEnd)) ||
    ![k.roof, k.stack].every(v => v === 0 || (r.otherEnd && v === 1)) ||
    !Array.isArray(k.accents) ||
    k.accents.length !== 11 ||
    !k.accents.every(a => a === 0 || (r.firstEnd && [1, 2].includes(a))) ||
    (k.rooms !== null && (!Array.isArray(k.rooms) || k.rooms.length !== 9))
  )
    return false;
  const types = boatLayout(k, r).types;
  const levels = [1, 1, 0, 0, k.bow - 1, k.stern - 1];
  const original = [4, 1, 2, 6];
  const active = [
    true,
    true,
    true,
    true,
    !!k.bow,
    !!k.stern,
    r.secondBay || (r.pump && k.bay === 6),
    r.secondBay || (r.pump && k.bay === 7),
    r.thirdBay
  ];
  if (
    !types.every((v, i) =>
      !active[i]
        ? v === null
        : types.indexOf(v) === i &&
          (i < 6
            ? original.includes(v)
              ? v === 4 || (!r.upper && v === 1) || !r.firstEnd
                ? original[i] === v
                : levels[original.indexOf(v)] === levels[i]
              : [0, 5].includes(v) || (v === 3 && r.petCorner)
            : r.secondBay
              ? [7, 8, 10].includes(v)
              : v === k.purpose)
    ) ||
    !original.every(v => types.includes(v)) ||
    (!r.thirdBay && types.includes(10)) ||
    ![4, 5, 10].includes(k.wake) ||
    !types.includes(k.wake) ||
    (k.room !== -1 && types[k.room] == null)
  )
    return false;
  const job = REST.find(q => q.id === leg.pend);
  if (job?.growth) {
    if (job.id === 'secondBay') return !!r.pump && !k.fit;
    if (job.id === 'thirdBay') return !!(r.secondBay && r.firstEnd && !k.fit);
    const f = k.fit;
    return !!(
      f &&
      !!r.firstEnd === (job.id === 'otherEnd') &&
      r.engine &&
      [4, 5].includes(f.frame) &&
      types[f.frame] === null &&
      [1, 2].includes(f.level) &&
      ([0, 5].includes(f.type) || (f.type === 3 && r.petCorner)) &&
      !types.includes(f.type)
    );
  }
  return !k.fit;
}

function newKettle() {
  return {
    schema: 1,
    raft: 'hidden',
    bow: 0,
    stern: 0,
    rooms: null,
    roof: 0,
    stack: 0,
    wake: 4,
    fit: null,
    accents: Array(11).fill(0),
    vent: false,
    bedsHarvested: 0,
    nights: 0,
    room: -1,
    color: 0,
    bay: 6,
    purpose: 8
  };
}
function newState() {
  return {
    v: 1,
    pace: 1, // 0.5 pacing scales (see load)
    importId: null, // ties an artifact snapshot to the voyage the player last imported
    day: 1,
    wx: 'clear',
    ev: null,
    mail: { inbox: [] },
    time: 18 * 60,
    coins: 150,
    stamina: 100,
    fuel: 100,
    hull: 60,
    boatX: HARBOR_X + 40,
    shore: null,
    shorePet: null,
    lagoonVisited: false,
    miraMoveNotice: false,
    stallRumour: null,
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
    fr: Object.fromEntries(Object.keys(NPCS).map(id => [id, { p: 0, t: 0, g: 0, ev: [], known: [] }])),
    twins: { shownFish: false, raceBest: null, searched: false },
    sk: { fishing: 0, sailing: 0 },
    pip: { fed: 0, find: null, follow: false },
    pets: newPets(),
    met: {},
    bc: {},
    lit: {},
    chart: BEACON_X + 400,
    req: null,
    year: yearState(),
    islet: isletState(),
    td: { fish: 0, coins: 0, spent: 0, fx: 0, sx: 0, best: null, gath: {} },
    tips: {},
    ...(ONE_KETTLE ? { kettle: newKettle() } : {}),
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
let importingSave = false,
  stateReady = false;
// Preserve the exact pre-conversion bytes until both storage writes succeed.
let unreadableVoyage = false,
  originalVoyage = null,
  saveProblem = '';
const backupKey = n => voyKey(n) + ':before-kettle';
function previousVoyage() {
  try {
    return originalVoyage ?? localStorage.getItem(backupKey(VOY));
  } catch {
    return originalVoyage;
  }
}
function protectOriginal() {
  if (originalVoyage === null) return;
  if (localStorage.getItem(KEY) !== originalVoyage) throw Error('Voyage changed in another tab.');
  const backup = backupKey(VOY);
  if (localStorage.getItem(backup) !== originalVoyage) localStorage.setItem(backup, originalVoyage);
}
function save() {
  // Visibility can change both before startup finishes and during a reload for import.
  if (!stateReady || importingSave || unreadableVoyage) return;
  try {
    if (originalVoyage !== null) {
      if (!validImportedSave(S)) throw Error('Invalid conversion');
      protectOriginal();
    }
    localStorage.setItem(KEY, JSON.stringify(S));
    originalVoyage = null;
    saveProblem = '';
    savedAt = performance.now();
  } catch (e) {
    if (!saveProblem) toast('Could not save. Open Settings to export your voyage.');
    saveProblem = 'Not saved · Export in Settings';
  }
}
function load(d) {
  let stored = null;
  try {
    const raw = localStorage.getItem(KEY);
    if (ONE_KETTLE && raw !== null) {
      originalVoyage = raw;
      unreadableVoyage = true;
      stored = JSON.parse(raw);
      if (
        stored?.v !== 1 ||
        (stored.leg && (!stored.gd || !Array.isArray(stored.gd.pots) || !Array.isArray(stored.gd.raft)))
      )
        throw Error('Unreadable voyage');
      if (stored.kettle) originalVoyage = null;
      unreadableVoyage = false;
    } else stored = JSON.parse(raw || 'null');
  } catch (e) {}
  if (unreadableVoyage) {
    stateReady = true;
    saveProblem = 'Unreadable save · Original kept';
    return;
  }
  // Artifact hosts can keep offering a snapshot from before the import on later reloads.
  // A snapshot from the imported voyage itself can still carry newer live progress.
  const imported = stored?.v === 1 && stored.pendingImport === true;
  const olderSnapshot = stored?.v === 1 && stored.importId && stored.importId !== d?.importId;
  const o = !imported && !olderSnapshot && d?.day ? d : stored;
  if (imported) {
    delete o.pendingImport;
  }
  if (o && o.v === 1) {
    const fresh = newState();
    const friends = fresh.fr;
    S = Object.assign(fresh, o);
    S.boatX = resumeSailingPosition(S.boatX, !o.leg || !!S.leg?.rest?.engine);
    S.shore = shorePosition(S);
    S.fr = { ...friends, ...S.fr };
    if (!validYearState(S)) S.year = yearState();
    if (!validIslet(S.islet)) S.islet = isletState();
    if (!o.year && S.req?.fish && !S.req.done && S.req.day === S.day && validYearRequest(S.req)) {
      S.year.requests.push(S.req);
      S.req = { ...S.req, done: 1 };
    }
    if (!o.fr) {
      S.fr.marisol.p = Math.min(200, (o.hearts || 0) * 10);
    }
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
    if (!Object.hasOwn(WEATHER, S.wx)) S.wx = 'clear';
    if (!validSurpriseSave(S.ev)) S.ev = null;
    if (!validMailSave(S.mail)) S.mail = { inbox: [] };
    const pets = { ...newPets(), ...S.pets };
    S.pets = validPets(pets, S.day) ? pets : newPets();
    if (!validTwins(S.twins)) S.twins = newState().twins;
    if (typeof S.pip?.follow !== 'boolean') S.pip = { fed: 0, find: null, ...S.pip, follow: false };
    S.hull = Math.min(S.hull, hullMax());
  }
  if (ONE_KETTLE && o?.v === 1 && !o.kettle) {
    // A raft was always present on legacy voyages, including untouched ones.
    S.kettle = {
      ...newKettle(),
      raft: 'moored',
      vent: S.gd.pots.some(q => q.st !== 'dead'),
      nights: S.leg.pend ? 1 : 0
    };
    while (S.gd.pots.length < 6) S.gd.pots.push({ st: 'empty' });
  }
  if (ONE_KETTLE) S.kettle = { ...newKettle(), ...S.kettle };
  if (midway && !o && VOY === 1) {
    Object.assign(S, { intro: 1, tutDone: 1, time: 540, coins: 1500, leg: newLeg(true), gd: newGarden(false) });
    S.gd.pots.forEach(q => (q.st = 'empty'));
    S.kettle.vent = true;
    S.lit.b1 = 1;
    S.met.pell = 1;
    S.goals.pell = S.day;
    // Records only. Aquarium replicas never take a fish out of the hold.
    for (const id of ['glassfin', 'puffcod', 'ribbon']) S.fishLog[id] = { n: 1, best: FM[id].size[0] };
    Object.assign(S.items, { driftwood: 24, scrap: 8 });
  }
  stateReady = true;
  if (imported || originalVoyage !== null) save();
}

const SAVE_CODE_PREFIX = 'HD1:';
function exportSaveCode() {
  return encodeVoyage(JSON.stringify(S));
}
function originalCode() {
  const raw = previousVoyage();
  try {
    const data = JSON.parse(raw);
    if (data?.pendingImport) {
      delete data.pendingImport;
      return encodeVoyage(JSON.stringify(data));
    }
  } catch {
    /* Keep the exact bytes available for manual recovery. */
  }
  return encodeVoyage(raw);
}
function encodeVoyage(raw) {
  // Encode the UTF-8 bytes so text in the save also survives copy and paste.
  const bytes = new TextEncoder().encode(raw);
  return SAVE_CODE_PREFIX + btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(''));
}

function readSaveCode(code) {
  code = code.trim();
  if (!code.startsWith(SAVE_CODE_PREFIX)) return null;
  try {
    const bytes = Uint8Array.from(atob(code.slice(SAVE_CODE_PREFIX.length)), ch => ch.charCodeAt(0));
    const data = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes), (key, value) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype' || key === 'pendingImport')
        throw new Error('Invalid save key');
      return value;
    });
    return validImportedSave(data) ? data : null;
  } catch (e) {
    return null;
  }
}

function validImportedSave(data) {
  const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const list = (value, check) => Array.isArray(value) && value.every(check);
  const inTable = (table, id) => typeof id === 'string' && Object.hasOwn(table, id);
  const count = value => Number.isSafeInteger(value) && value >= 0;
  const index = (value, table) => count(value) && value < table.length;
  const numbers = value => record(value) && Object.values(value).every(count);
  if (!record(data) || data.v !== 1 || !count(data.day) || data.day < 1 || !count(data.coins)) return false;
  if (!Number.isFinite(data.time) || data.time < 360 || data.time > 1560 || !validSailingPosition(data.boatX))
    return false;

  if (!validShoreSave(data)) return false;
  // Older saves may omit whole fields. Fields that are present must be safe for the game to use.
  const defaults = newState();
  for (const [key, value] of Object.entries(data)) {
    if (value === null && (['fr', 'leg', 'seeds', 'deb'].includes(key) || (key === 'gd' && !data.leg))) continue;
    const sample = defaults[key];
    if (Array.isArray(sample) && !Array.isArray(value)) return false;
    if (record(sample) && !record(value)) return false;
    if (typeof sample === 'number' && !Number.isFinite(value)) return false;
  }
  if (data.year && !validYearState(data)) return false;
  if (data.islet && !validIslet(data.islet)) return false;
  if (data.req && !validYearRequest(data.req)) return false;
  for (const key of ['items', 'furn', 'sold', 'bc', 'seeds']) {
    if (data[key] && !numbers(data[key])) return false;
  }
  if (
    data.hold &&
    !list(
      data.hold,
      fish => record(fish) && inTable(FM, fish.id) && Number.isFinite(fish.size) && [1, 2, 3].includes(fish.stars)
    )
  )
    return false;
  if (
    data.fishLog &&
    !Object.values(data.fishLog).every(entry => record(entry) && count(entry.n) && Number.isFinite(entry.best))
  )
    return false;
  if (data.furn && !Object.keys(data.furn).every(id => inTable(FURN, id))) return false;
  if (data.placed && !Object.values(data.placed).every(id => inTable(FURN, id))) return false;
  if (data.walls && !Object.values(data.walls).every(id => inTable(WALLS, id))) return false;
  if (data.ownWalls && !list(data.ownWalls, id => inTable(WALLS, id))) return false;
  if (data.notes && !list(data.notes, n => index(n, NOTES))) return false;
  if (
    data.upg &&
    !Object.entries(UPG).every(
      ([id, upgrade]) => (id === 'scraper' && !Object.hasOwn(data.upg, id)) || index(data.upg[id], upgrade.lv)
    )
  )
    return false;
  if (
    data.fr &&
    !Object.entries(data.fr).every(
      ([id, friend]) =>
        inTable(NPCS, id) &&
        record(friend) &&
        count(friend.p) &&
        count(friend.t) &&
        count(friend.g) &&
        list(friend.ev, count) &&
        list(friend.known, gift => typeof gift === 'string')
    )
  )
    return false;
  if (data.sk && !['fishing', 'sailing'].every(id => Number.isFinite(data.sk[id]))) return false;
  if (
    data.td &&
    (!['fish', 'coins', 'fx', 'sx'].every(key => Number.isFinite(data.td[key])) ||
      (data.td.best != null && typeof data.td.best !== 'string'))
  )
    return false;
  if (data.pip && data.pip.find != null && !PIP_FINDS.some(find => find.id === data.pip.find)) return false;
  if (
    data.leg &&
    (!record(data.leg.rest) ||
      !list(data.leg.clutter, n => index(n, CLUT)) ||
      (data.leg.pend != null && !REST.some(job => job.id === data.leg.pend)))
  )
    return false;
  if (data.kettle !== undefined) {
    const k = data.kettle;
    if (
      !ONE_KETTLE ||
      !record(k) ||
      k.schema !== 1 ||
      !data.gd ||
      !data.leg ||
      !['moored', 'hidden', 'offered', 'braced'].includes(k.raft) ||
      (['offered', 'braced'].includes(k.raft) && !(data.day >= 12)) ||
      !validBoat(k, data.leg) ||
      typeof k.vent !== 'boolean' ||
      !count(k.bedsHarvested) ||
      k.bedsHarvested > 12 ||
      !count(k.nights) ||
      k.nights > 2 ||
      Boolean(k.nights) !== Boolean(data.leg.pend) ||
      (k.nights === 2 && data.leg.pend !== 'coil' && !REST.find(j => j.id === data.leg.pend)?.nights) ||
      (data.leg.pend && data.leg.rest[data.leg.pend]) ||
      (data.leg.rest.pump && !data.leg.rest.hull) ||
      !Number.isInteger(k.room) ||
      k.room < -1 ||
      k.room > 8 ||
      ![0, 1, 2].includes(k.color ?? 0) ||
      ![6, 7].includes(k.bay ?? 6) ||
      ![7, 8].includes(k.purpose ?? 8) ||
      (k.raft !== 'moored' && data.gd.raft?.some(q => q.st === 'crop'))
    )
      return false;
  }
  if (data.gd) {
    const plot = cell =>
      record(cell) &&
      ['empty', 'cov', 'dead', 'crop'].includes(cell.st) &&
      (cell.st !== 'crop' || (inTable(CROPS, cell.crop) && count(cell.age)));
    if (
      !list(data.gd.pots, plot) ||
      !list(data.gd.raft, plot) ||
      data.gd.pots.length !== (data.kettle ? 6 : 4) ||
      data.gd.raft.length !== defaults.gd.raft.length ||
      !inTable(CROPS, data.gd.sel) ||
      !count(data.gd.ver)
    )
      return false;
  }
  if (data.deb && !list(data.deb, spot => record(spot) && index(spot.s, DSL) && inTable(DYIELD, spot.t))) return false;
  if (data.importId != null && (typeof data.importId !== 'string' || !/^[a-f0-9]{32}$/.test(data.importId)))
    return false;
  if (data.wx !== undefined && !inTable(WEATHER, data.wx)) return false;
  if (data.ev !== undefined && !validSurpriseSave(data.ev)) return false;
  if (data.mail !== undefined && !validMailSave(data.mail)) return false;
  if (data.pip?.follow !== undefined && typeof data.pip.follow !== 'boolean') return false;
  if (
    data.pets !== undefined &&
    (!record(data.pets) || !validPets({ ...newPets(), ...data.pets }, data.day, data.leg?.rest?.petCorner ? 3 : 2))
  )
    return false;
  if (data.twins !== undefined && !validTwins(data.twins)) return false;
  if (data.news?.fin && !REST.some(job => job.id === data.news.fin)) return false;
  return true;
}

function importSave(data) {
  if (importingSave) return true;
  try {
    const importId = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte =>
      byte.toString(16).padStart(2, '0')
    ).join('');
    protectOriginal();
    localStorage.setItem(KEY, JSON.stringify({ ...data, importId, pendingImport: true }));
  } catch (e) {
    return false;
  }
  importingSave = true;
  location.reload();
  return true;
}
