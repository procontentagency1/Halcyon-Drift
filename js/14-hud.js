'use strict';
/* Halcyon Drift · 14-hud.js
   The HUD (meters, chips, buttons, toasts) and item icons for panels.
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= HUD ================= */
const el = {
  obj: $('#obj'),
  objT: $('#objT'),
  objD: $('#objD'),
  clock: $('#clock'),
  coins: $('#coins'),
  track: $('#track'),
  sta: $('#mSta'),
  fuel: $('#mFuel'),
  hull: $('#mHull'),
  act: $('#bAct'),
  act2: $('#bAct2'),
  cab: $('#bCabin'),
  deco: $('#bDeco'),
  L: $('#bL'),
  R: $('#bR')
};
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
function hud() {
  guideTick();
  tips();
  setTxt(
    el.clock,
    `${SEASONS[Math.floor((S.day - 1) / 21) % 4]} ${((S.day - 1) % 21) + 1} · ${clockStr(S.time)} · ${PHASES[phase()]}`
  );
  if (el.obj) {
    const ob = objective();
    setTxt(el.objT, ob.t);
    setTxt(el.objD, objDist(ob));
  }
  setTxt(el.coins, `${fmt(S.coins)} coins`);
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
  setW(el.sta, clamp((S.stamina / maxSta()) * 100, 0, 100));
  setW(el.fuel, S.fuel);
  setW(el.hull, S.hull);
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
    const l = actions();
    label = l[0] ? l[0].label : '';
    alt = l[1] ? l[1].label : '';
  }
  setTxt(el.act, label);
  setTxt(el.act2, alt);
  const hk = scene + '|' + deco + '|' + hot + '|' + dis + '|' + !label + '|' + !alt;
  if (hudKey !== hk) {
    hudKey = hk;
    el.act.classList.toggle('hot', hot);
    el.act.disabled = dis;
    el.act.style.visibility = label ? '' : 'hidden'; // in the cabin, only when something is in reach
    el.act2.hidden = !alt;
    el.cab.style.display = scene === 'dive' ? 'none' : '';
    setTxt(el.cab, scene === 'cabin' ? 'Go out' : 'Cabin');
    el.deco.style.display = scene === 'cabin' ? '' : 'none';
    el.deco.classList.toggle('on', deco);
    setTxt(el.deco, deco ? 'Done' : 'Decorate');
    setTxt(el.L, scene === 'dive' ? '▲' : '◀');
    setTxt(el.R, scene === 'dive' ? '▼' : '▶');
    el.L.setAttribute('aria-label', scene === 'dive' ? 'Up' : 'Left');
    el.R.setAttribute('aria-label', scene === 'dive' ? 'Down' : 'Right');
  }
}
let toastQ = 0;
function toast(msg) {
  const t = $('#toast'),
    d = document.createElement('div');
  d.textContent = msg;
  t.appendChild(d);
  while (t.children.length > 3) t.firstChild.remove();
  setTimeout(() => d.remove(), 3400);
}
let zoneTimer;
function showZone(z) {
  AU.sfx('chime');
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
