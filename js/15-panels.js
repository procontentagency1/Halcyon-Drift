'use strict';
/* Halcyon Drift · 15-panels.js
   Panels: the modal itself, harbor, bag, cooking, crafting, sleep, decorating, menu.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= panels ================= */
const pnl = $('#panel'),
  pT = $('#pT'),
  pB = $('#pB');
let onClose = null;
// kind: 'glass' (shops, galley, Bag, helm, settings) or 'paper' (the Log, letters, the chart, the day's summary, scenes)
function panel(title, html, close, kind = 'glass') {
  if (scene === 'shore') cancelShoreWalk();
  pnl.querySelector('.sheet').classList.toggle('paper', kind === 'paper');
  pB.onclick = null;
  pB.oninput = null;
  const fresh = pnl.hidden;
  if (kind === 'paper' && (fresh || pT.textContent !== title)) AU.sfx('page');
  pT.textContent = title;
  pB.innerHTML = html;
  pnl.hidden = false;
  if (fresh && scene === 'shore') $('#pX').focus({ preventScroll: true });
  if (fresh) pnl.querySelector('.sheet').scrollTop = 0; // a newly opened panel starts at the top; a redraw keeps its place
  paused = true;
  onClose = close || null;
  for (const k2 in I) I[k2] = 0;
}
function closePanel() {
  pnl.hidden = true;
  paused = false;
  const f = onClose;
  onClose = null;
  save();
  if (f) f();
  else if (scene === 'shore' && shoreActions().length) el.act.focus({ preventScroll: true });
}
$('#pX').addEventListener('click', closePanel);
// A bottom sheet (phones) closes with a swipe down on its header; it follows the finger on the way.
{
  const sh = pnl.querySelector('.sheet'),
    hd = sh.querySelector('header');
  let y0 = null;
  hd.addEventListener('pointerdown', e => {
    if (e.target.closest('button') || getComputedStyle(sh.querySelector('.grab')).display === 'none') return;
    y0 = e.clientY;
    try {
      hd.setPointerCapture(e.pointerId);
    } catch (er) {}
  });
  hd.addEventListener('pointermove', e => {
    if (y0 !== null) sh.style.transform = `translateY(${Math.max(0, e.clientY - y0)}px)`;
  });
  const end = e => {
    if (y0 === null) return;
    const dy = e.clientY - y0;
    y0 = null;
    sh.style.transform = '';
    if (dy > 70) closePanel();
  };
  hd.addEventListener('pointerup', end);
  hd.addEventListener('pointercancel', end);
}
pnl.addEventListener('click', e => {
  if (e.target === pnl) closePanel();
  const b = e.target.closest('[data-close]');
  if (b) closePanel();
});
const needStr = need =>
  Object.entries(need)
    .map(([id, n]) => (id === 'rare' ? `${n} rare fish (120+ coins)` : `${n} ${ITEMS[id].name}`))
    .join(', ');
const haveNeed = need =>
  Object.entries(need).every(([id, n]) =>
    id === 'rare' ? S.hold.some(f => FM[f.id].price >= 120) : (S.items[id] || 0) >= n
  );
function useNeed(need) {
  for (const [id, n] of Object.entries(need)) {
    if (id === 'rare') {
      const i = S.hold.findIndex(f => FM[f.id].price >= 120);
      S.hold.splice(i, 1);
    } else spendItem(id, n);
  }
}
function fishPrice(f) {
  const base = FM[f.id].price * [1, 1.25, 1.6][f.stars - 1];
  const n = S.sold[f.id] || 0;
  return Math.max(1, Math.round(base * Math.pow(0.95, Math.max(0, n - 9)) * (hrt('marisol') >= 3 ? 1.1 : 1)));
}

let harborBack = 'friends'; // the tab a chat or gift returns to
// focus: a CSS selector to scroll to and highlight, for panels opened by tapping something (see focusIn)
// Quantity buttons (0.6.3.2): 1, 5 and All for selling; 1, 5 and 10 for buying. Each carries data-n.
function qtyBtns(act, id, have, unitPrice, buy, attrs = '') {
  const ns = buy ? [1, 5, 10] : [1, 5].filter(n => n < have).concat([have]);
  return `<div class="acts qty">${ns
    .map((n, i) => {
      const off = buy && S.coins < unitPrice * n;
      const label = buy
        ? n === 1
          ? `${unitPrice} coins`
          : `×${n} · ${fmt(unitPrice * n)}`
        : n === have && n > 1
          ? `All ${n}`
          : `Sell ${n}`;
      return `<button class="btn${i < ns.length - 1 ? ' alt' : ''}" data-act="${act}" data-id="${id}" data-n="${n}" ${attrs} ${off ? 'disabled' : ''}>${label}</button>`;
    })
    .join('')}</div>`;
}
function bulkCostHint(price) {
  return [1, 5, 10].map(n => costHint(price * n, {}, '', n === 1 ? '' : `For ×${n}`)).join('');
}
function openHarbor(tab = 'sell', focus = null) {
  if (tab === 'mira') return openMiraMove();
  if (!tab.startsWith('gift:')) harborBack = tab;
  const tabs = [
    ['sell', 'Sell'],
    ['buy', 'Shop'],
    ['tobi', 'Slipway'],
    ...(atLanternHarbor() && !S.lagoonVisited ? [['mira', 'Adoption']] : []),
    ['friends', 'Friends'],
    ['requests', 'Requests']
  ];
  const disc = tobiDisc;
  let h = `<div class="tabs">${tabs.map(([id, n]) => `<button aria-pressed="${id === tab}" data-tab="${id}">${n}</button>`).join('')}</div>`;
  if (canStepAshore() && B.docked) h = '<button class="btn big wide" data-act="step-ashore">Step ashore</button>' + h;
  if (tab === 'sell') {
    const groups = {};
    S.hold.forEach(f => {
      const key = f.id + '|' + f.stars;
      (groups[key] = groups[key] || { f, n: 0 }).n++;
    });
    h += npcCard('marisol');
    h += '<h3 id="harvest-sales">Garden harvest</h3>';
    if (!produceValue()) h += '<p class="note">Bring in a harvest and Marisol will buy it here.</p>';
    for (const id of Object.keys(CROPS))
      for (const [grade, count] of Object.entries(cropLots(id))) {
        if (!count) continue;
        const value = cropPrice(id, grade);
        h += `<div class="row"><img src="${icon('item', id)}" alt=""><div><div class="nm">${ITEMS[id].name}${grade === 'normal' ? '' : ' · ' + grade}</div><div class="sub">×${count} · ${value} coins each</div></div>${qtyBtns('sellm', id, count, value, false, `data-grade="${grade}"`)}</div>`;
      }
    h += `<p>Fish hold ${S.hold.length}/${holdCap()}. Prices drop a little after 10 of one kind in a day.</p>`;
    if (S.hold.length)
      h += `<button class="btn big" data-act="sellall">Sell all fish · ${fmt(S.hold.reduce((a, f) => a + fishPrice(f), 0))} coins</button>`;
    for (const { f, n } of Object.values(groups))
      h += `<div class="row"><img src="${icon('fish', f.id)}" alt=""><div><div class="nm">${esc(FM[f.id].name)} ${'★'.repeat(f.stars)}</div><div class="sub">×${n} · ${fishPrice(f)} coins each</div></div>${qtyBtns('sellf', f.id, n, 0, false, `data-st="${f.stars}"`)}</div>`;
    for (const id of Object.keys(ITEMS).filter(key => !CROPS[key] && ITEMS[key].sell !== undefined))
      if (S.items[id])
        h += `<div class="row"><img src="${icon('item', id)}" alt=""><div><div class="nm">${ITEMS[id].name}</div><div class="sub">×${S.items[id]} · ${ITEMS[id].sell} coins each · keep some for crafting</div></div>${qtyBtns('sellm', id, S.items[id], ITEMS[id].sell)}</div>`;
    if (!S.hold.length) h += `<p>No fish to sell yet. Sail out, press Cast, and bring something back.</p>`;
  } else if (tab === 'buy') {
    const fuelCost = n => Math.ceil(Math.min(n, 100 - S.fuel) * FUEL_PRICE),
      full = fuelCost(100),
      some = fuelCost(25);
    h += `<h3>Supplies</h3><div class="row" id="fuel-row"><img src="${icon('item', 'scrap')}" alt=""><div><div class="nm">Fuel</div><div class="sub">${Math.round(S.fuel)}/100 now · ${FUEL_PRICE} coins a unit${S.day < FREE_FUEL_DAYS ? ' · free top-up each morning this week' : ''}${S.fuel >= 100 ? '<span class="note cost-hint">Tank is full</span>' : costHint(full, {}, '', 'Fill up')}${S.fuel < 75 ? costHint(some, {}, '', '+25 fuel') : ''}</div></div><div class="acts qty">${S.fuel < 75 ? `<button class="btn alt" data-act="fuel" data-n="25" ${S.coins < some ? 'disabled' : ''}>+25 · ${some}</button>` : ''}<button class="btn" data-act="fuel" data-n="100" ${full < 1 || S.coins < full ? 'disabled' : ''}>Fill up · ${full}</button></div></div>`;
    for (const id of ['bait', 'riceball', 'tea', 'driftwood', 'kelp', 'scrap']) {
      const price = ITEMS[id].buy ?? ITEMS[id].fallback;
      const it = ITEMS[id];
      h += `<div class="row"><img src="${icon('item', id)}" alt=""><div><div class="nm">${it.name}${it.pack ? ' ×' + it.pack : ''}</div><div class="sub">${it.food ? '+' + it.food + ' energy' : id === 'bait' ? 'Fish bite more often' : 'Basic material'} · you have ${S.items[id] || 0}${bulkCostHint(price)}</div></div>${qtyBtns('buyi', id, 0, price, true)}</div>`;
    }
    const sn = seasonOf(S.day),
      dl = daysLeft(S.day);
    h += `<h3 id="seed-shop">Seeds</h3>`;
    if (sn < 3) {
      h += `<p class="note">Seasonal seeds grow each night after watering. ${SEASONS[sn]} has ${dl} day${dl > 1 ? 's' : ''} left; crops still growing when it ends will wither.</p>`;
      for (const [id, cr] of Object.entries(CROPS)) {
        if (cr.rare || !cropInSeason(id, S.day)) continue;
        const usable = cr.seasons.includes(sn + 1) ? dl + SEASON_LEN - 1 : dl - 1;
        const late = cr.days > usable;
        h += `<div class="row"><img src="${icon('seed', id)}" alt=""><div><div class="nm">${cr.name} seeds</div><div class="sub">${cr.days} watering days${cr.regrow ? `, then every ${cr.regrow}` : ''} · ${cr.seed} coins per seed → ${cr.sell} coins per crop · you have ${S.seeds[id] || 0}${late ? ' · <b style="color:#ffb48a">won\'t ripen before the growing season ends</b>' : ''}${bulkCostHint(cr.seed)}</div></div>${qtyBtns('buys', id, 0, cr.seed, true)}</div>`;
      }
    } else h += `<p class="note">Winter is a good time to fish and forage. Spring seeds return next season.</p>`;
    h += `<h3>Furniture</h3>`;
    for (const [id, f] of Object.entries(FURN))
      if (f.price)
        h += `<div class="row"><img src="${icon('furn', id)}" alt=""><div><div class="nm">${f.name}</div><div class="sub">${f.type} · +${f.comfort} comfort${S.furn[id] ? ` · you own ${S.furn[id]}` : ''}${costHint(f.price)}</div></div><button class="btn" data-act="buyf" data-id="${id}" ${S.coins < f.price ? 'disabled' : ''}>${f.price} coins</button></div>`;
    h += `<h3>Wallpaper</h3>`;
    for (const [id, w] of Object.entries(WALLS))
      if (w.price)
        h += `<div class="row"><img src="${icon('wall', id)}" alt=""><div><div class="nm">${w.name}</div><div class="sub">+${w.comfort} comfort per room${S.ownWalls.includes(id) ? '' : costHint(w.price)}</div></div>${S.ownWalls.includes(id) ? '<span class="sub">Owned</span>' : `<button class="btn" data-act="buyw" data-id="${id}" ${S.coins < w.price ? 'disabled' : ''}>${w.price} coins</button>`}</div>`;
  } else if (tab === 'tobi') {
    h += npcCard('tobi');
    if (raftDue()) h += '<button class="btn big" data-act="raft">Wren’s raft · Help Tobi</button>';
    if (kettle && S.leg.tarp) h += '<button class="btn big" data-act="build">Build · Grow, rooms and paint</button>';
    if (REST.some(r => !r.growth && !S.leg.rest[r.id])) {
      h += `<h3>Restoring the Kettle</h3><p class="note">Tobi works overnight, one job at a time.</p>`;
      for (const r of REST) {
        if (r.growth) continue;
        const unlock = jobUnlock(r.id);
        const done = S.leg.rest[r.id],
          pend = S.leg.pend === r.id,
          cst = disc(r.cost);
        h += `<div class="row" id="rest-${r.id}"><img src="${icon('item', r.id === 'mast' ? 'glass' : r.id === 'engine' ? 'scrap' : 'driftwood')}" alt=""><div><div class="nm">${r.name}${done ? ' ✓' : ''}</div><div class="sub">${done ? 'Done' : pend ? (ONE_KETTLE && S.kettle.nights > 1 ? 'Tobi is on it. Two nights.' : 'Tobi is on it. Ready tomorrow morning.') : `${esc(r.text)}${ONE_KETTLE && r.id === 'coil' ? ' Two nights.' : ''} Needs ${needStr(r.mat)}.`}${
          done || pend
            ? ''
            : costHint(cst, r.mat, S.leg.pend ? 'Tobi has another job in progress. Come back tomorrow.' : unlock)
        }</div></div>${done || pend ? '<span></span>' : jobBtn('rest', r.id, cst, r.mat, S.leg.pend || unlock)}</div>`;
      }
      h += `<h3>Upgrades</h3>`;
    }
    for (const [key, u] of Object.entries(UPG)) {
      if (key === 'rod') continue;
      const lv = S.upg[key],
        cur = u.lv[lv],
        nxt = u.lv[lv + 1];
      h += `<div class="row"><img src="${icon('item', key === 'rod' ? 'bait' : key === 'hold' ? 'driftwood' : key === 'scraper' ? 'shell' : 'scrap')}" alt=""><div><div class="nm">${u.name}: ${cur.name}</div><div class="sub">${nxt ? `Next: ${nxt.name} · ${upDesc(key, nxt)}${Object.keys(nxt.mat).length ? ' · needs ' + needStr(nxt.mat) : ''}` : 'Fully upgraded'}${nxt ? costHint(disc(nxt.cost), nxt.mat) : ''}</div></div>${nxt ? jobBtn('upg', key, disc(nxt.cost), nxt.mat, false) : ''}</div>`;
    }
    const hm = hullMax(),
      rc2 = hrt('tobi') >= 6 ? 0 : disc(Math.ceil(Math.max(0, hm - S.hull) * 2));
    h += `<div class="row"><img src="${icon('item', 'driftwood')}" alt=""><div><div class="nm">Repair the hull</div><div class="sub">${Math.round(S.hull)}/${hm} · a worn hull slows you down${hm < 100 ? ' · re-plank her to mend past 70' : ''}${S.hull >= hm - 0.5 ? '<span class="note cost-hint">Hull is already repaired to its current limit</span>' : costHint(rc2)}</div></div><button class="btn" data-act="repair" ${S.hull >= hm - 0.5 || S.coins < rc2 ? 'disabled' : ''}>${rc2 ? rc2 + ' coins' : 'Free'}</button></div>`;
    if (!S.year.tools && S.leg.tarp && (S.deb.length < 4 || S.leg.rest.engine))
      h += '<button class="btn" data-act="learn-tools">Learn the boat hook and sickle</button>';
    if (puppyReady() && rustyAround())
      h += '<p><button class="btn big" data-act="puppy">Meet Rusty’s puppy</button></p>';
    if (rustyAround()) h += '<p><button class="btn alt big" data-act="rusty">Pat Rusty</button></p>';
  } else if (tab === 'requests') h += requestsHTML();
  else if (tab === 'friends') {
    if (atLanternHarbor()) h += '<p><button class="btn alt" data-act="twins">Visit Kiki and Bas</button></p>';
    h += npcHTML('marisol') + npcHTML('tobi');
  } else if (tab.startsWith('gift:')) h += giftHTML(tab.slice(5));
  h += `<p style="margin-top:14px"><button class="btn alt big" data-close>${scene === 'cabin' ? 'Back inside' : scene === 'shore' ? 'Back to the pier' : 'Set sail'}</button></p>`;
  const shopArt = tab === 'tobi' ? 'slipway' : ['sell', 'buy'].includes(tab) ? 'marisol' : '';
  panel('Lantern Harbor', shopArt ? shorePanelHeader(shopArt) + h : h);
  focusIn(focus);
  pB.onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) {
      openHarbor(t.dataset.tab);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act,
      id = b.dataset.id,
      st = +b.dataset.st;
    if (
      npcAct(
        b,
        () => openHarbor(harborBack),
        nid => openHarbor('gift:' + nid)
      )
    )
      return;
    if (a === 'raft') return openRaftLaunch();
    if (a === 'build') return openKettleBuild();
    if (a === 'step-ashore') return stepAshore();
    if (boardAct(b)) return openHarbor('requests');
    if (a === 'learn-tools' && !S.year.tools && S.leg.tarp && (S.deb.length < 4 || S.leg.rest.engine)) {
      S.year.tools = true;
      save();
      toast('Boat hook and sickle ready. Slow down near a log jam or kelp bed to gather.');
      return openHarbor('tobi');
    }
    if (a === 'twins') return openTwins();
    if (a === 'puppy') return openPetOffer('puppy');
    if (a === 'rusty') return patRusty();
    if (a === 'sellall') {
      let sum = 0;
      for (const f of S.hold.slice()) sum += sellFish(f);
      S.hold = [];
      toast(`Sold for ${fmt(sum)} coins`);
    } else if (a === 'sellf') {
      const list = S.hold.filter(f => f.id === id && f.stars === st);
      const n = Math.min(+b.dataset.n || 1, list.length);
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const f = list[i];
        sum += sellFish(f);
        S.hold.splice(S.hold.indexOf(f), 1);
      }
      if (n > 1) toast(`Sold ${n} for ${fmt(sum)} coins`);
    } else if (a === 'sellm') {
      const grade = b.dataset.grade;
      const available = CROPS[id] ? cropLots(id)[grade] : S.items[id];
      const n = Math.min(+b.dataset.n || 1, available || 0);
      const price = CROPS[id] ? cropPrice(id, grade) : ITEMS[id]?.sell;
      if (!n || !Number.isFinite(price) || !spendItem(id, n, grade)) return;
      S.coins += n * price;
      const first = CROPS[id] && recordHarvestSale(n * price);
      toast(
        `Sold for ${fmt(n * price)} coins.${first ? (ONE_KETTLE ? ' See Tobi’s greenhouse plans.' : ' Tobi can now build a roof sprinkler.') : ''}`
      );
    } else if (a === 'buys') {
      const n = +b.dataset.n,
        cr = CROPS[id];
      if (!cr || cr.rare || ![1, 5, 10].includes(n) || !cropInSeason(id, S.day) || S.coins < cr.seed * n) return;
      S.coins -= cr.seed * n;
      S.seeds[id] = (S.seeds[id] || 0) + n;
      S.gd.sel = id;
      toast(
        `${n} ${cr.name} seed${n > 1 ? 's' : ''} in your Bag. ${ONE_KETTLE ? 'Plant in the greenhouse.' : 'Tap the roof pots or the raft to plant.'}`
      );
    } else if (a === 'buymat') {
      const need = b.dataset.job === 'rest' ? REST.find(x => x.id === id).mat : UPG[id].lv[S.upg[id] + 1].mat;
      buyMissing(need);
    } else if (a === 'rest') {
      const r = REST.find(x => x.id === id);
      if (id === 'pump') return openKettleBuild();
      if (S.leg.pend || jobUnlock(r.id) || S.coins < disc(r.cost) || !haveNeed(r.mat)) return;
      if (!orderRepair(r)) return;
      toast(`Tobi: "${r.name}? Leave her with me tonight."`);
    } else if (a === 'fuel') {
      const add = Math.min(+b.dataset.n || 100, 100 - S.fuel),
        cst = Math.ceil(add * FUEL_PRICE);
      if (add <= 0 || S.coins < cst) return;
      S.coins -= cst;
      S.fuel = Math.min(100, S.fuel + add);
    } else if (a === 'buyi') {
      const it = ITEMS[id];
      const price = it?.buy ?? it?.fallback;
      const n = +b.dataset.n || 1;
      if (!price || ![1, 5, 10].includes(n) || S.coins < price * n) return;
      S.coins -= price * n;
      S.items[id] = (S.items[id] || 0) + (it.pack || 1) * n;
    } else if (a === 'buyf') {
      S.coins -= FURN[id].price;
      S.furn[id] = (S.furn[id] || 0) + 1;
      toast(
        `${FURN[id].name} is in your Bag. ${ONE_KETTLE ? 'Choose Decorate in the room.' : 'Place it from the cabin.'}`
      );
    } else if (a === 'buyw') {
      S.coins -= WALLS[id].price;
      S.ownWalls.push(id);
      toast('Wallpaper bought. Tap a room while decorating to use it.');
    } else if (a === 'upg') {
      if (id === 'rod') return;
      const nxt = UPG[id].lv[S.upg[id] + 1];
      S.coins -= disc(nxt.cost);
      useNeed(nxt.mat);
      S.upg[id]++;
      toast(`Tobi fitted the ${nxt.name}.`);
    } else if (a === 'repair') {
      S.coins -= hrt('tobi') >= 6 ? 0 : disc(Math.ceil(Math.max(0, hullMax() - S.hull) * 2));
      S.hull = hullMax();
    }
    openHarbor(tab);
  };
}
function sellFish(f) {
  const p = fishPrice(f);
  S.coins += p;
  S.sold[f.id] = (S.sold[f.id] || 0) + 1;
  S.soldTotal++;
  if (S.soldTotal >= 5) goal('sell5');
  return p;
}
function upDesc(key, l) {
  return key === 'scraper'
    ? l.desc
    : key === 'rod'
      ? `reaches ${l.depth} m, stronger reel`
      : key === 'hold'
        ? `${l.cap} fish`
        : `${Math.round(l.spd * 100)}% speed, uses less fuel`;
}

function openBag(tab = 'fish') {
  const tabs = [
    ['fish', 'Fish'],
    ['crops', 'Crops & seeds'],
    ['items', 'Materials'],
    ['meals', 'Meals & gear'],
    ['furn', 'Furniture'],
    ['notes', 'Notes']
  ];
  let h = `<div class="tabs">${tabs.map(([id, n]) => `<button aria-pressed="${id === tab}" data-tab="${id}">${n}</button>`).join('')}</div>`;
  if (tab === 'fish') {
    h += `<p>Hold ${S.hold.length}/${holdCap()}. Fillet a fish for food and scales, or release it.</p>`;
    S.hold.forEach((f, i) => {
      h += `<div class="row"><img src="${icon('fish', f.id)}" alt=""><div><div class="nm">${esc(FM[f.id].name)} ${'★'.repeat(f.stars)}</div><div class="sub">${f.size} cm · worth ${fishPrice(f)} coins</div></div><div class="acts"><button class="btn alt" data-act="rel" data-i="${i}">Release</button><button class="btn" data-act="fil" data-i="${i}">Fillet</button></div></div>`;
    });
    if (!S.hold.length) h += `<p>Your hold is empty.</p>`;
  } else if (['items', 'crops', 'meals'].includes(tab)) {
    const ids = Object.keys(ITEMS).filter(
      id =>
        S.items[id] > 0 &&
        (CROPS[id]
          ? tab === 'crops'
          : ITEMS[id].food || ITEMS[id].gear || id === 'bait'
            ? tab === 'meals'
            : tab === 'items')
    );
    const sub = id => {
      const it = ITEMS[id];
      return it.food
        ? `+${it.food} energy`
        : it.gear
          ? 'Equip on an upgraded rod at Pell’s tackle shop'
          : id === 'bait'
            ? 'Uses one when you land a fish'
            : it.crop
              ? `A crop · Marisol pays ${it.sell} coins`
              : id === 'guano'
                ? 'Fertilizer: seeds planted with it grow a day faster'
                : id === 'moss'
                  ? 'Compost: seeds planted with it may give a bonus crop'
                  : id === 'shell'
                    ? 'From barnacles · Marisol buys them'
                    : 'Crafting material';
    };
    for (const id of ids) {
      const it = ITEMS[id];
      h += `<div class="row"><img src="${icon('item', id)}" alt=""><div><div class="nm">${it.name} ×${S.items[id]}</div><div class="sub">${sub(id)}</div></div>${it.food ? `<button class="btn" data-act="eat" data-id="${id}" ${S.stamina >= maxSta() ? 'disabled' : ''}>Eat</button>` : '<span></span>'}</div>`;
    }
    for (const id of Object.keys(CROPS))
      if (tab === 'crops' && S.seeds[id] > 0)
        h += `<div class="row"><img src="${icon('seed', id)}" alt=""><div><div class="nm">${CROPS[id].name} seeds ×${S.seeds[id]}</div><div class="sub">${ONE_KETTLE ? 'Plant in the greenhouse' : "Plant them in the roof pots or on Grandpa's raft"}</div></div><span></span></div>`;
    if (!ids.length && !(tab === 'crops' && Object.values(S.seeds).some(n => n > 0)))
      h += `<p>Nothing here yet. Sail over floating things to pick them up.</p>`;
  } else if (tab === 'furn') {
    for (const [id, n] of Object.entries(S.furn)) {
      if (!n) continue;
      const used = Object.values(S.placed).filter(x => x === id).length;
      h += `<div class="row"><img src="${icon('furn', id)}" alt=""><div><div class="nm">${FURN[id].name}</div><div class="sub">${FURN[id].type} · +${FURN[id].comfort} comfort · ${used}/${n} placed</div></div><span></span></div>`;
    }
    h += `<p class="note">${ONE_KETTLE ? 'Choose Explore, enter a furnished room and tap Room, then Decorate.' : 'Place furniture from the cabin: press Cabin, then Decorate.'}</p>`;
  } else {
    if (!S.notes.length) h += `<p>Message bottles float out at sea. Some hold pages from Wren's logbook.</p>`;
    for (const n of S.notes.slice().sort((a, b) => a - b)) h += `<div class="wren">${esc(NOTES[n])}<br>· W.</div>`;
  }
  panel('Bag', h);
  pB.onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) {
      openBag(t.dataset.tab);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === 'rel') S.hold.splice(+b.dataset.i, 1);
    else if (a === 'fil') {
      S.hold.splice(+b.dataset.i, 1);
      S.items.fillet = (S.items.fillet || 0) + 1;
      S.items.scales = (S.items.scales || 0) + 2;
    } else if (a === 'eat') {
      const id = b.dataset.id;
      S.items[id]--;
      S.stamina = Math.min(maxSta(), S.stamina + ITEMS[id].food);
      toast(`+${ITEMS[id].food} energy`);
    }
    keepScroll(() => openBag(tab));
  };
}
// The Log's icon bar (at the bottom, in reach of the thumb): four tabs and More, which holds the rest.
const LOG_BAR = [
  ['goals', 'Goals', '<path d="M12 3v18M12 4h7l-2 3 2 3h-7"/><circle cx="12" cy="21" r="1"/>'],
  ['kettle', 'Kettle', '<path d="M3 15h18l-3 5H6z"/><path d="M6 15V9h8v6M9 9V6h3"/>'],
  [
    'friends',
    'Friends',
    '<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5M14 14c3.5-.6 7 1.2 7 5"/>'
  ],
  ['fish', 'Fish', '<path d="M3 12c3-4 8-5 12-3l5-3v12l-5-3c-4 2-9 1-12-3z"/><circle cx="7.5" cy="11" r=".8"/>'],
  ['more', 'More', '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>']
];
const LOG_MORE = ['skills', 'mail', 'pets', 'help'];
function openLog(tab = 'goals') {
  const more = [
    ['skills', 'Skills'],
    ['mail', unreadMail() ? `Letters · ${unreadMail()}` : 'Letters'],
    ['pets', 'Pets'],
    ['help', 'How to play']
  ];
  const group = LOG_MORE.includes(tab) || tab === 'more' ? 'more' : tab === 'allgoals' ? 'goals' : tab;
  if (tab === 'more') tab = 'skills';
  const bar = `<nav class="logbar" aria-label="Logbook sections">${LOG_BAR.map(
    ([id, n, d]) =>
      `<button aria-pressed="${id === group}" data-tab="${id}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${id === 'more' && unreadMail() ? `More · ${unreadMail()}` : n}</span></button>`
  ).join('')}</nav>`;
  let h =
    group === 'more'
      ? `<div class="tabs">${more.map(([id, n]) => `<button aria-pressed="${id === tab}" data-tab="${id}">${n}</button>`).join('')}</div>`
      : '';
  if (tab === 'friends') {
    for (const id of Object.keys(NPCS)) {
      if (id === 'pell' && !S.met.pell) {
        h += `<div class="npc"><div class="npch"><b>???</b></div><div class="sub">Someone keeps a dark beacon past the Shallows.</div></div>`;
        continue;
      }
      const n = NPCS[id],
        f = S.fr[id],
        lv2 = f.known.filter(k => n.loves.includes(k)).map(k => (FM[k] ? FM[k].name : ITEMS[k].name));
      h += `<div class="npc"><div class="npch"><b>${esc(n.name)}</b><span class="hearts sm">${heartStr(id)}</span></div><div class="sub">${esc(n.role)}</div><p class="note">Loves: ${lv2.length ? esc(lv2.join(', ')) : 'not found yet. Try gifts!'}</p><p class="perk ${hrt(id) >= 3 ? 'on' : ''}">3♥ · ${esc(n.perks[3])}</p><p class="perk ${hrt(id) >= 6 ? 'on' : ''}">6♥ · ${esc(n.perks[6])}</p></div>`;
    }
    h += `<p class="note">Chat once a day and bring gifts they love. New hearts unlock stories and perks.</p>`;
  } else if (tab === 'skills') {
    for (const [id, sk] of Object.entries(SKILLS)) {
      const l = slv(id),
        a = XPT[l],
        b = l < 10 ? XPT[l + 1] : a,
        pc = l < 10 ? ((S.sk[id] - a) / (b - a)) * 100 : 100;
      h += `<div class="npc"><div class="npch"><b>${sk.name}</b><span>Level ${l}${l < 10 ? ` · ${S.sk[id] - a}/${b - a} XP` : ' · max'}</span></div><div class="xpbar"><i style="width:${pc.toFixed(1)}%"></i></div><p class="note">Every level: ${esc(sk.each)}.</p><p class="perk ${l >= 5 ? 'on' : ''}">Level 5 · ${esc(sk.p5)}</p><p class="perk ${l >= 8 ? 'on' : ''}">Level 8 · ${esc(sk.p8)}</p></div>`;
    }
    h += `<p class="note">Fishing grows with every catch. Sailing grows with distance and things you scoop up.</p>`;
  } else if (tab === 'goals' || tab === 'allgoals') {
    // Calm by default: the pinned goal, today's request, the next four goals; everything behind a button.
    const ob = objective(),
      goalRow = g =>
        `<div class="goal ${S.goals[g.id] ? 'done' : ''}"><i>${S.goals[g.id] ? '✓' : ''}</i><span>${esc(g.text)}</span><em class="rw">${g.coins ? g.coins + ' coins' : g.bait + ' glow bait'}</em></div>`;
    h += `<div class="pinned"><svg width="12" height="16" viewBox="0 0 16 20" aria-hidden="true"><circle cx="8" cy="6" r="5" fill="#f29ac0" stroke="#b8708f" stroke-width="1.2"/><path d="M8 11v8" stroke="#8a6a50" stroke-width="1.6"/></svg><b>${esc(ob.t.replace(/^★\s*/, ''))}</b></div>`;
    if (nearDock()?.id === 'harbor') h += requestsHTML();
    else if (S.req && !S.req.done)
      h += `<h3>Today</h3><p class="today">${esc(reqText(S.req))} · Visit the harbor board.</p>`;
    if (nearDock()?.id !== 'harbor' && S.year.requests.length)
      h += S.year.requests.map(q => `<p>${esc(reqText(q))} · ${requestStock(q)}/${q.n}</p>`).join('');
    h += surpriseHTML() + ondoNotice();
    if (tab === 'allgoals') h += `<h3>All goals</h3>` + GOALS.map(goalRow).join('');
    else {
      const next = GOALS.filter(g => !S.goals[g.id]).slice(0, 4),
        done = GOALS.filter(g => S.goals[g.id]).length;
      h += `<h3>Next up</h3>${next.length ? next.map(goalRow).join('') : '<p>Every goal is done. Well sailed!</p>'}`;
      h += `<button class="btn alt wide" data-tab="allgoals">Show all goals · ${done} of ${GOALS.length} done</button>`;
    }
  } else if (tab === 'pets') h += petLogHTML();
  else if (tab === 'mail') h += (scene === 'shore' ? shorePanelHeader('post') : '') + mailHTML();
  else if (tab === 'kettle') h += kettleHTML();
  else if (tab === 'fish') {
    h += `<p>${Object.keys(S.fishLog).length} of ${FISH.length} species logged.</p><div class="grid">`;
    for (const f of FISH) {
      const l = S.fishLog[f.id];
      h += `<div class="cell">${l ? `<img src="${icon('fish', f.id)}" alt=""><b>${esc(f.name)}</b>×${l.n} · best ${l.best} cm` : `<div style="height:46px;display:grid;place-items:center;font:700 26px Fredoka;color:#6a64b0">?</div><b>???</b>${esc(ZONES[f.zones[0]].name)}`}<br><span class="note">${f.d[0]}–${f.d[1]} m · ${{ any: 'any time', day: 'daytime', twilight: 'dawn and dusk', night: 'night', fullnight: 'full moon night' }[f.time]}</span></div>`;
    }
    h += `</div>`;
  } else h += helpHTML();
  panel("Wren's logbook", h + bar, null, 'paper');
  pB.onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) {
      openLog(t.dataset.tab);
      return;
    }
    const requestButton = e.target.closest('[data-act]');
    if (requestButton && !requestButton.disabled && atLanternHarbor() && boardAct(requestButton)) return openLog(tab);
    if (e.target.closest('[data-act=ondo]')) return openOndo();
    if (tab === 'pets' && petLogClick(e)) return;
    const mail = e.target.closest('[data-letter]');
    if (mail) return readLetter(Number(mail.dataset.letter));
    if (e.target.closest('[data-act=surprise]')) {
      closePanel();
      actOnSurprise();
      return;
    }
    const b = e.target.closest('[data-act=patch]');
    if (b && !b.disabled) {
      S.items.driftwood -= 2;
      S.hull = Math.min(Math.min(80, hullMax()), S.hull + 10);
      S.leg.patched = 1;
      gv();
      AU.sfx('pickup');
      toast('Patched. She sounds a little less leaky.');
      save();
      openLog('kettle');
    }
  };
}
function helpHTML() {
  return `<h3>Buttons and taps</h3><p>The pink life ring does the nearest thing. When two things are in reach, the small button above it does the other one (<kbd>G</kbd>). Anything you can see, you can also just tap. The porthole clock and the goal ribbon open the chart (<kbd>M</kbd>); the brass helm holds the Logbook (<kbd>L</kbd>), the chart and Settings (<kbd>Esc</kbd>).</p>
  <h3>Sailing</h3><p>Push the brass lever (or hold <kbd>A</kbd> <kbd>D</kbd>) to sail: the further you push, the faster the Kettle goes. Floating driftwood, kelp and bottles are picked up as you pass. Sailing uses a little fuel; refill at Marisol's (free each morning in your first week). If the tank runs dry, the Kettle crawls slowly, or Call a tow and Old Pell brings you home.</p>
  <h3>Fishing</h3><p>Press <b>Cast</b> (<kbd>Space</kbd>). Underwater, move the line up or down with the lever, <kbd>W</kbd> <kbd>S</kbd> or by dragging. When a fish shows <b>!</b>, press <b>Hook!</b> quickly, then hold to reel. Let go when the line glows red or it snaps.</p>
  <h3>Grandpa's garden</h3><p>${ONE_KETTLE ? 'Tap the greenhouse beds' : "Tap the roof pots, or Grandpa's raft beside the dock at Lantern Harbor,"} to clear, plant, water and harvest. A crop grows one day for each day it's watered. Buy seeds at Marisol's.</p>
  <h3>Upkeep and repairs</h3><p>Barnacles, moss, snagged driftwood and seabird droppings appear on the Kettle overnight. ${ONE_KETTLE ? 'Choose Explore and tap a patch, or find it under Deck.' : 'Stop and tap them to scrape.'} Scraping uses 2 energy and gives materials. ${ONE_KETTLE ? 'Menu opens Build for paint and repairs.' : 'Tap the Kettle for her repair list.'} Tobi does the big jobs overnight at his slipway.</p>
  <h3>Friends</h3><p>Tap Marisol, Tobi or Old Pell to chat, give a gift or trade. A speech bubble over them means they'd like a chat today. Tobi's slipway is where the Kettle gets fixed.</p>
  <h3>Home</h3><p>${ONE_KETTLE ? 'Pinch or use + and − to zoom. Tap Explore to walk. Tap a door to go in. Room lists what you can use, including Decorate. Whole boat shows every door. Choose Helm to sail. Build previews new rooms and paint. Confirm work at Lantern Harbor. Tobi has news of the raft from day 12.' : 'Press <b>Cabin</b> (<kbd>E</kbd>) to go inside and <b>Go out</b> or the workshop door to leave.'} Tap the bed to sleep and save, the stove to cook, and the workshop bench to craft. ${ONE_KETTLE ? '' : 'Press <b>Decorate</b> to place furniture and change wallpaper.'} Comfort raises your max energy.</p>
  <h3>Days</h3><p>A day runs from 6 AM to 2 AM. Sleep before 2 AM or you'll be towed home. Different fish appear by zone, depth, time and moon.</p>`;
}
function openDockConfirm(destination) {
  const name = SEA_STOPS.find(stop => stop.id === destination.id)?.name || 'Lantern Harbor';
  panel(
    `Dock at ${name}?`,
    '<div class="acts"><button class="btn alt big" data-close>Keep sailing</button><button class="btn big" data-act="dock">Dock</button></div>'
  );
  pB.querySelector('[data-close]').focus({ preventScroll: true });
  pB.onclick = e => {
    if (e.target.closest('[data-act="dock"]')) dock(destination);
  };
}
function openSleep() {
  panel(
    'Sleep until morning?',
    `<p>The game saves when you sleep. You'll wake at 6 AM with full energy (${maxSta()}).</p><div class="acts" style="justify-content:flex-start"><button class="btn big" data-act="sleep">Sleep</button><button class="btn alt big" data-close>Not yet</button></div>`
  );
  pB.querySelector('[data-close]').focus({ preventScroll: true });
  pB.onclick = e => {
    if (!e.target.closest('[data-act="sleep"]')) return;
    closePanel();
    const td = S.td,
      d0 = S.day;
    transition(() => {
      newDay(false);
      daySummary(td, d0);
    });
  };
}
/* "Buy what's missing": Marisol sells basic materials at a fallback price (ITEMS[id].fallback, about three
   times what she pays), so a recipe short of only those can be finished with one tap while the Kettle
   is moored at Lantern Harbor. At sea the row says where the missing thing is sold instead. */
const moored = () => scene === 'shore' || (Math.abs(S.boatX - (HARBOR_X + 40)) < 150 && still());
function missing(need) {
  return Object.entries(need)
    .map(([id, n]) => [id, id === 'rare' ? (S.hold.some(f => FM[f.id].price >= 120) ? 0 : n) : n - (S.items[id] || 0)])
    .filter(([, n]) => n > 0);
}
// coins to buy what is missing, or null when something missing is not sold
function missingCost(need) {
  const m = missing(need);
  if (!m.length || m.some(([id]) => !ITEMS[id]?.fallback)) return null;
  return m.reduce((sum, [id, n]) => sum + ITEMS[id].fallback * n, 0);
}
// Keep requirements visible even when the action button is disabled.
function costHint(cost, mat = {}, blocked = '', label = '') {
  const gaps = missing(mat);
  const coinGap = Math.max(0, cost - S.coins);
  const lines = [];
  if (blocked) lines.push(blocked);
  if (gaps.length) lines.push('Missing ' + needStr(Object.fromEntries(gaps)));
  if (coinGap > 0) lines.push((label ? label + ' · short ' : 'Short ') + fmt(coinGap) + ' coins');

  const sources = [];
  if (gaps.some(([id]) => ITEMS[id]?.fallback)) sources.push('Marisol sells basic materials');
  if (gaps.some(([id]) => id === 'glass')) sources.push('Look for floating sea glass in Moonglass Flats');
  if (gaps.some(([id]) => id === 'shell')) sources.push('Scrape barnacles for shells');
  if (gaps.some(([id]) => id === 'coralstone')) sources.push('Split coral boulders on Gullrest Islet');
  if (gaps.some(([id]) => id === 'fillet' || id === 'scales')) sources.push('Fillet fish in the Bag');

  return (
    (lines.length ? `<span class="lack cost-hint">${esc(lines.join(' · '))}</span>` : '') +
    (sources.length ? `<span class="note cost-hint">${esc(sources.join(' · '))}</span>` : '')
  );
}
function buyMissing(need) {
  const cost = missingCost(need);
  if (cost === null || !moored() || S.coins < cost) return false;
  for (const [id, n] of missing(need)) S.items[id] = (S.items[id] || 0) + n;
  S.coins -= cost;
  toast(`Bought what was missing at Marisol's · ${cost} coins`);
  return true;
}
// Tobi's jobs and upgrades: the price button, or Buy · N when only shop materials are missing.
function jobBtn(act, id, cost, mat, blocked) {
  const lack = missing(mat),
    m = missingCost(mat);
  if (!blocked && lack.length && m !== null && moored())
    return `<div><button class="btn buy" data-act="buymat" data-job="${act}" data-id="${id}" ${S.coins < m ? 'disabled' : ''}>Buy · ${m}</button>
      <span class="note cost-hint">Materials only</span><span class="sub cost-hint">Job · ${fmt(cost)} coins</span>${costHint(m)}</div>`;
  return `<button class="btn" data-act="${act}" data-id="${id}" ${blocked || S.coins < cost || lack.length ? 'disabled' : ''}>${fmt(cost)} coins</button>`;
}
// One row per recipe with one button: Cook or Craft when ready, Buy · N when only shop goods are missing,
// otherwise a note on what is missing. Ready rows come first.
function recipeRows(list, verb) {
  const ready = [],
    short = [];
  for (const r of list) {
    const lack = missing(r.need),
      cost = missingCost(r.need);
    let btn;
    if (!lack.length) btn = `<button class="btn" data-id="${r.id}">${verb}</button>`;
    else if (cost !== null && moored())
      btn = `<button class="btn buy" data-buy="${r.id}" ${S.coins < cost ? 'disabled' : ''}>Buy · ${cost}</button>`;
    else btn = '';
    const where =
      lack.length && cost !== null && !moored()
        ? ` · ${esc(lack.map(([id]) => ITEMS[id].name).join(' and '))} sold at Marisol's`
        : '';
    const quality = !lack.length && cropUseHint(r.need);
    const row = `<div class="row" id="rc-${r.id}"><img src="${r.img}" alt=""><div><div class="nm">${esc(r.name)}</div><div class="sub">${r.gain} · needs ${needStr(r.need)}${lack.length ? `<br><span class="lack">Missing ${esc(needStr(Object.fromEntries(lack)))}${where}</span>` : ''}${cost !== null && moored() ? costHint(cost) : ''}${quality ? `<span class="note cost-hint">${esc(quality)}</span>` : ''}</div></div>${btn}</div>`;
    (lack.length ? short : ready).push(row);
  }
  return (
    (ready.length ? `<h3>Ready to ${verb.toLowerCase()}</h3>${ready.join('')}` : '') +
    (short.length ? `<h3>Missing something</h3>${short.join('')}` : '')
  );
}
function recipeClick(e, list, make, reopen) {
  const buy = e.target.closest('[data-buy]');
  if (buy && !buy.disabled) {
    const row = list.find(r => r.id === buy.dataset.buy);
    if (row && buyMissing(row.need)) reopen();
    return;
  }
  const b = e.target.closest('[data-id]');
  if (!b || b.disabled) return;
  const r = list.find(x => x.id === b.dataset.id);
  if (!r || !haveNeed(r.need)) return;
  useNeed(r.need);
  make(r.id);
  reopen();
}
function keepScroll(open) {
  const sh = pnl.querySelector('.sheet'),
    y = sh.scrollTop;
  open();
  sh.scrollTop = y;
}
const cookList = () => {
  const old = RECIPES_COOK.filter(r => r.id !== 'broth' || S.met.ondoBroth);
  const learned = yearDishes
    .filter(row => S.year.learned.includes(row[0]))
    .flatMap(([id, , crops, binder]) =>
      crops.map(crop => ({ id, key: id + '-' + crop, need: { [crop]: 1, [binder]: 1 } }))
    );
  return [...old, ...learned].map(r => ({
    id: r.key || r.id,
    output: r.id,
    need: r.need,
    name: ITEMS[r.id].name + (r.key ? ' · ' + ITEMS[Object.keys(r.need)[0]].name : ''),
    img: icon('item', r.id),
    gain: `+${ITEMS[r.id].food} energy`
  }));
};
function openCook(experimentCrop = '', experimentBinder = 'kelp') {
  const list = cookList();
  const crops = Object.keys(CROPS).filter(id => S.items[id] > 0);
  const crop = crops.includes(experimentCrop) ? experimentCrop : crops[0];
  const hint = yearDishes.find(([, , ids]) => ids.some(id => cropInSeason(id, S.day))) || yearDishes[0];
  const hintCrop = hint[2].find(id => cropInSeason(id, S.day)) || hint[2][0];
  const options = ids =>
    ids
      .map(
        id =>
          `<option value="${id}"${id === (ids === crops ? crop : experimentBinder) ? ' selected' : ''}>${esc(ITEMS[id].name)} · ${S.items[id] || 0}</option>`
      )
      .join('');
  const experiment = crops.length
    ? `<h3>Experiment</h3>
    <p class="note">Try ${esc(ITEMS[hintCrop].name)} with ${esc(ITEMS[hint[3]].name)}.</p>
    <div class="experiment"><label>Crop <select id="experiment-crop">${options(crops)}</select></label>
    <label>Binder <select id="experiment-binder">${options(['kelp', 'fillet'])}</select></label>
    <p class="note" id="experiment-quality" aria-live="polite"></p>
    <button class="btn big" data-experiment>Cook selected ingredients</button></div>`
    : '<p class="note">Bring in a crop to experiment with kelp or a raw fillet.</p>';
  panel('Galley stove', `<p>Cooked food restores energy.</p>${recipeRows(list, 'Cook')}${experiment}`);
  const cropSelect = $('#experiment-crop');
  if (cropSelect) {
    const showQuality = () => {
      $('#experiment-quality').textContent = cropUseHint({ [cropSelect.value]: 1 });
    };
    cropSelect.addEventListener('change', showQuality);
    showQuality();
  }
  const make = id => {
    S.items[id] = (S.items[id] || 0) + 1;
    goal('cook');
    toast(`Cooked ${ITEMS[id].name}`);
    save();
  };
  pB.onclick = e => {
    if (e.target.closest('[data-experiment]')) {
      const selection = $('#experiment-crop').value;
      const binder = $('#experiment-binder').value;
      if (!CROPS[selection] || !['kelp', 'fillet'].includes(binder)) return;
      const need = { [selection]: 1, [binder]: 1 };
      if (!haveNeed(need)) return toast('You need both ingredients.');
      const match = yearDishes.find(row => row[2].includes(selection) && row[3] === binder);
      useNeed(need);
      if (match && !S.year.learned.includes(match[0])) {
        S.year.learned.push(match[0]);
        AU.sfx('chime');
      }
      make(match?.[0] || 'plaindish');
      return keepScroll(() => openCook(selection, binder));
    }
    recipeClick(
      e,
      list,
      key => make(list.find(row => row.id === key).output),
      () => keepScroll(openCook)
    );
  };
}
const craftList = () =>
  RECIPES_CRAFT.concat(kettle && !S.leg.clutter.includes(4) ? Object.keys(REPAIR_PLANS) : [])
    .filter(id => id !== 'steadyfloat' || S.met.steadyFloat)
    .map(id => ({
      id,
      need: FURN[id]?.craft || REPAIR_PLANS[id] || FLOAT_RECIPE,
      name: (FURN[id] || ITEMS[id]).name,
      img: icon(FURN[id] ? 'furn' : 'item', id),
      gain: FURN[id] ? `+${FURN[id].comfort} comfort` : 'Less tension when equipped'
    }));
function openCraft() {
  const list = craftList();
  panel('Workbench', `<p>Make furniture and gear with your materials.</p>${recipeRows(list, 'Craft')}`);
  pB.onclick = e =>
    recipeClick(
      e,
      list,
      id => {
        const stock = FURN[id] ? S.furn : S.items;
        stock[id] = (stock[id] || 0) + 1;
        toast(`Crafted ${(FURN[id] || ITEMS[id]).name}`);
        save();
      },
      () => keepScroll(openCraft)
    );
}
function openSlot(s) {
  const cur = S.placed[s.id];
  let h = `<p>${ROOMS[s.room].name} · ${s.type === 'big' ? 'large furniture' : s.type === 'small' ? 'small furniture' : s.type} spot</p>`;
  const opts = Object.entries(S.furn).filter(([id, n]) => n > 0 && FURN[id].type === s.type);
  for (const [id, n] of opts) {
    const used = Object.entries(S.placed).filter(([sid, x]) => x === id && sid !== s.id).length;
    const free = n - used;
    h += `<div class="row"><img src="${icon('furn', id)}" alt=""><div><div class="nm">${FURN[id].name}</div><div class="sub">+${FURN[id].comfort} comfort · ${free} free</div></div><button class="btn" data-id="${id}" ${free < 1 || cur === id ? 'disabled' : ''}>${cur === id ? 'Placed' : 'Place'}</button></div>`;
  }
  if (!opts.length)
    h += `<p>You don't own anything for this spot yet. Buy it at Marisol's or craft it at the workbench.</p>`;
  if (cur) h += `<p><button class="btn alt big" data-id="">Clear this spot</button></p>`;
  panel('Decorate', h);
  pB.onclick = e => {
    const b = e.target.closest('[data-id]');
    if (!b || b.disabled) return;
    const id = b.dataset.id;
    if (id) {
      S.placed[s.id] = id;
      goal('decor');
    } else delete S.placed[s.id];
    if (comfort() >= 20) goal('homey');
    closePanel();
  };
}
function openWalls(room) {
  let h = `<p>Wallpaper for the ${ROOMS[room].name.toLowerCase()}.</p><div class="grid">`;
  for (const id of S.ownWalls)
    h += `<button class="cell" data-id="${id}" style="border:${S.walls[room] === id ? '2px solid #ffd76a' : '1px solid transparent'};color:#fff"><img src="${icon('wall', id)}" alt=""><b>${WALLS[id].name}</b>+${WALLS[id].comfort} comfort</button>`;
  h += `</div><p class="note">Buy more patterns at Marisol's.</p>`;
  panel('Wallpaper', h);
  pB.onclick = e => {
    const b = e.target.closest('[data-id]');
    if (!b) return;
    S.walls[room] = b.dataset.id;
    if (comfort() >= 20) goal('homey');
    closePanel();
  };
}
function openNote(n) {
  panel(
    "A page from Wren's logbook",
    `<div class="wren">${esc(NOTES[n])}<br>· W.</div><button class="btn big" data-close>Keep it</button>`,
    null,
    'paper'
  );
}
function openSaveTransfer(exporting, pastedCode = '') {
  panel(
    exporting ? 'Export save' : 'Import save',
    `<p>${exporting ? 'Keep this code somewhere safe. Paste it into Import save on your other device or site.' : 'Paste the code from Export save.'}</p>
    <label for="save-code">Save code</label>
    <textarea class="save-code" id="save-code" spellcheck="false" autocapitalize="off" autocomplete="off"${exporting ? ' readonly' : ''}></textarea>
    <p id="save-code-status" role="status"></p>
    <div class="acts"><button class="btn alt big" data-act="back">Back to settings</button>
    <button class="btn big" data-act="transfer">${exporting ? 'Copy code' : 'Review import'}</button></div>`
  );
  const field = $('#save-code'),
    status = $('#save-code-status');
  field.value = exporting ? pastedCode || exportSaveCode() : pastedCode;
  pnl.querySelector('.sheet').scrollTop = 0;
  pB.oninput = () => (status.textContent = '');
  pB.onclick = async e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'back') openSettings();
    if (act !== 'transfer') return;
    if (exporting) {
      try {
        await navigator.clipboard.writeText(field.value);
        status.textContent = 'Save code copied.';
      } catch (err) {
        field.focus();
        field.select();
        status.textContent = 'Code selected. Use your device’s Copy command.';
      }
      return;
    }
    const data = readSaveCode(field.value);
    if (!data) {
      status.textContent = 'This save code is invalid or from an unsupported version. Try copying the full code again.';
      return;
    }
    confirmSaveImport(data, field.value);
  };
}

function confirmSaveImport(data, code) {
  panel(
    'Replace this save?',
    `<p>Incoming voyage: day ${esc(fmt(data.day))} · ${esc(fmt(data.coins))} coins</p>
    <p>This will replace your progress in this browser.</p>
    <p id="save-code-status" role="status"></p>
    <div class="acts"><button class="btn alt big" data-act="cancel">Cancel</button>
    <button class="btn big" data-act="import">Replace save</button></div>`
  );
  pnl.querySelector('.sheet').scrollTop = 0;
  pB.querySelector('[data-act="cancel"]').focus({ preventScroll: true });
  pB.onclick = e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'cancel') openSaveTransfer(false, code);
    if (act === 'import' && !importSave(data))
      $('#save-code-status').textContent =
        'This browser could not save the import. Your current progress is still here.';
  };
}

/* ================= the helm ================= */
// The helm (top-right brass wheel) holds the Logbook, the Map and Settings, and four quick switches.
function savedAgo() {
  if (saveProblem) return saveProblem;
  if (!savedAt) return 'not saved yet';
  const s = (performance.now() - savedAt) / 1000;
  return s < 90 ? 'saved a moment ago' : s < 3600 ? `saved ${Math.round(s / 60)} minutes ago` : 'saved a while ago';
}
function sw(act, label, on) {
  return `<button class="sw" role="switch" aria-checked="${on}" data-act="${act}"><span>${esc(label)}</span><i></i></button>`;
}
function openHelm() {
  if (paused && pnl.hidden) return;
  const tile = (act, label, d) =>
    `<button class="tile" data-act="${act}"><svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg><span>${label}</span></button>`;
  panel(
    'The helm',
    `<div class="tiles">${tile('log', 'Logbook', '<path d="M5 3h11a3 3 0 0 1 3 3v15H8a3 3 0 0 1-3-3z"/><path d="M5 18a3 3 0 0 1 3-3h11M9 7h6M9 10h4"/>')}${tile('map', 'Map', '<path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>')}${tile('settings', 'Settings', '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>')}</div>` +
      (kettle && S.leg.tarp && scene !== 'dive' ? '<button class="btn big" data-act="build">Build</button>' : '') +
      `<div class="sws">${sw('snd', 'Sound', AU.pref.on)}${sw('calm', 'Reduce motion', CALM)}${sw('relaxed', 'Relaxed fishing', RELAXED)}<button class="sw" data-act="save"><span>Save now</span><b>Save</b></button></div>` +
      `<p class="note" id="helmSaved">Voyage ${VOY} · ${savedAgo()}</p>` +
      `<div class="acts" style="justify-content:flex-start"><button class="btn alt" data-act="msgs">Recent messages</button></div>`,
    null,
    'glass'
  );
  pB.onclick = e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act,
      flip = on => b.setAttribute('aria-checked', on);
    if (a === 'build') return openKettleBuild();
    if (a === 'log') openLog();
    else if (a === 'map') openMap($('#bMenu'));
    else if (a === 'settings') openSettings();
    else if (a === 'msgs') openMessages();
    else if (a === 'snd') {
      AU.toggle();
      flip(AU.pref.on);
    } else if (a === 'calm') {
      setCalm(!CALM);
      flip(CALM);
    } else if (a === 'relaxed') {
      setRelaxed(!RELAXED);
      flip(RELAXED);
    } else if (a === 'save') {
      save();
      $('#helmSaved').textContent = `Voyage ${VOY} · ${savedAgo()}`;
      toast('Saved');
    }
  };
}
// Recent messages: the toasts of this session in full, newest first (a slip on screen may be cut short).
function openMessages() {
  const day = d => `${SEASONS[Math.floor((d - 1) / 21) % 4]} ${((d - 1) % 21) + 1}`;
  panel(
    'Recent messages',
    MSGS.length
      ? `<ul class="msgs">${MSGS.map(m => `<li><small>${day(m.day)} · ${clockStr(m.time)}</small>${esc(m.msg)}</li>`).join('')}</ul>`
      : '<p>No messages yet.</p>',
    null,
    'paper'
  );
}
/* ================= settings ================= */
// What a stored voyage shows in Settings: its day, coins and how much of the Kettle is mended.
function voyageInfo(n) {
  let o = null;
  try {
    o = JSON.parse(localStorage.getItem(voyKey(n)) || 'null');
  } catch (e) {}
  if (!o || !o.day) return null;
  const day = o.day,
    fixed = ['upper', 'engine', 'hull', 'mast'].filter(id => o.leg?.rest?.[id] || !o.leg).length;
  return `${SEASONS[Math.floor((day - 1) / 21) % 4]} ${((day - 1) % 21) + 1} · ${fmt(o.coins || 0)} coins · Kettle ${fixed} of 4 mended`;
}
function voyagesHTML() {
  let h = '';
  for (let n = 1; n <= VOYAGES; n++) {
    const info = voyageInfo(n),
      here = n === VOY;
    const btns = here
      ? `<span class="playing">Playing</span>${info ? `<button class="btn alt" data-voy="del" data-n="${n}">Delete</button>` : ''}`
      : info
        ? `<button class="btn" data-voy="load" data-n="${n}">Load</button><button class="btn alt" data-voy="del" data-n="${n}">Delete</button>`
        : `<button class="btn" data-voy="new" data-n="${n}">New voyage</button>`;
    h += `<div class="row voy${here ? ' here' : ''}" id="voy-${n}"><b class="vn">${n}</b><div><div class="nm">Voyage ${n}</div><div class="sub">${info ? esc(info) : 'Empty'}</div></div><div class="acts">${btns}</div></div>`;
  }
  return h;
}
// Switch the game to another voyage: the page reloads and load() reads that voyage's save.
function switchVoyage(n) {
  save();
  importingSave = true; // nothing may save over the new voyage while the page unloads
  try {
    localStorage.setItem(VOY_KEY, String(n));
  } catch (e) {}
  location.reload();
}
function restartHere() {
  try {
    localStorage.removeItem(KEY);
    originalVoyage = null;
    unreadableVoyage = false;
    saveProblem = '';
    if (ONE_KETTLE) localStorage.removeItem(backupKey(VOY));
  } catch (er) {}
  S = newState();
  genPickups();
  makeReq();
  lastCoinsT = S.coins;
  G.step = -2;
  camX = 0;
  lastZone = -1;
  scene = 'sea';
  closePanel();
  intro();
}
function openSettings() {
  const sizes = TEXT_SIZES.map(
    ([n, v]) => `<button aria-pressed="${(SETS.text || 1) === v}" data-text="${v}">${n}</button>`
  ).join('');
  const seg = (key, label, opts, cur) =>
    `<div class="seg" role="group" aria-label="${label}"><span>${label}</span>${opts
      .map(([n, v]) => `<button aria-pressed="${cur === v}" data-${key}="${v}">${n}</button>`)
      .join('')}</div>`;
  const layout =
    seg('hs', 'Button size', HUD_SIZES, HUD_SIZES.some(t => t[1] === SETS.hs) ? SETS.hs : 1) +
    seg(
      'hand',
      'Hand',
      [
        ['Left', 'left'],
        ['Right', 'right']
      ],
      SETS.hand === 'left' ? 'left' : 'right'
    ) +
    seg(
      'ring',
      'Ring bar',
      [
        ['Brief', 'brief'],
        ['Always', 'always']
      ],
      SETS.ring === 'always' ? 'always' : 'brief'
    ) +
    `<div class="sws">${sw('minimal', 'Minimal screen', !!SETS.minimal)}</div>` +
    `<p class="note">Hand: Left puts the action buttons on the left and the sailing lever on the right. Ring bar: Brief shows the stops either way for a few seconds when you set off or arrive, then just the stop's name (tap it to see more). Minimal screen fades the buttons when you stop for a while; tap anywhere to bring them back.</p>`;
  const empty = [1, 2, 3].some(n => !voyageInfo(n));
  panel(
    'Settings',
    `<h3>Voyages</h3>${voyagesHTML()}${empty && !S.tips.voyages ? '<p class="note">You can keep up to three voyages on this device.</p>' : ''}` +
      `<h3>Sound</h3>${AU.menuHTML()}` +
      `<h3>Screen layout</h3>${layout}` +
      `<h3>Comfort</h3><div class="sws">${sw('calm', 'Reduce motion', CALM)}${sw('relaxed', 'Relaxed fishing', RELAXED)}</div>` +
      `<p class="note">Reduce motion calms the boat's rocking, the ripples and the little animations. Relaxed fishing gives every fish but the legends a longer bite and a line that never snaps.</p>` +
      `<div class="seg" role="group" aria-label="Text size"><span>Text size</span>${sizes}</div>` +
      `<h3>More</h3>${ONE_KETTLE && previousVoyage() ? '<p>Keep a copy of this voyage from before One Kettle. Import it in an empty voyage to recover it.</p><button class="btn alt big" data-original>Export original save</button>' : ''}<div class="acts"  style="justify-content:flex-start"><button class="btn alt big" data-act="export">Export save</button><button class="btn alt big" data-act="import">Import save</button><button class="btn alt big" data-act="full">Full screen</button><button class="btn alt big" data-act="tips">Show tips again</button><button class="btn alt big" data-act="help">How to play</button>${PLAYTEST ? '<button class="btn alt big" data-act="debug">Playtest tools</button>' : ''}</div>` +
      `<p class="note">Halcyon Drift alpha 0.7.4 · a personal side project. Your voyages are saved in this browser.</p>`
  );
  if (empty) S.tips.voyages = 1;
  pB.oninput = e => {
    const r = e.target.closest('[data-vol]');
    if (r) AU.setVol(r.dataset.vol, r.value / 100);
  };
  pB.onclick = e => {
    if (e.target.closest('[data-original]')) return openSaveTransfer(true, originalCode());
    const v = e.target.closest('[data-voy]');
    if (v) {
      const n = +v.dataset.n,
        what = v.dataset.voy;
      if (what === 'load') return switchVoyage(n);
      if (!v.dataset.sure) {
        v.dataset.sure = 1;
        v.textContent = what === 'new' ? 'Tap again to set sail' : 'Tap again to delete';
        return;
      }
      if (what === 'new') return switchVoyage(n);
      // delete
      if (n === VOY) return restartHere();
      try {
        localStorage.removeItem(voyKey(n));
        if (ONE_KETTLE) localStorage.removeItem(backupKey(n));
      } catch (er) {}
      return keepScroll(openSettings);
    }
    const lay = e.target.closest('[data-hs],[data-hand],[data-ring]');
    if (lay) {
      const d = lay.dataset;
      if (d.hs) setHudSize(+d.hs);
      else if (d.hand) setHand(d.hand);
      else setPref('ring', d.ring);
      const key = d.hs ? 'hs' : d.hand ? 'hand' : 'ring';
      for (const x of pB.querySelectorAll(`[data-${key}]`)) x.setAttribute('aria-pressed', x === lay);
      return;
    }
    const ts = e.target.closest('[data-text]');
    if (ts) {
      setTextSize(+ts.dataset.text);
      for (const x of pB.querySelectorAll('[data-text]')) x.setAttribute('aria-pressed', x === ts);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const a = b.dataset.act,
      flip = on => b.setAttribute('aria-checked', on);
    if (a === 'debug') openPlaytest();
    else if (a === 'help') openLog('help');
    else if (a === 'export' || a === 'import') openSaveTransfer(a === 'export');
    else if (a === 'full') {
      try {
        const d = document.documentElement;
        (document.fullscreenElement
          ? document.exitFullscreen()
          : (d.requestFullscreen || d.webkitRequestFullscreen).call(d)
        ).catch?.(() => toast('Full screen is not available here.'));
      } catch (er) {
        toast('Full screen is not available here.');
      }
    } else if (a === 'tips') {
      S.tutDone = 0;
      S.tips = {};
      G.step = -2;
      save();
      closePanel();
    } else if (a === 'calm') {
      setCalm(!CALM);
      flip(CALM);
    } else if (a === 'relaxed') {
      setRelaxed(!RELAXED);
      flip(RELAXED);
    } else if (a === 'minimal') {
      setPref('minimal', SETS.minimal ? 0 : 1);
      flip(!!SETS.minimal);
    } else if (a === 'snd') {
      AU.toggle();
      b.textContent = AU.pref.on ? 'Sound on' : 'Sound off';
      b.classList.toggle('alt', !AU.pref.on);
    }
  };
}

function orderRepair(r, fit = null) {
  if (r.growth && (!slipwayReady() || !validBoat({ ...S.kettle, fit }, { ...S.leg, pend: r.id }))) return false;
  const cost = tobiDisc(r.cost);
  if (S.leg.rest[r.id] || S.leg.pend || jobUnlock(r.id) || S.coins < cost || !haveNeed(r.mat)) return false;
  S.coins -= cost;
  useNeed(r.mat);
  S.leg.pend = r.id;
  if (ONE_KETTLE) {
    S.kettle.fit = fit;
    S.kettle.nights = r.id === 'coil' ? 2 : r.nights || 1;
  }
  return true;
}
function openStorage() {
  const recipes = craftList().filter(r => !missing(r.need).length);
  panel(
    'Storage',
    '<p>Ready at the workbench</p>' +
      (recipes.map(r => '<p>' + esc(r.name) + ' · ' + needStr(r.need) + '</p>').join('') ||
        '<p>Gather a few more materials.</p>') +
      ['items', 'meals', 'crops', 'furn']
        .map(
          (tab, i) =>
            '<button class="btn big" data-stock="' +
            tab +
            '">' +
            ['Materials', 'Meals & gear', 'Crops & seeds', 'Furniture'][i] +
            '</button>'
        )
        .join('')
  );
  pB.onclick = e => {
    const b = e.target.closest('[data-stock]');
    if (b) openBag(b.dataset.stock);
  };
}
function openRaftLaunch() {
  if (!raftDue() || !moored() || isletOn()) return;
  const braced = S.kettle.raft === 'braced';
  panel(
    "Wren's raft",
    `<h3>Tobi</h3><p>${
      braced
        ? "I've got the float. Slip that loop over the post. Aye, just there."
        : 'See that lopsided knot? Wren tied one just like it the day he towed me home.'
    }</p>
 <p>${braced ? 'The old boards lift clear of the water.' : 'A torn net drags one corner under. Tobi hands you the loose end.'}</p>
 <button class="btn big" data-launch>${braced ? 'Secure the raft' : 'Pull the net clear'}</button>`,
    null,
    'paper'
  );
  const next = pB.querySelector('[data-launch]');
  next.focus({ preventScroll: true });
  next.onclick = () => {
    if (!raftDue() || !moored() || isletOn()) return;
    S.kettle.raft = braced ? 'moored' : 'braced';
    save();
    if (!braced) return openRaftLaunch();
    gv();
    AU.sfx('chime');
    panel(
      "Wren's raft",
      '<p>Tobi taps a plank with his heel. “Six beds ready. Leave that knot alone, mind.”</p><button class="btn big" data-field>Visit the field</button>',
      null,
      'paper'
    );
    pB.querySelector('[data-field]').onclick = () => {
      if (scene === 'shore') boardKettle();
      openGarden(false, 'raft');
    };
  };
}
const slipwayReady = () => moored() && !isletOn();
function bookExtension(job, fit) {
  if (!job?.growth || !slipwayReady()) return false;
  const order =
    job.id === 'firstEnd' || job.id === 'otherEnd' ? { frame: fit.frame, level: fit.level, type: fit.type } : null;
  if (!orderRepair(job, order)) return false;
  save();
  return true;
}
function openKettleBuild(tab = 'Home') {
  if (!kettle || !S.leg.tarp) return;
  const k = S.kettle,
    r = S.leg.rest,
    base = boatLayout(k, r);
  const original = base.types,
    rooms = original.slice();
  const painted = r.upper && r.mast && S.gd.pots.every(q => q.st !== 'dead');
  const ends = [0, 5, ...(r.petCorner ? [3] : [])];
  const available = ends.filter(t => !rooms.includes(t));
  const options = REST.filter(j => j.growth && !r[j.id] && !jobUnlock(j.id));
  const draft = {
    color: k.color,
    bay: k.bay,
    purpose: k.purpose,
    night: palette(S.time).li > 0.5,
    frame: k.bow ? 5 : 4,
    level: 1,
    type: available.includes(5) ? 5 : available[0],
    roof: k.roof,
    stack: k.stack,
    accents: k.accents.slice(),
    selected: 2,
    job: options[0]?.id
  };
  const layer = i => [1, 1, 0, 0, (draft.bow ?? k.bow) - 1, (draft.stern ?? k.stern) - 1, -1, -1, -1][i];
  const canSwap = (i, j) =>
    i !== j &&
    rooms[i] != null &&
    rooms[j] != null &&
    layer(i) === layer(j) &&
    (i >= 6 ? r.secondBay : r.firstEnd && i !== 0 && j !== 0 && (r.upper || ![i, j].includes(1)));
  const button = (attr, name, disabled = false, on = false) =>
    `<button class="btn alt" ${attr} ${disabled ? 'disabled' : ''} aria-pressed="${!!on}">${on ? '✓ ' : ''}${esc(name)}</button>`;
  const choice = (key, entries) =>
    entries
      .map(([v, label]) => button(`data-choice="${key}" data-value="${v}"`, label, false, draft[key] === v))
      .join(' ');
  const busy = () => (S.leg.pend ? 'Tobi is busy.' : !slipwayReady() ? 'Return to Lantern Harbor.' : '');
  function quote(j) {
    const cost = tobiDisc(j.cost),
      block = busy() || jobUnlock(j.id);
    return (
      `<p>${esc(j.text)} · ${j.nights || 1} night${j.nights ? 's' : ''}</p><p>${needStr(j.mat)}${costHint(cost, j.mat, block)}</p>` +
      button(
        j.growth ? 'data-grow' : 'data-order',
        (j.growth ? 'Build' : 'Pump and fit') + ' · ' + fmt(cost) + ' coins',
        block || S.coins < cost || !haveNeed(j.mat)
      )
    );
  }
  function draw(focus) {
    const j = options.find(q => q.id === draft.job);
    const view = { ...k, rooms: rooms.slice(), ...draft },
      rest = { ...r };
    const i = draft.selected,
      t = rooms[i];
    const current = S.leg.pend && REST.find(q => q.id === S.leg.pend);
    let h = current
      ? '<p>' + esc(current.name) + ' · ' + k.nights + ' night' + (k.nights === 1 ? '' : 's') + ' left</p>'
      : '';
    if (!slipwayReady()) h += '<p>Preview only · Return to Lantern Harbor to build.</p>';
    if (tab === 'Repair') {
      const repairs = REST.filter(q => !q.growth && !r[q.id] && q.id !== 'pump');
      h +=
        repairs
          .map(
            q =>
              '<h3>' +
              esc(q.name) +
              '</h3><p>' +
              esc(jobUnlock(q.id) || q.text) +
              '</p><p>' +
              fmt(tobiDisc(q.cost)) +
              ' coins · ' +
              needStr(q.mat) +
              '</p>'
          )
          .join('') || '<p>All repairs complete.</p>';
    }
    if (tab === 'Grow') {
      h += options.map(q => button('data-job="' + q.id + '"', q.name, false, j === q)).join(' ');
      if (j && !current && !r.pump && !jobUnlock('pump')) h += button('data-section="Home"', 'Pump the hold');
      if (j && !current) {
        if (['firstEnd', 'otherEnd'].includes(j.id)) {
          if (!r.firstEnd)
            h +=
              '<h3>End</h3>' +
              choice('frame', [
                [4, 'Bow'],
                [5, 'Stern']
              ]);
          else h += '<h3>' + KETTLE_FRAMES[draft.frame] + '</h3>';
          h +=
            '<p>' +
            choice('level', [
              [1, 'Deck'],
              [2, 'Upper']
            ]) +
            '</p>' +
            choice(
              'type',
              available.map(v => [v, KETTLE_ROOMS[v]])
            );
        }
        growBoat(view, j.id, draft, r);
        rest[j.id] = 1;
        h += quote(j);
      }
      const locked = REST.find(q => q.growth && !r[q.id] && jobUnlock(q.id));
      if (locked) h += '<p>' + esc(locked.name + ' · ' + jobUnlock(locked.id)) + '</p>';
      if (!locked && !options.length) h += '<p>Both ends and all three bays are ready.</p>';
    }
    if (tab === 'Home' && !current) {
      const next = REST.find(q => !q.growth && !r[q.id] && !jobUnlock(q.id)) || j;
      if (next) h += '<p>Next at the Slipway · ' + esc(next.name) + '</p>';
    }
    if (tab === 'Home' || tab === 'Paint') {
      h += '<h3>Paint</h3>';
      if (painted)
        h += choice('color', [
          [0, 'Sunset'],
          [1, 'Bay'],
          [2, 'Plum']
        ]);
      else h += '<p>Open the galley, clear all six beds and repair the mast lamps.</p>';
      if (r.otherEnd)
        h +=
          '<p>' +
          choice('roof', [
            [0, 'Peak'],
            [1, 'Hip roof']
          ]) +
          '</p>' +
          choice('stack', [
            [0, 'Flat cap'],
            [1, 'Pointed cap']
          ]);
      if (painted || r.otherEnd)
        h +=
          '<p>' +
          button(
            'data-paint',
            'Apply finish · Free',
            !slipwayReady() || (draft.color === k.color && draft.roof === k.roof && draft.stack === k.stack)
          ) +
          '</p>';
    }
    if (tab === 'Home' || (tab === 'Grow' && !j)) {
      if (!r.pump && !current && !jobUnlock('pump')) {
        view.rooms[draft.bay] = draft.purpose;
        rest.pump = 1;
        h +=
          '<h3>First hold bay</h3>' +
          choice('bay', [
            [6, 'Left'],
            [7, 'Right']
          ]) +
          '<p>' +
          choice('purpose', [
            [7, 'Aquarium'],
            [8, 'Storage']
          ]) +
          '</p>' +
          quote(REST.find(q => q.id === 'pump'));
      } else if (!r.pump && !current) h += '<p>Hold · ' + esc(jobUnlock('pump')) + '</p>';
    }
    if (tab === 'Rooms') {
      h +=
        '<p>Pick a room below or tap it on the boat.</p>' +
        choice(
          'selected',
          rooms.flatMap((v, n) => (v == null ? [] : [[n, KETTLE_FRAMES[n] + ' · ' + KETTLE_ROOMS[v]]]))
        );
      const swaps = rooms.flatMap((v, n) =>
        canSwap(i, n) ? [button('data-swap="' + n + '"', 'Swap with ' + KETTLE_ROOMS[v])] : []
      );
      h += '<h3>' + esc(KETTLE_ROOMS[t]) + '</h3>' + (swaps.join(' ') || '<p>No swap on this floor yet.</p>');
      if ((i === 4 || i === 5) && ends.includes(t)) {
        h +=
          '<p>' +
          ends
            .filter(v => !rooms.includes(v))
            .map(v => button('data-refit="' + v + '"', 'Fit ' + KETTLE_ROOMS[v]))
            .join(' ') +
          '</p>';
        h += button('data-level', layer(i) ? 'Move to deck' : 'Move upstairs');
      }
      if (r.firstEnd && i < 6)
        h +=
          '<p>' +
          ['Original', 'Rose', 'Mint']
            .map((v, n) => button('data-tint="' + n + '"', v, false, draft.accents[t] === n))
            .join(' ') +
          '</p>';
      const changed =
        JSON.stringify([rooms, view.bow, view.stern, draft.accents]) !==
        JSON.stringify([original, k.bow, k.stern, k.accents]);
      if (!rooms.includes(k.wake)) h += '<p>You will wake in Grandpa’s cabin.</p>';
      h += '<p>' + button('data-apply', 'Apply rooms · Free', !!busy() || !changed) + '</p>';
    }
    const tabs = ['Repair', 'Grow', 'Rooms', 'Paint'];
    panel(
      'Build',
      `<div class="boat-plan"><div><canvas width="704" height="800" id="plan" aria-label="Boat preview"></canvas><br>
 ${button('data-light', draft.night ? 'See daylight' : 'See at night')}</div><div>
 <div class="tabs">${tabs.map(v => `<button data-section="${v}" aria-pressed="${v === tab}">${v}</button>`).join('')}</div>
 ${h}${button('data-slip', 'Repairs at Lantern Harbor', !slipwayReady())}</div></div>`
    );
    const canvas = $('#plan');
    const plan = canvas.closest('.boat-plan');
    plan.onkeydown = e => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
      const buttons = [...plan.querySelectorAll('button:not(:disabled)')];
      const index = buttons.indexOf(e.target);
      if (index < 0) return;
      e.preventDefault();
      buttons[(index + buttons.length + (['ArrowLeft', 'ArrowUp'].includes(e.key) ? -1 : 1)) % buttons.length].focus();
    };
    kettle.preview(canvas, { ...draft, selected: tab === 'Rooms' ? i : null, layout: boatLayout(view, rest) });
    canvas.onclick = e => {
      const bounds = canvas.getBoundingClientRect();
      const hit = canvas.frames.find(
        a =>
          Math.abs(a.x - ((e.clientX - bounds.left) * 704) / bounds.width) <= a.w &&
          Math.abs(a.y - ((e.clientY - bounds.top) * 800) / bounds.height) <= a.h
      );
      if (hit && rooms[hit.id] != null) {
        draft.selected = hit.id;
        tab = 'Rooms';
        draw();
      }
    };
    if (focus) pB.querySelector(focus)?.focus({ preventScroll: true });
    else {
      pnl.querySelector('.sheet').scrollTop = 0;
      plan.querySelector('[data-section][aria-pressed=true]')?.focus({ preventScroll: true });
    }
    pB.onclick = e => {
      const b = e.target.closest('button');
      if (!b || b.disabled) return;
      const d = b.dataset;
      if (d.slip != null && slipwayReady()) return openHarbor('tobi');
      if (d.section) {
        if (d.section === tab) return;
        return openKettleBuild(d.section);
      }
      if (d.job) draft.job = d.job;
      if (d.choice) draft[d.choice] = +d.value;
      if (d.light != null) draft.night = !draft.night;
      if (d.tint != null) draft.accents[t] = +d.tint;
      if (d.swap != null && canSwap(i, +d.swap)) {
        [rooms[i], rooms[d.swap]] = [rooms[d.swap], rooms[i]];
        draft.selected = +d.swap;
      }
      if (d.refit != null && ends.includes(t) && !rooms.includes(+d.refit)) rooms[i] = +d.refit;
      if (d.level != null && ends.includes(t)) {
        const side = i === 4 ? 'bow' : 'stern';
        draft[side] = 3 - view[side];
      }
      if (d.apply != null && !busy()) {
        const next = {
          ...k,
          rooms,
          bow: view.bow,
          stern: view.stern,
          accents: draft.accents,
          room: -1,
          wake: rooms.includes(k.wake) ? k.wake : 4
        };
        if (!validBoat(next, S.leg)) return toast('Return the inherited rooms to their floor.');
        Object.assign(k, next);
        kettle.sync();
        kettle.whole();
        save();
        AU.sfx('chime');
        return openKettleBuild('Rooms');
      }
      if (d.paint != null && slipwayReady()) {
        if (painted) k.color = draft.color;
        if (r.otherEnd) {
          k.roof = draft.roof;
          k.stack = draft.stack;
        }
        kettle.paint(k.color, k.roof, k.stack);
        save();
        AU.sfx('chime');
      }
      if (d.order != null && slipwayReady() && orderRepair(REST.find(q => q.id === 'pump'))) {
        k.bay = draft.bay;
        k.purpose = draft.purpose;
        save();
        AU.sfx('chime');
        return openKettleBuild();
      }
      if (d.grow != null && bookExtension(j, draft)) {
        AU.sfx('chime');
        return openKettleBuild('Grow');
      }
      const attr = b.getAttributeNames().find(v => v.startsWith('data-'));
      draw(
        attr
          ? '[' + attr + '="' + b.getAttribute(attr) + '"]' + (d.choice ? '[data-value="' + d.value + '"]' : '')
          : null
      );
    };
  }
  draw();
}
