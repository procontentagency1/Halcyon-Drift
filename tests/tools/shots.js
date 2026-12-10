// Before/after pictures of the HUD (not a test): node tests/tools/shots.js <name> [scale]
// Takes the restored Kettle at the harbor on a phone upright, a phone sideways and a PC,
// plus the open helm and a toast, into tests/out/<name>-*.png. Scale 2 for the owner, 1 for own checks.
'use strict';
const { chromium } = require('playwright');
const H = require('../helpers');
const path = require('path');
const name = process.argv[2] || 'hud';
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
    await p.goto('file://' + path.resolve(__dirname, '../../index.html') + '?aq=0');
    await p.waitForTimeout(1200);
    await H.restoredKettle(p);
    await p.evaluate(() => { HD.S.time = 17 * 60; HD.S.fuel = 18; });
    await p.waitForTimeout(400);
    const out = s => path.join(__dirname, '..', 'out', `${name}-${k}-${s}.png`);
    await p.screenshot({ path: out('main') });
    await p.evaluate(() => toast('Marisol gave you 10 bubble radish seeds and Grandpa’s old scraper.'));
    await p.waitForTimeout(400);
    await p.screenshot({ path: out('toast') });
    await p.waitForTimeout(3500);
    await p.click('#bMenu');
    await p.waitForTimeout(300);
    await p.screenshot({ path: out('helm') });
    console.log(k, errs.length ? 'ERRORS: ' + errs.join(' | ') : 'ok');
    await ctx.close();
  }
  await browser.close();
})();
