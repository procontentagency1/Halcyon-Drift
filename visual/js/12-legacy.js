'use strict';
/* Halcyon Drift · 12-legacy.js
   Alpha 0.4 systems: restoring the Kettle, upkeep (debris), the garden (pots and raft),
   their drawing, and taps on the boat at sea.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= legacy: restoring the Kettle, upkeep and the garden ================= */
const hasField = () => !ONE_KETTLE || S.kettle.raft === 'moored';
const gardenCells = () => (hasField() ? [...S.gd.pots, ...S.gd.raft] : S.gd.pots);
const atHarbor = () => (scene === 'sea' || scene === 'aboard') && Math.abs(S.boatX - (HARBOR_X + 40)) < 150;
const still = () => Math.abs(B.v) < 8;
function hullMax() {
  return S.leg && !S.leg.rest.hull ? 70 : 100;
}
const barnN = () => S.deb.filter(d => d.t === 'barn').length;
const gv = () => {
  S.gd.ver++;
};
function tire(n) {
  if (S.stamina < n) {
    toast("You're too tired. Eat something from your Bag, or get some sleep.");
    return false;
  }
  S.stamina -= n;
  return true;
}
const tobiDisc = n => Math.round(n * (hrt('tobi') >= 3 ? 0.8 : 1));
// ---- upkeep: things that grow on the Kettle overnight ----
function clearDeb(i) {
  const d = S.deb[i];
  if (!d) return;
  const sp = DSL[d.s],
    it = DYIELD[d.t],
    n = 1 + (S.upg.scraper >= 1 ? 1 : 0);
  S.deb.splice(i, 1);
  S.items[it] = (S.items[it] || 0) + n;
  S.leg.scraped = (S.leg.scraped || 0) + 1;
  const wx = S.boatX + sp.x,
    wy = WL + sp.y;
  floats.push({ x: wx, y: wy - 12, txt: `+${n} ${ITEMS[it].name}`, t: 0 });
  sparkBurst(wx, wy - 2, 8);
  AU.sfx('pickup');
}
function scrapeAt(i) {
  const d = S.deb[i];
  if (!d) return;
  if (!still()) {
    toast('Stop the Kettle first, then scrape.');
    return;
  }
  if (!tire(2)) return;
  const sp = DSL[d.s];
  const near =
    S.upg.scraper >= 2 ? S.deb.filter(e => e !== d && Math.hypot(DSL[e.s].x - sp.x, DSL[e.s].y - sp.y) < 44) : [];
  clearDeb(i);
  for (const e of near) {
    if (S.stamina < 1) break;
    S.stamina -= 1;
    clearDeb(S.deb.indexOf(e));
  }
  save();
}
function upkeepNight() {
  const r = rng(S.day * 313 + 5),
    n = 2 + (r() < 0.5 ? 1 : 0);
  let made = 0;
  for (let k = 0; k < n && S.deb.length < 8; k++) {
    const free = DSL.map((_, i) => i).filter(i => !S.deb.some(d => d.s === i));
    if (!free.length) break;
    const sl = free[Math.floor(r() * free.length)],
      ty = DTY[DSL[sl].k];
    S.deb.push({ s: sl, t: ty[Math.floor(r() * ty.length)] });
    made++;
  }
  // now and then moss creeps over a roof pot: that pot skips growing until it's cleared
  if (r() < 0.2) {
    const ps = petAboard('rescued') ? [] : S.gd.pots.filter(q => q.st !== 'dead' && !q.moss);
    if (ps.length) {
      ps[Math.floor(r() * ps.length)].moss = 1;
      made++;
      gv();
    }
  }
  return made;
}
// ---- the garden: Grandpa's roof pots and his raft at the harbor ----
const cropDays = cl => Math.max(2, CROPS[cl.crop].days - (cl.g ? 1 : 0));
function plotStage(cl) {
  if (cl.st !== 'crop') return -1;
  const d = cropDays(cl);
  return cl.age >= d ? 3 : cl.age === 0 ? 0 : cl.age / d < 0.5 ? 1 : 2;
}
const ripe = cl => cl.st === 'crop' && cl.age >= cropDays(cl);
const needsWater = cl => cl.st === 'crop' && !cl.moss && !cl.wat && !ripe(cl);
const readyToHarvest = cl => ripe(cl) && !cl.moss;
const emptyCell = cl => Object.assign(cl, { st: 'empty', crop: null, age: 0, wat: 0, g: 0, m: 0 });
function gardenDay() {
  const turned = S.day > 1 && (S.day - 1) % SEASON_LEN === 0;
  let rp = 0,
    withered = 0;
  for (const cl of gardenCells()) {
    if (cl.st !== 'crop') continue;
    if (turned && !cropInSeason(cl.crop, S.day)) {
      withered++;
      S.items.compost = (S.items.compost || 0) + 1;
      emptyCell(cl);
      continue;
    }
    if (cl.wat && !cl.moss) cl.age = Math.min(cl.age + 1, cropDays(cl));
    cl.wat = 0;
    if (ripe(cl)) rp++;
  }
  gv();
  return { ripe: rp, withered };
}
function harvest(cl) {
  if (ONE_KETTLE && S.gd.pots.includes(cl)) S.kettle.bedsHarvested = Math.min(12, S.kettle.bedsHarvested + 1);
  const cr = CROPS[cl.crop],
    id = cl.crop;
  let n = 1;
  if (cr.dbl && Math.random() < cr.dbl) n++;
  if (cl.m && Math.random() < 0.5) n++;
  S.items[id] = (S.items[id] || 0) + n;
  const gradeRoll = Math.random();
  const grade = gradeRoll < 0.02 ? 'gold' : gradeRoll < 0.12 ? 'silver' : null;
  if (grade) {
    const lots = (S.year.quality[id] ||= { silver: 0, gold: 0 });
    lots[grade] += n;
  }
  if (cr.regrow) {
    cl.age = cropDays(cl) - cr.regrow;
    cl.wat = 0;
  } else emptyCell(cl);
  return `+${n} ${cr.name}`;
}
function plant(cl) {
  const id = S.gd.sel;
  if (!id || !(S.seeds[id] > 0)) return "No seeds of that kind. Buy some at Marisol's.";
  if (!cropInSeason(id, S.day))
    return `${CROPS[id].name} seeds grow in ${CROPS[id].seasons.map(i => SEASONS[i]).join(' or ')}.`;
  S.seeds[id]--;
  Object.assign(cl, { st: 'crop', crop: id, age: 0, wat: 0, g: cl.g ? 1 : 0, m: 0 });
  if (S.gd.useG && S.items.guano > 0) {
    S.items.guano--;
    cl.g = 1;
  }
  if (S.gd.useM && S.items.moss > 0) {
    S.items.moss--;
    cl.m = 1;
  }
  S.leg.planted = 1;
  if (raining()) {
    cl.wat = 1;
    S.leg.watered = 1;
  }
  return `Planted ${CROPS[id].name}${cl.g ? ' with fertilizer' : ''}${cl.m ? (cl.g ? ' and moss' : ' with moss') : ''}`;
}
// one tap does whatever the spot needs most: clear it, harvest, water, or plant
function plotTap(g, i) {
  if (g === 'raft' && !hasField()) return '';
  const cl = S.gd[g][i];
  if (!cl) return '';
  let msg = '';
  if (cl.st === 'dead' || cl.st === 'cov' || cl.moss) {
    if (!tire(2)) return 'Too tired';
    if (ONE_KETTLE && g === 'pots') {
      if (!S.kettle.vent) AU.sfx('vent');
      S.kettle.vent = true;
    }
    const it = cl.moss || cl.st === 'dead' ? 'moss' : cl.cov === 'drift' ? 'driftwood' : 'shell',
      n = 1 + (S.upg.scraper >= 1 ? 1 : 0);
    S.items[it] = (S.items[it] || 0) + n;
    if (cl.moss) {
      cl.moss = 0;
      if (raining() && needsWater(cl)) {
        cl.wat = 1;
        S.leg.watered = 1;
      }
    } else emptyCell(cl);
    msg = `+${n} ${ITEMS[it].name}`;
    AU.sfx(ONE_KETTLE ? 'brush' : 'pickup');
  } else if (ripe(cl)) {
    msg = harvest(cl);
    AU.sfx('catch');
  } else if (cl.st === 'crop') {
    if (cl.wat) return `${CROPS[cl.crop].name}: watered today`;
    if (!tire(1)) return 'Too tired';
    cl.wat = 1;
    S.leg.watered = 1;
    msg = 'Watered';
    AU.sfx(ONE_KETTLE ? 'pour' : 'pickup');
  } else {
    msg = plant(cl);
    if (cl.st === 'crop') AU.sfx('pickup');
  }
  gv();
  return msg;
}
function jobUnlock(id) {
  const r = S.leg.rest;
  if (id === 'secondBay' && !r.pump) return 'Pump the hold first.';
  if (id === 'firstEnd' && (!r.engine || !S.lit.b1)) return 'Patch the engine and light Beacon One.';
  if (id === 'otherEnd' && !r.firstEnd) return 'Finish the first extension.';
  if (id === 'thirdBay' && (!r.secondBay || !r.firstEnd)) return 'Fit two bays and one extension.';
  if (id === 'pump' && (!S.leg.rest.hull || !S.lit.b1)) return 'Repair the hull and light Beacon One.';
  if (id === 'coil' && !S.leg.farmSold) return 'Sell a garden harvest to Marisol first.';
  if (ONE_KETTLE && id === 'coil') {
    const todo = [];
    if (!S.lit.b1) todo.push('Light Beacon One');
    if (S.kettle.bedsHarvested < 12) todo.push('Harvest greenhouse beds · ' + S.kettle.bedsHarvested + '/12');
    if (todo.length) return todo.join(' · ');
  }
  if (id === 'petCorner' && (!S.leg.rest.upper || hrt('tobi') < 4))
    return 'Requires a repaired galley and four hearts with Tobi.';
  return '';
}
function recordHarvestSale(value) {
  if (value > 0) {
    const first = !S.leg.farmSold;
    S.leg.farmSold = true;
    return first;
  }
}
const produceValue = () =>
  Object.keys(CROPS).reduce(
    (sum, id) =>
      sum + Object.entries(cropLots(id)).reduce((value, [grade, count]) => value + count * cropPrice(id, grade), 0),
    0
  );
function waterRoofCoil() {
  if (!S.leg.rest.coil) return 0;
  const dry = S.gd.pots.filter(needsWater);
  for (const cell of dry) cell.wat = 1;
  if (dry.length) {
    S.leg.watered = 1;
    gv();
  }
  return dry.length;
}
const gardenGroups = () => ['pots'].concat(hasField() && atHarbor() && still() ? ['raft'] : []);
function cellInfo(cl) {
  if (cl.moss) return ['Clear moss', 'cov'];
  if (cl.st === 'dead' || cl.st === 'cov') return ['Clear', 'cov'];
  if (cl.st === 'empty') {
    if (seasonOf(S.day) === 3) return ['Out of season', 'emp'];
    return [S.seeds[S.gd.sel] > 0 && cropInSeason(S.gd.sel, S.day) ? 'Plant' : 'Empty', 'emp'];
  }
  const days = cropDays(cl);
  const left = days - cl.age;
  const progress = `${left} watering day${left === 1 ? '' : 's'} left`;
  if (readyToHarvest(cl)) return ['Harvest', 'ripe', `${CROPS[cl.crop].sell} coins each`];
  return [cl.wat ? 'Watered today' : 'Water', cl.wat ? '' : 'dry', progress];
}
const plotKey = cl =>
  [cl.st, cl.cov || '', cl.crop || '', plotStage(cl), cl.st === 'crop' && cl.wat ? 1 : 0, cl.moss ? 1 : 0].join('|');
function cellHTML(g, i, cl) {
  const [label, style, progress] = cellInfo(cl);
  const name = cl.crop ? CROPS[cl.crop].name : label === 'Plant' ? CROPS[S.gd.sel].name : '';
  const description = [name, label, progress].filter(Boolean).join(' · ');
  return `<button class="plot ${style}" data-g="${g}" data-i="${i}" aria-label="${esc(description)}"><img src="${icon('plot', plotKey(cl))}" alt="">${cl.crop ? `<span class="plot-crop">${esc(name)}</span>` : ''}<span>${esc(label)}</span>${progress ? `<span class="plot-progress">${esc(progress)}</span>` : ''}</button>`;
}
let gmsg = '';
let gardenBed = 'pots';
let gardenExtras = false;
let showCovered = false;
function openGarden(keep, bed) {
  if (!S.leg.tarp) {
    toast('Pull the tarp off the Kettle first.');
    return;
  }
  const previous = keep && pB.contains(document.activeElement) ? document.activeElement.dataset : null;
  const sh = $('.sheet'),
    st = keep && sh ? sh.scrollTop : 0,
    grp = gardenGroups(),
    cells = grp.flatMap(g => S.gd[g]);
  const own = Object.keys(CROPS).filter(id => S.seeds[id] > 0 && cropInSeason(id, S.day));
  if (own.length && !own.includes(S.gd.sel)) S.gd.sel = own[0];
  if (bed) gardenBed = bed;
  if (!grp.includes(gardenBed)) gardenBed = 'pots';
  const dry = cells.filter(needsWater).length;
  const rp = cells.filter(readyToHarvest).length;
  const value = produceValue();
  const plots = S.gd[gardenBed];
  const coil =
    ONE_KETTLE && S.leg.rest.coil
      ? '<p class="note">Wicks water the greenhouse at dawn.</p>'
      : S.leg.rest.coil
        ? '<p class="note">The sprinkler waters all four roof pots at dawn.</p>'
        : '';
  const covered = plots.filter(cell => cell.st === 'cov').length;
  const panelStatus =
    gmsg ||
    (seasonOf(S.day) < 3
      ? 'Clear a spot, plant a seed, then water. Sell your harvest to Marisol.'
      : 'The garden rests in Winter. Fish, forage, or sell the harvest you saved.');
  let h = `<div class="tabs" aria-label="Garden beds">
    <button data-bed="pots" aria-pressed="${gardenBed === 'pots'}">${ONE_KETTLE ? 'Greenhouse' : 'Roof pots'}</button>
    <button ${hasField() ? '' : 'hidden'} data-bed="raft"  aria-pressed="${gardenBed === 'raft'}" ${grp.includes('raft') ? '' : 'disabled'}>Grandpa's raft</button>
    </div><p class="note garden-status" role="status" tabindex="-1">${dry} to water · ${rp} ready · ${Math.floor(S.stamina)} energy</p>
    <div class="acts garden-actions">
    ${dry ? `<button class="btn" data-g="waterall">Water all · ${dry} energy</button>` : ''}
    ${rp ? `<button class="btn" data-g="harvall">Harvest all · ${rp}</button>` : ''}
    </div>`;
  if (hasField() && !gmsg && gardenBed === 'pots' && !grp.includes('raft')) {
    h += '<p class="note">Stop beside Lantern Harbor to tend the raft.</p>';
  }
  h += `<div class="plots ${gardenBed === 'pots' ? 'pots' : ''}">${plots
    .map((cell, i) => (!showCovered && cell.st === 'cov' ? '' : cellHTML(gardenBed, i, cell)))
    .join('')}</div>`;
  if (gardenBed === 'pots' && coil) h += coil;
  if (covered)
    h += `<button class="btn alt" data-covered aria-expanded="${showCovered}">${showCovered ? 'Hide' : 'Show'} ${covered} covered plots</button>`;
  if (value) {
    h += `<p class="note">Produce in your Bag · ${fmt(value)} coins at Marisol's</p>
      ${atHarbor() && still() ? '<button class="btn big" data-g="sell">Sell at Marisol’s</button>' : '<p class="note">Dock at Lantern Harbor and choose Sell.</p>'}`;
  }
  h += `<p class="note" aria-live="polite">${esc(panelStatus)}</p>`;
  if (seasonOf(S.day) < 3) {
    h += own.length
      ? `<div class="seedbar" role="group" aria-label="Seeds to plant">${own.map(id => `<button data-seed="${id}" aria-pressed="${S.gd.sel === id}">${esc(CROPS[id].name)} ×${S.seeds[id]}</button>`).join('')}</div>`
      : `<p class="note">No seeds for this season in your Bag. Check Marisol’s shop.</p>`;
    if (!own.length && atHarbor() && still()) h += '<button class="btn alt" data-g="seeds">Shop for seeds</button>';
  }
  const fertilizer = [
    ['g', 'guano', 'Guano: one fewer watering day'],
    ['m', 'moss', 'Sea moss: a chance of an extra crop']
  ].filter(([, item]) => S.items[item] > 0);
  if (fertilizer.length) {
    h += `<details class="garden-extras" ${gardenExtras ? 'open' : ''}><summary>Fertilizer</summary>
      <div class="seedbar">${fertilizer
        .map(
          ([key, item, label]) =>
            `<button data-fert="${key}" aria-pressed="${!!S.gd['use' + key.toUpperCase()]}">${label} · ×${S.items[item]}</button>`
        )
        .join('')}</div></details>`;
  }
  const dl = daysLeft(S.day);
  if (seasonOf(S.day) < 3 && dl <= 4)
    h += `<p class="note">${SEASONS[seasonOf(S.day)]} ends in ${dl} day${dl === 1 ? '' : 's'}. Harvest before the season turns.</p>`;
  if (haveNeed(COMPOST_RECIPE))
    h += '<button class="btn alt" data-g="compost">Make Compost · 2 Guano + 1 Kelp</button>';
  if (S.items.compost && plots.some(cell => cell.st === 'empty' && !cell.g))
    h += '<button class="btn alt" data-g="dress">Apply Compost to the first empty plot</button>';
  panel('Garden', h);
  gmsg = '';
  const extras = pB.querySelector('.garden-extras');
  if (extras)
    extras.addEventListener('toggle', () => {
      gardenExtras = extras.open;
    });
  if (keep) {
    const sh2 = $('.sheet');
    if (sh2) sh2.scrollTop = st;
    if (previous) {
      const target = [...pB.querySelectorAll('button')].find(
        button =>
          Object.keys(previous).length &&
          Object.entries(previous).every(([key, value]) => button.dataset[key] === value)
      );
      (target || pB.querySelector('.garden-status')).focus({ preventScroll: true });
    }
  }
  pB.onclick = e => {
    const bedButton = e.target.closest('[data-bed]');
    if (bedButton && !bedButton.disabled) return openGarden(false, bedButton.dataset.bed);
    if (e.target.closest('[data-covered]')) {
      showCovered = !showCovered;
      return openGarden(true);
    }
    const sd = e.target.closest('[data-seed]');
    if (sd) {
      S.gd.sel = sd.dataset.seed;
      openGarden(true);
      return;
    }
    const fb = e.target.closest('[data-fert]');
    if (fb) {
      const k = 'use' + fb.dataset.fert.toUpperCase();
      S.gd[k] = S.gd[k] ? 0 : 1;
      openGarden(true);
      return;
    }
    const b = e.target.closest('[data-g]');
    if (!b || b.disabled) return;
    const g = b.dataset.g;
    if (g === 'sell' && atHarbor() && still()) return openHarbor('sell', '#harvest-sales');
    if (g === 'seeds' && atHarbor() && still()) return openHarbor('buy', '#seed-shop');
    if (g === 'compost' && haveNeed(COMPOST_RECIPE)) {
      useNeed(COMPOST_RECIPE);
      S.items.compost = (S.items.compost || 0) + 1;
      gmsg = 'Made Compost';
    } else if (g === 'dress' && S.items.compost) {
      const empty = plots.find(cell => cell.st === 'empty' && !cell.g);
      if (empty) {
        spendItem('compost', 1);
        empty.g = 1;
        gv();
        gmsg = 'Compost added';
      }
    } else if (g === 'waterall') {
      let n = 0;
      for (const cl of gardenGroups().flatMap(x => S.gd[x]))
        if (needsWater(cl)) {
          if (S.stamina < 1) break;
          S.stamina -= 1;
          cl.wat = 1;
          n++;
        }
      if (n) {
        S.leg.watered = 1;
        gv();
        AU.sfx('pickup');
      }
      gmsg = n ? `Watered ${n}` : 'Too tired';
    } else if (g === 'harvall') {
      let n = 0;
      for (const cl of gardenGroups().flatMap(x => S.gd[x]))
        if (readyToHarvest(cl)) {
          harvest(cl);
          n++;
        }
      if (n) {
        gv();
        AU.sfx('catch');
      }
      gmsg = `Harvested ${n}`;
    } else gmsg = plotTap(g, +b.dataset.i);
    save();
    openGarden(true);
  };
}
// ---- garden drawing (shared by the roof pots, the raft and the panel icons) ----
function drawPlot(c, cl, x, y) {
  c.fillStyle = cl.st === 'crop' && cl.wat ? '#4a2e26' : '#7a5238';
  rr(c, x - 6.5, y - 1.6, 13, 3.2, 1.6);
  c.fill();
  if (cl.st === 'crop' || cl.st === 'empty') {
    c.fillStyle = cl.g ? '#89a579' : '#b7855e';
    c.fillRect(x - 6.4, y + 0.6, 12.8, 1.3);
    c.fillStyle = '#d4a980';
    c.fillRect(x - 5.5, y + 0.6, 10.8, 0.45);
  }
  if (cl.st === 'crop' && cl.wat) {
    c.fillStyle = 'rgba(160,220,255,.45)';
    c.fillRect(x - 4, y - 1.2, 3, 0.7);
  }
  if (cl.st === 'cov') {
    if (cl.cov === 'drift') {
      c.fillStyle = '#a27150';
      rr(c, x - 7, y - 4.6, 14, 4, 2);
      c.fill();
      c.fillStyle = '#c8976c';
      c.fillRect(x - 5, y - 3.8, 8, 0.8);
      c.fillStyle = '#7a5038';
      circ(c, x + 6, y - 2.6, 1.4);
      c.fill();
    } else {
      c.fillStyle = '#e9e4dc';
      c.beginPath();
      for (let j = 0; j < 4; j++) {
        const cx = x - 5 + j * 3.4,
          h = 3.2 + (j % 2) * 1.2;
        c.moveTo(cx - 1.9, y);
        c.lineTo(cx, y - h);
        c.lineTo(cx + 1.9, y);
      }
      c.fill();
      c.fillStyle = '#8a8496';
      for (let j = 0; j < 4; j++) c.fillRect(x - 5.4 + j * 3.4, y - 3 - (j % 2) * 1.2, 0.8, 0.8);
    }
    return;
  }
  if (cl.st === 'dead') {
    c.strokeStyle = '#9a7a52';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(x - 2, y - 1);
    c.quadraticCurveTo(x - 3, y - 6, x - 6, y - 7);
    c.moveTo(x + 1, y - 1);
    c.quadraticCurveTo(x + 2, y - 7, x + 5, y - 6);
    c.moveTo(x - 0.5, y - 1);
    c.lineTo(x, y - 8);
    c.stroke();
    return;
  }
  if (cl.st === 'crop') {
    const s = plotStage(cl),
      cr = CROPS[cl.crop];
    const trellis = cl.crop === 'moonbean' || cl.crop === 'seapea' || cl.crop === 'duskgrape';
    if (trellis) {
      c.fillStyle = '#8a5a3a';
      c.fillRect(x + 3.6, y - 15, 1, 14);
    }
    if (s === 0) {
      c.fillStyle = '#d9b47a';
      for (const dx of [-3, 0, 3]) {
        circ(c, x + dx, y - 1.8, 0.8);
        c.fill();
      }
    } else {
      const k = s === 1 ? 0.45 : s === 2 ? 0.78 : 1,
        hgt = (trellis ? 12 : ['seawheat', 'seacorn'].includes(cl.crop) ? 10 : 7) * k;
      c.strokeStyle = cr.l;
      c.lineWidth = 0.9;
      c.beginPath();
      c.moveTo(x, y - 1);
      c.lineTo(x, y - 1 - hgt);
      c.stroke();
      c.fillStyle = cr.l;
      ell(c, x - 2.4 * k - 0.6, y - 1 - hgt * 0.75, 2.6 * k, 1.3 * k);
      c.fill();
      ell(c, x + 2.4 * k + 0.6, y - 1 - hgt * 0.9, 2.6 * k, 1.3 * k);
      c.fill();
      if (s >= 2) {
        ell(c, x - 1.6, y - 1 - hgt * 0.4, 2.2 * k, 1.1 * k);
        c.fill();
        ell(c, x + 1.8, y - 1 - hgt * 0.5, 2.2 * k, 1.1 * k);
        c.fill();
      }
      if (s === 3) {
        if (cl.crop === 'radish') {
          c.fillStyle = '#f07aa0';
          ell(c, x, y - 2.4, 2.8, 2.3);
          c.fill();
          c.fillStyle = '#ffd1e0';
          c.fillRect(x - 1.4, y - 3.6, 1, 1);
        } else if (cl.crop === 'lettuce') {
          c.fillStyle = '#8fd86a';
          circ(c, x, y - 3.6, 3.8);
          c.fill();
          c.fillStyle = '#c4f0a0';
          circ(c, x - 1, y - 4.6, 1.6);
          c.fill();
        } else if (cl.crop === 'potato') {
          c.fillStyle = '#d8b07a';
          ell(c, x - 2.6, y - 1.2, 2.2, 1.6);
          c.fill();
          ell(c, x + 2.4, y - 1.4, 2, 1.5);
          c.fill();
        } else if (cl.crop === 'moonbean') {
          c.fillStyle = '#c4b8f6';
          for (const dy of [5, 9, 13]) {
            ell(c, x + 2, y - dy, 1, 2.2);
            c.fill();
          }
        } else {
          c.fillStyle = cl.crop === 'cauli' ? '#fff0ea' : cr.l;
          const cluster = cr.regrow && cl.crop !== 'seacorn';
          ell(c, x, y - (cluster ? 5.5 : 3.9), cluster ? 2.3 : 4.1, cluster ? 3.4 : 2.8);
          c.fill();
          c.fillStyle = '#f5a6a0';
          for (const [dx, dy] of [
            [-1.4, -5],
            [1.2, -3.6],
            [0.2, -5.8]
          ]) {
            circ(c, x + dx, y + dy, 0.7);
            c.fill();
          }
        }
        c.fillStyle = '#fff6c8';
        const sx = x + 5.4,
          sy = y - 10;
        c.beginPath();
        c.moveTo(sx, sy - 2.2);
        c.lineTo(sx + 0.6, sy - 0.6);
        c.lineTo(sx + 2.2, sy);
        c.lineTo(sx + 0.6, sy + 0.6);
        c.lineTo(sx, sy + 2.2);
        c.lineTo(sx - 0.6, sy + 0.6);
        c.lineTo(sx - 2.2, sy);
        c.lineTo(sx - 0.6, sy - 0.6);
        c.closePath();
        c.fill();
      }
    }
  }
  if (cl.moss) {
    c.fillStyle = '#5f9a4e';
    ell(c, x, y - 2, 6, 2.4);
    c.fill();
    c.fillStyle = '#86c06a';
    circ(c, x - 2, y - 2.8, 1.1);
    c.fill();
    circ(c, x + 2.5, y - 2.4, 0.9);
    c.fill();
  }
}
const raftDue = () => ONE_KETTLE && !hasField() && S.day >= 12 && S.leg.tarp;
function drawSunkenRaft(c, x, y) {
  c.save();
  c.translate(x, y);
  c.rotate(S.kettle.raft === 'braced' ? 0.025 : 0.09);
  c.fillStyle = '#70485a';
  c.fillRect(0, 0, 124, 9);
  for (let i = 0; i < 10; i++) {
    c.fillStyle = i % 2 ? '#c88658' : '#e3ac79';
    c.fillRect(i * 12, -3, 11, 7);
  }
  c.fillStyle = '#754855';
  c.fillRect(6, -23, 5, 25);
  c.strokeStyle = '#ffda99';
  c.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(7, -20 + i * 3);
    c.quadraticCurveTo(24, 5, 53 + i * 6, 0);
    c.stroke();
  }
  c.restore();
}
function drawRaft(c, P) {
  if (raftDue()) {
    const x = RAFT_X - camX;
    if (x < -160 || x > VW + 20) return;
    drawSunkenRaft(c, x, WL - 8);
    return;
  }
  if (!hasField()) return;
  const x0 = RAFT_X - camX;
  if (x0 < -RAFT_W - 30 || x0 > VW + 30) return;
  cached(c, 'raft', LIQ + ':' + S.gd.ver, x0 - 10, WL - 100, RAFT_W + 20, 110, c => raftBody(c, P, x0));
  pane(x0 + 162, WL - 36, 9, 8, 2);
  if (P.li > 0.1) glows.push({ x: x0 + 166.5, y: WL - 32, r: 22, c: [255, 205, 120], a: 0.3 * P.li });
}
function raftBody(c, P, x0) {
  const wd = '#9a6a46',
    wdD = '#6d4428',
    wdL = '#c08a5a',
    yd = WL - 4;
  // logs and rope bindings
  c.fillStyle = '#8a5a3a';
  rr(c, x0, yd, RAFT_W, 7, 3.5);
  c.fill();
  c.fillStyle = wdL;
  c.fillRect(x0 + 3, yd + 1, RAFT_W - 6, 1.2);
  c.fillStyle = 'rgba(60,35,25,.5)';
  for (let x = x0 + 14; x < x0 + RAFT_W; x += 19) c.fillRect(x, yd + 0.5, 0.8, 6);
  c.fillStyle = '#d9c7a4';
  for (let x = x0 + 24; x < x0 + RAFT_W - 10; x += 46) {
    c.fillRect(x, yd - 0.5, 2, 8);
    c.fillRect(x + 3, yd - 0.5, 2, 8);
  }
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  rr(c, x0, yd, RAFT_W, 7, 3.5);
  c.stroke();
  // stepped planting shelves: three rows of eight
  for (let r = 0; r < 3; r++) {
    const xs = x0 + 10 + r * 5,
      yb = yd - r * 24;
    if (r) {
      c.fillStyle = wdD;
      for (const px of [xs + 2, xs + 64, xs + 126]) c.fillRect(px, yb, 2.2, yd - yb);
      c.fillStyle = wd;
      rr(c, xs - 2, yb, 134, 3, 1.2);
      c.fill();
    }
    c.fillStyle = '#7a4e36';
    rr(c, xs, yb - 5, 130, 5.5, 1.5);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.12)';
    c.fillRect(xs + 1, yb - 4.6, 128, 0.8);
    for (let col = 0; col < 8; col++) drawPlot(c, S.gd.raft[r * 8 + col], xs + 8 + col * 16.2, yb - 5);
  }
  // ladder up the shelves
  c.strokeStyle = wdD;
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(x0 + 3, yd);
  c.lineTo(x0 + 3, yd - 52);
  c.moveTo(x0 + 8, yd);
  c.lineTo(x0 + 8, yd - 52);
  for (let y = yd - 6; y > yd - 52; y -= 7) {
    c.moveTo(x0 + 3, y);
    c.lineTo(x0 + 8, y);
  }
  c.stroke();
  // Grandpa's tool shed
  const sx = x0 + 152;
  c.fillStyle = '#c9a274';
  rr(c, sx, yd - 40, 34, 40, 2);
  c.fill();
  c.fillStyle = 'rgba(80,50,30,.25)';
  for (let i = 0; i < 5; i++) c.fillRect(sx + 3 + i * 7, yd - 39, 0.8, 38);
  c.strokeStyle = OUT;
  c.lineWidth = 0.9;
  rr(c, sx, yd - 40, 34, 40, 2);
  c.stroke();
  c.fillStyle = '#3f6f6a';
  c.beginPath();
  c.moveTo(sx - 5, yd - 38);
  c.lineTo(sx + 17, yd - 54);
  c.lineTo(sx + 39, yd - 38);
  c.closePath();
  c.fill();
  c.stroke();
  c.fillStyle = '#3b3458';
  rr(c, sx + 9, yd - 37, 11, 10, 2);
  c.fill();
  c.fillStyle = mixcS([150, 190, 230], [255, 215, 122], P.li);
  rr(c, sx + 10, yd - 36, 9, 8, 2);
  c.fill();
  c.fillStyle = '#6d4428';
  rr(c, sx + 23, yd - 24, 8, 24, 1.2);
  c.fill();
  // watering can and a rake
  c.fillStyle = '#7fa8b8';
  rr(c, sx - 14, yd - 7, 9, 7, 2);
  c.fill();
  c.strokeStyle = '#7fa8b8';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(sx - 6, yd - 5);
  c.lineTo(sx - 2, yd - 9);
  c.stroke();
  c.strokeStyle = wdD;
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(sx + 36, yd);
  c.lineTo(sx + 40, yd - 30);
  c.stroke();
}
// shapes=1: the debris itself (baked into the boat sprite); hint=1: the twinkle that teaches tapping (live)
// deck = 0 leaves out the deck spots: in the cut-away cabin the deck line is the rooms' floor
function drawDebris(c, shapes = 1, hint = 1, deck = 1) {
  hint = hint && S.day <= 4 && still();
  const pa = 0.35 + 0.35 * Math.sin(T * 3);
  for (const d of S.deb) {
    const p = DSL[d.s],
      x = p.x,
      y = p.y;
    if (!deck && p.k === 'deck') continue;
    if (!shapes);
    else if (d.t === 'barn') {
      c.fillStyle = '#e9e4dc';
      c.beginPath();
      for (let j = 0; j < 4; j++) {
        const cx = x - 5 + j * 3.4,
          h = 2.8 + (j % 2) * 1.2;
        c.moveTo(cx - 1.8, y + 1);
        c.lineTo(cx, y + 1 - h);
        c.lineTo(cx + 1.8, y + 1);
      }
      c.fill();
    } else if (d.t === 'moss') {
      c.fillStyle = '#5f9a4e';
      ell(c, x, y, 7, 2.2);
      c.fill();
      c.fillStyle = '#86c06a';
      circ(c, x - 2.5, y - 0.8, 1.2);
      c.fill();
      circ(c, x + 3, y - 0.6, 1);
      c.fill();
    } else if (d.t === 'guano') {
      c.fillStyle = '#f4f2ec';
      ell(c, x - 2.5, y - 0.6, 2.4, 1.2);
      c.fill();
      ell(c, x + 2.2, y - 0.4, 1.8, 1);
      c.fill();
      circ(c, x + 0.2, y - 1.8, 1);
      c.fill();
    } else {
      c.fillStyle = '#a27150';
      rr(c, x - 8, y - 3, 16, 4.4, 2.2);
      c.fill();
      c.fillStyle = '#c8976c';
      c.fillRect(x - 5, y - 2.2, 8, 0.8);
      c.strokeStyle = '#7a6a5a';
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(x - 2, y - 3);
      c.lineTo(x - 6, y - 8);
      c.stroke();
    }
    if (hint) {
      c.fillStyle = `rgba(255,255,255,${pa})`;
      const hy = y - 9;
      c.beginPath();
      c.moveTo(x, hy - 3);
      c.lineTo(x + 0.9, hy - 0.9);
      c.lineTo(x + 3, hy);
      c.lineTo(x + 0.9, hy + 0.9);
      c.lineTo(x, hy + 3);
      c.lineTo(x - 0.9, hy + 0.9);
      c.lineTo(x - 3, hy);
      c.lineTo(x - 0.9, hy - 0.9);
      c.closePath();
      c.fill();
    }
  }
}
function drawTarp(c) {
  const canvasFold = c.createLinearGradient(-97, -160, 14, -80);
  canvasFold.addColorStop(0, '#a5bdcf');
  canvasFold.addColorStop(0.3, '#547998');
  canvasFold.addColorStop(0.56, '#809dad');
  canvasFold.addColorStop(1, '#405974');
  c.fillStyle = canvasFold;
  c.beginPath();
  c.moveTo(-114, -62);
  c.quadraticCurveTo(-118, -120, -98, -152);
  c.quadraticCurveTo(-40, -172, 18, -160);
  c.quadraticCurveTo(48, -150, 52, -112);
  c.lineTo(54, -74);
  c.quadraticCurveTo(30, -80, 8, -72);
  c.quadraticCurveTo(-20, -82, -46, -70);
  c.quadraticCurveTo(-80, -78, -114, -62);
  c.closePath();
  c.fill();
  c.strokeStyle = OUT;
  c.lineWidth = 1;
  c.stroke();
  c.strokeStyle = '#8aa2c2';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-88, -150);
  c.quadraticCurveTo(-96, -110, -84, -80);
  c.moveTo(-40, -164);
  c.quadraticCurveTo(-48, -120, -40, -78);
  c.moveTo(12, -160);
  c.quadraticCurveTo(4, -120, 12, -76);
  c.stroke();
  c.strokeStyle = '#56698a';
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(-64, -158);
  c.quadraticCurveTo(-70, -116, -62, -76);
  c.moveTo(-14, -164);
  c.quadraticCurveTo(-20, -118, -14, -76);
  c.stroke();
  c.strokeStyle = '#d9c7a4';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(-114, -66);
  c.lineTo(-118, -28);
  c.moveTo(52, -78);
  c.lineTo(58, -30);
  c.moveTo(-70, -74);
  c.lineTo(-74, -28);
  c.stroke();
}
function drawClutter(c) {
  for (const k of S.leg.clutter) {
    const cl = CLUT[k],
      x = cl.x;
    if (cl.k === 'crate') {
      c.fillStyle = '#b07a4a';
      rr(c, x - 10, -40, 12, 12, 1.5);
      c.fill();
      rr(c, x, -40, 11, 12, 1.5);
      c.fill();
      rr(c, x - 6, -51, 12, 11, 1.5);
      c.fill();
      c.strokeStyle = 'rgba(80,50,30,.6)';
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(x - 10, -40);
      c.lineTo(x + 2, -28);
      c.moveTo(x - 6, -51);
      c.lineTo(x + 6, -40);
      c.stroke();
    } else if (cl.k === 'dust') {
      c.fillStyle = 'rgba(150,140,150,.85)';
      ell(c, x, -29.5, 9, 2.6);
      c.fill();
      circ(c, x - 4, -31, 2.4);
      c.fill();
      circ(c, x + 3, -31.4, 2.8);
      c.fill();
    } else if (cl.k === 'bed') {
      c.fillStyle = '#a27150';
      rr(c, x - 9, -45, 10, 9, 1.5);
      c.fill();
      c.fillStyle = '#c9a274';
      rr(c, x + 2, -49, 12, 13, 1.5);
      c.fill();
      c.fillStyle = '#8f98a8';
      rr(c, x + 4, -54, 7, 5, 1);
      c.fill();
    } else if (cl.k === 'web') {
      c.strokeStyle = 'rgba(240,240,255,.7)';
      c.lineWidth = 0.5;
      c.beginPath();
      for (let a = 0; a < 5; a++) {
        c.moveTo(x + 9, -83);
        c.lineTo(x + 9 - Math.cos(a * 0.38) * 14, -83 + Math.sin(a * 0.38) * 14);
      }
      for (const r2 of [5, 9, 13]) {
        c.moveTo(x + 9, -83 + r2);
        c.arc(x + 9, -83, r2, Math.PI / 2, Math.PI);
      }
      c.stroke();
    }
  }
}
function drawNet(c) {
  if (!S.leg.clutter.includes(4)) return;
  const x = CLUT[4].x;
  c.fillStyle = '#7a8a6a';
  ell(c, x, -31, 11, 3.2);
  c.fill();
  c.strokeStyle = '#c9d4b0';
  c.lineWidth = 0.6;
  c.beginPath();
  for (let i = -9; i <= 9; i += 3) {
    c.moveTo(x + i, -33.5);
    c.lineTo(x + i + 2, -28.5);
  }
  c.stroke();
  c.fillStyle = '#e8574a';
  circ(c, x + 7, -33, 1.6);
  c.fill();
}
function drawBoardedUpper(c) {
  c.fillStyle = '#5a4a5e';
  rr(c, -88, -131, 106, 43, 2);
  c.fill();
  c.fillStyle = 'rgba(0,0,0,.25)';
  c.fillRect(-88, -131, 106, 6);
  c.fillStyle = '#a27150';
  for (const [y, a] of [
    [-118, -0.08],
    [-104, 0.06]
  ]) {
    c.save();
    c.translate(-35, y);
    c.rotate(a);
    rr(c, -52, -3, 104, 6, 1.5);
    c.fill();
    c.restore();
  }
  c.fillStyle = '#e8e2d4';
  c.font = '600 7px Fredoka, sans-serif';
  c.textAlign = 'center';
  c.fillText('Boarded up · ask Tobi', -35, -93);
}
function uncover() {
  if (S.leg.tarp) return;
  S.leg.tarp = 1;
  gv();
  AU.sfx('chime');
  sparkBurst(S.boatX - 30, WL - 110, 26);
  sparkBurst(S.boatX - 60, WL - 70, 14);
  toast('There she is: the Kettle. Tired, but she floats.');
  if (ONE_KETTLE) enterCabin();
  save();
}
// generous on purpose: a finger tap, or walking until the deck ends, should still count as "next to it"
// how far x is from a junk pile; the last one also counts from anywhere past it
const clutDist = (k, x) => (CLUT[k].end && x > CLUT[k].x ? 0 : Math.abs(CLUT[k].x - x));
function nearClutter(x) {
  let best = null,
    bd = 20;
  for (const k of S.leg.clutter) {
    const d = clutDist(k, x);
    if (d < bd) {
      bd = d;
      best = k;
    }
  }
  return best;
}
function clearClutter(k) {
  const L = S.leg,
    i = L.clutter.indexOf(k);
  if (i < 0) return;
  if (!tire(2)) return;
  L.clutter.splice(i, 1);
  const cl = CLUT[k];
  let msg = '';
  if (cl.k === 'crate') {
    S.items.driftwood = (S.items.driftwood || 0) + 2;
    msg = '+2 Driftwood';
  } else if (cl.k === 'dust') {
    S.coins += 25;
    msg = '+25 coins under the dust';
  } else if (cl.k === 'bed') {
    S.items.tea = (S.items.tea || 0) + 2;
    msg = '+2 Moonleaf tea';
  } else if (cl.k === 'net') {
    S.items.kelp = (S.items.kelp || 0) + 2;
    msg = ONE_KETTLE ? '+2 Kelp · 4 workbench plans' : '+2 Kelp';
  } else {
    msg = "A page of Grandpa's logbook";
    if (!S.notes.includes(0)) {
      S.notes.push(0);
      setTimeout(() => openNote(0), 350);
    }
  }
  floats.push({ x: S.boatX + cl.x, y: WL - 58, txt: msg, t: 0 });
  sparkBurst(S.boatX + cl.x, WL - 40, 10);
  AU.sfx('pickup');
  if (!L.clutter.length) {
    setTimeout(
      () =>
        toast(
          ONE_KETTLE
            ? 'All tidy. The cabin and workshop feel like home.'
            : "The cabin is clean. Grandpa's bed is ready."
        ),
      400
    );
    AU.sfx('goal');
  }
  save();
}
// taps on the sea view: the tarp, things to scrape, friends, the roof pots, the raft, or the Kettle itself
function seaTap(px, py) {
  if (scene !== 'sea' || paused) return;
  const p = screenToLocal(px, py),
    wx = S.boatX + p.x,
    wy = boatPos.y + p.y,
    onBoat = p.x > -124 && p.x < 144 && p.y > -172 && p.y < 12;
  if (!S.leg.tarp) {
    if (onBoat) uncover();
    else friendTap(px, py);
    return;
  }
  if (kettle) {
    if (kettle.hit(p)) {
      enterCabin();
      return;
    }
    if (friendTap(px, py)) return;
    const src = nearbyYearSource();
    if (src && Math.abs(wx - src.x) < 28 && Math.abs(wy - WL) < 25) return gatherYearSource(src);
    if (surpriseTap(wx, wy)) return;
    if (raftDue() && wx > RAFT_X - 6 && wx < RAFT_X + 130 && Math.abs(wy - WL) < 28)
      return toast('Tobi is waiting at the Slipway.');
    if (hasField() && wx > RAFT_X - 6 && wx < RAFT_X + RAFT_W + 6 && wy > WL - 100 && wy < WL + 8)
      openGarden(false, 'raft');
    return;
  }
  let bi = -1,
    bd = 24;
  S.deb.forEach((d, i) => {
    const q = DSL[d.s],
      dd = Math.hypot(q.x - p.x, q.y - p.y);
    if (dd < bd) {
      bd = dd;
      bi = i;
    }
  });
  if (bi >= 0) {
    scrapeAt(bi);
    return;
  }
  if (mailboxTap(p)) return;
  if (pipHit(p)) {
    pipTap();
    return;
  }
  if (friendTap(px, py)) return; // after the Kettle's own spots, so a friend behind her doesn't steal the tap
  const source = nearbyYearSource();
  if (!onBoat && source && Math.abs(wx - source.x) < 28 && Math.abs(wy - WL) < 25) return gatherYearSource(source);
  if (!ONE_KETTLE && p.x > -92 && p.x < -30 && p.y > -170 && p.y < -134) {
    openGarden(false, 'pots');
    return;
  }
  if (surpriseTap(wx, wy)) return;
  if (onBoat) {
    openLog('kettle');
    return;
  }
  if (hasField() && wx > RAFT_X - 6 && wx < RAFT_X + RAFT_W + 6 && wy > WL - 100 && wy < WL + 8)
    openGarden(false, 'raft');
}
function kettleHTML() {
  const L = S.leg,
    hm = hullMax(),
    cap = Math.min(80, hm),
    canPatch = S.hull < cap - 0.5 && (S.items.driftwood || 0) >= 2;
  let h = `<p>Grandpa Wren's Kettle. Tobi does the big repairs at his slipway in the harbor, one job a night.</p><h3>Restoring her</h3>`;
  h += REST.filter(j => !j.growth || L.rest[j.id] || !jobUnlock(j.id))
    .map(
      r =>
        `<div class="goal ${L.rest[r.id] ? 'done' : ''}"><i>${L.rest[r.id] ? '✓' : ''}</i><span>${esc(r.name)} <span class="note">· ${L.rest[r.id] ? 'done' : L.pend === r.id ? (ONE_KETTLE && S.kettle.nights === 2 ? 'Two nights left' : 'Ready tomorrow') : `${tobiDisc(r.cost)} coins and ${esc(needStr(r.mat))} at Tobi's`}</span></span></div>`
    )
    .join('');
  h += `<h3>Hull ${Math.round(S.hull)}/${hm}</h3><div class="row"><img src="${icon('item', 'driftwood')}" alt=""><div><div class="nm">Patch it yourself</div><div class="sub">2 driftwood mends 10, up to ${cap}. Tobi can mend it all the way${hm < 100 ? ' once the hull is re-planked' : ''}. You have ${S.items.driftwood || 0} driftwood.</div></div><button class="btn" data-act="patch" ${canPatch ? '' : 'disabled'}>Patch</button></div>`;
  const nb = barnN();
  h += `<h3>Upkeep</h3><p>${S.deb.length ? `${S.deb.length} spot${S.deb.length > 1 ? 's' : ''} to scrape on the Kettle.` : 'Nothing to scrape right now.'} Barnacles, moss, snagged driftwood and seabird droppings appear overnight. Stop the boat and tap them: 2 energy each, and they give materials.${nb >= 5 ? ` <b>${nb} barnacle patches are slowing the Kettle down.</b>` : ''}</p>`;
  return h;
}
function legacyObj() {
  const L = S.leg,
    home = HARBOR_X + 40;
  if (!L.tarp) return { t: '★ Pull the tarp off the Kettle', x: home };
  if (ONE_KETTLE && !S.kettle.vent) return { t: '★ Clear a greenhouse bed', x: null };
  if (!ONE_KETTLE && L.clutter.length) return { t: `★ Clear out the cabin · ${5 - L.clutter.length}/5`, x: home };
  if (S.day === 1) return { t: "★ Sleep in Grandpa Wren's bed", x: home };
  if (!ONE_KETTLE && S.gd.pots.some(q => q.st === 'dead')) return { t: "★ Clear Grandpa's roof pots", x: null };
  if (!L.planted && (Object.keys(CROPS).some(id => S.seeds[id] > 0 && cropInSeason(id, S.day)) || seasonOf(S.day) < 3))
    return { t: ONE_KETTLE ? '★ Plant in the greenhouse' : '★ Plant seeds in the pots and on the raft', x: home };
  if (!L.watered && [...S.gd.pots, ...S.gd.raft].some(needsWater)) return { t: '★ Water your seedlings', x: null };
  if (!L.farmSold && produceValue()) return { t: '★ Sell your first harvest to Marisol', x: home };
  return null;
}
