'use strict';
/* Halcyon Drift · 14-hud.js
   The HUD (meters, chips, buttons, toasts) and item icons for panels.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= HUD ================= */
const el = {
  obj: $('#obj'),
  ring: $('#ringBar'),
  ringLeft: $('#ringLeft'),
  ringLeftTime: $('#ringLeftTime'),
  ringCenter: $('#ringCenter'),
  ringRight: $('#ringRight'),
  ringRightTime: $('#ringRightTime'),
  objT: $('#objT'),
  objD: $('#objD'),
  clock: $('#clock'),
  clockT: $('#clockT'),
  clockAP: $('#clockAP'),
  clockD: $('#clockD'),
  clockIc: $('#clockIc'),
  sky: $('#clock .sky'),
  hudEl: $('#hud'),
  toast: $('#toast'),
  lowW: $('#lowW'),
  mt: { sta: $('#mtSta'), fuel: $('#mtFuel'), hull: $('#mtHull') },
  lever: $('#lever'),
  knob: $('#knob'),
  wake: $('#wake'),
  bag: $('#baggrp'),
  actL: $('#bActL'),
  coins: $('#coins'),
  track: $('#track'),
  sta: $('#mSta'),
  fuel: $('#mFuel'),
  hull: $('#mHull'),
  act: $('#bAct'),
  act2: $('#bAct2'),
  cab: $('#bCabin'),
  deco: $('#bDeco')
};
// The porthole's sky follows the hour: night indigo, a pink dawn and dusk, a pale day.
function portSky(h) {
  if (h < 5.5 || h >= 21) return '#2a2570';
  if (h < 8) return '#b98ad8';
  if (h < 17) return '#7fb4e6';
  if (h < 19.5) return '#e59ac4';
  return '#6a58c0';
}
// A tiny moon phase and the weather, drawn into the porthole's 18×9 icon (phase 0 new … 4 full … 6).
function portIcon() {
  const ph = phase(),
    lit = ph <= 4 ? ph / 4 : (7 - ph) / 3,
    // a dark disc slides off the lit one: waxing lights the right side first
    sx = 4.5 + (ph <= 4 ? -1 : 1) * 9 * lit,
    moon =
      `<clipPath id="mclip"><circle cx="4.5" cy="4.5" r="4"/></clipPath><circle cx="4.5" cy="4.5" r="4" fill="#e9fbff"/>` +
      `<circle cx="${sx.toFixed(2)}" cy="4.5" r="4.2" fill="#4a3fa8" clip-path="url(#mclip)"/>`,
    wx = S.wx === 'fog' && !morningFog() ? 'clear' : S.wx,
    w =
      wx === 'rain'
        ? '<path d="M11 2v3M14 3v3M17 2v3" stroke="#9fd8ff" stroke-width="1.3" stroke-linecap="round"/>'
        : wx === 'cloudy'
          ? '<path d="M10.5 7h6a2 2 0 0 0-1-3.8a2.6 2.6 0 0 0-4.8.6a1.6 1.6 0 0 0-.2 3.2z" fill="#eef"/>'
          : wx === 'fog'
            ? '<path d="M10 3h7M11 5.5h6M10 8h7" stroke="#e6e2f6" stroke-width="1.2" stroke-linecap="round"/>'
            : '<circle cx="13.5" cy="4.5" r="2.4" fill="#ffd76a"/>';
  return moon + w;
}
// The sailing lever's knob shows how hard the boat is being steered (or the line moved, while fishing).
function leverPos() {
  return scene === 'dive' ? clamp((I.d || 0) + (I.r || 0) - (I.u || 0) - (I.l || 0), -1, 1) : clamp(I.r - I.l, -1, 1);
}
function clockStr(m) {
  let h = Math.floor(m / 60) % 24,
    mm = Math.floor((m % 60) / 10) * 10;
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(mm).padStart(2, '0')} ${ap}`;
}
let hudCache = {};
function setTxt(e, v) {
  if (hudCache[e.id] !== v) {
    hudCache[e.id] = v;
    e.textContent = v;
  }
}
let hudKey = '';
function setW(e, v) {
  v = Math.round(v * 2) / 2;
  if (e._w !== v) {
    e._w = v;
    e.style.width = v + '%';
  }
}
// The ring bar sits under the top line; it moves below the clock's caption only where it would reach it.
const ringLayout = new ResizeObserver(() => {
  const origin = el.hudEl.getBoundingClientRect().top,
    cap = $('.capl').getBoundingClientRect(),
    ringLeft = (innerWidth - Math.min(440, innerWidth - 24)) / 2;
  let top = $('.topc').getBoundingClientRect().bottom;
  if (ringLeft < cap.right + 6) top = Math.max(top, cap.bottom);
  el.hudEl.style.setProperty('--ring-top', top - origin + 6 + 'px');
  el.hudEl.style.setProperty('--ring-bottom', top - origin + el.ring.offsetHeight + 16 + 'px');
});
for (const selector of ['.topc', '.capl', '#ringBar']) ringLayout.observe($(selector));

/* The ring bar shows in full for a few seconds when the Kettle starts sailing, reaches a new stop or the
   player taps the chip, then shrinks to the stop's name (Settings, Ring bar: Brief or Always). */
let ringUntil = 0,
  ringStop = '',
  ringMoving = false;
function ringExpand(ms = 6000) {
  ringUntil = performance.now() + ms;
}
function ringHud() {
  const hide = (scene !== 'sea' && scene !== 'aboard') || paused;
  if (el.ring.hidden !== hide) el.ring.hidden = hide;
  if (hide) return;
  const { left, center, right } = ringNeighbors();
  const now = performance.now(),
    v = Math.abs(B.v),
    moving = ringMoving ? v > 4 : v > 24;
  if (moving && !ringMoving) ringExpand(4000);
  ringMoving = moving;
  if (center.name !== ringStop) {
    ringStop = center.name;
    ringExpand(4000);
  }
  const mini = SETS.ring !== 'always' && now > ringUntil;
  if (hudCache.ringMini !== mini) {
    hudCache.ringMini = mini;
    el.ring.classList.toggle('mini', mini);
  }
  const narrow = innerHeight <= 320 && innerWidth > innerHeight;
  const compact = narrow || innerWidth < 430 || SETS.text > 1;
  // the one-line bar uses the shortest names on a narrow phone or with large text
  const tight = narrow || innerWidth < 380 || SETS.text > 1.15;
  const name = stop => (tight && stop.narrow) || (compact ? stop.short : stop.name);
  setTxt(el.ringLeft, '‹ ' + name(left));
  setTxt(el.ringLeftTime, left.eta);
  setTxt(el.ringCenter, name(center));
  setTxt(el.ringRight, name(right));
  setTxt(el.ringRightTime, right.eta); // the › is drawn by CSS
  const label = mini
    ? `Kettle at ${center.name}. Show the stops either way.`
    : `Open Wren's chart. Left: ${left.name}, ${left.eta}. Kettle: ${center.name}. Right: ${right.name}, ${right.eta}.`;
  if (hudCache.ringLabel !== label) {
    hudCache.ringLabel = label;
    el.ring.setAttribute('aria-label', label);
  }
}

// Settings, Minimal screen: the HUD rests after a quiet moment and any touch or key wakes it.
let lastInput = performance.now();
const HUD_REST = 6000;

function hud() {
  if (kettle) {
    const aboard = scene === 'aboard';
    el.hudEl.classList.toggle('voyaging', aboard || (scene === 'sea' && !!S.leg.tarp));
    const wallet = el.hudEl.classList.contains('voyaging') ? $('#bBag') : $('#baggrp');
    if (el.coins.parentNode !== wallet) wallet.append(el.coins);
    $('#bRoom').hidden = !aboard;
    if (aboard) setTxt($('#bRoom'), kettle.inRoom() ? 'Room' : 'Deck');
  }
  ringHud();
  guideTick();
  tips();
  const dayStr = `${SEASONS[Math.floor((S.day - 1) / 21) % 4]} ${((S.day - 1) % 21) + 1}`,
    [hm, ap] = clockStr(S.time).split(' ');
  setTxt(el.clockT, hm);
  setTxt(el.clockAP, ap);
  setTxt(el.clockD, dayStr);
  const pk = phase() + '|' + S.wx + '|' + morningFog() + '|' + Math.floor(S.time / 30);
  if (hudCache.port !== pk) {
    hudCache.port = pk;
    el.clockIc.innerHTML = portIcon();
    el.sky.style.fill = portSky(S.time / 60);
    el.clock.setAttribute(
      'aria-label',
      `${clockStr(S.time)}, ${dayStr}, ${PHASES[phase()]}, ${weatherName()}. Opens the map`
    );
  }
  if (el.obj) {
    const ob = objective();
    setTxt(el.objT, ob.t.replace(/^★\s*/, '')); // the pink pin is the ribbon's star
    setTxt(el.objD, objDist(ob));
  }
  setTxt(el.coins, fmt(S.coins));
  if (hudCache.bagL !== S.coins) {
    hudCache.bagL = S.coins;
    $('#bBag').setAttribute('aria-label', `Bag, ${fmt(S.coins)} coins`); // the coin icon says it on screen
  }
  const h = S.time / 60;
  setTxt(
    el.track,
    scene === 'dive'
      ? '♫ Blue Below'
      : scene === 'cabin'
        ? `♫ Kettle Radio · Comfort ${comfort()} (${tier()[0]})`
        : h < 9
          ? '♫ Low Tide Lullaby'
          : h < 17
            ? '♫ Kelp and Kettle'
            : h < 20
              ? '♫ The Pink Hour'
              : '♫ Lanterns Over Water'
  );
  const sta = clamp((S.stamina / maxSta()) * 100, 0, 100);
  setW(el.sta, sta);
  setW(el.fuel, S.fuel);
  setW(el.hull, S.hull);
  // A meter at a quarter or less turns pink and names itself under the capsule.
  const low = [
    ['sta', sta, 'Energy low'],
    ['fuel', S.fuel, 'Fuel low'],
    ['hull', S.hull, 'Hull worn']
  ].filter(([id, v]) => v <= 25);
  const lk = low.map(l => l[0]).join();
  if (hudCache.low !== lk) {
    hudCache.low = lk;
    for (const id in el.mt)
      el.mt[id].classList.toggle(
        'low',
        low.some(l => l[0] === id)
      );
    el.lowW.hidden = !low.length;
    el.lowW.textContent = low.map(l => l[2]).join(' · ');
  }
  const ml = `Energy ${Math.round(sta)} percent, fuel ${Math.round(S.fuel)} percent, hull ${Math.round(S.hull)} percent`;
  if (hudCache.ml !== ml) {
    hudCache.ml = ml;
    $('#meters').setAttribute('aria-label', ml);
  }
  // the lever: knob travel is half the track minus half the knob
  const lp = Math.round(leverPos() * 20) / 20;
  if (hudCache.lp !== lp) {
    hudCache.lp = lp;
    const travel = (el.lever.clientWidth - el.knob.offsetWidth - 10) / 2;
    el.knob.style.transform = `translateX(${(lp * travel).toFixed(1)}px)`;
    el.wake.style.width = Math.abs(lp * travel) + 'px';
    el.wake.style.left = lp < 0 ? `calc(50% - ${Math.abs(lp * travel)}px)` : '50%';
    el.wake.classList.toggle('rev', lp < 0);
    el.lever.setAttribute('aria-valuenow', Math.round(lp * 100));
  }
  // the newest message takes the goal's place under the meters (index.html, Toasts)
  const msg = el.toast.children.length > 0;
  if (hudCache.msg !== msg) {
    hudCache.msg = msg;
    el.hudEl.classList.toggle('msg', msg);
  }
  const idle =
    !!SETS.minimal &&
    (scene === 'sea' || scene === 'aboard' || (scene === 'shore' && !SHORE_WALK.moving)) &&
    !paused &&
    !msg &&
    Math.abs(B.v) < 3 &&
    performance.now() - lastInput > HUD_REST;
  if (hudCache.idle !== idle) {
    hudCache.idle = idle;
    el.hudEl.classList.toggle('idle', idle);
  }
  let label = '',
    alt = '',
    hot = false,
    dis = false;
  if (scene === 'dive') {
    label =
      D.state === 'bite' ? 'Hook!' : D.state === 'reel' ? 'Hold to reel' : D.state === 'nib' ? 'Wait…' : 'Reel up';
    hot = D.state === 'bite';
    dis = D.state === 'nib';
  } else {
    const l = ONE_KETTLE && scene === 'shore' ? [] : actions();
    label = l[0] ? l[0].label : '';
    alt = l[1] ? l[1].label : '';
  }
  // Keep the harbor buttons under the same thumbs. Space still casts from the deck and G docks.
  if (kettle) el.hudEl.classList.toggle('deck-dock', scene === 'aboard' && alt === 'Dock');
  setTxt(el.actL, label);
  setTxt(el.act2, alt);
  const hk = scene + S.leg.tarp + '|' + deco + '|' + hot + '|' + dis + '|' + !label + '|' + !alt;
  if (hudKey !== hk) {
    hudKey = hk;
    el.hudEl.classList.toggle('ashore', scene === 'shore');
    el.act.classList.toggle('hot', hot);
    el.act.disabled = dis;
    el.act.style.visibility = label ? '' : 'hidden'; // in the cabin, only when something is in reach
    el.act2.hidden = !alt;
    // Ashore the Cabin button's place becomes the way home, so boarding never moves (0.7.2.3).
    el.cab.style.display = scene === 'dive' ? 'none' : '';
    el.lever.style.display = scene === 'aboard' || (ONE_KETTLE && scene === 'shore') ? 'none' : '';
    setTxt(
      el.cab,
      scene === 'aboard'
        ? 'Helm'
        : scene === 'sea' && kettle
          ? 'Explore'
          : scene === 'cabin'
            ? 'Go out'
            : scene === 'shore'
              ? 'Kettle'
              : 'Cabin'
    );
    el.deco.style.display =
      scene === 'cabin' || scene === 'aboard' || (kettle && scene === 'sea' && S.leg.tarp) ? '' : 'none';
    el.deco.classList.toggle('on', deco);
    setTxt(el.deco, kettle ? 'Whole boat' : deco ? 'Done' : 'Decorate');
    el.lever.classList.toggle('dive', scene === 'dive');
    el.lever.setAttribute(
      'aria-label',
      scene === 'dive' ? 'Move the line up or down' : scene === 'shore' ? 'Walk left or right' : 'Sail left or right'
    );
    el.bag.style.display = scene === 'dive' ? 'none' : '';
  }
}
// Recent messages (not saved): every toast, newest first, so a message cut short can be read in full.
const MSGS = [];
function toast(msg) {
  const t = $('#toast'),
    d = document.createElement('div'),
    line = document.createElement('span');
  line.textContent = msg;
  d.appendChild(line);
  t.appendChild(d);
  while (t.children.length > 3) t.firstChild.remove();
  MSGS.unshift({ msg, day: S.day, time: S.time });
  if (MSGS.length > 30) MSGS.length = 30;
  // only the newest slip shows; a long one is clamped, gets a › and stays a little longer
  const more = line.scrollHeight > line.clientHeight + 1;
  d.classList.toggle('more', more);
  setTimeout(() => d.remove(), more ? 4600 : 3400);
}
let zoneTimer;
function showZone(z) {
  AU.sfx('chime');
  if (innerHeight <= 430) {
    toast(ZONES[z].name);
    return;
  }
  const e = $('#zone');
  e.querySelector('b').textContent = ZONES[z].name;
  e.querySelector('span').textContent = ZONES[z].sub;
  e.classList.add('show');
  clearTimeout(zoneTimer);
  zoneTimer = setTimeout(() => e.classList.remove('show'), 2600);
}
let banT;
function showBanner(f, sz, st) {
  const b = $('#banner');
  b.querySelector('img').src = icon('fish', f.id);
  b.querySelector('b').textContent = f.name;
  b.querySelector('span').textContent =
    `${sz} cm · ${'★'.repeat(st)}${'☆'.repeat(3 - st)} · ${fishPrice({ id: f.id, stars: st })} coins`;
  b.classList.add('show');
  clearTimeout(banT);
  banT = setTimeout(() => b.classList.remove('show'), 2600);
}
function goal(id) {
  if (S.goals[id]) return;
  const g = GOALS.find(x => x.id === id);
  if (!g) return;
  S.goals[id] = S.day;
  AU.sfx('goal');
  let rew = '';
  if (g.coins) {
    S.coins += g.coins;
    rew = `+${g.coins} coins`;
  }
  if (g.bait) {
    S.items.bait = (S.items.bait || 0) + g.bait;
    rew = `+${g.bait} glow bait`;
  }
  toast(`Logbook ✓ ${g.text} · ${rew}`);
}

/* ================= icons ================= */
const ICONS = {};
function icon(kind, id) {
  const key = kind + ':' + id;
  if (ICONS[key]) return ICONS[key];
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 96;
  const g = c.getContext('2d');
  g.scale(2, 2);
  const P0 = palette(12 * 60);
  if (kind === 'fish')
    drawFish(g, FM[id], 32, 24, FM[id].shape === 'eel' ? 52 : FM[id].shape === 'ray' ? 44 : 46, 1, 1.2);
  else if (kind === 'item') drawItemShape(g, id, 32, 34, 1.9);
  else if (kind === 'furn') {
    const t = FURN[id].type;
    g.translate(32, t === 'wall' ? 24 : t === 'rug' ? 30 : 40);
    g.scale(1.5, 1.5);
    drawFurn(g, id, 0, 0, P0);
  } else if (kind === 'wall') wallpaper(g, id, 6, 4, 52, 40);
  else if (kind === 'plot') {
    const [st, cov, crop, stg, wat, moss] = id.split('|');
    const cl = { st, cov, crop: crop || null, wat: +wat, moss: +moss, g: 0, age: 0 };
    if (crop) {
      const d = CROPS[crop].days;
      cl.age = +stg === 0 ? 0 : +stg === 1 ? 1 : +stg === 2 ? Math.ceil(d * 0.6) : d;
    }
    g.translate(32, 44);
    g.scale(2.5, 2.5);
    drawPlot(g, cl, 0, 0);
  } else if (kind === 'seed') {
    g.translate(32, 26);
    g.fillStyle = '#f6e6be';
    rr(g, -11, -19, 22, 30, 3);
    g.fill();
    g.strokeStyle = OUT;
    g.lineWidth = 1;
    g.stroke();
    g.fillStyle = '#c9a274';
    g.fillRect(-11, -19, 22, 5);
    g.save();
    g.translate(0, 6);
    g.scale(1.3, 1.3);
    drawItemShape(g, id, 0, 0, 0.8);
    g.restore();
  }
  return (ICONS[key] = c.toDataURL());
}
