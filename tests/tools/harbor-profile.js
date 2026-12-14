// node tests/tools/harbor-profile.js  (run alone, outside the test suite)
// GAME=file:///.../index.html replays another revision. PROFILE=1 adds inclusive section timings.
// Frame and draw arrays are mean, median, p95 and max in ms. rAF intervals include presentation
// delays. Draw time is wall time in render(), including any synchronous canvas flush.
// ADAPTIVE=1 leaves the live quality controller enabled. DEVICES=pc or MODES=main narrows the run.
// 4x CPU throttling is a stress test, not a calibration against a specific handset.
const { chromium } = require('playwright'),
  H = require('../helpers');
const base = process.env.GAME || H.GAME;
const n = Number(process.env.FRAMES || 90);
(async () => {
  const browser = await chromium.launch();
  try {
    for (const device of (process.env.DEVICES || 'phone,pc').split(',')) {
      for (const mode of (process.env.MODES || 'main,midway').split(',')) {
        const phone = device === 'phone';
        const page = await browser.newPage(
          phone ? { ...H.PHONE, viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 } : H.PC
        );
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('console', m => {
          if (m.type() === 'error') errors.push(m.text());
        });
        const cd = await page.context().newCDPSession(page);
        const url = new URL(base);
        if (mode === 'midway') {
          url.searchParams.set('kettle', 1);
          url.searchParams.set('midway', 1);
        }
        if (!process.env.ADAPTIVE) url.searchParams.set('aq', 0);
        if (url.origin === new URL(H.GAME).origin) await H.serveGame(page);
        await page.goto(url.href);
        await page.waitForFunction(() => window.HD && !document.querySelector('#loading'));
        await H.restoredKettle(page);
        await page.evaluate(() => {
          S.time = 540;
          S.wx = 'clear';
          S.ev = null;
          S.boatX = 360;
          camX = seaCameraX();
          B.v = 40;
          talkT = 999;
          talk.id = null;
          if (scene !== 'sea' || paused) throw Error('Not sailing');
        });
        await page.keyboard.down('d');
        if (phone) await cd.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        if (process.env.PROFILE)
          await page.evaluate(() => {
            window.probe = {};
            const measure = (target, key, label) => {
              const original = target[key];
              const counter = (probe[label] = { calls: 0, total: 0, max: 0 });
              target[key] = function (...args) {
                const start = performance.now();
                const value = original.apply(this, args);
                const ms = performance.now() - start;
                counter.calls++;
                counter.total += ms;
                counter.max = Math.max(ms, counter.max);
                return value;
              };
            };
            for (const name of [
              'update',
              'hud',
              'renderSea',
              'paintNear',
              'drawHarbor',
              'paintSeaHarborRow',
              'drawBoat',
              'drawIslands'
            ])
              measure(window, name, name);
            measure(rc, 'drawImage', 'mirror copies');
            measure(wc, 'drawImage', 'ripple strips');
          });
        const result = await page.evaluate(async n => {
          const next = () => new Promise(requestAnimationFrame);
          for (let i = 0; i < 24; i++) await next();
          const times = [],
            work = [];
          const draw = render;
          render = function () {
            const a = performance.now();
            draw();
            work.push(performance.now() - a);
          };
          let last = await next();
          work.length = 0;
          for (const counter of Object.values(window.probe || {}))
            Object.assign(counter, { calls: 0, total: 0, max: 0 });
          for (let i = 0; i < n; i++) {
            S.boatX = 350 + (240 * i) / n;
            camX = seaCameraX();
            S.time = 540 + (6 * i) / n;
            const now = await next();
            times.push(now - last);
            last = now;
          }
          render = draw;
          function stats(arr) {
            arr.sort((a, b) => a - b);
            return [
              arr.reduce((s, v) => s + v, 0) / arr.length,
              arr[Math.floor(0.5 * arr.length)],
              arr[Math.floor(0.95 * arr.length)],
              arr.at(-1)
            ].map(x => +x.toFixed(1));
          }
          if (scene !== 'sea' || paused || !B.v) throw Error('Interrupted crossing');
          for (const counter of Object.values(window.probe || {})) {
            counter.total = +counter.total.toFixed(1);
            counter.max = +counter.max.toFixed(1);
          }
          return {
            n,
            QS,
            frame: stats(times),
            draw: stats(work),
            over33: times.filter(t => t > 33.5).length,
            canvas: [cv.width, cv.height],
            probe: window.probe
          };
        }, n);
        console.log(device, mode, JSON.stringify(result));
        if (errors.length) throw Error(errors[0]);
        await page.context().close();
      }
    }
  } finally {
    await browser.close();
  }
})();
