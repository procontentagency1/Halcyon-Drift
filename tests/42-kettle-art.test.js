// Check actual boat cache draws, including the geometry of circular fittings.
module.exports = async (t, H) => {
  const p = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 } }, '?lab=1');
  p.setDefaultTimeout(10000);
  await p.waitForFunction(() => window.harborStudy && kettle.view().illustrated);
  const sample = await p.evaluate(() => {
    harborStudy.canopy = "p2";
    const orig = CanvasRenderingContext2D.prototype.drawImage;
    const images = [];
    CanvasRenderingContext2D.prototype.drawImage = function (img, ...args) {
      if (img instanceof HTMLImageElement && /kettle-(rooms|ends|hold)/.test(img.src)) {
        const [x, y, w, h, dx, dy, dw, dh] = args;
        images.push([img.src.split('/').pop(), x, y, Math.abs((w * dh) / (h * dw) - 1)]);
      }
      return orig.call(this, img, ...args);
    };
    try {
      const select = value => {
        const control = document.querySelector('#boatStage');
        control.value = value;
        control.onchange({ target: control });
        images.length = 0;
        render();
        return images.slice();
      };
      const repair = select('repair'),
        ordinary = select('restored'),
        expanded = select('expanded');
      const view = kettle.view();
      const builds = view.builds;
      render();
      render();
      const reused = kettle.view().builds === builds;
      const arr = S.kettle.rooms;
      [arr[2], arr[3]] = [arr[3], arr[2]];
      kettle.sync();
      images.length = 0;
      render();
      return { repair, ordinary, expanded, reused, slots: view.slots.length, swap: images.slice(2, 4) };
    } finally {
      CanvasRenderingContext2D.prototype.drawImage = orig;
    }
  });
  t.eq(sample.ordinary.length, 4, 'four separate facades');
  t.eq(
    [sample.repair[1][0], sample.ordinary[1][0]],
    ['kettle-ends.webp', 'kettle-rooms.webp'],
    'boards come off with the galley repair'
  );
  t.ok(sample.reused, 'steady frames reuse the illustrated Kettle');
  t.eq(
    [sample.slots, sample.expanded.length, sample.expanded.filter(x => x[0] === 'kettle-hold.webp').length],
    [9, 9, 3],
    'nine independent panels including the hold'
  );
  t.ok(
    sample.expanded.every(x => x[3] < 0.001),
    'preserve source proportions for every window'
  );
  t.eq(sample.swap, sample.ordinary.slice(2, 4).reverse(), 'workshop and greenhouse exchange paintings');
  await p.tap('#nightView');
  await p.waitForFunction(() => FX.shoot.length > 0);
  t.ok(await p.evaluate(() => FX.shoot.some(q => q.vy > 0) && S.time === 1320), 'shooting star falls at night');
  await p.tap('#nightView');
  await p.waitForFunction(() => FX.birds.length > 0);
  const motion = await p.evaluate(() => {
    const stamp = document.createElement('canvas').getContext('2d');
    stamp.canvas.width = VW;
    const positions = [];
    stamp.drawImage = (sheet, x) => {
      if (sheet === daylightSheets[0]) positions.push(x);
    };
    const before = T;
    const x = FX.birds[0].x;
    drawHarborDistance(stamp, 1, palette(750));
    T += 4;
    drawHarborDistance(stamp, 1, palette(750));
    T = before;
    updateSkyLife(0.1, palette(750), true);
    return [positions[0] !== positions[1], FX.birds[0].x !== x, localStorage.length];
  });
  t.eq(motion, [true, true, 0], 'wind and flocks move at rest without saving');
  const off = await t.open(H.PC, '?lab=1&paint=0');
  t.eq(await off.evaluate(() => kettle.view().illustrated), false, 'legacy painter without the atlas');
};
