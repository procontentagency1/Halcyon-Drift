// Weather uses the overnight flow and the real debug menu. No debug UI in a normal launch.
module.exports = async (t, H) => {
  const ordinary = await t.open(H.PC);
  await H.restoredKettle(ordinary);
  await ordinary.locator('#bMenu').click();
  t.eq(await ordinary.getByRole('button', { name: 'Playtest tools' }).count(), 0, 'playtest controls are hidden without the flag');
  const p = await t.open(H.PHONE, '?debug=1');
  await H.restoredKettle(p);
  await p.evaluate(() => {
    const crop = wat => ({ st: 'crop', crop: 'radish', age: 1, wat, g: 0, m: 0 });
    HD.S.gd.pots[0] = crop(1);
    HD.S.gd.raft[0] = crop(0);
    HD.S.gd.pots[1] = { ...crop(0), moss: 1 };
    HD.S.day = 3;
    HD.S.time = 11 * 60;
  });
  await p.locator('#bMenu').click();
  await p.getByRole('button', { name: 'Playtest tools' }).click();
  const coins = await p.evaluate(() => HD.S.coins);
  await p.getByRole('button', { name: 'Add 500 coins' }).click();
  t.eq(await p.evaluate(() => HD.S.coins), coins + 500, 'debug adds the displayed amount');
  await p.getByRole('button', { name: 'Rain', exact: true }).click();
  t.eq(await p.evaluate(() => [HD.S.wx, HD.S.gd.raft[0].wat, HD.S.gd.pots[1].wat, biteWeather()]),
    ['rain', 1, 0, 1.5], 'rain waters the raft and boosts bites; moss still covers its pot');
  await H.closePanels(p);
  await H.shot(p, 'surprises-rain-phone-portrait');
  await p.reload();
  await p.waitForFunction(() => !document.querySelector('#loading'));
  t.eq(await p.evaluate(() => [HD.S.wx, HD.S.gd.raft[0].wat]), ['rain', 1], 'weather and watering persist after reload');
  await p.locator('#bMenu').click();
  await p.getByRole('button', { name: 'Playtest tools' }).click();
  await p.evaluate(() => {
    const random = Math.random;
    const roll = rollWeather;
    window.rollWeather = () => {
      Math.random = () => 0.7;
      try { roll(); } finally { Math.random = random; }
    };
    // Leave one plot dry before sleep to distinguish today's rain from yesterday's growth.
    HD.S.gd.raft[0].wat = 0;
  });
  await p.getByRole('button', { name: 'Next day' }).click();
  t.ok((await p.locator('#pB').textContent()).includes('Rain watered the roof pots and raft'), 'morning report tells the player about rain');
  t.eq(await p.evaluate(() => [HD.S.day, HD.S.wx, HD.S.gd.pots[0].age, HD.S.gd.raft[0].age, HD.S.gd.raft[0].wat]),
    [4, 'rain', 2, 1, 1], 'overnight growth uses yesterday’s water, then rain waters the new day');
  await H.closePanels(p);
  await p.locator('#bMenu').click();
  await p.getByRole('button', { name: 'Reduce motion: off' }).click();
  await p.getByRole('button', { name: 'Playtest tools' }).click();
  await p.getByRole('button', { name: 'Morning fog' }).click();
  await H.closePanels(p);
  t.ok(await p.evaluate(() => {
    const fish = FISH[0];
    HD.D.hot = false;
    return HD.calm && fw(fish) > fish.w && weatherName() === 'Morning fog';
  }), 'morning fog weights fishing and runs with Reduce motion on');
  await H.shot(p, 'surprises-fog-calm-portrait');
  t.eq(await p.evaluate(() => { HD.S.time = 600; return [morningFog(), weatherName(), fw(FISH[0]) === FISH[0].w]; }),
    [false, 'Clear', true], 'fog lifts at ten and normal fishing weights return');
};
