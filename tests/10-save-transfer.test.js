// Play the save transfer through the Menu in separate browser contexts.
const KEY = 'halcyon-drift-alpha-1';

function codeFor(data, prefix = 'HD1:') {
  return prefix + Buffer.from(JSON.stringify(data), 'utf8').toString('base64');
}

async function openTransfer(page, name) {
  await require('./helpers').helm(page, 'settings');
  await page.getByRole('button', { name, exact: true }).click();
  return page.getByRole('textbox', { name: 'Save code' });
}

module.exports = async (t, H) => {
  const source = await t.open(H.PC);
  await H.restoredKettle(source);
  await H.helm(source, 'settings');
  const expected = await source.evaluate(() => {
    const s = HD.S;
    Object.assign(s, { day: 17, coins: 812, hull: 90, time: 830 });
    lastCoinsT = s.coins;
    s.fr.marisol.p = 135;
    s.sk.fishing = 340;
    s.td.best = 'Ama’s Daughter, 54 cm ★★';
    s.gd.pots[0] = { st: 'crop', crop: 'radish', age: 1, wat: 1, g: 0, m: 0 };
    s.pip.find = 'shell';
    s.wx = 'fog';
    s.ev = { id: 'bottle', day: 17, x: 900, stage: 'clue', passenger: false };
    s.mail.inbox.push({ id: 'wren-1', day: 17, read: true });
    s.hold.push({ id: 'glassfin', size: 23, stars: 2 });
    return JSON.parse(JSON.stringify(s));
  });
  await source.getByRole('button', { name: 'Export save', exact: true }).click();
  const sourceField = source.getByRole('textbox', { name: 'Save code' });
  const code = await sourceField.inputValue();
  t.ok(code.startsWith('HD1:'), 'export has a versioned code');
  t.eq(JSON.parse(Buffer.from(code.slice(4), 'base64').toString()), expected, 'export captures live progress and UTF-8 text');
  await H.shot(source, 'save-export-pc');
  await source.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async text => { window.copiedSaveCode = text; } }
    });
  });
  await source.getByRole('button', { name: 'Copy code' }).click();
  t.eq(await source.evaluate(() => window.copiedSaveCode === document.querySelector('#save-code').value), true,
    'copy sends the full code to the clipboard');
  t.eq(await source.getByRole('status').textContent(), 'Save code copied.', 'copy confirms success');
  await source.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('Denied')) } });
  });
  await source.getByRole('button', { name: 'Copy code' }).click();
  t.ok((await source.getByRole('status').textContent()).includes('Code selected'), 'manual copy works when the clipboard is denied');
  t.eq(await sourceField.evaluate(field => [field.selectionStart, field.selectionEnd]), [0, code.length], 'fallback selects the full code');

  const target = await t.open(H.PHONE);
  await H.restoredKettle(target);
  await target.evaluate(() => { HD.S.coins = 123; HD.save(); });
  const targetField = await openTransfer(target, 'Import save');
  const review = target.getByRole('button', { name: 'Review import' });
  const status = target.getByRole('status');
  const savedCoins = () => target.evaluate(key => JSON.parse(localStorage.getItem(key)).coins, KEY);
  await H.shot(target, 'save-import-phone-portrait');
  for (const [bad, name] of [
    ['HD1:!', 'broken base64'],
    ['  HD1:eA==  ', 'broken JSON'],
    [codeFor(expected, 'HD2:'), 'unknown code version'],
    [codeFor({ ...expected, v: 2 }), 'unknown save version'],
    [codeFor({ v: 1, day: 17 }), 'incomplete save'],
    [codeFor({ ...expected, gd: { ...expected.gd, pots: [null] } }), 'invalid garden']
  ]) {
    await targetField.fill(bad);
    await review.click();
    t.ok((await status.textContent()).includes('invalid'), `${name} is rejected`);
  }
  t.eq(await savedCoins(), 123, 'invalid codes leave the stored voyage alone');

  await targetField.fill(` \n${code}\n `);
  await review.click();
  const replace = target.getByRole('button', { name: 'Replace save', exact: true });
  t.ok((await target.locator('#pB').textContent()).includes('day 17 · 812 coins'), 'confirmation identifies the incoming voyage');
  await target.getByRole('button', { name: 'Cancel', exact: true }).click();
  t.eq((await targetField.inputValue()).trim(), code, 'cancel returns to the paste field');
  t.eq(await savedCoins(), 123, 'cancel leaves the stored voyage alone');

  await review.click();
  await target.evaluate(key => {
    const setItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key) throw new DOMException('Storage is full', 'QuotaExceededError');
      return setItem.call(this, name, value);
    };
    window.restoreStorage = () => { Storage.prototype.setItem = setItem; };
  }, KEY);
  await replace.click();
  t.ok((await status.textContent()).includes('could not save'), 'storage failure gives feedback without leaving the panel');
  t.eq(await savedCoins(), 123, 'storage failure leaves the stored voyage alone');
  await target.evaluate(() => window.restoreStorage());

  // An artifact host may offer the same stale snapshot on every reload.
  await target.addInitScript(() => {
    window.claude = { hot: { ready: start => {
      window.dispatchEvent(new Event('test-before-load'));
      start(window.freshTestSnapshot || { v: 1, day: 2, coins: 10, intro: 1 });
    } } };
    window.addEventListener('test-before-load', () => save());
  });
  await Promise.all([target.waitForEvent('domcontentloaded'), replace.click()]);
  await target.waitForFunction(() => HD.S.coins === 812);
  const progress = () => target.evaluate(() => {
    const { day, coins, boatX, hull, fr, sk, gd, pip, td, hold, wx, ev, mail } = HD.S;
    return { day, coins, boatX, hull, fr, sk, gd, pip, td, hold, wx, ev, mail };
  });
  const { day, coins, boatX, hull, fr, sk, gd, pip, td, hold, wx, ev, mail } = expected;
  const expectedProgress = { day, coins, boatX, hull, fr, sk, gd, pip, td, hold, wx, ev, mail };
  t.eq(await progress(), expectedProgress, 'transfer across contexts keeps voyage progress over a stale snapshot');
  t.eq(await savedCoins(), 812, 'the local save is updated');
  await target.reload();
  await target.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await progress(), expectedProgress, 'imported voyage survives a second stale snapshot');
  const local = await target.evaluate(key => JSON.parse(localStorage.getItem(key)), KEY);
  t.ok(!!local.importId, 'the imported voyage identity survives the second reload');
  await target.addInitScript(snapshot => { window.freshTestSnapshot = snapshot; }, { ...local, coins: 913 });
  await target.reload();
  await target.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await target.evaluate(() => HD.S.coins), 913, 'a fresh snapshot of the imported voyage can keep newer progress');

  const landscape = await t.open({ viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true });
  await H.restoredKettle(landscape);
  const oldField = await openTransfer(landscape, 'Import save');
  for (const key of ['leg', 'gd', 'seeds', 'deb', 'news', 'fr', 'pace', 'pip', 'wx', 'ev', 'mail']) delete expected[key];
  delete expected.upg.scraper;
  expected.hearts = 8;
  await oldField.fill(codeFor(expected));
  await landscape.getByRole('button', { name: 'Review import' }).click();
  await H.shot(landscape, 'save-confirm-phone-landscape');
  await Promise.all([landscape.waitForEvent('domcontentloaded'), landscape.getByRole('button', { name: 'Replace save', exact: true }).click()]);
  await landscape.waitForFunction(() => HD.S.day === 17 && !document.querySelector('#loading'));
  const migrated = await landscape.evaluate(() => ({
    coins: HD.S.coins, hull: HD.S.hull, seeds: HD.S.seeds.radish, tarp: HD.S.leg.tarp, hearts: HD.hrt('marisol'), weather: HD.S.wx, event: HD.S.ev, mail: HD.S.mail.inbox
  }));
  t.eq(migrated, { coins: 812, hull: 90, seeds: 10, tarp: 1, hearts: 4, weather: 'clear', event: null, mail: [] }, 'a pre-0.4 save imports through the existing migrations');
};
