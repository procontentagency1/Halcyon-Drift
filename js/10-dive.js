'use strict';
/* Halcyon Drift · 10-dive.js
   The fishing mini-game (dive scene).
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= dive (fishing) ================= */
const D = {
  hot: false,
  state: 'aim',
  depth: 3,
  camD: 0,
  fish: [],
  rocks: [],
  kelp: [],
  motes: [],
  schools: [],
  eng: null,
  reel: null,
  win: 0,
  bite: 0,
  nib: 0,
  spawnT: 0,
  used: false
};
const rodLv = () => UPG.rod.lv[S.upg.rod];
const holdCap = () => UPG.hold.lv[S.upg.hold].cap;
function timeOK(tag) {
  const h = S.time / 60;
  if (tag === 'any') return true;
  if (tag === 'day') return h >= 7 && h < 18;
  if (tag === 'twilight') return h < 8 || (h >= 17 && h < 20.5);
  if (tag === 'night') return h >= 20;
  if (tag === 'fullnight') return h >= 20 && phase() === 4;
  return false;
}
function eligible() {
  return FISH.filter(f => f.zones.includes(S.zone) && timeOK(f.time));
}
const fw = f => f.w * (1 + f.price * (D.hot ? 1 / 40 : 0) + f.price * (morningFog() ? 1 / 85 : 0));
function pickFish(list) {
  let tot = 0;
  for (const f of list) tot += fw(f);
  let r = Math.random() * tot;
  for (const f of list) {
    r -= fw(f);
    if (r <= 0) return f;
  }
  return list[0];
}
function spawnFish(reach) {
  const el = eligible();
  const list = reach ? el.filter(f => f.d[0] <= rodLv().depth) : el;
  if (!list.length) return;
  const f = pickFish(list),
    side = Math.random() < 0.5 ? -1 : 1;
  D.fish.push({
    f,
    x: side * (VW * 0.5 + 40) * (reach ? Math.random() : 1),
    dep: lerp(f.d[0], f.d[1], Math.random()),
    dir: -side || 1,
    sp: 14 + Math.random() * 16,
    ph: Math.random() * TAU,
    st: 'swim',
    L: 14 + (f.size[0] + f.size[1]) * 0.22,
    cool: 0
  });
}
let deckCast = false;
function startDive() {
  if (fogTurn.active) return;
  if (S.stamina < 1) {
    toast('Too tired to fish. Eat something from your Bag.');
    return;
  }
  S.stamina = Math.max(0, S.stamina - 1);
  B.v = 0;
  deckCast = scene === 'aboard';
  if (deckCast) kettle.whole();
  goal('cast');
  if (S.hold.length >= holdCap()) toast('Your hold is full. Sell or fillet some fish first.');
  D.state = 'aim';
  D.depth = 3;
  D.camD = 0;
  D.fish = [];
  D.eng = null;
  D.reel = null;
  D.used = false;
  const surprise = surpriseCast();
  D.hot = !!nearHot() || surprise;
  if (surprise) toast('Today’s surprise: fish are gathering right here.');
  else if (D.hot) toast('Hotspot! Rarer fish are biting here.');
  const r = rng(Math.floor(S.boatX / 40) + S.day * 31);
  D.rocks = [];
  for (let i = 0; i < 7; i++)
    D.rocks.push({ x: (r() - 0.5) * VW * 1.4, top: 24 + r() * 110, w: 40 + r() * 90, far: r() < 0.5, seed: r() * 1e5 });
  D.kelp = [];
  for (let i = 0; i < 16; i++)
    D.kelp.push({ x: (r() - 0.5) * VW * 1.3, base: 150 + r() * 10, h: 12 + r() * 30, ph: r() * TAU });
  D.motes = [];
  for (let i = 0; i < 50; i++) D.motes.push({ x: r() * VW, d: r() * 160, s: 0.5 + r() * 1.2, sp: 1 + r() * 3 });
  D.schools = [];
  for (let i = 0; i < 3; i++)
    D.schools.push({ x: (r() - 0.5) * VW, d: 6 + r() * 60, dir: r() < 0.5 ? -1 : 1, n: 6 + Math.floor(r() * 6) });
  for (let i = 0; i < 7; i++) spawnFish(true);
  for (let i = 0; i < 4; i++) spawnFish(false);
  for (const f of D.fish) f.x = (Math.random() - 0.5) * VW * 1.1;
  AU.sfx('cast');
  transition(() => {
    scene = 'dive';
  });
}
function endDive() {
  AU.sfx('reelup');
  transition(() => {
    scene = deckCast ? 'aboard' : 'sea';
    deckCast = false;
    D.eng = null;
    D.reel = null;
  });
}
function updateDive(dt) {
  const maxD = rodLv().depth;
  if (D.state === 'aim') {
    const v = leverPos() * 14; // the lever and the arrow keys, analog
    D.depth = clamp(D.depth + v * dt, 1, maxD);
    if (dragDepth !== null) D.depth = clamp(dragDepth, 1, maxD);
  }
  D.camD = lerp(D.camD, D.depth, 1 - Math.exp(-dt * 4));
  for (const s of D.schools) {
    s.x += s.dir * 22 * dt;
    if (Math.abs(s.x) > VW * 0.8) s.dir *= -1;
  }
  for (const m of D.motes) {
    m.d -= m.sp * dt * 0.4;
    if (m.d < 0) m.d = 160;
  }
  // fish
  for (const f of D.fish) {
    f.ph += dt;
    f.cool = Math.max(0, f.cool - dt);
    if (f.st === 'swim') {
      f.x += f.dir * f.sp * dt;
      f.dep += Math.sin(f.ph * 0.8) * dt * 0.6;
      if (Math.abs(f.x) > VW * 0.62) {
        f.dir = f.x > 0 ? -1 : 1;
      }
      if (
        D.state === 'aim' &&
        !D.eng &&
        f.cool <= 0 &&
        Math.abs(f.dep - D.depth) < 5 &&
        Math.abs(f.x) < 130 &&
        S.hold.length < holdCap()
      ) {
        const p = 0.4 * ((S.items.bait || 0) > 0 ? 1.8 : 1) * (D.hot ? 1.5 : 1) * biteWeather() * dt;
        if (Math.random() < p) {
          f.st = 'come';
          D.eng = f;
        }
      }
    } else if (f.st === 'come') {
      const dx = -f.x,
        dd = D.depth - f.dep;
      f.dir = dx > 0 ? 1 : -1;
      f.x += clamp(dx, -40 * dt, 40 * dt);
      f.dep += clamp(dd, -6 * dt, 6 * dt);
      if (Math.abs(dx) < f.L * 0.5 + 2 && Math.abs(dd) < 1) {
        AU.sfx('nib');
        f.st = 'nib';
        D.nib = 0.5 + Math.random() * 1;
        D.state = 'nib';
      }
      if (Math.abs(f.dep - D.depth) > 9) {
        f.st = 'swim';
        D.eng = null;
        f.cool = 3;
      }
    } else if (f.st === 'flee') {
      f.x += f.dir * 120 * dt;
    }
  }
  D.fish = D.fish.filter(f => !(f.st === 'flee' && Math.abs(f.x) > VW));
  if (D.fish.length < 10) {
    D.spawnT -= dt;
    if (D.spawnT <= 0) {
      spawnFish(Math.random() < 0.7);
      D.spawnT = 2 + Math.random() * 3;
    }
  }
  if (D.state === 'nib') {
    D.nib -= dt;
    const f = D.eng;
    f.x = -f.dir * f.L * 0.45 + Math.sin(T * 14) * 1.2;
    if (D.nib <= 0) {
      D.state = 'bite';
      D.win = (easyFish(f.f) ? 1.6 : 0.95) * (1 + 0.06 * (slv('fishing') - 1));
      AU.sfx('bite');
    }
  } else if (D.state === 'bite') {
    D.win -= dt;
    if (D.win <= 0) {
      miss('It got away. Hook faster when you see the !');
    }
  } else if (D.state === 'reel') updateReel(dt);
}
// A forgiving fish: common ones always, every fish but the legends with Relaxed fishing on (0.6.2).
const easyFish = f => !!f.easy || (RELAXED && !f.legend);
let lostFish = 0; // lost this session, for the one-time Relaxed fishing tip
function miss(msg) {
  if (D.eng && ++lostFish === 3 && !RELAXED && !S.tips.relaxed) {
    S.tips.relaxed = 1;
    setTimeout(() => toast('Fish keep slipping away? Turn on Relaxed fishing at the helm.'), 2600);
  }
  const f = D.eng;
  if (f) {
    f.st = 'flee';
    f.dir = Math.random() < 0.5 ? -1 : 1;
  }
  D.eng = null;
  D.reel = null;
  D.state = 'aim';
  if (msg) toast(msg);
}
function hook() {
  if (D.state !== 'bite') return;
  S.stamina = Math.max(0, S.stamina - 3);
  // glow bait is used when a fish is landed (catchFish), so a lost fish costs nothing
  const f = D.eng.f;
  D.state = 'reel';
  D.reel = { dist: 100, ten: 20, over: 0, burst: 0, bt: 1 + Math.random(), start: D.depth, pull: f.pull };
}
function updateReel(dt) {
  const R = D.reel,
    pow = rodLv().pow;
  R.bt -= dt;
  if (R.bt <= 0) {
    R.burst = R.burst > 0 ? 0 : 0.6 + Math.random() * 0.9;
    R.bt = R.burst > 0 ? R.burst : 1 + Math.random() * 1.6;
    if (R.burst) R.burst = 1;
  }
  const bf = R.burst ? 2.2 : 1;
  const lf = slv('fishing');
  if (I.act) {
    R.dist -= 30 * pow * (1 + 0.03 * (lf - 1)) * dt;
    R.ten += (14 + 22 * R.pull * bf) * (1 - 0.03 * (lf - 1)) * (S.year.float ? 0.9 : 1) * dt;
    S.stamina = Math.max(0, S.stamina - 0.9 * dt);
  } else {
    R.ten -= 45 * dt;
    R.dist += (3 + 6 * R.pull * bf) * dt * (RELAXED && !D.eng.f.legend ? 0.5 : 1);
  }
  // A forgiving fish never snaps the line: tension stops just short and reeling stalls until you ease off.
  const easy = easyFish(D.eng.f);
  R.ten = clamp(R.ten, 0, easy ? 97 : 100);
  if (easy && R.ten >= 97 && I.act) R.dist += 30 * pow * (1 + 0.03 * (lf - 1)) * dt;
  if (R.ten >= 99) {
    R.over += dt;
    if (R.over > (lf >= 5 ? 0.85 : 0.5)) {
      AU.sfx('snap');
      miss('Snap! The line broke. Ease off when it glows red.');
      return;
    }
  } else R.over = Math.max(0, R.over - dt * 0.5);
  D.depth = Math.max(1.5, (R.start * R.dist) / 100);
  const f = D.eng;
  f.dep = D.depth + 1;
  f.x = Math.sin(T * (4 + R.pull * 3)) * (10 + R.burst * 16);
  f.dir = Math.cos(T * 4) > 0 ? 1 : -1;
  if (R.dist >= 145) {
    miss('It slipped away into the deep.');
    return;
  }
  if (R.dist <= 0) catchFish();
}
function catchFish() {
  if ((S.items.bait || 0) > 0) S.items.bait--;
  const f = D.eng.f,
    sz = Math.round(lerp(f.size[0], f.size[1], Math.random() ** 1.4)),
    q = (sz - f.size[0]) / (f.size[1] - f.size[0] || 1);
  let stars = q > 0.8 ? 3 : q > 0.45 ? 2 : 1;
  if (slv('fishing') >= 8 && stars < 3 && Math.random() < 0.15) stars++;
  if (stars === 3 || f.price >= 60) PIP.proud = !!S.leg.tarp; // Pip cheers when you're back on deck
  D.fish = D.fish.filter(x => x !== D.eng);
  D.eng = null;
  D.reel = null;
  D.state = 'aim';
  D.depth = 3;
  if (S.hold.length >= holdCap()) {
    toast('Hold full, so you let it go.');
    return;
  }
  S.hold.push({ id: f.id, size: sz, stars });
  const log = S.fishLog[f.id] || (S.fishLog[f.id] = { n: 0, best: 0 });
  log.n++;
  log.best = Math.max(log.best, sz);
  showBanner(f, sz, stars);
  AU.sfx('catch');
  S.td.fish++;
  if (!S.td.bestP || f.price * stars > S.td.bestP) {
    S.td.bestP = f.price * stars;
    S.td.best = `${f.name}, ${sz} cm ${'★'.repeat(stars)}`;
  }
  addXP('fishing', Math.round(8 + stars * 4 + f.price / 6));
  goal('firstfish');
  if (S.time >= 20 * 60) goal('night');
  if (Object.keys(S.fishLog).length >= 8) goal('species8');
  if (f.legend) goal('legend');
}
function renderDive(P) {
  const c = ctx;
  c.setTransform(k, 0, 0, k, 0, 0);
  const U = 5.2,
    lureY = VH * 0.44,
    surf = Math.min(VH * 0.16, lureY - D.camD * U),
    Y = d => surf + d * U,
    cx = VW / 2;
  const night = P.li;
  // sky band
  if (surf > 0) {
    const g = c.createLinearGradient(0, 0, 0, surf);
    g.addColorStop(0, rgba(P.sm));
    g.addColorStop(1, rgba(P.sb));
    c.fillStyle = g;
    c.fillRect(0, 0, VW, surf);
    const clouds = cloudArt(P);
    if (clouds) {
      c.save();
      c.globalAlpha = 0.8;
      c.drawImage(clouds, VW * 0.55, surf - 44, 125, 49);
      c.restore();
    }
  }
  // water gradient
  const top = mixc(mixc(P.wt, [55, 199, 196], 0.5), [20, 30, 70], night * 0.4);
  const g = c.createLinearGradient(0, Y(0), 0, Y(170));
  g.addColorStop(0, rgba(top));
  g.addColorStop(0.18, rgba(mixc([23, 134, 154], [16, 40, 80], night * 0.6)));
  g.addColorStop(0.55, rgba(mixc([29, 70, 115], [10, 24, 60], night * 0.6)));
  g.addColorStop(1, 'rgb(7,20,46)');
  c.fillStyle = g;
  c.fillRect(0, Math.max(0, Y(0)), VW, VH);
  // light rays
  if (night < 0.8) {
    c.globalCompositeOperation = 'lighter';
    const rg = c.createLinearGradient(0, Y(0), 0, Y(70));
    rg.addColorStop(0, rgba([255, 245, 198], 0.13 * (1 - night)));
    rg.addColorStop(0.42, rgba([161, 247, 238], 0.06 * (1 - night)));
    rg.addColorStop(1, 'rgba(200,255,250,0)');
    c.fillStyle = rg;
    for (let i = 0; i < 6; i++) {
      const x = (i / 6) * VW + Math.sin(T * MO(0.3, 0.07) + i) * 30;
      c.beginPath();
      c.moveTo(x, Y(0));
      c.lineTo(x + (i % 2 ? 13 : 34), Y(0));
      c.lineTo(x + (i % 2 ? 72 : 120), Y(70));
      c.lineTo(x + 40, Y(70));
      c.closePath();
      c.fill();
    }
    c.globalCompositeOperation = 'source-over';
  }
  // rocks
  for (const far of [true, false])
    for (const r of D.rocks) {
      if (r.far !== far) continue;
      const x = cx + r.x * (far ? 0.7 : 1),
        ytop = Y(r.top),
        rnd = rng(r.seed);
      c.fillStyle = far ? 'rgba(20,70,95,.45)' : 'rgba(12,45,70,.8)';
      c.beginPath();
      c.moveTo(x - r.w / 2, VH + 20);
      let yy = VH + 20;
      const steps = 8;
      const pts = [];
      for (let i = 0; i <= steps; i++)
        pts.push([x - r.w / 2 + rnd() * 10 - 5 + (i / steps) * r.w * 0.1, lerp(VH + 20, ytop, i / steps)]);
      for (const p of pts) c.lineTo(p[0], p[1]);
      c.quadraticCurveTo(x, ytop - 10, x + r.w / 2, ytop + 6);
      for (let i = steps; i >= 0; i--)
        c.lineTo(x + r.w / 2 + rnd() * 10 - 5 - (i / steps) * r.w * 0.1, lerp(VH + 20, ytop, i / steps));
      c.closePath();
      c.fill();
      if (!far) {
        c.fillStyle = 'rgba(80,180,150,.35)';
        ell(c, x, ytop + 2, r.w * 0.35, 3);
        c.fill();
      }
    }
  // seabed
  if (Y(150) < VH) {
    c.fillStyle = 'rgb(28,52,70)';
    c.beginPath();
    c.moveTo(0, VH);
    for (let x = 0; x <= VW; x += 20) c.lineTo(x, Y(152) + Math.sin(x * 0.03) * 6);
    c.lineTo(VW, VH);
    c.closePath();
    c.fill();
  }
  for (const kp of D.kelp) {
    const x = cx + kp.x,
      by = Y(kp.base);
    if (by > VH + 60 || by < -100) continue;
    c.strokeStyle = 'rgba(70,150,110,.7)';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(x, by);
    for (let i = 1; i <= 6; i++)
      c.lineTo(x + Math.sin(T * 1.3 + kp.ph + i * 0.6) * i * 1.2, by - (kp.h * U * i) / 6 / 1.6);
    c.stroke();
  }
  // motes
  c.fillStyle = `rgba(200,255,250,${0.35 + night * 0.2})`;
  for (const m of D.motes) {
    const y = Y(m.d);
    if (y < Y(0) || y > VH) continue;
    circ(c, (m.x + T * 4 * m.s) % VW, y, m.s);
    c.fill();
  }
  // schools
  for (const s of D.schools) {
    c.fillStyle = 'rgba(220,240,255,.55)';
    for (let i = 0; i < s.n; i++) {
      const x = cx + s.x + (i % 4) * 9 * -s.dir + Math.sin(T * 3 + i) * 2,
        y = Y(s.d) + Math.floor(i / 4) * 6 + Math.sin(T * 2 + i) * 2;
      c.beginPath();
      c.moveTo(x + 4 * s.dir, y);
      c.lineTo(x - 3 * s.dir, y - 2);
      c.lineTo(x - 3 * s.dir, y + 2);
      c.closePath();
      c.fill();
    }
  }
  // fish
  for (const f of D.fish) {
    const y = Y(f.dep);
    if (y < Y(0) + 4 || y > VH + 40) continue;
    drawFish(c, f.f, cx + f.x, y, f.L, f.dir, T + f.ph);
  }
  // surface band + hull from below
  if (Y(0) > -10) {
    c.fillStyle = 'rgba(210,255,250,.55)';
    c.beginPath();
    c.moveTo(0, Y(0));
    for (let x = 0; x <= VW; x += 8) c.lineTo(x, Y(0) + Math.sin(x * 0.06 + T * 2) * 1.5);
    c.lineTo(VW, Y(0) + 4);
    c.lineTo(0, Y(0) + 4);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(20,30,60,.75)';
    c.beginPath();
    c.moveTo(cx - 150, Y(0) - 2);
    c.lineTo(cx + 90, Y(0) - 2);
    c.quadraticCurveTo(cx + 70, Y(0) + 12, cx + 40, Y(0) + 16);
    c.lineTo(cx - 140, Y(0) + 16);
    c.quadraticCurveTo(cx - 152, Y(0) + 10, cx - 150, Y(0) - 2);
    c.fill();
  }
  // line & lure
  const lx = cx,
    ly = Y(D.depth),
    tipX = cx + 40,
    tipY = Y(0) - 26;
  c.strokeStyle =
    D.state === 'reel'
      ? `rgba(255,${((1 - D.reel.ten / 100) * 255) | 0},${((1 - D.reel.ten / 100) * 255) | 0},.9)`
      : 'rgba(255,255,255,.75)';
  c.lineWidth = 0.9;
  c.beginPath();
  c.moveTo(tipX, tipY);
  c.quadraticCurveTo(tipX - 10, (tipY + ly) / 2, lx, ly - 4);
  c.stroke();
  const bob = D.state === 'nib' ? Math.sin(T * 30) * 1.5 : 0;
  const lg = c.createRadialGradient(lx, ly + bob, 0, lx, ly + bob, 16);
  lg.addColorStop(0, 'rgba(255,230,150,.55)');
  lg.addColorStop(1, 'rgba(255,230,150,0)');
  c.fillStyle = lg;
  circ(c, lx, ly + bob, 16);
  c.fill();
  c.fillStyle = '#ffd76a';
  c.beginPath();
  c.moveTo(lx, ly - 5 + bob);
  c.quadraticCurveTo(lx + 4.5, ly + bob, lx, ly + 4 + bob);
  c.quadraticCurveTo(lx - 4.5, ly + bob, lx, ly - 5 + bob);
  c.fill();
  if (D.state === 'bite') {
    c.fillStyle = '#fff';
    c.strokeStyle = '#3b3458';
    c.lineWidth = 3;
    c.font = '700 26px Fredoka, sans-serif';
    c.textAlign = 'center';
    c.strokeText('!', lx, ly - 18);
    c.fillText('!', lx, ly - 18);
  }
  // max depth line
  const md = rodLv().depth;
  if (Y(md) < VH) {
    c.setLineDash([5, 5]);
    c.strokeStyle = 'rgba(255,255,255,.3)';
    c.beginPath();
    c.moveTo(0, Y(md));
    c.lineTo(VW, Y(md));
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = 'rgba(255,255,255,.6)';
    c.font = '500 11px Fredoka, sans-serif';
    c.textAlign = 'left';
    c.fillText(`Your line reaches ${md} m`, 14, Y(md) - 6);
  }
  // HUD texts
  c.textAlign = 'center';
  c.font = '600 14px Fredoka, sans-serif';
  c.fillStyle = '#fff';
  const msg =
    D.state === 'reel'
      ? 'Hold to reel. Let go when the line turns red.'
      : D.state === 'bite'
        ? 'Hook it now!'
        : D.state === 'nib'
          ? 'Something is nibbling...'
          : 'Move up or down to find fish. Drag on the screen works too.';
  const hb = VH - 14;
  c.font = '700 20px Fredoka, sans-serif';
  c.fillText(`${Math.round(D.depth)} m`, cx, hb - 34);
  c.font = '500 12px Fredoka, sans-serif';
  c.fillStyle = 'rgba(255,255,255,.9)';
  c.fillText(msg, cx, hb - 16);
  if ((S.items.bait || 0) > 0) c.fillText(`Glow bait ×${S.items.bait}`, cx, hb);
  if (D.state === 'reel') {
    const R = D.reel,
      bx = VW - 64,
      by = VH * 0.22,
      bh = VH * 0.42;
    c.fillStyle = 'rgba(20,18,60,.6)';
    rr(c, bx - 8, by - 26, 34, bh + 48, 10);
    c.fill();
    const tg = c.createLinearGradient(0, by + bh, 0, by);
    tg.addColorStop(0, '#7cc873');
    tg.addColorStop(0.65, '#ffd76a');
    tg.addColorStop(1, '#f0576a');
    c.fillStyle = 'rgba(255,255,255,.15)';
    rr(c, bx, by, 18, bh, 6);
    c.fill();
    c.save();
    rr(c, bx, by, 18, bh, 6);
    c.clip();
    c.fillStyle = tg;
    c.fillRect(bx, by + bh * (1 - R.ten / 100), 18, (bh * R.ten) / 100);
    c.restore();
    c.fillStyle = '#fff';
    c.font = '600 10px Fredoka, sans-serif';
    c.fillText('Line', bx + 9, by - 10);
    const pw = Math.min(260, VW * 0.36),
      px = cx - pw / 2,
      py = 30;
    c.fillStyle = 'rgba(20,18,60,.6)';
    rr(c, px - 8, py - 20, pw + 16, 32, 10);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,.15)';
    rr(c, px, py, pw, 8, 4);
    c.fill();
    c.fillStyle = '#4fd3e3';
    rr(c, px, py, pw * clamp(1 - R.dist / 145, 0, 1), 8, 4);
    c.fill();
    c.fillStyle = '#fff';
    c.fillText('Reeling in', cx, py - 6);
  }
}
