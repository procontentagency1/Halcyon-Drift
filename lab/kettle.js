'use strict';

const KET_data = {
  rooms: [
    'Kosong',
    'Dapur',
    'Rumah kaca',
    'Pojok hewan',
    'Kabin Kakek',
    'Kamar',
    'Bengkel',
    'Akuarium',
    'Gudang',
    'Pengawetan',
    'Kamar laut',
    'Ruang selam'
  ],
  colors: [
    ['Senja', '#c66049', '#397273', '#fff0cd', '#edac58'],
    ['Teluk', '#327677', '#454967', '#ffebc3', '#ed9061'],
    ['Plum', '#865576', '#495474', '#ffe2bd', '#f3b957']
  ],
  growth: ['Haluan →', '← Buritan', '↓ Palka'],
  options: [
    ['Dek kanan', 'Atas kanan'],
    ['Dek kiri', 'Atas kiri'],
    ['2 ruang', '3 ruang']
  ],
  modules: [0, 1, 2, 3, 5, 6],
  hold: [7, 8, 9, 10, 11],
  lights: ['#61e4ef', '#fbb864', '#ffa28a', '#b5aaff', '#90f5be'],
  frame: { width: 96, height: 84, pitch: 90, lower: 98, deck: -28 },
  icons: {
    Jelajah: 'M12 2a10 10 0 1 0 .01 0M16 8l-3 6-6 3 3-6Z',
    Bangun: 'M3 11l9-8 9 8M5 10v11h14V10M10 21v-7h4v7',
    Tumbuh: 'M12 22V11Q11 3 21 3Q21 12 12 12M12 17Q2 17 3 8Q12 8 12 17',
    Cat: 'M3 3h15v7H3zM18 6h3v7h-10v3M9 16h4v6H9z',
    Malam: 'M20 15A9 9 0 0 1 9 3A9.5 9.5 0 1 0 20 15Z',
    Siang:
      'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2'
  }
};
const KET_lab = (() => {
  // Rig dan sprite dari lab/motion.js. Tidak menjalankan UI atau loop lab gerak.
  const $ = selector => document.querySelector(selector);
  const canvas = $('canvas'),
    ctx = canvas.getContext('2d', { alpha: false });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const approach = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const { sin, cos, PI, abs, sign } = Math;
  let calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cfg = {
    speed: 58,
    height: 54,
    sway: 0.55,
    lag: 0.75,
    zoom: innerWidth > innerHeight ? 1.15 : 1.45
  };
  const p = {
    x: 33,
    y: -28,
    f: 0,
    dir: -1,
    state: 'idle',
    t: 0,
    v: 0,
    phase: 0,
    amount: 0,
    lag: 0,
    turn: 0
  };
  function state(s) {
    if (p.state !== s) {
      p.state = s;
      p.t = 0;
    }
  }
  function face(d) {
    if (d && d !== p.dir) {
      p.dir = d;
      p.turn = 0.19;
    }
  }
  const ascent = 1200,
    descent = 2250;
  let lead = 1,
    momentum = 0;
  function smooth(u) {
    u = clamp(u, 0, 1);
    return u * u * (3 - 2 * u);
  }

  // Joint targets are angles in radians. Preserve angular velocity through
  // reversals and contact so hands follow the shoulders with a small delay.
  const arms = [-1, 1].map(side => ({ side, upper: 0, lower: 0, du: 0, dl: 0 }));
  // Extend the leading leg sooner when a higher platform will catch it.
  function descentPhase() {
    const elapsed = p.t - air.rise;
    if (elapsed <= 0) return 0;
    if (!air.dive) {
      for (let f = 2; f >= 0; f--) {
        const [left, right, y] = floors[f];
        if (y < air.apex) continue;
        const fallTime = Math.sqrt((2 * (y - air.apex)) / descent);
        const x = p.x + air.vx * Math.max(0, fallTime - elapsed);
        if (x >= left && x <= right) return smooth(elapsed / Math.max(0.001, fallTime));
      }
    }
    return smooth(elapsed / 0.21);
  }
  function advanceArms(dt) {
    const { state: s, t, phase, amount } = p;
    const airborne = s === 'air';
    const stride = amount * (1 + 0.16 * (amount - abs(p.lag)));
    const swing = cos(phase + 0.94) * stride;
    const load = s === 'prep' ? smooth(t / (length.prep * 0.58)) : 0;
    const through = s === 'prep' ? smooth((t / length.prep - 0.5) / 0.5) : 0;
    const glide = airborne ? smooth((t / air.rise - 0.35) / 0.75) : 0;
    const fall = airborne ? descentPhase() : 0;
    const catchWeight = s === 'land' ? air.impact * (1 - smooth(t / 0.145)) : 0;
    for (const limb of arms) {
      const i = limb.side;
      const front = i !== lead;
      let upper = 0.29 * amount + i * swing * (0.93 + 0.13 * sin(phase * 0.29) + i * 0.06);
      let lower = -1.03 * amount + i * 0.39 * stride * cos(phase + 0.69);
      if (s === 'prep') {
        upper = upper * (1 - load) + load * (1.04 + i * 0.19) + through * (front ? -2.4 : 0.16);
        lower = lower * (1 - load) - load * 0.34 - through * (front ? 0.86 : 0.12);
      } else if (airborne) {
        // Drive the opposite hand up, open at the apex and reach for balance.
        const speed = clamp(abs(air.vx) / (cfg.speed * 1.65), 0, 1);
        upper = front
          ? -1.22 - 0.23 * speed + 0.5 * glide + 0.61 * fall
          : 0.83 + 0.54 * glide + 0.18 * speed - 0.59 * fall;
        lower = front ? -1.19 + 0.83 * glide + 0.1 * fall : -0.68 + 0.46 * glide - 0.16 * fall;
      } else if (s === 'land') {
        upper += catchWeight * (front ? -0.62 : 0.96);
        lower -= catchWeight * (front ? 0.44 : 0.22);
      }
      if (calm || !['idle', 'walk', 'board', 'cross', 'prep', 'land', 'air'].includes(s)) {
        limb.upper = calm ? upper * 0.62 : 0;
        limb.lower = calm ? lower * 0.62 : 0;
        limb.du = limb.dl = 0;
        continue;
      }
      const k = airborne || s === 'prep' || s === 'land' ? 43 : 32;
      limb.du += dt * (k * k * (upper - limb.upper) - 1.68 * k * limb.du);
      limb.upper += dt * limb.du;
      limb.dl += dt * (27 * 27 * (lower - limb.lower) - 46 * limb.dl - 3.5 * limb.du);
      limb.lower = clamp(limb.lower + limb.dl * dt, -1.72, 0.05);
    }
  }

  // One cycle per foot. During stance the boot moves back at deck speed.
  // Hermite curves match velocity at toe-off, heel recovery and contact.
  function arc(u, start, end, v0, v1) {
    return start + u * (v0 + u * (3 * (end - start) - 2 * v0 - v1 + u * (2 * (start - end) + v0 + v1)));
  }
  function foot(phase, stride, energy) {
    const t = phase - Math.floor(phase);
    const travel = (2 * stride) / 1.36;
    const span = 0.2 * travel;
    if (t < 0.4) {
      const roll = clamp((t - 0.29) / 0.11, 0, 1);
      return { x: span - travel * t, y: 0.94 * roll * roll, pitch: 0.35 * roll * roll };
    }
    if (t < 0.6) {
      const u = (t - 0.4) / 0.2;
      return {
        x: arc(u, -span, -4.45, -travel * 0.2, 2),
        y: arc(u, 0.94, 4.4 * energy, 3, 0),
        pitch: arc(u, 0.35, 0.99, 1, 0)
      };
    }
    if (t < 0.91) {
      const u = (t - 0.6) / 0.31;
      return {
        x: arc(u, -4.45, span + 0.72, 3.1, 0),
        y: arc(u, 4.4 * energy, 1.12, 0, -4.1),
        pitch: arc(u, 0.99, -0.18, 0, 0)
      };
    }
    const u = (t - 0.91) / 0.09;
    return {
      x: arc(u, span + 0.72, span, 0, -travel * 0.09),
      y: arc(u, 1.12, 0, -1.19, -0.4),
      pitch: -0.18 * (1 - u)
    };
  }

  function strideLength() {
    return 13.6 + 0.9 * sin(p.phase * 0.31) + 0.42 * sin(p.phase * 0.74);
  }
  function pose() {
    const s = p.state,
      a = p.amount,
      t = p.t;
    const progress = length[s] ? sin(PI * clamp(t / length[s], 0, 1)) : 0;
    const sway = calm ? 0 : cfg.sway,
      lag = calm ? 0 : cfg.lag * p.lag * p.dir;
    const flying = s === 'air';
    const rise = flying ? clamp(1 - t / air.rise, 0, 1) : 0;
    const drop = flying ? descentPhase() : s === 'land' ? 1 : 0;
    const tuck = flying ? 1 - rise - drop : 0;
    const landing = s === 'land' ? clamp(t / length.land, 0, 1) : 0;
    // Hips move behind the support foot before extending. On landing, the
    // leading leg absorbs vertical speed before the other boot settles.
    const prep = s === 'prep' ? t / length.prep : 0;
    const loading = smooth(prep / 0.61) * (1 - smooth((prep - 0.61) / 0.39));
    const contact = smooth(landing / 0.32) * (1 - smooth((landing - 0.32) / 0.68));
    const brace = calm ? 0 : loading * (1.14 - 0.39 * momentum) + (s === 'land' ? air.impact * contact : 0);
    const jog = flying ? 0 : a * (1 - smooth(prep / 0.65)) * (s === 'land' ? smooth(landing) : 1);
    const unfold = flying ? smooth(t / 0.115) : 0;
    const recovery = s === 'land' ? 1 - smooth(t / 0.097) : 0;
    const drive = (calm ? 0.42 : 1) * (flying ? unfold : recovery);
    const running = drive && air.running;
    const pushOff = (s === 'prep' ? smooth((prep - 0.53) / 0.47) : flying ? 1 - unfold : 0) * (calm ? 0 : 1);
    const rhythm = sin(p.phase * 0.47);
    const energy = 1 + 0.12 * rhythm + 0.07 * sin(time * 2.3);
    const cycle = p.phase / (2 * PI);
    const push = cos(2 * p.phase - 1.35);
    const swing = cos(p.phase + 0.44);
    const armPower = jog * (0.92 + 0.12 * sin(time * 2.7) + 0.08 * rhythm + 0.18 * (jog - abs(p.lag)));
    const compression = 0.51 + 0.47 * push;
    const lean =
      (calm ? 0.035 : 0.115) * jog +
      0.245 * brace +
      drive * (0.07 + 0.09 * tuck + 0.24 * drop) +
      sway * (0.028 * jog * rhythm + 0.08 * (jog - p.lag * p.dir));
    const climb = s === 'climb',
      swim = s === 'swim' || s === 'splash';
    const idle =
      s === 'idle' &&
      arms.every(l => abs(l.upper) + abs(l.lower) < 0.005) &&
      a < 0.005 &&
      abs(lag) < 0.005 &&
      !p.turn;
    const shake = s === 'shake' ? sin(t * 18) * progress : 0;
    const breathe = sin(time * 1.85) * (calm ? 0.1 : 0.22);
    return {
      idle,
      blink: time % 4.7 < 0.14,
      look: idle && t % 8 > 5.6 && t % 8 < 6.9,
      br: idle ? Math.round(breathe * 10) / 10 : breathe * (1 - a) - a * cos(p.phase) ** 2 * 0.34 * sway,
      feet: [foot(cycle + 0.5, strideLength(), energy), foot(cycle, strideLength(), energy)],
      sink: brace * 3.12 + jog * (calm ? 0.28 : compression),
      hip: -1.38 * brace + 0.42 * pushOff,
      pushOff,
      arms,
      shoulder: swing * armPower,
      // A small nod on each step, so the head carries the rhythm of the walk.
      counter: calm ? 0 : -lean * 0.7 + 0.025 * jog * sin(time * 3.1) + 0.035 * jog * sin(2 * p.phase),
      // Stretch on the way up, squash while loading and landing, a soft bob while walking (1 = no change).
      stretch: calm ? 1 : clamp(1 + 0.08 * rise - 0.075 * brace + 0.018 * jog * cos(2 * p.phase), 0.9, 1.1),
      climbH: s === 'climb' ? -p.y : 0,
      jog,
      brace,
      drive,
      reachBack: running ? 0.82 + 0.18 * momentum : 0.79,
      lead,
      drop,
      tuck,

      reach: climb ? sin(p.phase) : 0,
      climb,
      swim,
      stroke: swim ? sin(p.phase) : 0,
      bend: s === 'harvest' ? progress * 1.04 : s === 'water' ? progress * 0.28 : 0,
      pour: s === 'water' ? progress : 0,
      bucket: s === 'water',
      open: s === 'door' ? progress : 0,
      lean: lean + sway * shake * 0.16,
      turn: calm ? 1 : 1 - 0.38 * sin((PI * p.turn) / 0.19),
      trail: lag + (rise - 1.25 * drop * (flying ? 1 : recovery)) * (calm ? 0 : cfg.lag),
      shake
    };
  }
  function ell(c, x, y, w, h) {
    c.beginPath();
    c.ellipse(x, y, w, h, 0, 0, 2 * PI);
  }
  function circ(c, x, y, r) {
    ell(c, x, y, r, r);
  }
  function box(c, x, y, w, h, color, r = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    c.fill();
    c.stroke();
  }
  function line(c, color, width, ...pts) {
    c.save();
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]);
    c.stroke();
    c.restore();
  }
  // A soft limb: one curve from a to c that bends around the joint b. The outline is stroked
  // first and the colour on top, so thigh and shin (or upper arm and forearm) share one silhouette.
  function bendPath(c, pts) {
    const [ax, ay, bx, by, cx, cy] = pts;
    c.beginPath();
    c.moveTo(ax, ay);
    // Push the control point a little past the joint so the bend stays visible.
    c.quadraticCurveTo(bx + (bx - (ax + cx) / 2) * 0.5, by + (by - (ay + cy) / 2) * 0.5, cx, cy);
  }
  function hose(c, pts, width, color, outline) {
    c.save();
    c.lineCap = c.lineJoin = 'round';
    bendPath(c, pts);
    c.strokeStyle = outline;
    c.lineWidth = width + 1;
    c.stroke();
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
    c.restore();
  }
  function armHose(c, sx, sy, ex, ey, hx, hy, sleeve, skinColor) {
    const L = 'rgba(46,34,70,.85)';
    c.save();
    c.lineCap = c.lineJoin = 'round';
    bendPath(c, [sx, sy, ex, ey, hx, hy]);
    c.strokeStyle = L;
    c.lineWidth = 3.1;
    c.stroke();
    c.strokeStyle = skinColor;
    c.lineWidth = 2.1;
    c.stroke();
    // Sleeve over the upper arm, ending in a soft cuff at the elbow.
    c.beginPath();
    c.moveTo(sx, sy);
    c.lineTo(sx + (ex - sx) * 0.85, sy + (ey - sy) * 0.85);
    c.strokeStyle = L;
    c.lineWidth = 3.6;
    c.stroke();
    c.strokeStyle = sleeve;
    c.lineWidth = 2.6;
    c.stroke();
    c.strokeStyle = '#f6c873';
    c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(sx + (ex - sx) * 0.72, sy + (ey - sy) * 0.72);
    c.lineTo(sx + (ex - sx) * 0.85, sy + (ey - sy) * 0.85);
    c.stroke();
    c.lineWidth = 0.5;
    c.strokeStyle = L;
    c.fillStyle = skinColor;
    circ(c, hx, hy, 1.2);
    c.fill();
    c.stroke();
    c.restore();
  }
  // Leg bones (thigh and shin, drawing units). They were 3.6; longer legs lift the whole upper body by LEG_UP.
  const LEG = 4.3,
    LEG_UP = 2 * (LEG - 3.6);
  // Height (world units above the feet) of a hand or foot on the ladder. Rungs are 8 apart.
  // For three quarters of each rung it holds still in the world while the body rises past it,
  // then it lets go and moves up to the next rung; off shifts the two hands half a rung apart.
  function grip(height, off, base) {
    const s = height / 8 + off,
      f = s - Math.floor(s);
    return base + 8 * (1 - f) + (f > 0.75 ? smooth((f - 0.75) / 0.25) * 8 : 0);
  }
  // Climbing is seen from behind: hands take the rails in turn, the opposite foot steps up.
  function drawClimber(c, m, k) {
    const L = 'rgba(46,34,70,.85)',
      r = m.reach,
      hy = -23.6;
    for (const i of [-1, 1]) {
      // A foot moves together with the opposite hand.
      const fx = i * 2.3,
        fy = -grip(m.climbH, i < 0 ? 0 : 0.5, -2) / 1.36,
        hipY = -9.4 - LEG_UP;
      hose(c, [i * 1.5, hipY, i * 3.4, (hipY + fy) / 2 - 0.4, fx, fy], 2.9, i < 0 ? k.denimS : k.denim, L);
      box(c, fx - 1.6, fy - 0.8, 3.2, 2.1, k.boot, 0.9);
    }
    // everything above the hips sits higher by the extra leg length
    c.save();
    c.translate(0, -LEG_UP);
    // back of the shirt and the overall straps crossing
    c.fillStyle = k.shirt;
    c.beginPath();
    c.moveTo(-4.4, -9);
    c.lineTo(-4.6, -16.6);
    c.quadraticCurveTo(-4.4, -18.8, -2, -18.9);
    c.lineTo(2, -18.9);
    c.quadraticCurveTo(4.4, -18.8, 4.6, -16.6);
    c.lineTo(4.4, -9);
    c.closePath();
    c.fill();
    c.stroke();
    box(c, -4.4, -12.4, 8.8, 3.8, k.denim, 0.6);
    line(c, k.denimS, 0.95, -2.6, -12.2, 2.1, -18.5);
    line(c, k.denimS, 0.95, 2.6, -12.2, -2.1, -18.5);
    // scarf knot at the nape, its tail swinging with the climb
    c.fillStyle = '#d9564a';
    c.beginPath();
    c.moveTo(-3.6, -19.6);
    c.quadraticCurveTo(0, -18.4, 3.8, -19.6);
    c.lineTo(3.6, -17.5);
    c.quadraticCurveTo(0, -16.5, -3.4, -17.5);
    c.closePath();
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(1, -18);
    c.quadraticCurveTo(2.6 + r, -16, 2.2 + r * 1.4, -13.8);
    c.lineTo(0.8 + r * 1.2, -14.3);
    c.quadraticCurveTo(1, -16, -0.4, -17.6);
    c.closePath();
    c.fill();
    c.stroke();
    // back of the head: hair over most of it, ears at the sides
    c.fillStyle = k.skin;
    for (const i of [-1, 1]) {
      ell(c, i * 4.5, hy + 0.8, 1, 1.3);
      c.fill();
      c.stroke();
    }
    circ(c, 0, hy, 4.7);
    c.fill();
    c.stroke();
    c.fillStyle = k.hair;
    ell(c, 0, hy - 0.5, 4.85, 4.4);
    c.fill();
    c.stroke();
    c.strokeStyle = k.hairL;
    c.lineWidth = 0.45;
    c.beginPath();
    c.moveTo(-2.8, hy - 3.2);
    c.quadraticCurveTo(0, hy - 4.6, 2.8, hy - 3.2);
    c.stroke();
    c.lineWidth = 0.5;
    c.strokeStyle = L;
    // arms reach up to the rails, elbows out; the higher hand is the one that just took a new rung
    for (const i of [-1, 1]) {
      const hx = i * 3.9,
        handY = -grip(m.climbH, i > 0 ? 0 : 0.5, 33) / 1.36 + LEG_UP,
        sx = i * 3.6,
        sy = -16.9;
      armHose(c, sx, sy, i * 5.4, (sy + handY) / 2 + 0.6, hx, handY, i > 0 ? k.shirt : k.shirtS, k.skin);
    }
    c.restore();
  }
  function drawPerson2(c, x, y, dir, m) {
    const L = 'rgba(46,34,70,.85)',
      skin = '#f2c49c',
      skinS = '#dfa57e',
      hair = '#6e4129',
      hairL = '#a0663f',
      shirt = '#e9a63c',
      shirtS = '#c9832a',
      denim = '#46689f',
      denimS = '#34507f',
      boot = '#5a3a2a';
    const { br, blink } = m;
    c.save();
    c.translate(x, y);
    c.scale(dir * 1.36 * m.turn, 1.36);
    c.lineJoin = c.lineCap = 'round';
    c.strokeStyle = L;
    c.lineWidth = 0.5;
    if (m.climb) {
      drawClimber(c, m, { skin, hair, hairL, shirt, shirtS, denim, denimS, boot });
      c.restore();
      return;
    }
    // Solve knee position from hip and ankle. The heel folds behind the
    // runner while the support boot stays flat through compression.
    // Fix bone lengths. Lower the pelvis only as far as needed to keep
    // a supporting boot planted. A small bend prevents a locked knee.
    let sink = m.sink;
    const legs = m.feet.map((foot, index) => {
      const i = index ? 1 : -1;
      const forward = i === m.lead;
      const hipX = m.hip + i * (1.55 - 1.2 * m.jog - 1.4 * (m.drive + m.pushOff));
      const x =
        m.jog * foot.x -
        m.hip +
        i * m.brace * 1.15 +
        m.pushOff * (forward ? 2.7 : -2.45) +
        m.drive * m.reachBack * (forward ? 3.84 - 1.39 * m.drop : -5.05 + 0.72 * m.tuck) +
        (m.climb ? 1.8 : 0) +
        m.stroke * i * 2;
      const lift =
        m.jog * foot.y +
        (m.climb ? 2.6 + i * m.reach * 2.5 : 0) +
        m.pushOff * (forward ? 1.9 : 0.66) +
        m.drive * (forward ? 3.8 + 1.45 * m.tuck - 3.8 * m.drop : 1.87 + 2.5 * m.tuck + 0.74 * m.drop);
      const pitch =
        m.jog * foot.pitch +
        m.pushOff * (forward ? 0.03 : 0.26) +
        m.drive * (forward ? -0.21 * (1 - m.drop) : 0.69);
      const y = 2 * LEG - lift;
      sink = Math.max(sink, y - Math.sqrt(Math.max(0, (2 * LEG) ** 2 - x * x)));
      return { i, hipX, x, y, pitch };
    });
    for (const { i, hipX, x, y, pitch } of legs) {
      const angle = Math.atan2(x, y - sink);
      const knee = Math.acos(clamp(Math.hypot(x, y - sink) / (2 * LEG), 0, 1));
      // Same bones as before, drawn as one soft limb so the knee bends instead of hinging.
      const r1 = -angle - knee,
        r2 = r1 + 2 * knee,
        hy = -9.2 - LEG_UP + sink,
        kx = hipX - LEG * sin(r1),
        ky = hy + LEG * cos(r1),
        ax = kx - LEG * sin(r2),
        ay = ky + LEG * cos(r2);
      hose(c, [hipX, hy - 0.6, kx, ky, ax, ay], 2.9, i < 0 ? denimS : denim, L);
      line(c, '#6f8fc4', 2.3, kx + (ax - kx) * 0.72, ky + (ay - ky) * 0.72, ax, ay);
      c.save();
      c.translate(ax, ay);
      c.rotate(pitch);
      box(c, -1.7, -0.5, 4.65, 2.4, boot, 1.15);
      c.fillStyle = '#3a2520';
      c.fillRect(-1.3, 1.3, 3.9, 0.55);
      c.restore();
    }
    c.translate(m.hip, -9 - LEG_UP + sink);
    c.rotate(m.bend + m.lean);
    // Scale about the hips; the width moves the other way so the body keeps its volume.
    c.scale(1 + (1 - m.stretch) * 0.6, m.stretch);
    c.translate(0, 9);
    function arm(i) {
      const limb = m.arms[i > 0 ? 1 : 0];
      // The shoulders rotate across the ribcage opposite the planted hip.
      const sx =
          i * (3.65 - 2.45 * m.jog - 3.1 * m.drive) -
          i * m.shoulder * 0.88 +
          (i === m.lead ? -1 : 1) * m.drive * 1.38,
        sy = -16.7 + br - 0.31 * i * m.shoulder;
      const r1 = m.swim
          ? -i * (1.4 + 0.7 * i * m.stroke)
          : limb.upper - i * m.shake * 0.7 - (i > 0 ? m.open * 1.5 + m.pour * 1.26 : m.bend * 0.5),
        r2 = r1 + limb.lower,
        ex = sx - 4 * sin(r1),
        ey = sy + 4 * cos(r1),
        hx = ex - 4 * sin(r2),
        hy = ey + 4 * cos(r2);
      // One outline for the whole arm, then sleeve and forearm, so the elbow reads as a bend.
      armHose(c, sx, sy, ex, ey, hx, hy, i > 0 ? shirt : shirtS, i > 0 ? skin : skinS);
      c.save();
      if (i > 0 && m.bucket) {
        c.translate(hx, hy);
        c.rotate(r2 + m.pour * 1.92);
        line(c, L, 0.65, -3, 3, 0, 0, 3, 3);
        box(c, -3.5, 2, 7, 6, '#629eab', 1);
        box(c, -4, 2, 8, 1.2, '#cbe9db', 0.4);
      }
      c.restore();
    }
    arm(-1);
    // Keep breathing continuous. Quantize only subpixel cloth and hair offsets.
    const trail = Math.round(m.trail * 4) / 4;
    function layer(cache, key, paint) {
      if (!cache.has(key)) {
        const part = surface(24, 26, 6);
        part.translate(12, 32);
        part.lineWidth = 0.5;
        part.strokeStyle = L;
        part.lineJoin = part.lineCap = 'round';
        paint(part, trail);
        cache.set(key, part.canvas);
      }
      c.drawImage(cache.get(key), -12, -32 + br, 24, 26);
    }
    layer(bodies, trail, paintBody);
    // Keep gaze level as the chest pitches. Pivot just above the scarf.
    c.save();
    c.translate(0, -19 + br);
    c.rotate(m.counter);
    c.translate(0, 19 - br);
    layer(heads, [trail, blink, m.look].join('/'), paintHead);
    c.restore();
    function paintBody(c, trail) {
      c.save();
      c.translate(-trail * 0.48, 0);
      // torso shirt
      c.fillStyle = shirt;
      c.beginPath();
      c.moveTo(-4.4, -9);
      c.lineTo(-4.6, -16.6);
      c.quadraticCurveTo(-4.4, -18.6, -2, -18.8);
      c.lineTo(2.2, -18.8);
      c.quadraticCurveTo(4.6, -18.6, 4.6, -16.4);
      c.lineTo(4.4, -9);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = 'rgba(150,85,20,.5)';
      c.beginPath();
      c.moveTo(-3.6, -16);
      c.quadraticCurveTo(-2.4, -15, -3.4, -13.6);
      c.stroke();
      c.strokeStyle = L;
      // overalls bib + waist
      c.fillStyle = denim;
      c.beginPath();
      c.moveTo(-3.1, -14.6);
      c.lineTo(3.1, -14.6);
      c.lineTo(3.7, -9.6);
      c.lineTo(4.4, -8.6);
      c.lineTo(-4.4, -8.6);
      c.lineTo(-3.7, -9.6);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = 'rgba(255,230,170,.6)';
      c.lineWidth = 0.3;
      c.setLineDash([0.6, 0.6]);
      c.beginPath();
      c.moveTo(-2.6, -14);
      c.lineTo(2.6, -14);
      c.lineTo(3.1, -10);
      c.moveTo(-2.6, -14);
      c.lineTo(-3.1, -10);
      c.stroke();
      c.setLineDash([]);
      c.lineWidth = 0.5;
      c.strokeStyle = L;
      c.fillStyle = denimS;
      c.fillRect(-1.5, -12.8, 3, 2.1);
      c.fillStyle = '#e8574a';
      c.fillRect(-0.9, -13.1, 0.6, 1);
      c.strokeStyle = denimS;
      c.lineWidth = 0.95;
      c.beginPath();
      c.moveTo(-2.5, -14.4);
      c.lineTo(-3, -18.4);
      c.moveTo(2.5, -14.4);
      c.lineTo(2, -18.4);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = L;
      c.fillStyle = '#ffd76a';
      circ(c, -2.5, -14.3, 0.5);
      c.fill();
      circ(c, 2.5, -14.3, 0.5);
      c.fill();
      // scarf
      const fl = -trail * 1.25;
      {
        c.fillStyle = '#d9564a';
        c.beginPath();
        c.moveTo(-2.8, -18.1);
        c.quadraticCurveTo(-5.5, -17 + fl, -6.8, -15 + fl);
        c.lineTo(-5.4, -14.8 + fl);
        c.quadraticCurveTo(-4.4, -16.4, -2.4, -16.9);
        c.closePath();
        c.fill();
        c.stroke();
        c.beginPath();
        c.moveTo(-3.6, -19.6);
        c.quadraticCurveTo(0, -18.3, 3.8, -19.6);
        c.lineTo(3.6, -17.4);
        c.quadraticCurveTo(0, -16.3, -3.4, -17.4);
        c.closePath();
        c.fill();
        c.stroke();
        c.fillStyle = '#f6e6be';
        c.fillRect(-0.4, -19, 0.7, 1.8);
        c.fillRect(1.6, -19.2, 0.7, 1.8);
      }
      c.restore();
    }
    function paintHead(c, trail) {
      const hy = -23.6;
      c.save();
      if (m.look) c.scale(-1, 1);
      c.fillStyle = skin;
      circ(c, 0.4, hy, 4.7);
      c.fill();
      c.stroke();
      c.save();
      circ(c, 0.4, hy, 4.7);
      c.clip();
      c.fillStyle = 'rgba(200,120,90,.28)';
      circ(c, -1.4, hy + 2.4, 4.2);
      c.fill();
      c.restore();
      // hair
      c.save();
      c.translate(-trail * 0.5, 0);
      c.fillStyle = hair;
      c.beginPath();
      c.moveTo(-4.4, hy + 2.6);
      c.quadraticCurveTo(-5.8, hy - 2.4, -2.4, hy - 4.8);
      c.quadraticCurveTo(1.6, hy - 6.4, 4.4, hy - 3.2);
      c.quadraticCurveTo(5.6, hy - 1.6, 5, hy - 0.6);
      c.lineTo(3.6, hy - 1.7);
      c.lineTo(3.4, hy - 0.5);
      c.lineTo(2.2, hy - 1.9);
      c.lineTo(1.4, hy - 0.8);
      c.lineTo(0.6, hy - 2.2);
      c.quadraticCurveTo(-0.6, hy - 1.6, -1, hy + 0.2);
      c.quadraticCurveTo(-2.2, hy + 1.4, -2.2, hy + 3.4);
      c.quadraticCurveTo(-3.6, hy + 3.6, -4.4, hy + 2.6);
      c.closePath();
      c.fill();
      c.stroke();
      c.strokeStyle = hairL;
      c.lineWidth = 0.45;
      c.beginPath();
      c.moveTo(-3, hy - 3.6);
      c.quadraticCurveTo(0, hy - 5.4, 3, hy - 3.6);
      c.moveTo(-4, hy - 0.8);
      c.quadraticCurveTo(-3.6, hy - 2.8, -2, hy - 3.8);
      c.stroke();
      c.strokeStyle = 'rgba(40,20,20,.45)';
      c.beginPath();
      c.moveTo(-3.4, hy + 2.2);
      c.quadraticCurveTo(-3.8, hy, -3, hy - 1.6);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = L;
      c.restore();
      // ear
      c.fillStyle = skin;
      ell(c, -1.3, hy + 0.6, 1, 1.3);
      c.fill();
      c.stroke();
      c.fillStyle = skinS;
      ell(c, -1.2, hy + 0.7, 0.4, 0.6);
      c.fill();
      // face
      if (blink) {
        c.strokeStyle = '#2e2640';
        c.lineWidth = 0.55;
        c.beginPath();
        c.moveTo(1.9, hy + 0.4);
        c.quadraticCurveTo(2.6, hy + 0.9, 3.3, hy + 0.4);
        c.stroke();
      } else {
        c.fillStyle = '#2e2640';
        ell(c, 2.7, hy + 0.3, 0.72, 1.05);
        c.fill();
        c.fillStyle = '#fff';
        circ(c, 2.95, hy - 0.1, 0.3);
        c.fill();
      }
      c.strokeStyle = hair;
      c.lineWidth = 0.5;
      c.beginPath();
      c.moveTo(1.8, hy - 1.4);
      c.quadraticCurveTo(2.7, hy - 1.9, 3.6, hy - 1.4);
      c.stroke();
      c.fillStyle = 'rgba(240,110,110,.5)';
      ell(c, 2.6, hy + 2, 1.2, 0.65);
      c.fill();
      c.strokeStyle = skinS;
      c.lineWidth = 0.45;
      c.beginPath();
      c.moveTo(4.9, hy + 0.4);
      c.quadraticCurveTo(5.4, hy + 1, 4.8, hy + 1.4);
      c.stroke();
      c.strokeStyle = '#8a4a3a';
      c.beginPath();
      c.moveTo(2.9, hy + 2.7);
      c.quadraticCurveTo(3.4, hy + 3.1, 3.9, hy + 2.6);
      c.stroke();
      c.lineWidth = 0.5;
      c.strokeStyle = L;
      c.restore();
    }
    arm(1);
    c.restore();
  }

  // Quantized idle poses are reusable. Live poses are drawn once for both passes.
  const cache = new Map(),
    bodies = new Map(),
    heads = new Map();
  function surface(w, h, scale) {
    const el = document.createElement('canvas');
    el.width = Math.ceil(w * scale);
    el.height = Math.ceil(h * scale);
    const c = el.getContext('2d');
    c.scale(scale, scale);
    return c;
  }
  const live = surface(80, 64, 4);
  function sprite(m) {
    const key = [m.br, m.blink, m.look].join('/');
    if (m.idle && cache.has(key)) return cache.get(key);
    const c = m.idle ? surface(80, 64, 4) : live;
    c.clearRect(0, 0, 80, 64);
    drawPerson2(c, 40, 52, 1, m);
    if (m.idle) cache.set(key, c.canvas);
    return c.canvas;
  }

  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e => {
    calm = e.matches;
    cache.clear();
  });
  const touch = matchMedia('(pointer:coarse)').matches;
  let time = 0,
    air;
  const length = { door: 0.5 };
  const { rooms, colors, growth, icons } = KET_data;
  const model = {
    parts: [0, 0, 0],
    types: [4, 3, 2, 1, 5, 6, 7, 10, 11],
    color: 0,
    roof: 0,
    stack: 0,
    night: false
  };
  const { width: bay, height: height, pitch, lower, deck } = KET_data.frame;
  let overview = false,
    draft = null,
    origin = null,
    shade = 0,
    lastSky,
    swap = -1,
    slots,
    floors,
    left,
    right,
    mast,
    mode = 'Jelajah',
    selection = -1,
    menu = -1,
    inside = -1,
    goal = null,
    action = null,
    held = 0;
  let W,
    H,
    z,
    X,
    Y,
    dpr,
    sky,
    boat,
    reflection,
    dirty = true,
    previous = 0;
  const icon = s =>
    icons[s]
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
        icons[s] +
        '"/></svg>'
      : '';
  let extension;
  const hint = $('#hint');
  // Stable IDs keep a room attached to its extension when the template changes.
  function layout() {
    // A template may remove the current room or the destination mid-route.
    goal = action = null;
    inside = -1;
    held = p.v = 0;
    state('idle');
    const [side, rear, down] = draft || model.parts;
    const extraLeft = down === 2 && (rear || !side);
    left = -158 - (rear || extraLeft ? bay : 0);
    right = 178 + (side ? bay : 0);
    mast = right - 34;
    const center = bay / 2 + 9,
      end = center + bay;
    slots = [
      [-center, 1],
      [center, 1],
      [-center, 0],
      [center, 0],
      side && [end, side - 1],
      rear && [-end, rear - 1],
      down && [-center, -1],
      down && [center, -1],
      down === 2 && [extraLeft ? -end : end, -1]
    ]
      .map(
        (a, id) =>
          a && {
            id,
            x: a[0],
            f: a[1],
            y: a[1] < 0 ? lower : deck - a[1] * pitch,
            type: model.types[id],
            fade: 0
          }
      )
      .filter(Boolean);
    floors = {
      0: [left + 14, right - 20, deck],
      1: [rear === 2 ? -198 : -102, side === 2 ? 198 : 102, deck - pitch],
      '-1': [extraLeft ? -198 : -102, down === 2 && !extraLeft ? 198 : 102, lower]
    };
    if (!down && p.f === -1) p.f = 0;
    p.y = floors[p.f][2];
    p.x = clamp(p.x, ...floors[p.f]);
    dirty = true;
  }
  function go(x, f, id = -1) {
    overview = false;
    recenter();
    held = 0;
    goal = { x: clamp(x, ...floors[f]), f, id };
  }
  function visit(s) {
    if (!s) return;
    if (mode === 'Bangun') {
      if (swap > 0 && (!s.id || s.id >= 6 !== swap >= 6)) {
        hint.textContent = swap >= 6 ? 'Pilih ruang palka lain' : 'Pilih ruang lain di atas air';
        return;
      }
      if (swap > 0 && s.id) {
        const t = model.types;
        [t[swap], t[s.id]] = [t[s.id], t[swap]];
        swap = -1;
        layout();
      }
      selection = s.id;
      ui();
      if (!s.id) hint.textContent = 'Kabin Kakek tetap di sini';
      return;
    }
    if (mode !== 'Jelajah') return;
    go(s.x, s.f, s.type && inside !== s.id ? s.id : -1);
  }
  function update(dt) {
    time += dt;
    p.t += dt;
    p.turn = Math.max(0, p.turn - dt);
    if (action) {
      if (p.state === 'climb') {
        const y = floors[action.f][2],
          d = clamp(y - p.y, -52 * dt, 52 * dt);
        p.y += d;
        p.phase += (d * PI) / 10;
        if (abs(y - p.y) < 0.001) {
          p.f = action.f;
          action = null;
          state('idle');
        }
      } else {
        if (p.t >= 0.16) inside = action.id;
        if (p.t >= 0.5) {
          action = null;
          state('idle');
        }
      }
    } else if (p.f === -1 && extension?.swim(dt, goal)) {
      state('swim');
    } else {
      const exit = inside >= 0 && (held || (goal && goal.id !== inside));
      const target = exit
        ? slots.find(s => s.id === inside).x + 25
        : goal
          ? goal.f !== p.f
            ? extension?.ladder(goal) ?? 0
            : goal.x + (goal.id >= 0 && inside < 0 ? 25 : 0)
          : null;
      const d = target === null ? held : sign(target - p.x);
      if (target !== null && abs(target - p.x) < 0.02) {
        p.x = target;
        p.v = 0;
        if (!exit && goal.f !== p.f) {
          action = { f: p.f * goal.f < 0 ? 0 : goal.f };
          state('climb');
        } else if (exit || (goal.id >= 0 && inside < 0)) {
          face(-1);
          action = { id: exit ? -1 : goal.id };
          state('door');
        } else {
          goal = null;
          state('idle');
        }
      } else {
        face(d);
        p.v = approach(p.v, d * (extension?.speed(target) ?? cfg.speed), calm ? 40 : 17, dt);
        if (abs(p.v) < 0.35) p.v = 0;
        let x = clamp(p.x + p.v * dt, ...floors[p.f]);
        if (target !== null && (target - x) * d <= 0) x = target;
        p.phase += (abs(x - p.x) * PI) / strideLength();
        state(x !== p.x ? 'walk' : 'idle');
        p.x = x;
      }
    }
    p.amount = approach(p.amount, p.state === 'walk' ? Math.min(1, abs(p.v) / cfg.speed) : 0, 13, dt);
    p.lag = approach(p.lag, p.amount * p.dir, 7, dt);
    advanceArms(dt);
    for (const s of slots) {
      const a = +(s.id === inside);
      if (s.fade !== a) {
        s.fade = calm ? a : approach(s.fade, a, 9, dt);
        if (abs(s.fade - a) < 0.01) s.fade = a;
      }
    }
  }
  // Illustration primitives, in logical units
  const outline = '#49394b',
    gold = '#edb35d',
    white = '#fff3d3',
    timber = '#9a6046';
  let g, red, trim, wall, accent, night;
  function paint(fill, w = 0, color = outline) {
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = color;
      g.stroke();
    }
  }
  function rect(x, y, w, h, col, r = 0, b = 0) {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    paint(col, b);
  }
  function oval(x, y, w, h, col, b = 0) {
    g.beginPath();
    g.ellipse(x, y, w, h, 0, 0, PI * 2);
    paint(col, b);
  }
  function path(points, col, b = 0, color) {
    g.beginPath();
    for (let i = 0; i < points.length; i += 2) g.lineTo(points[i], points[i + 1]);
    if (col) g.closePath();
    paint(col, b, color);
  }
  function stroke(col, w, ...pts) {
    path(pts, null, w, col);
  }
  function gradient(y, end, ...list) {
    const a = g.createLinearGradient(0, y, 0, end);
    list.forEach((c, i) => a.addColorStop(i / (list.length - 1), c));
    return a;
  }
  function glow(x, y, r, col) {
    const a = g.createRadialGradient(x, y, 0, x, y, r);
    a.addColorStop(0, col);
    a.addColorStop(1, col.slice(0, 7) + '00');
    oval(x, y, r, r, a);
  }
  function begin(c) {
    g = c;
    g.lineJoin = g.lineCap = 'round';
  }
  function scenery(H) {
    const c = surface(W, H, dpr);
    begin(c);
    let seed = 61;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const horizon = H * 0.54,
      u = Math.min(W / 410, H / 420);
    rect(
      0,
      0,
      W,
      horizon + 1,
      night
        ? gradient(0, horizon, '#232443', '#494481', '#af7792')
        : gradient(0, horizon, '#75c2d3', '#c4e8df', '#ffe0b6')
    );
    g.save();
    g.scale(u, u);
    const w = W / u,
      h = horizon / u,
      sx = w * 0.71,
      sy = h * 0.68;
    if (night)
      for (let i = 0; i < 115; i++) {
        const x = rand() * w,
          y = rand() * h;
        oval(x, y, 1, 1, '#fff9dcac');
        if (i % 9 === 0) {
          stroke(white, 0.9, x - 3, y, x + 3, y);
          stroke(white, 0.9, x, y - 4, x, y + 4);
        }
      }
    glow(sx, sy, 98, night ? '#fff6d44a' : '#fff5b791');
    oval(sx, sy, 25, 25, night ? '#fff0be' : '#fff5d5');
    if (night)
      for (let i = 0; i < 5; i++) oval(sx - 14 + rand() * 26, sy - 14 + rand() * 26, 4, 3, '#f2d69d');
    for (let j = 0; j < 10; j++) {
      const x = (j % 2 ? w : 0) + (rand() - 0.5) * w * 0.48,
        y = h * (0.18 + Math.floor(j / 2) * 0.155),
        r = 36 + rand() * 68;
      g.save();
      g.translate(x, y);
      g.scale(r / 90, r / 90);
      g.globalAlpha = night ? 0.15 : 0.76;
      g.beginPath();
      g.moveTo(-112, 0);
      g.bezierCurveTo(-104, -12, -82, 0, -71, -13);
      g.bezierCurveTo(-64, -26, -48, -19, -43, -24);
      g.bezierCurveTo(-29, -62, 13, -54, 21, -24);
      g.bezierCurveTo(52, -38, 49, -8, 65, -9);
      g.quadraticCurveTo(88, -8, 104, 0);
      paint(gradient(-48, 0, '#fffef2', '#ffe6cf'));
      rect(-60, 5, 150, 3, white, 2);
      rect(98, 5, 19, 3, white, 2);
      g.restore();
    }
    for (let j = 0; j < 3; j++) {
      const col = (night ? ['#665884', '#494773', '#303858'] : ['#b2c7bb', '#87b3ad', '#568d91'])[j];
      for (let i = 0; i < 12; i++) {
        const x = rand() * w,
          y = h - (0.3 + rand()) * (78 - j * 24) * (0.55 + abs(x / w - 0.5));
        g.beginPath();
        g.moveTo(x - 150, h);
        g.bezierCurveTo(x - 75, h, x - 36, y, x, y);
        g.bezierCurveTo(x + 37, y, x + 69, h, x + 150, h);
        paint(col);
        if (j === 2)
          for (let k = 0; k < 20; k++) {
            const a = x + rand() * 68 - 34,
              b = y + abs(a - x) * 0.39;
            path([a - 5, b + 7, a, b - 4 - rand() * 15, a + 5, b + 7], col);
          }
      }
    }
    if (!night)
      for (let i = 0; i < 4; i++) {
        const x = w * 0.26 + i * 14,
          y = h * 0.38 + sin(i * 4) * 9;
        stroke('#567781', 1.6, x - 5, y - 2, x, y + 1, x + 4, y - 3);
      }
    g.restore();
    rect(
      0,
      horizon,
      W,
      H - horizon,
      night
        ? gradient(horizon, H, '#675e8c', '#294766', '#162e49')
        : gradient(horizon, H, '#9bd7ce', '#53afba', '#226985')
    );
    for (let i = 0; i < 480; i++) {
      const y = rand() ** 2 * (H - horizon),
        x = rand() * W,
        l = (2 + rand() * 21) * u;
      rect(
        x,
        horizon + y,
        l,
        u * (0.5 + rand() * 1.5),
        abs(x - W * 0.71) < rand() * 58 * u ? '#fff5cc70' : i % 2 ? '#fffde62d' : '#20335a15',
        3
      );
    }
    sky = c.canvas;
  }
  function plant(x, y, n = 1) {
    rect(x - 5, y - 7, 10, 7, red, 2, 1);
    rect(x - 6, y - 8, 12, 2.5, accent, 1, 0.8);
    for (let i = -1; i <= 1; i++) {
      stroke('#426459', 1.3, x, y - 8, x + i * 5, y - 13);
      oval(x + i * 4, y - 12 + (i ? 1 : -2), 3, 3, i === 1 ? '#74954a' : '#438360', 0.6);
      if (n) oval(x + i * 5, y - 15 + (i ? 1 : -2), 1.9, 1.9, i ? gold : '#f98564', 0.45);
    }
  }
  function pane(x, y, w, h, round = 3) {
    rect(x - 1.5, y - 1.5, w + 3, h + 3, timber, round + 1, 1);
    rect(
      x,
      y,
      w,
      h,
      night ? gradient(y, y + h, '#ffad50', '#fff0a2') : gradient(y, y + h, '#59949e', '#b8ded1'),
      round,
      0.9
    );
    stroke('#fff8', 1.5, x + 3, y + h * 0.6, x + w * 0.36, y + 3);
    stroke(
      outline,
      1,
      x + w / 2,
      y,
      x + w / 2,
      y + h,
      x + w / 2,
      y + h * 0.45,
      x,
      y + h * 0.45,
      x + w,
      y + h * 0.45
    );
    if (night) glow(x + w / 2, y + h / 2, w, '#ffd4569c');
  }
  function emblem(t, x, y) {
    g.save();
    g.translate(x, y);
    if (t === 1) {
      rect(-5, -2, 10, 6, red, 2, 0.9);
      stroke(outline, 1.5, -6, -2, 6, -2);
      oval(0, -4, 2, 1, outline);
    } else if (t === 2) {
      path([-4, 5, -3, -2, 5, -5, 4, 2], '#56945d', 0.9);
      stroke(outline, 1, -4, 5, 2, -2);
    } else if (t === 3) {
      oval(0, 2, 4, 3, red);
      for (const x of [-4, 0, 4]) oval(x, x ? -2 : -4, 1.5, 1.8, red);
    } else if (t === 5) {
      oval(0, 0, 5, 5, gold);
      oval(2, -2, 4, 4, white);
    } else if (t === 6) {
      stroke(timber, 2, -3, 4, 2, -3);
      stroke(trim, 3, -1, -5, 5, -1);
    } else {
      oval(0, 0, 5, 5, white, 1);
      stroke(outline, 1, 0, -3, 0, 0, 3, 1);
    }
    g.restore();
  }
  function pet(x, y, cat) {
    g.save();
    g.translate(x, y);
    const coat = cat ? '#f5b560' : '#ae6947';
    oval(0, 4, 8, 3, white, 1);
    for (const d of [-1, 1]) {
      if (cat) path([d * 6, 0, d * 6, -9, d * 1, -4], coat, 1);
      else oval(d * 6, -1, 2.5, 5, timber, 1);
    }
    oval(0, -1, 6, 5, coat, 1);
    oval(0, 1, 3, 2.5, white);
    oval(0, 0, 1, 0.7, outline);
    for (const d of [-1, 1]) oval(d * 2.7, -2, 0.75, 1, outline);
    g.restore();
  }
  function pip(x, y) {
    glow(x, y - 6, 11, '#ffdf6ccb');
    stroke(outline, 1, x, y, x, y - 6);
    oval(x, y - 7, 2, 2, gold, 0.7);
    oval(x, y, 5, 3.3, '#eb7050', 0.8);
    for (const d of [-1, 1]) {
      oval(x + d * 6, y - 1, 2, 2, red, 0.6);
      oval(x + d * 2, y - 1, 0.7, 1, outline);
      stroke(outline, 1, x + d * 2, y + 2, x + d * 5, y + 4);
    }
  }
  function underwater(t, inner) {
    const light = KET_data.lights[t - 7];
    rect(-47, -84, 94, 85, gold, 12, 1.8);
    rect(-44, -81, 88, 78, trim, 10, 1.3);
    rect(-40, -77, 80, 70, gradient(-78, -7, night ? '#214875' : '#6fc7c5', '#234765'), 8, 1);
    for (const x of [-43, 43]) for (const y of [-68, -42, -15]) oval(x, y, 1.1, 1.1, gold, 0.6);
    if (t === 7) {
      for (let i = 0; i < 12; i++) {
        const x = -34 + i * 6;
        stroke(i % 2 ? '#68ab83' : '#9bbd6a', 2.6, x, -10, x + 1, -16, x - 2, -18 - (i % 4) * 4);
        oval(x, -10, 4, 2, i % 2 ? accent : '#bf8461', 0.5);
      }
      for (let i = 0; i < 5; i++) {
        const size = 1 + (i % 3);
        oval(-31 + (i % 2) * 4, -30 - i * 7, size, size, '#c0ffff52');
        g.lineWidth = 0.65;
        g.strokeStyle = white;
        g.stroke();
      }
    } else if (t === 8) {
      for (const [x, y] of [
        [-34, -32],
        [-33, -55],
        [-9, -32],
        [15, -32]
      ]) {
        rect(x, y, 22, 22, timber, 2, 1.5);
        stroke(gold, 2.5, x + 3, y + 3, x + 19, y + 19);
        stroke(gold, 2.5, x + 3, y + 19, x + 19, y + 3);
      }
      for (let i = 0; i < 3; i++) oval(20, -37 - i * 4, 11, 3, '#dec38f', 1);
    } else if (t === 9) {
      for (let j = 0; j < 2; j++) {
        const y = -47 + j * 30;
        rect(-36, y, 72, 4, timber, 1, 1);
        for (let i = 0; i < 4; i++) {
          const x = -32 + i * 17;
          rect(x, y - 18, 13, 18, white, 4, 1);
          rect(x + 1, y - 13, 11, 11, [red, '#719256', gold][(i + j) % 3], 3);
          rect(x, y - 20, 13, 4, trim, 1, 1);
          oval(x + 6, y - 8, 3, 2, white);
        }
      }
    } else if (t === 10) {
      for (const x of [-37, 23]) {
        rect(x, -75, 14, 54, '#916890', 5, 1);
        rect(x, -43, 14, 4, gold, 1, 0.8);
      }
      rect(-37, -28, 70, 20, timber, 2, 1);
      rect(-36, -30, 68, 11, white, 4, 1);
      oval(-24, -32, 11, 5, white, 0.8);
      rect(-12, -31, 46, 19, '#aa75a4', 4, 1);
      stroke(gold, 2, -10, -26, 32, -26);
    } else {
      rect(-27, -71, 54, 62, '#337973', 12, 2);
      oval(0, -45, 20, 20, gold, 1.5);
      oval(0, -45, 16, 16, trim, 1);
      for (let i = 0; i < 6; i++)
        stroke(white, 2, 0, -45, 12 * cos((i * PI) / 3), -45 + 12 * sin((i * PI) / 3));
      oval(0, -45, 5, 5, gold, 1);
      path([-6, -22, 0, -16, 6, -22], white, 1);
      rect(-22, -11, 44, 6, outline, 2, 1);
      rect(-15, -10, 30, 2, light);
    }
    if (night) {
      glow(0, -42, 52, light + '70');
      rect(-22, -78, 44, 2, light, 1);
    }
    if (!inner) {
      stroke('#ffffff88', 2, -35, -57, -25, -72);
      for (const x of [-38, 35]) rect(x, -69, 3, 52, trim, 1, 1);
    } else {
      rect(-41, -8, 82, 7, timber, 1, 1);
      rect(-40, -8, 80, 1.7, gold);
      for (const d of [-1, 1]) {
        const x = d * 33;
        stroke(outline, 1, x, -77, x, -68);
        rect(x - 3, -70, 6, 8, light, 2, 1);
        glow(x, -66, 15, light + '99');
      }
      if (t === 11) {
        rect(22, -39, 15, 28, timber, 2, 1);
        for (const x of [26, 33]) oval(x, -33, 3, 3, light, 1);
        stroke(gold, 2, 26, -16, 26, -24, 32, -24);
      }
    }
  }
  function fish(s) {
    for (let i = 0; i < (s.type === 7 ? 3 : 1); i++) {
      const u = (calm ? 0 : time * 0.54) + i * 2.1 + 0.7;
      const x = (s.type === 7 ? 21 : 14) * sin(u),
        y = -65 + i * 14 + 2 * cos(u * 2),
        d = cos(u) > 0 ? 1 : -1;
      path([x - d * 4, y, x - d * 11, y - 4, x - d * 11, y + 4], gold, 0.8);
      oval(x, y, 7, 4, i === 1 ? red : gold, 0.8);
      oval(x + 3 * d, y - 1, 1, 1, outline);
    }
  }
  function facade(s, inner) {
    const t = s.type,
      a = [trim, red, '#579173', accent, trim, '#926688', trim, trim, timber][t];
    if (s.f === -1) {
      underwater(t, inner);
      return;
    }
    // Keep the old silhouettes, adding a clerestory above the windows.
    g.save();
    rect(-47, -84, 94, 84, inner ? '#b87552' : wall, 2, 1.6);
    rect(-46, -83, 92, 5, trim, 1, 1);
    for (const x of [-46, 41]) rect(x, -80, 5, 22, timber, 1, 1);
    if (inner) {
      stroke(timber, 2, -41, -79, -25, -59, 25, -59, 41, -79);
      stroke(outline, 1, 0, -79, 0, -73);
      path([-8, -68, -4, -74, 4, -74, 8, -68], a, 1);
      oval(0, -67, 3, 2, white, 0.8);
      glow(0, -67, 14, '#ffe07b99');
    } else {
      for (let i = -1; i <= 1; i++)
        rect(i * 17 - 7, -76, 14, 7, night ? '#ffda79' : t === 2 ? '#80bdac' : a, 3, 0.9);
    }
    g.scale(4 / 3, 4 / 3);
    if (inner) {
      rect(-32, -47, 64, 45, gradient(-47, 0, '#a65842', '#d99560'), 1);
      pane(-13, -44, 26, 20);
    }
    furniture(t, a, inner);
    g.restore();
  }
  function furniture(t, a, inner) {
    if (!inner) rect(-35, -51, 70, 51, wall, 2, 1.2);
    for (let i = 1; i < 7; i++) stroke('#75423b36', 0.7, -34, -i * 7, 34, -i * 7);
    for (let i = 0; i < 12; i++) {
      const x = -29 + ((i * 37) % 52),
        y = -5 - ((i * 13) % 41);
      stroke('#8c593a35', 0.55, x, y, x + 3 + (i % 4), y);
    }
    if (!inner) rect(-35, -52, 70, 7, '#4b304135');
    for (const x of [-35, 31]) {
      rect(x, -53, 4, 53, timber, 1, 0.9);
      stroke('#efb870', 0.8, x + 1, -51, x + 1, -3);
    }
    if (!t) {
      rect(-31, -46, 62, 44, night ? '#49435c' : '#9cbfb1', 1);
      for (let x = -29; x <= 29; x += 7) rect(x, -17, 2, 15, timber, 0.5, 0.5);
      rect(-32, -18, 64, 3, trim, 1, 1);
      rect(-32, -18, 64, 1, accent);
      for (const d of [-1, 1]) {
        stroke(outline, 4, d * 31, -28, d * 14, -46);
        stroke(timber, 2.5, d * 31, -28, d * 14, -46);
      }
      plant(-19, -4);
      plant(-9, -4, 0);
      stroke(outline, 1, 18, -48, 18, -32);
      oval(18, -30, 4, 5, night ? '#ffde7a' : accent, 1);
      if (night) glow(18, -30, 18, '#ffc35ea1');
      return;
    }
    if (inner) {
      rect(-29, -22, 23, 3, trim, 1, 1);
      rect(-30, -10, 24, 10, timber, 1, 1);
      rect(11, -14, 19, 14, a, 2, 1);
      rect(9, -16, 22, 4, white, 1, 1);
      if (t === 1) {
        stroke(trim, 1, 12, -37, 27, -37);
        for (const x of [15, 23]) {
          stroke(outline, 1, x, -37, x, -31);
          oval(x, -30, 2, 3, x === 15 ? accent : trim, 0.6);
        }
        rect(-28, -10, 20, 6, trim, 1, 1);
        for (let i = 0; i < 3; i++) {
          rect(-28 + i * 7, -29, 5, 7, [white, red, accent][i], 1, 1);
          oval(-25 + i * 7, -5, 2, 2, outline);
        }
        emblem(1, 20, -21);
      }
      if (t === 2) {
        plant(-18, -25);
        plant(20, -16);
        plant(-17, -10, 0);
      }
      if (t === 3) {
        pet(-19, -16, true);
        pet(21, -22, false);
        pip(-19, -31);
      }
      if (t === 5) {
        rect(-30, -12, 33, 10, a, 2, 1);
        oval(-23, -13, 7, 3, white, 1);
        rect(14, -26, 9, 10, gold, 3, 1);
        glow(19, -23, 14, '#ffe16ea0');
        emblem(5, -19, -33);
      }
      if (t === 6) {
        rect(-29, -41, 18, 17, wall, 2, 1);
        emblem(6, -20, -33);
        oval(19, -24, 7, 7, gold, 1);
        oval(19, -24, 3, 3, trim, 1);
        stroke(outline, 1, 11, -30, 24, -17);
      }
      if (t === 4) {
        rect(-29, -11, 30, 9, red, 3, 1);
        oval(-23, -13, 7, 3, white, 1);
        for (let i = 0; i < 4; i++) rect(-28 + i * 5, -34, 4, 9, [trim, white, red, gold][i], 1, 0.6);
        oval(20, -20, 6, 5, '#82b5ae', 1);
      }
      rect(-18, -3, 36, 3, accent, 1);
      glow(0, -21, 40, '#ffdc7466');
      return;
    }
    rect(8, -39, 22, 39, a, 5, 1.4);
    rect(11, -36, 16, 35, timber, 4, 1);
    pane(14, -32, 10, 12, 4);
    oval(14, -13, 1.7, 1.7, gold, 0.7);
    if (t === 2) {
      rect(-31, -46, 38, 42, a, 4, 1);
      pane(-28, -42, 32, 32);
      stroke('#488260', 2, -13, -12, -13, -32);
      path([-13, -26, -24, -34, -22, -25, -13, -21], '#85ac57', 0.7);
      path([-13, -26, -3, -36, -3, -28, -13, -22], '#579852', 0.7);
      for (let i = 0; i < 3; i++) {
        oval(-23 + i * 10, -14, 4, 6, i === 1 ? '#4b8266' : '#80a550', 0.5);
        oval(-23 + i * 10, -19, 2, 2, gold);
      }
      rect(-31, -10, 37, 5, a, 1, 1);
    } else if (t === 3) {
      path([-30, -27, -28, -44, -20, -38, -7, -38, 2, -44, 4, -27], a, 1.4);
      rect(-30, -35, 34, 29, a, 12, 1.2);
      rect(-26, -31, 26, 22, night ? '#ffd584' : trim, 10, 1);
      pet(-13, -19, true);
      rect(-29, -14, 32, 7, red, 3, 1);
    } else if (t === 5) {
      pane(-27, -39, 28, 28, 12);
      for (const x of [-29, -5]) rect(x, -41, 8, 33, a, 3, 1);
      oval(-13, -25, 8, 8, gold, 0.6);
      oval(-10, -28, 7, 7, night ? '#ffdfa3' : '#86b8b9');
    } else if (t === 6) {
      rect(-30, -41, 34, 34, trim, 3, 1);
      oval(-13, -24, 13, 13, accent, 1);
      for (let i = 0; i < 8; i++)
        stroke(trim, 2, -13, -24, -13 + 12 * cos((i * PI) / 4), -24 + 12 * sin((i * PI) / 4));
      oval(-13, -24, 6, 6, night ? '#ffdc7a' : wall, 1);
    } else {
      pane(-27, -35, 29, 21, t === 4 ? 9 : 3);
      if (t === 1) {
        for (let i = 0; i < 6; i++) rect(-31 + i * 6, -44, 6, 15, i % 2 ? white : a, 2, 0.7);
        rect(-30, -14, 35, 4, red, 1, 1);
      } else {
        rect(-29, -13, 32, 5, trim, 1, 1);
        for (let i = 0; i < 6; i++) oval(-25 + i * 5, -14 + sin(i), 3, 2, i % 2 ? gold : '#58875e', 0.4);
      }
    }
    stroke(outline, 1, 13, -51, 13, -43, 25, -43, 25, -51);
    rect(10, -47, 18, 13, white, 3, 1);
    emblem(t, 19, -40.5);
  }
  function room(s) {
    g.save();
    g.translate(s.x, s.y);
    facade(s, false);
    if (s.type) {
      const c = g,
        tile = surface(bay, height + 2, 4);
      begin(tile);
      g.translate(bay / 2, height);
      facade(s, true);
      if (s.f >= 0) rect(-48, -3, 96, 3, timber);
      if (s.f >= 0) rect(-48, -3, 96, 1.5, accent);
      s.inner = tile.canvas;
      begin(c);
    }
    const top = s.f === 1 || (s.f === 0 && !slots.some(r => r.x === s.x && r.f === 1));
    if (s.f < 0) {
      g.restore();
      return;
    }
    g.save();
    g.translate(0, -31);
    g.scale(4 / 3, 1);
    if (top) {
      const h = s.id === 0 ? 22 : s.type === 2 ? 12 : s.type === 3 ? 9 : 5;
      path([-37, -53, -28, -57, 0, -56 - h, 28, -57, 37, -53], s.type === 2 ? '#94c7b4' : wall, 1.5);
      const roofColor = s.type === 2 ? '#44806e' : s.type === 5 ? '#926688' : s.type === 6 ? trim : red;
      for (const [c, w] of [
        [outline, 7],
        [roofColor, 4.7],
        ['#ffcf8a', 0.8]
      ]) {
        const pts = model.roof
          ? [-37, -53, -23, -56 - h, 23, -56 - h, 37, -53]
          : [-37, -53, 0, -56 - h, 37, -53];
        stroke(c, w, ...pts);
      }
      if (!s.id) {
        g.save();
        g.scale(0.75, 1);
        oval(0, -61, 9, 9, gold, 1.4);
        emblem(4, 0, -61);
        g.restore();
        plant(-24, -58);
      }
    } else rect(-36, -56, 72, 5, trim, 1, 1);
    g.restore();
    rect(-49, -3, 98, 5, timber, 1, 1.3);
    rect(-48, -3, 96, 1.5, accent);
    g.restore();
  }
  function rebuild() {
    const [side, rear, down] = draft || model.parts;
    const c = surface(right - left + 16, 400, 3);
    begin(c);
    g.translate(8 - left, 270);
    // deck, supports, mast
    g.save();
    g.translate(0, -60);
    rect(mast - 2, -173, 4, 206, timber, 2, 1.5);
    oval(mast, -174, 4, 4, gold, 1);
    path([mast - 2, -170, mast - 39, -165, mast - 32, -159, mast - 42, -152, mast - 2, -155], red, 1.3);
    oval(mast - 14, -162, 4, 4, white);
    stroke(outline, 1, mast, -148, right - 7, 25);
    g.restore();
    for (let i = 0; i < 2; i++) {
      const x = i ? -57 : 57,
        b = i ? left + 5 : right - 12;
      g.beginPath();
      g.moveTo(x, -178);
      g.quadraticCurveTo(b, -55, b, -28);
      paint(null, 1, outline);
      for (let j = 1; j < 8; j++) {
        const k = j / 9,
          px = x + (b - x) * (2 * k - k * k),
          py = -178 * (1 - k) ** 2 - 110 * k * (1 - k) - 28 * k * k;
        oval(px, py + 2, 1.7, 2.2, night ? '#ffdd76' : accent, 0.6);
        if (night) glow(px, py, 9, '#ffce6499');
      }
    }
    for (let x = left + 8; x < right - 15; x += 14) rect(x, -43, 2.5, 16, timber, 1, 1);
    rect(left + 7, -44, right - left - 24, 3, white, 1, 1);
    for (const s of slots)
      if (s.f === 1 && abs(s.x) > 90) {
        for (const dx of [-30, 27]) rect(s.x + dx, -118, 4, 90, trim, 1, 1);
        stroke(timber, 4, s.x - 30, -64, s.x, -118, s.x + 28, -64);
      }
    g.save();
    g.translate(0, -61);
    const chimney = -26;
    rect(chimney - 5, -188, 10, 40, trim, 2, 1.4);
    for (let i = 0; i < 2; i++) rect(chimney - 6, -178 + i * 8, 12, 3, accent, 1, 1);
    rect(chimney - 8, -189, 16, 5, red, 1, 1);
    if (model.stack) path([chimney - 10, -189, chimney, -198, chimney + 10, -189], trim, 1.3);
    g.restore();
    if (down) {
      g.beginPath();
      g.moveTo(left, -14);
      g.bezierCurveTo(left + 3, 72, left + 12, 110, left + 59, 114);
      g.quadraticCurveTo((left + right) / 2, 125, right - 69, 114);
      g.bezierCurveTo(right - 13, 108, right - 18, 20, right, -36);
      g.closePath();
      paint(gradient(0, 122, trim, night ? '#183453' : '#286578', '#1d415b'), 2);
      g.save();
      g.clip();
      for (let y = 6; y < 112; y += 13) stroke('#85d5cb40', 0.8, left, y, right, y);
      for (let x = left + 9; x < right; x += 15) oval(x, 7, 1, 1, gold, 0.4);
      stroke(gold, 2, left + 28, 102, (left + right) / 2, 111, right - 38, 102);
      for (const x of [-153, 153])
        if (x > left + 48 && x < right - 48 && !slots.some(s => s.f < 0 && s.x === x)) {
          for (const r of [19, 16, 13])
            oval(x, 54, r, r, r === 19 ? trim : r === 16 ? gold : night ? '#ffc474' : '#7bc1c1', 1);
          stroke(outline, 1, x - 13, 54, x + 13, 54);
          stroke(outline, 1, x, 41, x, 67);
        }
      g.restore();
    }
    g.beginPath();
    g.moveTo(left + 2, -27);
    g.lineTo(right - 40, -27);
    g.quadraticCurveTo(right - 14, -28, right, -36);
    g.quadraticCurveTo(right - 8, -8, right - 34, 7);
    g.lineTo(left + 16, 9);
    g.quadraticCurveTo(left, 4, left, -10);
    g.closePath();
    paint(wall, 2);
    g.save();
    g.clip();
    rect(left, -19, right - left, 5, red);
    rect(left, -19, right - left, 1, accent);
    rect(left, -6, right - left, 16, '#87564755');
    for (let x = left + 14; x < right - 32; x += 19) {
      stroke('#94584362', 0.65, x, -22, x + 9, -22);
      stroke('#94584362', 0.65, x + 6, -9, x + 14, -9);
    }
    for (let x = left + 15; x < right - 30; x += 24) {
      oval(x, -14, 5.5, 5.5, accent, 1);
      oval(x, -14, 3.5, 3.5, night ? '#ffcb76' : trim, 1);
      oval(x - 1, -15, 1, 1, white);
    }
    g.restore();
    rect(left, -30, right - left - 28, 5, timber, 2, 1.5);
    rect(left + 1, -30, right - left - 30, 2, accent, 1);
    for (const x of [left + 8, right - 34]) {
      oval(x, -21, 9, 9, red, 1.3);
      oval(x, -21, 4, 4, wall, 1);
      for (let i = 0; i < 4; i++)
        oval(x + 6.5 * cos((i * PI) / 2), -21 + 6.5 * sin((i * PI) / 2), 2, 2, white);
    }
    for (const s of slots) room(s);
    if (down) {
      rect(-9, -29, 18, 128, '#303247', 3, 1.3);
      rect(-11, -30, 22, 3, gold, 1, 1);
    }
    for (const f of [0, 1]) {
      const [a, b, y] = floors[f];
      rect(a - 5, y, b - a + 10, 4, trim, 1, 1);
      rect(a - 4, y, b - a + 8, 1.6, gold);
    }
    for (const x of [-7, 5]) rect(x, -131, 2.5, down ? 230 : 104, timber, 1, 1);
    for (let y = -124; y < (down ? 98 : -28); y += 8) rect(-7, y, 14, 2.5, accent, 1, 1);
    plant(left + 14, -30);
    plant(right - 45, -30, 0);
    if (night) {
      g.globalCompositeOperation = 'source-atop';
      rect(left - 6, -270, right - left + 12, 400, '#30256329');
      g.globalCompositeOperation = 'source-over';
    }
    for (const x of [left + 6, right - 22]) {
      stroke(outline, 1.6, x, -29, x, -60, x + (x < 0 ? 8 : -8), -60);
      const a = x + (x < 0 ? 8 : -8);
      rect(a - 3, -59, 6, 10, night ? '#ffdf82' : gold, 2, 1);
      rect(a - 4, -59, 8, 2, trim, 1, 1);
      if (night) glow(a, -54, 28, '#ffb439b0');
    }
    if (night)
      for (const s of slots)
        if (s.f < 0) {
          g.save();
          g.translate(s.x, 117);
          g.scale(1, 0.35);
          glow(0, 0, 49, KET_data.lights[s.type - 7] + '55');
          g.restore();
        }
    boat = c.canvas;
    const rc = surface(right - left + 16, 89, 1.5);
    rc.translate(0, -1);
    rc.scale(1, -0.43);
    rc.drawImage(boat, 0, -270, right - left + 16, 400);
    rc.setTransform(1, 0, 0, 1, 0, 0);
    rc.globalCompositeOperation = 'destination-in';
    begin(rc);
    rect(0, 0, rc.canvas.width, rc.canvas.height, gradient(0, rc.canvas.height, '#0009', '#0000'));
    if (down) {
      rc.globalCompositeOperation = 'destination-out';
      rc.drawImage(boat, 0, -270 * 1.5, rc.canvas.width, 600);
    }
    reflection = rc.canvas;
    dirty = false;
  }
  function resize() {
    recenter();
    W = innerWidth;
    H = innerHeight;
    dpr = Math.min(devicePixelRatio, 4 / 3);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    lastSky = undefined;
    camera();
    follow(0, true);
  }
  function camera() {
    night = model.night;
    document.body.classList.toggle('night', night);
    [, red, trim, wall, accent] = colors[model.color];
    if (lastSky !== night) {
      scenery(H * 2);
      lastSky = night;
    }
    dirty = true;
  }
  // Session zoom ratios are relative to the automatic framing for each context.
  const ratios = { walk: 1, room: 1, edit: 1, map: 1 };
  const pointers = new Map();
  let panX = 0,
    panY = 0,
    currentView = '',
    gesture = null;
  function recenter() {
    panX = panY = 0;
  }
  function framing() {
    if (extension) return extension.framing(W, H, inside);
    const short = H <= 510 && W > H,
      room = slots.find(s => s.id === inside);
    const key = mode !== 'Jelajah' ? 'edit' : overview ? 'map' : room ? 'room' : 'walk';
    const wide = key === 'edit' || key === 'map';
    const low = (draft || model.parts)[2] ? 125 : 30;
    const span = W - (short ? 230 : 14);
    const fit = Math.min(span / (right - left + 6), (H - (short ? 84 : 274)) / (270 + low), 3.2);
    const near = Math.min(span / 100, (H - (short ? 76 : 215)) / 90, 9);
    const walk = Math.min(near * 0.74, Math.max(fit * 1.24, Math.min(W / 158, H / 162, 4)));
    const base = wide ? fit : room ? near : walk;
    const x = wide ? (left + right) / 2 : room ? room.x : p.x;
    const y = wide ? (low - 265) / 2 : room ? room.y - 42 : p.y - 33;
    return {
      key,
      base,
      fit,
      x,
      y,
      ox: short ? W * 0.48 : W / 2,
      oy: short ? (H - 60) / 2 : H / 2 - (wide ? 56 : 48)
    };
  }
  function follow(dt, snap = false) {
    const { key, base, fit, x, y, ox, oy } = framing();
    if (!snap && gesture?.moved) return;
    if (currentView !== key) {
      currentView = key;
      recenter();
    }
    const zoom = clamp(base * ratios[key], fit, 10);
    const k = snap || calm ? 1 : 1 - Math.exp(-dt * (key === 'walk' ? 6.5 : 5));
    const tx = ox - x * zoom + panX,
      ty = oy - y * zoom + panY;
    z = (z ?? zoom) + (zoom - (z ?? zoom)) * k;
    shade += ((key === 'room' ? 0.58 : 0) - shade) * k;
    X = (X ?? tx) + (tx - (X ?? tx)) * k;
    Y = (Y ?? ty) + (ty - (Y ?? ty)) * k;
  }
  function adjust(factor, px, py, dx = 0, dy = 0) {
    const { key, base, fit, x, y, ox, oy } = framing();
    currentView = key;
    const target = clamp(z * factor, fit, 10);
    ratios[key] = target / base;
    const ax = px - ((px - dx - X) * target) / z,
      ay = py - ((py - dy - Y) * target) / z;
    const cx = clamp((ox - ax) / target, extension?.left() ?? left, right);
    const cy = clamp((oy - ay) / target, -240, extension ? 210 : (draft || model.parts)[2] ? 110 : 4);
    panX = (x - cx) * target;
    panY = (y - cy) * target;
    follow(0, true);
  }
  function resetView() {
    ratios[framing().key] = 1;
    recenter();
  }

  function render() {
    if (dirty) rebuild();
    begin(ctx);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const horizon = clamp(Y - 14 * z, 0.09 * H, 0.99 * H);
    g.drawImage(
      sky,
      0,
      Math.round((H * 1.08 - horizon) * dpr),
      canvas.width,
      canvas.height,
      0,
      0,
      canvas.width / dpr,
      canvas.height / dpr
    );
    g.translate(X, Y);
    g.scale(z, z);
    g.drawImage(boat, left - 8, -270, right - left + 16, 400);
    const w = right - left + 16;
    for (let i = 0; i < 12; i++) {
      if (Y + (i * 89 * z) / 12 > H) break;
      const h = reflection.height / 12;
      g.drawImage(
        reflection,
        0,
        i * h,
        reflection.width,
        h,
        left - 8 + (calm ? 0 : sin(i * 7 + time * 2) * (1 + i * 0.26)),
        (i * 89) / 12,
        w,
        89 / 12 + 0.2
      );
    }
    for (const s of slots) {
      if (!s.inner || !s.fade) continue;
      g.save();
      const x = s.x - bay / 2,
        y = s.y - height;
      g.globalAlpha = s.fade;
      g.drawImage(s.inner, x, y, bay, height + 2);
      if (s.f >= 0 && !model.parts[2]) {
        g.save();
        g.scale(1, -0.43);
        g.globalAlpha *= s.f ? 0.16 : 0.4;
        g.drawImage(s.inner, x, y, bay, height + 2);
        g.restore();
      }
      if (s.fade < 0.97) {
        g.globalAlpha = s.f < 0 ? 0 : 1 - s.fade;
        rect(s.x + 13, s.y - 48, 24, 47, outline, 3);
        rect(s.x + 13, s.y - 48, 24 * (1 - s.fade) ** 4, 47, timber, 1, 1);
      }
      g.restore();
    }
    stroke('#fff7d9aa', 1.6, left + 5, 0, right - 24, 0);
    if (!calm) {
      for (let i = 0; i < 6; i++) {
        const t = (time * 0.38 + i / 6) % 1;
        oval(
          -26 - 28 * t,
          -253 - t * 28 + 3 * sin(t * 7),
          3 + 9 * t,
          3 + 6 * t,
          'rgba(255,247,226,' + 0.52 * (1 - t) + ')'
        );
      }
    }
    if ((draft || model.parts)[2]) {
      for (let i = 0; i < 6; i++) {
        const x = -84 + i * 31 + (calm ? 0 : 3 * sin(time + i));
        stroke('#c4f7ea55', 0.72, x, 14 + (i % 3) * 18, x + 9, 13 + (i % 3) * 18, x + 15, 14 + (i % 3) * 18);
      }
    }
    for (const s of slots)
      if (s.f === -1 && (s.type === 7 || s.type === 10)) {
        g.save();
        g.translate(s.x, s.y);
        fish(s);
        g.restore();
      }
    extension?.draw(ctx, time, calm);
    const focus = slots.find(s => s.fade > 0.01);
    if (focus && shade > 0.01) {
      g.save();
      g.globalAlpha = shade;
      g.fillStyle = '#201c38';
      g.beginPath();
      g.rect(-X / z, -Y / z, W / z, H / z);
      g.roundRect(focus.x - 48, focus.y - 84, 96, 86, 3);
      g.fill('evenodd');
      g.restore();
    }
    const motion = pose();
    extension?.pose(motion);
    const img = sprite(motion);
    g.save();
    g.translate(p.x, p.y);
    g.scale(p.dir, 1);
    extension?.swimmer(g);
    g.drawImage(img, -40, -52, 80, 64);
    g.restore();
    if (p.y < 0 && !model.parts[2] && p.x > left) {
      g.save();
      g.globalAlpha = 0.18;
      g.scale(p.dir, -0.43);
      g.drawImage(img, p.x * p.dir - 40, p.y - 52, 80, 64);
      g.restore();
    }
    if (mode === 'Bangun')
      for (const s of slots) {
        if (!s.id) continue;
        const on = s.id === selection || s.id === swap;
        rect(s.x - 46, s.y - 82, 92, 80, on ? '#ffcb503d' : null, 4, on ? 3 : 1.4);
        if (on) {
          g.strokeStyle = '#ffdc72';
          g.stroke();
        }
        if (!s.type || on) {
          oval(s.x, s.y - 42, 12, 12, on ? gold : white, 1.4);
          stroke(outline, 2, s.x - 5, s.y - 42, s.x + 5, s.y - 42);
          stroke(outline, 2, s.x, s.y - 47, s.x, s.y - 37);
        }
      }
    if (draft) {
      for (const s of slots.filter(s => (menu === 2 ? s.f < 0 : s.id === 4 + menu))) {
        g.save();
        rect(s.x - 47, s.y - 84, 94, 85, '#ffe6a14a', 4);
        g.setLineDash([6, 4]);
        g.strokeStyle = '#fff6ad';
        g.lineWidth = 3;
        g.stroke();
        g.restore();
        path([s.x - 7, s.y - 99, s.x + 7, s.y - 99, s.x, s.y - 87], gold, 1.5);
      }
    }
    if (goal && mode === 'Jelajah') {
      const y = floors[goal.f][2] - 47;
      path([goal.x - 5, y - 6, goal.x + 5, y - 6, goal.x, y], gold, 1);
    }
  }
  function finishPreview(apply) {
    if (apply) model.parts = draft;
    draft = null;
    menu = -1;
    Object.assign(p, origin);
    origin = null;
    layout();
  }
  function changeMode(next) {
    if (next === mode && mode !== 'Jelajah') resetView();
    ratios.map = 1;
    recenter();
    overview = next === 'Jelajah' && mode === next && !overview;
    if (draft) finishPreview(false);
    mode = next;
    swap = selection = menu = -1;
    held = 0;
    if (mode !== 'Jelajah') {
      // Browsing tools only changes the view. Keep the baked hull and room tiles.
      action = goal = null;
      inside = -1;
      p.v = 0;
      p.y = floors[p.f][2];
      state('idle');
      for (const s of slots) s.fade = 0;
    }
  }
  function ui() {
    $('small').textContent = draft ? 'Pratinjau' : 'Halcyon Drift';
    $('#title').textContent = draft ? ['Haluan', 'Buritan', 'Palka'][menu] : 'Kettle';
    const nav = $('nav'),
      panel = $('section');
    nav.replaceChildren();
    panel.replaceChildren();
    hint.textContent = '';
    function button(name, fn, on = false, parent = panel, extra = '') {
      const b = document.createElement('button');
      b.innerHTML = extra + icon(name) + name;
      b.className = on ? 'on' : '';
      b.setAttribute('aria-pressed', on);
      b.onclick = e => {
        fn();
        ui();
        if (!e.detail) ($('section button') || $('nav button.on')).focus();
      };
      parent.append(b);
    }
    for (const name of ['Jelajah', 'Bangun', 'Tumbuh', 'Cat'])
      button(name, () => changeMode(name), name === mode, nav);
    const label = night ? 'Siang' : 'Malam';
    $('#light').innerHTML = icon(label) + label;
    if (mode === 'Bangun') {
      if (swap > 0)
        hint.textContent = swap >= 6 ? 'Pilih ruang palka kedua' : 'Pilih bingkai kedua di atas air';
      else if (selection > 0) {
        const hold = selection >= 6;
        for (const i of hold ? KET_data.hold : KET_data.modules)
          button(
            rooms[i],
            () => {
              model.types[selection] = i;
              layout();
            },
            model.types[selection] === i
          );
        button('Tukar', () => (swap = selection));
      } else hint.textContent = 'Ketuk bingkai untuk mengisi atau mengganti';
    }
    if (mode === 'Tumbuh') {
      if (menu < 0)
        growth.forEach((name, i) =>
          button(
            name,
            () => {
              origin = { x: p.x, f: p.f };
              menu = i;
              draft = model.parts.slice();
              draft[i] = draft[i] === 1 ? 2 : 1;
              layout();
            },
            !!model.parts[i]
          )
        );
      else {
        const choose = i => {
          draft[menu] = i;
          layout();
        };
        KET_data.options[menu].forEach((name, i) => button(name, () => choose(i + 1), draft[menu] === i + 1));
        if (model.parts[menu]) button('Lepas', () => choose(0), !draft[menu]);

        button('Batal', () => finishPreview(false));
        button(draft[menu] ? 'Pasang' : 'Lepas bagian', () => finishPreview(true), true);
      }
    }
    if (mode === 'Cat') {
      colors.forEach(([name, a, b], i) =>
        button(
          name,
          () => {
            model.color = i;
            camera();
          },
          i === model.color,
          panel,
          '<i><em style="background:' + a + '"></em><em style="background:' + b + '"></em></i>'
        )
      );
      button(
        'Atap',
        () => {
          model.roof ^= 1;
          dirty = true;
        },
        model.roof
      );
      button(
        'Cerobong',
        () => {
          model.stack ^= 1;
          dirty = true;
        },
        model.stack
      );
    }
  }
  $('#light').onclick = () => {
    model.night = !night;
    camera();
    ui();
  };
  function point() {
    const [a, b] = pointers.values();
    return b
      ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) }
      : { ...a, d: 1 };
  }
  canvas.onpointerdown = e => {
    if (e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesture = { ...point(), moved: pointers.size > 1 || !!gesture?.moved };
  };
  canvas.onpointermove = e => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const next = point(),
      dx = next.x - gesture.x,
      dy = next.y - gesture.y;
    if (!gesture.moved && Math.hypot(dx, dy) < 8) return;
    const factor = next.d / gesture.d;
    gesture = { ...next, moved: true };
    adjust(factor, next.x, next.y, dx, dy);
  };
  function release(e) {
    if (!pointers.delete(e.pointerId)) return;
    const tap =
      e.type === 'pointerup' &&
      !gesture.moved &&
      Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) < 8;
    gesture = pointers.size ? { ...point(), moved: true } : null;
    if (tap) choosePoint(e);
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release;
  canvas.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const delta = e.deltaY * (e.deltaMode ? 16 : 1);
      adjust(Math.exp(-clamp(delta * (e.ctrlKey ? 0.009 : 0.0018), -0.45, 0.45)), e.clientX, e.clientY);
    },
    { passive: false }
  );
  function choosePoint(e) {
    const x = (e.clientX - X) / z,
      y = (e.clientY - Y) / z;
    const s = slots.find(
      r => abs(r.x - x) <= Math.max(48, 22 / z) && abs(r.y - 42 - y) <= Math.max(45, 22 / z)
    );
    if (extension?.tap(x, y, s)) return;
    if (s) {
      visit(s);
      return;
    }
    if (mode === 'Jelajah') {
      const f = y > 3 && model.parts[2] ? -1 : y < -110 ? 1 : 0;
      go(x, f);
    }
  }
  window.onkeydown = e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === '+' || k === '=' || k === '-') {
      const { ox, oy } = framing();
      adjust(k === '-' ? 1 / 1.2 : 1.2, ox, oy);
      return;
    }
    if (k === '0') {
      resetView();
      return;
    }
    if (extension?.key(k, e)) return;
    if (k === 'm' && mode === 'Jelajah') {
      ratios.map = 1;
      recenter();
      overview = !overview;
      return;
    }
    if (k === 'escape') {
      if (draft) {
        finishPreview(false);
        ui();
        return;
      }
      if (swap > 0) swap = -1;
      else if (overview) overview = false;
      else if (inside >= 0) visit(slots.find(s => s.id === inside));
      else if (mode !== 'Jelajah') changeMode('Jelajah');
      ui();
    }
    if (mode === 'Bangun' && ['arrowleft', 'arrowright'].includes(k)) {
      const ids = slots
        .slice(1)
        .filter(s => swap < 0 || s.id >= 6 === swap >= 6)
        .map(s => s.id);
      const i = ids.indexOf(selection);
      selection = ids[(i < 0 ? 0 : i + (k === 'arrowleft' ? -1 : 1) + ids.length) % ids.length];
      ui();
      $('section button')?.focus();
      return;
    }
    if (mode === 'Bangun' && k === 'e' && selection < 0) {
      selection = 1;
      ui();
      return;
    }
    if (mode === 'Bangun' && k === 'e' && selection > 0) {
      visit(slots.find(s => s.id === selection));
      return;
    }
    if (mode !== 'Jelajah') return;
    if (k === 'arrowleft' || k === 'arrowright') {
      overview = false;
      recenter();
      held = k === 'arrowleft' ? -1 : 1;
      goal = inside < 0 ? null : { id: -1, f: p.f, x: slots.find(s => s.id === inside).x + 25 };
    }
    if (k === 'arrowup' || k === 'arrowdown') {
      const f = clamp(p.f + (k === 'arrowup' ? 1 : -1), model.parts[2] ? -1 : 0, 1);
      if (f !== p.f) go(0, f);
    }
    if (k === 'e')
      visit(slots.filter(s => s.f === p.f && s.type).sort((a, b) => abs(a.x - p.x) - abs(b.x - p.x))[0]);
  };
  window.onkeyup = e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') held = 0;
  };
  window.onblur = () => (held = 0);
  window.onresize = resize;
  function frame(now) {
    for (let t = Math.min(0.08, (now - previous) / 1000); t > 0; t -= 1 / 120) update(Math.min(t, 1 / 120));
    extension?.tick(Math.min(0.08, (now - previous) / 1000), time, inside);
    follow(Math.min(0.08, (now - previous) / 1000));
    previous = now;
    render();
    if (extension) extension.overlay(ctx, {W,H,X,Y,z,dpr,time,calm});
    else if (mode === 'Jelajah') {
      const name = overview
        ? 'Pilih tujuan · Jelajah untuk kembali'
        : inside >= 0
          ? model.types[inside] === 11
            ? 'Ruang selam · Pintu laut belum aktif'
            : rooms[model.types[inside]] + ' · Ketuk ruang untuk keluar'
          : goal
            ? ''
            : touch
              ? 'Cubit untuk zoom · Jelajah untuk peta'
              : 'Panah · E pintu · M peta · +/− zoom';
      if (hint.textContent !== name) hint.textContent = name;
    }
    requestAnimationFrame(frame);
  }
  layout();
  // Optional companion lab. The regular page keeps its original controller.
  if (typeof RAFT_create === 'function') {
    extension = RAFT_create({
      canvas, p, model, slots, floors, go, visit, face, camera, recenter, resetView,
      motion: () => ({goal, action, inside, held, calm}),
      stop: () => {goal = null; held = p.v = 0;},
      paint: {surface, begin, rect, oval, stroke, path, gradient, glow, pane, plant, icon, clamp}
    });
    extension.init();
  }
  resize();
  if (!extension) ui();
  requestAnimationFrame(frame);
  return {
    model,
    p,
    layout,
    camera,
    render,
    visit,
    update,
    follow,
    changeMode,
    view: () => ({ raft: extension?.world, slots, X, Y, z, inside, goal, overview, mode })
  };
})();
