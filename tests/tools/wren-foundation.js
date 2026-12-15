'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.route('http://localhost/**', r => r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() }));
    await p.goto('http://localhost/cabin.html');
    const sample = (preset = {}, small = false) =>
      p.evaluate(
        ([preset, small]) => {
          elevation.apply(preset, small);
          return [
            [650, 125, 180, 146],
            [440, 360, 120, 75],
            [30, 30, 100, 100],
            [250, 640, 15, 200],
            [510, 898, 150, 11],
            [770, 690, 12, 255]
          ].map(([x, y, w, h]) =>
            large
              .getContext('2d')
              .getImageData(x, y, w, h)
              .data.reduce((h, n) => Math.imul(h ^ n, 16777619), 1)
          );
        },
        [preset, small]
      );
    for (const small of [false, true]) {
      const base = await sample({}, small);
      const preset = { global: { width: 2, ink: '#245367' } };
      const both = await sample(preset, small);
      assert.notEqual(base[0], both[0]);
      assert.notEqual(base[1], both[1]);
      assert.equal(base[2], both[2]);
      preset.materials = { tile: { width: 1, ink: '#392f2c' } };
      assert.equal((await sample(preset, small))[1], base[1]);
      preset.objects = { stack: { width: 1, ink: '#392f2c' } };
      assert.deepEqual((await sample(preset, small)).slice(0, 3), base.slice(0, 3));
      const oak = { materials: { oak: { oak: '#398382' } } };
      const changed = await sample(oak, small);
      for (const i of [3, 4, 5]) assert.notEqual(changed[i], base[i]);
      oak.objects = { door: { oak: '#ae7043' } };
      assert.deepEqual(await sample(oak, small), [...changed.slice(0, 5), base[5]]);
      const flat = await sample({ materials: { oak: { intensity: 0 } } }, small);
      assert.deepEqual(flat, await sample({ materials: { oak: { density: 0 } } }, small));
      assert.equal(flat[2], base[2]);
      if (!small) assert.notEqual(flat[5], base[5]);
      assert.deepEqual(await sample({}, small), base);
    }
    console.log('Foundation passed');
  } finally {
    await b.close();
  }
})();
