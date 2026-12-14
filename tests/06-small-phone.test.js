// Bugs found on a real phone (landscape, inside the Claude app, so the game view is small):
//  1. The net on the deck sat under the action button, and walking to the end of the deck did not count
//     as being next to it, so the cabin could not be finished.
//  2. When auto quality changed the resolution, the canvas was resized after drawing, so one empty (black)
//     frame flashed: the screen flickered, most often in the cabin.
const SMALL = { viewport: { width: 560, height: 283 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };

// After every animation frame, count frames that leave the canvas empty (black in the middle).
const WATCH = `(() => { const raf = window.requestAnimationFrame.bind(window); window.__blank = 0; window.__slow = false;
  window.requestAnimationFrame = cb => raf(t => { cb(t);
    if (window.__slow) { const e = performance.now() + 45; while (performance.now() < e); }   // pretend to be a slow phone
    const c = document.getElementById('cv'); if (c && c.width) { const d = c.getContext('2d').getImageData(c.width >> 1, c.height >> 1, 1, 1).data; if (d[0] + d[1] + d[2] === 0) window.__blank++; } }); })();`;

module.exports = async (t, H) => {
  // 1. the net
  const p = await t.open(SMALL);
  await H.closePanels(p);
  await p.evaluate(() => { HD.S.leg.tarp = 1; HD.S.leg.clutter = [4]; HD.enterCabin(); });
  await H.wait(p, 1600);
  const s = await p.evaluate(() => HD.toScreen(HD.CLUT[4].x, -31));
  t.eq(await p.evaluate(([x, y]) => document.elementFromPoint(x, y).id, [s.x, s.y]), 'cv', 'the net is not under a button');
  await p.evaluate(() => { HD.I.r = 1; }); await H.wait(p, 5000); await p.evaluate(() => { HD.I.r = 0; }); await H.wait(p, 300);
  t.eq(await p.textContent('#bAct'), 'Clear', 'walking to the end of the deck: the action button offers Clear');
  await p.evaluate(() => { HD.CH.x = -60; }); await H.wait(p, 200);
  await p.touchscreen.tap(s.x, s.y); await H.until(p, () => !HD.S.leg.clutter.length);
  t.eq(await p.evaluate(() => HD.S.leg.clutter), [], 'tapping the net walks there and clears it');
  await H.shot(p, 'small-phone-cabin');

  // 2. no empty frame when auto quality steps down
  const ctx = await t.browser.newContext({ viewport: { width: 800, height: 400 } });
  await ctx.addInitScript(WATCH);
  const q = await ctx.newPage(); q.errs = []; q.on('pageerror', e => q.errs.push(e.message));
  await H.serveGame(q, true);
  await q.goto(H.GAME); await H.wait(q, 1200); await H.closePanels(q);
  await q.evaluate(() => { HD.S.leg.tarp = 1; HD.S.leg.clutter = []; HD.enterCabin(); });
  await H.wait(q, 1500);
  await q.evaluate(() => { window.__blank = 0; window.__slow = true; });
  await H.wait(q, 9000);
  const r = await q.evaluate(() => ({ QS: HD.QS, blank: window.__blank }));
  t.ok(r.QS < 1, `a slow device lowers the resolution (now ${r.QS})`);
  t.eq(r.blank, 0, 'no empty frames while it does (no flicker)');
  t.ok(q.errs.length === 0, 'no page errors');
  await ctx.close();
};
