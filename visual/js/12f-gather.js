'use strict';
/* Halcyon Drift · 12f-gather.js
   0.7.3 hands-on gathering. Every material still comes from the same sources, tools and saves;
   each piece now comes from a short played action that can never fail you:
   a hook pull (hold, release in the green), a sickle sweep (tap near the top of the sway).
   A slip or a miss costs nothing and can be retried at once. One energy is spent per piece landed.
   All files share one scope and load in order from index.html; see AGENTS.md. */

const HOOK_ARC = 1.2; // seconds for the tension arc to fill
const HOOK_GREEN = [0.32, 0.92]; // about 60% of the arc
const HOOK_GOLD = [0.575, 0.725]; // the clean-pull centre, about 15%
const TANGLED = [
  ['shell', 0.6],
  ['scrap', 0.3],
  ['glass', 0.1]
];
let GA = null; // the hook pull in progress: { src, t, hold }

const hookReady = source => !!source && source.tool === 'hook';
const inHookBand = (p, band) => p >= band[0] && p <= band[1];

function rollTangled() {
  let r = Math.random();
  for (const [id, w] of TANGLED) if ((r -= w) < 0) return id;
  return 'shell';
}

/* The day's gathering line for the day summary (td.gath is reset every morning with S.td). */
function gatheredLine(td = S.td) {
  const g = td.gath || {};
  const parts = Object.entries(g)
    .filter(([id]) => ITEMS[id])
    .map(([id, n]) => n + ' ' + ITEMS[id].name.toLowerCase());
  return parts.length ? 'Gathered today: ' + parts.join(' · ') : '';
}

/* The item flies from the picture to the Bag icon and the Bag gives a small pulse.
   With Reduce motion it only fades, with no flight. */
function bagFly(label, sx, sy) {
  const bag = $('#bBag');
  if (!bag || !document.body.animate) return;
  const r = bag.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'flyitem';
  f.textContent = label;
  f.style.left = sx + 'px';
  f.style.top = sy + 'px';
  document.body.appendChild(f);
  const dx = r.left + r.width / 2 - sx,
    dy = r.top + r.height / 2 - sy;
  const frames = CALM
    ? [{ opacity: 1 }, { opacity: 0 }]
    : [
        { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.5)`, opacity: 0.9 }
      ];
  const a = f.animate(frames, { duration: CALM ? 500 : 650, easing: 'ease-in', fill: 'forwards' });
  a.onfinish = () => {
    f.remove();
    bag.classList.remove('gpulse');
    if (!CALM) {
      void bag.offsetWidth;
      bag.classList.add('gpulse');
      setTimeout(() => bag.classList.remove('gpulse'), 450);
    }
  };
}

/* Put what was gathered into the Bag with every bit of feedback in one place. */
function gatherGain(id, n, wx, wy, clean) {
  const ashore = scene === 'shore';
  S.items[id] = (S.items[id] || 0) + n;
  S.td.gath = S.td.gath || {};
  S.td.gath[id] = (S.td.gath[id] || 0) + n;
  const label = `+${n} ${ITEMS[id].name}`;
  floats.push({ x: wx, y: wy - 12 - (clean ? 6 : 0), txt: label, t: 0, i: ashore ? 1 : 0 });
  const at = ashore ? isletToScreen(wx, wy) : { x: ((wx - camX) / VW) * innerWidth, y: ((wy + oy) / VH) * innerHeight };
  bagFly(label, at.x, at.y);
  if (clean && !ashore) sparkBurst(wx, wy + 2, 8, '#ffe9a0');
}

/* Landing one piece: spends one energy and one unit of the source's stock. */
function gatherLand(source, clean) {
  const left = sourceStock(source);
  if (!left) return false;
  if (S.stamina < 1) {
    toast('Rest or eat something before gathering.');
    return false;
  }
  S.stamina--;
  S.year.sources[source.id] = { day: S.day, taken: source.count - left + 1 };
  gatherGain(source.item, 1, source.x, WL - 18, clean);
  save();
  return true;
}

function gatherYearSource(source) {
  if (!S.leg.tarp || !still() || Math.abs(S.boatX - source.x) > 85 || (source.tool && !S.year.tools)) return;
  if (!sourceStock(source)) return;
  if (source.tool === 'hook') return hookPress(source);
  if (source.tool === 'sickle') return sickleSweep(source);
  // wash-up: picked up by hand, no action to play
  if (gatherLand(source, false)) AU.sfx('pickup');
}

/* ---- the hook pull ---- */
function hookPress(source) {
  if (GA) return hookRelease(); // a second press (tap mode) lets go
  if (S.stamina < 1) return toast('Rest or eat something before gathering.');
  GA = { src: source, t: 0, hold: !!I.act };
  AU.sfx('cast');
  if (!S.tips.hook) {
    S.tips.hook = 1;
    toast(GA.hold ? 'Hold the button, let go in the green.' : 'Tap again to let go in the green.');
  }
}
function hookRelease() {
  const g = GA;
  GA = null;
  if (!g) return;
  const source = g.src,
    p = g.t / HOOK_ARC;
  const green = RELAXED ? p >= 0.1 : inHookBand(p, HOOK_GREEN);
  if (!green) {
    toast(p < HOOK_GREEN[0] ? 'Too soon. Let the line run a little.' : 'The line went slack. Try again.');
    AU.sfx('snap');
    return;
  }
  const clean = inHookBand(p, HOOK_GOLD);
  if (!(source.land ? source.land(clean) : gatherLand(source, clean))) return;
  if (!source.islet) AU.sfx(clean ? 'chime' : 'plank');
  if (!clean || Math.random() >= 0.25) return;
  // A clean pull: now and then a second piece, or something tangled in the line (free of stock).
  if (Math.random() < 0.5) gatherGain(source.item, 1, source.x + 10, source.islet ? SHORE_Y - 18 : WL - 18, true);
  else gatherGain(rollTangled(), 1, source.x + 10, source.islet ? SHORE_Y - 18 : WL - 18, true);
}
/* Letting go of the held button or key ends a held pull; a tap-mode pull waits for the next press. */
function gatherLetGo() {
  if (GA && GA.hold) hookRelease();
}
function gatherUpdate(dt) {
  if (!GA) return;
  const s = GA.src;
  const gone = s.islet
    ? scene !== 'shore' || !isletOn() || Math.abs(S.shore.x - s.x) > SHORE_REACH + 2 || !snagLeft(s.id.slice(5))
    : scene !== 'sea' || !still() || Math.abs(S.boatX - s.x) > 85 || !sourceStock(s);
  if (gone) {
    GA = null;
    return;
  }
  GA.t += dt;
  if (GA.t >= HOOK_ARC) {
    if (RELAXED) return hookRelease(); // Relaxed: the whole arc is green, so the end lands it
    GA = null;
    toast('The line slipped. Try again.');
    AU.sfx('snap');
  }
}

/* ---- the sickle sweep ---- */
const kelpSway = x => Math.sin(T * 2.4 + x * 0.013);
function sickleSweep(source) {
  const clean = kelpSway(source.x) > 0.82;
  if (!gatherLand(source, clean)) return;
  AU.sfx(clean ? 'chime' : 'plip');
  if (clean && Math.random() < 0.2) gatherGain('shell', 1, source.x + 10, WL - 18, true);
}

/* ---- drawing the played parts (live, over the cached sprites) ---- */
function drawGatherUI(c) {
  const kelp = scene === 'sea' && nearbyYearSource();
  if (kelp && kelp.tool === 'sickle') {
    // the strands sway; a glint at the top of the sway says "now"
    const sw = kelpSway(kelp.x),
      kx = kelp.x - camX;
    c.fillStyle = sw > 0.82 ? 'rgba(255,240,170,.95)' : 'rgba(255,255,255,.35)';
    c.beginPath();
    c.arc(kx + sw * 7, WL - 30 - sw * 3, sw > 0.82 ? 4 : 2.5, 0, TAU);
    c.fill();
  }
  if (!GA || GA.src.islet) return;
  // The gauge hangs above the roof, because the log jam itself is under the Kettle.
  const x = S.boatX + 10 - camX,
    y = WL - 178,
    p = clamp(GA.t / HOOK_ARC, 0, 1);
  // the hook line flies out from the mast
  const mx = S.boatX + 108 - camX,
    my = WL - 64,
    reach = clamp(p * 3, 0, 1);
  c.strokeStyle = 'rgba(255,255,255,.8)';
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(mx, my);
  c.lineTo(mx + (GA.src.x - camX - mx) * reach, my + (WL - 6 - my) * reach);
  c.stroke();
  drawHookGauge(c, x, y, 34, p, GA.hold, 1);
}
/* The tension arc: the dark track, the green band, the gold centre and the needle. */
function drawHookGauge(c, x, y, rad, p, hold, s) {
  const ang = q => Math.PI + q * Math.PI;
  c.lineCap = 'round';
  const arc = (a, b, col, w) => {
    c.strokeStyle = col;
    c.lineWidth = w * s;
    c.beginPath();
    c.arc(x, y, rad, ang(a), ang(b));
    c.stroke();
  };
  arc(0, 1, 'rgba(40,30,90,.6)', 13);
  arc(RELAXED ? 0.02 : HOOK_GREEN[0], RELAXED ? 1 : HOOK_GREEN[1], '#7fd4a0', 9);
  arc(HOOK_GOLD[0], HOOK_GOLD[1], '#ffe08a', 9);
  c.strokeStyle = '#fff';
  c.lineWidth = 2.5 * s;
  c.beginPath();
  c.moveTo(x + Math.cos(ang(p)) * (rad - 11 * s), y + Math.sin(ang(p)) * (rad - 11 * s));
  c.lineTo(x + Math.cos(ang(p)) * (rad + 8 * s), y + Math.sin(ang(p)) * (rad + 8 * s));
  c.stroke();
  c.lineCap = 'butt';
  c.textAlign = 'center';
  c.font = `600 ${11 * s}px Fredoka, sans-serif`;
  c.fillStyle = '#fff';
  c.strokeStyle = 'rgba(40,30,90,.7)';
  c.lineWidth = 3 * s;
  const hint = hold ? 'Let go in the green' : 'Tap again in the green';
  c.strokeText(hint, x, y + 14 * s);
  c.fillText(hint, x, y + 14 * s);
}
