'use strict';
// Disposable R7 adapter, loaded only by the browser study. Units are relative to the floor.
const wrenRoom = {
  lamp: true,
  finish: {},
  mount: 24,
  frame(w, h, zoom = 1) {
    const x = (w * zoom) / 2,
      y = h * zoom;
    return { to: (u, v) => [x + zoom * u, y + zoom * v], from: (a, b) => [(a - x) / zoom, (b - y) / zoom] };
  },
  band() {
    return S.time < 360 || S.time >= 1140 ? 2 : S.time >= 990 ? 1 : 0;
  },
  draw(c, w = 96, h = 84, far = false, band = this.band()) {
    const l = -w / 2,
      r = w / 2,
      t = -h,
      m = WrenStyle.resolve(this.finish, 'oak');
    const box = (x, y, a, b, f) => {
      c.fillStyle = f;
      c.fillRect(x, y, a, b);
    };
    const shape = (d, f, k = 0.65, color = '#503436') => {
      const p = new Path2D(d);
      if (f) {
        c.fillStyle = f;
        c.fill(p);
      }
      if (k) {
        c.strokeStyle = color;
        c.lineWidth = k;
        c.stroke(p);
      }
    };
    const wood = (id, x, y, a, b, v = false) => {
      c.save();
      c.translate(x, y);
      c.scale(0.1, 0.1);
      WrenStyle.plank(c, this.finish, id, v ? a * 10 : 0, 0, (v ? b : a) * 10, (v ? a : b) * 10, v, far);
      c.restore();
    };
    c.save();
    c.lineJoin = c.lineCap = 'round';
    box(l, t, w, h, m.cream);
    wallpaper(c, S.walls.bed, l, t, w, h - 9);
    box(l, t, w, h - 9, '#ffdda454');
    for (let x = l + 3; x < r - 5; x += 14) box(x, t, 0.35, h - 10, '#66352433');
    box(l, -26, w, 17, '#477c73');
    for (let x = l; x < r; x += 5) box(x, -25, 0.45, 16, '#225054');
    wood('rail', l, -28, w, 3);
    for (let j = 0; j < 4; j++) wood('floor' + j, l, -12 + j * 3, w, 3);
    shape('M-32 -8L26 -8L34 -2H-39Z', '#a54c37');
    shape('M-28 -7L23 -7L28 -3H-33Z', '#d57f53', 0.5, '#ffcc86');
    // A view beyond the aft window, with room for a curtain and a sill.
    const sky = ['#75c5e4', '#efab85', '#293e63'][band];
    box(-13, -66, 32, 34, '#583931');
    box(-11, -64, 28, 29, sky);
    box(-11, -47, 28, 12, ['#358c9d', '#796d82', '#1e3857'][band]);
    if (Math.abs(S.boatX - HARBOR_X) < 220) shape('M-11 -45V-51Q-7 -59 0 -52Q6 -56 17 -48V-45Z', '#497e79', 0);
    for (let i = 0; i < 8; i++) box(-10 + ((i * 7) % 22), -46 + i * 1.4, 3 + (i % 3), 0.45, '#f7efc8ab');
    if (S.wx === 'rain' || S.wx === 'storm')
      for (let i = 0; i < 13; i++)
        shape('M' + (-9 + ((i * 7) % 26)) + ' ' + (-63 + ((i * 5) % 23)) + 'l-1 4', null, 0.4, '#eef9ff9e');
    wood('mullion', 2, -65, 1.3, 30, true);
    wood('sash', -11, -52, 28, 1.3);
    wood('sill', -15, -36, 36, 3);
    shape('M-13 -65H-1Q-2 -55 -10 -46L-7 -36H-15Z', '#fff1d8');
    shape('M-10 -64L-11 -48Q-6 -53 -5 -64L-8 -50Z', '#dac0a5', 0);
    box(-14, -47, 5, 1.5, '#bc7841');
    // Bookcase and bedside cabinet.
    box(r - 23, -66, 19, 40, '#573d35');
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 6; i++) {
        const high = 6 + ((row * 3 + i * 7) % 5),
          x = r - 22 + i * 2.8,
          y = -54 + row * 12;
        box(x, y - high, 2.55, high, ['#9a5040', '#d89845', '#507c79', '#dac489', '#627082'][(i + row) % 5]);
        if (!far) box(x + 0.3, y - high + 1, 1.8, 0.48, '#ffe095');
      }
      wood('ledge' + row, r - 23, -54 + row * 12, 19, 2);
    }
    wood('case', r - 24, -67, 2, 40, true);
    wood('crown', r - 25, -69, 22, 3);
    box(14, -23, 25, 12, '#49312e');
    box(15, -22, 23, 10, m.teal);
    wood('table', 12, -25, 29, 3);
    for (const x of [17, 28]) {
      box(x, -21, 8, 7, '#275453');
      box(x + 0.5, -20.5, 7, 6, m.teal);
      box(x + 3, -19, 2, 1.4, m.brass);
    }
    for (const x of [-42, -5]) wood('leg', x, -17, 3, 8, true);
    box(-43, -13, 45, 4, '#47233166');
    wood('head', -43, -34, 3, 24, true);
    wood('bed', -42, -16, 41, 5);
    shape('M-41 -17V-24Q-39 -27 -30 -26L-6 -25Q-1 -25 -1 -17Z', '#f1cba1');
    shape('M-40 -26Q-40 -34 -34 -32Q-23 -33 -22 -27Q-29 -24 -40 -26Z', '#fff4db');
    shape('M-39 -28Q-30 -25 -25 -30L-23 -27Q-31 -24 -39 -27Z', '#dcbba1', 0);
    shape(
      'M-28 -25Q-21 -28 -7 -26Q0 -26 0 -20L1 -14Q-14 -16 -30 -14Q-27 -20 -28 -25Z',
      this.quilt ? '#367976' : '#c85c49'
    );
    shape('M-28 -25Q-11 -29 -2 -24L0 -21Q-16 -23 -28 -20Z', this.quilt ? '#72b7aa' : '#f08c65', 0);
    shape('M-25 -26Q-23 -20 -26 -15M-22 -26Q-20 -21 -23 -15', null, 0.8, '#ffdda3');
    shape('M-18 -15L-15 -20L-16 -15M-7 -15L-8 -21L-4 -15', this.quilt ? '#20575b' : '#943f39', 0);
    wood('foot', -3, -24, 3, 14, true);
    box(-3.5, -25, 4, 1.5, m.lit);
    shape('M-40 -16H-4V-15H-39Z', '#ffda935e', 0);
    shape('M-11 -64L-4 -64L-11 -48Z', '#ffffff38', 0);
    for (const [slot, x, y] of [
      ['b_wall', -29, -51],
      ['b_small', this.mount, -25]
    ]) {
      const id = S.placed[slot];
      if (!id) continue;
      c.save();
      c.translate(x, y);
      c.scale(0.81, 0.81);
      drawFurn(c, id, 0, 0, palette(S.time));
      c.restore();
    }
    for (const x of [l, r - 4]) wood('post', x, t, 4, h, true);
    box(l, t, w, 6, m.teal);
    box(l, t + 6, w, 4, '#47263450');
    shape('M' + (l + 4) + ' ' + (t + 6) + 'l14 0 -14 16Z', m.oak);
    shape('M' + (r - 4) + ' ' + (t + 6) + 'l-14 0 14 16Z', m.oak);
    box(l, t, w, h, coastalLight(band).interior);
    shape('M-20 ' + (t + 5) + 'V-59', null, 1);
    shape('M-26 -55L-23 -60H-17L-14 -55Z', '#524139');
    shape('M-25 -56H-15', null, 0.9, '#e8ae51');
    if (this.lamp) {
      const glow = c.createRadialGradient(-20, -52, 1, -20, -52, 35);
      glow.addColorStop(0, '#ffcf5dad');
      glow.addColorStop(0.35, '#ffac3156');
      glow.addColorStop(1, '#ff973000');
      box(-55, -87, 70, 70, glow);
      if (band === 2) {
        c.save();
        c.translate(0, 16);
        box(-55, -87, 70, 70, glow);
        c.restore();
      }
      shape('M-26 -55L-23 -60H-17L-14 -55Z', '#6d452c');
      box(-25, -56, 10, 1, '#ffd65a');
      shape('M-23 -59L-22 -59L-23 -57H-24Z', '#ffda89', 0);
    }
    shape('M-23 -55Q-24 -48 -20 -48Q-16 -48 -17 -55Z', this.lamp ? '#fff9b8' : '#a99980', 0.45);
    c.restore();
  }
};
