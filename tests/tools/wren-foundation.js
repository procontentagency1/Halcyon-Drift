'use strict';
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage();
    await p.route('http://localhost/**', r => r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() }));
    await p.goto('http://localhost/cabin.html');
    const projection = await p.evaluate(() => {
      const low = { id: 2, type: 4, x: -57, y: -28, f: 0 };
      const high = { id: 0, type: 2, x: -57, y: -118, f: 1 };
      const extra = { id: 4, type: 5, x: 153, y: -118, f: 1 };
      const hold = { id: 6, type: 7, x: -57, y: 84, f: -1 };
      const slots = Object.freeze([low, high, extra, hold].map(s => Object.freeze(s)));
      const base = coastalAssembly(slots);
      const moved = coastalAssembly(slots.map(s => ({ ...s, type: s === high ? 4 : s === low ? 2 : s.type })));
      const grow = coastalAssembly([...slots, { ...high, f: 2, y: -208, id: 9, type: 6 }]);
      return { base, moved, grow, removed: coastalAssembly([low, hold]), absent: coastalAssembly([high, extra]) };
    });
    assert.deepEqual(
      projection.base.rooms.map(r => r.exposed),
      [false, true, true]
    );
    assert.deepEqual(projection.base.stack, projection.moved.stack);
    assert.deepEqual(projection.absent.stack, projection.moved.stack);
    assert.equal(projection.grow.stack.y, projection.base.stack.y - 90);
    assert.equal(projection.removed.rooms[0].exposed, true);
    assert.equal(projection.grow.rooms[1].exposed, false);
    const layers = await p.evaluate(() => {
      const result = {};
      for (const name of ['stack', 'exposed', 'covered']) {
        Object.assign(elevation, {
          room: name !== 'stack',
          infrastructure: name === 'stack',
          exposed: name !== 'covered',
          isolate: true
        });
        elevation.apply({}, true);
        const ctx = large.getContext('2d');
        result[name] = [
          [730, 155, 60, 60],
          [550, 405, 100, 100],
          [300, 670, 380, 180]
        ].map(r => {
          const pixels = ctx.getImageData(...r).data;
          return pixels.reduce((h, v) => Math.imul(h ^ v, 16777619), 0);
        });
      }
      Object.assign(elevation, { room: true, infrastructure: true, exposed: true, isolate: false });
      elevation.apply();
      return result;
    });
    assert.notEqual(layers.stack[0], 0);
    assert.equal(layers.stack[2], 0);
    assert.equal(layers.exposed[0], 0);
    assert.notEqual(layers.exposed[1], 0);
    assert.equal(layers.covered[1], 0);
    assert.notEqual(layers.covered[2], 0);
    assert.equal(layers.exposed[2], layers.covered[2]);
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
    const shadows = await p.evaluate(() => {
      const pixels = light => {
        elevation.apply({ light });
        const ctx = large.getContext('2d');
        return [
          [741, 650],
          [734, 630],
          [934, 782],
          [648, 911],
          [198, 803]
        ].map(([x, y]) => Array.from(ctx.getImageData(x, y, 1, 1).data).join());
      };
      return [pixels({}), ...['cast', 'contact', 'occlusion', 'bounce'].map(role => pixels({ [role]: 0 }))];
    });
    for (let i = 0; i < 4; i++) {
      assert.notEqual(shadows[0][i], shadows[i + 1][i], 'missing light change ' + i);
      assert.equal(shadows[0][4], shadows[i + 1][4]);
    }
    const proof = await p.evaluate(() => {
      elevation.time = 2;
      elevation.apply();
      const ctx = large.getContext('2d');
      function capture() {
        return [
          [700, 720, 43, 64],
          [520, 735, 100, 100],
          [530, 645, 95, 76]
        ].map(r => ctx.getImageData(...r).data.reduce((h, v) => Math.imul(h ^ v, 16777619), 1));
      }
      const result = [];
      for (const lod of [false, true]) {
        for (const time of [0, 1, 2]) {
          const start = elevation.stats();
          Object.assign(elevation, { time, lamp: true, shelf: false, layout: null });
          const t = performance.now();
          elevation.apply({}, lod);
          const build = performance.now() - t;
          const initial = elevation.stats(),
            lit = capture();
          elevation.lamp = false;
          elevation.apply({}, lod);
          const off = capture();
          elevation.layout = { pendant: { x: -86, y: 6, scale: 100 } };
          elevation.lamp = true;
          elevation.apply({}, lod);
          const moved = capture();
          elevation.layout.pendant.hidden = true;
          elevation.apply({}, lod);
          const hidden = capture();
          elevation.lamp = false;
          elevation.apply({}, lod);
          const hiddenOff = capture();
          const final = elevation.stats();
          elevation.layout = null;
          elevation.shelf = true;
          elevation.apply({}, lod);
          const swap = elevation.stats();
          const ms = [];
          for (let i = 0; i < 12; i++) {
            const begin = performance.now();
            elevation.lamp = !elevation.lamp;
            elevation.apply({}, lod);
            ms.push(performance.now() - begin);
          }
          ms.sort((a, b) => a - b);
          result.push({
            lod,
            time,
            build,
            warm: ms[6],
            start,
            initial,
            final,
            swap,
            lit,
            off,
            moved,
            hidden,
            hiddenOff
          });
        }
      }
      return result;
    });
    for (const r of proof) {
      assert.equal(r.lit[0], r.off[0]);
      assert.notEqual(r.lit[1], r.off[1]);
      assert.notEqual(r.lit[2], r.moved[2]);
      assert.deepEqual(r.hidden, r.hiddenOff);
      assert.deepEqual(r.initial, r.final);
      assert.equal(r.swap.shellBuilds, r.final.shellBuilds);
      assert.equal(r.swap.layerBuilds, r.final.layerBuilds + 1);
      assert.equal(r.initial.shellBuilds, r.start.shellBuilds + 1);
      assert.equal(r.initial.layerBuilds, r.start.layerBuilds + 2);
      console.log(r.lod, r.time, r.build, r.warm);
    }
    // Keep readbacks and PNG export out of the frame interval measurement.
    const out = 'tests/out/wren-foundation/';
    fs.mkdirSync(out, { recursive: true });
    for (const lod of [false, true]) {
      const frameStats = await p.evaluate(async small => {
        Object.assign(elevation, { time: 0, lamp: true, layout: null, shelf: false });
        elevation.apply({}, small);
        const tick = () => new Promise(resolve => requestAnimationFrame(resolve));
        const intervals = [];
        let last = await tick();
        for (let i = 0; i < 30; i++) {
          elevation.lamp = !elevation.lamp;
          elevation.apply({}, small);
          const current = await tick();
          intervals.push(current - last);
          last = current;
        }
        intervals.sort((a, b) => a - b);
        return { p50: intervals[14], p95: intervals[28] };
      }, lod);
      console.log(lod ? 'helm' : 'close', frameStats);
      for (const time of [0, 1, 2])
        for (const lamp of [false, true]) {
          const data = await p.evaluate(
            ([time, lamp, small]) => {
              Object.assign(elevation, { time, lamp });
              elevation.apply({}, small);
              return large.toDataURL().split(',')[1];
            },
            [time, lamp, lod]
          );
          fs.writeFileSync(
            out + [lod ? 'helm' : 'close', time, lamp ? 'on' : 'off'].join('-') + '.png',
            Buffer.from(data, 'base64')
          );
        }
    }
    console.log('Foundation passed');
  } finally {
    await b.close();
  }
})();
