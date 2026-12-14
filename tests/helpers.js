// Shared helpers for the browser tests. Each *.test.js file exports `async function (t)`;
// tests/run.js gives it a fresh browser and a small assertion helper `t`.
'use strict';
const path = require('path');
const fs = require('fs');

const GAME = 'https://game.test/index.html';
// Serve local files in an isolated browser origin. Historical tests can still create
// four-pot saves and funded trial voyages without a public downgrade switch.
async function serveGame(page, historical = false) {
  await page.route('https://game.test/**', route => {
    const file = new URL(route.request().url()).pathname.slice(1);
    if (file === 'lab/visual.js' || file === 'lab/noon.webp')
      return route.fulfill({ path: path.resolve(__dirname, '..', file) });
    if (/^art\/(cumulus|terraces|flowers|canopy|headlands|azure|ridges|lantern|kettle-(rooms|ends|deck|hold))\.webp$/.test(file))
      return route.fulfill({ path: path.resolve(__dirname, '..', file), contentType: 'image/webp' });
    if (!/^(index\.html|js\/[\w-]+\.js)$/.test(file)) return route.fulfill({ status: 204 });
    let body = fs.readFileSync(path.resolve(__dirname, '..', file), 'utf8');
    if (historical && file === 'js/03-legacy-data.js')
      body = body.replace('const KETTLE_RELEASED = true;', 'const KETTLE_RELEASED = false;');
    return route.fulfill({ body, contentType: file.endsWith('js') ? 'application/javascript' : 'text/html' });
  });
}
const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

const PC = { viewport: { width: 1280, height: 720 } };
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

// Open the game in a new context. `query` adds URL flags, e.g. '?aq=0' turns off adaptive quality.
// Every page error and console error is collected in page.errs; run.js fails a test that leaves any.
async function open(browser, opts = PC, query = '', historical = false) {
  const ctx = await browser.newContext(opts);
  const page = await ctx.newPage();
  page.errs = [];
  page.on('pageerror', e => page.errs.push('pageerror: ' + (e.stack || e.message)));
  page.on('console', m => { if (m.type() === 'error') page.errs.push('console: ' + m.text()); });
  await serveGame(page, historical);
  await page.goto(GAME + query);
  await page.waitForTimeout(1200);
  return page;
}

const panelOpen = page => page.evaluate(() => { const x = document.getElementById('pX'); return !!(x && x.offsetParent); });

// Close the panel (and any panel that opens right after it, like the intro letter then Marisol's scene).
async function closePanels(page, max = 12) {
  for (let i = 0; i < max; i++) {
    if (!(await panelOpen(page))) return;
    await page.evaluate(() => document.getElementById('pX').click());
    await page.waitForTimeout(120);
  }
}

// Skip the opening and hand back a fully restored Kettle (what a pre-0.4 save looks like after migration).
// Use this in tests about older systems, so they do not depend on the 0.4 opening.
async function restoredKettle(page) {
  await closePanels(page);
  await page.evaluate(() => {
    const S = HD.S; S.intro = 1; S.tutDone = 1;
    Object.assign(S.leg, { tarp: 1, clutter: [], met: 1, planted: 1, watered: 1 });
    Object.assign(S.leg.rest, { upper: 1, engine: 1, hull: 1, mast: 1 });
    S.deb = []; S.time = Math.max(S.time, 6 * 60);
    S.pip.fed = S.day; // Pip has had breakfast, so he doesn't add a 'Feed Pip' button to other tests
  });
  await page.waitForTimeout(200);
}

// Tap a point given in boat-local world units (the same numbers as DSL, CLUT and INTER in js/02 and js/03).
async function tapLocal(page, x, y) {
  const p = await page.evaluate(([x, y]) => HD.toScreen(x, y), [x, y]);
  await page.mouse.click(p.x, p.y);
}

const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '.png') });
const wait = (page, ms) => page.waitForTimeout(ms);

// Wait until `fn(arg)` is true in the page, at most `max` ms. Use it for walks and animations whose
// length varies: it is faster than a fixed wait on a quick machine and steadier on a slow one.
// A timeout is not an error here; the assertion that follows reports what went wrong.
const until = (page, fn, arg, max = 10000) =>
  page.waitForFunction(fn, arg, { timeout: max, polling: 100 }).catch(() => {});
// True in the page while a panel is open (same test as panelOpen, for use with until).
const PANEL = () => { const x = document.getElementById('pX'); return !!(x && x.offsetParent); };

// Since 0.6.2 the Logbook and Settings live behind the helm (the brass wheel at the top right).
async function helm(page, act) {
  await page.locator('#bMenu').click();
  await page.locator(`#pB [data-act=${act}]`).click();
}

module.exports = { serveGame, helm, GAME, OUT, PC, PHONE, open, panelOpen, closePanels, restoredKettle, tapLocal, shot, wait, until, PANEL };
