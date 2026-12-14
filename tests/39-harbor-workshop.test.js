const path = require('path');
module.exports = async (t, H) => {
  const p = await t.browser.newPage(H.PHONE);
  const errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await H.serveGame(p);
  for (const file of ['harbor.html', 'harbor.js']) {
    await p.route('https://game.test/lab/' + file, route =>
      route.fulfill({ path: path.resolve(__dirname, '../lab', file) })
    );
  }
  await p.goto('https://game.test/lab/harbor.html');
  const ids = await p.evaluate(() => {
    const kit = document.querySelector('#kit');
    const ids = [];
    for (const option of kit.options) {
      kit.value = option.value;
      kit.dispatchEvent(new Event('change'));
      for (const time of [750, 1116, 1320]) {
        const input = document.querySelector('#time');
        input.value = String(time);
        input.dispatchEvent(new Event('input'));
      }
      ids.push(JSON.parse(document.querySelector('#record').textContent).id);
    }
    return ids;
  });
  t.eq(new Set(ids).size, 7, 'preview seven distinct templates in three lights');
  await p.selectOption('#kit', '1');
  await p.uncheck('#pots');
  const download = p.waitForEvent('download', { timeout: 5000 });
  await p.click('#export');
  const file = await download;
  const data = JSON.parse(require('fs').readFileSync(await file.path(), 'utf8'));
  t.ok(data.id === 'marisol' && !data.planters && data.tank, 'export changes only the draft');
  t.ok(
    await p.evaluate(() => HARBOR_PACK.buildings[1].planters.length === 2 && localStorage.length === 0),
    'source kit and saves untouched'
  );
  t.eq(errors, [], 'no workshop errors');
  await p.close();
};
