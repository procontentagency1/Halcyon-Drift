module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  await p.evaluate(() => {
    Object.assign(HD.S, { day: 3, time: 600, coins: 1000, wx: 'clear', boatX: 1030 });
    W.pick = [];
    HD.S.items.shell = 3;
    HD.S.items.driftwood = 8;
    HD.S.items.kelp = 3;
  });
  const log = async () => {
    await p.locator('#bMenu').tap();
    await p.locator('#pB [data-act=log]').tap();
    await p.getByRole('button', { name: 'Goals', exact: true }).tap();
  };
  await H.until(p, () => Math.abs(camX - (HD.S.boatX - VW * 0.4)) < 12 && scene === 'sea');
  await H.shot(p, 'harbor-ondo-boat-portrait');
  await log();
  await p.getByRole('button', { name: 'Visit Ondo' }).tap();
  const beforeTrade = await p.evaluate(() => HD.S.coins);
  await H.shot(p, 'harbor-ondo-portrait');
  await p.getByRole('button', { name: 'Trade shells' }).tap();
  await p.getByRole('button', { name: 'Learn · 90 coins' }).tap();
  await p.getByRole('button', { name: 'Buy · 180 coins' }).tap();
  t.eq(await p.evaluate(() => [HD.S.items.shell, HD.S.seeds.moonbean, HD.S.met.ondoBroth, HD.S.furn.ondolantern, HD.S.coins]),
    [0, 2, true, 1, beforeTrade - 270], 'Ondo offers barter, a recipe and cabin furniture');
  await H.closePanels(p);
  await p.evaluate(() => {
    Object.assign(HD.S, { day: 9, time: 600, boatX: 1200, ev: { id: 'turtle', x: 1200, day: 9, stage: 'ready', passenger: false } });
  });
  await log();
  await p.getByRole('button', { name: 'Cut the drift net' }).tap();
  t.eq(await p.evaluate(() => [HD.S.pets.turtleRescued, HD.S.ev.stage]), [true, 'done'], 'rescuing the turtle records a lasting offer at Mira');
  t.ok(await p.evaluate(() => {
    const random = Math.random;
    Math.random = () => 0;
    try {
      rollSurprise();
      return HD.S.ev.id !== 'turtle';
    } finally { Math.random = random; }
  }), 'a rescued turtle does not spawn another rescue');

  await p.evaluate(() => {
    HD.S.boatX = HARBOR_X + 40;
    HD.S.fr.tobi.p = FR_AT[8];
    HD.S.fr.tobi.ev = [2, 4];
    openHarbor('tobi');
  });
  const dialogue = async () => {
    while (await p.locator('#pB [data-act=next]').count())
      await p.locator('#pB [data-act=next]').tap();
  };
  await p.locator('#pB [data-act=talk][data-npc=tobi]').tap();
  await dialogue();
  await p.locator('#pB [data-act=talk][data-npc=tobi]').tap();
  await dialogue();
  t.eq(await p.evaluate(() => HD.S.fr.tobi.ev), [2, 4, 6, 8], 'Tobi’s six- and eight-heart conversations play in order');
  const beforePets = await p.evaluate(() => HD.S.coins);
  await p.getByRole('button', { name: 'Meet Rusty’s puppy' }).tap();
  await p.locator('[data-pet-accept]').tap();
  await p.evaluate(() => { HD.S.leg.rest.engine = 1; HD.S.boatX = LAGOON_X; lastZone = S.zone = zoneAt(LAGOON_X); openMira(); });
  await p.locator('[data-pet-offer=rescued]').tap();
  await p.locator('[data-pet-accept]').tap();
  t.eq(await p.evaluate(() => [petsAboard().length, HD.S.coins]), [2, beforePets], 'the puppy and turtle use the two starter places and cost no donation');
  await p.evaluate(() => { HD.S.boatX = DOCKS[0].x; openHarbor('tobi'); });
  await p.locator('#rest-petCorner button').tap();
  t.eq(await p.evaluate(() => [HD.S.leg.pend, petLimit()]), ['petCorner', 2], 'Pet Corner takes overnight to finish');
  await p.evaluate(() => {
    HD.newDay(false);
    HD.S.time = 600;
    HD.S.boatX = LAGOON_X;
    openMira();
  });
  t.eq(await p.evaluate(() => petLimit()), 3, 'the finished berth opens slot three');
  await p.locator('[data-pet-offer=tabby]').tap();
  await p.locator('[data-pet-accept]').tap();
  t.eq(await p.evaluate(() => [petsAboard().length, !!readSaveCode(exportSaveCode())]), [3, true], 'the three-pet save transfers successfully');
  await p.reload();
  await H.until(p, () => window.HD && petsAboard().length === 3);
  await p.evaluate(() => {
    W.pick = [];
    HD.S.hold = [{ id: 'glassfin', stars: 1, size: 10 }];
    HD.S.time = 600;
    HD.S.boatX = DOCKS[0].x;
    openHarbor('friends');
  });
  await p.getByRole('button', { name: 'Visit Kiki and Bas' }).tap();
  await p.getByRole('button', { name: /Show a Glassfin/ }).tap();
  t.eq(await p.evaluate(() => [HD.S.hold.length, HD.S.furn.bluesticker]), [1, 1], 'Bas sees the fish without taking it');
  await p.getByRole('button', { name: 'Start a buoy run' }).tap();
  await p.evaluate(() => { HD.S.boatX = RACE_BUOY; });
  await H.until(p, () => HD.S.twins.raceBest !== null);
  t.eq(await p.evaluate(() => HD.S.furn.buoyprint), 1, 'reaching the buoy gives the first-run prize');
  await p.locator('#bCabin').tap();
  await H.until(p, () => HD.scene === 'cabin' && zoomT === 1);
  await p.evaluate(() => { HD.CH.x = -66; HD.CH.f = 0; });
  await p.locator('#bAct').filter({ hasText: 'Look by bench' }).tap();
  t.eq(await p.evaluate(() => HD.S.furn.starsticker), 1, 'Bas’s hidden sticker is reachable with the normal action control');
  await H.shot(p, 'harbor-third-berth-portrait');
};
