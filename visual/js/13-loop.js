'use strict';
/* Halcyon Drift · 13-loop.js
   The update loop (sailing, days, docking) and the render loop with adaptive quality.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= update loop ================= */
let last = 0,
  saveT = 0;
function update(dt) {
  T += dt;
  leverTick(dt);
  for (const f of floats) f.t += dt;
  while (floats.length && floats[0].t > 1.6) floats.shift();
  if (fade > 0) {
    fade -= dt * 3.2;
    if (fade <= 0.5 && fadeTo) {
      const f = fadeTo;
      fadeTo = null;
      f();
    }
  }
  zoomT = scene === 'cabin' ? 1 : 0;
  zoom = zoomT ? cabinZoom() : 1;
  updateFX(dt);
  AU.update(dt);
  if (lastCoinsT !== null && S.coins > lastCoinsT) S.td.coins += S.coins - lastCoinsT;
  else if (lastCoinsT !== null && S.coins < lastCoinsT) S.td.spent = (S.td.spent || 0) + lastCoinsT - S.coins;
  lastCoinsT = S.coins;
  if (paused) return;
  gatherUpdate(dt);
  S.time += dt / 0.6;
  if (S.time >= 26 * 60) {
    passOut();
    return;
  }
  lifeUpdate(dt); // friends' routines, chatter, Pip, gulls (12b-life.js)
  updateSurprise();
  if (scene === 'sea') updateSea(dt);
  else if (scene === 'dive') updateDive(dt);
  else if (scene === 'shore') updateShore(dt);
  else if (scene === 'aboard') kettle.tick(dt);
  else updateCabin(dt);
  const tgt = scene === 'cabin' ? S.boatX + CABIN_CENTER - VW / 2 : seaCameraX();
  camX = lerp(camX, tgt, 1 - Math.exp(-dt * MO(4, 2.4)));
  fx = S.boatX - camX - 28;
  fy = WL - 76;
  if (kettle && S.leg.tarp && scene === 'sea') kettle.track(dt);
  saveT += dt;
  if (saveT > 20) {
    saveT = 0;
    save();
  }
}
let sailAcc = 0,
  lastCoinsT = null,
  coughT = -99;
function updateSea(dt) {
  const eng = UPG.engine.lv[S.upg.engine],
    ls = slv('sailing'),
    route = inRoute(),
    dolphins = dolphinCurrent(),
    R = S.leg.rest;
  let dir = I.r - I.l;
  if (!S.leg.tarp && dir) {
    dir = 0;
    if (!S.tips.tarpsail) {
      S.tips.tarpsail = 1;
      toast('The Kettle is still under her tarp. Tap her to pull it off.');
    }
  }
  if (advanceFogTurn(dt, dir)) return;
  if (dir * fogTurn.side > 0) dir = 0;
  const max = seaCruiseSpeed(route, dolphins, eng, ls) * (1 - 0.55 * Math.abs(edgeFog()));
  if (dir) {
    // The lever is analog: a half push holds about half speed. Past that pace the boat eases back
    // instead of stopping hard, so letting the lever slide back feels like a throttle, not a brake.
    const cap = max * Math.min(1, Math.abs(dir));
    if (Math.sign(B.v) === Math.sign(dir) && Math.abs(B.v) > cap) B.v *= Math.exp(-dt * 1.4);
    else B.v += Math.sign(dir) * 130 * dt;
    B.docked = false;
  } else B.v *= Math.exp(-dt * 1.4);
  B.v = clamp(B.v, -max, max);
  if (Math.abs(B.v) < 0.5 && !dir) B.v = 0;
  const lim = homeEast(R.engine);
  const nx = clamp(S.boatX + B.v * dt, HOME_WEST, lim);
  const dist = openWaterTravel(S.boatX, nx);
  S.boatX = nx;
  if ((nx === HOME_WEST && B.v < 0) || (R.engine && nx === lim && B.v > 0)) {
    beginFogTurn(nx === HOME_WEST ? -1 : 1);
  } else if (nx === lim && B.v > 0) B.v = 0;
  if (nx === lim && !R.engine && dir > 0 && T - coughT > 6) {
    coughT = T;
    toast("The engine coughs and won't go farther than the Shallows. Tobi can patch it.");
  }
  const wear = 1 - 0.04 * (ls - 1);
  if (S.fuel > 0 && !route && !dolphins) {
    S.fuel = Math.max(0, S.fuel - (dist / FUEL_DIST) * eng.eff * wear);
    if (S.fuel <= 0)
      toast('Out of fuel. The Kettle can crawl slowly, or Call a tow and Old Pell brings her to Lantern Harbor.');
  }
  S.hull = Math.max(0, S.hull - (dist / HULL_DIST) * wear);
  sailAcc += dist;
  if (sailAcc >= 50) {
    const n = Math.floor(sailAcc / 50); // 1 Sailing XP for every 50 units sailed
    sailAcc -= n * 50;
    addXP('sailing', n);
  }
  S.chart = Math.max(S.chart, S.boatX + 300);
  if (route && !S.tips.route) {
    S.tips.route = 1;
    toast('The Lantern Route carries the Kettle. Faster, and no fuel needed here.');
  }
  harborVoyageTick();
  ringArrival();
  const z = zoneAt(S.boatX);
  if (z !== lastZone) {
    if (lastZone !== -1) showZone(z);
    lastZone = z;
    S.zone = z;
    if (z === 1) goal('mesas');
    if (z === 2) goal('flats');
  }
  for (const p of W.pick) {
    if (S.picked.includes(p.i)) continue;
    const reach = ls >= 5 ? 40 : 0;
    if (p.x > S.boatX - 110 - reach && p.x < S.boatX + 132 + reach) {
      S.picked.push(p.i);
      collect(p);
    }
  }
}
function collect(p) {
  if (p.type === 'bottle') {
    const left = NOTES.map((n, i) => i).filter(i => !S.notes.includes(i));
    if (left.length && Math.random() < 0.7) {
      const n = left[0];
      S.notes.push(n);
      floats.push({ x: p.x, y: WL - 30, txt: "Wren's note found", t: 0 });
      setTimeout(() => openNote(n), 300);
    } else {
      const c = 40 + Math.floor(Math.random() * 90);
      S.coins += c;
      floats.push({ x: p.x, y: WL - 30, txt: `+${c} coins`, t: 0 });
    }
  } else {
    S.items[p.type] = (S.items[p.type] || 0) + 1;
    floats.push({ x: p.x, y: WL - 30, txt: `+1 ${ITEMS[p.type].name}`, t: 0 });
  }
  sparkBurst(p.x, WL - 10, 10);
  ring(p.x, WL + 1, 1, 1);
  AU.sfx('pickup');
  addXP('sailing', 2);
}
/* The action buttons. actions() lists what you can do right here, best first:
   the big button runs the first, the small one beside it the second. Taps on the
   picture (19-input.js) reach everything else, so nothing hides behind anything. */
function actions() {
  if (scene === 'aboard' && kettle.onDeck()) {
    const l = [{ label: 'Cast', run: startDive }];
    const dk = nearDock();
    if (dk)
      l.push({
        label: 'Dock',
        run: () => {
          leaveCabin();
          openDockConfirm(dk);
        }
      });
    return l;
  }
  if (scene === 'shore') return shoreActions();
  if (scene === 'sea') {
    const ashore = canStepAshore() ? [{ label: 'Step ashore', run: stepAshore }] : [];
    if (!S.leg.tarp) return [{ label: 'Uncover', run: uncover }, ...ashore];
    if (fogTurn.active) return [];
    const source = nearbyYearSource();
    const dk = nearDock(),
      l = [{ label: 'Cast', run: startDive }];
    if (source && !dk) {
      // The played gathering comes first, so its button can be held (a hook pull); Cast is one press away.
      const g = {
        label: GA ? 'Let go' : source.tool === 'hook' ? 'Pull wood' : source.tool === 'sickle' ? 'Cut kelp' : 'Collect',
        hold: source.tool === 'hook',
        run: () => gatherYearSource(source)
      };
      l.unshift(g);
    }
    if (dk)
      l.unshift({
        label: dk.id === 'beacon' ? 'Visit Pell' : dk.id === 'lagoon' ? 'Visit Mira' : 'Dock',
        run: () => openDockConfirm(dk)
      });
    if (B.docked && ashore.length) l.splice(1, 0, ...ashore);
    if (canWadeAshore() && !dk) l.splice(Math.min(1, l.length), 0, { label: 'Go ashore', run: wadeAshore });
    if (needsTow()) l.unshift({ label: 'Call a tow', run: towHome });
    // Pip on the roof, when he has a find or wants breakfast and the Kettle is slow enough to reach him
    if ((S.pip.find || pipHungry()) && Math.abs(B.v) < 40)
      l.push({ label: S.pip.find ? "Pip's find" : 'Feed Pip', run: pipTap });
    return l;
  }
  if (scene !== 'cabin') return [];
  const l = [],
    ck = CH.f === 0 ? nearClutter(CH.x) : null;
  if (ck !== null) l.push({ label: 'Clear', d: clutDist(ck, CH.x), run: () => clearClutter(ck) });
  for (const o of INTER) {
    const d = Math.abs(o.x - CH.x);
    if (o.f === CH.f && d < 12) l.push({ label: o.label, d, run: () => interact(o.id) });
  }
  // Pip follows you, so he is only an action when he has a find or wants breakfast
  if (!S.twins.searched && S.twins.shownFish && CH.f === 0 && Math.abs(CH.x + 66) <= 15)
    l.push({ label: 'Look by bench', d: 8, run: findBasSticker });
  const pd = Math.abs(PIP.x - CH.x);
  if (PIP.f === CH.f && pd < 24 && (S.pip.find || pipHungry()))
    l.push({ label: S.pip.find ? "Pip's find" : 'Feed Pip', d: pd + 6, run: pipTap });
  return l.sort((a, b) => a.d - b.d); // the nearest thing comes first
}
function onAction(second) {
  if (paused) return;
  if (scene === 'dive') {
    if (second) return;
    if (D.state === 'bite') hook();
    else if (D.state === 'aim') endDive();
    return;
  }
  const a = actions()[second ? 1 : 0];
  if (a) a.run();
}
function dock(d = nearDock() || DOCKS[0]) {
  AU.sfx('dock');
  B.v = 0;
  B.docked = true;
  S.boatX = d.x;
  save();
  if (d.id === 'beacon') openBeacon();
  else if (d.id === 'lagoon') openMira();
  else {
    finishFisherTow();
    openHarbor();
  }
}
function newDay(pass) {
  AU.sfx('morning');
  S.day++;
  if (S.wx === 'rain') S.year.washDay = S.day;
  S.time = 6 * 60;
  S.sold = {};
  S.picked = [];
  genPickups();
  S.td = { fish: 0, coins: 0, spent: 0, fx: 0, sx: 0, best: null, gath: {} };
  S.stamina = pass ? Math.round(maxSta() * 0.6) : maxSta();
  friendDrift();
  pipNight();
  petNight();
  const gd = gardenDay(),
    sp = S.leg.tarp ? upkeepNight() : 0,
    fin = ONE_KETTLE && S.leg.pend && S.kettle.nights > 1 ? null : S.leg.pend;
  if (ONE_KETTLE && S.kettle.nights) S.kettle.nights--;
  if (fin) {
    S.leg.rest[fin] = 1;
    if (kettle) {
      if (fin === 'pump') AU.sfx('pour');
      AU.sfx('fitted');
    }
    if (kettle && (fin === 'pump' || REST.find(j => j.id === fin)?.growth)) {
      growBoat(S.kettle, fin, S.kettle.fit, S.leg.rest);
      S.kettle.fit = null;
      kettle.sync();
    }
    S.leg.pend = null;
    gv();
  }
  if (raftDue() && S.kettle.raft === 'hidden') S.kettle.raft = 'offered';
  if (kettle && scene === 'aboard' && !pass) kettle.wake();
  rollWeather();
  rollSurprise();
  deliverMail();
  const rainWatered = S.wx === 'rain' && rainWaterGarden();
  const coilWatered = waterRoofCoil();
  makeReq();
  // the first week, Marisol tops up the tank each morning so the home waters are free to explore
  const fuelGift = S.day <= FREE_FUEL_DAYS && S.fuel < 99.5;
  if (fuelGift) S.fuel = 100;
  S.news = { ripe: gd.ripe, withered: gd.withered, sp, fin, rainWatered, coilWatered, fuelGift };
  if (phase() === 4) toast('Tonight is a full moon. Strange fish rise out on the Flats.');
  if (daysLeft(S.day) === 3)
    toast(`${SEASONS[seasonOf(S.day)]} ends in 3 days. Harvest what you can; crops still growing then will wither.`);
  save();
}
function passOut() {
  const wasAshore = scene === 'shore';
  const wasIslet = wasAshore && isletOn();
  if (wasAshore) {
    cancelShoreWalk();
    S.shore = null;
  }
  const pellTow = hrt('pell') >= 3;
  let lost = 0;
  if (S.hold.length && !pellTow && !wasAshore) {
    lost = Math.ceil(S.hold.length * 0.1);
    S.hold.splice(0, lost);
  }
  const atHome = Math.abs(S.boatX - HARBOR_X) < 400;
  S.boatX = HARBOR_X + 40;
  camX = seaCameraX();
  fogTurn.active = false;
  fogTurn.side = 0;
  scene = 'sea';
  deco = false;
  B.v = 0;
  newDay(true);
  panel(
    wasAshore ? 'Back aboard' : 'Towed home',
    wasAshore
      ? `<p>${wasIslet ? 'Pell rowed out to Gullrest Islet and found you asleep on the warm sand. He walked you back to the Kettle.' : 'Marisol walked you back to the Kettle after you nodded off on the pier.'}</p><button class="btn big" data-close>Start the day</button>`
      : `<div class="wren">You fell asleep at the wheel. ${pellTow ? 'Old Pell spotted the Kettle drifting and towed you home, careful as anything. Nothing spoiled.' : atHome ? 'Marisol found you snoring at the dock.' : 'Old Pell spotted the Kettle drifting and towed you home.'}</div><p>${lost ? `${lost} fish spoiled overnight. ` : ''}You wake up a little stiff with ${S.stamina} energy. Try to sleep in your bed before 2 AM.</p><button class="btn big" data-close>Start the day</button>`
  );
}
function transition(fn) {
  fade = 1;
  fadeTo = fn;
}

/* ================= render loop ================= */
function render() {
  const P = palette(S.time);
  PV = Math.floor(S.time / 3);
  LIQ = Math.round(P.li * 24);
  spBudget = 3;
  if (scene === 'dive') renderDive(P);
  else if (scene === 'cabin') renderCabin(P);
  else if (scene === 'shore') renderShore(P);
  else {
    if (kettle && S.leg.tarp) seaLens = kettle.project(P);
    try {
      renderSea(P);
    } finally {
      seaLens = null;
    }
  }
  if (fade > 0) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = `rgba(14,12,40,${1 - Math.abs(fade - 0.5) * 2})`;
    ctx.fillRect(0, 0, cv.width, cv.height);
  }
}
function frame(now) {
  // Game time follows real time down to 10 fps: a slow frame (under 20 fps) runs the update in two
  // half steps, so movement stays at normal speed instead of turning into slow motion, and each step
  // stays small enough for the physics. At 20 fps and above this is exactly one step of the frame time.
  const raw = (now - last) / 1000 || 0,
    dt = Math.min(0.1, raw),
    steps = dt > 0.05 ? 2 : 1;
  last = now;
  // a quality change resizes the canvas, which clears it: do that before drawing, never after, or the
  // player sees one empty (black) frame, a flicker
  if (aqResize) {
    aqResize = false;
    resize();
  }
  try {
    for (let i = 0; i < steps; i++) update(dt / steps);
    render();
    hud();
  } catch (e) {
    console.error(e);
  }
  autoQuality(raw);
  requestAnimationFrame(frame);
}
/* Auto quality: if the device can't keep up (under ~42 fps for 2 seconds), render at a slightly lower
   resolution, down to 70%. If it then runs smoothly for a while, step back up. Art and effects stay.
   If stepping up makes it slow again right away, stop trying to step up for 5 minutes, so a phone on the
   edge does not switch back and forth. */
let QS = 1,
  aqN = 0,
  aqSum = 0,
  aqGood = 0,
  aqLast = 0,
  aqUpT = -1e9,
  aqHold = 0,
  aqResize = false;
const AQ = !/[?&]aq=0/.test(location.search);
function autoQuality(raw) {
  if (!AQ || document.hidden || raw > 0.25 || raw <= 0) return;
  aqN++;
  aqSum += raw;
  if (aqSum < 2) return;
  const avg = aqSum / aqN;
  aqN = 0;
  aqSum = 0;
  const t = performance.now();
  if (avg > 1 / 42 && QS > 0.7) {
    QS = Math.round((QS - 0.1) * 10) / 10;
    aqGood = 0;
    aqLast = t;
    if (t - aqUpT < 30000) aqHold = t + 300000;
    aqResize = true;
  } else if (avg < 1 / 56) {
    if (++aqGood >= 5 && QS < 1 && t - aqLast > 20000 && t > aqHold) {
      QS = Math.round((QS + 0.1) * 10) / 10;
      aqGood = 0;
      aqLast = t;
      aqUpT = t;
      aqResize = true;
    }
  } else aqGood = 0;
}
