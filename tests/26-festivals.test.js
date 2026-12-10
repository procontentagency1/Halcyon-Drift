// Calendar dates and the normal festival, birthday and save entry points.
module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  const ev = (fn, arg) => p.evaluate(fn, arg);
  const tab = p.locator('button[data-tab=calendar]').first();
  const eventButton = p.locator('#pB [data-festival-open]');
  const title = p.locator('#pT');
  t.eq(await ev(() => FESTIVALS.map(event => event.date)), [7, 14, 32, 57, 71, 84], 'six annual festivals follow the season calendar');
  t.eq(await ev(() => [festivalsOn(2)[0].id, festivalsOn(5)[0].id, festivalDate(85)]), ['market', 'contest', 1], 'moon dates and year rollover use the game calendar');
  t.eq(await ev(() => [Object.keys(FURN).length, FEST_RECIPES.length]), [44, 4], 'the catalogue reaches the furnishings and recipes target');
  await ev(() => {
    S.day = 14;
    S.time = 660;
    S.boatX = DOCKS[0].x;
    S.coins = 400;
    B.docked = true;
    openLog();
  });
  await tab.tap();
  t.ok((await p.locator('#pB').innerText()).includes('Flower Festival'), 'the Log calendar describes today’s festival');
  await p.locator('#pB [data-event-chart=harbor]').tap();
  t.ok((await title.innerText()).includes('chart'), 'calendar jumps to the chart');
  await H.closePanels(p);
  await ev(() => { stepAshore(); S.shore.x = 580; shoreCamera = shoreCameraTarget(); });
  await p.locator('#bAct').filter({ hasText: 'Festival square' }).tap();
  t.eq(await title.innerText(), 'Flower Festival', 'the boardwalk square opens the live event');
  await p.locator('[data-fest-do=rest]').tap();
  for (let i = 0; i < 8; i++) {
    const prompt = await ev(() => festivalPlay.prompts[festivalPlay.shots]);
    await p.locator('[data-fest-choice="' + prompt + '"]').tap();
  }
  t.ok(await ev(() => S.yearEvents.results['flower:14'].won && S.yearEvents.learned.petalrice), 'the untimed game records completion and the visit teaches the recipe');
  await p.locator('[data-fest-do=seed]').tap();
  await p.locator('[data-fest-do=seed]').tap();
  t.eq(await ev(() => [S.seeds.pearlberry, pearlFestivalUsed()]), [2, 2], 'the stall caps Pearlberry stock at two');
  t.eq(await p.locator('[data-fest-do=seed]').count(), 0, 'sold-out seeds have no purchase action');
  await p.locator('[data-fest-do=mat]').tap();
  t.eq(await ev(() => [S.furn.petalmat, S.coins]), [1, 40], 'festival coins and stock change together');
  t.ok(await ev(() => !!readSaveCode(exportSaveCode())?.yearEvents.learned.petalrice), 'save export retains the festival state');
  await H.closePanels(p);
  await ev(() => { boardKettle(); S.day = 84; S.time = 1090; S.lit = {}; stepAshore(); });
  await ev(() => { S.shore.x = 580; shoreCamera = shoreCameraTarget(); openLog('calendar'); calendarDay = S.day; openLog('calendar'); });
  await eventButton.filter({ hasText: 'Visit' }).tap();
  t.eq(await title.innerText(), 'Lantern Festival', 'Winter 21 opens its small Lantern Festival before Beacon Two');
  await ev(() => {
    Object.assign(festivalFacts(), { harvest: 3, cooked: ['soup', 'broth', 'tea'], placed: ['petalmat', 'wharflamp', 'teatray'],
      species: ['glassfin', 'puffcod', 'ribbon'], heart: 1, beacon: 1, shared: 1 });
    openFestival('lantern');
  });
  await p.locator('[data-fest-do=lantern][data-id="8"]').tap();
  t.ok(await ev(() => S.yearEvents.ribbonWinter && S.furn.beaconribbon === 1), 'the eight-lantern gift unlocks a single ribbon');
  t.ok(await p.locator('[data-fest-do=lantern][data-id="8"]').isDisabled(), 'a lantern reward cannot be claimed twice');
  await H.closePanels(p);
  await ev(() => {
    boardKettle();
    S.day = 88;
    S.items.tea = 2;
    S.fr.marisol.gw = [weekOf(S.day), 2];
    S.fr.marisol.p = 0;
  });
  t.ok(await ev(() => !giftWhy('marisol')), 'birthday gifting bypasses the weekly cap');
  await ev(() => {
    const b = document.createElement('button');
    Object.assign(b.dataset, { act: 'give', npc: 'marisol', id: 'tea' });
    npcAct(b, () => {}, () => {});
  });
  t.eq(await ev(() => [S.fr.marisol.p, S.fr.marisol.gw[1], giftWhy('marisol')]), [60, 2, 'Gift given today'], 'birthday points triple without touching the weekly count or daily cap');
  t.ok(await ev(() => {
    const data = readSaveCode(exportSaveCode());
    data.yearEvents.results['flower:98'] = { visit: 1 };
    return !validImportedSave(data);
  }), 'future claims are rejected on import');
  await H.shot(p, 'festival-calendar-phone');
};
