'use strict';

const RAFT_data = {
  span: 336,
  start: -194,
  rows: [
    ['Bedeng', 'Sea peach', 'Lantern plum', 'Sea lime', 'Pearl fig', 'Shell Coop', 'Kelp Barn'],
    ['Tambak garam', 'Pot terapung', 'Jaring ikan'],
    ['Wool ray', 'Truffle seal', 'Keranjang tiram', 'Tirai kelp', 'Moon manatee']
  ],
  templates: [
    [
      [1, 0, 5],
      [0, 1, 2],
      [3, 2, 0]
    ],
    [
      [6, 0, 2],
      [1, 2, 0],
      [1, 3, 2]
    ],
    [
      [3, 4, 0],
      [2, 0, 1],
      [2, 4, 0]
    ]
  ],
  seeds: ['Lobak', 'Wortel', 'Tomat'],
  fruit: ['', '#ff9778', '#d58bc5', '#bed569', '#ffe7b1'],
  residents: {
    5: ['Puffhen', 'Telur Puff'],
    6: ['Milk snail', 'Susu siput'],
    7: ['Wool ray', 'Bulu pari'],
    8: ['Truffle seal', 'Truffle laut'],
    9: ['Moon manatee', 'Krim laut']
  },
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
  let lastInside = -1,
    cells = [],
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
    hearts = [],
    seaCache;
  const left = () => start - world.parts.length * span;
  const name = c => rows[c.row][c.type];
  const resident = c =>
    c.row === 0 ? (c.type >= 5 ? c.type : 0) : c.row === 2 ? [7, 8, 0, 0, 9][c.type] : 0;
  const house = c => c.row === 0 && resident(c);
  const oyster = c => c.row === 2 && c.type === 2;
  const bed = c => c.row === 0 && !c.type;
  const cropX = (c, i) => c.x - 40 + i * 20;
  const near = (list, x = p.x) => list.reduce((a, c) => (!a || abs(c.x - x) < abs(a.x - x) ? c : a), null);
  function configure(c, type) {
    c.type = type;
    c.states ??= {};
    c.data = c.states[type] ??= {
      fed: false,
      pet: false,
      ready: true,
      age: 2,
      plants: [2, 2, 1, 1, 0].map((stage, i) => ({ stage, wet: false, kind: i % 3 }))
    };
    c.cache = null;
    c.front = null;
    c.station = null;
    c.fade = 0;
    c.joy = 0;
  }
  function add() {
    const index = world.parts.length;
    if (index >= templates.length) return;
    const part = [];
    templates[index].forEach((row, r) =>
      row.forEach((type, col) => {
        const c = { row: r, col, index, x: start - index * span - span + 56 + 112 * col };
        configure(c, type);
        part.push(c);
      })
    );
    world.parts.push(part);
    cells = world.parts.flat();
    floors[0][0] = left() + 6;
    floors[-1] = [left() + 6, start - 6, 108];
    section = index;
  }
  function say(text, duration = 2.3) {
    notice = text;
    until = clock + duration;
  }
  function label(c) {
    return resident(c) ? residents[resident(c)][0] : name(c);
  }
  function earn(item, c, x = c.x, y = [-58, 5, 72][c.row]) {
    world.bag[item] = (world.bag[item] || 0) + 1;
    flies.push({ x, y, start: clock, item });
    say('+1 ' + item, 1.35);
    updateHeader();
  }
  function animalX(c) {
    const id = resident(c);
    return (
      c.x +
      (calm || model.night || c.joy > 0
        ? 0
        : sin(clock * (id === 6 ? 0.48 : 1.12) + c.col * 2) * (house(c) ? 9 : 12))
    );
  }
  function ready(c) {
    return bed(c) ? c.data.plants.some(b => b.stage === 2) : c.data.ready;
  }
  function nextDay() {
    cancel();
    world.day++;
    model.night = false;
    camera();
    for (const c of cells) {
      const d = c.data;
      if (bed(c))
        for (const b of d.plants) {
          if (b.wet && b.stage >= 0) b.stage = Math.min(2, b.stage + 1);
          b.wet = false;
        }
      else if (resident(c)) {
        if (d.fed && d.pet) d.ready = true;
        d.fed = d.pet = false;
      } else if (oyster(c)) {
        d.age = Math.min(2, d.age + 1);
        d.ready = d.age === 2;
      } else d.ready = true;
      c.cache = c.front = c.station = null;
      c.joy = 0;
    }
    menu = '';
    say('Pagi baru · tanaman yang disiram tumbuh', 3);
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
  function route(c, kind, x = c.x, i) {
    pending = { c, kind, x, i };
    go(x, c.row === 2 ? -1 : 0);
  }
  function choose(c, x) {
    const d = c.data;
    if (resident(c)) {
      const part = x - c.x;
      if (part < -25) route(c, 'feed', c.x - 25);
      else if (part > 25) route(c, 'collect', c.x + 23);
      else route(c, 'pet', c.x - 15);
    } else if (bed(c)) {
      const i = clamp(Math.round((x - c.x + 40) / 20), 0, 4),
        b = d.plants[i];
      route(c, b.stage === 2 ? 'harvest' : b.stage < 0 ? 'sow' : 'water', cropX(c, i), i);
    } else if (oyster(c)) route(c, 'rope', c.x - 16);
    else route(c, 'collect', c.x - 10);
    say('Menuju ' + label(c), 1);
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
    return true;
  }
  function perform({ c, kind, i }) {
    const d = c.data,
      id = resident(c);
    face(kind === 'feed' ? -1 : 1);
    poseTime = 0.64;
    acting = kind;
    if (id) c.station = null;
    if (bed(c)) {
      if (!applyCrop(c, i, kind)) say('Tanah sudah basah');
      else if (kind === 'water') say('Sudah disiram');
    } else if (kind === 'pet') {
      d.pet = true;
      c.joy = 1.45;
      hearts.push({ x: c.x, y: house(c) ? -68 : 47, start: clock });
      say(label(c) + (d.fed ? ' · Terawat hari ini' : ' · Ketuk palung kiri untuk memberi makan'));
    } else if (kind === 'feed') {
      say(d.fed ? 'Pakan sudah penuh' : 'Pakan terisi · ' + label(c));
      d.fed = true;
    } else if (kind === 'rope') {
      if (!d.ready) say('Tiram tumbuh · ' + d.age + '/2 malam');
      else say('Tahan Tarik untuk mengangkat tiram', 4);
    } else if (d.ready) {
      const item =
        id === 8 && world.day % 3 === 0
          ? 'Mutiara'
          : id
            ? residents[id][1]
            : c.row === 0
              ? name(c)
              : c.row === 1
                ? ['Garam', 'Herba laut', 'Ikan'][c.type]
                : 'Kelp';
      earn(item, c, id ? c.x + 36 : c.x);
      d.ready = false;
      c.cache = null;
    } else say(id ? 'Besok ada hasil bila dielus dan diberi makan' : 'Tumbuh lagi besok');
    if (id && focus === c) tools();
  }
  function startRow(kind) {
    const c = near(cells.filter(bed));
    if (!c) {
      say('Pasang Bedeng lewat Tata');
      return;
    }
    cancel();
    menu = '';
    focus = null;
    recenter();
    const dir = p.x > c.x ? -1 : 1;
    held = { kind, c, dir, turn: abs(p.x - c.x) < 35 };
    go(c.x + dir * 43, 0);
    say(kind === 'water' ? 'Siram · tahan sampai ujung' : 'Panen · tahan sampai ujung');
  }
  function release() {
    if (held) {
      if (held.kind === 'rope' && lift > 0 && lift < 1) say('Tahan sampai keranjang terangkat');
      held = null;
      stop();
      lift = 0;
    }
    document.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'));
  }
  function startRope(c) {
    if (!c.data.ready) {
      say('Tiram tumbuh · ' + c.data.age + '/2 malam');
      return;
    }
    cancel();
    held = { kind: 'rope', c };
    go(c.x - 21, -1);
    say('Tahan tali sampai penuh', 6);
  }
  function collectOyster(c) {
    c.data.ready = false;
    c.data.age = 0;
    c.cache = null;
    earn('Mutiara', c, c.x, 34);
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
      const { c, kind } = held;
      if (kind === 'rope') {
        if (arrived) {
          face(1);
          lift = Math.min(1, lift + dt / 1.45);
          if (lift === 1) collectOyster(c);
        }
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
    for (const c of cells)
      if (resident(c)) {
        c.joy = Math.max(0, c.joy - dt);
        const open = house(c) && p.f === 0 && abs(c.x - p.x) < 49 && inside < 0;
        c.fade = calm ? +open : clamp(c.fade + (open ? 1 : -1) * dt * 4, 0, 1);
      }
    if (!menu && inside < 0) {
      const c = near(cells.filter(a => a.row === (p.f === -1 ? 2 : 0)));
      const target = c && abs(p.x - c.x) <= 56 && p.f !== 1 ? c : null;
      if (target !== focus && !held) {
        focus = target;
        tools();
      }
    } else if (focus) {
      focus = null;
      tools();
    }
    if (lastInside !== inside) {
      lastInside = inside;
      tools();
    }
    const message =
      menu === 'map'
        ? 'Ketuk tujuan untuk mendekat'
        : menu === 'edit' && !selected
          ? 'Ketuk bingkai untuk mengganti isi'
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
    if (bed(c)) return 'Ketuk tanaman · tahan Siram atau Panen';
    if (resident(c))
      return (
        label(c) +
        ' · ' +
        (c.data.pet ? '♥' : 'Elus') +
        ' · ' +
        (c.data.fed ? 'Kenyang' : 'Pakan kiri') +
        (c.data.ready ? ' · Hasil kanan' : '')
      );
    if (oyster(c))
      return c.data.ready ? 'Tiram siap · tahan Tarik' : 'Tiram tumbuh · ' + c.data.age + '/2 malam';
    return name(c) + (ready(c) ? ' · Ketuk untuk panen' : ' · Tumbuh besok');
  }
  function pose(m) {
    if (p.f === 1 || p.state === 'climb' || p.state === 'door') return;
    const a = held?.kind || (poseTime ? acting : null);
    if (!a) return;
    m.idle = false;
    const pulse = calm ? 0.6 : held ? 0.72 + 0.2 * sin(clock * 9) : sin((PI * poseTime) / 0.64);
    if (a === 'water') {
      m.pour = pulse;
      m.bucket = true;
      m.bend = 0.2;
    } else if (a === 'rope') {
      m.open = pulse;
      m.bend = 0.35 * pulse;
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
      !held &&
      !motion().held &&
      (!motion().goal || pending?.c === focus) &&
      focus.fade > 0.3;
    const key = map ? 'map' : edit ? 'edit' : room || barn ? 'room' : 'walk';
    const ox = short ? w * 0.48 : w / 2,
      oy = short ? (h - 94) / 2 : h / 2 - 47;
    const width = w - (short ? 268 : 16),
      height = h - (short ? 108 : 278);
    const fit = Math.min(width / (190 - left()), height / 410);
    const scale = Math.min(width / (barn ? 120 : 101), height / 92, 6);
    const base = map
      ? fit
      : edit
        ? Math.min(width / 352, height / 245, 2.9)
        : key === 'room'
          ? scale
          : Math.min(w / 224, (h - (short ? 100 : 210)) / 246, 3.4);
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
      ? -65
      : edit
        ? -4
        : room
          ? room.y - 42
          : barn
            ? -68
            : p.y - 32 + clamp((-p.x - 145) / 65, 0, 1) * (52 - (p.y + 28) * 0.45);
    return { key, base, fit, x, y, ox, oy };
  }
  function ladder(goal) {
    if ((goal.f === 1 && p.f === 0) || p.f === 1) return 0;
    const x = goal.f === -1 ? goal.x : p.x;
    return start - clamp(Math.floor((start - x) / span), 0, world.parts.length - 1) * span - 112;
  }
  function button(parent, title, fn, on = false, sym = title) {
    const b = document.createElement('button');
    b.innerHTML = symbol(sym) + title;
    b.className = on ? 'on' : '';
    b.onclick = fn;
    parent.append(b);
    return b;
  }
  function longButton(parent, title, fn) {
    const b = button(parent, title, () => {});
    b.className = 'hold';
    b.onpointerdown = e => {
      if (e.button !== 0) return;
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      fn();
      b.classList.add('pressed');
    };
    b.onpointerup = b.onpointercancel = b.onlostpointercapture = release;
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
    if (menu === 'edit') section = near(cells).index;
    if (menu === 'map' || menu === 'edit') resetView();
    ui();
  }
  function tools() {
    const box = $('footer');
    box.replaceChildren();
    if (menu || motion().inside >= 0) return;
    if (focus && oyster(focus)) {
      const c = focus;
      longButton(box, 'Tarik', () => startRope(c));
      button(box, 'Naik ke dek', () => {
        cancel();
        go(p.x, 0);
      });
    } else if (focus && resident(focus)) {
      const c = focus;
      for (const [i, t] of ['Pakan', 'Elus', 'Ambil'].entries())
        button(
          box,
          t,
          () => {
            cancel();
            choose(c, c.x + (i - 1) * 38);
          },
          [c.data.fed, c.data.pet, c.data.ready][i]
        );
    } else if (p.f === -1)
      button(box, 'Naik ke dek', () => {
        cancel();
        go(p.x, 0);
      });
    else {
      button(box, 'Benih', () => panel('seed'));
      longButton(box, 'Siram', () => startRow('water'));
      longButton(box, 'Panen', () => startRow('harvest'));
    }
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
        world.parts.length < 3
          ? 'Tambah bagian ' + (world.parts.length + 1) + ' di kiri'
          : 'Tiga bagian terpasang',
        () => {
          if (world.parts.length < 3) add();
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
        rows[c.row].forEach((t, i) =>
          button(
            box,
            t,
            () => {
              configure(c, i);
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
    if (menu === 'map') {
      menu = '';
      ui();
      cancel();
      if (x < start) go(clamp(x, left() + 9, start - 8), y > 34 ? -1 : 0);
      else if (s) visit(s);
      else go(x, y < -110 ? 1 : 0);
      return true;
    }
    const row = y < -9 ? 0 : y < 35 ? 1 : 2;
    const c = near(
      cells.filter(c => c.row === row),
      x
    );
    if (menu === 'edit') {
      if (c.index === section && abs(x - c.x) <= 56 && y >= -132 && y < 125) select(c);
      else {
        selected = null;
        ui();
      }
      return true;
    }
    if (menu) {
      panel(menu);
      return true;
    }
    if (held && !held.auto) return true;
    cancel();
    if (x < start && x >= left()) {
      if (y < -128 || y > 130 || (y < -85 && bed(c))) go(x, y > 34 ? -1 : 0);
      else choose(c, x);
      return true;
    }
    if (!s) {
      go(x, y < -110 && x > -105 ? 1 : 0);
      return true;
    }
    return false;
  }
  function key(k, e) {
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
    if (menu === 'edit' && k.startsWith('arrow')) {
      const list = world.parts[section];
      const step = { arrowleft: -1, arrowright: 1, arrowup: -3, arrowdown: 3 }[k];
      select(list[(Math.max(0, list.indexOf(selected)) + step + 9) % 9]);
      $('section button').focus();
      return true;
    }
    if (menu) return true;
    if (k === ' ') {
      if (e.target.tagName === 'BUTTON') return true;
      e.preventDefault();
      if (focus && oyster(focus)) startRope(focus);
      else if (p.f === -1 && focus) {
        cancel();
        choose(focus, focus.x);
      } else startRow(e.shiftKey ? 'harvest' : 'water');
      return true;
    }
    if (k === 'e' && p.x < start) {
      cancel();
      const c = near(cells.filter(c => c.row === (p.f === -1 ? 2 : e.shiftKey ? 1 : 0)));
      choose(c, p.x);
      return true;
    }
    if (k.startsWith('arrow')) {
      if (held && held.kind !== 'rope' && (k === 'arrowleft' || k === 'arrowright')) {
        held.turn = false;
        held.dir = k === 'arrowleft' ? -1 : 1;
        go(held.c.x + held.dir * 43, 0);
        return true;
      }
      cancel();
      if (k === 'arrowdown' && p.f === 0 && p.x < start) {
        go(p.x, -1);
        return true;
      }
      if (k === 'arrowup' && p.f === -1) {
        go(p.x, 0);
        return true;
      }
      if (p.x < start && k === 'arrowup') return true;
    }
    return false;
  }
  function speed(target) {
    if (target === null || (held && held.kind !== 'rope') || pending?.kind === 'plantRow') return 58;
    return clamp(abs(target - p.x) * 0.84, 58, 154);
  }
  function init() {
    add();
    p.x = start - 168 + 46;
    p.dir = -1;
    $('#bag').onclick = () => panel('bag');
    $('#light').onclick = () => {
      model.night = !model.night;
      camera();
      for (const c of cells) c.cache = c.front = null;
      ui();
    };
    window.addEventListener('keyup', e => {
      if (e.key === ' ') release();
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
  function coop(c, front) {
    const hen = c.type === 5,
      a = hen ? red : teal;
    if (!front) {
      rect(-48, -112, 96, 84, '#b97551', 2, 1.6);
      for (let i = 1; i < 8; i++) stroke('#7745546b', 0.9, -45, -29 - i * 10, 45, -29 - i * 10);
      pane(-15, -96, 30, 24, 8);
      rect(-40, -56, 17, 27, gold, 3, 1);
      for (const y of [-50, -42]) stroke(wood, 1, -39, y, -24, y);
      rect(19, -79, 20, 3, wood, 1, 1);
      plant(29, -82, 0);
      rect(-46, -33, 92, 5, light, 1, 1);
      glow(0, -62, 48, '#ffdc8070');
      return;
    }
    rect(-48, -112, 96, 82, cream, 3, 1.4);
    for (let x = -42; x <= 43; x += 9) stroke('#aa76574a', 1, x, -108, x, -31);
    rect(-42, -96, 84, 65, a, 15, 1.6);
    rect(-37, -91, 74, 61, model.night ? '#d1975c' : '#825056', 14, 1);
    for (const x of [-47, 41]) rect(x, -112, 6, 81, wood, 1, 1);
    rect(-30, -90, 60, 5, wood, 1, 1);
    for (let x = -26; x < 30; x += 12) rect(x, -89, 9, 9, x % 4 ? light : gold, 2, 0.8);
    if (model.night) glow(0, -65, 51, '#ffda756b');
  }
  function roof(c) {
    const hen = c.type === 5;
    path([-53, -109, -27, -128, 27, -128, 53, -109], hen ? red : teal, 1.6);
    stroke(gold, 1.6, -48, -111, 48, -111);
    oval(0, -114, 12, 11, cream, 1.4);
    if (hen) {
      path([-8, -117, 0, -122, 8, -117, 4, -107, -4, -107], '#efa98e', 1);
      for (const x of [-6, 0, 6]) stroke(wood, 0.75, 0, -108, x, -118);
    } else {
      oval(0, -114, 7, 7, '#80b795', 0.9);
      stroke(ink, 1, 0, -114, 2, -115, 3, -112, 0, -110, -5, -113, -4, -118);
    }
  }
  function deckPaint(c) {
    rect(-56, -31, 112, 11, wood, 1, 1);
    rect(-56, -31, 112, 4, light, 1, 1);
    for (let x = -52; x < 55; x += 16) {
      oval(x, -25, 1, 1, gold, 0.5);
      stroke('#80463b', 0.65, x + 2, -27, x + 8, -27);
    }
    rect(-54, -20, 108, 10, teal, 4, 1);
    for (const x of [-46, 38]) rect(x, -21, 7, 13, gold, 1, 1);
    if (house(c)) coop(c, false);
    else {
      for (const x of [-49, 46]) rect(x, -48, 4, 18, wood, 1, 1);
      stroke(wood, 2, -49, -45, 0, -40, 48, -45);
      if (bed(c)) {
        rect(-50, -39, 100, 11, wood, 2, 1.2);
        rect(-50, -38, 100, 3, light, 1);
        for (let i = 0; i < 5; i++) sprout(i * 20 - 40, -39, c.data.plants[i]);
      } else orchard(c);
    }
  }
  function surfacePaint(c) {
    for (let i = 0; i < 4; i++)
      stroke('#fffbd070', 1.2, -51 + i * 26, (i % 2) * 3, -34 + i * 26, (i % 2) * 3);
    if (c.type === 0) {
      rect(-44, 5, 88, 17, wood, 3, 1.2);
      rect(-41, 7, 82, 9, '#94d5cd', 2, 1);
      for (const x of [-26, 0, 26]) if (c.data.ready) path([x - 11, 13, x, 0, x + 11, 13], cream, 0.9);
    } else if (c.type === 1) {
      for (const x of [-30, 0, 30]) {
        oval(x, 16, 13, 4, teal, 1);
        rect(x - 9, 6, 18, 11, red, 3, 1);
        rect(x - 11, 5, 22, 4, light, 1, 1);
        for (const d of [-1, 1]) oval(x + 4 * d, 2, 5, 4, leaf, 0.7);
        if (c.data.ready) oval(x, -2, 4, 4, '#ffb686', 0.9);
      }
    } else {
      path([-40, 3, 40, 3, 23, 28, -23, 28], '#39677e75', 1);
      for (let i = -3; i <= 3; i++) for (const d of [-1, 1]) stroke(cream, 0.7, i * 10, 4, i * 7 + d * 6, 26);
      if (c.data.ready) {
        oval(0, 14, 9, 4, '#6ca3cb', 1);
        path([6, 14, 15, 10, 15, 18], gold, 0.8);
        oval(-5, 13, 1, 1, ink);
      }
      for (const x of [-40, 40]) oval(x, 3, 5, 5, red, 1);
    }
    if (c.data.ready) star(38, 1, 4);
  }
  function waterPaint(c) {
    rect(-54, 33, 108, 77, '#25597530', 8);
    for (const x of [-49, 46]) rect(x, 31, 3, 84, '#376172', 1, 1);
    if (resident(c)) {
      for (let x = -40; x <= 40; x += 10)
        for (const d of [-1, 1]) stroke('#e1f4cf57', 0.75, x, 40, x + d * 25, 101);
      stroke(cream, 1.3, -48, 39, 0, 44, 48, 39);
      for (let x = -40; x <= 40; x += 20) oval(x, 43 - abs(x) / 12, 2.8, 2.8, gold, 0.7);
    } else if (oyster(c)) {
      rect(-28, 33, 56, 5, wood, 1, 1);
      oval(0, 36, 7, 7, gold, 1.3);
      oval(0, 36, 3, 3, '#385367', 1);
      stroke(ink, 1.5, 0, 36, 9, 40);
    } else {
      for (let i = 0; i < 7; i++) {
        const x = -38 + i * 13,
          y = c.data.ready ? 43 + (i % 3) * 8 : 85;
        stroke('#234f56', 5, x, 104, x + 4, 86, x - 3, y);
        stroke('#609667', 3, x, 104, x + 4, 86, x - 3, y);
        for (let j = y; j < 96; j += 11) {
          const d = sin(j) < 0 ? 1 : -1;
          path([x, j + 7, x + d * 9, j + 2, x + d * 8, j - 6, x, j], j % 2 ? '#91bc66' : '#449971', 0.8);
          stroke('#cef18f', 0.6, x, j + 5, x + d * 6, j - 2);
        }
      }
      if (c.data.ready) star(28, 51, 4);
    }
    rect(-55, 107, 110, 5, teal, 1, 1);
    stroke('#ffe6a6', 1, -54, 107, 54, 107);
    if (model.night) glow(0, 58, 65, '#71f3d26e');
  }

  function tile(c, front = false) {
    const key = front ? 'front' : 'cache';
    if (!c[key]) {
      const q = surface(112, 136, 3);
      begin(q);
      q.translate(56, c.row === 0 ? 132 : 9);
      if (front) coop(c, true);
      else [deckPaint, surfacePaint, waterPaint][c.row](c);
      if (house(c)) roof(c);
      if (model.night) {
        q.globalCompositeOperation = 'source-atop';
        rect(-56, -133, 112, 270, c.row === 2 ? '#26345515' : '#31215532');
      }
      c[key] = q.canvas;
    }
    return c[key];
  }
  function critter(c) {
    const id = resident(c),
      happy = c.joy > 0,
      sleep = model.night && !happy;
    const t = calm ? 0 : clock,
      phase = t * 2 + c.index * 1.43;
    const dx = animalX(c) - c.x;
    const bounce = happy && !calm ? abs(sin(c.joy * 9)) * 5 : 0;
    const y = house(c) ? -46 - bounce : 74 + sin(phase) * 4 - bounce;
    ctx.save();
    ctx.translate(dx, y);
    ctx.scale(
      happy && p.x < c.x ? -1 : cos(t * (id === 6 ? 0.48 : 1.12) + c.col * 2) < 0 && !sleep ? -1 : 1,
      1
    );
    if (sleep) ctx.scale(1, 0.85 + 0.035 * sin(phase));
    if (id === 5) {
      if (!sleep) ctx.translate(0, -abs(sin(phase * 2)) * 1.4);
      for (const x of [-6, 6]) stroke(ink, 2, x, 8, x + sin(phase * 4) * 2, 14);
      oval(-13, -3, 6, 7, '#efae87', 1);
      oval(-2, 0, 15, 12, cream, 1.2);
      oval(6, -9, 10, 10, cream, 1.2);
      oval(4, -19, 3, 4, red, 1);
      oval(9, -18, 3, 3, red, 1);
      path([14, -11, 21, -7, 14, -5], gold, 1);
      oval(-7, happy ? -5 + sin(phase * 8) * 4 : 1, 8, 6, '#f6c184', 1);
    } else if (id === 6) {
      oval(-1, 8, 20, 6, '#a2ca99', 1.2);
      oval(12, 1, 7, 10, '#b5da9f', 1.1);
      for (const x of [9, 15]) {
        stroke(ink, 1, x, -5, x + 2, -13);
        oval(x + 2, -13, 2, 2, gold, 0.8);
      }
      oval(-6, -4, 15, 15, '#7eafaa', 1.4);
      oval(-6, -4, 11, 11, cream, 1);
      stroke(teal, 2, -6, -4, -3, -5, -3, 0, -9, 2, -13, -5, -8, -12);
      if (happy) for (let i = 0; i < 3; i++) oval(-18 - i * 3, 6 - i * 4, 2, 2, '#a3efea', 0.55);
    } else if (id === 7) {
      const flap = sin(phase * (happy ? 4 : 1)) * 6;
      stroke(ink, 2, -7, 1, -22, 6, -31, 4 + flap);
      path([-17, 0, -24, -11 + flap, 2, -8, 23, -13 + flap, 15, 1, 2, 11], '#76a3b7', 1.2);
      for (let i = -1; i < 2; i++) oval(i * 6, -3 + abs(i), 6, 7, '#ffead6', 0.8);
      oval(5, 3, 9, 7, '#bfdfd8', 1);
    } else {
      if (happy && id === 9) glow(0, 0, 31, '#fff290bb');
      ctx.rotate(happy && !calm && id === 8 ? 0.3 * sin(phase * 5) : 0);
      const col = id === 8 ? '#a2919b' : '#80b6bb';
      oval(-18, 4 + sin(phase) * 2, 7, 5, col, 1);
      oval(-4, 1, id === 8 ? 16 : 20, 12, col, 1.2);
      oval(10, -4, 12, 12, col, 1);
      oval(15, 0, 7, 5, cream, 0.8);
      oval(18, -2, 2, 1.5, ink);
      oval(-3, 8, 8, 4, id === 8 ? '#7f7186' : '#5b999d', 1);
      if (id === 9) {
        oval(-5, -4, 5, 5, gold);
        oval(-3, -6, 4, 4, col);
      } else for (const d of [-1, 1]) stroke(cream, 0.9, 15, 1, 24, 1 + 3 * d);
    }
    const ex = id === 7 ? 8 : id === 6 ? 14 : 11,
      ey = id === 5 ? -10 : id === 7 ? 2 : id === 6 ? -3 : -6;
    if (sleep || happy) stroke(ink, 1.2, ex - 2, ey, ex, ey + (sleep ? 1 : -1), ex + 2, ey);
    else oval(ex, ey, 1.5, 1.7, ink);
    ctx.restore();
  }
  let ctx, ladderImage, bridgeImage;
  function station(c) {
    const y = c.row === 0 ? -34 : 101,
      d = c.data,
      id = resident(c);
    for (const x of [-36, 36]) {
      rect(x - 10, y - 9, 20, 9, wood, 2, 1);
      rect(x - 11, y - 10, 22, 3, light, 1, 1);
    }
    if (d.fed) for (let i = -1; i <= 1; i++) oval(-36 + i * 5, y - 11, 4, 3, leaf, 0.7);
    else stroke(cream, 1.5, -39, y - 6, -33, y - 6, -36, y - 6, -36, y - 9, -36, y - 3);
    if (d.ready) {
      if (id === 5) oval(36, y - 15, 5, 7, cream, 1);
      else if (id === 6 || id === 9) {
        rect(31, y - 23, 10, 14, cream, 3, 1);
        rect(32, y - 24, 8, 4, red, 1, 1);
      } else
        for (let i = -1; i <= 1; i++)
          oval(36 + i * 4, y - 14 + abs(i), 5, 5, id === 7 ? cream : '#92584c', 1);
      star(42, y - 24, 3.5);
    }
  }
  function basket(c) {
    const up = held?.c === c ? lift : 0;
    const y = 84 - up * 36;
    stroke(ink, 2, 0, 36, 0, y - 7);
    path([-23, y - 5, 0, y - 14, 23, y - 5], null, 1);
    rect(-24, y - 5, 48, 18, wood, 3, 1.4);
    for (let i = -2; i <= 2; i++) {
      rect(i * 9 - 2, y - 4, 4, 16, light, 1, 0.6);
      if (c.data.age > 0) oval(i * 8, y - 5, c.data.ready ? 5 : 3, c.data.ready ? 6 : 3, '#b8a3c6', 0.8);
    }
    if (c.data.ready) {
      oval(1, y - 8, 4, 4, cream, 0.7);
      star(10, y - 14, 4);
    }
    if (up) {
      stroke(cream, 1.6, -14, 84 + (calm ? 0 : sin(clock * 9) * 3), 0, 38);
      rect(-25, 103, 50, 4, ink, 2);
      rect(-25, 103, 50 * up, 4, gold, 2);
    }
  }
  function sea() {
    if (!seaCache || seaCache.night !== model.night) {
      const q = surface(span, 173, 2);
      begin(q);
      const night = model.night;
      rect(
        0,
        0,
        span,
        173,
        gradient(
          0,
          173,
          ...(night ? ['#346584aa', '#13617b95', '#14315700'] : ['#5fd4ce99', '#207f9c88', '#2f91a300'])
        )
      );
      for (let i = 0; i < 6; i++) {
        const x = i * 56;
        path([x, 0, x + 16, 0, x + 50, 118, x + 36, 118], gradient(0, 118, '#fffbd540', '#fffbd500'));
        oval(x + 25, 9, 18, 1.5, '#ffffff60');
        for (let j = 0; j < 3; j++) oval(x + 25 + j * 9, 122 + 12 * sin(i + j), 1, 1, '#ffffff88');
      }
      for (let i = 0; i < 18; i++) {
        const x = i * 18 + 7;
        stroke('#ecffe4bb', 1.2, x, 1, x + 10, 1);
      }
      seaCache = { night, image: q.canvas };
    }
    return seaCache.image;
  }
  function draw(g, t, reduced) {
    ctx = g;
    calm = reduced;
    clock = t;
    const m = g.getTransform(),
      lo = -m.e / m.a,
      hi = (canvas.width - m.e) / m.a;
    if (lo > start + 50) return;
    const visible = c => c.x + 56 >= lo && c.x - 56 <= hi;
    const water = sea();
    begin(g);
    for (let i = 0; i < world.parts.length; i++) {
      const x = start - (i + 1) * span;
      if (x > hi || x + span < lo) continue;
      g.drawImage(water, x, 0, span, 173);
      for (let j = 0; j < 7; j++) {
        const k = (j * 0.37 + (calm ? 0 : t * 0.14)) % 1;
        oval(x + 23 + j * 47 + 2 * sin(k * 9), 128 - 96 * k, 1 + (j % 3), 1 + (j % 3), '#efffff46');
        g.lineWidth = 0.55;
        g.strokeStyle = '#e9fffaaa';
        g.stroke();
      }
    }
    // The bridge shares the Kettle deck line. Each new section adds one ladder.
    if (!bridgeImage) {
      const q = surface(58, 30, 3);
      begin(q);
      q.translate(5 - start, 50);
      rect(start - 3, -30, 54, 7, wood, 1, 1);
      stroke(gold, 1.8, start, -29, -144, -29);
      for (let i = 0; i < 5; i++) stroke(ink, 0.7, start + 8 * i, -29, start + 8 * i, -24);
      stroke(wood, 1.6, start, -47, -177, -40, -155, -47);
      bridgeImage = q.canvas;
      begin(g);
    }
    g.drawImage(bridgeImage, start - 5, -50, 58, 30);
    for (const c of cells) {
      if (!visible(c)) continue;
      g.save();
      g.translate(c.x, 0);
      g.drawImage(tile(c), -56, c.row === 0 ? -132 : -9, 112, 136);
      begin(g);
      if (house(c)) {
        if (c.fade < 1) {
          g.globalAlpha = 1 - c.fade;
          g.drawImage(tile(c, true), -56, -132, 112, 136);
          g.globalAlpha = 1;
          begin(g);
        }
      }
      if (resident(c)) {
        critter(c);
        const y = c.row === 0 ? -65 : 70;
        if (!c.station) {
          const q = surface(100, 34, 3);
          begin(q);
          q.translate(50, -y);
          station(c);
          c.station = q.canvas;
          begin(g);
        }
        g.drawImage(c.station, -50, y, 100, 34);
      }
      if (oyster(c)) basket(c);
      g.restore();
    }
    for (let i = 0; i <= world.parts.length; i++) {
      const edge = start - i * span - 3;
      const x = edge - 109;
      if (i < world.parts.length) {
        if (!ladderImage) {
          const q = surface(19, 145, 3);
          begin(q);
          q.translate(8 - x, 33);
          for (const dx of [-6, 6]) rect(x + dx, -31, 2.3, 141, wood, 1, 1);
          for (let y = -25; y < 109; y += 8) rect(x - 6, y, 14, 2, gold, 0.7, 0.8);
          ladderImage = q.canvas;
          begin(g);
        }
        g.drawImage(ladderImage, x - 8, -33, 19, 145);
      }
      rect(edge, -57, 5, 32, wood, 1, 1);
      rect(edge - 2, -62, 9, 11, gold, 2, 1);
      rect(edge - 3, -64, 11, 3, teal, 1, 1);
      if (model.night) glow(edge, -56, 32, '#ffd352bb');
    }
    if (p.y > 12) {
      oval(p.x, p.y - 28, 18, 20, '#abf8fd36', 1);
      stroke('#f3fff6', 1.5, p.x - 14, p.y - 37, p.x - 9, p.y - 42);
    }
    if (menu === 'edit')
      for (const c of world.parts[section]) {
        const y = [-122, -7, 38][c.row],
          h = [90, 39, 73][c.row];
        g.save();
        g.setLineDash([4, 3]);
        rect(c.x - 52, y, 104, h, c === selected ? '#ffcb5577' : '#ffefbd18', 5);
        g.strokeStyle = c === selected ? gold : cream;
        g.lineWidth = 2;
        g.stroke();
        g.restore();
        oval(c.x, y + h / 2, 8, 8, cream, 1);
        stroke(ink, 1.6, c.x - 4, y + h / 2, c.x + 4, y + h / 2);
        stroke(ink, 1.6, c.x, y + h / 2 - 4, c.x, y + h / 2 + 4);
      }
  }
  function overlay(g, v) {
    const { X, Y, z, dpr, W, H } = v;
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (pending || held) {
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
  return { init, world, speed, framing, ladder, tap, key, tick, pose, draw, overlay, left };
}
