'use strict';
/* Halcyon Drift · 12b-life.js
   0.5 life around the Kettle: friends' daily routines and the short lines they say out loud,
   Pip the lantern crab (breakfast, finds, following you indoors), perched gulls and the harbor cat.
   Data lives in 03b-life-data.js. All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= friends' routines ================= */
// runtime only (not saved): where each friend is right now. x is world x.
const npcAt = {};
const FACE = { marisol: -1, tobi: 1, pell: 1, mira: -1, kiki: 1, bas: -1 }; // which way each one faces when standing
const hourNow = () => S.time / 60;
const routineSlot = id => ROUTINE[id].find(r => hourNow() >= r.h[0] && hourNow() < r.h[1]) || null;
// a friend's current world x (their spot in the routine table until they have moved)
function npcX(id) {
  const a = npcAt[id];
  if (a && a.on) return a.x;
  const r = routineSlot(id) || ROUTINE[id][0];
  return r.x;
}
function updateRoutines(dt) {
  for (const id in ROUTINE) {
    const r = routineSlot(id);
    let a = npcAt[id];
    if (!r) {
      if (a) a.on = false;
      continue;
    }
    if (!a || !a.on) a = npcAt[id] = { x: r.x, dir: FACE[id], walk: 0, amt: 0, on: true, to: null, ht: 1 };
    if (a.slot !== r) a.to = null; // a new part of the day
    a.slot = r;
    let tx = r.x;
    if (r.pose === 'sweep') {
      // sweep slowly from one end of the dock to the other and back
      if (a.to === null) a.to = r.x2;
      if (Math.abs(a.x - a.to) < 0.6) a.to = a.to === r.x2 ? r.x : r.x2;
      tx = a.to;
    }
    const d = tx - a.x,
      sp = r.pose === 'sweep' ? 8 : 22;
    if (Math.abs(d) > 0.5) {
      const m = Math.sign(d) * Math.min(Math.abs(d), sp * dt);
      a.x += m;
      a.dir = Math.sign(d);
      a.walk += Math.abs(m) * STRIDE * 1.6;
      a.amt = Math.min(1, a.amt + dt * 4);
    } else {
      a.amt = Math.max(0, a.amt - dt * 4);
      if (a.amt < 0.01) a.dir = r.dir || (r.pose === 'rod' ? 1 : FACE[id]);
    }
    // Tobi's hammer: a few sparks at the slipway now and then
    if (r.pose === 'work' && a.amt < 0.1 && Math.abs(a.x - S.boatX) < 500) {
      a.ht -= dt;
      if (a.ht <= 0) {
        a.ht = 0.5 + Math.random() * 1.2;
        sparkBurst(a.x + 10, WL - 38, MO(3, 1), 'rgba(255,214,122,.9)');
      }
    }
  }
}
// Draws a friend where their routine has them, with a broom or rod, their speech bubble or chat cue.
// footY: where their feet are (view units). Call it from the harbor or beacon's live drawing.
function drawFriend(c, id, footY) {
  const a = npcAt[id];
  if (!STY.chr || !a || !a.on) return;
  const x = a.x - camX,
    r = a.slot,
    pose = r ? r.pose : 'stand';
  // A speech bubble can still be clamped into view while its speaker is offscreen.
  const inView = x > -60 && x < VW + 60;
  if (inView) drawPerson2(c, x, footY, a.dir, a.walk, pose === 'rod', a.amt, NPCS[id].look);
  if (inView && pose === 'sweep') {
    // broom
    const sw = Math.sin(T * 5) * MO(2, 0.5);
    c.strokeStyle = '#8a5a3a';
    c.lineWidth = 1.2;
    c.beginPath();
    c.moveTo(x + a.dir * 3, footY - 17);
    c.lineTo(x + a.dir * (8 + sw), footY - 1);
    c.stroke();
    c.fillStyle = '#e0b45a';
    c.beginPath();
    c.moveTo(x + a.dir * (5 + sw), footY + 1);
    c.lineTo(x + a.dir * (11 + sw), footY + 1);
    c.lineTo(x + a.dir * (8.5 + sw), footY - 4);
    c.closePath();
    c.fill();
  }
  if (nearS !== 1) return; // no words in the reflection
  if (talk.id === id)
    saying = { x, y: footY - headTop(NPCS[id].look) - 11 }; // drawn last, over gulls and the boat (drawSaying)
  else if (id !== 'pell' || S.met.pell) chatCue(c, id, x, footY);
}

/* ================= chatter ================= */
// One friend at a time says a short line out loud when the Kettle is near.
const talk = { id: null, text: '', t: 0 },
  lastLine = {};
let saying = null; // where this frame's speech bubble goes, set by drawFriend
function drawSaying(c) {
  if (saying && talk.id && seaLens) {
    // Project the measured head once. Text keeps its screen size and never enters the water pass.
    const x = (saying.x * seaLens.scale + seaLens.x) / k;
    const y = (saying.y * seaLens.scale + seaLens.y) / k;
    if (x >= 0 && x <= VW && y >= 35 && y < VH && !kettle.inRoom()) {
      c.save();
      c.setTransform(k, 0, 0, k, 0, 0);
      speech(c, x, y, talk.text);
      c.restore();
    }
  } else if (saying && talk.id) speech(c, saying.x, saying.y, talk.text);
  saying = null;
}
let talkT = 3;
// conditions a CHATTER line can ask for
const LIFE_IF = {
  tarp0: () => !S.leg.tarp,
  tarp1: () => !!S.leg.tarp && !S.lit.b1,
  galley0: () => !!S.leg.tarp && !S.leg.rest.upper,
  engine0: () => !!S.leg.rest.upper && !S.leg.rest.engine,
  engine1: () => !!S.leg.rest.engine,
  beacon0: () => !S.lit.b1,
  beacon1: () => !!S.lit.b1,
  moon: () => phase() === 4,
  pip0: () => !!S.leg.tarp && S.pip.fed !== S.day,
  lunch: id => !!npcAt[id] && !!npcAt[id].slot && !!npcAt[id].slot.lunch
};
function pickLine(id) {
  const h = hourNow(),
    when = h < 11 ? 'am' : h < 17 ? 'pm' : h < 21 ? 'eve' : 'night',
    ok = CHATTER[id].filter(l => (!l.when || l.when === when) && (!l.if || LIFE_IF[l.if](id)) && l.t !== lastLine[id]);
  if (!ok.length) return null;
  const noticed = ok.filter(l => l.if);
  const pool = noticed.length && Math.random() < 0.6 ? noticed : ok;
  return (lastLine[id] = pool[Math.floor(Math.random() * pool.length)].t);
}
function updateChatter(dt) {
  if (talk.id) {
    talk.t -= dt;
    if (talk.t <= 0) talk.id = null;
    return;
  }
  talkT -= dt;
  if (talkT > 0 || scene === 'dive') return;
  talkT = 6 + Math.random() * 8;
  const who = Object.keys(ROUTINE).filter(
    id => npcAt[id] && npcAt[id].on && Math.abs(npcAt[id].x - S.boatX) < 330 && (id !== 'pell' || S.met.pell)
  );
  if (!who.length) return;
  const id = who[Math.floor(Math.random() * who.length)],
    text = pickLine(id);
  if (text) Object.assign(talk, { id, text, t: 4.5 });
}
// a speech bubble with up to two lines of text; x, y: the bubble's bottom middle (view units)
function speech(c, x, y, text) {
  c.save();
  const ts = SETS.text || 1; // Settings, Text size
  c.font = `600 ${9 * ts}px Fredoka, sans-serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  const words = text.split(' '),
    lines = [''];
  for (const w of words) {
    const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w;
    if (c.measureText(t).width > 136 * ts && lines[lines.length - 1] && lines.length < 2) lines.push(w);
    else lines[lines.length - 1] = t;
  }
  const w = Math.max(...lines.map(l => c.measureText(l).width)) + 10 * ts,
    h = (lines.length * 10.5 + 5) * ts,
    // keep it on screen; when the cabin is zoomed in, the visible part of the view is narrower
    left = fx - fx / zoom + 4,
    right = fx + (VW - fx) / zoom - 4,
    bx = clamp(x - w / 2, left, right - w),
    by = y - h + Math.sin(T * 2) * MO(0.8, 0);
  c.fillStyle = 'rgba(255,255,255,.95)';
  rr(c, bx, by, w, h, 4);
  c.fill();
  c.beginPath();
  c.moveTo(x - 3, by + h - 0.5);
  c.lineTo(x, by + h + 4);
  c.lineTo(x + 3, by + h - 0.5);
  c.fill();
  c.fillStyle = '#3b3458';
  lines.forEach((l, i) => c.fillText(l, bx + w / 2, by + (8 + i * 10.5) * ts));
  c.restore();
}

/* ================= Pip the lantern crab ================= */
// Pip lives near the roof pots and follows the player indoors when asked.
// Every morning he'd like breakfast: kelp, or else your cheapest fish. The morning after a breakfast he
// sometimes has found something for you. He sleeps from 10 PM, by the bed indoors.
// Runtime only: f floor, x boat-local x (indoors), rx x on the roof, cheer: seconds of happy hopping.
const PIP = { f: 0, x: 0, rx: 14, rt: 0, dir: 1, walk: 0, amt: 0, cheer: 0, wait: 0, proud: false };
const pipAsleep = () => S.time >= 22 * 60 || S.time < 6 * 60;
const pipHungry = () => !!S.leg.tarp && S.pip.fed !== S.day && !pipAsleep();
function updatePip(dt) {
  PIP.cheer = Math.max(0, PIP.cheer - dt);
  if (!S.leg.tarp) return;
  if (PIP.proud && scene === 'sea') {
    PIP.proud = false;
    PIP.cheer = 2.4;
    sparkBurst(S.boatX + PIP.rx, boatPos.y - 150, MO(8, 3));
    toast(ONE_KETTLE ? 'Pip dances on deck. What a catch!' : 'Pip dances on the roof. What a catch!');
  }
  let tx;
  if (scene === 'cabin') {
    if (pipAsleep()) tx = PIP.f === 0 ? 20 : -16;
    else if (!S.pip.follow) tx = PIP.x;
    else if (PIP.f !== CH.f) tx = -16;
    else tx = Math.abs(CH.x - PIP.x) > 18 ? CH.x - Math.sign(CH.x - PIP.x) * 14 : PIP.x;
    const want = pipAsleep() ? 0 : S.pip.follow ? CH.f : PIP.f;
    if (PIP.f !== want && Math.abs(PIP.x + 16) < 1) {
      PIP.wait += dt;
      if (PIP.wait > 0.5) {
        PIP.f = want;
        PIP.wait = 0;
      }
    }
    tx = clamp(tx, FLOORS[PIP.f].x0 + 4, FLOORS[PIP.f].x1 - 4);
    const d = tx - PIP.x;
    if (Math.abs(d) > 0.5) {
      const m = Math.sign(d) * Math.min(Math.abs(d), 34 * dt);
      PIP.x += m;
      PIP.dir = Math.sign(d);
      PIP.walk += Math.abs(m) * 0.9;
      PIP.amt = 1;
    } else PIP.amt = 0;
  } else {
    // on the roof: a little wander now and then, holding still while the boat moves fast
    PIP.rt -= dt;
    if (PIP.rt <= 0) {
      PIP.rt = 3 + Math.random() * 5;
      PIP.tr = pipAsleep() || Math.abs(B.v) > 40 ? PIP.rx : 2 + Math.random() * 26;
    }
    const d = (PIP.tr === undefined ? PIP.rx : PIP.tr) - PIP.rx;
    if (Math.abs(d) > 0.5) {
      const m = Math.sign(d) * Math.min(Math.abs(d), 14 * dt);
      PIP.rx += m;
      PIP.dir = Math.sign(d);
      PIP.walk += Math.abs(m) * 0.9;
      PIP.amt = 1;
    } else PIP.amt = 0;
  }
}
function pipIndoors() {
  PIP.f = CH.f;
  PIP.x = S.pip.follow ? clamp(CH.x + 18, FLOORS[CH.f].x0 + 4, FLOORS[CH.f].x1 - 4) : 47;
}
// drawn in boat-local units, inside drawBoat's transform
function drawPip(c, P, cut, ashore) {
  if (!S.leg.tarp && !ashore) return;
  const indoor = cut && scene === 'cabin',
    x = ashore?.x ?? (indoor ? PIP.x : PIP.rx),
    y0 = ashore?.y ?? (indoor ? FLOORS[PIP.f].y : -140),
    hop = PIP.cheer > 0 ? Math.abs(Math.sin(T * 9)) * MO(4, 1.5) : PIP.amt ? Math.abs(Math.sin(PIP.walk * 3)) * 0.8 : 0,
    y = y0 - hop,
    sleep = pipAsleep(),
    leg = Math.sin(PIP.walk * 3) * PIP.amt;
  c.save();
  c.translate(x, y);
  c.lineCap = 'round';
  // legs
  c.strokeStyle = '#b8563f';
  c.lineWidth = 0.8;
  c.beginPath();
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const lx = s * (2 + i * 1.4),
        sw = (i % 2 ? leg : -leg) * 0.8;
      c.moveTo(lx, -2);
      c.lineTo(lx + s * 1.6 + sw, 0);
    }
  c.stroke();
  // body
  c.fillStyle = '#f08a6c';
  ell(c, 0, -3, 5, 3.4);
  c.fill();
  c.stroke();
  // claws
  c.fillStyle = '#e6735a';
  const cw = PIP.cheer > 0 ? Math.sin(T * 12) * 1.5 : 0;
  circ(c, -6, -4.5 - cw, 1.5);
  c.fill();
  circ(c, 6, -4.5 + cw, 1.5);
  c.fill();
  // eyes (closed when asleep)
  c.fillStyle = '#3b3458';
  c.strokeStyle = '#3b3458';
  if (sleep) {
    c.lineWidth = 0.6;
    c.beginPath();
    c.moveTo(-2.8, -6.8);
    c.lineTo(-1.2, -6.8);
    c.moveTo(1.2, -6.8);
    c.lineTo(2.8, -6.8);
    c.stroke();
  } else {
    circ(c, -2, -7, 0.9);
    c.fill();
    circ(c, 2, -7, 0.9);
    c.fill();
  }
  // lantern on its stalk
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(0, -6);
  c.quadraticCurveTo(PIP.dir * 1.5, -9, 0, -11);
  c.stroke();
  const glowA = sleep ? 0.5 + 0.2 * Math.sin(T * 1.5) : 1;
  c.fillStyle = mixcS([255, 240, 190], [255, 228, 138], P.li);
  c.globalAlpha = glowA;
  circ(c, 0, -12.5, 2);
  c.fill();
  c.globalAlpha = 1;
  c.restore();
  const gx = boatPos.x + x,
    gy = boatPos.y + y - 12.5;
  if (P.li > 0.1 && nearS === 1) glows.push({ x: gx, y: gy, r: 14, c: [255, 220, 130], a: 0.6 * P.li * glowA });
  if (nearS !== 1) return;
  // what Pip wants: breakfast (a little fish in a bubble), a find (a twinkle), or sleep (z)
  if (sleep) {
    c.fillStyle = 'rgba(255,255,255,.8)';
    c.font = '600 6px Fredoka, sans-serif';
    c.fillText('z', x + 5, y - 14 - ((T * 4) % 6));
  } else if (S.pip.find) {
    const tw = 0.6 + 0.4 * Math.sin(T * 6);
    c.fillStyle = `rgba(255,214,122,${tw})`;
    c.save();
    c.translate(x + 7, y - 9);
    c.rotate(T);
    c.fillRect(-2.5, -0.5, 5, 1);
    c.fillRect(-0.5, -2.5, 1, 5);
    c.restore();
  } else if (pipHungry()) {
    const by = y - 23 + Math.sin(T * 3) * MO(1, 0);
    c.fillStyle = 'rgba(255,255,255,.92)';
    rr(c, x - 6, by, 12, 8, 3.5);
    c.fill();
    c.fillStyle = '#7fd6ee';
    ell(c, x - 0.5, by + 4, 2.6, 1.5);
    c.fill();
    c.beginPath();
    c.moveTo(x + 1.6, by + 4);
    c.lineTo(x + 3.6, by + 2.4);
    c.lineTo(x + 3.6, by + 5.6);
    c.fill();
  }
}
// tapping Pip, or the action button next to him: his find first, then breakfast, then a pat
function pipTap() {
  if (!S.leg.tarp) return;
  const wx = scene === 'cabin' ? S.boatX + PIP.x : S.boatX + PIP.rx,
    wy = scene === 'cabin' ? boatPos.y + FLOORS[PIP.f].y - 20 : boatPos.y - 160;
  if (S.pip.find) {
    const id = S.pip.find;
    S.pip.find = null;
    S.items[id] = (S.items[id] || 0) + 1;
    PIP.cheer = 1.2;
    AU.sfx('pickup');
    floats.push({ x: wx, y: wy, txt: `+1 ${ITEMS[id].name}`, t: 0 });
    toast(`Pip found ${ITEMS[id].name.toLowerCase()} for you!`);
    return;
  }
  if (pipHungry()) {
    const food = PIP_FOOD.find(k => S.items[k] > 0);
    let what;
    if (food) {
      S.items[food]--;
      what = ITEMS[food].name.toLowerCase();
    } else if (S.hold.length) {
      const f = S.hold.reduce((a, b) => (FM[b.id].price < FM[a.id].price ? b : a));
      S.hold.splice(S.hold.indexOf(f), 1);
      what = FM[f.id].name.toLowerCase();
    } else {
      toast('Pip would like breakfast: a bit of kelp, or a small fish. Kelp floats by out at sea.');
      return;
    }
    S.pip.fed = S.day;
    PIP.cheer = 1.6;
    AU.sfx('pickup');
    floats.push({ x: wx, y: wy, txt: '♥', t: 0 });
    toast(`Pip munches the ${what} happily.`);
    return;
  }
  openLog('pets');
}
// is a tap (boat-local p) on Pip?
function pipHit(p) {
  if (!S.leg.tarp) return false;
  if (scene === 'cabin') return Math.abs(p.x - PIP.x) < 10 && p.y > FLOORS[PIP.f].y - 16 && p.y < FLOORS[PIP.f].y + 3;
  return Math.abs(p.x - PIP.rx) < 11 && p.y > -158 && p.y < -132;
}
// overnight: the morning after a breakfast, Pip sometimes has found something
function pipNight() {
  if (S.pip.fed !== S.day - 1 || S.pip.find || Math.random() >= PIP_FIND_CHANCE) return;
  let r = Math.random() * PIP_FINDS.reduce((a, f) => a + f.w, 0);
  S.pip.find = PIP_FINDS.find(f => (r -= f.w) < 0).id;
}

/* ================= gulls and the harbor cat ================= */
// Gulls sit on the harbor lamp and on the Kettle's mast lantern, and fly off when the Kettle rushes past.
const GULLS = [
  { at: () => ({ x: HARBOR_X - 134, y: WL - 80 }), on: true, t: 0, fly: 0 },
  { at: () => ({ x: S.boatX + 110, y: boatPos.y - 122 }), on: false, t: 6, fly: 0, mast: true }
];
function updateGulls(dt) {
  const day = hourNow() >= 6.5 && hourNow() < 19.5; // gulls roost at night
  for (const g of GULLS) {
    if (g.fly > 0) {
      g.fly += dt;
      if (g.fly > 3) g.fly = 0;
      continue;
    }
    const a = g.at(),
      fast = Math.abs(B.v) > 45 && scene === 'sea',
      near = Math.abs(a.x - S.boatX) < (g.mast ? 999 : 160);
    if (g.on && ((fast && near) || !day)) {
      g.on = false;
      g.fly = 0.01;
      g.fx = a.x;
      g.fy = a.y;
      g.t = 20 + Math.random() * 25;
      continue;
    }
    if (!g.on) {
      g.t -= dt;
      if (g.t <= 0 && day && !fast && (!g.mast || (S.leg.tarp && scene === 'sea'))) g.on = true;
    }
  }
}
function drawGull(c, x, y, dir, flap) {
  c.save();
  c.translate(x, y);
  c.scale(dir, 1);
  c.lineWidth = 0.6;
  c.strokeStyle = 'rgba(60,50,90,.8)';
  if (flap === null) {
    c.fillStyle = '#f4f2f8';
    ell(c, 0, -2.6, 3.6, 2.2);
    c.fill();
    c.stroke();
    circ(c, 2.6, -5, 1.6);
    c.fill();
    c.stroke();
    c.fillStyle = '#b9b6cc';
    ell(c, -1, -2.8, 2.4, 1.2);
    c.fill();
    c.fillStyle = '#f2c14e';
    c.fillRect(3.8, -5.2, 1.8, 0.8);
    c.fillStyle = '#3b3458';
    c.fillRect(2.9, -5.6, 0.6, 0.6);
  } else {
    // flying: a soft "m" of wings
    c.strokeStyle = '#f4f2f8';
    c.lineWidth = 1.1;
    const w = Math.sin(flap) * 2.5;
    c.beginPath();
    c.moveTo(-5, -w);
    c.quadraticCurveTo(-2.5, -3 - w, 0, 0);
    c.quadraticCurveTo(2.5, -3 - w, 5, -w);
    c.stroke();
  }
  c.restore();
}
function drawGulls(c) {
  for (const g of GULLS) {
    if (g.mast && scene === 'cabin') continue;
    if (g.on) {
      const a = g.at();
      drawGull(c, a.x - camX, a.y, 1, null);
    } else if (g.fly > 0) {
      const t = g.fly;
      drawGull(c, g.fx - camX + t * 40, g.fy - t * 30 - t * t * 4, 1, T * 14);
    }
  }
}
// The harbor cat naps on the crates by the lamp from 9 AM to 6 PM. It does not want to be friends. Yet.
const CAT = { x: HARBOR_X - 129, y: WL - 51 };
const catAround = () => !ownsPet('harbor') && hourNow() >= 9 && hourNow() < 18;
function drawCat(c) {
  if (!catAround()) return;
  const x = CAT.x - camX,
    y = CAT.y,
    br = Math.sin(T * 1.6) * MO(0.35, 0.1),
    tail = Math.sin(T * 0.9) * MO(1.2, 0.3);
  c.save();
  c.translate(x, y);
  c.lineWidth = 0.6;
  c.strokeStyle = 'rgba(60,40,40,.75)';
  c.fillStyle = '#f0a04a';
  // tail curling round
  c.beginPath();
  c.moveTo(4.5, -1.5);
  c.quadraticCurveTo(8, -1 + tail, 6, 0.2);
  c.lineWidth = 1.6;
  c.strokeStyle = '#e08a36';
  c.stroke();
  c.lineWidth = 0.6;
  c.strokeStyle = 'rgba(60,40,40,.75)';
  ell(c, 0, -2.4 - br, 5.4, 2.6 + br);
  c.fill();
  c.stroke();
  // head
  circ(c, -4.4, -3.6, 2.4);
  c.fill();
  c.stroke();
  c.beginPath();
  c.moveTo(-6.2, -5);
  c.lineTo(-5.8, -7.2);
  c.lineTo(-4.6, -5.6);
  c.moveTo(-3.8, -5.8);
  c.lineTo(-2.8, -7.2);
  c.lineTo(-2.6, -5);
  c.fill();
  // stripes and a closed eye
  c.strokeStyle = '#c8722a';
  c.beginPath();
  c.moveTo(-1, -4.6);
  c.lineTo(-0.4, -2.8);
  c.moveTo(1.4, -4.8);
  c.lineTo(1.8, -3);
  c.stroke();
  c.strokeStyle = '#3b3458';
  c.beginPath();
  c.moveTo(-5.6, -3.8);
  c.lineTo(-4.4, -3.6);
  c.stroke();
  c.restore();
}
function catTap(wx, wy) {
  if (!catAround() || Math.abs(wx - CAT.x) > 13 || wy < CAT.y - 13 || wy > CAT.y + 5) return false;
  if (atLanternHarbor()) openHarborCat();
  else toast('Sail closer and slow down to visit the harbor cat.');
  return true;
}

/* ================= tick ================= */
function lifeUpdate(dt) {
  updateRoutines(dt);
  updateChatter(dt);
  updatePip(dt);
  updateGulls(dt);
}
