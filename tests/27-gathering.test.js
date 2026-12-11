'use strict';
// 0.7.3 hands-on gathering. Part 1: the played actions at the sea sources (hook pull, sickle sweep).

module.exports = async (t, H) => {
  const p = await t.open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await H.restoredKettle(p);
  await p.evaluate(() => { S.year.tools = true; S.boatX = YEAR_SOURCES[0].x; S.stamina = 20; B.v = 0; closePanel(); });
  const state = () => p.evaluate(() => [S.year.sources['log-west']?.taken || 0, S.items.driftwood || 0, S.stamina]);
  const hold = async ms => {
    const b = await p.locator('#bAct').boundingBox();
    await p.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await p.mouse.down();
    await p.waitForTimeout(ms);
    await p.mouse.up();
  };

  t.eq(await p.locator('#bAct').innerText(), 'Pull wood', 'the log jam makes Pull wood the big button');
  const before = await state();
  await hold(80);
  t.eq(await state(), before, 'letting go too soon spends nothing and gives nothing');
  t.eq(await p.evaluate(() => GA), null, 'the pull ends and can be retried at once');

  await p.evaluate(() => { Math.random = () => 0.99; }); // no bonus rolls
  await hold(480);
  let s = await state();
  t.eq([s[0], s[1], s[2]], [before[0] + 1, before[1] + 1, before[2] - 1], 'a release in the green lands one driftwood for one energy');
  await p.screenshot({ path: H.OUT + '/gather-hook-landed-phone.png' });

  await p.evaluate(() => { GA = null; });
  await p.keyboard.down(' ');
  await p.waitForTimeout(300);
  t.ok(await p.evaluate(() => !!GA && GA.hold), 'the keyboard starts a held pull');
  await p.screenshot({ path: H.OUT + '/gather-hook-arc-phone.png', clip: { x: 0, y: 150, width: 390, height: 500 } });
  await p.waitForTimeout(1100);
  t.eq(await p.evaluate(() => GA), null, 'holding past the end lets the line slip');
  await p.keyboard.up(' ');
  s = await state();
  t.eq(s[0], before[0] + 1, 'a slip gives nothing');

  // gold centre: with a lucky roll a clean pull brings a second piece
  await p.evaluate(() => { Math.random = () => 0.1; GA = null; gatherYearSource(YEAR_SOURCES[0]); GA.t = HOOK_ARC * 0.65; hookRelease(); });
  s = await state();
  t.eq([s[0], s[1]], [before[0] + 2, before[1] + 3], 'a clean pull in the gold can bring a free second piece');
  await p.evaluate(() => { Math.random = () => 0.99; });

  // Relaxed: the whole arc is green
  await p.evaluate(() => { S.day += 3; setRelaxed ? setRelaxed(true) : (RELAXED = true); gatherYearSource(YEAR_SOURCES[0]); GA.t = HOOK_ARC * 0.2; hookRelease(); });
  t.ok((await state())[0] >= 1, 'with Relaxed fishing an early release still lands');
  await p.evaluate(() => { RELAXED = false; });

  // a tap on the picture starts a pull and the next tap lets go
  await p.evaluate(() => { S.day += 3; });
  await p.evaluate(() => { gatherYearSource(YEAR_SOURCES[0]); });
  t.ok(await p.evaluate(() => !!GA && !GA.hold), 'a tap starts a pull in tap mode');
  await H.until(p, () => document.querySelector('#bAct').innerText === 'Let go', null, 2000);
  t.eq(await p.locator('#bAct').innerText(), 'Let go', 'the big button says Let go while the line is out');
  await p.evaluate(() => { GA.t = HOOK_ARC * 0.45; gatherYearSource(YEAR_SOURCES[0]); });
  t.eq(await p.evaluate(() => GA), null, 'the next press lets go');

  // sailing away cancels without cost
  const e0 = (await state())[2];
  await p.evaluate(() => { S.day += 3; gatherYearSource(YEAR_SOURCES[0]); S.boatX += 300; });
  await p.waitForTimeout(250);
  t.eq([await p.evaluate(() => GA), (await state())[2]], [null, e0], 'leaving the log jam cancels the pull for free');

  // sickle sweeps
  await p.evaluate(() => { S.boatX = YEAR_SOURCES[1].x; S.items.kelp = 0; S.items.shell = 0; S.stamina = 20; Math.random = () => 0.1; });
  await p.waitForTimeout(200);
  const k = await p.evaluate(() => {
    const src = YEAR_SOURCES[1];
    T = Math.PI * 0.5 / 2.4 - src.x * 0.013 / 2.4 + 100 * Math.PI * 2 / 2.4; // the top of the sway
    sickleSweep(src);
    return [S.items.kelp, S.items.shell || 0];
  });
  t.eq(k, [1, 1], 'a sweep at the top of the sway is a clean cut and can catch a shell');
  const k2 = await p.evaluate(() => {
    const src = YEAR_SOURCES[1];
    T = -Math.PI * 0.5 / 2.4 - src.x * 0.013 / 2.4 + 100 * Math.PI * 2 / 2.4;
    sickleSweep(src);
    return [S.items.kelp, S.items.shell || 0];
  });
  t.eq(k2, [2, 1], 'any other sweep still cuts one kelp and no shell');

  // the day's gathering line
  t.ok(await p.evaluate(() => /Gathered today: .*driftwood/.test(gatheredLine())), 'the day summary line lists what was gathered');
  t.eq(await p.evaluate(() => { newDay(false); return S.td.gath; }), {}, 'the tally starts empty each morning');
  await p.screenshot({ path: H.OUT + '/gather-kelp-phone.png' });

  // ---- part 2: coral stone ----
  t.eq(await p.evaluate(() => [ITEMS.coralstone.sell, ITEMS.coralstone.fallback]), [3, 10], 'coral stone sells for 3 and Marisol stocks it at 10');
  t.eq(await p.evaluate(() => [FURN.coralplanter.craft, FURN.stonelantern.craft, FURN.coralplanter.comfort, FURN.stonelantern.light]),
    [{ coralstone: 4, kelp: 1 }, { coralstone: 3, glass: 1 }, 3, 1], 'the coral planter and the stone lantern use the specified recipes');
  t.eq(await p.evaluate(() => [RECIPES_CRAFT.includes('coralplanter'), RECIPES_CRAFT.includes('stonelantern')]), [true, true], 'both crafts are on the workbench list');
  const craft = await p.evaluate(() => {
    S.items.coralstone = 4; S.items.kelp = 1; S.items.glass = 1;
    openCraft();
    const text = document.querySelector('#pB').innerText;
    return [/Coral planter/.test(text), /Stone lantern/.test(text), missingCost({ coralstone: 3 })];
  });
  t.eq(craft, [true, true, null], 'the workbench lists both crafts and nothing is missing with the stone in the Bag');
  t.eq(await p.evaluate(() => { S.items.coralstone = 0; return missingCost({ coralstone: 3 }); }), 30, 'Marisol fills a coral stone gap at 10 coins each');
  await p.evaluate(() => closePanel());
  // requests: no coral stone asked for before the islet has been visited, then 3 to 5 at a time
  const reqs = await p.evaluate(() => {
    const out = { before: [], after: [] };
    S.islet.seen = 0;
    for (let d = 1; d <= 60; d++) { S.day = d; makeReq(); if (S.req.item === 'coralstone' || FURN[S.req.item]?.craft?.coralstone) out.before.push(d); }
    S.islet.seen = 1;
    for (let d = 1; d <= 120; d++) { S.day = d; makeReq(); if (S.req.item === 'coralstone') out.after.push(S.req.n); }
    return out;
  });
  t.eq(reqs.before, [], 'coral stone is never requested before the islet has been seen');
  t.ok(reqs.after.length > 0 && reqs.after.every(n => n >= 3 && n <= 5), 'after the first visit it is requested 3 to 5 at a time');
  t.ok(await p.evaluate(() => validYearRequest({ day: 4, npc: 'marisol', n: 4, done: 0, kind: 'craft', item: 'coralstone' })), 'a coral stone request validates');
  await p.screenshot({ path: H.OUT + '/gather-coral-craft-phone.png' });

  // saved fields: an old save has no islet, a new one round-trips, a broken one is refused
  const sv = await p.evaluate(() => {
    const o = JSON.parse(JSON.stringify(S));
    const code = x => 'HD1:' + btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(x))));
    delete o.islet;
    const old = !!readSaveCode(code(o));
    o.islet = { seen: 1, snags: { a: { day: 4, left: 2 } }, rocks: {}, glints: { day: 4, taken: [0, 2] }, pool: 4 };
    const good = !!readSaveCode(code(o));
    o.islet.rocks = { b: { day: 'x', left: 9 } };
    const bad = !!readSaveCode(code(o));
    return [old, good, bad, validIslet(isletState())];
  });
  t.eq(sv, [true, true, false, true], 'an old save imports, a good islet round-trips and a broken one is refused');
};
