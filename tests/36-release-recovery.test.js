// Rehearse the release flag in a disposable context without changing the public default.
const fs = require('node:fs'),
  path = require('node:path');
module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  const raw = await p.evaluate(() => {
    S.coins = 812;
    S.gd.pots[1] = { st: 'crop', crop: 'radish', age: 2, wat: 1 };
    S.gd.raft[3] = { st: 'crop', crop: 'radish', age: 1, wat: 1 };
    S.leg.pend = 'coil';
    const raw = JSON.stringify(S);
    importingSave = true;
    return raw;
  });
  await p.route('https://release.test/**', r => {
    const file = new URL(r.request().url()).pathname.slice(1);
    if (!/^(index\.html|js\/[\w-]+\.js)$/.test(file)) return r.fulfill({ status: 204 });
    const body = fs
      .readFileSync(path.resolve(__dirname, '..', file), 'utf8')
      .replace('const KETTLE_RELEASED = false;', 'const KETTLE_RELEASED = true;');
    return r.fulfill({ body, contentType: file.endsWith('js') ? 'application/javascript' : 'text/html' });
  });
  await p.addInitScript(raw => {
    if (location.host !== 'release.test') return;
    if (!localStorage.getItem('seeded')) {
      for (const suffix of ['', ':2', ':3']) localStorage.setItem('halcyon-drift-alpha-1' + suffix, raw);
      localStorage.setItem('seeded', '1');
    }
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key.endsWith(':2:before-kettle') || key === 'halcyon-drift-alpha-1:3')
        throw new DOMException('Full', 'QuotaExceededError');
      return set.call(this, key, value);
    };
  }, raw);
  const boot = async () => {
    await p.goto('https://release.test/index.html?kettle=1&midway=1');
    await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
    await H.closePanels(p);
  };
  await boot();
  t.eq(
    await p.evaluate(() => [
      KEY,
      midway,
      S.coins,
      S.gd.pots.length,
      S.gd.pots[1].age,
      S.gd.raft[3].wat,
      S.kettle.raft,
      S.kettle.nights,
      !!readSaveCode(exportSaveCode())
    ]),
    ['halcyon-drift-alpha-1', false, 812, 6, 2, 1, 'moored', 1, true],
    'release preserves plants and pending work'
  );
  t.ok(
    await p.evaluate(
      raw => previousVoyage() === raw && JSON.parse(localStorage.getItem(KEY)).gd.pots.length === 6,
      raw
    ),
    'exact original before converted write'
  );
  await p.evaluate(() => {
    S.coins = 17;
    save();
  });
  await boot();
  t.eq(await p.evaluate(() => S.coins), 17, 'reload never reapplies old balance');
  await p.locator('#bCabin').tap();
  await p.waitForFunction(() => HD.scene === 'aboard');
  await p.evaluate(() => {
    HD.setCalm(true);
    kettle.visit(0);
    kettle.tick(14);
  });
  await p.waitForFunction(() => AU.song === 'cabin');
  t.eq(await p.evaluate(() => kettle.view().inside), 0, 'cabin music');
  await p.evaluate(() => {
    S.leg.rest.hull = S.leg.rest.pump = 1;
    kettle.sync();
    kettle.visit(6);
    kettle.tick(14);
  });
  await p.waitForFunction(() => AU.song === 'hold');
  t.eq(await p.evaluate(() => kettle.view().inside), 6, 'underwater music');
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1280, 720]
  ]) {
    await p.setViewportSize({ width, height });
    await H.shot(p, 'recovery-hold-' + width);
  }
  await H.helm(p, 'settings');
  await p.locator('[data-original]').tap();
  t.ok(
    await p.evaluate(() => readSaveCode(document.querySelector('#save-code').value)?.coins === 812),
    'recover original HD1'
  );
  for (const slot of [2, 3]) {
    await p.evaluate(n => localStorage.setItem(VOY_KEY, String(n)), slot);
    await boot();
    t.ok(
      await p.evaluate(raw => {
        S.coins = 55;
        save();
        return (
          !!saveProblem &&
          previousVoyage() === raw &&
          localStorage.getItem(KEY) === raw &&
          readSaveCode(exportSaveCode()).coins === 55
        );
      }, raw),
      'quota failure keeps source in slot ' + slot
    );
  }
  await p.evaluate(() => {
    localStorage.setItem(VOY_KEY, '1');
    localStorage.setItem(voyKey(1), '{broken');
  });
  await p.reload();
  await p.waitForSelector('[data-recover]');
  t.ok(
    await p.evaluate(() => {
      save();
      return unreadableVoyage && localStorage.getItem(KEY) === '{broken';
    }),
    'never overwrite unreadable data'
  );
};
