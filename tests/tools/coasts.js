// Take one matched mobile view at each stop without touching personal voyage data.
const { chromium } = require('playwright'),
  H = require('../helpers');
(async () => {
  const b = await chromium.launch();
  try {
    const p = await H.open(b, { ...H.PHONE, viewport: { width: 844, height: 390 }, deviceScaleFactor: 1 }, '?aq=0');
    await H.restoredKettle(p);
    const stops = await p.evaluate(() => SEA_STOPS);
    for (const { id, x } of stops) {
      await p.evaluate(x => {
        S.time = 750;
        S.wx = 'clear';
        S.boatX = x;
        S.picked = W.pick.filter(pick => Math.abs(pick.x - x) < 180).map(pick => pick.i);
        B.v = 0;
        camX = seaCameraX();
        talk.id = null;
        talkT = 999;
      }, x);
      await H.wait(p, 1050);
      const note = p.getByRole('button', { name: 'Keep it', exact: true });
      if (await note.isVisible()) {
        await note.click();
        await H.wait(p, 400);
      }
      await H.shot(p, 'route-' + id);
    }
    if (p.errs.length) throw Error(p.errs.join(' '));
  } finally {
    await b.close();
  }
})();
