'use strict';
// Wren lab elevation. The original window uses ten drawing pixels per local unit.
const elevation = (() => {
  let c = large.getContext('2d'),
    ink = '#392f2c',
    layers = {};
  const view = { time: 0, lamp: true, shelf: false, guides: false, wide: false };
  const back = document.createElement('canvas');
  back.width = 1240;
  back.height = 1140;
  const bay = document.createElement('canvas');
  bay.width = 1280;
  bay.height = 800;
  const bayCtx = bay.getContext('2d');

  let seed,
    preset = {},
    lod = false;
  const style = (material, id) => WrenStyle.resolve(preset, material, id);
  function styled(material, id, paintPart) {
    const part = style(material, id);
    const previous = ink;
    ink = part.ink;
    weight = part.width;
    paintPart(part);
    weight = 1;
    ink = previous;
  }
  let weight = 1;
  function rand() {
    return (seed = (seed * 16807) % 2147483647) / 2147483647;
  }
  function at(x, y, angle, fn) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    fn();
    c.restore();
  }
  function shape(d, fill, w = 0, line = ink) {
    const p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (w && weight) {
      c.strokeStyle = line;
      c.lineWidth = w * weight;
      c.stroke(p);
    }
  }
  function box(x, y, w, h, f, b = 0, k = ink) {
    const p = new Path2D();
    p.rect(x, y, w, h);
    shape(p, f, b, k);
  }
  function oval(x, y, w, h, f, b = 0, k = ink) {
    const p = new Path2D();
    p.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
    shape(p, f, b, k);
  }
  function grad(y, h, ...colors) {
    const g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((k, i) => g.addColorStop(i / (colors.length - 1), k));
    return g;
  }
  function sky() {
    const t = view.time;
    box(
      -180,
      -372,
      1700,
      1550,
      [
        grad(-150, 1100, '#419bd0', '#8ed5e3', '#f2ecc4'),
        grad(-150, 1100, '#796e9a', '#ec9870', '#ffe6ad'),
        grad(-150, 1100, '#17284e', '#365989', '#88a9b8')
      ][t]
    );
    if (t === 2) for (let i = 0; i < 75; i++) oval(rand() * 1240, rand() * 550 - 150, 1.8, 1.8, '#fef3c7');
    seed = 317;
    for (const [x, y, s] of [
      [60, 260, 1],
      [1130, 110, 0.73],
      [350, 65, 0.48]
    ]) {
      at(x, y, 0, () => {
        c.scale(s, s);
        for (let i = 0; i < 19; i++) {
          const dx = rand() * 510 - 255,
            r = 25 + rand() * 55,
            dy = (dx * dx) / 1600 + rand() * 100;
          oval(dx, dy, r * 1.45, r, ['#cee2ee', '#efb5a4', '#566d94'][t]);
          oval(dx - 5, dy - 12, r * 1.42, r * 0.84, ['#fff7eb', '#ffdcc2', '#667c9e'][t]);
        }
      });
    }
    for (let i = -3; i < 24; i++) {
      const x = i * 65 - 50,
        y = 600 + Math.sin(i) * 63;
      oval(x, y, 110, 133, ['#579996', '#886e71', '#384d65'][t]);
      oval(x, y + 83, 104, 128, ['#427e72', '#5f6865', '#283e50'][t]);
    }
    box(-180, 760, 1600, 340, ['#488e9f', '#a77a75', '#2a526e'][t]);
    for (let i = 0; i < 90; i++) box(rand() * 1240, 760 + rand() * 230, 40 + rand() * 100, 2 + rand() * 6, '#fff7e032');
  }
  function chimney(part) {
    // Leave a long flue behind the decks in the isolated ship layer.
    const courses = view.room && !fit ? 8 : 29;
    box(715, -28, 119, courses * 32 + 6, '#835443', 7);
    for (let i = 0; i < courses; i++) {
      for (const [x, w] of i % 2
        ? [
            [716, 38],
            [754, 79]
          ]
        : [
            [716, 74],
            [790, 43]
          ]) {
        const y = -22 + i * 32;
        box(x, y, w, 31, i % 3 ? part.brick : '#c8825c', 3, '#704538');
        box(x + 3, y + 2, w - 6, 4, '#f0b476');
      }
    }
    box(810, -20, 23, courses * 32 - 14, '#5b39485c');
    box(706, -36, 137, 22, '#d58c4d', 5);
    box(710, -34, 128, 5, '#ffd289');
    box(719, -76, 110, 41, '#394244', 5);
    for (const x of [725, 765, 809]) box(x, -73, 9, 33, '#b0855c', 2);
    shape(
      'M689 -85Q693 -126 773 -127Q850 -125 859 -85V-66Q777 -79 689 -65Z',
      grad(-120, 60, '#a8b7ac', style('metal').metal, '#3c4544'),
      6
    );
    shape('M699 -92Q709 -118 772 -119L746 -94Z', '#efdeaf');
    oval(774, -70, 85, 9, '#383634', 4);
    taper(691, -66, 166, -85, part, part.ink);
  }
  function taper(x, y, length, bend, part, color) {
    const h = part.taper * part.width * 4;
    if (h)
      shape(
        `M${x} ${y}q${length * 0.4} ${bend - y + h} ${length} 0q${-length * 0.6} ${bend - y - h} ${-length} 0`,
        color
      );
  }
  function shingles(part) {
    shape('M110 377L600 87L1090 377Z', '#edd6ab', 6);
    for (let x = 186; x < 1080; x += 76) {
      const y = 95 + Math.abs(x - 600) * 0.59;
      box(x, y, 3, 374 - y, '#a58c69');
      box(x + 3, y, 2, 374 - y, '#ffedc2');
    }
    shade(light.cast, () =>
      shape(`M115 375L600 86L1080 375H955L${600 + light.offset} ${137 + light.reach * 0.62}L226 375Z`, '#423446')
    );
    oval(607, 284, 81, 81, '#6d513d66');
    oval(600, 270, 79, 79, '#326768', 6);
    oval(600, 270, 61, 61, '#47606a', 5);

    box(594, 211, 12, 118, '#886037', 3);
    box(541, 264, 118, 12, '#886037', 3);
    shape('M529 270A71 71 0 0 1 605 199', null, 4, '#8db3a0');
    for (const side of [-1, 1]) {
      at(600, 91, 0, () => {
        c.scale(side, 1);
        c.rotate(0.48);
        box(0, -12, 607, 48, '#593f34', 6);
        box(1, 18, 603, 8, '#93623c');
        for (let i = 0; i < 11; i++) {
          const random = WrenStyle.stream('cap' + side + ':' + i);
          const lip = 15 + random() * 5 * part.variation;
          at(i * 55, 0, 0, () => {
            shape(
              `M-2 -16Q14 ${-26 - random() * 4 * part.variation} 55 -16Q62 -8 59 15Q35 ${lip + 4} -2 16Q-6 1 -2 -16Z`,
              i % 3 ? part.coral : '#cf6150',
              3.6
            );
            shape('M0 6Q26 11 58 3L58 14Q27 20 0 15Z', '#87373a');
            shape('M3 -15Q19 -24 52 -15Q24 -16 5 -9Z', side < 0 ? '#ffac78' : '#ed8260');
            taper(0, 15, 57, lip, part, '#552e30');
          });
        }
      });
    }
    shape('M574 90C569 48 630 46 627 89Q603 120 574 90Z', '#c35b48', 5);
    shape('M580 79Q593 55 614 73', null, 5, '#eca27e');
  }
  function wall() {
    box(120, 374, 960, 516, style('plaster').cream, 7);
    const plaster = style('plaster');
    const wear = WrenStyle.stream('wall');
    c.save();
    c.globalAlpha = Math.min(1, plaster.intensity);
    for (let i = 0; !lod && i < 210 * plaster.density; i++) {
      const x = 120 + wear() * 956,
        y = 400 + wear() * 475;
      box(x, y, wear() * 13, wear() * 3, i % 2 ? '#72472935' : '#ffffcf75');
    }
    c.restore();
    seed = 512;
    shade(light.contact, () => box(123, 418, 954, 17, '#483333'));
    box(121, 420, 22, 459, '#8a725d', 4);
    box(1060, 416, 18, 460, '#906948', 4);
    box(101, 364, 998, 55, style('timber').teal, 6);
    box(105, 367, 990, 7, '#76a49a');
    box(106, 406, 989, 10, '#245457');
    shape('M808 368L1005 368L1094 403H977Z', '#203e504a');
    for (let i = 0; i < 46; i++) {
      const x = 120 + rand() * 840;
      box(x, 368 + rand() * 31, 5 + rand() * 33, 1 + rand() * 1.6, i % 2 ? '#b4d4ad55' : '#25495577');
      box(x, 909 + rand() * 30, 4 + rand() * 48, 1 + rand() * 1.6, i % 2 ? '#b4d4ad55' : '#25495577');
    }
    box(105, 863, 990, 24, '#af7548', 5);
    box(109, 865, 981, 5, '#efc284');
    box(83, 887, 1034, 72, style('timber').teal, 6);
    box(86, 892, 1028, 15, '#225452');
    box(88, 949, 1022, 7, '#6ba392');
    box(100, 960, 1000, 30, '#dbbd96', 5);
  }
  function door() {
    box(749, 458, 212, 409, '#6646324d');
    box(751, 443, 198, 423, style('oak', 'door').oak, 6);
    box(758, 449, 182, 408, '#4c362c', 4);
    WrenStyle.plank(c, preset, 'door', 933, 460, 395, 165, true, lod);

    box(787, 483, 127, 174, '#593e32', 5);
    for (const x of [793, 855]) {
      box(x, 490, 52, 158, grad(490, 158, '#567271', '#8d9b90', '#d4c99f'), 3);
      shape('M' + x + ' 648v-92q25 -23 51 10v82Z', '#e1d2b7');
      box(x + 13, 567, 6, 81, '#b3a99b');
      box(x + 41, 563, 4, 85, '#f8e7c7');
    }
    box(789, 560, 123, 10, '#945332', 3);
    box(786, 687, 128, 144, '#6c412c', 4);
    for (let j = 0; j < 5; j++) {
      const x = 789 + 25 * j;
      WrenStyle.plank(c, preset, 'door', x + 22, 691, 137, 22, true, lod);
      box(x, 691, 22, 137, '#8d532c42');
    }
    box(787, 833, 126, 5, '#d5965a');
    box(785, 674, 19, 47, '#66402c', 3);
    oval(793, 684, 12, 13, style('brass').brass, 4);
    oval(789, 679, 5, 5, '#ffe59a');
    shade(light.bounce, () => {
      shape('M788 693Q800 694 804 682Q804 697 788 693Z', '#a6dbcc');
      for (const x of [795, 857])
        at(x, 492, 0, () => {
          shape('M0 24L19 0H39L0 48ZM14 53L49 8V16L18 53Z', style('glass').glint);
        });
    });
    box(755, 854, 191, 11, '#dca668', 3);
  }
  const leafPath = new Path2D('M0 0Q-20 -6 -19 -24Q-15 -21 -11 -23Q-11 -30 -4 -43Q0 -31 8 -28L14 -31Q20 -8 0 0Z');
  function spray(x, y, n) {
    const random = WrenStyle.stream('anchor' + x + ':' + y);
    const count = Math.ceil(n * style('leaf', 'spray' + x).density);
    return Array.from({ length: count }, (_, i) => [i * 18, Math.sin(i * 1.6) * 15 + random() * 12]);
  }
  function vine(x, y, angle, n, color) {
    const rand = WrenStyle.stream('spray' + x + ':' + y);
    const leaf = style('leaf', 'spray' + x);
    at(x, y, angle, () => {
      shape('M0 0Q65 15 ' + n * 18 + ' 0', null, 7, '#4d4b28');
      for (const [i, [dx, dy]] of spray(x, y, n).entries()) {
        for (let j = 0; j < 3; j++)
          at(dx, dy, rand() * 1.65 + j * 2, () => {
            const s = 0.62 + rand() * 0.76;
            c.scale(s, s);
            shape(leafPath, j === 0 ? '#406338' : j === 1 ? leaf.green : '#acbb42', 0, '#37452b');
            shape(leafPath, null, leaf.width * 2.5, '#37452b');
            if (!lod || j === 2) shape('M0 -1L-5 -35Q-12 -13 0 -1', j === 2 ? '#f6de64' : '#91b14b');
          });
        if (i % 4 === 3 || i === n - 1)
          at(dx, dy, 0.2, () => {
            for (let k = 0; k < 5; k++) at(0, 0, k * 1.257, () => oval(0, -12, 9, 12, color, 2, '#996042'));
            oval(0, 0, 6, 6, '#ffdf72');
          });
      }
    });
  }
  let light,
    shellKey,
    shellBuilds = 0;
  function shade(alpha, fn) {
    c.save();
    c.globalAlpha = Math.min(1, alpha);
    fn();
    c.restore();
  }
  function roomShell(exposed) {
    wall();
    if (exposed) styled('tile', 'roof', shingles);
    seed = 912;
    door();
    shade(light.cast, () => shape(`M143 419H1060V${419 + light.reach}H${143 + light.offset}Z`, '#49354b'));
    shade(light.occlusion, () => {
      box(145, 421, 18, 442, grad(421, 442, '#493333', '#73514b44'));
      box(949, 450, 13, 414, '#72452b');
      box(145, 848, 604, 14, '#5c4031');
      if (exposed) shape('M964 357L1078 376V539L1050 496L1043 505L1021 440L994 449Z', '#374640');
    });
    shade(light.bounce, () => box(154, 406, 900, 5, '#8ec1ad'));
    shade(light.cast, () => {
      shape(`M159 755H709l${light.offset * 0.45} ${light.reach * 0.42}H181Z`, '#463347');
      shape(`M691 440l${light.offset * 0.36} ${light.reach * 0.4}V734H691Z`, '#463347');
    });
    shade(light.contact, () => box(169, 755, 540, 8, '#392b28'));
  }
  function planting(exposed) {
    // Project the trailing stems onto the wall only. Keep foliage opaque.
    c.save();
    c.clip(new Path2D('M123 365H1078V882H123Z'));
    shade(light.cast, () =>
      at(light.offset * 0.48, light.reach * 0.36, 0, () => {
        for (const [x, y, a, n] of [
          ...(exposed
            ? [
                [113, 376, 1.88, 11],
                [1065, 360, 1.14, 9]
              ]
            : []),
          [123, 875, -0.17, 18]
        ]) {
          at(x, y, a, () => {
            const mass = new Path2D();
            for (const [dx, dy] of spray(x, y, n)) {
              mass.moveTo(dx + 28, dy);
              mass.ellipse(dx, dy, 28, 25, 0, 0, 2 * Math.PI);
            }
            shape(mass, '#423445');
          });
        }
      })
    );
    c.restore();
    seed = 187;
    for (const [x, y, a] of [
      ...(exposed
        ? [
            [165, 328, -0.55],
            [87, 365, -0.2],
            [930, 282, 0.48]
          ]
        : []),
      [151, 851, -0.18]
    ]) {
      // Preserve the original base spray when the roof is absent.
      if (y === 851) seed = 699068744;
      at(x, y, a, () => {
        for (let i = 0; i < 10; i++) {
          const dx = rand() * 130,
            dy = -rand() * 58;
          shape('M' + dx + ' 28L' + dx + ' ' + dy, null, 4, '#536938');
          oval(dx + 9, dy + 15, 12, 6, '#9aad41', 2, '#556832');
          for (let j = 0; j < 5; j++)
            oval(
              dx + Math.cos(j * 1.257) * 8,
              dy + Math.sin(j * 1.257) * 8,
              6,
              6,
              i % 3 ? '#ffdf69' : '#ffa7ac',
              1,
              '#9d6a3f'
            );
        }
      });
    }
    if (exposed) {
      vine(113, 376, 1.88, 11, '#f28b9b');
      vine(77, 375, -0.49, 14, '#f696aa');
      vine(1065, 360, 1.14, 9, '#f5d552');
      vine(954, 307, 0.4, 7, '#ffda60');
    }
    vine(123, 875, -0.17, 18, '#ec84a0');
    vine(120, 883, 2.04, 6, '#f6ab96');
  }
  function plume() {
    shape(
      'M750 -100C730 -154 818 -136 803 -183C797 -211 835 -230 864 -223C873 -260 933 -272 962 -241Q912 -257 902 -220C898 -198 880 -193 856 -195C828 -196 852 -162 816 -149Q780 -137 788 -101Z',
      ['#fff9e8a8', '#ffe8d78a', '#becae346'][view.time]
    );
    shape('M865 -179Q895 -182 910 -206Q909 -176 865 -179Z', '#fff8df66');
  }
  // Reuse the original local paths with uniform scaling about named anchors.
  function mount(x, y, scale, ax, ay, drawPart) {
    at(x, y, 0, () => {
      c.scale(scale, scale);
      c.translate(-ax, -ay);
      drawPart();
    });
  }
  function roofMount(fn) {
    mount(fit.center, -683, fit.roofScale, 600, 374, fn);
  }
  function facade() {
    const { left: l, right: r, center, doorX, doorScale, bayX, bayY, windowScale: s } = fit;
    const w = r - l,
      plaster = style('plaster'),
      beam = style('timber');
    box(l, -688, w, 688, plaster.cream, 6);
    const wear = WrenStyle.stream('facade');
    if (!lod)
      shade(plaster.intensity, () => {
        for (let i = 0; i < 180 * plaster.density; i++)
          box(l + wear() * (w - 22), -640 + wear() * 612, wear() * 15, 2.8, i % 2 ? '#965c412b' : '#ffffdc72');
      });
    if (view.exposed && view.hip) {
      shape('M-454 -698L-284 -840H284L454 -698Z', '#a84e3d', 8);
      for (let i = 0; i < 3; i++) {
        const x = 303 + i * 55;
        box(-x, -842 + i * 47, x * 2, 43, '#d86950', 5);
        box(-x, -841 + i * 47, x * 2, 7, '#f99b6e');
      }
    } else if (view.exposed) roofMount(() => styled('tile', 'roof', shingles));
    else {
      // The upper deck owns this seam. Keep the braces clear of the opening.
      box(l, -900, w, 216, plaster.cream, 6);
      box(l, -900, w, 36, beam.teal, 6);
      box(l, -864, w, 32, '#583a364a');
      for (const x of [l, r])
        at(x, -865, 0, () => {
          c.scale(x === l ? 1 : -1, 1);
          shape('M0 0H134Q53 19 24 133H0Z', '#a96840', 5);
          shape('M6 5H100Q34 24 12 111Z', '#e0ac69');
        });
    }
    for (const x of [l, r - 19]) {
      box(x, -685, 19, 684, '#81543b', 4);
      box(x + 2, -653, 5, 648, '#d0955a');
    }
    box(l - 9, -706, w + 18, 58, beam.teal, 6);
    box(l - 6, -702, w + 12, 6, '#8ebcab');
    box(l - 6, -662, w + 12, 11, '#225154');
    for (const x of [l + 10, r - 10]) {
      box(x - 9, -705, 18, 56, '#284e4b', 3);
      oval(x, -679, 5, 5, style('brass').brass, 2);
    }
    shade(light.occlusion, () => {
      box(l + 20, -646, 19, 624, '#866145');
      box(l + 20, -29, w - 40, 28, '#795348');
      box(397, -608, 20, 603, '#6b4436');
    });
    mount(doorX, 0, doorScale, 850, 865, door);
    shade(light.cast, () => {
      shape(`M${l + 19} -647H${r - 19}v${light.reach + 18}L${l + 19 + light.offset} ${-647 + light.reach}Z`, '#49354b');
      mount(bayX, bayY, s, 0, 0, () => {
        c.scale(1, (fit.windowHeight || s) / s);
        shape(`M45 366H595l${light.offset * 0.5} ${light.reach * 0.52}H69Z`, '#463347');
        shape(`M578 51l${light.offset * 0.42} ${light.reach * 0.5}V346H578Z`, '#463347');
      });
    });
    shade(light.contact, () => {
      box(l + 19, -647, w - 38, 14, '#533932');
      box(bayX + 48 * s, bayY + 366 * (fit.windowHeight || s), 544 * s, 8, '#392b28');
    });
    box(l, -3, w, 21, '#b16f41', 5);
    box(l + 2, 0, w - 4, 5, '#f6c885');
    box(l, 18, w, 28, beam.teal, 5);
    if (width === 96) {
      // A small flower box occupies the deeper apron on the narrow bay.
      at(l + 97, -115, 0, () => {
        shade(light.cast, () => shape('M0 0H392L411 97H54Z', '#503f34'));
        for (const x of [52, 312]) shape(`M${x} 55h27v47l-27 -21Z`, '#583d2d', 4);
        shape('M4 0H384L365 69Q202 77 20 69Z', '#9e5537', 5);
        shape('M12 8H374L364 36L35 47Z', '#cd7946');
        box(0, -4, 388, 20, '#dd9352', 4);
        box(4, -2, 379, 5, '#ffca81');
        vine(13, -12, -0.04, 11, '#ffca69');
        vine(180, -19, 0.05, 11, '#ef90a0');
      });
    }
    if (view.damaged) {
      for (const y of [-394, -205])
        at(doorX, y, y === -394 ? -0.17 : 0.12, () => {
          WrenStyle.plank(c, preset, 'brace' + y, -148, -19, 296, 38, false, lod);
          for (const x of [-124, 124]) oval(x, 0, 5, 5, style('metal').metal, 2);
        });
    }
    if (view.exposed && !view.hip) {
      mount(l + 52, -684, 1.25, 0, 0, () => {
        vine(0, 0, -0.49, 13, '#f49bb0');
        vine(-30, 0, 1.74, 8, '#ef8897');
      });
      vine(r - 184, -760, 0.46, 9, '#ffdc61');
    }
    vine(l + 4, 2, -0.16, 14, '#ef88a0');
    vine(l, 3, 2.08, 4, '#ff9990');
  }

  const params = new URLSearchParams(location.search);
  const part = params.get('isolate');
  const width = Number(params.get('facade'));
  const fit = width && part !== 'stack' ? wrenFacade(width) : null;
  if (fit && params.has('ship')) {
    // Reserve both edges for adjacent modules. Retain the +25 door.
    fit.left = -464;
    fit.center = 0;
    fit.roofScale = 0.9;
    fit.windowScale = 0.91;
    fit.windowHeight = 1.21;
    fit.bayX = -464;
    fit.bayY = -685;
    // Four pixels per world unit, matching the ship cutaway tile.
    large.width = back.width = 620;
    large.height = back.height = 570;
    fit.origin /= 2;
    fit.floor /= 2;
    fit.unit /= 2;
    window.shipElevation = view;
  }
  function stage() {
    if (fit) c.setTransform(fit.unit / 10, 0, 0, fit.unit / 10, fit.origin, fit.floor);
    else c.setTransform(0.88, 0, 0, 0.88, 92, 250);
  }
  function shell() {
    seed = 715;
    c.resetTransform();
    c.clearRect(0, 0, 1240, 1140);
    stage();
    c.lineJoin = c.lineCap = 'round';
    if (fit && view.infrastructure && view.exposed)
      mount(165, -1130, 1, 774, -85, () => styled('brick', 'stack', chimney));
    else if (!fit && view.infrastructure) styled('brick', 'stack', chimney);
    if (fit) facade();
    else if (view.room) {
      roomShell(view.exposed);
      planting(view.exposed);
    }
    c.save();
    c.globalCompositeOperation = 'source-atop';
    if (fit) box(-1200, -1500, 2400, 1800, light.exterior);
    else box(-150, -300, 1600, 1400, light.exterior);
    c.restore();
    c.save();
    c.globalCompositeOperation = 'destination-over';
    if (fit && view.infrastructure && view.exposed) mount(165, -1130, 1, 774, -85, plume);
    else if (!fit && view.infrastructure) plume();
    c.resetTransform();
    c.drawImage(large, 0, 0);
    c.restore();
  }
  function draw() {
    light = coastalLight(view.time, preset.light);
    const { global, materials, objects } = preset;
    const finish = { global, materials, objects };
    const { spill, interior, ...daylight } = light;
    const key = JSON.stringify([
      view.time,
      view.room,
      view.damaged,
      view.hip,
      view.exposed,
      view.infrastructure,
      view.isolate,
      lod,
      finish,
      daylight,
      large.width,
      large.height
    ]);
    if (key !== shellKey) {
      const front = c;
      c.resetTransform();
      c.clearRect(0, 0, large.width, large.height);
      c.setTransform(0.88, 0, 0, 0.88, 92, 250);
      seed = 715;
      if (!view.isolate) sky();
      c = back.getContext('2d');
      shell();
      c = front;
      shellKey = key;
      shellBuilds++;
    }
    c.resetTransform();
    if (view.isolate) c.clearRect(0, 0, large.width, large.height);
    c.drawImage(back, 0, 0);
    stage();
    c.lineJoin = c.lineCap = 'round';
    if (!view.room) return;
    if (view.exposed && !view.hip && view.lamp && !view.layout?.pendant?.hidden) {
      if (fit) roofMount(attic);
      else attic();
    }
    function attic() {
      const g = c.createRadialGradient(600, 270, 8, 600, 270, 102);
      g.addColorStop(0, '#ffdf82b8');
      g.addColorStop(1, '#ffb43800');
      oval(600, 270, 102, 102, g);
      oval(600, 270, 58, 58, '#ffda73');
      box(594, 210, 12, 119, '#785132', 3);
      box(540, 264, 120, 12, '#785132', 3);
      shape('M550 262Q553 234 591 219L560 261Z', '#fff6b8');
      shape('M609 315L643 279H652L619 317Z', '#ffeeb6');
    }

    if (layers.small !== lod) {
      layers = { small: lod };
      const scale = lod ? 0.4 : 2;
      bay.width = 640 * scale;
      bay.height = 400 * scale;
      bayCtx.scale(scale, scale);
    }
    bayCtx.clearRect(0, 0, 640, 400);
    paint(bayCtx, { ...state, ...view, finish, lighting: light }, lod, layers);
    if (fit) c.drawImage(bay, fit.bayX, fit.bayY, 640 * fit.windowScale, 400 * (fit.windowHeight || fit.windowScale));
    else c.drawImage(bay, 114, 389, 640, 400);
  }
  function guide() {
    c.save();
    c.strokeStyle = '#ffed76';
    c.lineWidth = 4;
    c.setLineDash([14, 8]);
    // Compare the same 54-unit figure against a larger rendering without altering movement.
    if (!view.wide) c.strokeRect(120, 40, 960, 840);
    c.save();
    if (view.wide) {
      c.translate(850, 880);
      c.scale(0.6, 0.6);
      c.translate(-850, -880);
    }
    c.strokeRect(760, 340, 180, 540);
    c.setLineDash([]);
    c.fillStyle = '#f8db7780';
    oval(850, 408, 58, 68, '#ffdd8199', 4, '#fff7c0');
    shape(
      'M800 477Q850 446 900 477L932 660H897L911 880H859L850 665L842 880H788L804 660H768Z',
      '#ffdd8177',
      5,
      '#fff7c0'
    );
    c.restore();
    c.fillStyle = '#15353d';
    c.fillRect(150, 50, 370, 56);
    c.font = 'bold 32px sans-serif';
    c.fillStyle = '#fff';
    c.fillText(view.wide ? '160   /   54 unit' : '96 × 84   /   54 unit', 168, 89);
    c.strokeStyle = '#ffe78e';
    c.lineWidth = 6;
    const step = view.wide ? 48 : 80;
    for (let y = 880 - step; y > 40; y -= step) c.strokeRect(1080 + step / 4, y, step * 1.75, 6);
    c.strokeRect(1080 - step / 8, 40, step * 2.5, 840);
    c.restore();
  }
  document.querySelectorAll('button').forEach(
    (b, i) =>
      (b.onclick = () => {
        if (i < 3) view.time = i;
        else {
          const key = ['lamp', 'shelf', 'guides', 'wide'][i - 3];
          view[key] = !view[key];
          if (i === 5) view.wide = false;
          if (i === 6) view.guides = false;
        }
        render();
      })
  );
  function render() {
    draw();
    document
      .querySelectorAll('button')
      .forEach((b, i) =>
        b.setAttribute(
          'aria-pressed',
          i < 3
            ? view.time === i
            : [view.lamp, view.shelf, fit ? !view.exposed : view.guides, fit ? view.damaged : view.wide][i - 3]
        )
      );
  }
  document.querySelector('main').hidden = false;
  document.querySelector('#fallback').hidden = true;
  // Full elevation is a composition fixture. The fit study requests parts.
  view.damaged = false;
  view.infrastructure = part === null || part === 'stack';
  view.room = part !== 'stack';
  view.exposed = part !== 'covered';
  view.isolate = lod = part !== null;
  window.wrenProjection = coastalAssembly;
  if (fit) {
    view.geometry = fit;
    const controls = document.querySelectorAll('button');
    for (const [i, label, key] of [
      [5, 'Tanpa atap', 'exposed'],
      [6, 'Perbaikan', 'damaged']
    ]) {
      controls[i].textContent = label;
      controls[i].onclick = () => {
        view[key] = !view[key];
        render();
      };
    }
  }
  render();
  view.apply = (next = {}, small = false) => {
    preset = next;
    lod = small;
    render();
  };
  view.stats = () => ({ shellBuilds, layerBuilds });
  return view;
})();
