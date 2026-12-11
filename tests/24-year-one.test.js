'use strict';

const { data, simulate, itemUses } = require('./tools/year-one-economy');

module.exports = async (t, H) => {
  t.eq([Object.keys(data.CROPS).length, 4 + data.yearDishes.length, data.RECIPES_CRAFT.length, Object.keys(data.FURN).length],
    [24, 16, 17, 30], 'release content counts');
  t.eq(Object.keys(data.ITEMS).filter(id => !data.ITEMS[id].gear && itemUses(id).size < 3), [], 'every inventory commodity has three working uses');
  for (const style of ['farmer', 'fisher', 'mixed']) {
    const run = simulate(style, 31);
    t.ok(run.lowest >= 0 && run.seasons[3].fish > 0 && Object.values(run.timing).every(Boolean), style + ' stays solvent and reaches milestones across an 84-day simulation');
  }

  const p = await t.open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await H.restoredKettle(p);
  await p.evaluate(() => { S.day = 22; S.coins = 3000; openHarbor('buy'); });
  await p.locator('[data-act=buys][data-id=seacorn][data-n="1"]').tap();
  t.eq(await p.evaluate(() => [S.seeds.seacorn, S.seeds.radish || 0]), [1, 10], 'Marisol sells summer seeds on touch and preserves stored Spring seeds');
  t.eq(await p.locator('[data-act=buys][data-id=radish]').count(), 0, 'spring seeds stay off the Summer shelf');
  const rollover = await p.evaluate(() => {
    S.day = 42; S.gd.sel = 'seacorn';
    const cell = S.gd.pots[0];
    emptyCell(cell); plant(cell); cell.wat = 1;
    S.day++; gardenDay();
    const autumn = [cell.crop, cell.age];
    S.day = 64; gardenDay();
    return [autumn, cell.st, S.items.compost];
  });
  t.eq(rollover, [['seacorn', 1], 'empty', 1], 'corn carries into Autumn and turns to Compost in Winter');
  await p.evaluate(() => { S.day = 3; S.time = 660; S.boatX = ondoVoyage().x; openOndo(); });
  await p.locator('[data-ondo-trade=seasonal]').tap();
  await p.locator('[data-ondo-trade=seasonal]').tap();
  t.eq(await p.evaluate(() => S.seeds.pearlberry), 2, 'Ondo offers two Pearlberry seeds');
  t.ok(await p.locator('[data-ondo-trade=seasonal]').isDisabled(), 'rare stock does not reset on redraw');

  await p.evaluate(() => {
    S.items.radish = 2; S.items.kelp = 1; S.items.fillet = 1; openCook();
  });
  await p.locator('#experiment-crop').selectOption('radish');
  t.eq(await p.locator('#experiment-quality').innerText(), 'Uses 1 normal Bubble radish', 'the galley previews crop quality before cooking');
  await p.locator('[data-experiment]').tap();
  t.ok(await p.evaluate(() => S.year.learned.includes('springslaw') && S.items.springslaw === 1), 'correct experiment cooks and discovers a recipe');
  await p.locator('#experiment-binder').selectOption('fillet');
  await p.locator('[data-experiment]').tap();
  t.eq(await p.evaluate(() => [S.items.radish, S.items.fillet, S.items.plaindish]), [0, 0, 1], 'unmatched inputs become one Plain dish');
  await H.shot(p, 'year-one-galley-phone');

  await p.evaluate(() => { S.day = 5; S.boatX = DOCKS[0].x; S.year.requests = []; makeReq(); openHarbor('requests'); });
  await p.locator('[data-act=accept-request]').tap();
  await p.evaluate(() => openHarbor('friends'));
  const before = await p.evaluate(() => S.coins);
  await p.locator('[data-act=req]').tap();
  t.eq(await p.evaluate(() => [S.year.requests.length, S.coins]), [0, before + 35], 'one parcel pays once through the recipient panel');
  await p.evaluate(() => { S.year.tools = true; S.boatX = YEAR_SOURCES[0].x; closePanel(); });
  await p.getByRole('button', { name: 'Pull wood', exact: true }).waitFor();
  t.eq(await p.locator('#bAct').innerText(), 'Pull wood', 'the played gathering is the primary action near a log jam (0.7.3)');
  t.eq(await p.locator('#bAct2').innerText(), 'Cast', 'Cast is one press away');
  const box = await p.locator('#bAct').boundingBox();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await p.mouse.down();
  await p.waitForTimeout(650);
  await p.mouse.up();
  t.eq(await p.evaluate(() => S.year.sources['log-west'].taken), 1, 'holding the button and letting go in the green lands one piece');
  t.eq(await p.evaluate(() => {
    const source = YEAR_SOURCES[0];
    for (let i = 0; i < 2; i++) { gatherYearSource(source); GA.t = HOOK_ARC * 0.5; gatherYearSource(source); }
    const depleted = sourceStock(source);
    S.day += 3;
    const renewed = sourceStock(source);
    return [depleted, renewed];
  }), [0, 3], 'a log jam stays empty until its third dawn');
  t.eq(await p.evaluate(() => {
    S.items.driftwood = 10; S.items.kelp = 8; S.items.scrap = 4;
    return [6, 7, 8, 9, 10].map(day => { S.day = day; makeReq(); return S.req.kind; });
  }), ['fish', 'crop', 'meal', 'craft', 'parcel'], 'the board rotates through all five types');
  await p.evaluate(() => {
    S.boatX = DOCKS[1].x; S.met.pell = 1; openBeacon('tackle');
  });
  await p.locator('[data-act=gear-rod]').tap();
  await p.evaluate(() => { S.items.shell = 2; openCraft(); });
  await p.locator('[data-id=steadyfloat]').tap();
  await p.evaluate(() => openBeacon('tackle'));
  await p.locator('[data-act=gear-float]').tap();
  t.eq(await p.evaluate(() => [S.upg.rod, S.items.steadyfloat, S.year.float]), [1, 1, true], 'Pell upgrades the rod, unlocks the craft, and equips it');
  await H.shot(p, 'year-one-tackle-phone');

  t.ok(await p.evaluate(() => readSaveCode(exportSaveCode()).year.learned.includes('springslaw')), 'new save fields round-trip through HD1');
  t.eq(await p.evaluate(() => { const cloned = structuredClone(S); cloned.year.quality.radish = { silver: 8, gold: 0 }; return validImportedSave(cloned); }),
    false, 'HD1 rejects a crop quality count above stock');
};
