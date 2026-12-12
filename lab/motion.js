'use strict';

const MOT_lab = (() => {
  const $ = selector => document.querySelector(selector);
  const canvas = $('canvas'),
    ctx = canvas.getContext('2d');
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
  const panel = $('aside'),
    sliders = {};
  for (const [key, title, min, max, step] of [
    ['speed', 'Jalan (u/dtk)', 20, 85, 1],
    ['height', 'Lompat (u)', 10, 75, 1],
    ['sway', 'Ayunan', 0, 1.5, 0.05],
    ['lag', 'Rambut & baju', 0, 2, 0.05],
    ['zoom', 'Zoom', 1, 3, 0.05]
  ]) {
    const row = document.createElement('label');
    row.innerHTML = title + '<input type="range"><output></output>';
    const input = (sliders[key] = row.querySelector('input'));
    Object.assign(input, { min, max, step, value: cfg[key] });
    input.oninput = () => (row.lastChild.value = cfg[key] = +input.value);
    input.oninput();
    panel.append(row);
  }
  const copy = document.createElement('button'),
    fallback = document.createElement('textarea');
  copy.textContent = 'Salin angka';
  fallback.hidden = true;
  panel.append(copy, fallback);
  copy.onclick = async () => {
    const data = JSON.stringify({ ...cfg, calm });
    try {
      await navigator.clipboard.writeText(data);
      copy.textContent = 'Tersalin';
      setTimeout(() => (copy.textContent = 'Salin angka'), 1200);
    } catch {
      fallback.hidden = false;
      fallback.value = data;
      fallback.select();
      document.execCommand('copy');
    }
  };
  let manualZoom = false;
  sliders.zoom.addEventListener('input', () => (manualZoom = true));
  function zoom(value) {
    manualZoom = true;
    sliders.zoom.value = value;
    sliders.zoom.oninput();
  }
  $('#plus').onclick = () => zoom(cfg.zoom + 0.2);
  $('#minus').onclick = () => zoom(cfg.zoom - 0.2);
  $('#toggle').onclick = () => (panel.hidden = !panel.hidden);
  $('#swap').onclick = () => ($('#pad').style.order = $('#pad').style.order ? '' : '1');
  $('#reduce').setAttribute('aria-pressed', calm);
  $('#reduce').onclick = () => $('#reduce').setAttribute('aria-pressed', (calm = !calm));

  // Feet in local Kettle coordinates. Each route consists of short, interruptible legs.
  const floors = [
    [-94, 118, -28],
    [-82, 12, -88],
    [-86, 12, -138]
  ];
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
  const keys = new Set(),
    doors = [0, 0, 0],
    entrances = [111, null, -39];
  let time = 0,
    route = [],
    pending = null,
    inside = -1,
    next = 'harvest',
    air,
    climb;
  // Short actions keep the character responsive; a new tap or key cuts them off (interruptible).
  const climbSpeed = 52,
    deckSpeed = 50;
  const interruptible = ['idle', 'walk', 'harvest', 'water', 'shake', 'land'];
  const length = {
    door: 0.5,
    harvest: 0.8,
    water: 1.0,
    shake: 0.55,
    land: 0.175,
    splash: 0.52,
    prep: 0.145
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
  function walk(x) {
    route.push({ s: 'walk', x });
  }
  function enter(f) {
    route.push({ s: 'door', f });
  }
  function ladder(f, x = -16) {
    route.push({ s: 'climb', f, x });
  }
  function exitRoom() {
    if (inside >= 0) {
      walk(entrances[inside]);
      enter(inside);
    }
  }
  function navigate({ x, f, room = false, action = false }) {
    route = [];
    if (inside >= 0 && (!room || f !== inside)) exitRoom();
    if (f < 0) {
      if (p.f === 2) {
        walk(-16);
        ladder(1);
      }
      walk(floors[Math.min(p.f, 1)][0]);
      route.push({ s: 'dive' });
      return;
    }
    if (p.f !== f && p.f < 2 && f < 2 && x <= -78 && p.x <= -75) {
      walk(floors[p.f][0]);
      route.push({ s: 'cross', f });
    } else if (p.f !== f) {
      walk(-16);
      for (let i = p.f; i !== f; ) {
        i += sign(f - i);
        ladder(i);
      }
    }
    if (room && inside !== f) {
      walk(entrances[f]);
      enter(f);
    }
    walk(clamp(x, ...floors[f]));
    if (action) route.push({ s: next });
  }
  function target(goal) {
    if (interruptible.includes(p.state)) {
      if (p.state !== 'walk') state('idle');
      navigate(goal);
    } else pending = goal;
  }
  function tap(x, y) {
    if (y > -14) {
      target({ f: -1 });
      return;
    }
    if (x > 82 && y > -80) {
      target({ f: 0, x: 111, room: inside !== 0 });
      return;
    }
    if (x < -28 && y < -123) {
      if (x < -52) target({ f: 2, x: -57, room: true, action: true });
      else target({ f: 2, x: -39, room: inside !== 2 });
      return;
    }
    if (x < -96) {
      target({ f: y < -65 ? 1 : 0, x: -90 });
      return;
    }
    const f = y < -118 ? 2 : y < -66 && x < 32 ? 1 : 0;
    target({ x, f });
  }
  function press(k) {
    if (keys.has(k)) return;
    keys.add(k);
    pending = null;
    if (!interruptible.includes(p.state)) return;
    if (p.state !== 'walk') state('idle');
    route = [];
    if (k === 'ArrowUp' || k === 'ArrowDown') {
      const f = p.f + (k === 'ArrowUp' ? 1 : -1);
      if (inside >= 0) exitRoom();
      else if (f <= 2) target({ f, x: -16 });
      return;
    }
    if (k === 'Space') {
      // Commit to a support leg before loading it.
      momentum = clamp(abs(p.v) / cfg.speed, 0, 1);
      length.prep = 0.145 - 0.053 * momentum;
      lead = momentum > 0.2 ? (cos(p.phase + 0.7) >= 0 ? -1 : 1) : -lead;
      if (calm) launch(false);
      else state('prep');
      return;
    }
    if (k === 'KeyE') {
      if (inside === 2 && p.x < -47) target({ f: 2, x: -57, room: true, action: true });
      else if (inside >= 0) exitRoom();
      else if ((p.f === 0 && p.x > 75) || (p.f === 2 && p.x < -24)) target({ f: p.f, x: entrances[p.f], room: true });
      else route.push({ s: next });
    }
  }
  function horizontal() {
    return +keys.has('ArrowRight') - keys.has('ArrowLeft');
  }
  // Solve each half of the arc from its apex. A higher downwards acceleration
  // gives a quick fall without a velocity discontinuity at the top.
  const ascent = 1200,
    descent = 2250;
  let lead = 1,
    momentum = 0;
  function launch(dive) {
    const run = horizontal() || (abs(p.v) > 4 ? sign(p.v) : 0);
    if (dive) momentum = 1;
    p.v = 0;
    const h = dive ? (calm ? 2 : 5) : cfg.height * (calm ? 0.48 : 1);
    air = {
      running: !!run || dive,
      apex: p.y - h,
      rise: Math.sqrt((2 * h) / ascent),
      dive,
      vx: dive ? -95 : run * cfg.speed * (calm ? 1 : 0.7 + momentum * 0.95)
    };
    if (dive) face(-1);
    state('air');
  }
  function update(dt) {
    time += dt;
    p.t += dt;
    p.turn = Math.max(0, p.turn - dt);
    for (let i of [0, 2]) doors[i] = approach(doors[i], inside === i ? 1 : 0, 6, dt);
    const dx = horizontal();

    if (p.state === 'air') {
      const previousY = p.y;
      const elapsed = p.t - air.rise;
      p.y = air.apex + 0.5 * (elapsed < 0 ? ascent : descent) * elapsed * elapsed;
      if (!air.dive && dx) {
        air.vx = approach(air.vx, dx * cfg.speed * (calm ? 1 : 1.65), 9, dt);
        face(dx);
      }
      p.x = clamp(p.x + air.vx * dt, -157, 158);
      if (inside >= 0) p.x = inside === 2 ? clamp(p.x, -80, -39) : clamp(p.x, 103, 118);
      if (!air.dive && elapsed >= 0) {
        for (let f = 2; f >= 0; f--) {
          const [a, b, y] = floors[f];
          if (p.x >= a && p.x <= b && p.y >= y && previousY <= y) {
            p.f = f;
            p.y = y;
            air.impact = clamp(elapsed / 0.22, 0.52, 1.25);
            // Start the next stride on the foot that reached the floor first.
            p.phase = (Math.floor(p.phase / (2 * PI)) * 2 + (lead === 1 ? 0 : 1)) * PI;
            state('land');
            break;
          }
        }
      }
      if (p.y >= 0) {
        p.y = 0;
        inside = -1;
        state('splash');
      }
    } else if (p.state === 'swim') {
      face(sign(-112 - p.x));
      p.x += p.dir * Math.min(abs(-112 - p.x), dt * 58);
      p.phase += dt * 5;
      if (abs(p.x + 112) < 0.01) {
        climb = { x: -112, f: 0, wet: true };
        state('climb');
      }
    } else if (p.state === 'climb') {
      const y = floors[climb.f][2],
        d = sign(y - p.y) * Math.min(abs(y - p.y), dt * climbSpeed);
      p.y += d;
      p.phase += (d * PI) / 10;
      if (abs(p.y - y) < 0.001) {
        p.f = climb.f;
        if (climb.x === -112) {
          state('board');
          face(1);
        } else state('idle');
      }
    } else if (p.state === 'cross') {
      p.x = Math.max(-112, p.x - dt * deckSpeed);
      p.phase += dt * 8;
      if (p.x === -112) {
        state('climb');
        face(1);
      }
    } else if (p.state === 'board') {
      p.x = Math.min(floors[p.f][0], p.x + dt * deckSpeed);
      p.phase += dt * 8;
      if (p.x >= floors[p.f][0]) state(climb.wet ? 'shake' : 'idle');
    } else if (length[p.state]) {
      // Carry a running takeoff through anticipation and recovery.
      if ((p.state === 'prep' || p.state === 'land') && dx && inside < 0) {
        const [lo, hi] = floors[p.f];
        const x = clamp(p.x + dx * cfg.speed * dt, lo, hi);
        p.phase += (abs(x - p.x) * PI) / strideLength();
        p.x = x;
        face(dx);
      }
      if (p.state === 'door' && p.t >= 0.16 && p.t - dt < 0.16) inside = inside === p.f ? -1 : p.f;
      if (p.t >= length[p.state]) {
        if (p.state === 'prep') launch(false);
        else if (p.state === 'splash') state('swim');
        else if (p.state === 'land' && dx && inside < 0) {
          p.v = dx * cfg.speed;
          state('walk');
        } else {
          if (p.state === 'water' || p.state === 'harvest') next = p.state === 'water' ? 'harvest' : 'water';
          state('idle');
        }
      }
    } else {
      if (pending) {
        navigate(pending);
        pending = null;
      }
      const step = route[0];
      let d = dx;
      if (step && step.s !== 'walk') {
        route.shift();
        p.v = 0;
        if (step.s === 'dive') launch(true);
        else {
          if (step.s === 'cross') {
            climb = { x: -112, f: step.f };
            face(-1);
          }
          if (step.s === 'climb') {
            climb = step;
            face(1);
          }
          if (step.s === 'door') face(p.f === 2 ? -1 : 1);
          if (inside === 2 && step.s !== 'door') face(-1);
          state(step.s);
        }
      } else {
        if (step) d = sign(step.x - p.x);
        if (!step && inside >= 0 && ((inside === 0 && d < 0) || (inside === 2 && d > 0 && p.x >= -40))) {
          exitRoom();
          return;
        }
        face(d);
        p.v = approach(p.v, d * cfg.speed, calm ? 40 : 17, dt);
        if (abs(p.v) < 0.35) p.v = 0;
        let x = p.x + p.v * dt;
        if (step && (step.x - x) * d <= 0) {
          x = step.x;
          route.shift();
          p.v = 0;
        }
        const [a, b] = floors[p.f];
        if (!step && d < 0 && x < a && p.f !== 2) {
          launch(true);
          return;
        }
        if (!step && d > 0 && x > b && p.f === 0 && inside < 0) {
          launch(true);
          face(1);
          air.vx = 115;
          return;
        }
        x = clamp(x, inside === 0 ? 103 : a, inside === 2 ? -39 : b);
        // Vary stride gently with distance, independent of frame rate.
        p.phase += (abs(x - p.x) * PI) / strideLength();
        state(x !== p.x ? 'walk' : 'idle');
        p.x = x;
      }
    }
    p.amount = approach(
      p.amount,
      p.state === 'walk'
        ? Math.min(1, abs(p.v) / cfg.speed)
        : ['cross', 'board'].includes(p.state) || (p.state === 'land' && dx && p.t > 0.035 && inside < 0)
          ? 1
          : 0,
      13,
      dt
    );
    p.lag = approach(p.lag, p.amount * p.dir, 7, dt);
    advanceArms(dt);
  }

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
      s === 'idle' && arms.every(l => abs(l.upper) + abs(l.lower) < 0.005) && a < 0.005 && abs(lag) < 0.005 && !p.turn;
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

  const ink = '#594556',
    cream = '#ffedbf',
    wood = '#ac6551',
    roof = '#d66b51',
    teal = '#386471';
  function fillOval(c, x, y, w, h, color) {
    ell(c, x, y, w, h);
    c.fillStyle = color;
    c.fill();
  }
  function poly(c, color, ...points) {
    c.beginPath();
    for (let i = 0; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    c.closePath();
    c.fillStyle = color;
    c.fill();
    c.stroke();
  }
  function gradient(c, y, b, ...colors) {
    const g = c.createLinearGradient(0, y, 0, b);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function paintBoat(c) {
    c.lineJoin = c.lineCap = 'round';
    c.strokeStyle = ink;
    c.lineWidth = 1;
    // Mast, pennant and nest.
    box(c, 108, -176, 4, 150, '#bf815b', 2);
    poly(c, '#dd6554', 109, -172, 75, -164, 84, -160, 77, -153, 109, -158);
    line(c, cream, 1, 101, -169, 101, -158);
    for (let i = 0; i < 4; i++)
      line(c, i % 2 ? wood : ink, 2, 99 + i, -145 + i * 2, 110, -141 + i, 121 - i, -145 + i * 2);
    for (let i of [-3, 2]) fillOval(c, 110 + i, -146, 2.4, 3.1, '#fff9df');
    c.beginPath();
    c.moveTo(8, -139);
    c.quadraticCurveTo(62, -85, 110, -155);
    c.stroke();
    for (let i = 1; i < 9; i++) {
      const t = i / 9,
        x = 8 + 104 * t - 2 * t * t,
        y = -139 + 108 * t - 124 * t * t;
      line(c, ink, 0.65, x, y, x, y + 4);
      fillOval(c, x, y + 5, 2.2, 3, '#fff7b3');
    }
    // Curved hull and waterline trim.
    poly(c, '#36596a', -120, -28, 140, -28, 129, -9, 111, 2, -94, 2, -113, -9);
    poly(c, '#51858a', -118, -24, 136, -24, 130, -15, -114, -15);
    line(c, '#ffb578', 2, -111, -10, 127, -10);
    for (let x = -83; x < 110; x += 31) {
      circ(c, x, -18, 5);
      c.fillStyle = '#f8bc77';
      c.fill();
      c.stroke();
      fillOval(c, x, -18, 3, 3, '#34465c');
      fillOval(c, x - 1, -19, 1, 1, 'white');
    }
    function rail(a, b, y) {
      for (let x = a; x <= b; x += 14) box(c, x, y - 16, 2, 16, wood, 1);
      box(c, a - 1, y - 17, b - a + 4, 3, cream, 1);
    }
    rail(-96, -68, -28);
    rail(18, 60, -28);
    rail(-83, -69, -88);
    rail(-27, 10, -138);
    function windowPane(x, y, w, h) {
      box(c, x, y, w, h, cream, 2);
      box(c, x + 2, y + 2, w - 4, h - 4, '#84bdc0', 1);
      line(c, '#c8e3ce', 1.5, x + 4, y + h - 7, x + w - 5, y + 4);
      line(c, cream, 1.6, x + w / 2, y + 2, x + w / 2, y + h - 2);
      box(c, x - 1, y + h - 1, w + 2, 2, wood, 0.7);
    }
    for (const [x, y, w, h] of [
      [-68, -85, 83, 57],
      [-64, -134, 72, 46],
      [69, -72, 53, 44]
    ]) {
      box(c, x, y, w, h, '#f6cf97', 2);
      for (let j = y + 6; j < y + h; j += 6) line(c, '#d39771', 0.55, x + 1, j, x + w - 1, j);
      for (let k of [x + 1, x + w - 4]) box(c, k, y, 3, h, wood);
      box(c, x - 4, y - 5, w + 8, 6, roof, 2);
      box(c, x - 5, y - 6, w + 10, 2.5, '#f79369', 1);
    }
    windowPane(-59, -69, 29, 28);
    windowPane(-55, -125, 24, 23);
    box(c, -59, -42, 31, 5, wood, 1);
    for (let i = 0; i < 9; i++) {
      fillOval(c, -57 + i * 3.3, -44, 3, 3 + (i % 3), '#608864');
      if (i % 2) fillOval(c, -57 + i * 3.3, -48, 2, 2, '#ff885c');
    }
    for (const [x, y, w] of [
      [-120, -28, 260],
      [-86, -88, 102],
      [-89, -138, 105]
    ]) {
      box(c, x, y, w, 5, wood, 1);
      box(c, x - 1, y, w + 2, 2.3, cream, 1);
    }
    // Greenhouse interior.
    box(c, -86, -180, 56, 42, '#c2dfcb', 1);
    poly(c, '#8cc3bb', -90, -179, -76, -193, -40, -193, -26, -179);
    for (let x = -76; x <= -40; x += 12) line(c, teal, 1, x, -192, x + 4, -180);
    box(c, -89, -181, 62, 3, teal, 1);
    for (let x of [-84, -49, -32]) line(c, teal, 2, x, -178, x, -139);
    pot(c);
    // Cabin interior.
    box(c, 72, -70, 47, 42, '#b88063');
    box(c, 76, -63, 20, 13, cream, 1);
    box(c, 76, -44, 22, 16, wood);
    box(c, 74, -46, 26, 3, cream);
    fillOval(c, 87, -54, 5, 4, '#ec9d54');
    for (const [x, top, end] of [
      [-16, -138, -28],
      [-112, -88, 0]
    ]) {
      for (let side of [-4, 4]) box(c, x + side - 1, top, 2, end - top, '#f5ba76', 1);
      for (let j = end - 5; j > top; j -= 8) box(c, x - 4, j, 8, 1.8, cream, 0.6);
    }
    line(c, ink, 1.3, -112, -87, -82, -87);
    line(c, ink, 1.3, -112, -28, -92, -28);
  }
  function pot(c) {
    box(c, -78, -149, 15, 11, roof, 2);
    box(c, -80, -151, 19, 4, '#f39463', 1);
    for (let i = -1; i <= 1; i++) {
      line(c, '#486954', 1, -70, -151, -70 + i * 6, -160);
      fillOval(c, -70 + i * 6, -160, 3.4, 4, '#52855e');
      fillOval(c, -70 + i * 6, -162, 2.5, 2.5, i ? '#ef7357' : '#ffcb55');
    }
  }
  function front(c, f) {
    const x = entrances[f] - 8,
      y = floors[f][2];
    c.save();
    c.globalAlpha = 1 - doors[f];
    c.strokeStyle = ink;
    c.lineWidth = 1;
    if (f === 0) {
      box(c, 72, -70, 30, 42, '#f1c692');
      box(c, 76, -62, 21, 21, cream, 2);
      box(c, 78, -60, 17, 17, '#74aeb4');
      line(c, cream, 2, 86, -59, 86, -44);
    } else {
      box(c, -85, -178, 37, 39, '#9ad6ce66');
      line(c, teal, 1, -66, -178, -66, -139);
      line(c, teal, 1, -85, -163, -48, -163);
      line(c, '#fff9dfaa', 2, -82, -165, -73, -175);
    }
    const w = 16 - 14 * doors[f];
    box(c, x, y - 42, w, 42, teal, 1);
    box(c, x + 1, y - 39, w - 2, 17, cream, 1);
    fillOval(c, x + w * 0.77, y - 17, 1.45, 1.45, '#ffce64');
    c.restore();
  }
  let W,
    H,
    scale,
    cx = 0,
    cy = 180,
    dpr,
    back,
    boat,
    scenery,
    sceneScale;
  function resize() {
    W = innerWidth;
    H = innerHeight;
    if (!manualZoom) {
      sliders.zoom.value = W > H ? 1.15 : 1.45;
      sliders.zoom.oninput();
    }
    dpr = Math.min(1.5, devicePixelRatio);
    scenery = null;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    back = surface(W, H, dpr);
    const c = back;
    c.fillStyle = gradient(c, 0, H * 0.72, '#95cbd1', '#f8d6bb', '#ffebbe');
    c.fillRect(0, 0, W, H);
    const sun = Math.min(W, H) * 0.075;
    fillOval(c, W * 0.77, H * 0.26, sun * 1.25, sun * 1.25, '#fff3c844');
    fillOval(c, W * 0.77, H * 0.26, sun, sun, '#fff3cf');
    for (let i = 0; i < 8; i++) {
      let x = ((i * 0.618) % 1) * W,
        y = H * (0.19 + ((i * 0.149) % 0.36));
      c.beginPath();
      for (let j = -3; j <= 3; j++) {
        const xx = x + j * sun * 0.52,
          r = sun * (0.44 - abs(j) * 0.114);
        c.moveTo(xx + sun * 0.77, y);
        c.ellipse(xx, y - r * 0.55, sun * 0.77, r, 0, 0, PI * 2);
      }
      c.fillStyle = '#fff5dc88';
      c.fill();
    }
    for (let i = 0; i < 3; i++) {
      let x = W * 0.27 + i * 17,
        y = H * 0.24 - (i % 2) * 9;
      line(c, '#715b65', 1.5, x - 5, y - 2, x, y + 1, x + 4, y - 3);
    }
  }
  resize();
  window.addEventListener('resize', resize);
  function buildScene() {
    const span = W / scale / 2 + 165,
      depth = H / scale / 2 + 32;
    // The sky stays fixed. The rest of the scenery moves as a single layer.
    sceneScale = scale;
    const c = surface(span * 2, depth + 202, Math.min(3, scale * dpr));
    c.translate(span, 202);
    scenery = { image: c.canvas, span, depth };
    c.lineJoin = c.lineCap = 'round';
    for (let j = 0; j < 3; j++) {
      const color = ['#c0b8b1', '#93adab', '#66979a'][j];
      c.fillStyle = c.strokeStyle = color;
      c.lineWidth = 0.5;
      c.beginPath();
      for (let x = Math.floor(-span) - 6; x <= span + 6; x += 3) {
        const y = -(3 - j) * (14 + 7 * sin(x * 0.027 + j) + 4 * cos(x * 0.047) + 2 * sin(x * 0.076 + j));
        c.lineTo(x, y);
      }
      c.lineTo(span + 6, 1);
      c.lineTo(-span - 6, 1);
      c.fill();
    }
    c.fillStyle = gradient(c, 0, (H * 0.47) / scale, '#a4d9c8', '#579ca8', '#285c77');
    c.fillRect(-span - 1, 0, 2 * span + 2, depth);
    c.fillStyle = '#ffefbc';
    c.fillRect(-span, 0, 2 * span, 1);
    for (let i = 0; i < 110; i++) {
      let x = -span + ((i * 0.618) % 1) * 2 * span,
        y = 2 + (((i * 0.137) % 1) ** 2 * H) / scale;
      c.fillStyle = i % 4 ? '#fff5cf66' : '#387c9066';
      c.fillRect(x, y, 4 + (i % 16), 0.8);
    }
    if (!boat) {
      boat = surface(280, 204, 5);
      boat.translate(130, 198);
      paintBoat(boat);
    }
    c.save();
    c.scale(1, -0.5);
    c.globalAlpha = 0.19;
    c.drawImage(boat.canvas, -130, -198, 280, 204);
    c.restore();
    c.drawImage(boat.canvas, -130, -198, 280, 204);
  }
  function render() {
    const c = ctx;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.drawImage(back.canvas, 0, 0);
    c.setTransform(scale * dpr, 0, 0, scale * dpr, (W / 2 - cx * scale) * dpr, (H / 2 - cy * scale) * dpr);
    c.translate(0, 252);
    if (!scenery || sceneScale !== scale) buildScene();
    c.drawImage(scenery.image, -scenery.span, -202, 2 * scenery.span, scenery.depth + 202);
    c.lineJoin = c.lineCap = 'round';
    front(c, 0);
    front(c, 2);
    const m = pose(),
      img = sprite(m);
    const y = m.swim ? 22 : p.y;
    if (!m.swim) {
      c.save();
      c.globalAlpha = 0.24;
      c.scale(p.dir, -0.5);
      c.drawImage(img, p.x * p.dir - 40, p.y - 52, 80, 64);
      c.restore();
    }
    c.save();
    if (m.swim) {
      c.beginPath();
      c.rect(p.x - 40, -60, 80, 64);
      c.clip();
    }
    c.translate(p.x, y);
    c.scale(p.dir, 1);
    if (['idle', 'walk', 'door', 'land', 'water', 'harvest'].includes(p.state)) fillOval(c, 0, 0, 9, 1.6, '#39214045');
    c.drawImage(img, -40, -52, 80, 64);
    if (m.bucket && m.pour > 0.65) {
      for (let i = 0; i < 8; i++)
        fillOval(c, 22 + sin(i) * 2, -13 + ((time * 2 + i / 8) % 1) * 13, 0.8, 1.5, '#2987aa');
    }
    if (m.bend > 0.6) fillOval(c, 17, -9, 3, 3, '#eb6950');
    if (m.swim) fillOval(c, 0, -20, 16, 1.8, '#eaffec');
    if (p.state === 'splash' || m.shake) {
      let u = p.t / length[p.state];
      for (let i = -5; i <= 5; i++)
        fillOval(c, i * (2 + u * 4), -21 - 4 * u * (1 - u) * (9 + (i % 3) * 6), 1, 1.8, '#d4fffc');
    }
    c.restore();
    const goal = route.filter(a => a.s === 'walk').at(-1);
    if (goal && route.length === 1 && !['climb', 'cross', 'board'].includes(p.state)) {
      fillOval(c, goal.x, p.y - 2, 4, 1.5, cream);
    }
    const hint =
      (inside === 2 && p.x < -47) || (inside < 0 && !((p.f === 0 && p.x > 75) || (p.f === 2 && p.x < -24)))
        ? next === 'water'
          ? 'Siram'
          : 'Panen'
        : inside >= 0
          ? 'Keluar'
          : 'Masuk';
    const msg = m.swim
      ? 'Kembali ke tangga buritan'
      : W > 950
        ? '← → Jalan    ·    ↑ ↓ Tangga    ·    Spasi Lompat    ·    E ' + hint
        : 'Ketuk tujuan   ·   Aksi untuk ' + hint.toLowerCase();
    if ($('#hint').textContent !== msg) $('#hint').textContent = msg;
  }

  const touches = new Map();
  let pinch = 0,
    startZoom;
  function distance() {
    const [a, b] = touches.values();
    return Math.hypot(a.x - b.x, a.y - b.y);
  }
  canvas.onpointerdown = e => {
    canvas.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size === 2) {
      pinch = distance();
      startZoom = cfg.zoom;
    }
  };
  canvas.onpointermove = e => {
    if (!touches.has(e.pointerId) || touches.size !== 2) return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    zoom((startZoom * distance()) / pinch);
  };
  canvas.onpointerup = e => {
    if (!pinch && touches.size === 1) tap(cx + (e.clientX - W / 2) / scale, cy - 252 + (e.clientY - H / 2) / scale);
    touches.delete(e.pointerId);
    if (!touches.size) pinch = 0;
  };
  canvas.onpointercancel = () => {
    touches.clear();
    pinch = 0;
  };
  function release(key) {
    keys.delete(key);
  }
  for (const b of document.querySelectorAll('[data-key]')) {
    b.onpointerdown = e => {
      b.setPointerCapture(e.pointerId);
      b.classList.add('down');
      press(b.dataset.key);
    };
    b.onpointerup =
      b.onpointercancel =
      b.onlostpointercapture =
        () => {
          b.classList.remove('down');
          release(b.dataset.key);
        };
  }
  window.onkeydown = e => {
    if (
      !['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'Space', 'KeyE'].includes(e.code) ||
      e.target.matches('input,textarea')
    )
      return;
    e.preventDefault();
    if (!e.repeat) press(e.code);
  };
  window.onkeyup = e => release(e.code);
  window.onblur = () => {
    keys.clear();
    touches.clear();
    pinch = 0;
  };
  let last = 0;
  function frame(now) {
    const dt = last ? Math.min(0.08, (now - last) / 1000) : 0;
    for (let left = dt; left > 0; left -= 1 / 120) update(Math.min(left, 1 / 120));
    scale = Math.min(W / 480, H / 360) * cfg.zoom;
    const follow = clamp((cfg.zoom - 1) * 1.4, 0, 1);
    const fx = clamp(
      p.x * (W > H ? follow : clamp((cfg.zoom - 1) * 0.85, 0, 1)),
      -Math.max(0, 166 - (W / scale) * 0.31),
      Math.max(0, 166 - (W / scale) * 0.31)
    );
    const foot = p.state === 'air' ? floors[p.f][2] : p.y;
    const fy = 180 + follow * (252 + foot - 26 - 180);
    cx = last ? approach(cx, fx, 6, dt) : fx;
    cy = last ? approach(cy, fy, 6, dt) : fy;
    last = now;
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { p, cfg, doors, view: () => ({ cx, cy, scale, inside, next, calm, route }) };
})();
