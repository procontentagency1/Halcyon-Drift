const { chromium } = require('playwright'),
  H = require('../helpers');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of [
      [1280, 720],
      [844, 390],
      [390, 844]
    ]) {
      const p = await browser.newPage({
        viewport: { width, height },
        deviceScaleFactor: 1,
        hasTouch: width < 1000,
        isMobile: width < 1000
      });
      await H.serveGame(p);
      p.on('pageerror', e => console.error(e));
      await p.goto(H.GAME + '?aq=0');
      await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
      await H.restoredKettle(p);
      for (const t of [750, 1116, 1320]) {
        await p.evaluate(t => {
          S.time = t;
          S.wx = 'clear';
          S.boatX = 470;
          camX = seaCameraX();
        }, t);
        await p.waitForTimeout(1100);
        await H.shot(p, (process.argv[2] || 'art') + '-' + width + '-' + t);
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
