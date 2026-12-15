'use strict';
// Local lab only. No voyage, storage or network.
const { chromium } = require('playwright'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
const out = 'tests/out/wren75/';
fs.mkdirSync(out, { recursive: true });
async function profile(mode) {
  state.time = 0;
  masks.clear();
  slots.clear();
  const start = performance.now();
  await select(mode);
  const first = performance.now() - start;
  // Time the helm alone separately from the large diagnostic canvas.
  slots.delete(true);
  masks.clear();
  const helmStart = performance.now();
  compose(small, true);
  const helmBuild = performance.now() - helmStart;
  const ctx = large.getContext('2d');
  const pixels = () => ctx.getImageData(0, 0, 1280, 800).data;
  const base = pixels(),
    edits = {};
  for (const field of ['lamp', 'shelf', 'paint', 'move', 'extra']) {
    const n = builds;
    state[field] = !state[field];
    compose(large, false);
    const data = pixels();
    if (field === 'move' && data.some((v, i) => (i % 5120 < 256 ? v !== 0 : v !== base[i - 256])))
      throw Error('translation');
    let changed = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (
        data[i] === base[i] &&
        data[i + 1] === base[i + 1] &&
        data[i + 2] === base[i + 2] &&
        data[i + 3] === base[i + 3]
      )
        continue;
      changed++;
      const x = (i / 4) % 1280,
        y = Math.floor(i / 5120);
      if (field === 'paint' && (x < 85 || x > 1195 || y < 96 || y > 738)) throw Error('paint spill');

      if (field === 'lamp' && (x < 600 || x > 1101 || y < 155 || y > 687)) throw Error('lamp spill');
      if (field === 'shelf' && (x < 470 || x > 1080 || y < 396 || y > 687)) throw Error('insert spill ' + x + ',' + y);
      if (field === 'extra' && (x < 670 || x > 1110 || y < 430)) throw Error('plant spill ' + x + ',' + y);
    }
    if (!changed || (field === 'move' && builds !== n)) throw Error(field);
    edits[field] = changed;
    state[field] = !state[field];
    compose(large, false);
    if (pixels().some((v, i) => v !== base[i])) throw Error('restore ' + field);
  }
  const before = layerBuilds;
  const rebuild = [],
    warm = [],
    dt = [];
  for (let i = 0; i < 15; i++) {
    state.lamp = !state.lamp;
    const t = performance.now();
    compose(small, true);
    rebuild.push(performance.now() - t);
  }
  state.lamp = true;
  compose(small, true);
  const n = builds;
  let prev;
  for (let i = 0; i < 61; i++) {
    const now = await new Promise(requestAnimationFrame);
    if (prev) dt.push(now - prev);
    prev = now;
    const t = performance.now();
    for (let j = 0; j < 20; j++) compose(small, true);
    warm.push((performance.now() - t) / 20);
  }
  if (layerBuilds !== before) throw Error('static repaint');
  if (builds !== n) throw Error('rebuild');
  const stats = a => [0.5, 0.95].map(q => +a.sort((a, b) => a - b)[Math.ceil(a.length * q) - 1].toFixed(3));
  return {
    maskBytes: [...masks.values()].reduce((v, m) => v + 4 * m.width * m.height, 0),
    mode,
    first,
    helmBuild,
    edits,
    rebuild: stats(rebuild),
    warm: stats(warm),
    dt: stats(dt)
  };
}
(async () => {
  const b = await chromium.launch();
  try {
    const errors = [],
      results = [];
    if (process.argv.includes('--bench')) {
      // Isolate decoded assets and collect the live JS heap after a forced GC.
      for (const mode of 'ABCDEEDCBA') {
        const p = await b.newPage({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, isMobile: true });
        await p.route('http://localhost/**', r =>
          r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() })
        );
        p.on('pageerror', e => errors.push(e.message));
        const client = await p.context().newCDPSession(p);
        await p.goto('http://localhost/index.html');
        const sample = await p.evaluate(async mode => {
          slots.clear();
          const start = performance.now();
          await select(mode);
          const built = performance.now();
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          return {
            mode,
            load: built - start,
            frame: performance.now() - start,
            external: performance
              .getEntriesByType('resource')
              .filter(e => /png|svg/.test(e.name))
              .reduce((v, e) => v + e.encodedBodySize, 0)
          };
        }, mode);
        await client.send('HeapProfiler.collectGarbage');
        sample.heap = await client.send('Runtime.getHeapUsage');
        sample.profile = await p.evaluate(profile, mode);
        results.push(sample);
        console.log(mode, sample.profile.helmBuild);
        await p.close();
      }

      assert.deepEqual(errors, []);
      fs.writeFileSync(out + 'isolated.json', JSON.stringify(results, null, 2));
      return;
    }
    for (const [width, height] of [
      [844, 390],
      [390, 844],
      [1280, 720]
    ]) {
      const p = await b.newPage({
        viewport: { width, height },
        deviceScaleFactor: 2,
        isMobile: width < 1000,
        hasTouch: width < 1000
      });
      p.on('pageerror', e => errors.push(e.message));
      await p.route('http://localhost/**', r => r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() }));
      await p.goto('http://localhost/index.html');
      for (const mode of 'ABCDE') {
        await p.selectOption('#trial', { index: 'ABCDE'.indexOf(mode) });
        await p.waitForFunction(m => state.mode === m, mode);
        for (const time of [0, 1, 2]) {
          await p.evaluate(time => {
            state.time = time;
            state.lamp = false;
            show();
            const ctx = large.getContext('2d');
            const luma = () => ctx.getImageData(884, 368, 1, 1).data[1];
            const off = luma();
            state.lamp = true;
            show();
            if (luma() <= off) throw Error('bulb intensity');
          }, time);
          await p.selectOption('#light', { index: time });
          await p.screenshot({ path: out + mode + width + '-' + time + '.png' });
          if (width === 1280) {
            const save = async suffix =>
              fs.writeFileSync(
                out + mode + suffix + '.png',
                Buffer.from(await p.evaluate(() => large.toDataURL().split(',')[1]), 'base64')
              );
            await save('-' + time);
            if (time === 2)
              for (const button of await p.locator('button').all()) {
                await button.click();
                await save(await button.innerText());
                await button.click();
              }
          }
        }
      }
      if (width === 844)
        for (const mode of 'ABCDEEDCBA') {
          const metrics = await p.evaluate(profile, mode);
          results.push(metrics);
          console.log(metrics);
        }
      await p.close();
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync(out + 'stats.json', JSON.stringify(results, null, 2));
  } finally {
    await b.close();
  }
})();
