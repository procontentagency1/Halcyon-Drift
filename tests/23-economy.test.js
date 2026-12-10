// 0.6.3.2 Easier running costs: fuel lasts longer and is free each morning in the first week, the hull wears
// slowly and never slows the Kettle, an empty tank offers a free tow, the shop buys and sells in quantities,
// the day summary shows coins earned and spent, and the Bag sits above Cabin next to the actions.
const SIDE = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };
const UP = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

module.exports = async (t, H) => {
  const p = await t.open(SIDE);
  await H.restoredKettle(p);

  // Fuel and hull use per distance: sail east from the harbor for a few seconds
  const used = await p.evaluate(async () => {
    const S = HD.S;
    S.fuel = 100;
    S.hull = 100;
    const x0 = S.boatX;
    HD.I.r = 1;
    await new Promise(r => setTimeout(r, 3000));
    HD.I.r = 0;
    return { dist: Math.abs(S.boatX - x0), fuel: 100 - S.fuel, hull: 100 - S.hull };
  });
  const perFuel = used.dist / used.fuel;
  t.ok(used.dist > 100, `the Kettle sailed (${Math.round(used.dist)} units)`);
  t.ok(perFuel > 180 && perFuel < 260, `one unit of fuel lasts about 200 units of sea (${Math.round(perFuel)})`);
  t.ok(used.dist / used.hull > 1300, `the hull wears about one point per 1,560 units (${Math.round(used.dist / used.hull)})`);

  // A worn hull no longer slows the Kettle
  const speeds = await p.evaluate(() => {
    HD.S.hull = 100;
    const a = seaCruiseSpeed(false);
    HD.S.hull = 10;
    const b = seaCruiseSpeed(false);
    HD.S.hull = 100;
    return [a, b];
  });
  t.eq(speeds[0], speeds[1], 'a worn hull sails as fast as a sound one');

  // An empty tank away from the harbor: the engine stops and the big button offers a free tow
  await p.evaluate(() => {
    HD.B.v = 0;
    HD.S.boatX = DOCKS[0].x + 900;
    camX = seaCameraX();
    HD.S.fuel = 0;
    HD.S.coins = 0;
  });
  t.eq(await p.evaluate(() => seaCruiseSpeed(false)), 30, 'an empty tank lets the Kettle crawl at 30');
  const crawl = await p.evaluate(async () => {
    const x0 = HD.S.boatX;
    HD.I.r = 1;
    await new Promise(r => setTimeout(r, 1500));
    HD.I.r = 0;
    HD.B.v = 0;
    return HD.S.boatX - x0;
  });
  t.ok(crawl > 10 && crawl < 60, `the Kettle crawls slowly on an empty tank (${Math.round(crawl)} units in 1.5 s)`);
  await H.until(p, () => document.getElementById('bAct').textContent.includes('Call a tow'));
  t.ok(true, 'the big button says Call a tow');
  t.ok(await p.evaluate(() => !/Infinity|NaN/.test(document.getElementById('ringBar').textContent)), 'the ring bar shows no impossible times on an empty tank');
  await H.shot(p, 'economy-tow-button');
  await p.locator('#bAct').tap();
  await H.until(p, () => Math.abs(HD.S.boatX - DOCKS[0].x) < 2);
  t.eq(await p.evaluate(() => [HD.S.coins, nearDock() && nearDock().id]), [0, 'harbor'], 'the tow is free and ends at Lantern Harbor');
  t.ok(await p.evaluate(() => !actions().some(a => a.label === 'Call a tow')), 'no tow is offered at the harbor');

  // The fuel row: +25 and Fill up, priced at 0.8 a unit
  await p.evaluate(() => {
    HD.S.coins = 500;
    HD.S.fuel = 40;
    HD.S.day = 9;
    HD.openHarbor('buy');
  });
  await H.until(p, H.PANEL);
  t.eq(await p.locator('#fuel-row [data-act=fuel]').allTextContents(), ['+25 · 20', 'Fill up · 48'], 'fuel sells by 25 units or a full tank');
  await p.locator('#fuel-row [data-n="25"]').tap();
  t.eq(await p.evaluate(() => [HD.S.fuel, HD.S.coins]), [65, 480], '+25 adds 25 units for 20 coins');

  // Quantity buttons: sell 1, 5 or all; buy 1, 5 or 10
  await p.evaluate(() => {
    HD.S.hold = Array.from({ length: 7 }, () => ({ id: 'puffcod', stars: 1 }));
    HD.S.items.radish = 3;
    HD.openHarbor('sell');
  });
  t.eq(await p.locator('#pB [data-act=sellf][data-id=puffcod]').allTextContents(), ['Sell 1', 'Sell 5', 'All 7'], 'seven fish offer Sell 1, Sell 5 and All 7');
  t.eq(await p.locator('#pB [data-act=sellm][data-id=radish]').allTextContents(), ['Sell 1', 'All 3'], 'three crops offer Sell 1 and All 3');
  await H.shot(p, 'economy-sell-quantities');
  await p.locator('#pB [data-act=sellf][data-id=puffcod][data-n="5"]').tap();
  t.eq(await p.evaluate(() => HD.S.hold.length), 2, 'Sell 5 sells five fish');
  await p.locator('#pB [data-act=sellm][data-id=radish][data-n="3"]').tap();
  t.eq(await p.evaluate(() => HD.S.items.radish), 0, 'All 3 sells every crop');
  await p.evaluate(() => HD.openHarbor('buy'));
  const bait0 = await p.evaluate(() => [HD.S.items.bait || 0, HD.S.coins]);
  t.eq(await p.locator('#pB [data-act=buyi][data-id=bait]').allTextContents(), ['25 coins', '×5 · 125', '×10 · 250'], 'bait can be bought one, five or ten packs at a time');
  await p.locator('#pB [data-act=buyi][data-id=bait][data-n="5"]').tap();
  t.eq(await p.evaluate(b => [HD.S.items.bait - b[0], b[1] - HD.S.coins], bait0), [25, 125], '×5 buys five packs of five');
  t.ok((await p.locator('#pB [data-act=buys]').count()) >= 3, 'seeds offer quantity buttons too');
  await H.closePanels(p);

  // Free fuel each morning in the first week, and Earned · Spent in the day summary
  await p.evaluate(() => {
    HD.S.day = 3;
    HD.S.fuel = 20;
    HD.S.coins = 100;
  });
  await H.wait(p, 200);
  await p.evaluate(() => {
    HD.S.td.coins = 0;
    HD.S.td.spent = 0;
  });
  await p.evaluate(() => {
    HD.S.coins += 60; // a sale
  });
  await H.wait(p, 200);
  await p.evaluate(() => {
    HD.S.coins -= 25; // a purchase
  });
  await H.wait(p, 200);
  t.eq(await p.evaluate(() => [HD.S.td.coins, HD.S.td.spent]), [60, 25], 'the day counts coins earned and spent');
  await p.evaluate(() => HD.sleep());
  await H.until(p, H.PANEL);
  const sum = await p.locator('#pB').textContent();
  t.ok(sum.includes('+60 · −25') && sum.includes('coins earned · spent'), 'the day summary shows +60 · −25 coins earned · spent');
  t.ok(sum.includes('Marisol topped up the fuel tank'), 'the summary says Marisol filled the tank');
  t.eq(await p.evaluate(() => HD.S.fuel), 100, 'the tank is full on a first-week morning');
  await H.shot(p, 'economy-day-summary');
  await H.closePanels(p);
  await p.evaluate(() => {
    HD.S.day = 8;
    HD.S.fuel = 20;
    HD.newDay(false);
  });
  t.eq(await p.evaluate(() => HD.S.fuel), 20, 'from day 9 on the tank is no longer filled for free');
  await H.closePanels(p);

  // The Bag sits above Cabin, clear of Cabin and Cast, in both hands and orientations
  const clear = async (pg, label) => {
    const [bag, cab, act] = await Promise.all(['#baggrp', '#bCabin', '#bAct'].map(s => pg.locator(s).boundingBox()));
    const hit = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
    t.ok(!hit(bag, cab) && !hit(bag, act), `${label}: the Bag does not overlap Cabin or the action button`);
    t.ok(bag.y + bag.height <= cab.y + 2 && Math.abs(bag.x + bag.width / 2 - (cab.x + cab.width / 2)) < cab.width, `${label}: the Bag sits above Cabin`);
  };
  await clear(p, 'sideways');
  await p.evaluate(() => {
    setHand('left');
  });
  await H.wait(p, 100);
  await clear(p, 'sideways, left hand');
  await H.shot(p, 'economy-bag-left');
  await p.evaluate(() => setHand('right'));

  const q = await t.open(UP);
  await H.restoredKettle(q);
  await clear(q, 'upright');
  await H.shot(q, 'economy-bag-upright');
};
