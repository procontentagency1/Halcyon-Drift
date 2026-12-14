// Check exactly what a player sees on Pages, without a trial flag or seeded voyage.
module.exports = async (t, H) => {
  for (const device of [H.PHONE, H.PC]) {
    const p = await t.open(device);
    await H.closePanels(p);
    const identity = () => p.evaluate(() => [KEY, midway, S.gd.pots.length, S.kettle.raft]);
    const fresh = ['halcyon-drift-alpha-1', false, 6, 'hidden'];
    t.eq(await identity(), fresh, 'the root starts an ordinary One Kettle voyage');
    await H.helm(p, 'settings');
    t.ok((await p.innerText('#pB')).includes('alpha 0.7.4'), 'Settings shows the release');
    await H.closePanels(p);
    await p.evaluate(() => {
      localStorage.setItem('midway:' + KEY, 'separate trial');
      S.coins = 427;
      save();
    });
    await p.goto(H.GAME + '?kettle=1&midway=1');
    await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
    t.eq(await identity(), fresh, 'old links use regular slots');
    t.eq(await p.evaluate(() => [S.coins, localStorage.getItem('midway:' + KEY)]),
      [427, 'separate trial'], 'no funded reset or write to the old trial');
    await H.closePanels(p);
    await p.evaluate(() => HD.setCalm(true));
    await H.tapLocal(p, 0, -52);
    await p.waitForFunction(() => HD.scene === 'aboard');
    await H.closePanels(p);
    await H.helm(p, 'build');
    await p.locator('[data-section=Grow]').click();
    await H.shot(p, 'public-grow-' + device.viewport.width);
  }
};
