// Play the daily opportunities using the map, tap targets, Log and normal sailing controls.
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  await H.restoredKettle(p);
  const setEvent = (id, time, distance = 95) => p.evaluate(([id, time, distance]) => {
    const s = HD.S;
    s.boatX = 920;
    s.time = time;
    s.wx = id === 'fogfish' ? 'fog' : 'clear';
    s.ev = { id, day: s.day, x: s.boatX + distance, stage: 'ready', passenger: false };
    s.picked = W.pick.map(item => item.i);
    HD.B.v = 0;
  }, [id, time, distance]);
  const logAction = async name => {
    await p.keyboard.press('l');
    await p.getByRole('button', { name, exact: true }).focus();
    await p.keyboard.press('Enter');
  };
  const stage = () => p.evaluate(() => HD.S.ev.stage);
  const tapEvent = async () => {
    const local = await p.evaluate(() => [HD.S.ev.x - HD.S.boatX, surpriseY() - boatPos.y]);
    await H.tapLocal(p, ...local);
  };

  await setEvent('bottle', 720, 148);
  await H.wait(p, 300);
  await tapEvent();
  t.eq(await stage(), 'clue', 'tapping the bottle reveals a clue');
  await p.keyboard.press('m');
  t.ok((await p.locator('#pB').textContent()).includes('Open the cache'), 'its cache is marked on Wren’s chart');
  await H.closePanels(p);
  await p.evaluate(() => { HD.S.boatX = HD.S.ev.x - 10; });
  const wallet = await p.evaluate(() => HD.S.coins);
  await logAction('Open the cache');
  t.eq(await p.evaluate(() => [HD.S.ev.stage, HD.S.coins]), ['done', wallet + 75], 'the cache pays once through the keyboard-accessible Log');
  await p.reload();
  await p.waitForFunction(() => !document.querySelector('#loading'));
  await p.keyboard.press('l');
  t.eq(await p.getByRole('button', { name: 'Open the cache' }).count(), 0, 'reload cannot reopen a claimed cache');
  await H.closePanels(p);

  await setEvent('dolphins', 650);
  const fuel = await p.evaluate(() => HD.S.fuel);
  await logAction('Follow the dolphins');
  t.eq(await stage(), 'following', 'dolphins can be followed');
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(() => HD.B.v > 100);
  await p.keyboard.up('ArrowRight');
  t.ok(await p.evaluate(before => HD.S.fuel === before && HD.B.v > 92, fuel), 'the dolphin current speeds the boat up without fuel');
  await H.shot(p, 'surprises-dolphins-pc');
  await p.evaluate(() => { HD.B.v = 0; });

  await setEvent('fisher', 650);
  const rewardBase = await p.evaluate(() => [HD.S.coins, HD.S.fr.marisol.p]);
  await logAction('Offer a tow');
  t.eq(await stage(), 'towing', 'the player can take the fisher under tow');
  await p.evaluate(() => { HD.newDay(false); HD.S.boatX = DOCKS[0].x; HD.B.v = 0; });
  t.ok(await p.evaluate(() => HD.S.ev.passenger), 'overnight passage preserves the passenger');
  await p.reload();
  await p.waitForFunction(() => !document.querySelector('#loading'));
  await p.locator('#bAct').click();
  await p.locator('#pB [data-act=dock]').click();
  t.eq(await p.evaluate(() => [HD.S.coins, HD.S.fr.marisol.p, HD.S.ev.passenger]),
    [rewardBase[0] + 90, rewardBase[1] + 20, false], 'docking at Lantern Harbor brings the fisher home once after reload');
  await H.closePanels(p);

  await setEvent('shower', 725);
  await p.evaluate(() => {
    HD.S.gd.pots[0] = { st: 'crop', crop: 'radish', age: 1, wat: 0 };
    HD.S.ev.stage = 'ready';
  });
  await p.waitForFunction(() => HD.S.ev.stage === 'seen');
  t.eq(await p.evaluate(() => [HD.S.gd.pots[0].wat, raining()]), [1, true], 'passing shower waters the pots while nearby');
  await setEvent('swirl', 12 * 60 + 58);
  t.ok(await p.evaluate(() => {
    const before = surpriseCast();
    HD.S.time = 13 * 60;
    const during = surpriseCast();
    HD.S.time = 14 * 60;
    return !before && during && !surpriseCast();
  }), 'fish swirl is open for one game hour');
  await setEvent('fogfish', 500);
  await logAction('Cast here');
  t.ok(await p.evaluate(() => HD.D.hot), 'casting into misty fish grounds uses the hotspot bonus');
  await p.evaluate(() => { HD.setScene('sea'); fade = 0; fadeTo = null; });
  await setEvent('rainbow', 1080);
  await logAction('Evening rainbow');
  t.eq(await stage(), 'seen', 'the rainbow gives a quiet discovery with no chore attached');
  await H.shot(p, 'surprises-rainbow-pc');

  t.ok(await p.evaluate(() => {
    const s = HD.S;
    const cash = s.coins, held = s.items.glass;
    s.day++;
    s.wx = 'fog';
    s.leg.rest.engine = 0;
    for (let i = 0; i < 130; i++) {
      rollSurprise();
      if (!validSurpriseSave(s.ev) || s.ev.x >= ZONES[1].x0 - 90 || s.ev.id === 'rainbow') return false;
    }
    return s.coins === cash && s.items.glass === held;
  }), 'daily roll respects weather and engine reach without changing money or items');
};
