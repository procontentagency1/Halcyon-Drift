'use strict';
/* Halcyon Drift · 16-friends-days.js
   Friends, skills, logbook, Beacon One, map, the day summary and dialogue scenes.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= friends, skills, beacon, map, days ================= */
// hearts from friendship points (see FR_AT in 02-data.js)
function hrt(id) {
  const p = S.fr[id].p;
  let h = 0;
  while (h < 10 && p >= FR_AT[h + 1]) h++;
  return h;
}
const heartStr = id => '♥'.repeat(hrt(id)) + '♡'.repeat(10 - hrt(id));
function addFr(id, n) {
  const f = S.fr[id],
    b = hrt(id);
  f.p = clamp(f.p + n, 0, FR_AT[10]);
  const a = hrt(id);
  if (a > b) {
    toast(`${NPCS[id].name} ♥ ${a}`);
    AU.sfx('goal');
    if (a >= 3) goal('friend3');
    for (const at of [3, 6])
      if (b < at && a >= at) {
        toast(`${NPCS[id].name} perk: ${NPCS[id].perks[at]}`);
        if (id === 'marisol' && at === 6) S.furn.painting = (S.furn.painting || 0) + 1;
        if (id === 'pell' && at === 6) {
          S.items.bait = (S.items.bait || 0) + 5;
          S.furn.glowplant = (S.furn.glowplant || 0) + 1;
        }
      }
  }
}
const weekOf = d => Math.floor((d - 1) / 7);
// why a gift can't be given right now ('' when it can): once a day, and FR_GAIN.gifts a week
function giftWhy(id) {
  const f = S.fr[id];
  if (f.g === S.day) return 'Gift given today';
  if (f.gw && f.gw[0] === weekOf(S.day) && f.gw[1] >= FR_GAIN.gifts) return 'Two gifts this week';
  return '';
}
// overnight: a friend you haven't chatted with for 3 days drifts a little, never below the hearts earned
function friendDrift() {
  for (const [id, f] of Object.entries(S.fr)) if (f.t && S.day - f.t >= 3) f.p = Math.max(FR_AT[hrt(id)], f.p - 4);
}
function slv(id) {
  let l = 1;
  while (l < 10 && S.sk[id] >= XPT[l + 1]) l++;
  return l;
}
function addXP(id, n) {
  if (n <= 0) return;
  const b = slv(id);
  S.sk[id] += n;
  S.td[id === 'fishing' ? 'fx' : 'sx'] += n;
  const a = slv(id);
  if (a > b) {
    AU.sfx('chime');
    const sk = SKILLS[id];
    toast(`${sk.name} level ${a}! ${a === 5 ? sk.p5 : a === 8 ? sk.p8 : sk.each}`);
    if (id === 'fishing' && a >= 5) goal('fish5');
    floats.push({ x: S.boatX, y: WL - 70, txt: `${sk.name} Lv ${a}`, t: 0 });
  }
}
function nearDock() {
  if ((scene !== 'sea' && scene !== 'aboard') || Math.abs(B.v) >= 40) return null;
  return DOCKS.find(d => Math.abs(S.boatX - d.x) < 150) || (canVisitMira() ? { id: 'lagoon', x: LAGOON_X } : null);
}
const inRoute = () => !!S.lit.b1 && S.boatX > ROUTE1[0] && S.boatX < ROUTE1[1];
const npcAwake = id => (id === 'ondo' ? !!ondoVoyage() : !!routineSlot(id));
// ---- tapping a friend in the picture ----
// x is where each friend stands, in world units; tapping them opens their place.
const FRIEND_SPOTS = [
  { id: 'marisol', x: HARBOR_X - 178, open: f => openHarbor('friends', f || '#npc-marisol') },
  { id: 'tobi', x: HARBOR_X - 120, open: f => openHarbor('tobi', f) },
  { id: 'pell', x: BEACON_X + 200, open: () => openBeacon('pell') },
  { id: 'kiki', x: HARBOR_X + 97, open: () => openTwins('kiki') },
  { id: 'bas', x: HARBOR_X + 70, open: () => openTwins('bas') }
];
const TOBI_SHED = { x0: HARBOR_X - 110, x1: HARBOR_X - 50, y0: WL - 86, y1: WL - 26 };
// close enough to step ashore: the friend is in view beside the Kettle
const friendNear = id =>
  id === 'ondo'
    ? canVisitOndo()
    : Math.abs(S.boatX - (id === 'mira' ? MIRA_HOUSE.x : FRIEND_SPOTS.find(f => f.id === id).x)) < 320;
// focus: what to highlight in their panel (see focusIn)
function visitFriend(id, focus) {
  const sp = FRIEND_SPOTS.find(f => f.id === id),
    n = NPCS[id];
  if ((id === 'kiki' || id === 'bas') && !atLanternHarbor())
    return toast('Sail closer and slow down to visit the twins.');
  if (!friendNear(id)) return toast(`Sail closer to ${n.name} to say hello.`);
  if (!npcAwake(id)) {
    const hrs = {
      marisol: '7 AM to 9 PM',
      tobi: '8 AM to 7:30 PM',
      pell: '6 AM to 11:30 PM',
      kiki: '9 AM to 6 PM',
      bas: '9 AM to 6 PM'
    }[id];
    return toast(`${n.name} has gone in for the night. Around from ${hrs}.`);
  }
  if (scene === 'sea') B.v = 0;
  AU.sfx('chime');
  sp.open(focus);
}
// The cabin's boarded-up galley: Tobi opens it at his slipway.
function askTobi() {
  if (friendNear('tobi') && npcAwake('tobi')) return visitFriend('tobi', '#rest-upper');
  toast("The galley is boarded up. Sail to Tobi's slipway at Lantern Harbor and ask him.");
}
// px, py: a tap on the screen. Returns true when it was a friend (or Tobi's shed).
function friendTap(px, py) {
  const p = screenToLocal(px, py),
    wx = S.boatX + p.x,
    wy = boatPos.y + p.y,
    onBoat = p.x > -124 && p.x < 144 && p.y > -172 && p.y < 12;
  if (ondoTap(wx, wy)) return true;
  if (Math.abs(wx - MIRA_HOUSE.x) <= 32 && wy >= MIRA_HOUSE.y - 80 && wy <= MIRA_HOUSE.y - 22) {
    if (canVisitMira()) openMira();
    else toast('Sail closer and slow down to visit Mira.');
    return true;
  }
  for (const sp of FRIEND_SPOTS) {
    const fy = sp.id === 'pell' ? WL - 23 : WL - 27; // where their feet are
    const distance = Math.abs(wx - npcX(sp.id));
    if (distance < 15 && wy > fy - 40 && wy < fy + 6) {
      // Tobi stands beside the cat's crate. Prefer the closer sprite when the tap hits both.
      if (Math.abs(wx - CAT.x) < distance && catTap(wx, wy)) return true;
      visitFriend(sp.id);
      return true;
    }
  }
  if (catTap(wx, wy)) return true;
  if (!onBoat && rustyTap(wx, wy)) return true;
  const t = TOBI_SHED;
  if (!onBoat && wx > t.x0 && wx < t.x1 && wy > t.y0 && wy < t.y1) {
    visitFriend('tobi');
    return true;
  }
  return false;
}
// All friends share two stamps; only the bubble's offset changes between frames.
const CHAT_CUE_SPRITES = new Map();
function chatCue(c, id, x, y) {
  const f = S.fr[id];
  if (!f || !friendNear(id) || scene === 'dive') return;
  const ev = nextHeartScene(id);
  if (f.t === S.day && !ev) return;
  const b = y - headTop(NPCS[id].look) - 9 + Math.sin(T * 2.4) * MO(1.5, 0);
  cached(
    c,
    ev ? 'chat-cue-event' : 'chat-cue',
    0,
    x - 10,
    b,
    20,
    15,
    c => {
      c.fillStyle = 'rgba(255,255,255,.92)';
      rr(c, x - 9, b, 18, 11, 5);
      c.fill();
      c.beginPath();
      c.moveTo(x - 2, b + 10);
      c.lineTo(x, b + 14);
      c.lineTo(x + 3, b + 10);
      c.fill();
      c.fillStyle = ev ? '#e0a020' : '#6a5a9a';
      for (let i = -1; i <= 1; i++) c.fillRect(x + i * 4 - 1, b + 4.5, 2, 2);
    },
    CHAT_CUE_SPRITES,
    8
  );
}
// ---- beacon supplies (called offerings before 0.6.1; the code keeps the old names) ----
const bKey = (set, nd) => `${set.id}.${nd.id || nd.k}`;
const bGiven = (set, nd) => S.bc[bKey(set, nd)] || 0;
const setDone = set => set.need.every(nd => bGiven(set, nd) >= nd.n);
const beaconSetsDone = () => BEACON1.filter(setDone).length;
function have(nd) {
  return nd.k === 'fish' ? S.hold.filter(f => f.id === nd.id).length : nd.k === 'coins' ? S.coins : S.items[nd.id] || 0;
}
function giveOffering(set, nd) {
  const left = nd.n - bGiven(set, nd);
  if (left <= 0) return;
  if (nd.k === 'coins') {
    if (S.coins < left) return;
    S.coins -= left;
    S.bc[bKey(set, nd)] = nd.n;
  } else {
    const n = Math.min(left, have(nd));
    if (!n) return;
    if (nd.k === 'fish')
      for (let i = 0; i < n; i++) {
        const list = S.hold.filter(f => f.id === nd.id).sort((a, b) => a.stars - b.stars);
        S.hold.splice(S.hold.indexOf(list[0]), 1);
      }
    else spendItem(nd.id, n);
    S.bc[bKey(set, nd)] = bGiven(set, nd) + n;
  }
  AU.sfx(setDone(set) ? 'goal' : 'pickup');
  if (setDone(set)) toast(`Supplies complete: ${set.name}`);
}
// ---- daily request ----
function makeReq() {
  const r = rng(S.day * 131 + 7);
  const recipients = [
    'marisol',
    'tobi',
    ...(S.met.pell ? ['pell'] : []),
    ...(S.leg.rest.engine && S.lagoonVisited ? ['mira'] : [])
  ];
  const q = { day: S.day, npc: recipients[Math.floor(r() * recipients.length)], n: 1, done: 0 };
  const crops = Object.keys(CROPS).filter(id => cropInSeason(id, S.day) && (!CROPS[id].rare || S.items[id]));
  const meals = [
    ...new Set([
      ...cookList().map(row => row.output),
      ...Object.keys(ITEMS).filter(id => ITEMS[id].food && S.items[id] > 0)
    ])
  ];
  const crafts = RECIPES_CRAFT.filter(
    id =>
      FURN[id]?.craft &&
      !FURN[id].craft.rare &&
      (S.islet?.seen || !FURN[id].craft.coralstone) &&
      Object.keys(FURN[id].craft).every(
        key => (S.items[key] || 0) >= FURN[id].craft[key] || (FURN[id].craft[key] && ITEMS[key]?.fallback)
      )
  );
  const pick = choices => choices[Math.floor(r() * choices.length)];
  const kind = ['fish', 'crop', 'meal', 'craft', 'parcel'][(S.day - 1) % 5];
  if (kind === 'crop' && crops.length && S.leg.planted)
    Object.assign(q, { kind, item: pick(crops), n: 1 + Math.floor(r() * 2) });
  else if (kind === 'meal' && S.leg.rest.upper) Object.assign(q, { kind, item: pick(meals) });
  else if (kind === 'craft')
    Object.assign(q, {
      kind,
      item: pick([
        ...crafts,
        ...[
          'moss',
          'guano',
          'compost',
          'scales',
          'glass',
          'scrap',
          'driftwood',
          'kelp',
          'shell',
          'bait',
          'fillet',
          'riceball',
          'plaindish'
        ].filter(id => S.items[id] > 0),
        ...(S.islet?.seen ? ['coralstone'] : [])
      ])
    });
  if (q.item === 'coralstone')
    q.n = 3 + Math.floor(r() * 3); // coral stone is asked for by the armful
  else if (kind === 'parcel') q.kind = kind;
  if (q.kind !== 'parcel' && !q.item)
    Object.assign(q, { kind: 'fish', fish: pick(['glassfin', 'puffcod', 'ribbon']), n: 1 + Math.floor(r() * 3) });
  S.req = q;
}
const requestName = q =>
  q.kind === 'parcel' ? 'a parcel' : q.fish ? FM[q.fish].name : (ITEMS[q.item] || FURN[q.item]).name;
const reqText = q =>
  q.kind === 'parcel'
    ? `Take a parcel to ${NPCS[q.npc].name}`
    : `${NPCS[q.npc].name} would like ${q.n} × ${requestName(q)}`;
const reqReward = q =>
  q.kind === 'parcel'
    ? 35
    : Math.round(
        (q.fish
          ? FM[q.fish].price
          : (ITEMS[q.item]?.sell ??
            Object.entries(FURN[q.item].craft || {}).reduce(
              (total, [key, count]) => total + (ITEMS[key]?.sell || 0) * count,
              0
            ))) *
          q.n *
          1.6 +
          20
      );
function requestStock(q) {
  if (q.kind === 'parcel') return 1;
  if (q.fish) return S.hold.filter(f => f.id === q.fish).length;
  if (FURN[q.item]) return (S.furn[q.item] || 0) - Object.values(S.placed).filter(id => id === q.item).length;
  return S.items[q.item] || 0;
}
function requestsHTML() {
  const open = S.year.requests;
  const offer = S.req;
  let h = '<h3>Request board</h3>';
  if (offer && !offer.done && offer.day === S.day && !open.some(q => q.day === offer.day)) {
    h += `<p>${esc(reqText(offer))} · ${reqReward(offer)} coins</p><button class="btn" data-act="accept-request"${open.length >= 2 ? ' disabled' : ''}>Accept</button> <button class="btn alt" data-act="pass-request">Pass</button>`;
  }
  for (const q of open)
    h += `<p>${esc(reqText(q))} · ${requestStock(q)}/${q.n} · ${reqReward(q)} coins <button class="btn alt" data-act="cancel-request" data-day="${q.day}">Cancel</button></p>`;
  return h;
}
function boardAct(b) {
  const action = b.dataset.act;
  if (action === 'cancel-request') {
    S.year.requests = S.year.requests.filter(q => q.day !== Number(b.dataset.day));
  } else if (action === 'accept-request' || action === 'pass-request') {
    const q = S.req;
    if (!q || q.done || q.day !== S.day) return false;
    if (action === 'accept-request') {
      if (S.year.requests.length >= 2 || S.year.requests.some(row => row.day === q.day)) return false;
      S.year.requests.push({ ...q });
    }
    q.done = 1;
  } else return false;
  save();
  return true;
}
function deliverYearRequest(day, npc) {
  const q = S.year.requests.find(row => row.day === day && row.npc === npc);
  if (!q || requestStock(q) < q.n) return false;
  if (q.fish) {
    const matched = S.hold
      .filter(f => f.id === q.fish)
      .sort((a, b) => a.stars - b.stars)
      .slice(0, q.n);
    S.hold = S.hold.filter(f => !matched.includes(f));
  } else if (FURN[q.item]) S.furn[q.item] -= q.n;
  else if (q.item) spendItem(q.item, q.n);
  S.year.requests = S.year.requests.filter(row => row !== q);
  const reward = reqReward(q);
  S.coins += reward;
  addFr(npc, FR_GAIN.request);
  toast(`Request done · +${reward} coins`);
  save();
  return true;
}
// ---- the current objective (HUD line and map star) ----
function objective() {
  const lo = legacyObj();
  if (lo) return lo;
  if (!S.met.pell) return { t: '★ Meet Old Pell at Beacon One', x: BEACON_X + 40 };
  if (!S.lit.b1 && !S.leg.rest.upper && S.leg.pend !== 'upper')
    return { t: '★ Ask Tobi to open up the galley, so you can cook for Pell', x: HARBOR_X + 40 };
  if (!S.lit.b1) {
    const remaining = BEACON1.flatMap(set => set.need.filter(nd => bGiven(set, nd) < nd.n));
    if (!remaining.length) return { t: '★ Light Beacon One with Pell!', x: BEACON_X + 40 };
    if (remaining.some(nd => (nd.k === 'coins' ? have(nd) >= nd.n : have(nd) > 0)))
      return { t: `★ Bring Pell supplies · ${beaconSetsDone()}/3`, x: BEACON_X + 40 };
    const next = remaining[0];
    if (next.k === 'fish') return { t: `★ Catch ${FM[next.id].name} for Pell`, x: null };
    if (next.k === 'coins') return { t: '★ Earn coins for the beacon’s lamp oil', x: null };
    return {
      t: next.id === 'soup' ? '★ Make kelp soup for Pell' : `★ Gather ${ITEMS[next.id].name} for Pell`,
      x: null
    };
  }
  const q = S.year.requests.find(row => requestStock(row) >= row.n);
  if (q)
    return {
      t: `★ Deliver ${requestName(q)} to ${NPCS[q.npc].name}`,
      x: q.npc === 'pell' ? BEACON_X + 40 : q.npc === 'mira' ? LAGOON_X : HARBOR_X + 40
    };
  const nr = REST.find(r => !S.leg.rest[r.id] && S.leg.pend !== r.id && !jobUnlock(r.id));
  if (nr) return { t: `★ Restore the Kettle: ${nr.name.toLowerCase()} at Tobi's`, x: HARBOR_X + 40 };
  if (S.year.tools && !S.islet.seen) return { t: '★ Gullrest Islet: wade ashore for coral stone', x: ISLET.x };
  return { t: '★ Explore the home waters', x: null };
}
function objDist(o) {
  if (o.x === null || scene !== 'sea') return '';
  if (Math.abs(o.x - S.boatX) < LOCAL_STOP) return 'here';
  const destination = ringDestination(o.x);
  if (!destination) return 'Engine limit · Ask Tobi';
  const { direction, distance } = destination;
  return `${direction > 0 ? '→' : '←'} ${cruiseLabel(ringCruiseTime(S.boatX, o.x, distance))}`;
}
// ---- hotspots ----
function genHot() {
  const r = rng(S.day * 59 + 3);
  W.hot = [{ x: 800 + r() * 900 }, { x: 2400 + r() * 1700 }, { x: 4500 + r() * 1600 }];
}
const nearHot = () => (W.hot || []).find(h => Math.abs(S.boatX - h.x) < 110);
// ---- scenes ----
function playScene(title, lines, done) {
  let i = 0,
    fin = false;
  const end = () => {
    if (fin) return;
    fin = true;
    if (done) done();
  };
  const show = () => {
    const [who, txt] = lines[i];
    panel(
      title,
      `<div class="scene"><b>${esc(who)}</b><p>${esc(txt)}</p></div><div class="acts" style="justify-content:flex-end"><button class="btn big" data-act="next">${i < lines.length - 1 ? 'Next' : 'Close'}</button></div>`,
      end,
      'paper'
    );
    pB.onclick = e => {
      if (!e.target.closest('[data-act=next]')) return;
      i++;
      if (i < lines.length) show();
      else closePanel();
    };
  };
  show();
}
// ---- friend cards: one look for every friend ----
// npcCard(id) is the short card at a friend's own place (Marisol's on Sell, Tobi's on the Slipway, Pell's on
// the beacon): name, hearts, Chat and Gift in one row, then their latest line, then today's request if any.
// npcHTML(id) is the full card for the Friends tab: the same, plus their role and perks.
// Every friend uses these two, so a new friend needs no new card code.
function nextHeartScene(id) {
  return Object.keys(NPCS[id].events || {})
    .map(Number)
    .find(at => hrt(id) >= at && !S.fr[id].ev.includes(at));
}
function npcCard(id, full = false) {
  const n = NPCS[id],
    f = S.fr[id],
    h = hrt(id),
    line = f.line || n.lines[Math.min(3, Math.floor(h / 2.5))][0],
    ev = nextHeartScene(id),
    gw = giftWhy(id);
  const chat = ev
    ? `<button class="btn" data-act="talk" data-npc="${id}">Chat ✦</button>`
    : `<button class="btn" data-act="talk" data-npc="${id}" ${f.t === S.day ? 'disabled' : ''}>${f.t === S.day ? 'Chatted today' : 'Chat'}</button>`;
  const gift = `<button class="btn alt" data-act="giftpick" data-npc="${id}" ${gw ? 'disabled' : ''}>${gw || 'Gift'}</button>`;
  let x = `<div class="npc${full ? '' : ' mini'}" id="npc-${id}"><div class="npch"><b>${esc(n.name)}</b><span class="hearts sm" aria-label="${h} of 10 hearts">${heartStr(id)}</span><span class="acts">${chat}${gift}</span></div>`;
  if (full) x += `<div class="sub">${esc(n.role)}</div>`;
  x += `<div class="say">${esc(line)}</div>`;
  for (const q of S.year.requests.filter(row => row.npc === id)) {
    const hv = requestStock(q);
    const quality = hv >= q.n && CROPS[q.item] && cropUseHint({ [q.item]: q.n });
    x += `<p>${esc(reqText(q))} · ${hv}/${q.n} · ${reqReward(q)} coins${quality ? `<span class="note cost-hint">${esc(quality)}</span>` : ''}
      <button class="btn" data-act="req" data-day="${q.day}" data-npc="${id}" ${hv < q.n ? 'disabled' : ''}>Hand over</button></p>`;
  }
  if (full)
    x += `<p class="perk ${h >= 3 ? 'on' : ''}">3♥ · ${esc(n.perks[3])}${h >= 3 ? ' ✓' : ''}</p><p class="perk ${h >= 6 ? 'on' : ''}">6♥ · ${esc(n.perks[6])}${h >= 6 ? ' ✓' : ''}</p>`;
  return x + '</div>';
}
const npcHTML = id => npcCard(id, true);
// After a panel opens from a tap, bring the thing that was tapped into view and give it a short glow.
function focusIn(sel) {
  const e = sel && pB.querySelector(sel);
  if (!e) return;
  e.scrollIntoView({ block: 'center' });
  e.classList.add('focus');
}
function giftHTML(id) {
  const n = NPCS[id],
    f = S.fr[id];
  let x = `<p>Pick a gift for ${esc(n.name)}. Everyone has favourites. You'll remember what they love once you find out.</p>`;
  const hint = k =>
    !f.known.includes(k)
      ? ''
      : n.loves.includes(k)
        ? ' · <span style="color:#ff8fb8">loves this</span>'
        : n.likes.includes(k)
          ? ' · likes this'
          : n.hates.includes(k)
            ? ' · not a fan'
            : ' · it was fine';
  const seen = new Set();
  let any = false;
  for (const z of S.hold) {
    if (seen.has(z.id)) continue;
    seen.add(z.id);
    any = true;
    x += `<div class="row"><img src="${icon('fish', z.id)}" alt=""><div><div class="nm">${esc(FM[z.id].name)}</div><div class="sub">fish${hint(z.id)}</div></div><button class="btn" data-act="give" data-npc="${id}" data-id="${z.id}">Give</button></div>`;
  }
  for (const k of GIFTABLE)
    if (S.items[k] > 0) {
      any = true;
      x += `<div class="row"><img src="${icon('item', k)}" alt=""><div><div class="nm">${ITEMS[k].name}</div><div class="sub">×${S.items[k]}${hint(k)}</div></div><button class="btn" data-act="give" data-npc="${id}" data-id="${k}">Give</button></div>`;
    }
  if (!any) x += `<p>You have nothing to give yet. Catch a fish or gather something at sea.</p>`;
  return x + `<p><button class="btn alt" data-act="back">Back</button></p>`;
}
// returns true when it handled the click; reopen() redraws the current panel
function npcAct(b, reopen, gift) {
  const a = b.dataset.act,
    id = b.dataset.npc;
  if (!id && a !== 'back') return false;
  const n = NPCS[id],
    f = id ? S.fr[id] : null;
  if (a === 'talk') {
    const ev = nextHeartScene(id);
    if (ev) {
      f.ev.push(ev);
      if (id === 'tobi' && ev === 4) S.furn.chart = (S.furn.chart || 0) + 1;
      playScene(n.name, n.events[ev], () => {
        if (id === 'pell' && ev === 4) {
          const left = NOTES.map((_, i) => i).filter(i => !S.notes.includes(i));
          if (left.length) {
            S.notes.push(left[0]);
            setTimeout(() => openNote(left[0]), 50);
            return;
          }
        }
        if (id === 'tobi' && ev === 4) toast('Star chart added to your Bag.');
        reopen();
      });
      return true;
    }
    if (f.t !== S.day) {
      f.t = S.day;
      addFr(id, FR_GAIN.chat);
    }
    const pool = n.lines[Math.min(3, Math.floor(hrt(id) / 2.5))];
    f.line = pool[Math.floor(Math.random() * pool.length)];
    reopen();
    return true;
  }
  if (a === 'giftpick') {
    gift(id);
    return true;
  }
  if (a === 'back') {
    reopen();
    return true;
  }
  if (a === 'give') {
    const k = b.dataset.id,
      wk = weekOf(S.day);
    if (giftWhy(id)) return true;
    f.g = S.day;
    f.gw = f.gw && f.gw[0] === wk ? [wk, f.gw[1] + 1] : [wk, 1];
    if (FM[k]) {
      const i = S.hold.findIndex(z => z.id === k);
      if (i < 0) return true;
      S.hold.splice(i, 1);
    } else {
      if (!(S.items[k] > 0)) return true;
      spendItem(k, 1);
    }
    const nm = FM[k] ? FM[k].name : ITEMS[k].name,
      love = n.loves.includes(k),
      like = n.likes.includes(k),
      hate = n.hates.includes(k);
    if (!f.known.includes(k)) f.known.push(k);
    addFr(id, FR_GAIN[love ? 'love' : like ? 'like' : hate ? 'hate' : 'meh']);
    f.line = love
      ? `A ${nm}! How did you know? This is my favourite.`
      : like
        ? `Oh, a ${nm}. Thank you, that's kind.`
        : hate
          ? `...A ${nm}. Well. It's the thought that counts, I suppose.`
          : `For me? Thank you.`;
    AU.sfx(love ? 'catch' : 'pickup');
    reopen();
    return true;
  }
  if (a === 'req') {
    if (deliverYearRequest(Number(b.dataset.day), id)) reopen();
    return true;
  }
  return false;
}
// ---- the beacon panel ----
function openBeacon(tab = 'beacon') {
  if (!S.met.pell) {
    S.met.pell = 1;
    goal('pell');
    if (!S.req || S.req.day !== S.day) makeReq();
    playScene('Beacon One', PELL_MEET, () => openBeacon());
    return;
  }
  const tabs = [
    ['beacon', 'Beacon One'],
    ['pell', 'Old Pell'],
    ['tackle', 'Tackle shop']
  ];
  let h = `<div class="tabs">${tabs.map(([id, n]) => `<button aria-pressed="${id === tab}" data-tab="${id}">${n}</button>`).join('')}</div>`;
  if (tab === 'beacon') {
    h += npcCard('pell');
    if (S.lit.b1)
      h += `<div class="wren">Beacon One shines over the Shallows again. Lantern Route 1 runs between the harbor and here: ride it to sail faster without using fuel.</div><p>Pell's chart shows Beacon Two somewhere past Moonglass Flats. That journey arrives in the next update. Until then, fish, make friends and make the Kettle a home.</p>`;
    else {
      h += `<p>Bring these to Pell to light the beacon. Give things a little at a time; nothing is lost.</p>`;
      for (const set of BEACON1) {
        const dn = setDone(set);
        h += `<div class="set ${dn ? 'done' : ''}"><div class="nm">${dn ? '✓ ' : ''}${esc(set.name)}</div><div class="sub">${esc(set.text)}</div>`;
        for (const nd of set.need) {
          const g = bGiven(set, nd),
            full = g >= nd.n,
            hv = have(nd);
          const label =
            nd.k === 'coins' ? `${nd.n} coins for lamp oil` : nd.k === 'fish' ? FM[nd.id].name : ITEMS[nd.id].name;
          const img = nd.k === 'fish' ? icon('fish', nd.id) : icon('item', nd.k === 'coins' ? 'bait' : nd.id);
          const can = !full && (nd.k === 'coins' ? S.coins >= nd.n : hv > 0);
          h += `<div class="need"><img src="${img}" alt=""><span>${esc(label)}${nd.k === 'coins' ? '' : ` <b>${g}/${nd.n}</b>`}${!full && nd.k !== 'coins' ? ` <span class="note">· you have ${hv}</span>` : ''}</span><span class="q">${full ? '✓' : `<button class="btn" data-act="offer" data-set="${set.id}" data-nd="${nd.id || nd.k}" ${can ? '' : 'disabled'}>Give</button>`}</span></div>`;
        }
        h += `</div>`;
      }
      if (beaconSetsDone() === 3) h += `<button class="btn big" data-act="light">Light the beacon</button>`;
    }
  } else if (tab === 'pell') h += npcHTML('pell');
  else if (tab === 'tackle') h += tackleHTML();
  else if (tab.startsWith('gift:')) h += giftHTML(tab.slice(5));
  h += `<p style="margin-top:14px"><button class="btn alt big" data-close>${scene === 'cabin' ? 'Back inside' : 'Set sail'}</button></p>`;
  panel('Beacon One', h);
  const back = tab.startsWith('gift:') ? 'pell' : tab;
  pB.onclick = e => {
    const t = e.target.closest('[data-tab]');
    if (t) {
      openBeacon(t.dataset.tab);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    if (
      npcAct(
        b,
        () => openBeacon(back),
        id => openBeacon('gift:' + id)
      )
    )
      return;
    if (tab === 'tackle' && tackleAct(b)) return openBeacon('tackle');
    if (b.dataset.act === 'offer') {
      const set = BEACON1.find(x => x.id === b.dataset.set),
        nd = set.need.find(x => (x.id || x.k) === b.dataset.nd);
      giveOffering(set, nd);
      openBeacon('beacon');
    } else if (b.dataset.act === 'light') lightBeacon();
  };
}
function lightBeacon() {
  playScene('Beacon One', PELL_LIGHT, () => {
    if (S.lit.b1) return;
    S.lit.b1 = S.day;
    goal('beacon1');
    addFr('pell', 60); // a big moment: about two hearts
    AU.sfx('morning');
    setTimeout(() => AU.sfx('chime'), 900);
    const e = $('#zone');
    e.querySelector('b').textContent = 'Beacon One is lit';
    e.querySelector('span').textContent = 'Lantern Route 1 glows between the harbor and the beacon';
    e.classList.add('show');
    clearTimeout(zoneTimer);
    zoneTimer = setTimeout(() => e.classList.remove('show'), 4200);
    sparkBurst(BEACON_X - 140, WL - 150, 26);
    save();
  });
}
// ---- Wren's chart (map) ----
function openMap(opener, serviceStop) {
  // The chart is schematic. Along the bottom arc, the marker positions still follow sailing distance.
  const angle = x => ((25 + ((x - HOME_WEST) / (HOME_EAST - HOME_WEST)) * 130) * Math.PI) / 180;
  const point = x => [500 - 424 * Math.cos(angle(x)), 140 + 153 * Math.sin(angle(x))];
  const dot = (x, y, style, label, r = 8) =>
    `<circle cx="${x}" cy="${y}" r="${r}" ${style}><title>${esc(label)}</title></circle>`;
  const arc = (from, to) => `M ${point(from).join(' ')} A 424 153 0 0 0 ${point(to).join(' ')}`;
  let svg = `<svg viewBox="0 0 1000 332" role="img" aria-label="Wren's chart. Six stops on the bottom arc, fog at both ends, and a question mark in the middle.">
  <defs><pattern id="chartFog" width="30" height="18" patternUnits="userSpaceOnUse"><rect width="30" height="18" fill="#ded2c7"/><path d="M1 4h18M9 12h20" stroke="#f6efe3" stroke-width="3" stroke-linecap="round"/></pattern></defs>
  <path d="M ${point(HOME_WEST).join(' ')} C 30 160 99 44 276 32 C 446 10 554 10 724 32 C 901 44 970 160 ${point(HOME_EAST).join(' ')}" fill="none" stroke="url(#chartFog)" stroke-width="26" stroke-linecap="round"/>
  <text x="106" y="147" text-anchor="middle" class="ll">Fog</text><text x="894" y="147" text-anchor="middle" class="ll">Fog</text>
  <path d="${arc(HOME_WEST, HOME_EAST)}" fill="none" stroke="#816746" stroke-width="5" stroke-linecap="round"/>
  <circle cx="500" cy="136" r="47" fill="url(#chartFog)" stroke="#ab94a8" stroke-dasharray="4 6"/>
  <text x="500" y="150" text-anchor="middle" fill="#624966" font-size="44" font-weight="700">?</text>`;
  if (S.lit.b1)
    svg += `<path d="${arc(ROUTE1[0], ROUTE1[1])}" fill="none" stroke="#d59432" stroke-width="10" stroke-linecap="round"><title>Beacon One's current</title></path>`;
  SEA_STOPS.forEach((stop, i) => {
    const [x, y] = point(stop.x);
    svg += `<g transform="translate(${x} ${y})">
    <path d="M0 -5v-29" stroke="#886f56" stroke-width="2"/><circle cy="-40" r="16" fill="${stop.id === 'beacon' && S.lit.b1 ? '#f6c776' : '#f7e9c6'}" stroke="#57445c" stroke-width="2"/>
    <text y="-34" text-anchor="middle" class="ll">${i + 1}</text><title>${esc(stop.name)}</title></g>`;
  });
  const notes = [];
  const hotspots = (W.hot || []).filter(h => h.x < S.chart && h.x <= HOME_EAST);
  for (const h of hotspots) {
    const [x, y] = point(h.x);
    svg += dot(x, y + 22, 'fill="#70c6d7" stroke="#366575" stroke-width="2"', 'Fishing hotspot');
  }
  if (hotspots.length) {
    const waters = [...new Set(hotspots.map(h => ZONES[zoneAt(h.x)].name))].join(', ');
    notes.push(`Fishing hotspots: ${waters}.`);
  }
  const goal = objective();
  if (goal.x !== null) {
    const [x, y] = point(goal.x);
    svg += `<text x="${x}" y="${y - 62}" text-anchor="middle" class="star">★</text>`;
    notes.push(goal.t.replace(/^★\s*/, 'Goal: ') + '.');
  }
  if (surpriseMarker()) {
    const [x, y] = point(S.ev.x);
    svg += dot(x, y + 10, 'fill="#f4bf83" stroke="#665074" stroke-width="2"', surpriseLabel());
    notes.push(surpriseLabel() + '. Check the Log for details.');
  }
  const trader = ondoVoyage();
  if (trader && trader.x <= S.chart) {
    const [x, y] = point(trader.x);
    svg += dot(x, y + 10, 'fill="#79b9aa" stroke="#665074" stroke-width="2"', 'Auntie Ondo');
    notes.push(`Auntie Ondo is trading in ${ZONES[zoneAt(trader.x)].name}. Check the Log for her whereabouts.`);
  }
  if (buoyRace?.day === S.day) {
    const [x, y] = point(RACE_BUOY);
    svg += dot(x, y + 10, 'fill="#e89950"', 'Race buoy');
    notes.push(`The race buoy is in ${ZONES[zoneAt(RACE_BUOY)].name}.`);
  }
  const [x, y] = point(S.boatX);
  svg += `<g transform="translate(${x} ${y})"><circle r="13" fill="#f5c6e7" stroke="#3b3458" stroke-width="2.5"/><path d="M-6 2 L6 2 L4 6 L-4 6 Z M-1 -7 L-1 2 L5 0 Z" fill="#3b3458"/><title>Kettle</title></g></svg>`;
  const names = SEA_STOPS.map(stop => `<li>${esc(stop.name)}</li>`).join('');
  const where = ringNeighbors().center.name;
  let h = `<div class="chart">${svg}</div><ol class="ring-legend" aria-label="Stops from left to right">${names}</ol>
  <p class="note">Kettle · ${esc(where)}. ${notes.map(esc).join(' ')}</p>`;
  h += shoreServiceDetails(serviceStop);
  h += `<h3>The seven beacons</h3><div class="beacons">${[1, 2, 3, 4, 5, 6, 7].map(i => `<div class="bc ${i === 1 && S.lit.b1 ? 'lit' : ''}"><i>${i === 1 ? (S.lit.b1 ? '✦' : '1') : '?'}</i><span>${i === 1 ? 'Beacon One' : 'Unknown'}</span></div>`).join('')}</div>`;
  h +=
    '<p>Each beacon you light wakes a place and makes the Lantern Festival at the end of the year a little brighter.</p>';
  panel(
    "Wren's chart",
    h,
    () => {
      if (opener === el.ring && scene === 'sea') el.ring.hidden = false;
      opener?.focus();
    },
    'paper'
  );
  $('#pX').focus();
  if (serviceStop) focusIn('#service-' + serviceStop);
}
// ---- end of day ----
function daySummary(td, day) {
  const hot = (W.hot || []).map(hh => ZONES[zoneAt(hh.x)].name).join(', ');
  const bn = S.lit.b1
    ? 'Beacon One is lit. ✦'
    : S.met.pell
      ? `Beacon One: ${beaconSetsDone()}/3 supplies.`
      : 'Old Pell is waiting at Beacon One.';
  const fullIn = (4 - phase() + 7) % 7;
  let h = `<h3>Day ${day} in the logbook</h3><div class="sumg"><div><b>${td.fish}</b><span>fish caught</span></div><div><b>+${fmt(td.coins)} · −${fmt(td.spent || 0)}</b><span>coins earned · spent</span></div><div><b>+${td.fx}</b><span>Fishing XP · Lv ${slv('fishing')}</span></div><div><b>+${td.sx}</b><span>Sailing XP · Lv ${slv('sailing')}</span></div></div>`;
  if (td.best) h += `<p>Best catch: ${esc(td.best)}.</p>`;
  h += `<p>${bn}</p><h3>Kettle radio, this morning</h3><p>${esc(weatherName())} · ${esc(PHASES[phase()])}${fullIn ? `, full moon in ${fullIn} day${fullIn > 1 ? 's' : ''}` : ''}. Fish are gathering at hotspots in ${esc(hot)}.</p>`;
  if (S.req && !S.req.done) h += `<p>${esc(reqText(S.req))}.</p>`;
  const nw = S.news || {},
    gl = [];
  if (raftDue() && S.day === 12) gl.push('Tobi found Grandpa’s raft. Visit the Slipway when you like.');
  if (ONE_KETTLE && S.leg.pend) gl.push('Tobi is still at work. One more night.');
  if (nw.fin) gl.push(`Tobi finished overnight: ${REST.find(r => r.id === nw.fin).name.toLowerCase()}. ✦`);
  if (nw.withered)
    gl.push(`The season turned. ${nw.withered} crop${nw.withered > 1 ? 's' : ''} withered and became compost.`);
  if (S.pip.find)
    gl.push(
      ONE_KETTLE
        ? 'Pip found something. Tap him on deck.'
        : 'Pip is waiting on the roof with something he found. Tap him.'
    );
  if (nw.fuelGift)
    gl.push(
      `Marisol topped up the fuel tank, free while you settle in${S.day < FREE_FUEL_DAYS ? ` (${FREE_FUEL_DAYS - S.day} more morning${FREE_FUEL_DAYS - S.day > 1 ? 's' : ''})` : ' (the last time)'}.`
    );
  if (nw.rainWatered) gl.push(ONE_KETTLE ? 'Rain watered the garden.' : 'Rain watered the roof pots and raft.');
  if (nw.coilWatered)
    gl.push(ONE_KETTLE ? 'The wicks watered the greenhouse.' : 'The roof sprinkler watered the pots.');
  if (S.leg.tarp && S.ev) gl.push(`Today’s surprise: ${SURPRISES[S.ev.id].name}. Check the Log for details.`);
  if (S.mail.inbox.at(-1)?.day === S.day) gl.push('Penny left a letter in the Kettle’s mailbox.');
  if (nw.ripe) gl.push(`${nw.ripe} crop${nw.ripe > 1 ? 's are' : ' is'} ready to harvest.`);
  const dry = gardenCells().filter(needsWater).length;
  if (dry) gl.push(`${dry} plant${dry > 1 ? 's' : ''} to water today.`);
  if (nw.sp) gl.push(`${nw.sp} new thing${nw.sp > 1 ? 's' : ''} grew on the Kettle overnight. Tap to scrape.`);
  if (daysLeft(S.day) <= 3)
    gl.push(`${SEASONS[seasonOf(S.day)]} ends in ${daysLeft(S.day)} day${daysLeft(S.day) > 1 ? 's' : ''}.`);
  const gathered = gatheredLine(td);
  if (gathered) gl.unshift(gathered + '.');
  if (gl.length) h += `<h3>Home</h3><p>${gl.map(esc).join(' ')}</p>`;
  h += `<button class="btn big" data-close>Good morning</button>`;
  panel(`${SEASONS[Math.floor((S.day - 1) / 21) % 4]} ${((S.day - 1) % 21) + 1}`, h, null, 'paper');
}
