// Pictures of the 0.6.2 panels (not a test): node tests/tools/panels.js <name> [scale]
// The Log (Goals and More), the chart, a letter, the galley at sea and moored, the workbench and the helm,
// on a phone upright, a phone sideways and a PC, into tests/out/<name>-<size>-<panel>.png.
'use strict';
const { chromium } = require('playwright');
const H = require('../helpers');
const path = require('path');
const name = process.argv[2] || 'panels';
const scale = +process.argv[3] || 1;
const SIZES = {
  port: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true },
  land: { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true },
  pc: { viewport: { width: 1280, height: 720 } }
};
(async () => {
  const browser = await chromium.launch();
  for (const [k, o] of Object.entries(SIZES)) {
    const ctx = await browser.newContext({ ...o, deviceScaleFactor: scale });
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    p.on('console', m => m.type() === 'error' && errs.push(m.text()));
    await p.goto(H.GAME + '?aq=0');
    await p.waitForTimeout(1200);
    await H.restoredKettle(p);
    await p.evaluate(() => Object.assign(HD.S.items, { kelp: 4, driftwood: 1, scales: 6, fillet: 1 }));
    const snap = async (s, fn) => {
      await p.evaluate(fn);
      await p.waitForTimeout(400);
      await p.screenshot({ path: path.join(__dirname, '..', 'out', `${name}-${k}-${s}.png`) });
      await H.closePanels(p);
    };
    await snap('log', () => openLog());
    await snap('log-more', () => openLog('more'));
    await snap('chart', () => openMap());
    await snap('cook-moored', () => openCook());
    await snap('craft-moored', () => openCraft());
    await p.evaluate(() => { HD.S.boatX = 1500; });
    await snap('craft-sea', () => openCraft());
    console.log(k, errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok');
    await ctx.close();
  }
  await browser.close();
})();
