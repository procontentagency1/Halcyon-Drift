'use strict';
/* Halcyon Drift · 18-sound.js
   Generative music, ambience and sound effects (AU).
   All files share one scope and load in order from index.html; see AGENTS.md. */

/* ================= sound: generative music, ambience, effects ================= */
const AU = (() => {
  const KEYA = 'visual:halcyon-drift-audio',
    VOL = { music: 0.55, amb: 0.8, sfx: 0.9 };
  let pref = { on: 1, music: 0.7, amb: 0.7, sfx: 0.8 };
  try {
    Object.assign(pref, JSON.parse(localStorage.getItem(KEYA) || '{}'));
  } catch (e) {}
  let ac = null,
    out,
    bus = {},
    mIn,
    mF,
    fogGain,
    aF,
    nb,
    rev,
    wG,
    windF,
    windG,
    crackleG;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12),
    R = Math.random;
  function impulse(dur, dec) {
    const n = Math.floor(ac.sampleRate * dur),
      b = ac.createBuffer(2, n, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      for (let i = 0; i < n; i++) d[i] = (R() * 2 - 1) * Math.pow(1 - i / n, dec);
    }
    return b;
  }
  function noise() {
    const n = ac.sampleRate * 4,
      b = ac.createBuffer(1, n, ac.sampleRate),
      d = b.getChannelData(0);
    let l = 0;
    for (let i = 0; i < n; i++) {
      const w = R() * 2 - 1;
      l = (l + 0.02 * w) / 1.02;
      d[i] = l * 3.5;
    }
    return b;
  }
  function wnoise() {
    const n = ac.sampleRate,
      b = ac.createBuffer(1, n, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = R() * 2 - 1;
    return b;
  }
  let wn;
  function init() {
    if (ac) return true;
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return false;
    try {
      if (window.__hdAC) window.__hdAC.close();
    } catch (e) {}
    try {
      ac = new C();
    } catch (e) {
      return false;
    }
    window.__hdAC = ac;
    const comp = ac.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 3;
    comp.connect(ac.destination);
    out = ac.createGain();
    out.gain.value = pref.on ? 1 : 0;
    out.connect(comp);
    rev = ac.createConvolver();
    rev.buffer = impulse(3.4, 2.6);
    const rg = ac.createGain();
    rg.gain.value = 0.5;
    rev.connect(rg);
    rg.connect(out);
    for (const k of ['music', 'amb', 'sfx']) {
      const g = ac.createGain();
      g.gain.value = pref[k] * VOL[k];
      g.connect(out);
      bus[k] = g;
      const sd = ac.createGain();
      sd.gain.value = k === 'music' ? 0.55 : k === 'sfx' ? 0.25 : 0.15;
      g.connect(sd);
      sd.connect(rev);
    }
    mF = ac.createBiquadFilter();
    mF.type = 'lowpass';
    mF.frequency.value = 6000;
    fogGain = ac.createGain();
    mF.connect(fogGain);
    fogGain.connect(bus.music);
    mIn = mF;
    aF = ac.createBiquadFilter();
    aF.type = 'lowpass';
    aF.frequency.value = 5000;
    aF.connect(bus.amb);
    nb = noise();
    wn = wnoise();
    // water bed with slow swells
    const ws = ac.createBufferSource();
    ws.buffer = nb;
    ws.loop = true;
    const wf = ac.createBiquadFilter();
    wf.type = 'lowpass';
    wf.frequency.value = 480;
    wG = ac.createGain();
    wG.gain.value = 0.32;
    ws.connect(wf);
    wf.connect(wG);
    wG.connect(aF);
    for (const [f, a] of [
      [0.09, 0.1],
      [0.047, 0.07]
    ]) {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = f;
      g.gain.value = a;
      o.connect(g);
      g.connect(wG.gain);
      o.start();
    }
    ws.start();
    // soft wind
    const wi = ac.createBufferSource();
    wi.buffer = nb;
    wi.loop = true;
    wi.playbackRate.value = 1.7;
    windF = ac.createBiquadFilter();
    windF.type = 'bandpass';
    windF.frequency.value = 650;
    windF.Q.value = 0.8;
    windG = ac.createGain();
    windG.gain.value = 0.05;
    wi.connect(windF);
    windF.connect(windG);
    windG.connect(aF);
    {
      const o = ac.createOscillator(),
        g = ac.createGain();
      o.frequency.value = 0.033;
      g.gain.value = 260;
      o.connect(g);
      g.connect(windF.frequency);
      o.start();
    }
    wi.start(1);
    // radio crackle (cabin)
    const cr = ac.createBufferSource();
    cr.buffer = wn;
    cr.loop = true;
    const cf = ac.createBiquadFilter();
    cf.type = 'highpass';
    cf.frequency.value = 3500;
    crackleG = ac.createGain();
    crackleG.gain.value = 0;
    cr.connect(cf);
    cf.connect(crackleG);
    crackleG.connect(bus.music);
    cr.start();
    nextT = ac.currentTime + 0.2;
    return true;
  }
  function unlock() {
    if (!init()) return;
    if (ac.state !== 'running') ac.resume().catch(() => {});
  }
  // ---- small synth helpers ----
  function env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }
  function tone(dest, f, t, { type = 'sine', a = 0.005, dec = 0.5, g = 0.1, f2 = null, ft = 0.1, pan = 0 } = {}) {
    const o = ac.createOscillator(),
      gg = ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + ft);
    env(gg, t, a, g, dec);
    let n = gg;
    if (pan && ac.createStereoPanner) {
      const p = ac.createStereoPanner();
      p.pan.value = pan;
      gg.connect(p);
      n = p;
    }
    o.connect(gg);
    n.connect(dest);
    o.start(t);
    o.stop(t + a + dec + 0.05);
  }
  function burst(
    dest,
    t,
    { type = 'bandpass', f = 800, q = 1, a = 0.005, dec = 0.2, g = 0.2, f2 = null, white = false, rate = 1 } = {}
  ) {
    const s = ac.createBufferSource();
    s.buffer = white ? wn : nb;
    s.playbackRate.value = rate;
    const fl = ac.createBiquadFilter();
    fl.type = type;
    fl.frequency.setValueAtTime(f, t);
    fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + dec);
    const gg = ac.createGain();
    env(gg, t, a, g, dec);
    s.connect(fl);
    fl.connect(gg);
    gg.connect(dest);
    s.start(t, R() * 2);
    s.stop(t + a + dec + 0.05);
  }
  // ---- instruments ----
  const VOICE = {
    kal(f, t, v) {
      tone(mIn, f, t, { dec: 1.3, g: 0.16 * v });
      tone(mIn, f, t, { type: 'triangle', dec: 0.25, g: 0.06 * v });
      tone(mIn, f * 5.4, t, { dec: 0.08, g: 0.025 * v });
    },
    bell(f, t, v) {
      tone(mIn, f, t, { dec: 2.6, g: 0.12 * v });
      tone(mIn, f * 2.76, t, { dec: 1.1, g: 0.035 * v });
      tone(mIn, f * 5.4, t, { dec: 0.4, g: 0.012 * v });
    },
    box(f, t, v) {
      tone(mIn, f * 2, t, { dec: 1.5, g: 0.08 * v });
      tone(mIn, f * 4, t, { dec: 0.5, g: 0.02 * v });
    },
    ep(f, t, v) {
      tone(mIn, f, t, { a: 0.01, dec: 1.9, g: 0.13 * v });
      tone(mIn, f * 2, t, { a: 0.01, dec: 0.6, g: 0.03 * v });
      tone(mIn, f, t, { type: 'triangle', a: 0.01, dec: 0.9, g: 0.03 * v });
    }
  };
  let pads = [];
  function pad(notes, t, dur, g, cut) {
    for (const p of pads) {
      try {
        p.g.gain.cancelScheduledValues(t);
        p.g.gain.setTargetAtTime(0, t, 0.6);
        p.o.forEach(o => o.stop(t + 3));
      } catch (e) {}
    }
    pads = [];
    const fl = ac.createBiquadFilter();
    fl.type = 'lowpass';
    fl.frequency.value = cut;
    fl.connect(mIn);
    for (const m of notes) {
      const gg = ac.createGain();
      gg.gain.setValueAtTime(0, t);
      gg.gain.linearRampToValueAtTime(g, t + 1.6);
      gg.gain.setTargetAtTime(0, t + dur, 0.9);
      gg.connect(fl);
      const os = [];
      for (const d of [-7, 7]) {
        const o = ac.createOscillator();
        o.type = 'triangle';
        o.frequency.value = hz(m);
        o.detune.value = d;
        o.connect(gg);
        o.start(t);
        o.stop(t + dur + 4);
        os.push(o);
      }
      pads.push({ g: gg, o: os });
    }
  }
  // ---- songs (one per mood; the HUD names them) ----
  const SONGS = {
    // Gullrest Islet (0.7.3): slow, warm and a little salty, with space between the notes
    islet: {
      bpm: 60,
      ch: [
        [43, 55, 59, 62, 66],
        [48, 55, 60, 64, 67],
        [45, 57, 60, 64, 69],
        [47, 54, 59, 62, 66]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 69,
      pl: 0.2,
      v: 'kal',
      pad: 0.03,
      cut: 1500,
      bass: 0.085
    },
    stall: {
      bpm: 68,
      ch: [
        [43, 59, 62, 69],
        [48, 55, 64, 67],
        [45, 55, 60, 64],
        [50, 57, 60, 66]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 67,
      pl: 0.27,
      v: 'kal',
      pad: 0.02,
      cut: 1300,
      bass: 0.09,
      shake: 1
    },
    lagoon: {
      bpm: 54,
      ch: [
        [45, 57, 60, 64],
        [41, 57, 60, 67],
        [48, 55, 62, 64],
        [43, 55, 59, 62]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 60,
      pl: 0.22,
      v: 'kal',
      pad: 0.034,
      cut: 1150,
      bass: 0.075
    },
    morning: {
      bpm: 58,
      ch: [
        [41, 57, 60, 64],
        [40, 55, 59, 62],
        [38, 57, 60, 64],
        [43, 55, 59, 64]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 60,
      pl: 0.26,
      v: 'kal',
      pad: 0.026,
      cut: 1500,
      bass: 0.1
    },
    day: {
      bpm: 72,
      ch: [
        [38, 57, 61, 64],
        [47, 54, 57, 62],
        [43, 55, 59, 62],
        [45, 57, 59, 64]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 62,
      pl: 0.4,
      v: 'kal',
      pad: 0.022,
      cut: 1800,
      bass: 0.11,
      shake: 1
    },
    dusk: {
      bpm: 62,
      ch: [
        [39, 58, 62, 65],
        [36, 55, 58, 62],
        [44, 56, 60, 63],
        [46, 58, 62, 65]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 63,
      pl: 0.3,
      v: 'bell',
      pad: 0.028,
      cut: 1300,
      bass: 0.1
    },
    night: {
      bpm: 52,
      ch: [
        [45, 52, 60, 64],
        [41, 53, 57, 64],
        [48, 55, 59, 64],
        [43, 55, 59, 62]
      ],
      sc: [0, 3, 5, 7, 10],
      key: 69,
      pl: 0.22,
      v: 'box',
      pad: 0.03,
      cut: 1100,
      bass: 0.09
    },
    dive: {
      bpm: 50,
      ch: [
        [38, 57, 60, 64],
        [46, 53, 57, 62],
        [43, 53, 57, 62],
        [45, 55, 59, 64]
      ],
      sc: [0, 3, 5, 7, 10],
      key: 62,
      pl: 0.2,
      v: 'bell',
      pad: 0.036,
      cut: 900,
      bass: 0.1
    },
    cabin: {
      bpm: 68,
      ch: [
        [43, 55, 59, 62, 66],
        [40, 55, 59, 62, 66],
        [48, 55, 59, 62, 64],
        [50, 57, 59, 62, 66]
      ],
      sc: [0, 2, 4, 7, 9],
      key: 67,
      pl: 0.34,
      v: 'ep',
      pad: 0.016,
      cut: 1600,
      bass: 0.12,
      hat: 1
    }
  };
  SONGS.hold = { ...SONGS.cabin, bpm: 58, key: 55, v: 'kal', hat: 0, cut: 980 };
  function mood() {
    if (scene === 'aboard' && kettle.below()) return 'hold';
    if (scene === 'aboard' && kettle.inRoom()) return 'cabin';
    if (scene === 'dive') return 'dive';
    if (scene === 'cabin') return 'cabin';
    if (scene === 'shore' && isletOn()) return 'islet';
    if (scene === 'shore' && nightStallOpen()) return 'stall';
    if (scene === 'sea' && Math.abs(S.boatX - LAGOON_X) < 160) return 'lagoon';
    const h = (S.time / 60) % 24;
    return h < 6 ? 'night' : h < 9 ? 'morning' : h < 17 ? 'day' : h < 20 ? 'dusk' : 'night';
  }
  let nextT = 0,
    step = 0,
    cur = null,
    mel = 76;
  function playStep(t) {
    const md = mood();
    if (md !== cur) {
      cur = md;
      step = 0;
    }
    const s = SONGS[cur],
      bd = 60 / s.bpm,
      pos = step % 16,
      ch = s.ch[Math.floor(step / 16) % 4];
    if (pos === 0) {
      pad(ch.slice(1), t, bd * 8 + 0.4, s.pad, s.cut);
      tone(mIn, hz(ch[0]), t, { a: 0.02, dec: bd * 4, g: s.bass });
    }
    if (pos === 8 && (s.shake || s.hat)) tone(mIn, hz(ch[0]), t, { a: 0.02, dec: bd * 2.5, g: s.bass * 0.6 });
    if (s.hat && pos % 2 === 1) burst(mIn, t, { type: 'highpass', f: 7000, dec: 0.04, g: 0.03, white: true });
    if (s.shake && pos % 4 === 2)
      burst(mIn, t, { type: 'highpass', f: 5000, a: 0.02, dec: 0.07, g: 0.025, white: true });
    let p = s.pl * (pos % 2 ? 0.45 : 1.2);
    if (pos === 0) p = 0.8;
    if (R() < p) {
      const cands = [];
      for (let o = -12; o <= 24; o += 12)
        for (const d of s.sc) {
          const m = s.key + d + o;
          if (m >= 69 && m <= 88) cands.push(m);
        }
      const near = cands.filter(m => Math.abs(m - mel) <= 5 && m !== mel);
      let m =
        (near.length && R() < 0.8 ? near : cands)[
          Math.floor(R() * (near.length && R() < 0.8 ? near.length : cands.length))
        ] || mel;
      if (pos === 0) {
        const ct = ch.slice(1).map(x => {
          while (x < 69) x += 12;
          return x;
        });
        m = ct[Math.floor(R() * ct.length)];
      }
      mel = m;
      VOICE[s.v](hz(m), t + R() * 0.015, 0.7 + R() * 0.3);
      if (R() < 0.12 && pos % 2 === 0)
        VOICE[s.v](hz(m + (s.sc.includes((m - s.key + 36 + 7) % 12) ? 7 : 5)), t + bd * 0.5, 0.45);
    }
  }
  // ---- ambience events ----
  let lapT = 1,
    crT = 3,
    birdT = 6,
    bubT = 1,
    engT = 0,
    footT = 0,
    ratT = 0,
    creakT = 0,
    lastCoins = null,
    lastWalk = 0;
  function update(dt) {
    if (!ac || ac.state !== 'running') return;
    const t = ac.currentTime;
    while (nextT < t + 0.3) {
      if (nextT < t - 0.5) nextT = t;
      playStep(nextT);
      nextT += 30 / SONGS[mood()].bpm;
      step++;
    }
    const P = palette(S.time),
      sea = scene === 'sea',
      indoor = scene === 'cabin' || (scene === 'aboard' && (kettle.inRoom() || kettle.below()));
    fogGain.gain.setTargetAtTime(sea ? 1 - 0.35 * Math.abs(edgeFog()) : 1, t, 0.3);
    aF.frequency.setTargetAtTime(scene === 'dive' ? 280 : indoor ? 700 : 5000, t, 0.4);
    mF.frequency.setTargetAtTime(indoor ? 2600 : scene === 'dive' ? 1400 : 6000, t, 0.4);
    crackleG.gain.setTargetAtTime(scene === 'cabin' ? 0.006 : 0, t, 0.5);
    windG.gain.setTargetAtTime(sea ? 0.035 + (1 - P.li) * 0.03 : 0.02, t, 1);
    // water lapping
    if ((lapT -= dt) <= 0) {
      lapT = 1.2 + R() * 2.8;
      if (scene !== 'dive')
        burst(aF, t, {
          f: 380 + R() * 420,
          q: 1.4,
          a: 0.09,
          dec: 0.45 + R() * 0.4,
          g: (0.16 + R() * 0.12) * (sea ? 1 : 0.35),
          f2: 260
        });
    }
    // night crickets / day birds
    if ((crT -= dt) <= 0) {
      crT = 0.8 + R() * 2.2;
      if (P.li > 0.45 && scene !== 'dive') {
        const f = 4100 + R() * 600,
          pn = R() * 1.4 - 0.7,
          n = 2 + Math.floor(R() * 3);
        for (let i = 0; i < n; i++) tone(aF, f, t + i * 0.075, { a: 0.004, dec: 0.045, g: 0.018, pan: pn });
      }
    }
    if ((birdT -= dt) <= 0) {
      birdT = 5 + R() * 12;
      if (P.li < 0.3 && (sea || (scene === 'shore' && isletOn()))) {
        const pn = R() * 1.6 - 0.8,
          n = 2 + Math.floor(R() * 3),
          b0 = 2300 + R() * 900;
        for (let i = 0; i < n; i++)
          tone(aF, b0, t + i * 0.14, { a: 0.01, dec: 0.09, g: 0.022, f2: b0 * (1.25 + R() * 0.2), ft: 0.07, pan: pn });
      }
    }
    if (scene === 'dive' && (bubT -= dt) <= 0) {
      bubT = 0.3 + R() * 1.2;
      const f = 300 + R() * 300;
      tone(bus.sfx, f, t, { a: 0.004, dec: 0.07, g: 0.035, f2: f * 2.6, ft: 0.06, pan: R() - 0.5 });
    }
    if (scene === 'cabin' && Math.abs(CH.x + 72) < 60 && CH.f === 1 && R() < dt * 5)
      burst(bus.sfx, t, { type: 'highpass', f: 2500, dec: 0.015, g: 0.05, white: true });
    // engine putt-putt
    const sp = Math.abs(B.v);
    if (sea && sp > 4 && !paused) {
      engT -= dt;
      if (engT <= 0) {
        engT = 0.46 - Math.min(0.3, sp / 300);
        const g = 0.05 + Math.min(0.08, sp / 1200);
        tone(bus.sfx, 78, t, { a: 0.005, dec: 0.11, g, f2: 46, ft: 0.1 });
        burst(bus.sfx, t, { type: 'lowpass', f: 420, dec: 0.07, g: g * 1.4 });
      }
    } else engT = 0;
    // footsteps on wood
    const stp = Math.floor(CH.walk / Math.PI + 0.5);
    if (scene === 'cabin' && CH.amt > 0.35 && stp !== lastWalk) {
      {
        burst(bus.sfx, t, { f: 900 + R() * 300, q: 2, dec: 0.05, g: 0.14 });
        tone(bus.sfx, 160, t, { dec: 0.06, g: 0.05, f2: 90, ft: 0.05 });
      }
    }
    lastWalk = Math.floor(CH.walk / Math.PI + 0.5);
    // reel ratchet + line strain
    if (scene === 'dive' && D.state === 'reel' && D.reel) {
      if (I.act && (ratT -= dt) <= 0) {
        ratT = 1 / 15;
        burst(bus.sfx, t, { type: 'highpass', f: 3200, dec: 0.02, g: 0.09, white: true });
      }
      if (D.reel.ten > 78 && (creakT -= dt) <= 0) {
        creakT = 0.18;
        tone(bus.sfx, 120 + D.reel.ten * 2, t, { type: 'sawtooth', a: 0.02, dec: 0.12, g: 0.012 });
      }
    }
    // coins
    if (lastCoins !== null && S.coins !== lastCoins) sfx(S.coins > lastCoins ? 'coin' : 'buy');
    lastCoins = S.coins;
  }
  // ---- effects ----
  function sfx(n, v = 1) {
    if (!ac || ac.state !== 'running') return;
    const t = ac.currentTime,
      o = bus.sfx;
    switch (n) {
      case 'breakwater':
      case 'lagoon':
      case 'observatory': {
        const notes = { breakwater: [52, 47], lagoon: [67, 72], observatory: [81, 86] }[n];
        notes.forEach((note, i) =>
          tone(o, hz(note), t + i * 0.18, {
            type: n === 'breakwater' ? 'triangle' : 'sine',
            a: 0.02,
            dec: 0.5,
            g: 0.035
          })
        );
        break;
      }
      case 'islet': // arriving at Gullrest: two soft gull-like notes
        [76, 79].forEach((note, i) => tone(o, hz(note), t + i * 0.14, { a: 0.01, dec: 0.22, g: 0.025 }));
        break;
      case 'ringFog':
        burst(o, t, { f: 950, q: 0.7, a: 0.12, dec: 0.34, g: 0.045, f2: 430, white: true });
        break;
      case 'tap': // a soft wooden knock (0.6.2)
        burst(o, t, { f: 760 + R() * 80, q: 5, dec: 0.045, g: 0.11 });
        tone(o, 230, t, { dec: 0.06, g: 0.06, f2: 150, ft: 0.05 });
        break;
      case 'page': // a page turning, for paper panels (0.6.2)
        burst(o, t, { type: 'highpass', f: 1800, a: 0.04, dec: 0.16, g: 0.05, f2: 4200, white: true });
        burst(o, t + 0.12, { type: 'bandpass', f: 2600, q: 0.7, a: 0.02, dec: 0.12, g: 0.035, f2: 1500, white: true });
        break;
      case 'cast':
        burst(o, t, { f: 2200, q: 0.8, a: 0.05, dec: 0.28, g: 0.14, f2: 500, white: true });
        tone(o, 640, t + 0.34, { dec: 0.14, g: 0.12, f2: 160, ft: 0.12 });
        burst(o, t + 0.34, { type: 'lowpass', f: 1600, dec: 0.35, g: 0.22, f2: 300 });
        break;
      case 'reelup':
        burst(o, t, { f: 500, q: 0.8, a: 0.08, dec: 0.3, g: 0.12, f2: 2000, white: true });
        burst(o, t + 0.2, { type: 'lowpass', f: 1400, dec: 0.3, g: 0.15 });
        break;
      case 'nib':
        for (let i = 0; i < 2; i++) tone(o, 520, t + i * 0.09, { dec: 0.05, g: 0.05 });
        break;
      case 'bite':
        tone(o, 1046, t, { dec: 0.25, g: 0.1 });
        tone(o, 1568, t + 0.07, { dec: 0.35, g: 0.09 });
        burst(o, t, { type: 'lowpass', f: 1200, dec: 0.2, g: 0.15 });
        break;
      case 'snap':
        tone(o, 420, t, { type: 'sawtooth', dec: 0.35, g: 0.05, f2: 90, ft: 0.3 });
        burst(o, t, { type: 'highpass', f: 2500, dec: 0.06, g: 0.12, white: true });
        break;
      case 'catch':
        burst(o, t, { type: 'lowpass', f: 1800, dec: 0.5, g: 0.22, f2: 300 });
        [72, 76, 79, 84].forEach((m, i) => {
          tone(o, hz(m), t + 0.12 + i * 0.09, { dec: 1, g: 0.09 });
          tone(o, hz(m) * 5.4, t + 0.12 + i * 0.09, { dec: 0.07, g: 0.012 });
        });
        break;
      case 'pickup':
        tone(o, 420, t, { dec: 0.1, g: 0.08, f2: 1100, ft: 0.08 });
        tone(o, hz(88), t + 0.08, { dec: 0.4, g: 0.045 });
        tone(o, hz(93), t + 0.15, { dec: 0.5, g: 0.035 });
        break;
      case 'plip':
        tone(o, 700 + R() * 300, t, { dec: 0.08, g: 0.035 * v, f2: 250, ft: 0.07, pan: R() - 0.5 });
        burst(o, t, { type: 'lowpass', f: 1400, dec: 0.12, g: 0.05 * v });
        break;
      case 'coin':
        tone(o, 1975, t, { dec: 0.18, g: 0.05 });
        tone(o, 2637, t + 0.06, { dec: 0.3, g: 0.05 });
        break;
      case 'buy':
        tone(o, 880, t, { dec: 0.12, g: 0.05 });
        tone(o, 660, t + 0.07, { dec: 0.2, g: 0.05 });
        break;
      case 'plank':
        burst(o, t, { type: 'lowpass', f: 450, dec: 0.035, g: 0.04 });
        break;
      case 'gangway':
        burst(o, t, { f: 550, q: 4, a: 0.018, dec: 0.21, g: 0.055, f2: 310 });
        break;
      case 'cup':
        tone(o, 1250, t, { dec: 0.14, g: 0.035 });
        tone(o, 1860, t, { dec: 0.08, g: 0.018 });
        break;
      case 'dock':
        tone(o, 95, t, { dec: 0.25, g: 0.18, f2: 60, ft: 0.2 });
        burst(o, t, { type: 'lowpass', f: 500, dec: 0.2, g: 0.2 });
        tone(o, hz(84), t + 0.2, { dec: 1.6, g: 0.06 });
        tone(o, hz(84) * 2.76, t + 0.2, { dec: 0.6, g: 0.015 });
        break;
      case 'rungs':
        for (const d of [0, 0.2]) tone(o, 180, t + d, { dec: 0.09, g: 0.05, f2: 100, ft: 0.06 });
        break;
      case 'vent':
        tone(o, 420, t, { dec: 0.24, g: 0.04, f2: 680, ft: 0.12 });
        break;
      case 'brush':
        burst(o, t, { f: 1800, dec: 0.18, g: 0.04 });
        break;
      case 'pour':
        for (let i = 0; i < 4; i++) tone(o, 470 + i * 80, t + i * 0.06, { dec: 0.09, g: 0.025, f2: 820, ft: 0.05 });
        break;
      case 'fitted':
        for (const [i, m] of [67, 74].entries()) tone(o, hz(m), t + i * 0.25, { dec: 1.2, g: 0.05 });
        break;
      case 'door':
        burst(o, t, { f: 700, q: 6, a: 0.1, dec: 0.35, g: 0.05, f2: 450 });
        tone(o, 120, t + 0.38, { dec: 0.12, g: 0.12, f2: 70, ft: 0.1 });
        break;
      case 'chime':
        [79, 84, 86, 91].forEach((m, i) => tone(o, hz(m), t + i * 0.16, { dec: 1.4, g: 0.05 }));
        break;
      case 'goal':
        [76, 81, 88].forEach((m, i) => tone(o, hz(m), t + i * 0.1, { dec: 1, g: 0.06 }));
        break;
      case 'morning':
        [67, 72, 76, 79, 84].forEach((m, i) => tone(o, hz(m), t + i * 0.22, { dec: 1.8, g: 0.05 }));
        break;
    }
  }
  function setVol(k, v) {
    pref[k] = v;
    if (ac) bus[k].gain.setTargetAtTime(v * VOL[k], ac.currentTime, 0.05);
    savePref();
  }
  function toggle() {
    pref.on = pref.on ? 0 : 1;
    if (ac) out.gain.setTargetAtTime(pref.on, ac.currentTime, 0.05);
    savePref();
  }
  function savePref() {
    try {
      localStorage.setItem(KEYA, JSON.stringify(pref));
    } catch (e) {}
  }
  function menuHTML() {
    const row = (k, l) =>
      `<label class="vol"><span>${l}</span><input type="range" min="0" max="100" value="${Math.round(pref[k] * 100)}" data-vol="${k}" aria-label="${l} volume"></label>`;
    return `<div class="acts" style="justify-content:flex-start"><button class="btn big${pref.on ? '' : ' alt'}" data-act="snd">${pref.on ? 'Sound on' : 'Sound off'}</button></div>${row('music', 'Music')}${row('amb', 'Sea & wind')}${row('sfx', 'Effects')}`;
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', unlock, true);
  document.addEventListener('visibilitychange', () => {
    if (!ac) return;
    if (document.hidden) ac.suspend().catch(() => {});
    else ac.resume().catch(() => {});
  });
  document.addEventListener(
    'click',
    e => {
      const b = e.target.closest('button');
      if (b && b.id !== 'bAct') sfx('tap');
    },
    true
  );
  return {
    sfx,
    update,
    setVol,
    toggle,
    menuHTML,
    get pref() {
      return pref;
    },
    get state() {
      return ac ? ac.state : 'none';
    },
    get song() {
      return cur;
    }
  };
})();
