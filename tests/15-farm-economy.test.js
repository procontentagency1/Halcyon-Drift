// Follow the real purchase, crop, sale, and restoration controls with a small starting purse.
module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  await p.evaluate(() => {
    Object.assign(HD.S, { coins: 20, day: 2, time: 600, boatX: HARBOR_X + 40, seeds: {}, wx: 'clear' });
    HD.S.items.driftwood = 2;
    HD.openGarden();
  });
  const garden = async () => p.evaluate(() => HD.openGarden(false, 'pots'));
  await p.getByRole('button', { name: 'Shop for seeds' }).tap();
  await p.locator('[data-act=buys][data-id=radish][data-n="1"]').tap();
  t.eq(await p.evaluate(() => [HD.S.coins, HD.S.seeds.radish]), [5, 1], '20 coins buys a starter seed');
  await garden();
  const first = p.locator('.plot[data-g=pots][data-i="0"]');
  await first.tap();
  await first.tap();
  await first.tap();
  t.ok((await first.textContent()).includes('4 watering days left'), 'the panel explains what remains after watering');
  await H.shot(p, 'garden-economy-portrait');
  for (let day = 0; day < 4; day++) {
    await p.evaluate(() => {
      gardenDay();
      HD.S.day++;
      HD.S.time = 600;
    });
    await garden();
    if (day < 3) await first.tap();
  }
  await p.getByRole('button', { name: /Harvest all/ }).tap();
  await p.getByRole('button', { name: 'Sell at Marisol’s' }).tap();
  await p.locator('[data-act=sellm][data-id=radish]').last().tap();
  t.eq(await p.evaluate(() => [HD.S.coins, HD.S.leg.farmSold]), [37, true], 'selling the first 32 coins crop recovers the seed budget');
  await p.getByRole('button', { name: 'Shop', exact: true }).tap();
  await p.locator('[data-act=buys][data-id=radish][data-n="1"]').tap();
  t.eq(await p.evaluate(() => HD.S.coins), 22, 'replanting leaves more coins than the first purchase');
  await p.getByRole('button', { name: 'Slipway', exact: true }).tap();
  t.ok(await p.locator('#rest-coil button').isDisabled(), 'coil requires savings');
  await p.evaluate(() => {
    HD.S.coins = 320;
    openHarbor('tobi');
  });
  await p.locator('#rest-coil button').tap();
  t.eq(await p.evaluate(() => [HD.S.coins, HD.S.items.driftwood, HD.S.leg.pend]), [0, 0, 'coil'], 'Tobi takes the displayed price and materials once');
  await p.evaluate(() => {
    HD.S.gd.pots[0] = { st: 'crop', crop: 'radish', age: 0, wat: 0 };
    HD.S.gd.raft[0] = { st: 'crop', crop: 'radish', age: 0, wat: 0 };
    const random = Math.random;
    Math.random = () => .99;
    try { HD.newDay(false); } finally { Math.random = random; }
  });
  t.eq(await p.evaluate(() => [HD.S.leg.rest.coil, HD.S.news.coilWatered, HD.S.gd.pots[0].wat, HD.S.gd.raft[0].wat]),
    [1, 1, 1, 0], 'the finished coil waters roof crops only');
  await p.reload();
  await H.until(p, () => window.HD && HD.S.leg.rest.coil);
  t.eq(await p.evaluate(() => HD.S.leg.farmSold), true, 'farm progress survives reload');
  const q = await t.open({ viewport: { width: 800, height: 360 }, isMobile: true, hasTouch: true });
  await H.restoredKettle(q);
  await q.evaluate(() => { HD.S.boatX = HARBOR_X + 40; HD.S.seeds.radish = 5; HD.openGarden(false, 'raft'); });
  t.eq(await q.locator('.plot[data-g=raft]').count(), 6, 'the raft initially shows its six available plots');
  await H.shot(q, 'garden-economy-landscape');
  await q.getByRole('button', { name: 'Show 18 covered plots' }).tap();
  t.eq(await q.locator('.plot[data-g=raft]').count(), 24, 'covered plots remain available for clearing');

  // "Buy what's missing" (0.6.2): moored at Lantern Harbor, a recipe short only of shop materials gets
  // one gold Buy · N button that buys exactly the missing amount; at sea the row says where it is sold.
  const b = await t.open(H.PHONE);
  await H.restoredKettle(b);
  await b.evaluate(() => { Object.assign(HD.S, { coins: 100, boatX: HARBOR_X + 40 }); HD.B.v = 0; HD.S.items = { kelp: 4 }; openCraft(); });
  t.eq(await b.textContent('#rc-kelprug button'), 'Buy · 9', 'one kelp short: the kelp rug offers Buy · 9');
  t.eq(await b.locator('#rc-kelprug button').count(), 1, 'one button per row');
  await b.locator('#rc-kelprug button').tap();
  t.eq(await b.evaluate(() => [HD.S.items.kelp, HD.S.coins]), [5, 91], 'it buys exactly the missing kelp');
  t.eq(await b.textContent('#rc-kelprug button'), 'Craft', 'and the button becomes Craft');
  t.ok((await b.locator('#pB h3').first().textContent()) === 'Ready to craft', 'ready rows come first');
  await H.shot(b, 'buy-missing-workbench');
  await H.closePanels(b);
  await b.evaluate(() => { HD.S.coins = 5; HD.S.items = { kelp: 4 }; openCraft(); });
  t.eq(await b.evaluate(() => document.querySelector('#rc-kelprug button').disabled), true, 'with too few coins the Buy button waits');
  await H.closePanels(b);
  await b.evaluate(() => { HD.S.coins = 100; HD.S.boatX = HARBOR_X + 900; openCraft(); });
  t.eq(await b.locator('#rc-kelprug button').count(), 0, 'at sea there is no Buy button');
  t.ok((await b.textContent('#rc-kelprug')).includes("Kelp sold at Marisol's"), 'the row says where kelp is sold');
  await H.closePanels(b);
  // Tobi's upgrades too
  await b.evaluate(() => { Object.assign(HD.S, { coins: 2000, boatX: HARBOR_X + 40 }); HD.S.items = { driftwood: 2 }; HD.S.upg.hold = 0; HD.openHarbor('tobi'); });
  const holdBuy = b.locator('[data-act=buymat][data-id=hold]');
  t.eq(await holdBuy.textContent(), 'Buy · 48', 'the wide hold, four driftwood short, offers Buy · 48');
  await holdBuy.tap();
  t.eq(await b.evaluate(() => [HD.S.items.driftwood, HD.S.coins]), [6, 1952], 'it buys the four driftwood');
  t.eq(await b.locator('[data-act=upg][data-id=hold]').isDisabled(), false, 'and the upgrade can be bought');

  // Match the owner's landscape screenshot: the job price by itself did not explain the shortfall.
  await b.setViewportSize({ width: 844, height: 390 });
  await b.evaluate(() => {
    Object.assign(HD.S, { coins: 180, boatX: HARBOR_X + 40, items: { driftwood: 2, kelp: 2 } });
    Object.assign(HD.S.leg.rest, { upper: 1, engine: 0, hull: 0, coil: 0 });
    HD.S.leg.farmSold = false;
    HD.S.leg.pend = null;
    HD.openHarbor('tobi', '#rest-engine');
  });
  const engine = b.locator('#rest-engine');
  t.ok((await engine.innerText()).includes('Missing 2 Driftwood, 1 Kelp'), 'engine job names exactly what is missing');
  t.ok((await engine.innerText()).includes('Short 70 coins'), 'engine job names the coin shortfall');
  t.ok((await engine.innerText()).includes('Job · 250 coins'), 'buying materials leaves the full job price visible');
  t.ok((await engine.innerText()).includes('Marisol sells basic materials'), 'engine job points to the material shop');
  t.ok((await b.locator('#rest-coil').innerText()).includes('Sell a garden harvest to Marisol first'), 'sprinkler names its unlock requirement');
  await H.shot(b, 'upgrade-shortfall-landscape');
  await b.evaluate(() => { HD.S.leg.pend = 'hull'; HD.openHarbor('tobi'); });
  t.ok((await engine.innerText()).includes('Tobi has another job in progress'), 'a pending job explains the wait');
  await b.evaluate(() => { HD.S.coins = 5; HD.openHarbor('buy'); });
  const bait = b.locator('.row').filter({ has: b.locator('[data-act=buyi][data-id=bait]') });
  t.ok((await bait.innerText()).includes('Short 20 coins'), 'an ordinary purchase shows the missing coins');
  await b.evaluate(() => {
    Object.assign(HD.S, { coins: 2300, boatX: BEACON_X + 40, items: { glass: 1 } });
    HD.S.met.pell = 1;
    HD.S.upg.rod = 1;
    HD.openBeacon('tackle');
  });
  t.ok((await b.locator('#pB').innerText()).includes('Missing 3 Sea glass · Short 100 coins'), 'Pell shows missing materials and coins');
  t.ok((await b.locator('#pB').innerText()).includes('Look for floating sea glass in Moonglass Flats'), 'Pell points to the pickup area');
};
