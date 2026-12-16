'use strict';
// One Kettle. Boat-local frames, articulated walker and cached cutaways adapted from the two labs.
const kettle = ONE_KETTLE ? createKettle() : null;
function createKettle() {
  const canvas = cv;
  const colors = [
    ['Sunset', '#ca493f', '#157376', '#ffedc7', '#ffc367'],
    ['Bay', '#327677', '#454967', '#ffebc3', '#ed9061'],
    ['Plum', '#865576', '#495474', '#ffe2bd', '#f3b957']
  ];
  const lights = ['#61e4ef', '#fbb864', '#ffa28a', '#b5aaff', '#90f5be'];
  const bay = 96,
    height = 84,
    pitch = 90,
    lower = 98,
    deck = -28;
  let calm = CALM;
  const approach = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  const { sin, cos, PI, abs, sign } = Math;
  const cfg = {
    speed: 58,
    height: 54,
    sway: 0.55,
    lag: 0.75
  };
  const p = {
    x: 136,
    y: deck,
    f: 0,
    dir: 1,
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
  const lead = 1;
  function smooth(u) {
    u = clamp(u, 0, 1);
    return u * u * (3 - 2 * u);
  }

  // Joint targets are angles in radians. Preserve angular velocity through
  // reversals and contact so hands follow the shoulders with a small delay.
  const arms = [-1, 1].map(side => ({ side, upper: 0, lower: 0, du: 0, dl: 0 }));
  function advanceArms(dt) {
    const { state: s, phase, amount } = p;
    const stride = amount * (1 + 0.16 * (amount - abs(p.lag)));
    const swing = cos(phase + 0.94) * stride;
    for (const limb of arms) {
      const i = limb.side;
      let upper = 0.29 * amount + i * swing * (0.93 + 0.13 * sin(phase * 0.29) + i * 0.06);
      let lower = -1.03 * amount + i * 0.39 * stride * cos(phase + 0.69);
      if (calm || (s !== 'idle' && s !== 'walk')) {
        limb.upper = calm ? upper * 0.62 : 0;
        limb.lower = calm ? lower * 0.62 : 0;
        limb.du = limb.dl = 0;
        continue;
      }
      const k = 32;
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

  function strideLength(phase = p.phase) {
    return 13.6 + 0.9 * sin(phase * 0.31) + 0.42 * sin(phase * 0.74);
  }
  const restingArms = arms.map(l => ({ ...l }));
  function pose(actor = p, clock = time, limbs = arms) {
    const p = actor,
      time = clock,
      arms = limbs;
    const s = p.state,
      a = p.amount,
      t = p.t;
    const progress = length[s] ? sin(PI * clamp(t / length[s], 0, 1)) : 0;
    const sway = calm ? 0 : cfg.sway,
      lag = calm ? 0 : cfg.lag * p.lag * p.dir;
    const jog = a;
    const rhythm = sin(p.phase * 0.47);
    const energy = 1 + 0.12 * rhythm + 0.07 * sin(time * 2.3);
    const cycle = p.phase / (2 * PI);
    const push = cos(2 * p.phase - 1.35);
    const swing = cos(p.phase + 0.44);
    const armPower = jog * (0.92 + 0.12 * sin(time * 2.7) + 0.08 * rhythm + 0.18 * (jog - abs(p.lag)));
    const compression = 0.51 + 0.47 * push;
    const lean = (calm ? 0.035 : 0.115) * jog + sway * (0.028 * jog * rhythm + 0.08 * (jog - p.lag * p.dir));
    const climb = s === 'climb',
      swim = s === 'swim' || s === 'splash';
    const idle =
      s === 'idle' && arms.every(l => abs(l.upper) + abs(l.lower) < 0.005) && a < 0.005 && abs(lag) < 0.005 && !p.turn;
    const shake = s === 'shake' ? sin(t * 18) * progress : 0;
    const breathe = sin(time * 1.85) * (calm ? 0.1 : 0.22);
    return {
      idle,
      blink: time % 4.7 < 0.14,
      look: idle && t % 8 > 5.6 && t % 8 < 6.9,
      br: idle ? Math.round(breathe * 10) / 10 : breathe * (1 - a) - a * cos(p.phase) ** 2 * 0.34 * sway,
      feet: [foot(cycle + 0.5, strideLength(p.phase), energy), foot(cycle, strideLength(p.phase), energy)],
      sink: jog * (calm ? 0.28 : compression),
      hip: 0,
      pushOff: 0,
      arms,
      shoulder: swing * armPower,
      // A small nod on each step, so the head carries the rhythm of the walk.
      counter: calm ? 0 : -lean * 0.7 + 0.025 * jog * sin(time * 3.1) + 0.035 * jog * sin(2 * p.phase),
      // Stretch on the way up, squash while loading and landing, a soft bob while walking (1 = no change).
      stretch: calm ? 1 : clamp(1 + 0.018 * jog * cos(2 * p.phase), 0.9, 1.1),
      climbH: s === 'climb' ? -p.y : 0,
      jog,
      brace: 0,
      drive: 0,
      reachBack: 0.79,
      lead,
      drop: 0,
      tuck: 0,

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
      trail: lag,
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
        m.jog * foot.pitch + m.pushOff * (forward ? 0.03 : 0.26) + m.drive * (forward ? -0.21 * (1 - m.drop) : 0.69);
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
          i * (3.65 - 2.45 * m.jog - 3.1 * m.drive) - i * m.shoulder * 0.88 + (i === m.lead ? -1 : 1) * m.drive * 1.38,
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
      c.fillStyle = hairWash(c, hy, 4.7, hair, hairL);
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
        ell(c, 2.7, hy + 0.3, 0.82, 1.14);
        c.fill();
        c.fillStyle = '#fff';
        circ(c, 2.95, hy - 0.1, 0.39);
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
  let time = 0;
  const length = { door: 0.5, harvest: 0.8, water: 1 };
  const model = {
    parts: [0, 0, 0],
    types: [4, 1, 2, 6, 5, 3, 7, 8, 10],
    color: 0,
    roof: 0,
    stack: 0,
    night: false
  };

  let overview = true,
    slots,
    floors,
    left,
    right,
    mast,
    inside = -1,
    goal = null,
    action = null,
    held = 0;
  let W,
    H,
    z,
    X,
    Y,
    boat,
    dirty = true,
    builds = 0;
  // Stable IDs keep a room attached to its extension when the template changes.
  function layout() {
    // A template may remove the current room or the destination mid-route.
    goal = action = null;
    inside = -1;
    held = p.v = 0;
    state('idle');
    geometry();
    if (!model.parts[2] && p.f === -1) p.f = 0;
    p.y = floors[p.f][2];
    p.x = clamp(p.x, ...floors[p.f]);
    dirty = true;
  }
  // Preview and play share the exact same silhouette and floor bounds.
  function geometry() {
    const [side, rear, down] = model.parts;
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
      down && model.bay !== 7 && [-center, -1],
      down && model.bay !== 6 && [center, -1],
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
  }
  function go(x, f, id = -1, use = null) {
    overview = false;
    recenter();
    held = 0;
    goal = { x: clamp(x, ...floors[f]), f, id, use };
  }
  function visit(s) {
    if (!s) return;
    if (s.type === 1 && !S.leg.rest.upper) {
      go(s.x + 25, s.f, -1, () =>
        moored() ? openHarbor('tobi', '#rest-upper') : toast('Ask Tobi about the galley at Lantern Harbor.')
      );
      return;
    }
    go(s.x, s.f, inside !== s.id ? s.id : -1);
  }
  function update(dt) {
    time += dt;
    p.t += dt;
    p.turn = Math.max(0, p.turn - dt);
    if (action?.finish) {
      if (p.t >= length[p.state]) {
        const done = action.finish;
        action = null;
        state('idle');
        done();
      }
    } else if (action) {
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
    } else {
      const exit = inside >= 0 && (held || (goal && goal.id !== inside));
      const target = exit
        ? slots.find(s => s.id === inside).x + 25
        : goal
          ? goal.f !== p.f
            ? 0
            : goal.x + (goal.id >= 0 && inside < 0 ? 25 : 0)
          : null;
      const d = target === null ? held : sign(target - p.x);
      if (target !== null && abs(target - p.x) < 0.02) {
        p.x = target;
        p.v = 0;
        if (!exit && goal.f !== p.f) {
          action = { f: p.f * goal.f < 0 ? 0 : goal.f };
          AU.sfx('rungs');
          state('climb');
        } else if (exit || (goal.id >= 0 && inside < 0)) {
          face(-1);
          action = { id: exit ? -1 : goal.id };
          AU.sfx('door');
          state('door');
        } else {
          const use = goal.use;
          goal = null;
          state('idle');
          if (inside >= 0) S.kettle.room = inside;
          else S.kettle.room = -1;
          use?.();
        }
      } else {
        face(d);
        p.v = approach(p.v, d * cfg.speed, calm ? 40 : 17, dt);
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
  let g, red, trim, wall, accent, night, coastalInk;
  function paint(fill, w = 0, color = coastalInk || outline) {
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (w) {
      g.lineWidth = coastalInk && color === coastalInk ? w * 0.82 : w;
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
      night ? gradient(y, y + h, '#ffae44', '#fffac9') : gradient(y, y + h, '#59949e', '#b8ded1'),
      round,
      0.9
    );
    stroke('#fff8', 1.5, x + 3, y + h * 0.6, x + w * 0.36, y + 3);
    stroke(outline, 1, x + w / 2, y, x + w / 2, y + h, x + w / 2, y + h * 0.45, x, y + h * 0.45, x + w, y + h * 0.45);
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
    const light = lights[t - 7];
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
      for (let i = 0; i < 6; i++) stroke(white, 2, 0, -45, 12 * cos((i * PI) / 3), -45 + 12 * sin((i * PI) / 3));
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
    const caught = FISH.filter(f => S.fishLog[f.id]?.n).slice(0, 3);
    for (let i = 0; i < (s.type === 7 ? caught.length : 1); i++) {
      const u = (calm ? 0 : time * 0.54) + i * 2.1 + 0.7;
      const x = (s.type === 7 ? 21 : 14) * sin(u),
        y = -65 + i * 14 + 2 * cos(u * 2),
        d = cos(u) > 0 ? 1 : -1;
      if (s.type === 7) {
        drawFish(g, caught[i], x, y, 17, d, calm ? 0 : time + i);
        continue;
      }
      path([x - d * 4, y, x - d * 11, y - 4, x - d * 11, y + 4], gold, 0.8);
      oval(x, y, 7, 4, gold, 0.8);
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
    rect(
      -47,
      -84,
      94,
      84,
      inner ? '#b87552' : gradient(-84, 0, '#ab715f', wall, wall, night ? '#9a6864' : '#efd1a0'),
      2,
      1.6
    );
    rect(-46, -83, 92, 5, trim, 1, 1);
    if (!inner) {
      harborEaveShade(g, -46, -78, 92, 15, 0.44);
      for (let line = -63; line < -3; line += 8) stroke('#853c2d22', 0.6, -45, line, 45, line);
      stroke('#fff2b8', 1, -45, -78, 45, -78);
    }
    for (const x of [-46, 41]) rect(x, -80, 5, 22, timber, 1, 1);
    if (inner) {
      stroke(timber, 2, -41, -79, -25, -59, 25, -59, 41, -79);
      stroke(outline, 1, 0, -79, 0, -73);
      path([-8, -68, -4, -74, 4, -74, 8, -68], a, 1);
      oval(0, -67, 3, 2, white, 0.8);
      glow(0, -67, 14, '#ffe07b99');
    } else {
      for (let i = -1; i <= 1; i++) rect(i * 17 - 7, -76, 14, 7, night ? '#ffda79' : t === 2 ? '#80bdac' : a, 3, 0.9);
    }
    g.scale(4 / 3, 4 / 3);
    if (inner) {
      rect(-32, -47, 64, 45, gradient(-47, 0, '#a65842', '#d99560'), 1);
      const roomKey = wallKey[t];
      if (roomKey) wallpaper(g, S.walls[roomKey], -32, -47, 64, 45);
      pane(-13, -44, 26, 20);
    }
    furniture(t, a, inner, s);
    g.restore();
  }
  function furniture(t, a, inner, slot) {
    if (!inner) {
      const siding =
        slot.f === 0 && t !== 2
          ? gradient(-51, 0, '#1d3c50', trim, trim, '#286073')
          : gradient(-51, 0, '#aa705d', wall, wall, night ? '#d18e63' : '#efcc96');
      rect(-35, -51, 70, 51, siding, 2, 1.2);
    }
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

      if (t === 3) {
        rect(-33, -10, 66, 9, accent, 4, 1);
        oval(-21, -12, 9, 3, white, 1);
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
      for (let i = 0; i < 8; i++) stroke(trim, 2, -13, -24, -13 + 12 * cos((i * PI) / 4), -24 + 12 * sin((i * PI) / 4));
      oval(-13, -24, 6, 6, night ? '#ffdc7a' : wall, 1);
    } else {
      pane(-27, -35, 29, 21, t === 4 ? 9 : 3);
      if (t === 1) {
        if (slot.f !== 1 || slot.id === 0)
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
  // The same local anchors drive artwork, tapping and the keyboard list.
  const beds = Array.from({ length: 6 }, (_, i) => ({ x: ((i % 3) - 1) * 18 - 9, y: i < 3 ? -46 : -20 }));
  const piles = [
    [-25, -14],
    [-23, -34],
    [12, -13],
    [29, -55],
    [22, -38]
  ];
  function fixtures(s) {
    const targets = [];
    function add(x, y, label, run) {
      targets.push({ x, y, label, run });
    }
    if (s.type === 2) {
      beds.forEach(({ x, y }, i) => {
        const cell = S.gd.pots[i];
        const label = cellInfo(cell)[0];
        add(x, y, label + ' · Bed ' + (i + 1), () => {
          if (cellInfo(cell)[0] !== label) return;
          if (label === 'Empty' || label === 'Out of season') return openGarden(false, 'pots');
          const finish = () => {
            if (cellInfo(cell)[0] !== label) return;
            const result = plotTap('pots', i);
            if (result) toast(result);
            save();
          };
          if (!calm && (label === 'Water' || label === 'Harvest')) {
            state(label.toLowerCase());
            action = { finish };
          } else finish();
        });
      });
      add(31, -32, 'Garden', () => openGarden(false, 'pots'));
    }
    if (s.type === 6 && S.twins.shownFish && !S.twins.searched) add(12, -22, 'Look by bench', findBasSticker);
    if (s.type === 7) add(0, -42, 'Fish collection', () => openLog('fish'));
    if (s.type === 8) {
      add(-22, -36, 'Materials', () => openBag('items'));
      add(22, -36, 'Ready to craft', () => openStorage());
    }
    if ([4, 5, 10].includes(s.type)) {
      add(-25, -12, 'Sleep', openSleep);
      add(21, -17, S.kettle.wake === s.type ? 'Wake here ✓' : 'Wake here', () => {
        S.kettle.wake = s.type;
        save();
        toast('Morning bed · ' + KETTLE_ROOMS[s.type]);
      });
    }
    if (s.type === 3) add(0, -20, 'Care for pets', () => openLog('pets'));
    if (s.type === 0) {
      add(18, -30, 'Cast', startDive);
      add(-18, -24, 'Fish collection', () => openLog('fish'));
    }
    if (s.type === 6 && S.leg.rest.petCorner) add(23, -15, 'Pet Corner', () => openLog('pets'));
    if (s.type === 6) add(-23, -37, 'Craft', openCraft);
    if (s.type === 1) add(-25, -16, 'Cook', openCook);
    for (const i of S.leg.clutter) {
      if (s.type !== ([0, 4].includes(i) ? 6 : 4)) continue;
      add(...piles[i], 'Clear · ' + ['Crate', 'Dust', 'Box', 'Web', 'Net'][i], () => clearClutter(i));
    }
    if (wallKey[s.type]) add(0, -69, 'Decorate', () => decorateRoom(s));
    return targets;
  }
  function useFixture(s, q) {
    const side = q.x < 0 ? 1 : -1;
    const stand = clamp(q.x + side * 14, -37, 37);
    go(s.x + stand, s.f, s.id, () => {
      face(-side);
      q.run();
    });
  }
  function roomMenu(s) {
    const list = fixtures(s);
    panel(
      'In this room',
      list.map((q, i) => `<button class="btn big" data-use="${i}">${esc(q.label)}</button>`).join('') +
        '<button class="btn alt" data-exit>Leave room</button>'
    );
    pB.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      closePanel();
      if (b.hasAttribute('data-exit')) visit(s);
      else useFixture(s, list[+b.dataset.use]);
    };
  }
  const wallKey = { 4: 'bed', 6: 'living', 1: 'upper' };
  const anchors = {
    b_small: [25, -6],
    b_wall: [-25, -53],
    u_wall: [-28, -53],
    u_small: [20, -5],
    u_plant: [34, -5],
    l_rug: [0, -5],
    l_big: [-22, -4],
    l_small: [20, -5],
    l_wall1: [-21, -52],
    l_wall2: [21, -52],
    l_plant: [34, -5]
  };
  function decorateRoom(s) {
    const key = wallKey[s.type];
    const list = SLOTS.filter(q => q.room === key);
    panel(
      'Decorate',
      list
        .map(
          q =>
            `<button class="btn big" data-spot="${q.id}">${esc(q.type)} · ${esc(FURN[S.placed[q.id]]?.name || 'Empty')}</button>`
        )
        .join('') + '<button class="btn alt" data-wall>Wallpaper</button>'
    );
    pB.onclick = e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.hasAttribute('data-wall')) openWalls(key);
      else openSlot(list.find(q => q.id === b.dataset.spot));
    };
  }
  function details(s, inner, furnished = false) {
    if (inner && s.type === 3) petsAboard().forEach((animal, i) => drawPetBody(g, -26 + i * 24, -5, animal.type));
    if (inner && wallKey[s.type] && !furnished) {
      for (const slot of SLOTS) {
        const id = S.placed[slot.id];
        if (!id || slot.room !== wallKey[s.type]) continue;
        const [x, y] = anchors[slot.id];
        g.save();
        g.translate(x, y);
        g.scale(0.75, 0.75);
        drawFurn(g, id, 0, 0, palette(S.time));
        g.restore();
      }
    }
    if (s.type === 1 && !S.leg.rest.upper) {
      for (const y of [-42, -19]) {
        stroke(outline, 9, 9, y, 44, y - 6);
        stroke('#b38159', 7, 9, y, 44, y - 6);
        for (const x of [13, 40]) oval(x, y - (x - 9) * 0.17, 1, 1, outline);
      }
      rect(-39, -53, 45, 36, '#4d394899', 3);
    }
    if (s.type === 2) {
      if (inner) {
        rect(-39, -64, 60, 54, trim, 4, 1);
        for (let i = 0; i < 3; i++) {
          const x = -37 + 19.4 * i;
          const cloudy = [S.gd.pots[i], S.gd.pots[i + 3]].some(q => q.st === 'dead');
          rect(
            x,
            -62,
            17.5,
            50,
            cloudy ? '#9cae9f' : gradient(-62, -12, night ? '#454574' : '#88c5c8', night ? '#73729a' : '#f9e8b4'),
            2
          );
          stroke('#fff8dc77', 1.2, x + 2, -47, x + 13, -60);
          if (!cloudy) stroke('#fffbe477', 2, x + 4, -43, x + 15, -56);
        }
        for (const y of [-41, -15]) {
          rect(-37, y, 56, 5, timber, 1, 1);
          rect(-37, y, 56, 1, accent);
          if (S.leg.rest.coil) stroke('#91e1ec', 1.8, -36, y + 3, 18, y + 3);
        }
        beds.forEach(({ x, y }, i) => {
          rect(x - 8, y - 1, 16, 6, '#bb654b', 2, 0.8);
          drawPlot(g, S.gd.pots[i], x, y - 1);
        });
        rect(24, -45, 14, 24, trim, 2, 1);
        rect(26, -42, 10, 15, white, 1);
        for (let y = -38; y < -27; y += 4) stroke(timber, 1, 28, y, 34, y);
        if (!S.kettle.vent) rect(-40, -62, 80, 50, '#bcb39d55', 4);
      } else {
        rect(-38, -56, 44, 40, '#407d79', 3, 1);
        for (let i = 0; i < 3; i++) {
          const pair = [S.gd.pots[i], S.gd.pots[i + 3]];
          const x = -37 + i * 14;
          rect(x, -54, 13, 36, pair.some(q => q.st === 'dead') ? '#a3a393' : '#b4e5dc', 2);
          stroke('#fff6d66e', 2, x + 2, -37, x + 10, -49);
          if (pair.some(q => q.st === 'crop')) plant(x + 7, -20, 0);
        }
      }
    }
    if (
      !inner &&
      ((s.type === 4 && S.leg.clutter.some(i => i !== 0 && i !== 4)) ||
        (s.type === 6 && S.leg.clutter.some(i => i === 0 || i === 4)))
    )
      rect(-39, -52, 45, 37, '#81644455', 3);
    if (!inner) return;
    for (const i of S.leg.clutter) {
      if (s.type !== ([0, 4].includes(i) ? 6 : 4)) continue;
      const [x, y] = piles[i];
      if (i === 0 || i === 2) {
        rect(x - 9, y - 8, 18, 16, '#aa6c44', 1, 1.3);
        stroke(gold, 2, x - 7, y - 6, x + 7, y + 6);
        stroke(gold, 2, x - 7, y + 6, x + 7, y - 6);
      } else if (i === 1) {
        for (let j = 0; j < 5; j++) oval(x - 6 + j * 3, y + (j % 2) * 3, 5, 4, '#dbbf99bb');
      } else {
        for (let j = -9; j <= 9; j += 4.5) {
          stroke(i === 3 ? '#fff2d2' : '#d1c0a4', 1, x + j, y - 10, x + j * 0.65, y + 10);
          stroke(i === 3 ? '#fff2d2' : '#d1c0a4', 1, x - 9, y + j, x, y + j + 2, x + 9, y + j);
        }
      }
      path(
        [x, y - 18, x + 2, y - 14, x + 5, y - 13, x + 2, y - 12, x, y - 8, x - 2, y - 12, x - 5, y - 13, x - 2, y - 14],
        white,
        0.5
      );
    }
  }
  // Master-space rectangles (not device pixels). A room's purpose travels with
  // its illustration. Geometry, door and ladder targets remain boat-local.
  const sheets =
    STY.tex && new URLSearchParams(location.search).get('paint') !== '0'
      ? ['rooms', 'ends', 'deck', 'hold'].map(key => {
          const img = new Image();
          img.decoding = 'async';
          img.src = 'art/kettle-' + key + '.webp';
          return img;
        })
      : null;
  const walls = [
    [1, 10, 181, 605, 389],
    [0, 652, 172, 580, 400],
    [0, 22, 696, 584, 410],
    [1, 636, 181, 607, 389],
    [0, 21, 172, 585, 400],
    [1, 10, 750, 606, 398],
    [0, 647, 696, 586, 410]
  ];
  const submerged = {
    7: [3, 10, 118, 705, 483],
    8: [3, 734, 118, 705, 483],
    10: [3, 1455, 118, 705, 483]
  };
  const boarded = [1, 636, 750, 607, 398];
  const deckArt = {
    roof: [2, 54, 495, 760, 370],
    ladder: [2, 910, 392, 150, 485],
    flag: [2, 1188, 525, 500, 236]
  };
  let illustrated = false;
  function stamp([sheet, x, y, w, h], dx, dy, dw, dh) {
    const img = sheets[sheet],
      unit = img.naturalWidth / [1254, 1254, 1774, 2171][sheet];
    // Filter stamps only during a rebuild. Keep the moving scene free of filters.
    g.save();
    g.filter = 'saturate(70%) contrast(89%) brightness(105%)';
    g.drawImage(img, x * unit, y * unit, w * unit, h * unit, dx, dy, dw, dh);
    g.restore();
  }
  // Parts share the room's floor origin. Keep the doorway at the cutaway's
  // actual bounds so switching to the interior never slides the threshold.
  // Stain and scuffs stay fixed when the boat cache is refreshed.
  function wornTimber(x, y, w, h, vertical, seed) {
    const r = rng(seed);
    g.save();
    g.translate(x, y);
    if (vertical) {
      g.translate(w, 0);
      g.rotate(PI / 2);
      [w, h] = [h, w];
    }
    g.beginPath();
    g.rect(0, 0, w, h);
    g.clip();
    for (let i = 0; i < (w * h) / 11; i++) {
      const u = r() * w - 3,
        v = r() * h,
        l = 2 + r() * 9;
      stroke(i % 3 ? '#52271b23' : '#ffdc9238', 0.25 + r() * 0.55, u, v, u + l * 0.55, v + r() * 0.8 - 0.4, u + l, v);
    }
    g.restore();
  }
  const coastalFinish = {
    plaster: '#e8d5aa',
    oak: '#895d3d',
    shade: '#503b2d',
    tile: '#b85e48',
    beam: '#347775',
    glass: '#465251',
    lamp: '#ffd582'
  };
  // Upper-left sunlight. Leave the side posts and painted floor band exposed.
  function plasterBay() {
    const m = coastalFinish;
    rect(-42, -83, 84, 73, gradient(-83, -10, '#b09b7f', m.plaster, '#f3dfb6'));
    for (const x of [-35, -19, -3, 13, 29]) {
      stroke('#805f4536', 0.65, x, -72, x, -10);
      stroke('#fff4d652', 0.6, x + 1, -71, x + 1, -10);
    }
    path([-42, -74, 42, -74, 42, -66, -38, -69, -39, -10, -42, -10], m.shade + '66');
    rect(-46, -83, 92, 10, gradient(-83, -73, model.color ? trim : m.beam, '#25484a'), 0.6, 0.9);
    stroke('#91bca1', 0.9, -45, -82, 44, -82);
    stroke(m.shade, 1.6, -45, -73, 45, -73);
    stroke(m.oak, 1, -44, -72, 44, -72);
    wornTimber(-45, -82, 90, 8, false, 16);
    // Plaster ends at the existing sill plate.
    stroke('#f8e4ae', 1, -41, -11, 40, -11);
  }
  function coastalFrame(cabin) {
    rect(-47, -85, 94, 84, timber, 1, 1.3);
    drawHarborMaterial(
      g,
      'planks',
      { x: -44, y: -82, w: 88, h: 77 },
      { seed: 731, wear: 0.17, tint: '#f6d9a4', palette: palette(750) }
    );
    rect(-44, -82, 88, 16, gradient(-82, -66, '#59372c70', '#8b503100'));
    // Upper-left light leaves a narrow shadow beside the jamb and below the cornice.
    path([-43, -71, 42, -71, 42, -68, -37, -65, -39, -9, -43, -9], '#75463635');
    for (const x of [-47, 42]) {
      rect(x, -84, 5, 81, gradient(-84, -4, '#70402f', '#bf8456', '#82452e'), 1, 0.9);
      wornTimber(x, -83, 5, 76, true, 72 + x);
      stroke('#ffdca3', 0.7, x + 1, -78, x + 1, -7);
      for (const y of [-67, -13]) oval(x + 2.5, y, 0.75, 0.75, '#523729');
    }
    rect(-47, -9, 94, 6, trim, 1, 0.9);
    rect(-47, -9, 94, 1.4, accent);
    rect(-46, -8, 92, 5, gradient(-8, -3, '#53927e40', '#15444e88'));
    stroke('#ffedaf', 0.8, -44, -9, 43, -9);
    rect(-46, -74, 92, 3, gradient(-74, -71, '#e6ad71', '#835035'), 0.7, 0.6);
    wornTimber(-45, -74, 90, 3, false, 16);
    for (const x of [-14, 0, 14]) rect(x - 6, -81, 12, 5, cabin ? trim : model.color ? red : '#bd6046', 2, 0.75);
  }
  function brassDoor(x, seaGlass) {
    path([x - 14, -52, x + 14, -52, x + 17, -47, x + 17, -5, x + 13, -4], '#46312b65');
    stroke('#ffefb6', 1.1, x - 15, -8, x - 15, -49, x - 12, -52, x + 13, -52);
    rect(x - 11, -50, 28, 47, '#57332f55', 4);
    rect(x - 15, -52, 30, 50, '#da9d61', 4, 0.75);
    rect(x - 14, -51, 29, 49, '#563e32', 3, 1);
    rect(
      x - 12,
      -48,
      24,
      47,
      seaGlass
        ? gradient(-48, -1, '#244e48', '#509987', '#265450')
        : gradient(-48, -1, '#684332', '#a66c42', '#744535'),
      2,
      0.85
    );
    for (const dx of [-6, 0, 6]) {
      stroke('#663a2f88', 0.65, x + dx, -47, x + dx, -4);
      stroke('#ffce8377', 0.5, x + dx + 0.8, -46, x + dx + 0.8, -5);
    }
    g.save();
    g.globalAlpha *= 0.68;
    wornTimber(x - 11, -47, 22, 43, true, 998);
    g.restore();
    rect(x - 12, -48, 24, 7, gradient(-48, -41, '#44272a80', '#552a1100'), 2);
    oval(x + 0.8, -35, 9.5, 9.5, '#48272188');
    oval(x, -36, 9, 9, gradient(-45, -27, '#fff2bb', '#df9d43', '#995332', '#f3bd5f'), 0.8);
    for (let i = 0; i < 8; i++) oval(x + 8 * cos((i * PI) / 4), -36 + 8 * sin((i * PI) / 4), 0.46, 0.46, '#754324');
    oval(x, -36, 7, 7, gradient(-43, -29, '#274445', night ? '#ffcc70' : '#92bcaf'), 0.9);
    stroke('#634737', 1.3, x - 7, -36, x + 7, -36);
    stroke('#634737', 1.3, x, -43, x, -29);
    stroke('#fff6cb', 0.8, x - 5, -38, x - 2, -41);
    for (const y of [-23, -8]) rect(x + 8, y, 5, 2, gold, 0.5, 0.6);
    oval(x - 8, -19, 2, 2, gold, 0.9);
    oval(x - 8.5, -19.6, 0.7, 0.7, white);
  }
  function kitchenCopper() {
    // Nest the pans at different heights. The hooks meet the cornice.
    for (const [x, y, r] of [
      [27, -58, 4.2],
      [36, -60, 3.2]
    ]) {
      stroke('#65412b', 1.25, x, -71, x, y);
      oval(x, -69, 1, 1, gold, 0.45);
      oval(x + 1, y + 1, r, r, '#522d2744');
      oval(x, y, r, r, gradient(y - r, y + r, '#ffd390', '#b46138', '#81402d'), 0.65);
      oval(x - 0.8, y - 1, r * 0.56, r * 0.45, '#ffe19882');
    }
  }
  function galleyWindow(locked) {
    rect(-37, -51, 46, 40, '#67392737', 2);
    path([-41, -16, 8, -16, 12, -11, -36, -12], '#703d304d');
    rect(-39, -55, 46, 40, timber, 2, 1);
    rect(-37, -53, 42, 34, gradient(-53, -19, '#253c41', night && !locked ? '#ffd584' : '#89a99f'), 1, 1);
    rect(-37, -50, 42, 17, gradient(-50, -33, '#263437bb', '#27363900'));
    rect(-37, -48, 2, 28, '#24353488');
    stroke('#f8d88e', 0.85, 5, -45, 5, -21, -36, -21);
    path([-34, -21, -19, -43, -12, -43, -27, -21], '#e9f6e32b');
    path([-11, -21, 3, -42, 5, -42, -7, -21], '#fff4bc33');
    for (const x of [-24, -8]) rect(x, -51, 2, 32, '#865839', 0.5, 0.6);
    stroke('#4d3e32', 1.7, -37, -35, 5, -35);
    stroke('#d8ac69', 0.55, -37, -34, 5, -34);
    stroke('#fff2c67a', 1.6, -35, -30, -29, -40);
    if (!locked) {
      // Two copper saucepans sit behind the sill.
      for (const [x, y] of [
        [-29, -27],
        [-12, -30]
      ]) {
        rect(x - 2, y - 3, 4, 3, timber, 1, 0.6);
        rect(x - 8, y + 2, 16, 2, timber, 1, 0.65);
        rect(x - 6, y, 12, -18 - y, gradient(y, -18, '#f1b477', '#97503d'), 2, 0.8);
        rect(x - 7, y, 14, 2, accent, 1, 0.7);
        stroke('#ffe3a7', 1, x - 4, y + 3, x - 4, -21);
      }
    }
    rect(-41, -20, 49, 4, '#bd6343', 1, 0.9);
    stroke(white, 0.65, -39, -19, 6, -19);
  }
  const awnings = {
    coral: ['#9e4134', '#dd7c59', '#b9503d'],
    sage: ['#305753', '#79a996', '#427970']
  };
  function galleyCanopy(colors) {
    for (let i = 0; i < 7; i++) oval(-34 + i * 7, -40, 3.8, 4, '#271f2a4a');
    rect(-39, -59, 50, 23, gradient(-59, -36, '#3924389e', '#35263573', '#39243800'), 3);
    for (let i = 0; i < 7; i++) {
      const x = -41 + i * 7;
      const cloth = i % 2 ? ['#dbac7c', '#fff2cd', '#efd3a0'] : colors;
      g.beginPath();
      g.moveTo(x + 2, -61);
      g.lineTo(x + 9, -61);
      g.lineTo(x + 7, -46);
      g.bezierCurveTo(x + 7, -40, x, -40, x, -46);
      g.closePath();
      paint(gradient(-61, -42, ...cloth), 0.5, '#714430');
      stroke('#ffeac395', 0.55, x + 2.6, -59, x + 1.1, -49);
      stroke('#783a2266', 0.7, x + 8.2, -59, x + 6.5, -48);
      stroke('#fff5c969', 0.8, x + 0.4, -48, x + 6.6, -48);
    }
    rect(-40, -63, 51, 3, timber, 1, 0.8);
    stroke('#ffdc91', 0.75, -39, -62, 9, -62);
    path([-39, -60, 10, -60, 8, -49, -41, -49], gradient(-60, -49, '#ffd88e14', '#fff1bb45'));
    stroke('#973e253d', 0.7, -41, -48, 8, -48);
  }
  function cabinWindow(s) {
    // A high arch, drawn in the same bay as the galley's square sash.
    function arch(inset, fill) {
      const l = -39 + inset,
        r = 7 - inset;
      g.beginPath();
      g.moveTo(l, -19);
      g.lineTo(l, -42);
      g.bezierCurveTo(l, -68 + inset, r, -68 + inset, r, -42);
      g.lineTo(r, -19);
      g.closePath();
      paint(fill, 0.85);
    }
    arch(0, gradient(-62, -19, '#b57746', '#8e5435', '#774732'));
    arch(2, gradient(-60, -19, '#263f41', night ? '#ffbb68' : '#79aaa6', '#ffdda4'));
    g.save();
    g.clip();
    rect(-38, -62, 44, 20, gradient(-62, -42, '#20312cd9', '#3f392300'));
    path([-36, -23, -13, -61, -6, -61, -30, -23], '#ffffff40');
    for (const side of [-1, 1]) {
      g.save();
      g.translate(-16, 0);
      g.scale(side, 1);
      g.beginPath();
      g.moveTo(5, -64);
      g.quadraticCurveTo(9, -41, 17, -34);
      g.lineTo(12, -20);
      g.lineTo(23, -20);
      g.lineTo(23, -64);
      g.closePath();
      paint(gradient(-60, -20, '#d39f6b', '#fff3cc', '#cf9769'), 0.5);
      stroke('#a16c4266', 0.85, 12, -56, 19, -35, 16, -25);
      stroke('#b45539', 2, 16, -34, 22, -33);
      g.restore();
    }
    for (const x of [-24, -10]) rect(x, -62, 2, 41, '#81512e', 0, 0.55);
    rect(-39, -44, 46, 2, '#9c603c', 0, 0.7);
    stroke('#fedb9a', 0.6, -36, -43, 6, -43);
    g.restore();
    details(s, false);
    path([-38, -17, 5, -17, 10, -10, -32, -11], '#66372055');
    rect(-40, -21, 48, 5, timber, 1, 0.85);
    rect(-37, -19, 42, 6, trim, 1, 0.8);
    windowBox(g, -16, -16, 47, night);
  }
  // Reuse the six real beds, in the same order as the interior. Mount each
  // miniature behind the glass so the sill never obscures a door or a ladder.
  function greenhouseWindow() {
    rect(-38, -57, 48, 46, '#51342552', 6);
    rect(-40, -60, 48, 45, trim, 5, 1.1);
    rect(-38, -58, 44, 41, gradient(-58, -17, night ? '#345062' : '#355b58', night ? '#fcd585' : '#c0d9b1'), 4, 1);
    for (const y of [-39, -19]) {
      rect(-38, y, 44, 3, timber, 0.7, 0.7);
      stroke(S.leg.rest.coil ? '#97e1e9' : '#f4c58a', 1, -37, y + 0.5, 5, y + 0.5);
    }
    beds.forEach(({ x, y }, i) => {
      g.save();
      g.translate(-16 + (x + 9) * 0.78, y < -30 ? -42 : -22);
      g.scale(0.78, 0.78);
      path([-7, 0, 7, 0, 5, 4, -5, 4], '#bd683d', 0.75);
      drawPlot(g, S.gd.pots[i], 0, 0);
      g.restore();
    });
    for (const x of [-23, -9]) {
      rect(x - 1, -58, 2, 40, trim, 0.5, 0.5);
      stroke('#e8e4ae', 0.45, x - 0.6, -57, x - 0.6, -20);
    }
    for (const x of [-36, -22, -8]) {
      path([x, -29, x + 10, -53, x + 12, -53, x + 3, -29], '#fffcde32');
      stroke('#f8f7d8aa', 0.7, x, -41, x + 6, -55);
    }
    path([-41, -57, -36, -64, 4, -64, 9, -57], gradient(-64, -57, '#517b70', '#b8d6ba'), 0.9);
    for (let i = 0; i <= 3; i++) stroke(trim, 1, -36 + 13.3 * i, -64, -41 + 16.6 * i, -57);
    rect(-41, -58, 50, 2, trim, 0.5, 0.7);
    rect(-41, -17, 50, 3, timber, 1, 0.75);
    stroke('#ffe0a6', 0.8, -40, -16, 8, -16);
  }
  function workshopWindow(s) {
    rect(-38, -56, 48, 45, '#50362666', 6);
    rect(-40, -59, 48, 44, timber, 6, 1);
    rect(-38, -57, 44, 40, gradient(-57, -17, '#244c46', trim, '#57876a'), 5, 1);
    stroke('#f3c784', 0.7, -35, -18, 3, -18);
    g.save();
    g.translate(-16, -37);
    oval(1, 2, 17, 17, '#25363785');
    for (let i = 0; i < 12; i++) {
      rect(-2.6, -17, 5.2, 5, gold, 0.7, 0.7);
      g.rotate(PI / 6);
    }
    oval(0, 0, 14, 14, gradient(-14, 14, '#fff2b6', '#d99842', '#b16330'), 1);
    oval(0, 0, 11, 11, night ? '#f4af57' : '#284f4d', 0.9);
    for (let i = 0; i < 4; i++) {
      stroke('#704828', 2.6, 0, -11, 0, 11);
      stroke('#eab359', 1.5, 0, -11, 0, 11);
      g.rotate(PI / 4);
    }
    oval(0, 0, 6, 6, gold, 0.8);
    oval(0, 0, 4.5, 4.5, night ? '#fff4a2' : '#ffeabd', 0.6);
    g.restore();
    details(s, false);
  }
  function extensionWindow(type) {
    if (type === 0) {
      // A sheltered fishing porch with a low rail and a rod.
      rect(-39, -61, 45, 46, gradient(-61, -15, '#335053', '#869d8a', '#d3b67d'), 3, 1);
      for (let x = -36; x < 6; x += 8) rect(x, -30, 2, 16, timber, 1, 0.5);
      rect(-40, -31, 48, 3, accent, 1, 0.9);
      stroke('#57372a', 1.7, -35, -17, -8, -55);
      stroke('#f3deab', 0.6, -8, -55, -5, -35);
      oval(-5, -36, 1.5, 2, red, 0.5);
      plant(-12, -14);
    } else if (type === 3) {
      path([-36, -17, -36, -45, -17, -59, 3, -45, 3, -17], '#c8905d', 1);
      stroke('#673b2a', 5, -39, -44, -17, -60, 6, -44);
      stroke(red, 3, -39, -44, -17, -60, 6, -44);
      rect(-29, -43, 24, 27, '#57382c', 10, 0.85);
      oval(-17, -19, 14, 4, red, 0.8);
      oval(-17, -21, 10, 2.5, white);
      emblem(3, -17, -50);
    } else {
      pane(-36, -54, 40, 32, 7);
      for (const x of [-37, 0]) rect(x, -56, 5, 36, '#8c6876', 1, 0.65);
      windowBox(g, -16, -16, 46, night);
    }
  }
  function roomSign(type) {
    for (const x of [25, 36]) stroke('#744331', 0.85, x, -72, x, -65);
    rect(21, -65, 21, 12, '#4b372e55', 2);
    rect(20, -67, 21, 12, gradient(-67, -55, '#fff1cc', '#e9bf82'), 2, 0.85);
    emblem(type, 30.5, -61);
  }
  function coastalRoom(s) {
    const cabin = s.type === 4,
      galley = s.type === 1,
      locked = galley && !S.leg.rest.upper;
    coastalInk = '#583b29';
    coastalFrame(!galley);
    if (cabin && window.harborStudy) plasterBay();
    if (cabin) cabinWindow(s);
    else if (galley) galleyWindow(locked);
    else if (s.type === 2) greenhouseWindow();
    else if (s.type === 6) workshopWindow(s);
    else extensionWindow(s.type);
    if (!cabin && !galley && s.type !== 0) roomSign(s.type);
    brassDoor(25, cabin && window.harborStudy?.seaGlass);
    if (galley) {
      if (locked) details(s, false);
      else {
        kitchenCopper();
        galleyCanopy(awnings[window.harborStudy?.canopy] || awnings.coral);
      }
    }
    // The brass bracket stays on the wall when the canopy comes down.
    stroke('#774836', 1.2, 15, -59, 15, -65, 17, -67, 19, -65, 19, -62);
    path([11, -58, 15, -61, 19, -58, 17, -51, 13, -51], gradient(-60, -51, gold, white, '#eca24e'), 0.85);
    stroke('#ab7040', 0.65, 14, -58, 14, -51);
    rect(11, -59, 8, 1.6, gold, 0.5, 0.75);
    oval(15, -50.5, 2, 1.2, gold, 0.7);
    // A warm key from the upper left, cool bounce below the sill.
    rect(-42, -71, 84, 10, gradient(-71, -61, '#4e372e45', '#59372500'));
    const bounce = g.createLinearGradient(-42, -35, 42, -35);
    bounce.addColorStop(0, '#fff5ac14');
    bounce.addColorStop(0.73, '#ffca6d04');
    bounce.addColorStop(1, '#4a454c25');
    rect(-42, -70, 84, 61, bounce);
    coastalInk = null;
    speck(g, -46, -83, 92, 79, 380, 'D', 0.12, 91);
    speck(g, -46, -83, 92, 79, 320, 'L', 0.13, 48);
    glow(15, -55, 11, '#ffcf6d80');
    if (night) {
      rect(-47, -84, 94, 81, '#17295b55');
      glow(15, -54, 20, '#ffba45aa');
      if (!locked) glow(-12, -36, 25, '#ffba4555');
    }
  }
  function cabinGable() {
    // The triangular soffit casts its own shadow. Its clock stays legible at helm zoom.
    path([-47, -84, 0, -109, 47, -84], gradient(-109, -84, '#b87549', '#f9d7a1', '#e8b979'), 0.9);
    stroke('#62372688', 4, -46, -83, 0, -106, 46, -83);
    stroke('#4b372a', 7, -51, -84, 0, -111, 51, -84);
    stroke(model.color ? red : window.harborStudy ? coastalFinish.tile : '#af4d36', 5, -51, -85, 0, -112, 51, -85);
    stroke('#ffbe79', 1, -51, -87, 0, -114, 51, -87);
    for (const dir of [-1, 1])
      for (let j = 7; j < 50; j += 8) {
        const y = -112 + (j * 27) / 51;
        stroke('#5b332795', 0.7, dir * (j + 1), y - 2, dir * (j - 1), y + 2);
      }
    oval(1, -92, 8, 8, '#583b2b66');
    oval(0, -93, 7.8, 7.8, gold, 0.85);
    oval(0, -93, 6.4, 6.4, white, 0.75);
    for (let i = 0; i < 12; i++) oval(5.3 * cos((i * PI) / 6), -93 + 5.3 * sin((i * PI) / 6), 0.44, 0.44, '#6c4430');
    stroke('#674732', 1.15, -3, -92, 0, -93, 0, -97);
    for (const x of [-37, -26]) {
      const y = -115 - x * 0.53;
      for (let i = 0; i < 6; i++) {
        const dx = i * 2 - 5;
        stroke('#426330', 0.8, x, y - 6, x + dx, y - 10 - (i % 3));
        oval(x + dx, y - 10 - (i % 3), 1.5, 1.7, i % 2 ? '#557235' : '#8e9b38');
      }
      path([x - 5, y - 6, x + 4, y - 6, x + 3, y, x - 3, y + 2], gradient(y - 6, y + 1, '#de9553', '#8a472e'), 0.7);
      rect(x - 5, y - 7, 10, 2, '#d37a45', 0.5, 0.6);
      for (let j = -1; j <= 1; j++) {
        oval(x + j * 3, y - 9 + j * j, 2.6, 2.6, j === 0 ? '#61803b' : '#799345', 0.3);
        oval(x + j * 3 - 1, y - 11 + j * j, 1.5, 1.5, j === 1 ? '#ffd785' : '#e78c72');
      }
    }
  }
  function paintedWall(s) {
    if (window.harborStudy?.canopy !== 'p2') return coastalRoom(s);
    const locked = s.type === 1 && !S.leg.rest.upper;
    // Fit by width, preserving round portholes. Frame the remaining space
    // with structural timber. Never stretch the painting to floor height.
    const panel = locked ? boarded : walls[s.type];
    const width = 100,
      h = (width * panel[4]) / panel[3],
      top = -5 - h;
    const band = s.f === 1 ? '#f3d6ab' : trim;
    rect(-47, -86, 94, 86, band, 1, 1.4);
    rect(-47, -86, 94, 5, trim, 1, 1);
    for (const x of [-46, 42]) rect(x, -82, 4, top + 84, timber, 0, 0.7);
    harborEaveShade(g, -46, -81, 92, top + 82, 0.35);
    rect(-47, -9, 94, 8, band, 0, 1);
    stamp(panel, -width / 2, top, width, h);
    // A thin warm wash unifies the trim even without Canvas filter support.
    rect(-46, top + 2, 92, h - 5, '#ffdfb516', 1);
    if (model.color || model.accents?.[s.type]) {
      rect(-47, -85, 94, 4, red, 1, 0.7);
      rect(-46, -81, 92, 2, accent);
      for (const x of [-45, 43]) rect(x, -79, 2, 76, trim);
    }
    if (s.type === 2) {
      for (let i = 0; i < 3; i++) {
        const pair = [S.gd.pots[i], S.gd.pots[i + 3]];
        if (pair.some(q => q.st === 'dead')) rect(-39 + 16 * i, -63, 16, 43, '#66565699');
        else if (pair.some(q => q.st === 'crop')) plant(-31 + 16 * i, -19, 0);
      }
    } else if (!locked) details(s, false);
    if (night) {
      rect(-46, -83, 92, 81, '#17295b55', 1);
      glow(17, -54, 21, '#ffba4599');
      if (!locked) glow(-10, -45, 31, '#ffba4644');
    }
  }
  // Both hull upgrades add 96 units. Fixed margins and a 24-unit pitch keep
  // every fitting round, including when only one end has been extended.
  function coastalHull() {
    const stripe = model.color ? red : '#b8523c',
      rim = model.color ? trim : '#33756e';
    const ports = (right - left - 144) / 24 + 1;
    g.save();
    g.beginPath();
    g.moveTo(left, -27);
    g.lineTo(right - 48, -27);
    g.quadraticCurveTo(right - 20, -28, right, -36);
    g.bezierCurveTo(right - 7, -16, right - 23, 6, right - 44, 7);
    g.lineTo(left + 22, 7);
    g.quadraticCurveTo(left + 2, 7, left, -27);
    g.closePath();
    paint(gradient(-28, 7, '#895137', '#d59c62', '#ffebbe', '#f0ce98', '#96643e'), 1.5, '#593c32');
    g.clip();
    drawHarborMaterial(
      g,
      'planks',
      { x: left, y: -24, w: right - left, h: 30 },
      { seed: 390, wear: 0.32, tint: '#f7dfb5', palette: palette(750) }
    );
    rect(left, -27, right - left, 10, gradient(-27, -17, '#62331cb3', '#66321c00'));
    rect(left, -3, right - left, 10, gradient(-3, 7, '#38777700', '#195663aa'));
    for (const [y, w, col] of [
      [-16, 7, '#713a2c'],
      [-16, 5.8, stripe],
      [-18.4, 0.8, '#ffae7d'],
      [4, 4, rim]
    ]) {
      g.beginPath();
      g.moveTo(left, y);
      g.lineTo(right - 53, y);
      g.quadraticCurveTo(right - 21, y, right, y - 12);
      paint(null, w, col);
    }
    wornTimber(left, -20, right - left, 7, false, 85);
    for (const x of [left + 11, right - 34]) {
      path([x - 7, -24, x + 8, -24, x + 3, 8, x - 4, 8], '#63412429');
    }
    if (night) rect(left, -36, right - left, 45, '#202a5366');
    for (let i = 0; i < ports; i++) {
      const x = left + 72 + 24 * i;
      oval(x + 0.8, -15, 5.9, 5.9, '#67351875');
      oval(x, -16, 5.6, 5.6, gradient(-22, -10, '#fff2ba', '#d79542', '#ffc774'), 0.85);
      oval(x, -16, 4, 4, gradient(-20, -12, night ? '#e88135' : '#1d4042', night ? '#fff6ad' : '#508a84'), 0.7);
      oval(x - 1.5, -17.5, 1, 0.85, '#fff6c6ca');
      if (night) glow(x, -16, 10, '#ffb45788');
    }
    g.restore();
    for (const [y, w, col] of [
      [-27, 6, '#58392d'],
      [-27, 4.3, '#b07844'],
      [-28, 1.5, '#ffe2a0']
    ]) {
      g.beginPath();
      g.moveTo(left, y);
      g.lineTo(right - 48, y);
      g.quadraticCurveTo(right - 20, y - 1, right, y - 9);
      paint(null, w, col);
    }
    for (const x of [left + 40, right - 40]) {
      g.save();
      g.translate(x, -16);
      oval(1, 1, 9, 9, '#53352677');
      oval(0, 0, 8.5, 8.5, gradient(-8, 8, '#fff2c8', '#d3b585'), 0.9);
      for (let i = 0; i < 4; i++) {
        path([-2, -8, 2, -8, 1.2, -3, -1.2, -3], stripe, 0.35);
        g.rotate(PI / 2);
      }
      oval(0, 0, 3.8, 3.8, '#794535', 0.9);
      stroke('#654636', 1, -4, -8, 0, -12, 4, -8);
      g.restore();
    }
  }
  function paintedHull() {
    if (window.harborStudy?.canopy !== 'p2') return coastalHull();
    // Retain both ends at native size. Each additional bay gets three
    // complete portholes, with joins between windows.
    const bays = Math.round((right - left - 336) / 96);
    const slice = (sx, sw, x, w) => stamp([2, sx, 12, sw, 352], x, -56, w, 70);
    slice(45, 584, left, 117);
    for (let i = 0; i < bays; i++) slice(629, 443, left + 117 + i * 96 - 0.25, 96.5);
    slice(629, 1102, left + 116.75 + bays * 96, 219.25);
    if (model.color) {
      stroke(red, 2, left + 3, -27, right - 31, -27);
      stroke(trim, 4, left + 17, 3, right - 34, 3);
    }
    if (night) {
      rect(left + 9, -25, right - left - 32, 25, '#28265044', 2);
      for (let x = left + 44; x < right - 42; x += 30) glow(x, -12, 10, '#ffd676aa');
    }
  }
  // Optional local art study. Keep routing, fixtures and tile ownership in the game.
  function pilot() {
    return illustrated ? window.wrenPilot : undefined;
  }
  function room(s, exteriorOnly, assembly) {
    g.save();
    g.translate(s.x, s.y);
    const study = !!assembly && s.type === 4 && s.f >= 0;
    const painted = illustrated && s.f >= 0 && !!walls[s.type];
    if (study) {
      pilot().exterior(
        g,
        assembly.rooms.find(r => r.id === s.id),
        model,
        night,
        trim
      );
      details(s, false);
    } else if (illustrated && s.f < 0 && submerged[s.type]) {
      const panel = submerged[s.type],
        h = (94 * panel[4]) / panel[3];
      rect(-47, -84, 94, 84, trim, 6, 1);
      for (const y of [-79, -6]) stroke(accent, 1, -43, y, 43, y);
      stamp(panel, -47, -42 - h / 2, 94, h);
      if (night) glow(0, -58, 38, lights[s.type - 7] + '55');
    } else if (painted) paintedWall(s);
    else {
      facade(s, false);
      details(s, false);
      if (s.f >= 0 && [1, 4, 5, 6].includes(s.type) && (s.type !== 1 || S.leg.rest.upper)) {
        if (s.f === 1 && s.id !== 0 && s.type === 1) {
          // Curved sailcloth over the upper cabin. Keep the room badge clear.
          for (let i = 0; i < 9; i++) {
            const x = -45 + i * 10;
            const shade =
              i % 2 ? gradient(-82, -62, '#f6c998', '#fff6d6', '#ecc198') : gradient(-82, -62, red, '#fa8271', red);
            path([x + 2, -82, x + 11, -82, x + 10, -65, x + 8, -62, x + 3, -62, x, -65], shade, 0.65);
          }
          rect(-46, -84, 92, 4, red, 1, 1);
        }
        windowBox(g, -17, -6, 52, night);
      }
    }
    if (!exteriorOnly && s.type != null) {
      const c = g,
        tile = surface(bay, height + 2, 4);
      begin(tile);
      g.translate(bay / 2, height);
      if (study) pilot().inside(g);
      else facade(s, true);
      details(s, true, study);
      if (s.f >= 0) rect(-48, -3, 96, 3, timber);
      if (s.f >= 0) rect(-48, -3, 96, 1.5, accent);
      s.inner = tile.canvas;
      begin(c);
    }
    if (study) {
      g.restore();
      return;
    }
    const top = s.f === 1 || (s.f === 0 && !slots.some(r => r.x === s.x && r.f === 1));
    if (s.f < 0) {
      g.restore();
      return;
    }
    g.save();
    g.translate(0, -31);
    g.scale(4 / 3, 1);
    if (top && painted && !model.roof && s.id === 0 && !assembly) {
      g.save();
      g.scale(0.75, 1);
      if (s.type === 4 && window.harborStudy?.canopy !== 'p2') {
        g.translate(0, 31);
        cabinGable();
      } else stamp(deckArt.roof, -54, -85, 108, 52);
      g.restore();
    } else if (top && painted && s.type === 1 && !model.roof) {
      if (window.harborStudy?.canopy !== 'p2') {
        path([-37, -55, 0, -65, 37, -55], gradient(-64, -55, '#975636', '#ffdb9d'), 1);
        stroke('#67362e75', 3, -36, -53, 0, -63, 36, -53);
        for (const [col, w] of [
          [outline, 6],
          [model.color ? red : '#be533d', 4],
          ['#ffbe78', 0.8]
        ])
          stroke(col, w, -38, -56, 0, -66, 38, -56);
        for (const dir of [-1, 1])
          for (let i = 6; i < 37; i += 8) {
            const y = -66 + (i * 10) / 38;
            stroke('#67362988', 0.7, dir * (i + 0.45), y - 2, dir * (i - 0.5), y + 2);
          }
      } else {
        rect(-37, -59, 74, 6, red, 1, 1);
        stroke('#ffb968', 1, -36, -58, 36, -58);
      }
    } else if (top) {
      const h = s.id === 0 && !assembly ? 22 : s.type === 2 ? 12 : s.type === 3 ? 9 : 5;
      path([-37, -53, -28, -57, 0, -56 - h, 28, -57, 37, -53], s.type === 2 ? '#94c7b4' : wall, 1.5);
      const roofColor = s.type === 2 ? '#44806e' : s.type === 5 ? '#926688' : s.type === 6 ? trim : red;
      for (const [c, w] of [
        [outline, 7],
        [roofColor, 4.7],
        ['#ffcf8a', 0.8]
      ]) {
        const pts = model.roof ? [-37, -53, -23, -56 - h, 23, -56 - h, 37, -53] : [-37, -53, 0, -56 - h, 37, -53];
        stroke(c, w, ...pts);
      }
      if (!s.id && !assembly) {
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
  let smokeOutlet;
  function rebuild(exteriorOnly = false) {
    const [side, rear, down] = model.parts;
    const c = surface(right - left + 16, 400, exteriorOnly ? 2 : 3);
    begin(c);
    g.translate(8 - left, 270);
    // deck, supports, mast
    g.save();
    g.translate(0, -60);
    rect(mast - 2, -173, 4, 206, timber, 2, 1.5);
    oval(mast, -174, 4, 4, gold, 1);
    if (illustrated) stamp(deckArt.flag, mast - 44, -171, 44, 21);
    else {
      path([mast - 2, -170, mast - 39, -165, mast - 32, -159, mast - 42, -152, mast - 2, -155], red, 1.3);
      oval(mast - 14, -162, 4, 4, white);
    }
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
        oval(px, py + 2, 1.7, 2.2, night && S.leg.rest.mast ? '#ffdd76' : S.leg.rest.mast ? accent : trim, 0.6);
        if (night && S.leg.rest.mast) glow(px, py, 9, '#ffce6499');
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
    const assembly = pilot() && pilot().layout(slots);
    const outlet = assembly?.stack;
    if (outlet) {
      g.translate(outlet.x, outlet.y);
      pilot().stack(g, model.stack, night);
    } else {
      g.translate(0, -61);
      const chimney = -26;
      rect(chimney - 5, -188, 10, 40, trim, 2, 1.4);
      for (let i = 0; i < 2; i++) rect(chimney - 6, -178 + i * 8, 12, 3, accent, 1, 1);
      rect(chimney - 8, -189, 16, 5, red, 1, 1);
      if (model.stack) path([chimney - 10, -189, chimney, -198, chimney + 10, -189], trim, 1.3);
    }
    g.restore();
    if (!down) {
      for (const [r, col] of [
        [20, trim],
        [17, gold],
        [14, '#20334b']
      ])
        oval(-8, 16, r, r, col, 1);
      stroke('#458d9e', 3, -20, 18, -14, 17, -5, 19, 3, 17);
    }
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
    if (illustrated) paintedHull();
    else {
      g.beginPath();
      g.moveTo(left + 2, -27);
      g.lineTo(right - 40, -27);
      g.quadraticCurveTo(right - 14, -28, right, -36);
      g.quadraticCurveTo(right - 8, -8, right - 34, 7);
      g.lineTo(left + 16, 9);
      g.quadraticCurveTo(left, 4, left, -10);
      g.closePath();
      paint(gradient(-32, 9, '#c6774c', wall, wall, '#eacba2'), 2);
      g.save();
      g.clip();
      rect(left, -19, right - left, 5, red);
      rect(left, -19, right - left, 1, accent);
      rect(left, -6, right - left, 16, gradient(-6, 9, trim, '#254961'));
      rect(left, -7, right - left, 1.4, red);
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
        for (let i = 0; i < 4; i++) oval(x + 6.5 * cos((i * PI) / 2), -21 + 6.5 * sin((i * PI) / 2), 2, 2, white);
      }
    }
    for (const s of slots) {
      const saved = accent,
        edge = trim;
      const tint = model.accents?.[s.type];
      if (tint) {
        accent = tint === 1 ? '#f89c99' : '#98e4cd';
        trim = tint === 1 ? '#955269' : '#357773';
      }
      room(s, exteriorOnly, assembly);
      accent = saved;
      trim = edge;
    }
    if (rear) {
      rect(left + 9, -33, 32, 6, timber, 2, 1);
      rect(left + 17, -40, 6, 9, trim, 1, 1);
      rect(left + 13, -42, 14, 4, gold, 1, 1);
    }
    if (!S.leg.rest.hull)
      for (const x of [-112, 58]) {
        rect(x, -24, 30, 12, timber, 2, 1);
        for (const off of [4, 26]) oval(x + off, -18, 1.6, 1.6, gold);
      }
    if (model.bay) {
      const x = model.bay === 6 ? 57 : -57;
      oval(x, 54, 19, 19, trim, 1);
      oval(x, 54, 15, 15, '#20334b', 1);
      stroke('#458d9e', 2, x - 11, 57, x, 55, x + 12, 57);
    }
    if (S.leg.pend) {
      const x = S.kettle.fit
        ? S.kettle.fit.frame === 4
          ? right - 28
          : left + 28
        : S.leg.pend === 'upper'
          ? 59
          : S.leg.pend === 'mast'
            ? 132
            : -72;
      const y = S.leg.pend === 'upper' ? -120 : -32;
      for (const dx of [-21, 21]) rect(x + dx, y - 36, 3, 36, timber, 1, 0.8);
      rect(x - 25, y - 28, 52, 6, gold, 1, 0.8);
      stroke(timber, 2, x - 19, y - 2, x + 21, y - 21);
    }
    // A brass wheel marks the same helm target as the keyboard and Deck menu.
    g.save();
    g.translate(right - 178, 0);
    rect(140, -60, 4, 31, timber, 1, 1);
    for (let i = 0; i < 4; i++) {
      const x = 13 * cos((i * PI) / 4),
        y = 13 * sin((i * PI) / 4);
      stroke(timber, 2.2, 142 - x, -60 - y, 142 + x, -60 + y);
    }
    g.beginPath();
    g.arc(142, -60, 9, 0, PI * 2);
    g.lineWidth = 3;
    g.strokeStyle = gold;
    g.stroke();
    oval(142, -60, 3, 3, gold, 1);
    g.restore();
    drawDebris(g, 1, 0);
    if (down) {
      rect(-9, -29, 18, 128, '#303247', 3, 1.3);
      rect(-11, -30, 22, 3, gold, 1, 1);
    }
    for (const f of [0, 1]) {
      const [a, b, y] = floors[f];
      rect(a - 5, y, b - a + 10, 4, trim, 1, 1);
      rect(a - 4, y, b - a + 8, 1.6, gold);
    }
    if (illustrated) {
      stamp(deckArt.ladder, -10, -131, 20, 105);
      if (down) stamp(deckArt.ladder, -10, -29, 20, 128);
    } else {
      for (const x of [-7, 5]) rect(x, -131, 2.5, down ? 230 : 104, timber, 1, 1);
      for (let y = -124; y < (down ? 98 : -28); y += 8) rect(-7, y, 14, 2.5, accent, 1, 1);
    }
    if (!illustrated) plant(left + 14, -30);
    plant(right - 45, -30, 0);
    if (night) {
      g.globalCompositeOperation = 'source-atop';
      rect(left - 6, -270, right - left + 12, 400, '#30256316');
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
          glow(0, 0, 49, lights[s.type - 7] + '55');
          g.restore();
        }
    if (!exteriorOnly) smokeOutlet = outlet;
    boat = c.canvas;
    dirty = false;
    if (!exteriorOnly) builds++;
  }

  function resize() {
    pointers.clear();
    gesture = null;
    recenter();
    W = innerWidth;
    H = innerHeight;
    camera();
    if (!z) track(0, true);
    follow(0, true);
  }
  function camera() {
    night = model.night;

    [, red, trim, wall, accent] = colors[model.color];
    dirty = true;
  }
  // Session zoom ratios are relative to the automatic framing for each context.
  const ratios = { walk: 1, room: 1, map: 1 };
  for (const key of ['walk', 'room'])
    if (Number.isFinite(SETS['zoom_' + key])) ratios[key] = clamp(SETS['zoom_' + key], 0.05, 10);
  const pointers = new Map();
  let panX = 0,
    panY = 0,
    currentView = '',
    gesture = null;
  function recenter() {
    panX = panY = 0;
  }
  function framing() {
    const short = H <= 510 && W > H,
      room = slots.find(s => s.id === inside);
    const key = overview ? 'map' : room ? 'room' : 'walk';
    const wide = key === 'edit' || key === 'map';
    const low = model.parts[2] ? 125 : 30;
    const span = W - (short ? 200 : 24);
    const fit = Math.min(span / (right - left + 6), (H - (short ? 116 : 305)) / (270 + low), 3.2);
    const near = Math.min(span / 100, (H - (short ? 120 : 280)) / 90, 9);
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
      ox: short ? W * (SETS.hand === 'left' ? 0.57 : 0.43) : W / 2,
      oy: short ? H / 2 + 26 : H / 2 - 12
    };
  }
  function follow(dt, snap = false) {
    if (scene === 'sea') return track(dt, snap);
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

    X = (X ?? tx) + (tx - (X ?? tx)) * k;
    Y = (Y ?? ty) + (ty - (Y ?? ty)) * k;
  }
  function adjust(factor, px, py, dx = 0, dy = 0) {
    const { key, base, fit, x, y, ox, oy } = framing();
    currentView = key;
    const target = clamp(z * factor, fit, 10);
    ratios[key] = target / base;
    if (factor !== 1 && key !== 'map') rememberZoom(key);
    const ax = px - ((px - dx - X) * target) / z,
      ay = py - ((py - dy - Y) * target) / z;
    const cx = clamp((ox - ax) / target, left, right);
    const cy = clamp((oy - ay) / target, -240, model.parts[2] ? 110 : 4);
    panX = (x - cx) * target;
    panY = (y - cy) * target;
    follow(0, true);
  }
  const zoomTimers = {};
  function rememberZoom(key) {
    clearTimeout(zoomTimers[key]);
    zoomTimers[key] = setTimeout(() => setPref('zoom_' + key, ratios[key]), 180);
  }

  function paintHome(c, P) {
    begin(c);
    g.drawImage(boat, left - 8, -270, right - left + 16, 400);
    for (const s of slots) {
      if (!s.inner || !s.fade) continue;
      g.save();
      const x = s.x - bay / 2,
        y = s.y - height;
      g.globalAlpha = s.fade;
      g.drawImage(s.inner, x, y, bay, height + 2);
      if (s.fade < 0.97) {
        g.globalAlpha = s.f < 0 ? 0 : 1 - s.fade;
        rect(s.x + 13, s.y - 48, 24, 47, outline, 3);
        rect(s.x + 13, s.y - 48, 24 * (1 - s.fade) ** 4, 47, timber, 1, 1);
      }
      g.restore();
    }
    stroke('#fff7d9aa', 1.6, left + 5, 0, right - 24, 0);
    if (!calm && S.leg.rest.engine) {
      for (let i = 0; i < 6; i++) {
        const t = (time * 0.38 + i / 6) % 1;
        oval(
          (smokeOutlet?.x ?? -26) - 28 * t,
          (smokeOutlet?.y ?? -250) - 3 - t * 28 + 3 * sin(t * 7),
          3 + 9 * t,
          3 + 6 * t,
          'rgba(255,247,226,' + 0.52 * (1 - t) + ')'
        );
      }
    }
    if (model.parts[2]) {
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
    if (inside < 0 || overview) deckLife(g, P);
    if (scene === 'sea') {
      traveler(g, right - 42, deck, 1, 0, false);
      return;
    }
    const motion = pose();
    const img = sprite(motion);
    g.save();
    g.translate(p.x, p.y);
    g.scale(p.dir, 1);
    g.drawImage(img, -40, -52, 80, 64);
    g.restore();
    if (goal) {
      const y = floors[goal.f][2] - 47;
      path([goal.x - 5, y - 6, goal.x + 5, y - 6, goal.x, y], gold, 1);
    }
  }
  function point() {
    const [a, b] = pointers.values();
    return b
      ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) }
      : { ...a, d: 1 };
  }
  canvas.onpointerdown = e => {
    if ((scene !== 'aboard' && !(scene === 'sea' && S.leg.tarp)) || paused || e.button !== 0) return;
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
    downAt = null;
    changeZoom(factor, next.x, next.y, dx, dy);
  };
  function release(e) {
    if (!pointers.delete(e.pointerId)) return;
    const tap =
      e.type === 'pointerup' && !gesture.moved && Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) < 8;
    gesture = pointers.size ? { ...point(), moved: true } : null;
    if (!tap) downAt = null;
    if (tap && scene === 'aboard' && !paused) choosePoint(e);
  }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = release;
  canvas.addEventListener(
    'wheel',
    e => {
      if ((scene !== 'aboard' && !(scene === 'sea' && S.leg.tarp)) || paused) return;
      e.preventDefault();
      const delta = e.deltaY * (e.deltaMode ? 16 : 1);
      changeZoom(Math.exp(-clamp(delta * (e.ctrlKey ? 0.009 : 0.0018), -0.45, 0.45)), e.clientX, e.clientY);
    },
    { passive: false }
  );
  function choosePoint(e) {
    const x = (e.clientX - X) / z,
      y = (e.clientY - waterY()) / z;
    const s = slots.find(r => abs(r.x - x) <= Math.max(48, 22 / z) && abs(r.y - 42 - y) <= Math.max(45, 22 / z));
    if (s && inside === s.id && !overview) {
      const dx = x - s.x,
        dy = y - s.y;
      const target = fixtures(s)
        .map(q => ({ q, d: Math.hypot(dx - q.x, dy - q.y) }))
        .sort((a, b) => a.d - b.d)[0];
      if (target && target.d <= Math.max(11, 22 / z)) return useFixture(s, target.q);
      if (dy < -68 || dx > 36) return visit(s);
      go(s.x + clamp(dx, -38, 38), s.f, s.id);
      return;
    }
    if (inside < 0 || overview) {
      const hits = deckTargets()
        .map(q => ({ q, d: Math.hypot(q.x - x, q.y - y) }))
        .filter(r => r.d <= Math.max(11, 22 / z))
        .sort((a, b) => a.d - b.d);
      if (hits.length && (!s || abs(y - s.y + 42) > 23 || abs(x - s.x) > 40)) {
        if (hits.length > 1) return deckMenu(hits.map(r => r.q));
        return useDeck(hits[0].q);
      }
    }
    if (s) {
      visit(s);
      return;
    }
    go(x, y > 3 && model.parts[2] ? -1 : y < -110 ? 1 : 0);
  }
  function keys(e) {
    if (e.key.toLowerCase() === 'q' && inside >= 0) {
      const s = slots.find(s => s.id === inside);
      if (wallKey[s.type]) decorateRoom(s);
      return true;
    }
    if (e.key === 'Enter' && (inside < 0 || overview)) {
      if (!e.repeat) deckMenu();
      return true;
    }
    if ([' ', 'Enter'].includes(e.key) && inside >= 0 && !overview) {
      if (!e.repeat) roomMenu(slots.find(s => s.id === inside));
      return true;
    }
    const k =
      { a: 'arrowleft', d: 'arrowright', w: 'arrowup', s: 'arrowdown' }[e.key.toLowerCase()] || e.key.toLowerCase();
    if (k === '0' || k === 'v') {
      whole();
      return true;
    }
    if (['+', '=', '-'].includes(k)) {
      const { ox, oy } = framing();
      adjust(k === '-' ? 1 / 1.2 : 1.2, ox, oy);
      return true;
    }
    if (k === 'escape' && inside >= 0) {
      visit(slots.find(s => s.id === inside));
      return true;
    }
    if (!['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'e'].includes(k)) return false;
    if (e.repeat) return true;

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
    if (k === 'e' && p.f === 0 && p.x > right - 68 && inside < 0) {
      leaveCabin();
      return true;
    }
    if (k === 'e') visit(slots.filter(s => s.f === p.f).sort((a, b) => abs(a.x - p.x) - abs(b.x - p.x))[0]);

    return true;
  }
  function stop() {
    held = 0;
    gesture = null;
    pointers.clear();
  }
  function whole() {
    if (scene === 'sea') {
      helmZoom = 1;
      helmPanX = helmPanY = 0;
      returning = true;
      track(0, CALM);
      return;
    }
    overview = true;
    ratios.map = 1;
    recenter();
    follow(0, true);
  }
  function sync() {
    const k = S.kettle;
    Object.assign(model, boatLayout(k, S.leg.rest));
    layout();
    if (W) camera();
  }
  function enter() {
    stop();
    sync();
    // The helm always returns to a reachable deck, even if the last walk ended in the hold.
    p.f = 0;
    p.y = deck;
    p.x = right - 42;
    p.dir = 1;
    calm = CALM;
    overview = true;
    ratios.map = 1;
    model.night = palette(S.time).li > 0.5;
    recenter();
    if (W !== innerWidth || H !== innerHeight) resize();
    else {
      ratios.map = Math.max(1, (z * 1.08) / framing().fit);
      follow(0, calm);
    }
    camera();
    const saved = slots.find(s => s.id === S.kettle.room);
    if (saved && !(saved.type === 1 && !S.leg.rest.upper)) {
      inside = saved.id;
      p.x = saved.x;
      p.y = saved.y;
      p.f = saved.f;
      saved.fade = 1;
      overview = false;
      follow(0, true);
    }
  }
  function tick(dt) {
    if (calm !== CALM) {
      calm = CALM;
      cache.clear();
    }
    // Shorten guided travel in Reduce Motion, especially the full crossing from the wheel.
    for (let t = calm && goal ? dt * 1.5 : dt; !paused && t > 0; t -= 1 / 120) update(Math.min(t, 1 / 120));
    follow(dt);
  }
  let wear = '';
  function updateWear() {
    const ready = !!sheets && !window.harborStudy?.original && sheets.every(img => img.complete && img.naturalWidth);
    if (ready !== illustrated) {
      illustrated = ready;
      dirty = true;
    }
    const current =
      JSON.stringify([
        pilot()?.key(),
        window.harborStudy?.canopy,
        window.harborStudy?.seaGlass,
        S.placed,
        S.walls,
        S.deb,
        S.leg.pend,
        model.types.includes(3) ? petsAboard().map(a => a.type) : null
      ]) +
      S.gd.ver +
      ':' +
      S.leg.clutter.join(',') +
      ':' +
      Object.values(S.leg.rest).join(',');
    if (current !== wear) {
      wear = current;
      dirty = true;
    }
  }
  // X,Y locate the waterline origin in CSS pixels. z is pixels per boat unit.
  // The helm is another follow target, so changing controls never resets the lens.
  let helmZoom = 1,
    helmPanX = 0,
    helmPanY = 0,
    returning = false;
  const bob = () => (CALM ? 0 : Math.sin(T * 1.3) * 1.2);
  // Keep the entire silhouette inside the sailing frame, with room to ease closer on entry.
  function seaScale() {
    const height = Math.max(120, innerHeight - (innerHeight <= 510 ? 116 : 305));
    const fit = Math.min((innerWidth - 24) / (right - left + 6), height / (model.parts[2] ? 395 : 300));
    return Math.min(0.72, (0.7 * VW) / (right - left), (0.8 * fit * dpr) / k);
  }
  function track(dt, snap = false) {
    if (!slots) sync();
    if (gesture?.moved && !snap) return;
    const unit = k / dpr,
      scale = seaScale();
    const baseX = (S.boatX - camX) * unit,
      baseY = (WL + oy) * unit;
    const tx = baseX + (innerWidth / 2 - baseX) * (1 - 1 / helmZoom) + helmPanX;
    const ty = baseY + (innerHeight / 2 + 75 * unit * scale * helmZoom - baseY) * (1 - 1 / helmZoom) + helmPanY;
    const target = unit * scale * helmZoom;
    const blend = snap || CALM || !z || !returning ? 1 : 1 - Math.exp(-dt * 6);
    X = (X ?? tx) + (tx - (X ?? tx)) * blend;
    Y = (Y ?? ty) + (ty - (Y ?? ty)) * blend;
    z = (z ?? target) + (target - (z ?? target)) * blend;
    if (abs(X - tx) + abs(Y - ty) + abs(target - z) < 0.15) returning = false;
    if (scene === 'sea') {
      for (const s of slots) s.fade = Math.max(0, s.fade - (CALM ? 1 : dt * 3));
      time += dt;
    }
  }
  let plantedFacade = false;
  function project(P) {
    if (!plantedFacade && flowerArt({ li: model.night ? 1 : 0 })) {
      plantedFacade = true;
      dirty = true;
    }
    if (!slots) sync();
    calm = CALM;
    if (W !== innerWidth || H !== innerHeight) resize();
    updateWear();
    if (model.night !== P.li > 0.5) {
      model.night = P.li > 0.5;
      camera();
    }
    if (dirty) rebuild();
    const scale = (z * dpr) / seaScale();
    return { scale, x: X * dpr - (S.boatX - camX) * scale, y: Y * dpr - WL * scale };
  }
  function returnToHelm() {
    returning = true;
    goal = action = null;
    held = 0;
    inside = -1;
    overview = true;
    p.f = 0;
    p.x = right - 42;
    p.dir = 1;
    p.y = deck;
    p.v = p.amount = 0;
    state('idle');
    track(0, CALM);
  }
  const waterY = () => Y + (bob() * z) / seaScale();
  function changeZoom(factor, px = W / 2, py = H / 2, dx = 0, dy = 0) {
    if (scene !== 'sea') return adjust(factor, px, py, dx, dy);
    const oldZ = z,
      oldX = X,
      oldY = Y;
    helmZoom = clamp(helmZoom * factor, 1, 3.5);
    helmPanX = helmPanY = 0;
    track(0, true);
    const limit = (helmZoom - 1) / helmZoom;
    helmPanX = clamp(px - ((px - dx - oldX) * z) / oldZ - X, -W * 0.45 * limit, W * 0.45 * limit);
    helmPanY = clamp(py - ((py - dy - oldY) * z) / oldZ - Y, -H * 0.35 * limit, H * 0.35 * limit);
    track(0, true);
  }
  function pipSpot() {
    return S.pip.follow && p.f >= 0
      ? { x: clamp(p.x - p.dir * 17, ...floors[p.f]), y: p.y, f: p.f }
      : { x: right - 59, y: deck, f: 0 };
  }
  function deckLife(c, P) {
    c.save();
    drawMailbox(c);
    drawPip(c, P, false, pipSpot());
    if (!model.types.includes(3))
      petsAboard().forEach((pet, i) => {
        const x = -77 + i * 31;
        cached(c, 'deck-' + pet.type, 0, x - 14, deck - 15, 28, 17, layer => drawPetBody(layer, x, deck, pet.type));
      });
    drawDebris(c, 0, 1);
    c.restore();
  }
  function deckTargets() {
    const pip = pipSpot();
    const list = [
      { ...MAILBOX, f: 0, label: 'Mail', run: () => openLog('mail') },
      { ...pip, y: pip.y - 8, label: 'Pip', run: pipTap },
      { x: right - 36, y: -60, f: 0, label: 'Helm', run: leaveCabin },
      ...(model.types.includes(3) ? [] : petsAboard()).map((pet, i) => ({
        x: -77 + i * 31,
        y: deck - 8,
        f: 0,
        label: pet.name,
        run: () => openLog('pets')
      })),
      ...S.deb.map(d => ({
        ...DSL[d.s],
        f: DSL[d.s].k === 'roof' ? 1 : 0,
        label: 'Scrape · ' + ITEMS[DYIELD[d.t]].name,
        run: () => {
          const i = S.deb.indexOf(d);
          if (i >= 0) scrapeAt(i);
        }
      }))
    ];
    return list;
  }
  function useDeck(q) {
    go(q.x, q.f, -1, q.run);
  }
  function deckMenu(list = deckTargets()) {
    panel(
      'On deck',
      list.map((q, i) => '<button class="btn big" data-target="' + i + '">' + esc(q.label) + '</button>').join('')
    );
    pB.onclick = e => {
      const b = e.target.closest('[data-target]');
      if (!b) return;
      closePanel();
      useDeck(list[+b.dataset.target]);
    };
  }
  function sea(c, P) {
    const scale = seaScale();
    // Lanterns share the existing post-tint glow pass. Follow the same
    // local-to-sea projection as the room, including the lab framing.
    if (illustrated && P.li > 0.12) {
      const unit = scale * (window.harborStudy?.framing || 1);
      for (const s of slots) {
        if (s.f < 0 || s.fade > 0.1) continue;
        if (s.type === 4 && pilot()) {
          if (pilot().lit)
            glows.push({
              x: boatPos.x + (s.x - 26) * unit,
              y: boatPos.y + (s.y - 49) * unit,
              r: 23 * unit,
              c: [255, 184, 77],
              a: P.li * 0.5
            });
          continue;
        }
        const x = boatPos.x + (s.x + 15) * unit;
        const y = boatPos.y + (s.y - 54) * unit;
        glows.push({ x, y, r: 24 * unit, c: [255, 180, 70], a: P.li * 0.48 });
        if (s.type === 4 || (s.type === 1 && S.leg.rest.upper))
          glows.push({ x: x - 25 * unit, y: y + 13 * unit, r: 33 * unit, c: [255, 185, 80], a: P.li * 0.35 });
      }
    }
    c.scale(scale, scale);
    paintHome(c, P);
  }
  // Keep helm and shore poses independent from an interrupted ladder or door action.
  function traveler(c, x, y, dir, phase, moving) {
    calm = CALM;
    const walking = moving && !calm;
    const actor = { state: walking ? 'walk' : 'idle', phase, amount: +walking, t: T, dir, turn: 0, lag: 0 };
    const m = pose(actor, calm ? 1 : T, restingArms);
    if (walking) m.arms = restingArms.map(l => ({ ...l, upper: l.side * 0.46 * Math.cos(phase), lower: -0.12 }));
    c.save();
    c.translate(x, y);
    c.scale(dir, 1);
    c.drawImage(sprite(m), -40, -52, 80, 64);
    c.restore();
  }
  return {
    sync,
    wake() {
      const bed = slots.find(s => s.type === S.kettle.wake);
      S.kettle.room = bed?.id ?? 0;
      enter();
    },
    sea,
    traveler,
    paint(color, roof = model.roof, stack = model.stack) {
      model.roof = roof;
      model.stack = stack;
      model.color = color;
      [, red, trim, wall, accent] = colors[color];
      dirty = true;
    },
    preview(target, draft) {
      if (!slots) sync();
      // Render the draft into a private surface without moving the walker or changing a route.
      const current = { ...model };
      const previous = [slots, boat, dirty, left, right, mast, floors, g, night];
      try {
        Object.assign(model, draft.layout);
        geometry();
        night = draft.night;
        [, red, trim, wall, accent] = colors[draft.color];
        // The Build sheet only needs facades. Skip nine high-density cutaway canvases.
        rebuild(true);
        const c = target.getContext('2d');
        c.fillStyle = night ? '#393653' : '#fce4ba';
        c.fillRect(0, 0, 704, 800);
        c.fillStyle = night ? '#203652' : '#7ac8cc';
        c.fillRect(0, 540, 704, 260);
        const scale = Math.min(2, 704 / (right - left + 16));
        target.frames = slots.map(s => ({
          id: s.id,
          x: (s.x - left + 8) * scale,
          y: 540 + (s.y - 42) * scale,
          w: 48 * scale,
          h: 42 * scale
        }));
        c.drawImage(boat, 0, 540 - 270 * scale, (right - left + 16) * scale, 400 * scale);
        const selected = target.frames.find(a => a.id === draft.selected);
        if (selected) {
          const { x, y, w, h } = selected;
          c.lineWidth = 7;
          c.strokeStyle = '#a0ffe9';
          c.shadowColor = '#183552';
          c.shadowBlur = 6;
          c.strokeRect(x - w + 3, y - h + 3, 2 * w - 6, 2 * h - 6);
        }
      } finally {
        [slots, boat, dirty, left, right, mast, floors, g, night] = previous;
        Object.assign(model, current);
        [, red, trim, wall, accent] = colors[model.color];
      }
    },
    hit: q =>
      !!slots &&
      q.x > left * seaScale() &&
      q.x < right * seaScale() &&
      q.y > -225 * seaScale() &&
      q.y < (model.parts[2] ? 118 : 14) * seaScale(),
    onDeck: () => (inside < 0 || overview) && p.f === 0 && !goal && !action,
    enter,
    below: () => p.f === -1,
    inRoom: () => inside >= 0 && !overview,
    menu: () => {
      if (inside >= 0 && !overview) roomMenu(slots.find(s => s.id === inside));
      else deckMenu();
    },
    tick,
    project,
    track,
    bob,
    returnToHelm,
    changeZoom,
    seaPoint: (x, y) => ({ x: ((x - X) * seaScale()) / z, y: ((y - waterY()) * seaScale()) / z }),
    seaScreen: (x, y) => ({ x: X + (x * z) / seaScale(), y: waterY() + (y * z) / seaScale() }),
    whole,
    visit: id => visit(slots.find(s => s.id === id)),
    keys,
    stop,
    toLocal: (x, y) => ({ x: (x - X) / z, y: (y - waterY()) / z }),
    toScreen: (x, y) => ({ x: X + x * z, y: waterY() + y * z }),
    view: () => ({
      slots: slots.map(({ id, x, y, f, type }) => ({ id, x, y, f, type })),
      left,
      right,
      inside,
      overview,
      z,
      builds,
      illustrated,
      feet: { x: p.x, y: p.y, f: p.f },
      moving: !!(goal || action)
    }),
    // Apply a validated layout in one step, cancelling any route to an obsolete door.
    configure(parts, types = [4, 1, 2, 6, 5, 3, 7, 8, 10]) {
      model.bay = 0;
      model.parts = parts.slice();
      model.types = types.slice();
      layout();
      whole();
    }
  };
}
