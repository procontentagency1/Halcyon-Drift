'use strict';

const RAFT_data = {
  span: 336,
  start: -194,
  rows: [
    [
      'Ladang',
      'Sea peach',
      'Lantern plum',
      'Sea lime',
      'Pearl fig',
      'Puffhen',
      'Kambing',
      'Siput laut',
      'Kelinci',
      'Rak jemur',
      'Bangku'
    ],
    ['Tambak garam', 'Perangkap', 'Bedeng apung'],
    ['Kebun tiram', 'Rumput laut', 'Keramba ikan', 'Berang-berang', 'Padang lamun']
  ],
  templates: [
    [[1, 0, 10], [0], [0]],
    [[8, 6, 5], [1], [3]],
    [[2, 7, 9], [2], [1]],
    [[3, 0, 4], [1], [2]],
    [[5, 6, 10], [2], [4]]
  ],
  seeds: ['Lobak', 'Wortel', 'Tomat'],
  fruit: ['', '#ff9778', '#d58bc5', '#bed569', '#ffe7b1'],
  residents: {
    5: ['Puffhen', 'Telur Puff', '#ce6751'],
    6: ['Kambing', 'Susu kambing', '#478684'],
    7: ['Siput laut', 'Lendir untuk sabun', '#8873a4'],
    8: ['Kelinci', 'Wol', '#b97969']
  },
  water: ['Garu garam', 'Tarik perangkap', 'Panen apung'],
  plants: ['Kangkung', 'Teratai', 'Seledri air'],
  traits: ['Manja', 'Pemalu', 'Lahap'],

  icons: {
    Peta: 'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6 3V5',
    Tata: 'M3 5h18v15H3zM3 12h18M12 5v15',
    Grow: 'M12 21V11Q11 3 21 3Q21 12 12 12M12 17Q2 17 3 8Q12 8 12 17',
    'Hari berikutnya': 'M3 18h18M2 21h20M6 15a6 6 0 0 1 12 0M12 3v3M3 6l2 2M21 6l-2 2M2 13h1m18 0h1',
    Siram: 'M5 10h12v10H5zM8 10V7a4 4 0 0 1 8 0v3M17 13l5-5-3 9h-2M5 11q-7 1 0 6',
    Benih: 'M12 21V10Q12 2 21 3Q21 12 12 12M12 17Q3 17 3 9Q12 9 12 17M4 21h16',
    Panen: 'M2 11h20l-3 9H5zM7 11l4-8m6 8-4-8M9 15v2m6-2v2',
    Tas: 'M5 8h14l2 13H3zM8 10V6a4 4 0 0 1 8 0v4M9 15h6'
  }
};

function RAFT_create(host) {
  const { canvas, p, model, go, visit, face, camera, recenter, resetView, stop, floors, motion } = host;
  const { begin, rect, oval, stroke, path, gradient, glow, plant, pane, surface, clamp, icon } = host.paint;
  const { span, start, templates, rows, seeds, fruit, residents, icons } = RAFT_data;
  const { abs, cos, sin, PI } = Math;
  const $ = q => document.querySelector(q);
  const ink = '#49394b',
    wood = '#985c43',
    light = '#dfa26a',
    gold = '#ffbf59',
    cream = '#fff0cc',
    leaf = '#528558',
    teal = '#377570',
    red = '#cc624e';
  const symbol = name =>
    icons[name] ? '<svg viewBox="0 0 24 24"><path d="' + icons[name] + '"/></svg>' : icon(name);
  const world = { day: 1, seed: 0, parts: [], bag: {} };
  let cells = [],
    clock = 0,
    calm = false,
    menu = '',
    section = 0,
    selected = null,
    pending = null,
    focus = null,
    held = null,
    poseTime = 0,
    acting = '',
    notice = '',
    until = 0,
    lift = 0,
    flies = [],
    hearts = [];
  const left = () => start - world.parts.length * span;
  const name = c => rows[c.row][c.type];
  const house = c => c?.row === 0 && !!residents[c.type];
  const bed = c => c?.row === 0 && !c.type;
  const cropX = (c, i) => c.x - 40 + i * 20;
  const part = c => world.parts[c.index],
    pool = c => part(c)[4];
  const at = (x, r) =>
    near(
      cells.filter(a => a.row === r),
      x
    );
  const meadow = c => world.parts.some((a, i) => abs(i - c.index) === 1 && a[4].type === 4);
  const matches = c =>
    (c.row === 1 && c.type === 1 && (pool(c).type === 0 || meadow(c))) ||
    (house(c) && c.type === 6 && pool(c).type === 1) ||
    (c.row === 2 && c.type === 2 && meadow(c));
  let bank = null,
    depth = 137,
    vy = 0,
    keys = new Set(),
    churn = 0,
    swap = null,
    context = '',
    audio,
    voice = 0;
  const swimY = () => p.y - 24;
  const kitchen = () => host.slots.find(s => s.type === 1);
  function sound(freq) {
    if (!audio || audio.state !== 'running') return;
    const a = audio.createOscillator(),
      gain = audio.createGain(),
      t = audio.currentTime;
    a.frequency.value = freq;
    a.frequency.exponentialRampToValueAtTime(freq * 1.25, t + 0.09);
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    a.connect(gain).connect(audio.destination);
    a.start();
    a.stop(t + 0.17);
  }

  const near = (list, x = p.x) => list.reduce((a, c) => (!a || abs(c.x - x) < abs(a.x - x) ? c : a), null);
  function configure(c, type) {
    c.type = type;
    c.states ??= {};
    c.data = c.states[type] ??= {
      fed: false,
      ready: true,
      pets: [
        { name: ['Pipi', 'Bela', 'Lumi', 'Kiki'][type - 5], trait: (type - 5 + c.index) % 3, ready: true }
      ],
      seabed: true,
      sown: true,
      crop: 1,
      plants: [2, 2, 1, 1, 0].map((stage, i) => ({ stage, wet: false, kind: i % 3 }))
    };
    c.cache = null;
  }
  function add() {
    const index = world.parts.length;
    if (index >= templates.length) return;
    const part = [];
    templates[index].forEach((row, r) =>
      row.forEach((type, col) => {
        const c = { row: r, col, index, x: start - index * span - span + (r ? 168 : 56 + 112 * col) };
        configure(c, type);
        part.push(c);
      })
    );
    world.parts.at(-1)?.forEach(c => (c.cache = null));
    world.parts.push(part);
    cells = world.parts.flat();
    floors[0][0] = left() + 6;
    floors[-1] = [left() + 6, start - 6, 84];
    section = index;
  }
  function say(text, duration = 2.3) {
    notice = text;
    until = clock + duration;
  }
  function earn(item, c, x = c.x, y = [-58, 5, 72][c.row]) {
    world.bag[item] = (world.bag[item] || 0) + 1;
    flies.push({ x, y, start: clock, item });
    say('+1 ' + item, 1.35);
    updateHeader();
  }
  function nextDay() {
    cancel();
    world.day++;
    model.night = false;
    scenery = null;
    camera();
    bank = null;
    if (churn > 0) churn = -1;
    for (const c of cells) {
      const d = c.data;
      if (bed(c)) {
        for (const b of d.plants) {
          if (b.wet && b.stage >= 0) b.stage = Math.min(2, b.stage + 1);
          b.wet = false;
        }
      } else if (house(c)) {
        for (const a of d.pets) {
          if (a.pet && (d.fed || matches(c))) a.ready = true;
          a.pet = false;
        }
        d.fed = false;
      } else if (!d.wild && !(c.row === 1 && c.type === 2 && !d.sown)) d.ready = true;
      d.seabed = true;
      d.fedFish = false;
      c.cache = null;
    }
    menu = '';
    say('Pagi baru · hasil siap ditandai kilau');
    sound(740);
    ui();
  }

  function cancel() {
    held = null;
    pending = null;
    acting = '';
    lift = 0;
    poseTime = 0;
    stop();
  }
  function route(c, kind, x = c.x, i, y = 135) {
    cancel();
    bank = c.row === 1 ? c : null;
    pending = { c, kind, x, i };
    depth = y;
    go(x, c.row === 2 ? -1 : 0);
  }
  function petX(c, a, i) {
    const base = c.data.pets.length === 1 ? 0 : i ? 18 : -18;
    if (calm || model.night || a.petUntil > clock) return base;
    const t = clock * (c.type === 7 ? 0.48 : 1.2) + i * 3;
    const range = c.data.pets.length === 1 ? 24 : 10;
    return (
      base +
      range *
        (a.trait === 0
          ? clamp((p.x - c.x - base) / 30, -1, 1) * 0.56 + 0.4 * sin(t)
          : a.trait === 1
            ? 0.7 + 0.28 * sin(t)
            : -0.65 + 0.32 * cos(t))
    );
  }
  function choose(c, x, y = 118) {
    const d = c.data,
      k = c.type,
      dx = x - c.x;
    if (c.row === 1) {
      route(c, 'edge', clamp(x, c.x - 64, c.x + 64));
      return;
    }
    if (c.row === 2) {
      const big = k >= 3;
      if (y > 172) route(c, 'bottom', clamp(x, c.x - 132, c.x + 132), 0, 198);
      else if (k === 0 && y < 98 && abs(dx) < 94) route(c, 'open', c.x - 22, 0, 106);
      else if (big && abs(dx) < 106 && y > 65)
        route(c, 'play', c.x - (k === 4 ? 51 : 35), dx > 0 ? 1 : 0, 148);
      else if (k === 2 && y > 76) route(c, d.fedFish ? 'scoop' : 'feedFish', c.x - 26, 0, 143);
      else route(c, 'swim', clamp(x, c.x - 149, c.x + 149), 0, clamp(y + 22, 72, 200));
      return;
    }
    if (d.wild) route(c, 'clear', c.x + 36);
    else if (house(c)) {
      const i = d.pets.length > 1 && dx > 0 ? 1 : 0;
      if (dx < -31) route(c, 'feed', c.x - 24);
      else if (dx > 32) route(c, k === 6 ? 'milkHint' : 'take', c.x + 24);
      else route(c, 'pet', c.x + (d.pets.length === 1 ? 0 : i ? 18 : -18) - 13, i);
    } else if (bed(c)) {
      const i = clamp(Math.round((dx + 40) / 20), 0, 4),
        b = d.plants[i];
      route(c, b.stage === 2 ? 'harvest' : b.stage < 0 ? 'sow' : 'water', cropX(c, i), i);
    } else route(c, 'collect', c.x - 12);
  }
  function heart(c, x = c.x, y = -61) {
    hearts.push({ x, y, start: clock });
    sound(665);
  }
  function perform({ c, kind, i }) {
    const d = c.data,
      k = c.type;
    face(kind === 'feed' || kind === 'clear' ? -1 : 1);
    poseTime = 0.64;
    acting = kind;
    if (kind === 'clear') {
      d.wild = false;
      d.ready = false;
      d.plants.forEach((b, j) => (b.stage = j < 2 ? 1 : -1));
      say(bed(c) ? 'Ladang bersih · pilih Benih' : 'Sea peach pulih · tunggu besok');
      heart(c);
    } else if (bed(c)) {
      if (!applyCrop(c, i, kind)) say('Tanah sudah basah');
      else if (kind === 'water') say('Sudah disiram');
    } else if (kind === 'pet') {
      const a = d.pets[i];
      a.pet = true;
      a.petUntil = clock + 1.7;
      heart(c, p.x + 12, -58);
      say(a.name + ' · ' + RAFT_data.traits[a.trait] + ' ♥');
    } else if (kind === 'feed') {
      say(d.fed || matches(c) ? 'Palung sudah penuh' : 'Pakan terisi');
      d.fed = true;
    } else if (kind === 'milkHint') say('Tahan Perah untuk mengambil susu');
    else if (kind === 'take') {
      if (!d.pets.some(a => a.ready)) say('Elus dan isi pakan untuk besok');
      for (const a of d.pets)
        if (a.ready) {
          earn(residents[k][1], c, c.x + 38);
          a.ready = false;
        }
    } else if (kind === 'collect') {
      if (k === 10) say('Bangku Kakek · buka Tata untuk memasang kandang');
      else if (!d.ready) say('Tumbuh lagi besok');
      else {
        earn(k === 9 ? 'Buah kering' : name(c), c);
        d.ready = false;
      }
    } else if (kind === 'plantFloat') {
      d.crop = i;
      d.sown = true;
      d.ready = false;
      say('Akar terendam · panen besok');
    } else if (kind === 'float') {
      if (d.ready) {
        earn(RAFT_data.plants[d.crop], c);
        d.ready = false;
        d.sown = false;
      } else say('Tumbuh semalam');
    } else if (kind === 'bait') {
      d.bait = true;
      say('Umpan terpasang');
    } else if (kind === 'edge') say('Dari dek · ' + edgeTitle(c));
    else if (kind === 'open') {
      if (d.ready) {
        held = { c, kind: 'open', duration: 1.5, auto: true };
        say('Cangkang membuka…');
      } else say('Tiram baru besok');
    } else if (kind === 'swim') say(name(c) + ' · ketuk tujuan untuk berenang');
    else if (kind === 'bottom') {
      if (d.seabed) {
        earn(['Cangkang', 'Anggur laut', 'Teripang', 'Kerang', 'Lamun'][k], c, p.x, 191);
        d.seabed = false;
      } else say('Kembali besok');
    } else if (kind === 'feedFish') {
      d.fedFish = true;
      say('Ikan berkumpul · ketuk lagi untuk menyerok');
    } else if (kind === 'scoop') {
      if (d.ready) {
        earn('Ikan', c, c.x, 122);
        if (meadow(c)) earn('Ikan', c, c.x + 26, 122);
        d.ready = false;
      } else say('Ikan tumbuh lagi besok');
    } else if (kind === 'play' || kind === 'throw') {
      d.react = clock + 2.6;
      d.throw = kind === 'throw';
      d.which = i || 0;
      heart(c, c.x, 100);
      if (k === 3 && d.ready) {
        earn(['Mutiara', 'Kerang', 'Batu berkilau'][world.day % 3], c, c.x, 121);
        d.ready = false;
      } else say(k === 4 ? 'Manatee menyundul lembut' : d.throw ? 'Ia mengejar kerang!' : 'Usap perutnya ♥');
    }
    c.cache = null;
    context = '';
  }

  function applyCrop(c, i, kind) {
    const b = c.data.plants[i];
    if (kind === 'water' && b.stage >= 0 && !b.wet) {
      b.wet = true;
    } else if (kind === 'harvest' && b.stage === 2) {
      earn(seeds[b.kind], c, cropX(c, i), -41);
      b.stage = -1;
    } else if (kind === 'sow' && b.stage < 0) {
      b.stage = 0;
      b.kind = world.seed;
      say(seeds[b.kind] + ' ditanam', 1.1);
    } else return false;
    c.cache = null;
    sound({ water: 490, sow: 330, harvest: 760 }[kind] + i * 30);
    return true;
  }
  function startRow(kind) {
    const c = near(cells.filter(bed));
    if (!c) {
      say('Pasang Ladang lewat Tata');
      return;
    }
    cancel();
    menu = '';
    recenter();
    const dir = p.x > c.x ? -1 : 1;
    held = { kind, c, dir, turn: abs(p.x - c.x) < 35 };
    go(c.x + dir * 43, 0);
    say(kind === 'water' ? 'Siram · tahan sampai ujung' : 'Panen · tahan sampai ujung');
  }
  function release() {
    if (held) {
      if (held.duration && lift < 0.999) say('Tahan sampai selesai');
      if (held.kind === 'rope' && lift > 0 && lift < 1) say('Tahan sampai keranjang terangkat');
      held = null;
      stop();
      lift = 0;
    }
    document.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'));
  }
  // Kettle keeps ownership of doors and ladders. Approach a ladder in two dimensions first.
  function swim(dt, goal) {
    const up = goal && goal.f !== -1;
    const x = goal ? (up ? ladder(goal) : goal.x) : p.x,
      y = up ? 84 : depth;
    const dx = x - p.x,
      dy = y - p.y,
      d = Math.hypot(dx, dy);
    if (goal && d < 0.45) {
      p.x = x;
      p.y = y;
      p.v = vy = 0;
      return false;
    }
    const manual = !goal && keys.size;
    const vx = manual ? +keys.has('arrowright') - keys.has('arrowleft') : 0;
    const v = manual ? +keys.has('arrowdown') - keys.has('arrowup') : 0;
    const speed = held?.kind === 'ride' ? 31 : held?.kind === 'kelp' ? 48 : clamp(d * 0.65, 54, 115);
    const f = goal ? Math.min(speed / d, 8) : 0;
    const a = calm ? 1 : 1 - Math.exp(-dt * 13);
    p.v += (goal ? dx * f - p.v : 54 * vx - p.v) * a;
    vy += (goal ? dy * f - vy : 54 * v - vy) * a;
    p.x = clamp(p.x + p.v * dt, ...floors[-1]);
    p.y = clamp(p.y + vy * dt, 70, 201);
    if (abs(p.v) > 2) face(Math.sign(p.v));
    p.phase += dt * (2 + abs(p.v) * 0.05);
    return true;
  }
  const edgeTitle = c => (c.type === 2 && !c.data.sown ? 'Tanam apung' : RAFT_data.water[c.type]);
  function work(c, kind) {
    cancel();
    if (
      (kind === 'take' && !c.data.pets.some(a => a.ready)) ||
      (!['take', 'ride'].includes(kind) && !c.data.ready)
    ) {
      say('Hasil baru besok');
      return;
    }
    if (c.row === 1) bank = c;
    const line = ['salt', 'kelp', 'ride'].includes(kind),
      dir = p.x > c.x ? -1 : 1;
    const reach = kind === 'salt' ? 63 : kind === 'ride' ? 81 : 68;
    const from = line ? c.x - dir * reach : kind === 'take' ? c.x + 18 : c.x - 20;
    held = { c, kind, dir, line, reach, duration: kind === 'take' ? 1.3 : 1.55, from };
    depth = kind === 'ride' ? 118 : 97;
    go(from, ['ride', 'kelp'].includes(kind) ? -1 : 0);
    say('Tahan sampai selesai', 6);
  }
  function finish(c, kind) {
    const d = c.data;
    if (kind === 'take') perform({ c, kind });
    else if (kind === 'ride') heart(c, p.x, 98);
    else {
      d.ready = false;
      if (kind === 'salt') earn('Garam laut', c);
      if (kind === 'trap') {
        for (const [i, item] of ['Udang', 'Ikan', 'Kepiting'].entries()) earn(item, c, c.x - 50 + i * 50);
        if (matches(c) || d.bait) earn('Kaca laut', c);
        d.bait = false;
      }
      if (kind === 'kelp') {
        earn('Agar', c);
        earn('Kompos', c, c.x + 24);
      }
      if (kind === 'open' || kind === 'rope') {
        earn('Tiram', c);
        if (world.day % 3 === 1) earn('Mutiara', c, c.x + 17);
      }
    }
    sound(880);
    c.cache = null;
    context = '';
    release();
  }

  function tick(dt, t, inside) {
    clock = t;
    calm = motion().calm;
    poseTime = Math.max(0, poseTime - dt);
    const m = motion(),
      arrived = !m.goal && !m.action && !m.held && inside < 0;
    if (pending && arrived) {
      const a = pending;
      pending = null;
      if (a.kind === 'plantRow') {
        held = { kind: 'sow', c: a.c, dir: a.i, auto: true };
        go(a.c.x + a.i * 43, 0);
      } else perform(a);
    }
    if (held) {
      const { kind, c } = held;
      if (held.duration) {
        if (held.line) {
          if (!held.running && arrived) {
            held.running = true;
            go(c.x + held.dir * held.reach, c.row === 1 ? 0 : -1);
          }
          if (held.running) lift = clamp(abs(p.x - held.from) / (2 * held.reach), 0, 1);
        } else if (arrived) {
          face(1);
          lift = Math.min(1, lift + dt / held.duration);
        }
        if (lift > 0 && clock > voice) {
          voice = clock + (kind === 'trap' ? 0.17 : 0.32);
          sound(
            { salt: 196, trap: 270, rope: 320, kelp: 470, take: 360, open: 620, ride: 225 }[kind] + lift * 65
          );
        }
        if (lift > 0.999) finish(c, kind);
      } else {
        if (p.f === 0 && inside < 0 && !m.action) {
          for (let i = 0; i < 5; i++) if (abs(cropX(c, i) - p.x) < 7) applyCrop(c, i, kind);
        }
        if (arrived && held && !motion().goal) {
          // A row started halfway may have work left behind the player's back.
          const unfinished = c.data.plants.some(b =>
            kind === 'water' ? b.stage >= 0 && !b.wet : b.stage === 2
          );
          if (held.turn && unfinished) {
            held.turn = false;
            held.dir *= -1;
            go(c.x + held.dir * 43, 0);
          } else {
            if (kind === 'water')
              say(unfinished ? 'Siram lagi ke arah sebaliknya' : 'Baris selesai disiram', 1.2);
            release();
          }
        }
      }
    }
    if (churn > 0) {
      churn -= dt;
      if (churn <= 0) {
        churn = -1;
        say('Puding siap di dapur');
        sound(810);
      }
    }
    if (bank && !pending && !held && (p.f !== 0 || abs(p.x - bank.x) > 168)) bank = null;
    const next =
      inside >= 0 || p.x > start || p.f === 1 ? null : p.f === -1 ? at(p.x, 2) : bank || at(p.x, 0);
    const sig = [inside, next?.index, next?.row, next?.col, next?.type, Math.sign(churn), menu].join('/');
    if (!held && sig !== context) {
      focus = next;
      context = sig;
      tools();
    }
    const message =
      menu === 'map'
        ? 'Ketuk tujuan untuk mendekat'
        : menu === 'edit' && !selected
          ? swap
            ? 'Pilih tempat lain di lapisan yang sama'
            : 'Ketuk tanda + untuk menata'
          : menu
            ? ''
            : until > clock
              ? notice
              : inside >= 0
                ? 'Ketuk ruang untuk keluar'
                : focus
                  ? tip(focus)
                  : 'Ketuk tujuan · cubit untuk zoom';
    if ($('#hint').textContent !== message) $('#hint').textContent = message;
  }
  function tip(c) {
    if (c.data.wild)
      return bed(c) ? 'Ladang Kakek · ketuk untuk bersihkan' : 'Sea peach tua · ketuk untuk rawat';
    if (house(c))
      return (
        name(c) +
        ' · ' +
        (c.data.fed || matches(c) ? 'Pakan penuh' : 'Pakan kiri') +
        ' · ' +
        (c.data.pets.some(a => a.ready) ? 'Hasil kanan' : 'Elus hewan')
      );
    if (c.row === 1)
      return (
        name(c) +
        (c.type === 2 ? ' · tanpa siram' : ' · tahan tombol kuning') +
        (matches(c) ? ' ✦ bonus' : '')
      );
    if (c.row === 2) return name(c) + ' · ketuk untuk berenang';
    return bed(c)
      ? 'Tahan Siram atau Panen · pilih Benih'
      : c.type === 10
        ? 'Bangku Kakek · Tata untuk ganti'
        : name(c);
  }

  function pose(m) {
    if (p.f === 1 || p.state === 'climb' || p.state === 'door') return;
    if (p.f === -1) {
      m.idle = false;
      m.swim = true;
      m.stroke = calm ? 0 : sin(p.phase);
      m.jog = 0.6;
      m.feet = [-1, 1].map(i => ({ x: -2, y: 2 + i * m.stroke, pitch: 0.24 }));
      return;
    }
    const a = held?.kind || (poseTime ? acting : null);
    if (!a) return;
    m.idle = false;
    const pulse = calm ? 0.6 : held ? 0.72 + 0.2 * sin(clock * 9) : sin((PI * poseTime) / 0.64);
    if (['edge', 'salt', 'trap', 'take', 'rope'].includes(a)) {
      m.sink += 3.3;
      m.bend = 0.65;
      m.open = pulse;
      return;
    }
    if (a === 'water') {
      m.pour = pulse;
      m.bucket = true;
      m.bend = 0.2;
    } else {
      m.bend = 0.82 * pulse;
      m.open = pulse * 0.76;
    }
  }
  function framing(w, h, inside) {
    const short = h <= 520 && w > h;
    const map = menu === 'map',
      edit = menu === 'edit';
    const room = host.slots.find(s => s.id === inside);
    const barn =
      focus &&
      house(focus) &&
      (!held || held.kind === 'take') &&
      !motion().held &&
      (!motion().goal || pending?.c === focus || held?.kind === 'take') &&
      !bank &&
      p.f === 0 &&
      p.state !== 'climb';
    const key = map ? 'map' : edit ? 'edit' : room || barn ? 'room' : 'walk';
    const ox = short ? w * 0.48 : w / 2,
      oy = short ? (h - 94) / 2 : h / 2 - (edit ? 69 : 47);
    const compact = !short && h < 720;
    const width = w - (short ? 268 : 16),
      height = h - (short ? 116 : 300);
    const fit = Math.min(width / (190 - left()), height / 490);
    const scale = Math.min(width / (barn ? 120 : 101), height / 92, 6);
    const base = map
      ? fit
      : edit
        ? Math.min(width / 352, height / (selected ? 410 : 350), 2.9)
        : key === 'room'
          ? scale
          : Math.min(w / 269, short ? (h - 98) / 341 : (h - 236) / 341, 3.4);
    const x = map
      ? (left() + 178) / 2
      : edit
        ? start - span * (section + 0.5)
        : room
          ? room.x
          : barn
            ? focus.x
            : p.x;
    const y = map
      ? -14
      : edit
        ? selected
          ? 65
          : 40
        : room
          ? room.y - 42
          : barn
            ? -68
            : p.y -
              32 +
              clamp((-p.x - 145) / 65, 0, 1) *
                ((short || compact ? 99 : 83) - (p.y + 28) * (short ? 0.7 : 0.47));
    return { key, base, fit, x, y, ox, oy };
  }
  function ladder(goal) {
    if ((goal.f === 1 && p.f === 0) || p.f === 1) return 0;
    const x = goal.f === -1 ? goal.x : p.x;
    return start - clamp(Math.floor((start - x) / span), 0, world.parts.length - 1) * span - 63;
  }
  function button(parent, title, fn, on = false, sym = title) {
    const b = document.createElement('button');
    b.innerHTML = symbol(sym);
    b.append(document.createTextNode(title));
    b.className = on ? 'on' : '';
    b.onclick = fn;
    parent.append(b);
    return b;
  }
  function longButton(parent, title, fn) {
    const b = button(parent, title, () => {});
    b.className = 'hold';
    b.onpointerdown = e => {
      if (e.button !== 0 || !e.isPrimary) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      fn();
      b.classList.add('pressed');
    };
    b.onpointerup =
      b.onpointercancel =
      b.onlostpointercapture =
        () => {
          if (b.classList.contains('pressed')) release();
        };
    b.onkeydown = e => {
      if ([' ', 'Enter'].includes(e.key)) {
        e.preventDefault();
        if (!e.repeat) fn();
        e.stopPropagation();
      }
    };
    b.onkeyup = release;
    b.oncontextmenu = e => e.preventDefault();
  }
  function updateHeader() {
    $('#when').textContent = 'Hari ' + world.day + ' · ' + (model.night ? 'Malam' : 'Pagi');
    $('#light').innerHTML = icon(model.night ? 'Siang' : 'Malam') + (model.night ? 'Siang' : 'Malam');
    $('#bag').innerHTML = symbol('Tas') + Object.values(world.bag).reduce((a, b) => a + b, 0);
  }
  function panel(next) {
    cancel();
    recenter();
    menu = menu === next ? '' : next;
    selected = null;
    swap = null;
    if (menu === 'edit') section = at(p.x, 1).index;
    if (menu === 'map' || menu === 'edit') resetView();
    ui();
  }
  function tools() {
    const box = $('footer');
    box.replaceChildren();
    if (menu) return;
    const c = focus;
    if (motion().inside >= 0) {
      if (motion().inside === kitchen()?.id)
        button(box, churn < 0 ? 'Ambil puding' : churn ? 'Sedang diaduk' : 'Telur → puding', () => {
          if (churn < 0) {
            earn('Puding', kitchen(), p.x, -60);
            churn = 0;
          } else if (!churn && world.bag['Telur Puff']) {
            world.bag['Telur Puff']--;
            updateHeader();
            churn = 4;
            say('Pengaduk bekerja…');
          } else say(churn ? 'Tunggu sebentar' : 'Ambil telur Puffhen dulu');
        });
      return;
    }
    if (!c) return;
    const d = c.data,
      k = c.type;
    const btn = (s, fn, on = false) => button(box, s, fn, on);
    const hold = (s, kind) => longButton(box, s, () => work(c, kind));
    if (c.row === 2) {
      if (k === 0) btn('Buka tiram', () => choose(c, c.x, 77));
      if (k === 1) hold('Petik kelp', 'kelp');
      if (k === 2) btn(d.fedFish ? 'Serok' : 'Tebar pakan', () => choose(c, c.x, 112));
      if (k >= 3) {
        btn('Elus', () => choose(c, c.x, 114));
        if (k === 3) btn('Lempar kerang', () => route(c, 'throw', c.x - 26, 0, 148));
        else hold('Naik manatee', 'ride');
      }
      btn('Ke dek', () => {
        cancel();
        go(p.x, 0);
      });
    } else if (c.row === 1) {
      if (k === 2) {
        if (!d.sown) RAFT_data.plants.forEach((s, i) => btn(s, () => route(c, 'plantFloat', c.x, i)));
        else btn('Panen apung', () => route(c, 'float', c.x));
      } else hold(edgeTitle(c), k ? 'trap' : 'salt');
      if (k === 1) btn('Umpan', () => route(c, 'bait'), d.bait);
      if (pool(c).type === 0 && !(k === 2 && !d.sown))
        longButton(box, 'Tarik tiram', () => work(pool(c), 'rope'));
      btn('Dek', () => {
        cancel();
        bank = null;
      });
    } else if (d.wild) btn(bed(c) ? 'Bersihkan' : 'Rawat pohon', () => choose(c, c.x));
    else if (house(c)) {
      btn('Pakan', () => choose(c, c.x - 40), d.fed || matches(c));
      d.pets.forEach((a, i) =>
        btn(d.pets.length === 1 ? 'Elus' : a.name, () => choose(c, c.x + (i ? 16 : -16)), a.pet)
      );
      if (k === 6) hold('Perah', 'take');
      else
        btn(
          'Ambil',
          () => choose(c, c.x + 39),
          d.pets.some(a => a.ready)
        );
      if (d.pets.length === 1) btn('+1', () => upgrade(c));
    } else if (bed(c)) {
      btn('Benih', () => panel('seed'));
      longButton(box, 'Siram', () => startRow('water'));
      longButton(box, 'Panen', () => startRow('harvest'));
    } else
      btn(c.type === 10 ? 'Pasang kandang' : 'Petik', () => {
        if (c.type === 10) {
          panel('edit');
          select(c);
        } else choose(c, c.x);
      });
    if (!c.row) btn('Tepi', () => choose(part(c)[3], p.x));
  }
  function upgrade(c) {
    const d = c.data;
    if (house(c) && d.pets.length === 1)
      d.pets.push({ name: 'Mimi', trait: (d.pets[0].trait + 1) % 3, ready: true });
    else if (c.row === 2 && c.type === 3) d.pair = true;
    c.cache = null;
    heart(c, c.x, c.row === 2 ? 95 : -90);
    context = '';
    say('Rumah untuk dua teman');
  }

  function select(c) {
    selected = c;
    section = c.index;
    ui();
  }
  function ui() {
    updateHeader();
    const nav = $('nav'),
      box = $('section');
    nav.replaceChildren();
    box.replaceChildren();
    button(nav, menu ? 'Kembali' : 'Peta', () => panel(menu || 'map'), !!menu, 'Peta');
    button(nav, 'Tata', () => panel('edit'), menu === 'edit');
    button(nav, 'Grow', () => panel('grow'), menu === 'grow');
    button(nav, 'Hari berikutnya', nextDay);
    if (menu === 'bag') {
      const div = document.createElement('div');
      div.id = 'items';
      div.className = 'card';
      div.textContent =
        Object.entries(world.bag)
          .map(([n, q]) => n + ' × ' + q)
          .join('  ·  ') || 'Tas masih kosong. Ketuk tanaman matang.';
      box.append(div);
    }
    if (menu === 'grow') {
      button(
        box,
        world.parts.length < templates.length
          ? 'Tambah bagian ' + (world.parts.length + 1) + ' di kiri'
          : 'Lima bagian terpasang',
        () => {
          if (world.parts.length < templates.length) add();
          menu = 'edit';
          selected = null;
          resetView();
          ui();
        },
        true
      );
    }
    if (menu === 'edit') {
      if (selected) {
        const c = selected;
        button(box, 'Tukar', () => {
          swap = c;
          selected = null;
          ui();
        });
        if (house(c))
          button(box, 'Nama', () => {
            menu = 'names';
            ui();
          });
        if ((c.row === 2 && c.type === 3 && !c.data.pair) || (house(c) && c.data.pets.length === 1))
          button(box, 'Tambah teman', () => {
            upgrade(c);
            selected = null;
            ui();
          });
        rows[c.row].forEach((t, i) =>
          button(
            box,
            t,
            () => {
              configure(c, i);
              part(c).forEach(a => (a.cache = null));
              selected = null;
              ui();
              hearts.push({ x: c.x, y: [-62, 5, 64][c.row], start: clock, star: true });
            },
            c.type === i
          )
        );
      } else {
        for (let i = world.parts.length - 1; i >= 0; i--)
          button(
            box,
            'Bagian ' + (i + 1),
            () => {
              section = i;
              resetView();
              ui();
            },
            section === i
          );
      }
    }
    if (menu === 'names') {
      const inputs = selected.data.pets.map(a => {
        const field = document.createElement('input');
        field.value = a.name;
        field.maxLength = 8;
        field.setAttribute('aria-label', 'Nama hewan');
        box.append(field);
        return field;
      });
      button(box, 'Selesai', () => {
        inputs.forEach((f, i) => (selected.data.pets[i].name = f.value.trim() || selected.data.pets[i].name));
        menu = 'edit';
        selected = null;
        ui();
      });
    }
    if (menu === 'seed') {
      seeds.forEach((s, i) =>
        button(
          box,
          s,
          () => {
            world.seed = i;
            menu = '';
            ui();
            const c = near(cells.filter(bed));
            if (!c || !c.data.plants.some(b => b.stage < 0)) {
              say('Benih ' + s + ' · ketuk tanah kosong setelah panen');
              return;
            }
            const dir = p.x > c.x ? -1 : 1;
            route(c, 'plantRow', c.x - dir * 42, dir);
            say('Menanam ' + s);
          },
          world.seed === i
        )
      );
    }
    tools();
  }
  function tap(x, y, s) {
    const row = y < -14 ? 0 : y < 39 ? 1 : 2,
      c = at(x, row);
    if (menu === 'edit') {
      if (c.index !== section || abs(x - c.x) > (row ? 168 : 56) || y < -135 || y > 217) {
        selected = swap = null;
        ui();
      } else if (swap) {
        if (swap.row === row) {
          for (const prop of ['data', 'states', 'type']) {
            const a = swap[prop];
            swap[prop] = c[prop];
            c[prop] = a;
          }
          for (const b of cells) b.cache = null;
          swap = null;
          ui();
        }
      } else select(c);
      return true;
    }
    if (menu === 'map') {
      bank = null;
      panel(menu);
      if (x < start) {
        depth = clamp(y + 24, 75, 198);
        go(x, row === 2 ? -1 : 0);
      } else if (s) visit(s);
      else go(x, y < -110 ? 1 : 0);
      return true;
    }
    if (menu) {
      panel(menu);
      return true;
    }
    if (held && !held.auto) return true;
    cancel();
    bank = null;
    if (x < start && x >= left()) {
      if (y < -128 || (y < -80 && bed(c))) go(x, 0);
      else choose(c, x, y);
      return true;
    }
    if (!s) {
      go(x, y < -110 && x > -105 ? 1 : 0);
      return true;
    }
    return false;
  }

  function key(k, e) {
    if (menu === 'names') return true;
    if (k === 'm') {
      panel('map');
      return true;
    }
    if (k === 't') {
      panel('edit');
      return true;
    }
    if (k === 'g') {
      panel('grow');
      return true;
    }
    if (k === 'n') {
      nextDay();
      return true;
    }
    if (k === 'escape') {
      if (menu) panel(menu);
      else if (motion().inside >= 0) {
        cancel();
        visit(host.slots.find(s => s.id === motion().inside));
      } else cancel();
      return true;
    }
    if (menu === 'edit' && k === 'e' && selected) {
      if (swap && selected.row === swap.row) tap(selected.x, [-60, 8, 120][selected.row]);
      else $('section button')?.focus();
      return true;
    }
    if (menu === 'edit' && k.startsWith('arrow')) {
      const list = world.parts[section],
        i = list.indexOf(selected),
        dir = ['arrowleft', 'arrowup'].includes(k) ? -1 : 1;
      select(list[(i + dir + 5) % 5]);
      $('section button').focus();
      return true;
    }
    if (menu) return true;
    if (k === ' ' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      if (focus && bed(focus) && !focus.data.wild) startRow(e.shiftKey ? 'harvest' : 'water');
      else $('footer .hold')?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
      return true;
    }
    if (k === 'e' && p.x < start) {
      if (p.f === -1 && e.shiftKey) {
        cancel();
        go(p.x, 0);
      } else choose(at(p.x, p.f === -1 ? 2 : e.shiftKey ? 1 : 0), p.x, swimY());
      return true;
    }
    if (k.startsWith('arrow')) {
      if (held && bed(held.c) && ['arrowleft', 'arrowright'].includes(k)) {
        held.dir = k === 'arrowleft' ? -1 : 1;
        go(held.c.x + held.dir * 43, 0);
        return true;
      }
      cancel();
      bank = null;
      if (p.f === -1) {
        keys.add(k);
        return true;
      }
      if (k === 'arrowdown' && p.f === 0 && p.x < start) {
        depth = 132;
        go(p.x, -1);
        return true;
      }
      if (k === 'arrowup' && p.x < start) return true;
    }
    return false;
  }

  function speed(target) {
    if (target === null || (held && held.kind !== 'rope') || pending?.kind === 'plantRow') return 58;
    return clamp(abs(target - p.x) * 0.84, 58, 154);
  }
  function init() {
    add();
    p.x = start - 168 + 39;
    for (const c of world.parts[0].slice(0, 2)) {
      c.data.wild = true;
      c.data.ready = false;
    }
    const enable = () => {
      if (window.AudioContext && !audio) audio = new AudioContext();
      if (audio?.state === 'suspended') audio.resume();
    };
    window.addEventListener('pointerdown', enable);
    window.addEventListener('keydown', enable);
    window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
    window.addEventListener('blur', () => keys.clear());
    p.dir = -1;
    $('#bag').onclick = () => panel('bag');
    $('#light').onclick = () => {
      model.night = !model.night;
      scenery = null;
      camera();
      for (const c of cells) c.cache = null;
      ui();
    };
    window.addEventListener('keyup', e => {
      if (e.key === ' ' && !held?.auto) release();
    });
    window.addEventListener('blur', release);
    ui();
  }
  // Static paint is isolated by bay. Growing and watering invalidate one layer.
  function sprout(x, y, b) {
    oval(x, y, 9, 3, b.wet ? '#744958' : '#b57949', 0.75);
    if (b.wet) {
      rect(x - 9.5, y + 1, 19, 4, '#507078', 1);
      stroke('#a4ebe6', 1.4, x - 6, y + 2, x - 3, y + 1, x + 3, y + 2);
      path([x + 6, y - 11, x + 9, y - 5, x + 6, y - 3, x + 3, y - 5], '#7ae6f4', 0.65);
    }
    if (b.stage < 0) {
      stroke(cream, 1, x - 2, y - 1, x + 2, y - 1);
      return;
    }
    const h = 5 + b.stage * 5;
    stroke(leaf, 1.7, x, y, x, y - h);
    for (const d of [-1, 1])
      path(
        [x, y - h + 3, x + d * 7, y - h - 2, x + d * 6, y - h + 3, x, y - h + 5],
        d === 1 ? '#7da84f' : '#4d9466',
        0.85
      );
    if (b.stage === 2) {
      if (b.kind === 1) path([x - 5, y - 11, x + 5, y - 11, x, y + 1], '#f88b48', 1);
      else {
        oval(x, y - 6, 6, 6, b.kind === 0 ? '#ef7a91' : '#e15a43', 1);
        oval(x - 2, y - 8, 1.5, 1.5, cream);
      }
      star(x + 5, y - 21, 3.3);
    }
  }
  function star(x, y, r) {
    path(
      [
        x,
        y - r,
        x + r * 0.3,
        y - r * 0.25,
        x + r,
        y,
        x + r * 0.28,
        y + r * 0.28,
        x,
        y + r,
        x - r * 0.3,
        y + r * 0.28,
        x - r,
        y,
        x - r * 0.28,
        y - r * 0.25
      ],
      '#fff7a6',
      0.65
    );
  }
  function orchard(c) {
    const tint = ['', '#77ab79', '#778593', '#90ad69', '#4e9b91'][c.type];
    for (const [w, col] of [
      [10, ink],
      [7, wood],
      [2, light]
    ]) {
      stroke(col, w, 0, -30, 0, -57, -18, -77, -22, -95);
      stroke(col, w, 0, -52, 20, -72, 20, -84);
    }
    for (const [x, y, r] of [
      [-27, -84, 18],
      [0, -101, 21],
      [25, -86, 19],
      [-6, -76, 20],
      [9, -85, 19]
    ]) {
      oval(x, y, r, r, tint, 1.2);
      oval(x - 4, y - 7, r * 0.55, r * 0.4, '#ffedab42');
      for (let i = 0; i < 3; i++) oval(x - 11 + i * 8, y + 3 * sin(i * 4), 2.6, 1.4, '#f4f7c478');
    }
    if (c.data.ready)
      for (const [x, y] of [
        [-27, -74],
        [-6, -96],
        [22, -87],
        [4, -66]
      ]) {
        stroke(ink, 1, x, y, x + 2, y - 7);
        oval(x, y, 6, 7, fruit[c.type], 1);
        oval(x - 2, y - 2, 1.7, 2, cream);
        if (model.night) glow(x, y, 16, '#ffbb5280');
      }
    rect(-26, -39, 52, 11, wood, 3, 1);
    rect(-28, -41, 56, 4, light, 1, 1);
    for (const x of [-15, 13]) oval(x, -43, 7, 4, leaf, 0.8);
  }
  // Local coordinates in each section are centred on the middle deck place.
  let g, scenery, bridge;
  const phase = () => (calm ? 0 : clock);
  function cache(c, x, y, w, h, paint, scale = 2) {
    if (!c.cache) {
      const q = surface(w, h, scale);
      q.translate(-x, -y);
      begin(q);
      paint(q);
      c.cache = q.canvas;
      begin(g);
    }
    g.drawImage(c.cache, x, y, w, h);
  }
  function rope(x, y, w, sag) {
    const pts = [];
    for (let i = 0; i <= 12; i++) pts.push(x + (i * w) / 12, y + sag * sin((PI * i) / 12));
    stroke(ink, 2.1, ...pts);
    stroke('#eaba76', 1, ...pts);
  }
  function buoy(x, y, r) {
    oval(x, y, r, r, red, 1);
    rect(x - r, y - r * 0.32, 2 * r, r * 0.64, cream, 1);
    oval(x - r * 0.32, y - r * 0.5, r * 0.22, r * 0.13, '#fff8e9');
  }
  function lamp(x, y) {
    stroke(ink, 1, x, y, x, y + 5);
    rect(x - 4, y + 4, 8, 10, gold, 3, 1);
    rect(x - 5, y + 3, 10, 2, teal, 1, 1);
    stroke(cream, 2, x - 1, y + 7, x - 1, y + 10);
    if (model.night) glow(x, y + 9, 31, '#ffce62ce');
  }
  function sprig(x, y, n = 1) {
    for (let i = -2; i <= 2; i++) {
      const h = (10 - abs(i) * 2) * n;
      path(
        [x, y, x + i * 2 * n - 2 * n, y - h * 0.6, x + i * 4 * n, y - h, x + i * 2 * n + 2 * n, y - h * 0.6],
        i % 2 ? '#60986f' : '#a4bf62',
        0.65
      );
    }
  }
  function platform() {
    for (const i of [-1, 0, 1]) {
      const x = i * 112;
      rect(x - 54, -18, 108, 19, teal, 9, 1.4);
      stroke('#7ca792', 2, x - 45, -7, x + 38, -7);
      for (const dx of [-37, 37]) rect(x + dx - 4, -18, 8, 19, '#f6b861', 2, 1);
    }
    for (let i = 0; i < 2; i++) {
      const y = -32 + i * 9;
      rect(-168, y, 336, 10, i ? wood : light, 5, 1.3);
      for (let x = -158; x < 159; x += 21)
        stroke(i ? '#794849' : '#ffe098', 0.9, x, y + 3, x + 9, y + 3, x + 13, y + 4);
      for (const x of [-163, 163]) {
        oval(x, y + 5, 4, 4, light, 1);
        oval(x, y + 5, 2, 2, wood);
      }
    }
    for (let x = -145; x <= 146; x += 72) {
      for (let i = -1; i <= 1; i++) stroke('#f6ce8c', 1.9, x + i * 2.4, -31, x + i * 2.4 + 3, -15);
      if (x < 140) rope(x + 3, -17, 70, 9);
    }
    for (const x of [-155, 151]) {
      rect(x - 3, -55, 6, 37, wood, 2, 1);
      rect(x - 4, -54, 8, 4, light, 1, 1);
      lamp(x, -52);
      sprig(x + 6, -31, 0.74);
    }
    for (const x of [99, 111]) rect(x, -30, 2.5, 115, wood, 1, 1);
    for (let y = -24; y <= 84; y += 8) rect(99, y, 14, 2.3, light, 1, 0.85);
    for (const x of [-125, 129]) {
      rope(x - 15, -18, 31, 24);
      buoy(x, 7, 7);
      stroke('#fff6c9', 1, x - 11, 11, x + 14, 11);
    }
  }
  function deck(c) {
    const d = c.data,
      k = c.type;
    if (!house(c)) {
      for (const x of [-46, 45]) rect(x, -49, 4, 17, wood, 2, 1);
      rope(-44, -46, 91, 6);
    }
    if (bed(c)) {
      rect(-51, -41, 102, 10, wood, 3, 1.2);
      rect(-51, -41, 102, 3, light, 1, 1);
      for (let i = 0; i < 5; i++) {
        if (d.wild) {
          sprig(i * 19 - 39, -40, 1.3 + (i % 2));
          oval(i * 19 - 38, -50 - (i % 2) * 7, 2, 2, i % 2 ? gold : cream, 0.6);
        } else sprout(i * 20 - 40, -41, d.plants[i]);
      }
    } else if (k < 5) {
      orchard(c);
      if (d.wild) {
        sprig(-23, -37, 1.4);
        sprig(16, -35);
        stroke(cream, 2, -5, -58, 4, -54);
      }
    } else if (k === 10) {
      for (const x of [-22, 22]) rect(x - 2, -57, 4, 25, wood, 1, 1);
      for (const y of [-57, -48]) rect(-29, y, 58, 7, light, 2, 1);
      plant(-34, -32, 0);
      plant(33, -32, 1);
    } else if (k === 9) {
      for (const x of [-37, 35]) rect(x, -83, 4, 51, wood, 2, 1);
      for (const y of [-81, -60]) {
        rope(-36, y, 74, 4);
        for (let i = -3; i <= 3; i++) {
          const x = i * 9;
          stroke(wood, 1, x, y + 2, x, y + 9);
          if (d.ready) oval(x, y + 10, 3, 5, y === -81 ? red : gold, 0.7);
        }
      }
    } else {
      const a = residents[k][2],
        up = d.pets.length === 2;
      rect(-48, -98, 96, 67, '#f6d69e', 6, 1.4);
      for (let i = 0; i < 8; i++) stroke('#88574b4a', 0.7, -45, -96 + i * 8, 45, -96 + i * 8);
      rect(-43, -87, 86, 54, gradient(-86, -36, '#88534c', '#d29261'), 10, 1.2);
      for (let y = -79; y < -36; y += 8) stroke('#73474a77', 0.6, -41, y, 41, y);
      pane(-13, -81, 26, 19, 8);
      for (const x of [-45, 40]) {
        rect(x, -97, 6, 65, wood, 2, 1);
        rect(x - 1, -41, 8, 10, a, 2, 1);
      }
      rect(-47, -36, 94, 5, light, 2, 1);
      if (k === 6) {
        rect(-3, -46, 27, 10, wood, 2, 1);
        stroke(light, 1, 0, -44, 20, -44);
      } else if (k === 5) {
        rect(-41, -55, 18, 4, light, 1, 0.8);
        for (let j = 0; j < 3; j++) oval(-37 + j * 5, -58, 3, 3, '#ebba64', 0.7);
      } else if (k === 7) {
        for (let j = 0; j < 3; j++) {
          oval(-29 + j * 5, -61 - j * 5, 3, 3, '#b1eadf99', 0.7);
          oval(-30 + j * 5, -62 - j * 5, 1, 1, cream);
        }
      } else {
        for (let j = 0; j < 2; j++) {
          const x = 20 + j * 7;
          stroke(leaf, 2, x, -70, x + 3, -75);
          path([x - 3, -70, x + 3, -70, x, -59], light, 0.8);
        }
      }
      const top = up ? -125 : -115;
      path([-53, -93, -27, top, 25, top, 53, -93], a, 1.5);
      stroke('#ffd492', 1.6, -49, -95, 49, -95);
      rect(-49, -93, 98, 5, wood, 2, 1);
      if (up) {
        stroke(wood, 2, 22, -123, 22, -131);
        path([22, -131, 36, -127, 22, -124], red, 1);
        rect(-41, -65, 24, 3, light, 1, 1);
        sprig(-28, -66, 0.76);
      }
      oval(0, -100, 10, 10, cream, 1.3);
      if (k === 5) oval(0, -100, 4, 6, '#f1b169', 1);
      if (k === 6) {
        rect(-4, -104, 8, 10, '#fffdde', 2, 1);
        rect(-3, -106, 6, 3, a, 1, 1);
      }
      if (k === 7) {
        oval(0, -100, 6, 6, a, 1);
        stroke(cream, 1, 0, -100, 2, -100, 2, -97, -3, -97, -3, -103, 1, -104);
      }
      if (k === 8) for (const x of [-3, 3]) oval(x, -100, 2, 6, '#e79b97', 0.8);
      lamp(31, -88);
      if (model.night) glow(0, -60, 55, '#ffdc826b');
      for (const x of [-34, 34]) rect(x - 8, -42, 16, 6, wood, 2, 1);
      if (d.fed || matches(c)) sprig(-34, -42, 0.78);
      else stroke(cream, 1, -37, -39, -31, -39, -34, -39, -34, -42, -34, -37);
      if (d.pets.some(a => a.ready)) {
        oval(34, -45, 5, 4, k === 7 ? '#9ad8cd' : cream, 0.9);
        star(39, -52, 3);
      }
    }
    if (model.night) {
      glow(-12, -50, 32, '#ffe37944');
    }
  }
  function animal(c, a, i) {
    const k = c.type,
      t = phase() + i * 2,
      h = a.petUntil > clock,
      sleep = model.night && !h;
    const x = petX(c, a, i),
      hop = calm || sleep ? 0 : abs(sin(t * 4)) * (k === 8 ? 4 : k === 7 ? 0 : 1);
    const y = -36 - hop - (k === 6 && x > -8 && x < 26 ? 10 : 0);
    g.save();
    g.translate(x, y);
    const dir = h
      ? Math.sign(p.x - c.x - x) || 1
      : a.trait === 0
        ? Math.sign(p.x - c.x) || 1
        : Math.sign(cos(t));
    g.scale(dir, sleep ? 0.78 : 1);
    oval(0, 0, k === 6 ? 11 : 7, 1.6, '#4f33494d');
    if (k === 5) {
      if (h) g.scale(1.27, 1.16);
      oval(-5, -6, 3, 3, '#ffbf82', 0.8);
      oval(0, -5, 6, 5, cream, 0.9);
      oval(3, -9, 4, 4, cream, 0.85);
      oval(3, -13, 2, 1.6, red, 0.7);
      path([6, -10, 9, -8, 6, -7], gold, 0.7);
      oval(-2, h ? -7 : -5, 3, 2.5, '#f4c189', 0.65);
    } else if (k === 6) {
      for (const x of [-7, 4]) rect(x, -8, 3, 8, cream, 1, 0.8);
      oval(-2, -9, 10, 6, cream, 1);
      oval(-7, -10, 4, 4, '#c18659');
      stroke(wood, 2, 6, -17, 4, -22, 7, -20);
      oval(7, -14, 6, 6, cream, 1);
      oval(2, -16, 4, 2, '#ce8a66', 0.7);
      oval(10, -12, 4, 2, '#eeb590', 0.65);
      oval(4, -8, 2, 2, gold, 0.7);
      if (h) stroke(cream, 1, -10, -10, -15, -16);
    } else if (k === 7) {
      oval(0, -3, 9, 3, '#9fcea9', 0.8);
      oval(6, -6, 3, 4, '#bfe0b0', 0.8);
      oval(-2, -7, 6, 6, '#bf92b3', 0.9);
      stroke(cream, 1, -2, -7, 0, -7, 0, -4, -5, -5, -5, -10, -1, -11);
      for (const xx of [5, 8]) {
        stroke(ink, 0.9, xx, -8, xx + 1, -12);
        oval(xx + 1, -12, 1, 1, gold, 0.6);
      }
      if (h) for (let j = 0; j < 3; j++) oval(-8 + j * 4, -15 - j * 2, 1.4, 1.4, '#c5fff6', 0.5);
    } else {
      oval(-6, -4, 3, 3, cream, 0.8);
      oval(-1, -5, 6, 5, '#e5c5ae', 0.9);
      for (const xx of [1, 5]) {
        oval(xx, -13, 2, h ? 3 : 5, cream, 0.8);
        oval(xx, -13, 0.8, 2, '#e99687');
      }
      oval(4, -8, 5, 4, cream, 0.8);
    }
    const ex = [0, 0, 0, 0, 0, 4, 8, 7, 5][k],
      ey = k === 6 ? -15 : k === 7 ? -6 : -9;
    if (h || sleep) stroke(ink, 0.85, ex - 1, ey, ex, ey - 1, ex + 1, ey);
    else oval(ex, ey, 0.9, 1, ink);
    oval(ex - 1, ey + 2, 1.2, 0.65, '#ed9074');
    g.restore();
  }
  function edge(c) {
    const k = c.type,
      d = c.data,
      u = held?.c === c ? lift : 0;
    for (let j = -1; j <= 1; j++) {
      const x = j * 59;
      if (k === 0) {
        rect(x - 28, 2, 56, 16, wood, 4, 1);
        rect(x - 25, 3, 50, 10, '#87c8cb', 3, 0.8);
        if (d.ready)
          for (const i of [-1, 0, 1]) {
            const a = x + i * 14;
            if (u && (a + 80) / 160 < (held.dir === 1 ? u : 1 - u) === (held.dir === 1)) continue;
            path([a - 9, 11, a, 0, a + 9, 11], cream, 0.7);
          }
      } else if (k === 1) {
        const y = 23 - u * 20 + (calm ? 0 : sin(clock * 2 + j));
        buoy(x, 1, 5);
        stroke(ink, 1, x, 5, x, y);
        rect(x - 13, y - 5, 26, 12, wood, 5, 1);
        for (let i = -2; i <= 2; i++) stroke(light, 1, x + i * 4 - 3, y - 4, x + i * 4 + 2, y + 6);
        if (d.ready) oval(x, y, 5, 3, '#e88065', 0.7);
      } else {
        for (const dx of [-16, 0, 16]) {
          const a = x + dx;
          stroke('#487572', 1, a, 8, a + 2, 20, a - 1, 27);
          oval(a, 7, 10, 4, teal, 0.8);
          if (d.sown) {
            sprig(a, 5, 0.9);
            if (d.ready) oval(a, -3, 3, 3, ['#b5d76b', '#ffadbf', '#faf6c2'][d.crop], 0.6);
          }
        }
      }
    }
    if (d.ready) {
      glow(79, 1, 8, '#ffffbaaa');
      star(79, 1, 4);
    }
  }
  function seabed(c, q) {
    const n = model.night,
      k = c.type;
    rect(
      -168,
      0,
      336,
      240,
      gradient(
        0,
        240,
        ...(n
          ? ['#407ba799', '#204f78eb', '#144a62', '#24567700']
          : ['#83f1dc77', '#46b6beef', '#25899b', '#2b8f9a00'])
      )
    );
    for (let i = 0; i < 4; i++) {
      const x = -161 + i * 76;
      path([x, 0, x + 30, 0, x + 70, 192, x + 43, 192], gradient(0, 192, '#fff8bb39', '#fff7cf00'));
    }
    for (let j = 0; j < 18; j++) {
      const x = j * 18 - 152,
        y = 173 + sin(j * 4) * 8;
      oval(x, y + 8, 21, 13, n ? '#15396233' : '#217d8e34');
      stroke('#215e762f', 4, x, y, x - 3, y - 21, x + 1, y - 33);
    }
    // Scalloped sand shelf, open between sections.
    q.beginPath();
    q.moveTo(-168, 199);
    q.bezierCurveTo(-98, 164, 12, 221, 168, 199);
    q.lineTo(168, 246);
    q.lineTo(-168, 246);
    q.closePath();
    q.fillStyle = gradient(
      185,
      245,
      n ? '#7799a1' : '#f4dc9e',
      n ? '#316382' : '#69b0ab',
      n ? '#234e7000' : '#2b8f9a00'
    );
    q.fill();
    for (let i = 0; i < 32; i++) {
      const x = i * 10 - 157;
      oval(x, 205 + sin(i * 7) * 6, 1 + (i % 3), 0.9, '#faedb960');
    }
    for (const x of [-127, 103, 140]) {
      const y = 198 + sin(x) * 3;
      oval(x, y, 19, 7, '#50868e', 0.9);
      oval(x + 6, y - 4, 10, 6, '#7aa5a1', 0.8);
      for (let j = -1; j <= 1; j++) {
        const a = x + j * 5,
          b = y - 13 - abs(j) * 4;
        stroke('#a35258', 4, a, y - 3, a + j * 3, b, a + j * 6, b - 7);
        stroke('#f89778', 2.5, a, y - 3, a + j * 3, b, a + j * 6, b - 7);
        stroke('#ffa27f', 2, a, b + 4, a - 6, b - 2);
      }
      sprig(x - 12, y, 1.5);
    }
    if (c.data.seabed)
      for (let j = -2; j <= 2; j++) {
        const x = j * 26,
          y = 196 + sin(j) * 5;
        if (k === 1 || k === 4) sprig(x, y, k === 4 ? 2.2 : 1.2);
        else {
          oval(x, y, k === 2 ? 9 : 6, 4, k === 2 ? '#ba8d82' : '#ffcfaa', 0.8);
          for (let i = -1; i <= 1; i++) stroke(cream, 0.75, x, y + 3, x + i * 4, y - 2);
        }
      }
    if (k === 2) {
      rope(-105, 46, 210, 7);
      for (let j = -3; j <= 3; j++) buoy(j * 33, 52 - j * j * 0.7, 4);
    }
    if (n) glow(0, 119, 112, '#60ffcf5a');
    for (const side of [-1, 1])
      if (c.index === (side === 1 ? 0 : world.parts.length - 1)) {
        const a = q.createLinearGradient(168 * side, 0, 124 * side, 0);
        a.addColorStop(0, '#0000');
        a.addColorStop(1, '#000');
        q.save();
        q.beginPath();
        q.rect(side === 1 ? 124 : -168, 0, 44, 247);
        q.clip();
        q.globalCompositeOperation = 'destination-in';
        rect(side === 1 ? 124 : -168, 0, 44, 247, a);
        q.restore();
      }
  }
  function marine(c) {
    const d = c.data,
      t = phase(),
      k = c.type,
      u = held?.c === c ? lift : 0;
    for (let i = 0; i < 8; i++) {
      const y = 181 - ((t * 15 + i * 29) % 147),
        x = -140 + i * 39 + sin(y * 0.11) * 4;
      oval(x, y, 1.6, 1.6, '#aaf4ff69');
      stroke('#edfffa', 0.6, x - 1, y, x, y - 1);
    }
    if (k === 1 || k === 3 || k === 4) {
      for (let i = -6; i <= 6; i++) {
        if (k === 3 && abs(i) < 5) continue;
        const x = i * (k === 1 ? 13 : 19),
          y = k === 1 ? 44 : 195;
        const cut = k === 1 && (!d.ready || (u > 0 && (i * held.dir + 6) / 13 < u));
        for (let j = 0; j < (cut ? 2 : (k === 4 ? 4 : 8) + Math.round(2 * sin(i * 7))); j++) {
          const a = x + sin(t * 1.2 + j * 0.46 + i) * j * 0.65,
            b = y + j * (k === 1 ? 8 : -8);
          stroke(
            '#34756c',
            2,
            a,
            b,
            x + sin(t * 1.2 + (j + 1) * 0.46 + i) * (j + 1) * 0.65,
            b + (k === 1 ? 8 : -8)
          );
          const sign = (j + i) % 2 ? 1 : -1;
          path(
            [a, b + 4, a + sign * 5, b + 1, a + sign * 7, b - 6, a + sign * 2, b - 4],
            j % 2 ? '#56a582' : '#94c079',
            0.6
          );
        }
      }
      if (k === 1) rope(-91, 39, 182, 6);
      if (k === 1 && u && !calm)
        for (let j = 0; j < 4; j++)
          oval(p.x - c.x + sin(j + t) * 7, 65 - ((j * 13 + t * 27) % 48), 3, 6, '#a3c974', 0.6);
    }
    if (k === 0) {
      for (const x of [-66, 0, 66]) {
        const y = 76 - (held?.kind === 'rope' ? u * 50 : 0) + sin(t * 1.4 + x) * 1.5;
        stroke(wood, 1.4, x, -9, x, y);
        path([x - 18, y, x, y - 14, x + 18, y], null, 1);
        rect(x - 19, y - 3, 38, 12, wood, 4, 1);
        for (let i = -3; i <= 3; i++) stroke(light, 1.4, x + i * 5, y - 1, x + i * 5, y + 7);
        if (d.ready) {
          for (const j of [-1, 0, 1]) oval(x + j * 9, y - 3, 5, 4, '#ba99bc', 0.85);
          oval(x, y - 6 - u * 12, 8, 4, '#ffdcc9', 0.9);
          if (u > 0.2) {
            glow(x, y - 5, 18, '#ffe675ce');
            oval(x, y - 5, 4, 4, cream, 0.8);
          } else star(x + 10, y - 13, 3);
        }
      }
    }
    for (let i = 0; i < (k === 2 ? 11 : 5); i++) {
      const a = t * 0.76 + i * 0.45,
        x = (d.fedFish ? 32 : 89) * sin(a) + i * 4 - 12,
        y = (k >= 3 ? 72 : 131) + 12 * sin(a * 2) + (i % 3) * 5;
      g.save();
      g.translate(x, y);
      g.scale(cos(a) > 0 ? 1 : -1, 1);
      path([-5, 0, -11, -4, -10, 4], gold, 0.65);
      oval(0, 0, 7, 3, i % 2 ? '#fac285' : '#b0e7dc', 0.75);
      oval(4, -0.4, 1, 1, ink);
      g.restore();
    }
    if (k < 3) return;
    const otter = k === 3,
      riding = held?.kind === 'ride' && held.c === c && held.running;
    for (let i = 0; i < (d.pair ? 2 : 1); i++) {
      const live = d.react > clock && (i === d.which || !d.pair),
        u = live ? 1 - (d.react - clock) / 2.6 : 0;
      const sleep = model.night && !live && otter,
        fetch = live && d.throw && !calm;
      const x = riding
        ? p.x - c.x
        : live
          ? fetch
            ? sin(u * PI) * 70
            : i * 43
          : sleep
            ? 95 - i * 186
            : sin(t * (otter ? 0.72 : 0.32) + i * 3) * (d.pair ? 28 : 52) + (d.pair ? i * 72 - 36 : 0);
      const y = riding
        ? 132
        : sleep
          ? 128
          : live
            ? 122 + (fetch ? sin(u * PI) * 34 : 0)
            : 131 + sin(t + i) * 9;
      if (fetch)
        oval(u < 0.5 ? u * 140 : x - 18, u < 0.5 ? 122 - 24 * sin(u * PI * 2) + u * 68 : y, 5, 4, cream, 0.8);
      g.save();
      g.translate(x, y);
      g.scale(live || cos(t * (otter ? 0.72 : 0.32) + i * 3) < 0 ? -1 : 1, 1);
      if (otter) {
        if (!calm) g.rotate(live && !fetch ? Math.min(PI * 2, u * 9) : 0.17 * sin(t * 2));
        stroke(ink, 7, -10, 4, -23, 7, -30, 4 + sin(t * 2) * 3);
        stroke('#855448', 5, -10, 4, -23, 7, -30, 4 + sin(t * 2) * 3);
        oval(-2, 2, 18, 11, '#955d46', 1.3);
        oval(-2, live || sleep ? -2 : 5, 12, 6, '#ffcf99', 0.8);
        for (const j of [-1, 1]) oval(13 + j * 8, -12, 4, 4, '#875040', 1);
        oval(13, -5, 12, 11, '#ac6b4b', 1.1);
        oval(14, -3, 10, 8, '#ffe0ab');
        for (const j of [-1, 1]) {
          if (sleep || live) stroke(ink, 1, 13 + j * 5, -5, 15 + j * 5, -6, 16 + j * 5, -5);
          else oval(14 + j * 5, -6, 1.4, 1.6, ink);
          oval(-2 + j * 5, live ? -5 : 2, 3, 4, '#965740', 0.7);
        }
        oval(14, -3, 2.3, 1.5, ink);
        stroke(ink, 0.9, 12, -1, 14, 0, 16, -1);
        if (sleep) for (let j = -1; j <= 1; j++) stroke('#7fb767', 4, j * 5 - 2, -7, j * 5 - 6, 9);
      } else {
        oval(-36, 5 + sin(t) * 3, 13, 8, '#75a4ab', 1.1);
        oval(-5, 1, 33, 17, '#88bfc0', 1.3);
        oval(19, 0, 18, 16, '#95ccbe', 1);
        oval(27, 6, 11, 7, '#ffdeb9', 0.8);
        oval(17, -3, 2, 2, ink);
        oval(20, 1, 3, 1.5, '#ee9f8a');
        oval(4, 10, 10, 6, '#619ca6', 1);
        oval(-11, -4, 6, 6, gold);
        oval(-9, -6, 5, 5, '#88bfc0');
        if (live) glow(14, 0, 32, '#fff29980');
      }
      g.restore();
    }
  }
  function draw(ctx, t, reduced) {
    g = ctx;
    calm = reduced;
    clock = t;
    const m = g.getTransform(),
      lo = -m.e / m.a,
      hi = (canvas.width - m.e) / m.a;
    if (!bridge) bridge = {};
    if (hi > start - 4)
      cache(bridge, start - 4, -55, 58, 37, () => {
        rect(start - 3, -31, 54, 7, wood, 2, 1);
        rope(start, -47, 40, 7);
        for (let i = 0; i < 6; i++) rect(start + i * 8, -31, 8, 4, light, 1, 0.7);
      });
    scenery ??= {};
    for (const a of world.parts) {
      const centre = a[3].x;
      if (centre + 170 < lo || centre - 170 > hi) continue;
      g.save();
      g.translate(centre, 0);
      cache(a[4], -168, 0, 336, 247, q => seabed(a[4], q));
      marine(a[4]);
      cache(scenery, -168, -66, 336, 155, platform);
      for (const c of a.slice(0, 3)) {
        g.save();
        g.translate(c.x - centre, 0);
        cache(
          c,
          -56,
          -133,
          112,
          106,
          q => {
            deck(c);
            if (model.night) {
              q.globalCompositeOperation = 'source-atop';
              rect(-56, -133, 112, 106, '#39276138');
            }
          },
          3
        );
        if (house(c)) c.data.pets.forEach((b, i) => animal(c, b, i));
        if (matches(c)) star(32, -76, 4);
        g.restore();
      }
      const e = a[3];
      if (e.type === 1 || held?.c === e) edge(e);
      else cache(e, -94, -13, 188, 45, () => edge(e), 3);
      if (matches(e)) star(-86, 1, 5);
      if (matches(a[4])) star(99, 46, 4);
      g.restore();
    }
    if (menu === 'edit')
      for (const c of world.parts[section]) {
        const y = [-126, -10, 39][c.row],
          h = [93, 45, 164][c.row],
          w = c.row ? 323 : 104;
        g.save();
        g.setLineDash([4, 4]);
        rect(c.x - w / 2, y, w, h, c === selected || swap === c ? '#ffcb5577' : '#ffefbd18', 9);
        g.strokeStyle = c === selected ? gold : cream;
        g.lineWidth = 1.5;
        g.stroke();
        g.restore();
        oval(c.x, y + h / 2, 10, 10, cream, 1);
        stroke(ink, 1.6, c.x - 4, y + h / 2, c.x + 4, y + h / 2);
        stroke(ink, 1.6, c.x, y + h / 2 - 4, c.x, y + h / 2 + 4);
      }
    if (p.y > 12 && p.state === 'climb') {
      oval(p.x, p.y - 29, 17, 17, '#afffff4c', 1);
    }
    if (motion().inside === kitchen()?.id) {
      const x = kitchen().x - 30;
      rect(x - 9, -51, 18, 22, light, 4, 1);
      rect(x - 10, -50, 20, 4, teal, 1, 1);
      rect(x - 10, -36, 20, 4, teal, 1, 1);
      stroke(wood, 2, x, -48, x, -57 + (churn > 0 ? sin(phase() * 7) * 4 : 0));
      if (churn > 0)
        for (let j = 0; j < 3; j++)
          oval(x + 5 + j * 3, -54 - ((phase() * 12 + j * 5) % 15), 2, 3, '#fff7d7ae');
      if (churn < 0) {
        oval(x, -56, 8, 5, gold, 1);
        star(x + 6, -64, 3);
      }
    }
    if (held?.duration) {
      const x = p.x,
        y = p.y - 55;
      rect(x - 21, y, 42, 5, ink, 2);
      rect(x - 20, y + 1, 40 * lift, 3, gold, 1);
      if (held.kind === 'salt') {
        stroke(wood, 2, x, y + 38, x + 14 * p.dir, 7);
        stroke(cream, 2, x + 14 * p.dir - 6, 7, x + 14 * p.dir + 6, 7);
      }
      if (held.kind === 'trap' || held.kind === 'rope') stroke(cream, 1.2, x + 8, p.y - 12, held.c.x, 8);
    }
  }
  function swimmer(ctx) {
    if (p.f !== -1 || p.state === 'climb') return;
    ctx.translate(0, -22 + (calm ? 0 : sin(clock * 2) * 1.65));
    ctx.rotate(clamp(0.16 + p.v * p.dir * 0.012, -0.7, 0.93));
    ctx.translate(0, 22);
    oval(0, -31, 16, 16, '#c2fafa54', 1.1);
    stroke(cream, 1.5, -12, -38, -8, -42, -5, -43);
    for (let i = 0; i < 3; i++) oval(-18 - i * 4, -28 - ((phase() * 17 + i * 8) % 25), 1.5, 1.5, '#e1ffffaf');
  }

  function overlay(g, v) {
    const { X, Y, z, dpr, W, H } = v;
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if ((pending || held) && !held?.duration) {
      const a = pending || held;
      const x = X + (a.x ?? a.c.x) * z,
        y = Y + [-73, -8, 36][a.c.row] * z;
      path([x - 6, y - 8, x + 6, y - 8, x, y], gold, 1.5);
    }
    if (
      (held?.kind === 'water' || (acting === 'water' && poseTime > 0)) &&
      p.f === 0 &&
      p.state !== 'climb'
    ) {
      const x = X + p.x * z,
        y = Y + p.y * z;
      for (let i = 0; i < 6; i++) {
        const t = calm ? i / 6 : (clock * 3 + i / 6) % 1;
        oval(x + p.dir * (17 + 7 * t + (i % 3)) * z, y - (18 - 14 * t) * z, z, z * 1.4, '#8de8fe', 0.7);
      }
    }
    if (menu === 'map') {
      g.font = 'bold 12px system-ui';
      g.textAlign = 'center';
      for (let i = 0; i < world.parts.length; i++) {
        const x = X + (start - (i + 0.5) * span) * z,
          y = Y - 133 * z - 19;
        rect(x - 17, y - 13, 34, 26, cream, 10, 1.2);
        g.fillStyle = ink;
        g.fillText(i + 1, x, y + 4);
      }
    }
    hearts = hearts.filter(a => clock - a.start < 1.25);
    for (const a of hearts) {
      const u = (clock - a.start) / 1.25;
      g.save();
      g.translate(X + a.x * z, Y + a.y * z - (calm ? 0 : 24 * u));
      g.globalAlpha = Math.min(1, 3 - 3 * u);
      if (a.star) star(0, 0, Math.min(11, 14 * z));
      else {
        g.beginPath();
        g.moveTo(0, 9);
        g.bezierCurveTo(-23, -6, -7, -16, 0, -7);
        g.bezierCurveTo(7, -16, 23, -6, 0, 9);
        g.fillStyle = '#ff8291';
        g.fill();
        g.strokeStyle = ink;
        g.lineWidth = 1.4;
        g.stroke();
      }
      g.restore();
    }
    flies = flies.filter(a => clock - a.start < 0.92);
    if (flies.length) {
      const bag = $('#bag').getBoundingClientRect();
      for (const a of flies) {
        const u = (clock - a.start) / 0.92,
          k = calm ? 0 : u * u;
        const x = (X + a.x * z) * (1 - k) + (bag.x + bag.width / 2) * k;
        const y =
          (Y + a.y * z) * (1 - k) +
          (bag.y + bag.height / 2) * k -
          (calm ? 0 : sin(u * PI) * 68 + abs(sin(u * PI * 3)) * 12);
        oval(x, y, 10, 10, cream, 1.3);
        if (a.item === 'Telur Puff') oval(x, y, 5, 7, '#ffdb9b', 1);
        else if (a.item === 'Mutiara') oval(x, y, 7, 7, '#d7c6ef', 1);
        else if (seeds.includes(a.item)) {
          oval(x, y + 1, 6, 6, ['#e87787', '#ff9751', red][seeds.indexOf(a.item)], 1);
          oval(x - 1, y - 4, 4, 2, leaf, 0.6);
        } else star(x, y, 7);
      }
    }
    g.restore();
  }
  return { swim, swimmer, init, world, speed, framing, ladder, tap, key, tick, pose, draw, overlay, left };
}
