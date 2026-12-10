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
  if (scene !== 'sea' || Math.abs(B.v) >= 40) return null;
  return DOCKS.find(d => Math.abs(S.boatX - d.x) < 150) || null;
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
  if ((id === 'kiki' || id === 'bas') && !canVisitMira()) return toast('Sail closer and slow down to visit the twins.');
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
    else S.items[nd.id] -= n;
    S.bc[bKey(set, nd)] = bGiven(set, nd) + n;
  }
  AU.sfx(setDone(set) ? 'goal' : 'pickup');
  if (setDone(set)) toast(`Supplies complete: ${set.name}`);
}
// ---- daily request ----
function makeReq() {
  const who = ['marisol', 'tobi'].concat(S.met.pell ? ['pell'] : []);
  const r = rng(S.day * 131 + 7);
  const pool = ['glassfin', 'glassfin', 'puffcod', 'ribbon', 'mossback'].concat(
    S.goals.mesas ? ['wrasse', 'mossback'] : []
  );
  const fish = pool[Math.floor(r() * pool.length)],
    n = FM[fish].price > 30 ? 1 : 1 + Math.floor(r() * 3);
  S.req = { day: S.day, npc: who[Math.floor(r() * who.length)], fish, n, done: 0 };
}
const reqReward = q => Math.round(FM[q.fish].price * q.n * 1.6 + 20);
const reqText = q => `${NPCS[q.npc].name} would like ${q.n} ${FM[q.fish].name}${q.n > 1 ? 's' : ''}`;
// ---- the current objective (HUD line and map star) ----
function objective() {
  const lo = legacyObj();
  if (lo) return lo;
  if (!S.met.pell) return { t: '★ Meet Old Pell at Beacon One', x: BEACON_X + 40 };
  if (!S.lit.b1 && !S.leg.rest.upper && S.leg.pend !== 'upper')
    return { t: '★ Ask Tobi to open up the galley, so you can cook for Pell', x: HARBOR_X + 40 };
  if (!S.lit.b1) {
    const n = beaconSetsDone();
    return {
      t: n === 3 ? '★ Light Beacon One with Pell!' : `★ Relight Beacon One · ${n}/3 supplies`,
      x: BEACON_X + 40
    };
  }
  const q = S.req;
  if (q && !q.done && q.day === S.day)
    return {
      t: `☆ ${NPCS[q.npc].name}: ${q.n} ${FM[q.fish].name}`,
      x: q.npc === 'pell' ? BEACON_X + 40 : HARBOR_X + 40
    };
  const nr = REST.find(r => !S.leg.rest[r.id] && S.leg.pend !== r.id && !jobUnlock(r.id));
  if (nr) return { t: `★ Restore the Kettle: ${nr.name.toLowerCase()} at Tobi's`, x: HARBOR_X + 40 };
  return { t: '★ Beacon Two waits past the Flats (next update)', x: null };
}
function objDist(o) {
  if (o.x === null || scene !== 'sea') return '';
  const d = o.x - S.boatX;
  if (Math.abs(d) < 150) return 'here';
  const m = Math.abs(d);
  return `${d > 0 ? '→' : '←'} ${m >= 1000 ? (m / 1000).toFixed(1) + ' km' : Math.round(m / 50) * 50 + ' m'}`;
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
  const q = S.req;
  if (q && q.npc === id && q.day === S.day) {
    const hv = S.hold.filter(z => z.id === q.fish).length;
    x += `<div class="row"><img src="${icon('fish', q.fish)}" alt=""><div><div class="nm">Request: ${q.n} ${esc(FM[q.fish].name)}</div><div class="sub">${q.done ? 'Done. Thank you!' : `You have ${hv} · reward ${reqReward(q)} coins and friendship`}</div></div>${q.done ? '' : `<button class="btn" data-act="req" data-npc="${id}" ${hv >= q.n ? '' : 'disabled'}>Hand over</button>`}</div>`;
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
      S.items[k]--;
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
    const q = S.req,
      list = S.hold.filter(z => z.id === q.fish).sort((x, y) => x.stars - y.stars);
    if (list.length < q.n) return true;
    for (let i = 0; i < q.n; i++) S.hold.splice(S.hold.indexOf(list[i]), 1);
    q.done = 1;
    S.coins += reqReward(q);
    addFr(id, FR_GAIN.request);
    f.line = 'You brought them! Here, this is for you.';
    toast(`Request done · +${reqReward(q)} coins`);
    reopen();
    return true;
  }
  return false;
}
// ---- the beacon panel ----
function openBeacon(tab = 'beacon') {
  if (!S.met.pell) {
    S.met.pell = 1;
    goal('pell');
    if (!S.req || S.req.done) makeReq();
    playScene('Beacon One', PELL_MEET, () => openBeacon());
    return;
  }
  const tabs = [
    ['beacon', 'Beacon One'],
    ['pell', 'Old Pell']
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
function openMap() {
  const cx = wx => 40 + (wx / WORLD) * 920,
    ch = S.chart,
    wy = x => 150 + Math.sin(x / 520) * 22;
  let path = '';
  for (let x = 0; x <= WORLD; x += 80) path += `${x ? 'L' : 'M'}${cx(x).toFixed(1)} ${wy(x).toFixed(1)}`;
  const zc = ['#7fd6e6', '#f2a0b0', '#c4b2f2'];
  let svg = `<svg viewBox="0 0 1000 280" role="img" aria-label="Wren's chart of the home waters"><defs><pattern id="fog" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#d9ccb0"/><circle cx="10" cy="12" r="9" fill="#e6dbc2"/><circle cx="30" cy="30" r="11" fill="#e6dbc2"/></pattern></defs>`;
  ZONES.forEach((z, i) => {
    svg += `<rect x="${cx(z.x0)}" y="40" width="${cx(z.x1) - cx(z.x0)}" height="220" fill="${zc[i]}" opacity=".35"/><text x="${(cx(z.x0) + cx(z.x1)) / 2}" y="248" text-anchor="middle" class="zl">${esc(z.name)}</text>`;
  });
  svg += `<path d="${path}" fill="none" stroke="#7a5a40" stroke-width="3" stroke-dasharray="10 8"/>`;
  if (S.lit.b1) {
    let rp = '';
    for (let x = ROUTE1[0]; x <= ROUTE1[1]; x += 40)
      rp += `${x === ROUTE1[0] ? 'M' : 'L'}${cx(x).toFixed(1)} ${wy(x).toFixed(1)}`;
    svg += `<path d="${rp}" fill="none" stroke="#ffcf5a" stroke-width="9" stroke-linecap="round" opacity=".8"/>`;
  }
  for (const h of W.hot || [])
    if (h.x < ch)
      svg += `<g transform="translate(${cx(h.x)} ${wy(h.x) + 34})"><circle r="9" fill="#4fd3e3" opacity=".5"/><circle r="4" cx="-5" cy="-4" fill="#fff"/><circle r="3" cx="5" cy="2" fill="#fff"/></g>`;
  const hx = cx(HARBOR_X),
    bx = cx(BEACON_X);
  svg += `<g transform="translate(${hx} ${wy(HARBOR_X) - 8})"><rect x="-14" y="-22" width="28" height="20" fill="#efe6cf" stroke="#3b3458" stroke-width="2"/><path d="M-18 -22 L0 -36 L18 -22 Z" fill="#c95b45" stroke="#3b3458" stroke-width="2"/><text y="-44" text-anchor="middle" class="ll">Lantern Harbor</text></g>`;
  svg += `<g transform="translate(${bx} ${wy(BEACON_X) - 8})">${S.lit.b1 ? '<circle cy="-40" r="22" fill="#ffd76a" opacity=".55"/>' : ''}<path d="M-9 0 L-6 -38 L6 -38 L9 0 Z" fill="#f2ebd8" stroke="#3b3458" stroke-width="2"/><rect x="-7" y="-48" width="14" height="10" fill="${S.lit.b1 ? '#ffd76a' : '#8f9ab0'}" stroke="#3b3458" stroke-width="2"/><text y="-58" text-anchor="middle" class="ll">Beacon One${S.lit.b1 ? ' ✦' : ''}</text></g>`;
  if (ch < WORLD)
    svg += `<rect x="${cx(ch)}" y="36" width="${980 - cx(ch)}" height="228" fill="url(#fog)" opacity=".93"/><text x="${(cx(ch) + 980) / 2}" y="160" text-anchor="middle" class="ll">Uncharted</text>`;
  const ob = objective();
  if (ob.x !== null)
    svg += `<text x="${cx(ob.x)}" y="${wy(ob.x) - (ob.x > HARBOR_X + 400 ? 92 : 78)}" text-anchor="middle" class="star">★</text>`;
  if (surpriseMarker())
    svg += `<circle cx="${cx(S.ev.x)}" cy="${wy(S.ev.x) + 42}" r="9" fill="#f4bf83" stroke="#665074" stroke-width="2"><title>${esc(surpriseLabel())}</title></circle>`;
  const trader = ondoVoyage();
  if (trader && trader.x <= ch)
    svg += `<circle cx="${cx(trader.x)}" cy="${wy(trader.x) + 64}" r="9" fill="#79b9aa" stroke="#665074" stroke-width="2"><title>Auntie Ondo</title></circle>`;
  if (buoyRace?.day === S.day)
    svg += `<circle cx="${cx(RACE_BUOY)}" cy="${wy(RACE_BUOY) + 35}" r="8" fill="#e89950"><title>Race buoy</title></circle>`;
  const bxx = cx(S.boatX);
  svg += `<g transform="translate(${bxx} ${wy(S.boatX)})"><circle r="13" fill="#f5c6e7" stroke="#3b3458" stroke-width="2.5"><animate attributeName="r" values="11;15;11" dur="1.6s" repeatCount="indefinite"/></circle><path d="M-6 2 L6 2 L4 6 L-4 6 Z M-1 -7 L-1 2 L5 0 Z" fill="#3b3458"/></g>`;
  svg += `</svg>`;
  const pct = Math.round(Math.min(1, ch / WORLD) * 100);
  let h = `<div class="chart">${svg}</div><p class="note">You · ★ next goal · charted ${pct}% of the home waters. Blue bubbles are today's hotspots, where rarer fish bite.</p>`;
  if (trader) h += '<p>Ondo’s green marker is on today’s trading route. Check the Log for her whereabouts.</p>';
  if (surpriseMarker()) h += '<p>The amber mark shows today’s surprise. Check the Log for details.</p>';
  h += `<h3>The seven beacons</h3><div class="beacons">${[1, 2, 3, 4, 5, 6, 7].map(i => `<div class="bc ${i === 1 && S.lit.b1 ? 'lit' : ''}"><i>${i === 1 ? (S.lit.b1 ? '✦' : '1') : '?'}</i><span>${i === 1 ? 'Beacon One' : 'Unknown'}</span></div>`).join('')}</div>`;
  h += `<p>Each beacon you light brings a sea town back within reach, and makes the Lantern Festival at the end of the year a little brighter.</p>`;
  panel("Wren's chart", h, null, 'paper');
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
  let h = `<h3>Day ${day} in the logbook</h3><div class="sumg"><div><b>${td.fish}</b><span>fish caught</span></div><div><b>+${fmt(td.coins)}</b><span>coins earned</span></div><div><b>+${td.fx}</b><span>Fishing XP · Lv ${slv('fishing')}</span></div><div><b>+${td.sx}</b><span>Sailing XP · Lv ${slv('sailing')}</span></div></div>`;
  if (td.best) h += `<p>Best catch: ${esc(td.best)}.</p>`;
  h += `<p>${bn}</p><h3>Kettle radio, this morning</h3><p>${esc(weatherName())} · ${esc(PHASES[phase()])}${fullIn ? `, full moon in ${fullIn} day${fullIn > 1 ? 's' : ''}` : ''}. Fish are gathering at hotspots in ${esc(hot)}.</p>`;
  if (S.req && !S.req.done) h += `<p>${esc(reqText(S.req))}.</p>`;
  const nw = S.news || {},
    gl = [];
  if (nw.fin) gl.push(`Tobi finished overnight: ${REST.find(r => r.id === nw.fin).name.toLowerCase()}. ✦`);
  if (nw.withered)
    gl.push(
      `The season turned. ${nw.withered} crop${nw.withered > 1 ? 's' : ''} withered and became sea moss for compost.`
    );
  if (S.pip.find) gl.push('Pip is waiting on the roof with something he found. Tap him.');
  if (nw.rainWatered) gl.push('Rain watered the roof pots and raft.');
  if (nw.coilWatered) gl.push('The roof sprinkler watered the pots.');
  if (S.leg.tarp && S.ev) gl.push(`Today’s surprise: ${SURPRISES[S.ev.id].name}. Check the Log for details.`);
  if (S.mail.inbox.at(-1)?.day === S.day) gl.push('Penny left a letter in the Kettle’s mailbox.');
  if (nw.ripe) gl.push(`${nw.ripe} crop${nw.ripe > 1 ? 's are' : ' is'} ready to harvest.`);
  const dry = [...S.gd.pots, ...S.gd.raft].filter(needsWater).length;
  if (dry) gl.push(`${dry} plant${dry > 1 ? 's' : ''} to water today.`);
  if (nw.sp) gl.push(`${nw.sp} new thing${nw.sp > 1 ? 's' : ''} grew on the Kettle overnight. Tap to scrape.`);
  if (daysLeft(S.day) <= 3)
    gl.push(`${SEASONS[seasonOf(S.day)]} ends in ${daysLeft(S.day)} day${daysLeft(S.day) > 1 ? 's' : ''}.`);
  if (gl.length) h += `<h3>Home</h3><p>${gl.map(esc).join(' ')}</p>`;
  h += `<button class="btn big" data-close>Good morning</button>`;
  panel(`${SEASONS[Math.floor((S.day - 1) / 21) % 4]} ${((S.day - 1) % 21) + 1}`, h, null, 'paper');
}
