'use strict';
// 10 drawing units per world unit, independent of the playable frame.
const [large, small] = document.querySelectorAll('canvas');
const state = { mode: 'E', time: 0, lamp: true, shelf: false, paint: false, move: false, extra: false };
const assets = {};
const masks = new Map();
const flowers = document.createElement('canvas');
flowers.width = 448;
flowers.height = 356;
let layerBuilds = 0;
// Selection, drawing and hit tests share the same nominal component bounds.
const wrenBounds = {
  books: [145, 99, 174, 160],
  ledge: [310, 88, 240, 81],
  bed: [290, 208, 248, 137],
  curtain: [82, 66, 150, 280],
  pendant: [410, 150, 64, 56],
  plant: [198, 240, 196, 145]
};
function paint(c, s, lod, layers) {
  function component(id, draw) {
    const item = s.layout?.[id];
    if (!item) return draw();
    const [x, y, w, h] = wrenBounds[id];
    c.save();
    // Transparent draws preserve random sequences for neighbouring components.
    if (item.hidden) c.globalAlpha = 0;
    c.translate(x + w / 2 + item.x, y + h / 2 + item.y);
    c.scale(item.scale / 100, item.scale / 100);
    c.translate(-x - w / 2, -y - h / 2);
    draw();
    c.restore();
  }
  let seed = 735;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const refined = s.mode === 'E';
  // The standalone E study stays frozen. Only the elevation opts into the master bay.
  const master = refined && !!s.finish;
  const distant = master && lod;
  const {
    line = 100,
    texture = 100,
    spill = 100,
    wall = '#eed7ad',
    beam = '#376f6e',
    wood = '#98653c'
  } = s.style || {};
  const ink = refined ? '#42372d' : '#402f2a',
    oak = s.paint ? '#548684' : refined ? wood : '#ad6942',
    edge = s.paint ? '#addecc' : refined ? '#dba567' : '#f2bf76';
  function path(d, f, w = 0, k = ink) {
    const p = new Path2D(d);
    if (f) {
      c.fillStyle = f;
      c.fill(p);
    }
    if (w) {
      c.strokeStyle = k;
      c.lineWidth = w * (line / 100);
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
    c.save();
    c.globalAlpha = Math.min(1, ((c.globalAlpha * spill) / 100) * (s.lighting?.spill ?? 1));
    rect(x - r, y - r, r * 2, r * 2, g);
    c.restore();
  }
  function wash(x, y, x2, y2, ...colors) {
    const g = c.createLinearGradient(x, y, x2, y2);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function timber(x, y, w, h, vertical = false) {
    if (s.finish)
      return WrenStyle.plank(c, s.finish, y === 345 ? 'sill' : 'frame' + x + '-' + y, x, y, w, h, vertical, lod);
    seed = 781 + x + y;
    local(
      x,
      y,
      () => {
        if (refined) {
          path(
            'M0 0 Q' + w * 0.45 + ' 1.4 ' + w + ' 0 v' + h + ' Q' + w * 0.68 + ' ' + (h - 1.6) + ' 0 ' + h + 'Z',
            wash(0, 0, 0, h, edge, oak, oak, '#61432e'),
            h > 10 ? 3.4 : 2.3
          );
          if (!lod) {
            for (let i = 0; i < ((w / 16) * texture) / 100; i++)
              local(rand() * (w - 44), 2 + rand() * (h - 4), () =>
                path('M0 0Q15 -2 42 0Q17 -.3 0 0', rand() < 0.5 ? '#ffe0a352' : '#482f2588')
              );
            if (texture && h > 14)
              path('M6 3Q34 1 107 3L32 4ZM135 9Q160 4 174 8T229 9Q184 12 172 9T135 9', '#ffe8a65c');
          }
          return;
        }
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
    if (name === 'room' && s.cutaway) return;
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
    [
      JSON.stringify([s.layout?.books, s.layout?.ledge, s.layout?.bed, s.layout?.curtain]),
      s.lighting?.interior,
      s.finish && WrenStyle.resolve(s.finish, 'fabric').linen,
      line,
      refined,
      s.mode === 'D',
      s.time,
      s.shelf
    ].join(),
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
            let a = distant ? 19 + rand() * 10 : 8 + rand() * 9,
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
      if (refined) {
        rect(90, 78, 460, 265, wash(200, 0, 550, 0, '#34484b', '#686552', '#af8354', '#75604b'));
        rect(90, 78, 460, 265, wash(0, 78, 0, 305, '#161f2bb8', '#31283210', '#4f312350'));
        component('books', () => {
          books(146, 101, 170);
          rect(145, 99, 172, 190, '#183e46a8');
          path('M130 181L315 111V153L140 242Z', '#8ad5d711');
          rect(135, 249, 180, 98, wash(0, 249, 0, 343, '#344d54', '#556258'));
        });
        component('ledge', () => {
          rect(318, 88, 228, 59, '#312b2740');
          for (let i = 0; i < 7; i++) {
            const h = 21 + rand() * 25;
            rect(324 + i * 10, 143 - h, 9, h, ['#a0764a', '#7a644c', '#626958'][i % 3], 1.3);
            rect(326 + i * 10, 147 - h, 5, 2, '#ddba79');
          }
          for (const x of [480, 504]) {
            oval(x, 132, 11, 13, '#837352', 2);
            rect(x - 7, 115, 14, 6, '#b99760', 2);
          }
          path('M310 144H550V169L327 164Z', '#30252560');
          rect(310, 142, 240, 9, '#704831', 2);
          rect(311, 142, 239, 2, '#d09a5d');
          rect(314, 154, 237, 138, wash(0, 154, 0, 277, '#2e292941', '#ffcc7604', '#56322044'));
        });
        component('bed', () => {
          if (s.shelf) {
            if (master) {
              // Two broad shelves keep the silhouette distinct from the quilt.
              rect(334, 204, 205, 142, '#47302b', 4);
              rect(341, 209, 192, 132, '#382f31');
              for (const y of [264, 327]) {
                for (let i = 0; i < 8; i++) {
                  const x = 347 + i * 22,
                    h = [40, 49, 44, 36, 47, 42, 50, 38][y === 264 ? i : 7 - i];
                  local(
                    x,
                    y,
                    () => {
                      rect(
                        0,
                        -h,
                        20,
                        h,
                        ['#548784', '#d99852', '#b75d47', '#ecd19a', '#54747d'][(i + (y === 264 ? 0 : 3)) % 5],
                        2
                      );
                      if (!lod) rect(3, 5 - h, 14, 3, '#ffda95');
                    },
                    i === 7 ? 0.12 : 0
                  );
                }
                rect(335, y, 202, 11, '#845137', 2);
                rect(335, y, 202, 4, '#eab47a');
              }
            } else books(320, 213, 190);
          } else {
            path('M368 300V222Q375 204 406 211Q442 199 478 211Q520 205 522 235V310Z', '#47332c77');
            path('M375 291V217Q410 221 437 212Q469 220 511 215V294Z', '#775039', 3);
            path('M384 266V225Q437 216 501 224V268Z', '#986d49', 2);
            for (const x of [375, 510]) {
              rect(x - 5, 214, 10, 67, '#845533', 2);
              oval(x, 213, 7, 7, '#ba8950', 2);
            }
            path('M324 267Q353 248 381 255Q423 239 504 255Q534 256 539 283V345H316Z', '#ceb699', 3);
            path(
              'M365 259Q385 252 383 228Q389 222 403 228Q440 234 472 225Q490 219 497 225Q492 245 507 259Q487 268 461 260Q406 267 365 259Z',
              master ? '#fff0cd' : '#dfcba6',
              2.8,
              '#604935'
            );
            path(
              'M369 258Q388 253 391 232L401 245L396 236Q417 245 442 236Q476 230 488 229L478 241L490 237L503 257Q456 246 429 258Z',
              master ? '#c9a786' : '#857e6a'
            );
            path('M395 228Q438 238 478 225Q447 240 395 228M385 252Q402 240 427 250Q401 247 385 252', '#fff1cb');
            path(
              'M290 345L293 294Q299 278 327 277Q404 267 485 274Q531 272 535 297L538 345Z',
              master
                ? wash(0, 275, 0, 342, '#faad87', '#d87160', '#9d3f46')
                : wash(0, 275, 0, 342, '#f2b4a2', '#e89a91', '#b5686b', '#8a5253'),
              3,
              '#684039'
            );
            path('M294 309Q339 294 411 301Q503 295 532 310Q504 290 479 292L497 289Q428 278 315 286Z', '#ffcfb24f');
            path('M292 317Q353 308 423 315T535 314L534 319Q476 326 431 319T293 322Z', '#7e3f494f');
            path(
              'M484 277Q522 292 516 330L510 313Q508 290 484 277M349 278Q313 282 314 309L309 300Q308 282 349 278',
              '#ffc4b0'
            );
            path('M338 278Q430 268 505 278L519 287Q409 280 334 289Z', '#ffdfc455');
            path('M330 330Q402 321 533 329L535 340Q397 333 331 342Z', '#783d405e');
            if (master) {
              path(
                'M338 274Q381 267 429 271T510 277Q531 281 532 298Q493 284 459 289Q390 284 337 292Z',
                '#ffe3bd',
                2,
                '#995c45'
              );
              path('M455 289Q510 283 530 299L532 326Q520 296 455 289Z', '#8c404659');
            }
            if (!lod)
              for (let i = 0; i < 8; i++)
                local(318 + i * 27, 303 + Math.cos(i) * 3, () => path('M0 0l3 -3 3 3 -3 3Z', '#f7d2af9f'));
          }
        });
        path('M90 78H550V343H90Z', master ? '#2848520f' : '#28485221');
      } else {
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
          path(
            'M241 365L247 311Q250 292 276 289Q323 287 352 278Q399 266 417 279Q449 280 454 303L461 365Z',
            '#d87e73',
            4
          );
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
      }
      function curtain() {
        if (refined) {
          path('M77 63H244Q225 175 138 271L160 350H77Z', '#47393266');
          path(
            'M80 66H232Q210 193 123 266Q136 306 143 346H82Z',
            wash(
              85,
              0,
              217,
              45,
              '#bcab8e',
              s.finish ? WrenStyle.resolve(s.finish, 'fabric').linen : '#fff3d9',
              '#ded2b9',
              '#f9eed8'
            ),
            3,
            '#76624a'
          );
          path(
            'M97 78Q115 195 100 244Q132 151 128 78L117 81Q118 152 106 186L106 80ZM153 75Q155 170 110 246Q173 172 171 78ZM200 74Q183 188 120 250Q194 192 214 78ZM96 347L108 273L114 340L120 305L140 344Z',
            '#a4947c98'
          );
          path(
            'M123 261Q209 181 224 85Q207 190 123 261M119 246Q162 182 170 106Q165 183 119 246M110 248Q132 174 137 91Q135 183 110 248',
            '#816d53'
          );
          path('M83 236Q101 247 132 255L127 274Q99 265 84 252Z', '#f0dfc0', 2, '#897459');
          path('M126 260Q158 268 147 297L130 274Z', '#dfc8a3', 2, '#81654b');
          return;
        }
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
      component('curtain', curtain);
      rect(90, 78, 460, 265, s.lighting?.interior ?? ['#38537810', '#a8443544', '#13234eaa'][s.time]);
    },
    true
  );
  c.save();
  c.beginPath();
  c.rect(90, 78, 460, 265);
  c.clip();
  if (s.cutaway) s.cutaway(c);
  else {
    const pendant = s.layout?.pendant;
    if (pendant && !pendant.hidden) {
      const end = 178 + pendant.y - (50 * pendant.scale) / 100;
      path('M' + (442 + pendant.x) + ' 74V' + end, null, 4);
    }
    component('pendant', () =>
      local(442, 170, () => {
        if (s.lamp) {
          if (refined) {
            c.save();
            c.globalCompositeOperation = 'screen';
            glow(0, 29, 136, '#ff991397');
            glow(0, 74, 95, '#ffa72445');
            c.restore();
          } else glow(0, 24, 140, '#ffb33099');
          if (s.lighting) {
            c.save();
            c.globalCompositeOperation = 'screen';
            glow(0, 112, 124, s.time === 2 ? '#ffac565d' : '#ff973329');
            glow(-34, 121, 68, '#ffd16024');
            c.restore();
          }
          if (!s.lighting || s.time !== 2) glow(0, 112, 114, s.time === 2 ? '#ffbb557d' : '#ffbc5532');
        }
        if (refined) {
          if (!pendant) path('M0 -96V-42', null, 4);
          oval(0, -40, 8, 9, '#916537', 3);
          path('M-12 -16L-9 -32H9L12 -16Z', '#60402c', 3);
          oval(0, 11, 20, 21, s.lamp ? '#ffd56a' : s.time === 2 ? '#666676' : '#9f9279', 2, '#744b2e');
          path('M-31 0Q-25 -4 -18 -15Q0 -23 18 -15Q22 -6 31 0Z', s.lamp ? '#65432e' : '#514441', 3);
          path(
            'M-23 -4L-14 -14L-4 -16L-10 -5Z',
            s.lamp ? (s.finish ? WrenStyle.resolve(s.finish, 'brass').brass : '#c49143') : '#8a7660'
          );
          if (s.lamp) {
            glow(0, 14, 54, '#ffc233eb');
            oval(0, 14, distant ? 21 : lod ? 17 : 12, distant ? 20 : 14, '#fff4ac');
            oval(-6, 9, 4, 6, '#fffdea');
          }
          return;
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
      })
    );
  }
  c.restore();
  layer(
    'shell',
    [
      JSON.stringify(s.finish),
      s.lighting?.exterior,
      s.lighting?.bounce,
      JSON.stringify(s.layout?.plant),
      line,
      texture,
      wall,
      beam,
      wood,
      s.mode,
      s.paint,
      s.extra,
      s.time
    ].join(),
    () => {
      // In the elevation the wall and projected shadows belong to the receiving shell.
      if (!s.lighting) {
        rect(0, 0, 640, 400, refined ? wall : '#fff0cf');
        if (s.mode === 'C') material(640, 400, false);
        path(s.time === 1 ? 'M0 0H640V130L0 149Z' : 'M0 0H640V95L0 110Z', '#dcc5a7');
        path('M0 38H640V63L0 78Z', '#84748066');
        for (let i = 0; i < (65 * texture) / 100; i++)
          local(rand() * 640, rand() * 400, () => path('M0 0l6 -2 3 3 -7 1Z', '#be855842'));
        rect(0, -5, 640, 44, refined ? beam : '#408784', 5);
        path('M0 19Q160 10 310 14T640 9V5H0Z', '#7db3a65a');
        path('M46 25Q123 21 233 24Q120 23 46 25M347 18Q482 11 590 14Q511 13 347 18', '#214b4c');
        rect(0, 31, 640, 6, '#275054');
        rect(0, 1, 640, 4, '#91c6ad');
        for (const x of [20, 611]) {
          rect(x, 0, 9, 39, '#274946', 2);
          oval(x + 4, 15, 3, 3, '#e4bb6f', 1);
        }
        if (refined) {
          if (!lod)
            for (let i = 0; i < (430 * texture) / 100; i++) {
              let x = rand() * 640,
                y = rand() * 400;
              if (x > 56 && x < 580 && y > 45 && y < 365) continue;
              oval(x, y, rand() * 2 + 0.4, rand() + 0.3, i % 2 ? '#80503148' : '#fff7c473');
            }
          path('M0 39H640V60L0 65Z', '#30343450');
          path('M429 0H640V38L549 33Z', '#2039415a');
          path('M0 57L38 62L20 99L41 88L29 128L14 119L0 151Z', '#56503b45');
        }
        rect(73, 69, 516, 303, '#73433955');
      }
      rect(61, 51, 518, 310, '#674036', 5);
      path('M65 55L92 78H550L576 55Z', '#442e29');
      path('M550 77L574 55V351L550 344Z', '#e4a25e');

      c.clearRect(90, 78, 460, 265);
      c.save();
      c.beginPath();
      c.rect(90, 78, 460, 265);
      c.clip();
      rect(90, 78, 460, 265, refined ? wash(90, 0, 550, 0, '#96c4cc25', '#4b98b02c', '#ecd28f08') : '#86c9e111');
      if (!lod)
        path(
          'M90 139L145 78H168L90 184ZM328 78H373L263 232ZM390 78H398L335 161Z',
          s.finish ? WrenStyle.resolve(s.finish, 'glass').glint : refined ? '#e3f4f816' : '#fffce527'
        );
      path('M90 78H550V99L90 112Z', '#34203328');
      rect(90, 78, 460, 12, '#38253a66');
      c.restore();
      for (const x of [82, 567]) timber(x, 55, 299, 16, true);
      timber(57, 51, 526, 15);
      const bars = distant ? [213, 328] : refined ? [181, 252, 328] : [214, 315, 514];
      for (const x of bars) timber(x, 75, 269, distant ? 15 : 9, true);
      for (const y of [157, 244]) timber(90, y, refined ? 237 : 222, distant ? 13 : 8);
      rect(90, 78, 460, 265, 'transparent', 4);
      if (!s.lighting) path('M48 366H592L612 386H72Z', '#62505459');
      timber(45, 345, 550, 21);
      if (s.mode === 'B') c.drawImage(assets.casement, 40, 45, 560, 328);
      for (const x of [73, 558])
        for (const y of [58, 354]) {
          oval(x, y, 3.4, 3.4, '#633e2e', 1);
          oval(x - 1, y - 1, 1.6, 1.4, '#ffd889');
        }
      c.save();
      c.globalAlpha *= s.lighting?.bounce ?? 1;
      rect(49, 361, 542, 3, s.lighting ? '#9ecace' : '#729398');
      c.restore();
      function planter(x) {
        seed = 202;
        local(x, 337, () => {
          if (refined) {
            oval(3, 18, 96, 7, '#392d29a0');
            path('M-83 -21H79L71 15Q12 19 -74 15Z', wash(0, -20, 0, 18, '#533b2b', '#9a6b46', '#70503b'), 3);
            rect(-86, -26, 170, 10, '#89603e', 3);
            path('M-82 -24H80L75 -22H-82ZM-68 11L-43 12L-70 13Z', '#cf9a56');
            function sprig(x, y, angle, bright) {
              local(
                x,
                y,
                () => {
                  path('M0 0Q9 -20 0 -42', null, 2, '#354525');
                  for (let i = 0; i < 5; i++) {
                    const side = i % 2 ? -1 : 1;
                    local(
                      3,
                      -7 - i * 8,
                      () => {
                        const scale = (0.58 + rand() * 0.47) * (lod ? 1.13 : 1);
                        c.scale(scale, scale);
                        path(
                          'M0 0Q-10 -5 -9 -13L-7 -12Q-7 -22 2 -31Q4 -25 9 -20L7 -19Q14 -10 0 0Z',
                          bright ? ['#a9bb42', '#739736', '#b9c64c'][i % 3] : ['#395932', '#587b2e', '#65852f'][i % 3],
                          2.2,
                          '#334027'
                        );
                        path('M0 -1Q-9 -11 -4 -18L2 -29L-1 -13L3 -15Z', bright ? '#f5e066' : '#92a743');
                        if (!lod) path('M0 0Q-1 -7 2 -22L2 -11L6 -15L1 -8Z', '#43562b99');
                      },
                      i === 4 ? 0 : side * (0.9 + rand() * 0.7)
                    );
                  }
                },
                angle
              );
            }
            for (const [u, v, a] of [
              [-32, -25, -1.85],
              [-30, -27, -0.5],
              [20, -24, 0.8],
              [37, -22, 1.6],
              [0, -19, 2.7]
            ])
              sprig(u, v, a, false);
            for (const [u, v, a] of [
              [-44, -18, -1.2],
              [-27, -29, -0.27],
              [30, -17, 1.35],
              [5, -20, 2.96]
            ])
              sprig(u, v, a, true);
            for (const [u, v, size] of [
              [-10, -40, 0.9],
              [7, -29, 0.73],
              [22, -40, 1],
              [-24, -24, 0.62],
              [8, -6, 0.67],
              [43, -35, 0.6],
              [55, -26, 0.54]
            ])
              local(u, v, () => {
                c.scale(size, size);
                for (let i = 0; i < 5; i++)
                  local(0, 0, () => oval(0, -6, 5, 7, i < 3 ? '#ec8790' : '#f8afaa', 1.3, '#9d4a50'), i * 1.257);
                oval(0, 0, 3, 3, '#ffe687');
              });
            return;
          }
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
      rect(0, 0, 640, 400, s.lighting?.exterior ?? ['transparent', '#ce582e48', '#132653a8'][s.time]);
      c.restore();
      // The leaves overlap the glazing but belong to exterior light.
      const facade = c;
      c = flowers.getContext('2d');
      c.setTransform(2, 0, 0, 2, 0, 0);
      c.lineJoin = 'round';
      c.clearRect(0, 0, 224, 178);
      local(112, -222, () => planter(0));
      c.globalCompositeOperation = 'source-atop';
      rect(0, 0, 224, 178, ['transparent', '#dc623544', '#13265394'][s.time]);
      c.globalCompositeOperation = 'source-over';
      c = facade;
      component('plant', () => {
        const center = master ? 252 : refined ? 296 : 215;
        for (const x of s.extra ? [center, 446] : [center]) c.drawImage(flowers, x - 112, 222, 224, 178);
      });
    }
  );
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
if (document.querySelector('#trial')) {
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
}
