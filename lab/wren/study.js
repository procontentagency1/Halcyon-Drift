'use strict';
// 10 drawing units per world unit, independent of the playable frame.
const [large, small] = document.querySelectorAll('canvas');
const state = { mode: 'A', time: 0, lamp: true, shelf: false, paint: false, move: false, extra: false };
const assets = {};
const masks = new Map();
const flowers = document.createElement('canvas');
flowers.width = 448;
flowers.height = 288;
let layerBuilds = 0;
function paint(c, s, lod, layers) {
  let seed = 735;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const ink = '#402f2a',
    oak = s.paint ? '#548684' : '#ad6942',
    edge = s.paint ? '#addecc' : '#f2bf76';
  function path(d, f, w = 0, k = ink) {
    const p = new Path2D(d);
    if (f) {
      c.fillStyle = f;
      c.fill(p);
    }
    if (w) {
      c.strokeStyle = k;
      c.lineWidth = w;
      c.stroke(p);
    }
  }
  function rect(x, y, w, h, f, b = 0, k = ink) {
    const p = new Path2D();
    p.rect(x, y, w, h);
    path(p, f, b, k);
  }
  function oval(x, y, w, h, f, b = 0, k = ink) {
    const p = new Path2D();
    p.ellipse(x, y, w, h, 0, 0, 7);
    path(p, f, b, k);
  }
  function local(x, y, draw, a = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    draw();
    c.restore();
  }
  function glow(x, y, r, f) {
    let g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, f);
    g.addColorStop(1, '#ffa43800');
    rect(x - r, y - r, r * 2, r * 2, g);
  }
  function timber(x, y, w, h, vertical = false) {
    seed = 781 + x + y;
    local(
      x,
      y,
      () => {
        rect(0, 0, w, h, oak, s.mode === 'B' ? 0 : 3.6);
        rect(2, 2, w - 4, 2.6, edge);
        rect(2, h - 5, w - 4, 4, '#49293477');
        if (h >= 15 && !lod) {
          path('M4 4 Q34 2 86 5 L26 5 Z M130 3 Q175 3 188 5L164 5Z', '#fff1c394');
          path('M24 10 Q102 6 131 9 Q146 12 156 8 Q181 7 208 10 Q172 8 151 11 Q136 13 129 10Z', '#663f3090');
          oval(142, 10, 6, 1.3, '#643b32');
        }
        if (s.mode === 'C') material(w, h, true);
        if (!lod)
          for (let i = 0; i < w / 21; i++)
            local(rand() * (w - 50), 5 + rand() * (h - 10), () => path('M0 0 Q14 -2 43 0 Q12 -0.3 0 0', '#61312088'));
      },
      vertical ? Math.PI / 2 : 0
    );
  }
  c.lineJoin = c.lineCap = 'round';
  function material(w, h, wood) {
    const id = [w, h, wood].join();
    if (masks.has(id)) {
      c.drawImage(masks.get(id), 0, 0);
      return;
    }
    const target = c,
      mask = document.createElement('canvas');
    mask.width = w;
    mask.height = h;
    c = mask.getContext('2d');
    let n = 491;
    const r = () => (n = (n * 48271) % 2147483647) / 2147483647;
    c.save();
    c.beginPath();
    c.rect(0, 0, w, h);
    c.clip();
    for (let i = 0; i < (w * h) / (wood ? 48 : 118); i++) {
      local(r() * w, r() * h, () => {
        c.scale(0.4 + r() * 1.6, 0.5 + r());
        path(
          wood ? 'M-24 0Q-7 -3 0 -2T30 0Q5 1 -2 -1Z' : 'M-3 0L1 -1L4 -1L2 1L-2 2Z',
          i % 3 ? '#773b281a' : '#ffffed38'
        );
      });
    }
    c.restore();
    masks.set(id, mask);
    c = target;
    c.drawImage(mask, 0, 0);
  }

  // The lamp changes more often than the joinery or furniture.
  function layer(name, key, draw, inset = false) {
    const scale = lod ? 0.4 : 2;
    let entry = layers[name];
    if (entry?.key !== key) {
      const tile = entry?.tile || document.createElement('canvas');
      tile.width = (inset ? 460 : 640) * scale;
      tile.height = (inset ? 265 : 400) * scale;
      const dest = c;
      c = tile.getContext('2d');
      c.scale(scale, scale);
      if (inset) c.translate(-90, -78);
      c.lineCap = c.lineJoin = 'round';
      seed = 735;
      draw();
      c = dest;
      entry = layers[name] = { key, tile };
      layerBuilds++;
    }
    if (inset) c.drawImage(entry.tile, 90, 78, 460, 265);
    else c.drawImage(entry.tile, 0, 0, 640, 400);
  }
  layer(
    'room',
    [s.mode === 'D', s.time, s.shelf].join(),
    () => {
      rect(90, 78, 460, 265, '#b88560');
      path('M90 78H550V343H443L268 133H90Z', '#e7b97e');
      path('M90 78H550V115L90 135Z', '#4c303455');
      rect(284, 78, 12, 230, '#81523f', 2);
      rect(90, 307, 460, 36, '#754835');
      function books(x, y, w) {
        seed = 131 + x;
        rect(x + 8, y + 8, w, 152, '#55303555');
        rect(x, y, w, 152, '#543738', 4);
        for (let j = 0; j < 3; j++) {
          let base = y + 47 + j * 48;
          for (let u = 10; u < w - 21;) {
            let a = 8 + rand() * 9,
              h = 20 + rand() * 21;
            local(
              x + u,
              base,
              () => {
                rect(0, -h, a, h, ['#ad6552', '#9d9b72', '#e0ad6c', '#63908c', '#657484'][Math.floor(rand() * 5)], 2);
                rect(2, -h + 5, a - 4, 2, '#e6bf82');
                rect(2, -6, a - 4, 1, '#ffda9b');
              },
              u > w - 43 ? 0.24 : 0
            );
            u += a + 1;
          }
          rect(x, base, w, 7, '#9f6544', 2);
          rect(x, base, w, 2, '#dfa259');
        }
      }
      books(105, 130, 157);
      rect(333, 145, 59, 68, '#633c2e66');
      rect(327, 139, 59, 68, '#bc8552', 3);
      rect(333, 145, 47, 56, '#f3cd98', 2);
      rect(338, 150, 37, 46, '#577787');
      oval(360, 166, 7, 7, '#ffdf9e');
      path('M338 183L349 173L366 188L375 181V196H338Z', '#34555a');
      rect(338, 189, 37, 2, '#b3d4c6');
      rect(252, 310, 282, 38, '#784b39', 3);
      function bed() {
        path('M243 370V300Q246 289 276 287L492 264V239Q492 223 507 225L535 236V351Z', '#82503c', 4);
        oval(501, 225, 10, 10, '#dda35f', 3);
        path('M259 330Q252 292 278 286L487 268Q513 265 516 302L519 334Z', '#fbe1bb', 3);
        path(
          'M388 282Q407 258 437 252Q449 246 460 248Q485 240 492 252Q486 268 508 285Q516 297 491 300L411 301Z',
          '#fff0d7',
          3
        );
        path('M406 282Q451 293 470 280L459 289Q488 291 489 267L505 291Q473 308 406 291Z', '#d2ad94');
        if (s.mode === 'D') {
          rect(245, 343, 210, 18, '#b45758');
          c.drawImage(assets.quilt, 238, 266, 227, 84);
          return;
        }
        path('M241 365L247 311Q250 292 276 289Q323 287 352 278Q399 266 417 279Q449 280 454 303L461 365Z', '#d87e73', 4);
        path('M249 309Q257 290 291 292Q385 270 405 279L413 299Q368 292 334 305Q279 300 249 309Z', '#f6ac8d');
        path(
          'M248 320Q272 308 303 314L282 318Q317 326 366 309Q354 324 337 328L424 319L449 306L457 349H245Z',
          '#b65c61'
        );
        path('M376 274Q410 268 433 282Q451 298 451 347H409Q412 319 402 305Q400 286 376 274Z', '#ffe2bf', 3);
        path('M251 315Q269 307 320 308Q353 305 374 297Q356 310 325 311Q277 309 251 315Z', '#ffe0b6');
        path('M278 292Q318 289 337 284Q306 294 278 292M350 283Q381 274 393 290Q375 279 350 283', '#fff1ca');
        path('M405 288Q426 296 425 331L418 318L416 342H443Q444 297 405 288', '#dfaa94');
      }
      if (s.shelf) books(320, 213, 190);
      else local(0, -15, bed);
      path('M90 78H550V343H90Z', '#28395218');
      function curtain() {
        path('M84 61H242Q219 161 133 253Q144 298 135 349H82Z', '#fff7e2', 4);
        path(
          'M104 64L114 235Q150 125 145 68Q157 145 127 212Q172 148 190 65Q185 159 133 227Q211 161 229 72Q222 160 130 249L125 254Q137 291 130 344H116L110 260L100 325Z',
          '#d7c4b3'
        );
        path('M112 243Q158 188 170 138Q156 201 112 243M127 241Q209 155 214 102Q211 166 127 241', '#906e60');
        path(
          'M93 95Q109 145 98 209L96 176ZM156 103Q147 159 124 196L140 160ZM190 123Q185 163 148 203L177 158Z',
          '#fffdf5'
        );
        path('M88 211L143 225L137 241L88 230Z', '#dca661', 3);
        path('M136 231Q162 245 150 271', null, 3);
        path('M92 216L140 228L136 231Z', '#fff0b2');
        oval(140, 232, 5, 6, '#ba7343', 2);
        oval(150, 271, 4, 8, '#f3c676', 2);
      }
      curtain();
      rect(90, 78, 460, 265, ['#38537810', '#a8443544', '#13234eaa'][s.time]);
    },
    true
  );
  c.save();
  c.beginPath();
  c.rect(90, 78, 460, 265);
  c.clip();
  local(442, 170, () => {
    if (s.lamp) {
      glow(0, 24, 140, '#ffb33099');
      glow(0, 112, 114, s.time === 2 ? '#ffbb557d' : '#ffbc5532');
    }
    path('M0 -96V-22', null, 5);
    const dark = !s.lamp && s.time === 2;
    rect(-9, -29, 18, 21, dark ? '#544455' : '#b68040', 3);
    oval(0, 10, 15, 18, s.lamp ? '#fff5a9' : dark ? '#6b6771' : '#b1a08a', 3);
    path('M-37 6Q-19 -4 -17 -15Q0 -24 17 -15Q19 -3 37 6Z', dark ? '#70514b' : '#b47432', 4);
    path('M-27 1L-14 -13L-3 -16L-11 0Z', dark ? '#98837b' : '#ffe48a');
    if (s.lamp) {
      glow(0, 14, 43, '#ffffac');
      oval(0, 14, lod ? 20 : 12, lod ? 19 : 13, '#fffedd');
    }
  });

  c.restore();
  layer('shell', [s.mode, s.paint, s.extra, s.time].join(), () => {
    rect(0, 0, 640, 400, '#fff0cf');
    if (s.mode === 'C') material(640, 400, false);
    path(s.time === 1 ? 'M0 0H640V130L0 149Z' : 'M0 0H640V95L0 110Z', '#dcc5a7');
    path('M0 38H640V63L0 78Z', '#84748066');
    for (let i = 0; i < 65; i++) local(rand() * 640, rand() * 400, () => path('M0 0l6 -2 3 3 -7 1Z', '#be855842'));
    rect(0, -5, 640, 44, '#408784', 5);
    path('M0 19Q160 10 310 14T640 9V5H0Z', '#7db3a65a');
    path('M46 25Q123 21 233 24Q120 23 46 25M347 18Q482 11 590 14Q511 13 347 18', '#214b4c');
    rect(0, 31, 640, 6, '#275054');
    rect(0, 1, 640, 4, '#91c6ad');
    for (const x of [20, 611]) {
      rect(x, 0, 9, 39, '#274946', 2);
      oval(x + 4, 15, 3, 3, '#e4bb6f', 1);
    }
    rect(73, 69, 516, 303, '#73433955');
    rect(61, 51, 518, 310, '#674036', 5);
    path('M65 55L92 78H550L576 55Z', '#442e29');
    path('M550 77L574 55V351L550 344Z', '#e4a25e');

    c.clearRect(90, 78, 460, 265);
    c.save();
    c.beginPath();
    c.rect(90, 78, 460, 265);
    c.clip();
    rect(90, 78, 460, 265, '#86c9e111');
    if (!lod) path('M90 139L145 78H168L90 184ZM328 78H373L263 232ZM390 78H398L335 161Z', '#fffce527');
    path('M90 78H550V99L90 112Z', '#34203328');
    rect(90, 78, 460, 12, '#38253a66');
    c.restore();
    for (const x of [82, 567]) timber(x, 55, 299, 16, true);
    timber(57, 51, 526, 15);
    for (const x of [214, 315, 514]) timber(x, 75, 269, 9, true);
    for (const y of [157, 244]) timber(90, y, 222, 8);
    rect(90, 78, 460, 265, 'transparent', 4);
    path('M48 366H592L612 386H72Z', '#62505459');
    timber(45, 345, 550, 21);
    if (s.mode === 'B') c.drawImage(assets.casement, 40, 45, 560, 328);
    for (const x of [73, 558])
      for (const y of [58, 354]) {
        oval(x, y, 3.4, 3.4, '#633e2e', 1);
        oval(x - 1, y - 1, 1.6, 1.4, '#ffd889');
      }
    rect(49, 361, 542, 3, '#729398');
    function planter(x) {
      seed = 202;
      local(x, 337, () => {
        oval(0, 15, 79, 7, '#55333266');
        path('M-52 -21H52L41 17H-41Z', '#a7553c', 4);
        path('M-46 -16L-37 12H14L21 -16Z', '#da8c57');
        rect(-56, -25, 112, 13, '#cb8050', 3);
        for (let i = 0; i < 38; i++) {
          let a = (rand() - 0.5) * 3.9,
            r = 32 + rand() * 50;
          local(
            Math.sin(a) * r * 0.8,
            -20 - Math.cos(a) * r * 0.49,
            () => {
              if (s.mode === 'D') c.drawImage(assets.leaf, -14, -39, 28, 41);
              else {
                path('M0 0Q-21 -15 -3 -37Q19 -26 0 0Z', i < 17 ? '#416541' : '#88a744', 2.6, '#354635');
                path('M0 -3Q-11 -14 -3 -35L2 -21L-2 -23Z', i < 17 ? '#789540' : '#d4df62');
              }
            },
            a
          );
        }
        for (const [u, v] of [
          [-48, -40],
          [13, -58],
          [53, -20],
          [-13, -27]
        ])
          local(u, v, () => {
            for (let i = 0; i < 5; i++) local(0, 0, () => oval(0, -7, 5, 7, '#f59991', 1.5, '#974d4a'), i * 1.257);
            oval(0, 0, 4, 4, '#ffe078');
          });
      });
    }

    c.save();
    // Grade mullions inside the opening too. Transparent pixels keep the lamp pool.
    c.globalCompositeOperation = 'source-atop';
    rect(0, 0, 640, 400, ['transparent', '#ce582e48', '#132653a8'][s.time]);
    c.restore();
    // The leaves overlap the glazing but belong to exterior light.
    const facade = c;
    c = flowers.getContext('2d');
    c.setTransform(2, 0, 0, 2, 0, 0);
    c.lineJoin = 'round';
    c.clearRect(0, 0, 224, 144);
    local(112, -222, () => planter(0));
    c.globalCompositeOperation = 'source-atop';
    rect(0, 0, 224, 144, ['transparent', '#dc623544', '#13265394'][s.time]);
    c.globalCompositeOperation = 'source-over';
    c = facade;
    for (const x of s.extra ? [215, 446] : [215]) c.drawImage(flowers, x - 112, 222, 224, 144);
  });
}
// One bounded slot per output scale. Moving the bay only changes composition.
const slots = new Map();
let builds = 0;
function compose(target, lod) {
  const { move, ...content } = state;
  const key = JSON.stringify(content);
  let slot = slots.get(lod);
  if (!slot || slot.key !== key) {
    const tile = slot?.tile || document.createElement('canvas');
    const scale = lod ? 0.4 : 2;
    tile.width = 640 * scale;
    tile.height = 400 * scale;
    const ctx = tile.getContext('2d');
    ctx.scale(scale, scale);
    const layers = slot?.layers || {};
    paint(ctx, state, lod, layers);
    slot = { key, tile, layers };
    slots.set(lod, slot);
    builds++;
  }
  const ctx = target.getContext('2d');
  ctx.clearRect(0, 0, target.width, target.height);
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(slot.tile, move ? Math.round(target.width * 0.05) : 0, 0, target.width, target.height);
}
function show() {
  const zoom = innerWidth <= 480 ? 0.585 : innerHeight <= 510 ? 0.7306667 : 1.1066667;
  small.style.width = 64 * zoom + 'px';
  small.width = Math.round(64 * zoom * devicePixelRatio);
  small.height = Math.round(40 * zoom * devicePixelRatio);
  compose(large, false);
  compose(small, true);
}
let pending = 0;
async function select(mode) {
  const request = ++pending;
  const names = mode === 'B' ? ['casement'] : mode === 'D' ? ['leaf', 'quilt'] : [];
  await Promise.all(
    names.map(async name => {
      if (assets[name]) return;
      const img = new Image();
      img.src = name + (name === 'casement' ? '.png' : '.svg');
      await img.decode();
      assets[name] = img;
    })
  );
  if (request !== pending) return;
  state.mode = mode;
  show();
}
const [trial, light] = document.querySelectorAll('select');
trial.onchange = () => select(trial.value[0]);
light.onchange = () => {
  state.time = light.selectedIndex;
  show();
};
document.querySelectorAll('button').forEach((button, i) => {
  const field = ['lamp', 'shelf', 'paint', 'move', 'extra'][i];
  button.onclick = () => {
    state[field] = !state[field];
    show();
  };
});
window.onresize = show;
show();
