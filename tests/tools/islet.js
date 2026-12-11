// Before/after pictures of Gullrest Islet (not a test):
// node tests/tools/islet.js <name> [scale] [place] [hour]
// Stands the player at a place (default shop) at an hour (default 16.5) on a phone upright,
// a phone sideways and a PC, into tests/out/<name>-<size>.png. Scale 2 for the owner, 1 for own checks.
'use strict';
const { chromium } = require('playwright');
const H = require('../helpers');
const path = require('path');
const name = process.argv[2] || 'shore';
const scale = +process.argv[3] || 1;
const place = process.argv[4] || '200';
const hour = +(process.argv[5] || 16.5);
const SIZES = {
  port: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  land: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true },
  pc: { viewport: { width: 1280, height: 720 } }
};
(async () => {
  const browser = await chromium.launch();
  for (const [size, options] of Object.entries(SIZES)) {
    const context = await browser.newContext({ ...options, deviceScaleFactor: scale });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => m.type() === 'error' && errors.push(m.text()));
    await page.goto('file://' + path.resolve(__dirname, '../../index.html') + '?aq=0');
    await page.waitForTimeout(1200);
    await H.restoredKettle(page);
    await page.evaluate(([place, hour]) => {
      Object.assign(S, { boatX: ISLET.x, time: Math.round(hour * 60), wx: 'clear', stamina: 20 });
      B.v = 0;
      S.shore = { berth: 'islet', floor: 'promenade', x: +place };
      S.islet.rocks.rock2 = { day: S.day, left: 2 };
      S.islet.snags.snag1 = { day: S.day, left: 2 };
      startShore();
    }, [place, hour]);
    await page.waitForTimeout(900);
    await page.screenshot({ path: path.join(__dirname, '..', 'out', `${name}-${size}.png`) });
    console.log(size, errors.length ? 'ERRORS: ' + errors.join(' | ') : 'ok');
    await context.close();
  }
  await browser.close();
})();
