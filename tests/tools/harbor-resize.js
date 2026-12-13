// Isolate adaptive resolution steps without changing the art, light, clock or viewport.
// Run serially. GPU submission can finish later, so compare tile counts as well as CPU time.
const H = require('../helpers'),
  { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  try {
    for (const mode of ['main', 'midway']) {
      const p = await b.newPage({ ...H.PHONE, viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 });
      await p.goto((process.env.GAME || H.GAME) + (mode === 'main' ? '' : '?kettle=1&midway=1'));
      await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
      await H.restoredKettle(p);
      const cd = await p.context().newCDPSession(p);
      await cd.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      const test = await p.evaluate(() => {
        S.time = 540;
        S.wx = 'clear';
        S.ev = null;
        S.boatX = 470;
        camX = seaCameraX();
        B.v = 55;
        QS = 1;
        resize();
        update(0);
        let tiles = 0;
        const old = paintSeaHarborRow;
        paintSeaHarborRow = (...args) => {
          tiles++;
          return old(...args);
        };
        try {
          for (let i = 0; i < 60; i++) {
            render();
            if (spBudget === 3) break;
          }
          return [0.9, 0.8, 0.7].map(scale => {
            tiles = 0;
            const t = performance.now();
            QS = scale;
            resize();
            render();
            return { scale, tiles, ms: Math.round(performance.now() - t) };
          });
        } finally {
          paintSeaHarborRow = old;
        }
      });
      console.log(mode, JSON.stringify(test));
      await p.context().close();
    }
  } finally {
    await b.close();
  }
})();
