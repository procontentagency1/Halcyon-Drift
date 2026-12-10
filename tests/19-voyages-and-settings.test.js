// 0.6.2 Settings and voyages: an old save becomes Voyage 1; start, load, switch and delete voyages
// through the Settings sheet; text size, Relaxed fishing and Reduce motion survive a reload.
const KEY = 'halcyon-drift-alpha-1';

module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  // an old save, written before voyages existed
  await p.evaluate(key => {
    const o = JSON.parse(JSON.stringify(HD.S));
    Object.assign(o, { day: 9, coins: 900, intro: 1, tutDone: 1 });
    localStorage.setItem(key, JSON.stringify(o));
    localStorage.removeItem('halcyon-drift-voyage');
    Storage.prototype.setItem = () => {}; // the reload's own save must not overwrite the old save
  }, KEY);
  await p.reload(); await p.waitForFunction(() => !document.querySelector('#loading'));
  await H.closePanels(p);
  t.eq(await p.evaluate(() => [HD.S.day, HD.S.coins]), [9, 900], 'an old save loads unchanged');
  await H.helm(p, 'settings');
  t.eq(await p.textContent('#pT'), 'Settings', 'the helm opens Settings');
  t.ok((await p.textContent('#voy-1')).includes('Spring 9 · 900 coins'), 'it is Voyage 1, with its day and coins');
  t.ok((await p.textContent('#voy-1')).includes('Playing'), 'Voyage 1 is the one being played');
  t.eq(await p.locator('#voy-2 [data-voy=new]').count(), 1, 'Voyage 2 is empty and offers a new voyage');
  t.ok((await p.textContent('#pB')).includes('up to three voyages'), 'a tip says three voyages fit');
  await H.shot(p, 'voyages-settings-phone');

  // a new voyage asks first, then starts the opening in its own slot
  await p.locator('#voy-2 [data-voy=new]').click();
  t.eq(await p.textContent('#voy-2 [data-voy=new]'), 'Tap again to set sail', 'a new voyage asks first');
  await Promise.all([p.waitForEvent('load'), p.locator('#voy-2 [data-voy=new]').click()]);
  await p.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await p.evaluate(() => [localStorage.getItem('halcyon-drift-voyage'), HD.S.day, HD.S.intro]), ['2', 1, 0], 'Voyage 2 starts fresh with the opening');
  t.eq(await p.textContent('#pT'), 'A letter from Grandpa Wren', 'Grandpa’s letter opens the new voyage');
  await H.closePanels(p);
  await p.evaluate(() => { HD.S.coins = 77; HD.save(); });
  t.eq(await p.evaluate(key => JSON.parse(localStorage.getItem(key)).day, KEY), 9, 'Voyage 1 is untouched');
  t.eq(await p.evaluate(key => JSON.parse(localStorage.getItem(key + ':2')).coins, KEY), 77, 'Voyage 2 saves to its own key');

  // load Voyage 1 again
  await H.helm(p, 'settings');
  t.ok((await p.textContent('#voy-2')).includes('77 coins'), 'Settings show Voyage 2 as it is now');
  await Promise.all([p.waitForEvent('load'), p.locator('#voy-1 [data-voy=load]').click()]);
  await p.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await p.evaluate(() => [localStorage.getItem('halcyon-drift-voyage'), HD.S.day, HD.S.coins]), ['1', 9, 900], 'loading Voyage 1 brings back its progress');

  // export acts on the voyage being played
  await H.closePanels(p);
  await H.helm(p, 'settings');
  await p.getByRole('button', { name: 'Export save', exact: true }).click();
  const code = await p.getByRole('textbox', { name: 'Save code' }).inputValue();
  t.eq(JSON.parse(Buffer.from(code.slice(4), 'base64').toString()).day, 9, 'Export saves the voyage being played');
  await p.getByRole('button', { name: 'Back to settings' }).click();

  // delete Voyage 2, behind a confirmation
  await p.locator('#voy-2 [data-voy=del]').click();
  t.eq(await p.evaluate(key => !!localStorage.getItem(key + ':2'), KEY), true, 'the first tap only asks');
  await p.locator('#voy-2 [data-voy=del]').click();
  t.eq(await p.evaluate(key => localStorage.getItem(key + ':2'), KEY), null, 'the second tap deletes Voyage 2');
  t.eq(await p.locator('#voy-2 [data-voy=new]').count(), 1, 'and its slot is empty again');

  // device settings survive a reload and are not part of a voyage
  await p.getByRole('button', { name: 'Larger', exact: true }).click();
  await p.getByRole('switch', { name: 'Relaxed fishing' }).click();
  t.eq(await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ts').trim()), '1.3', 'Larger text applies at once');
  await H.shot(p, 'voyages-settings-larger');
  await H.closePanels(p);
  await p.reload(); await p.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await p.evaluate(() => [SETS.text, RELAXED, getComputedStyle(document.documentElement).getPropertyValue('--ts').trim()]), [1.3, true, '1.3'], 'text size and Relaxed fishing survive a reload');
  t.eq(await p.evaluate(key => 'relaxed' in JSON.parse(localStorage.getItem(key)), KEY), false, 'settings are not saved in the voyage');

  // Larger text still fits a small phone
  const small = await t.open({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true });
  await small.evaluate(() => { localStorage.setItem('halcyon-drift-settings', JSON.stringify({ text: 1.3 })); });
  await small.reload(); await small.waitForFunction(() => !document.querySelector('#loading'));
  await H.restoredKettle(small);
  for (const open of ['openSettings()', 'openLog()', 'openCook()', 'openHelm()']) {
    await small.evaluate(o => eval(o), open); await small.waitForTimeout(350);
    const fit = await small.evaluate(() => { const r = document.querySelector('.sheet').getBoundingClientRect(); const s = document.querySelector('.sheet'); return r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.top >= 0 && s.scrollWidth <= s.clientWidth + 1; });
    t.ok(fit, `Larger text: ${open} fits a 360×640 phone`);
    await H.closePanels(small);
  }

  // the deleted current voyage restarts in place
  await H.helm(p, 'settings');
  await p.locator('#voy-1 [data-voy=del]').click();
  await p.locator('#voy-1 [data-voy=del]').click();
  await H.wait(p, 400);
  t.eq(await p.evaluate(() => [HD.S.day, HD.S.coins === 900]), [1, false], 'deleting the voyage being played starts it over');
  t.eq(await p.textContent('#pT'), 'A letter from Grandpa Wren', 'with Grandpa’s letter');
};
