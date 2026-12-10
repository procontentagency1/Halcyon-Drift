// Alpha 0.4 systems on a new game: Tobi's restoration jobs, the engine limit, the hull patch,
// the seed stall and the season turning (crops wither into Compost).
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  const ev = f => p.evaluate(f);
  await H.closePanels(p);
  await ev(() => { const S = HD.S; S.leg.tarp = 1; S.leg.clutter = []; S.coins = 3000; S.items = { driftwood: 30, kelp: 9, scales: 5, glass: 2 }; S.tips.tarpsail = 1; });

  // --- Tobi: one job at a time, finished overnight
  await ev(() => HD.openHarbor('tobi')); await H.wait(p, 300);
  await H.shot(p, 'kettle-tobi');
  t.ok(!(await p.$eval('[data-act=rest][data-id=upper]', b => b.disabled)), 'Tobi offers to open the galley');
  await p.click('[data-act=rest][data-id=upper]');
  t.eq(await ev(() => HD.S.leg.pend), 'upper', 'the galley job is pending');
  t.ok(await p.$eval('[data-act=rest][data-id=engine]', b => b.disabled), 'other jobs wait while one is pending');
  t.eq(await ev(() => [HD.S.coins, HD.S.items.driftwood]), [2850, 24], 'the job costs 150 coins and 6 driftwood');
  await ev(() => HD.sleep()); await H.wait(p, 400);
  t.ok((await p.textContent('#pB')).includes('Tobi finished overnight'), 'the morning summary says Tobi finished');
  t.eq(await ev(() => [HD.S.leg.rest.upper, HD.S.leg.pend]), [1, null], 'the galley is open the next morning');
  await H.closePanels(p);

  // --- engine: before Tobi patches it, the Kettle stops before Coral Mesas
  // hold ▶, closing anything that pops up on the way (a logbook page you sail over opens a panel)
  const sail = async ms => { await p.keyboard.down('d'); for (let i = 0; i < ms / 250; i++) { await H.wait(p, 250); if (await H.panelOpen(p)) { await p.keyboard.up('d'); await H.closePanels(p); await p.keyboard.down('d'); } } await p.keyboard.up('d'); };
  await ev(() => { HD.S.boatX = 2060; HD.S.time = 600; HD.B.v = 0; });
  await sail(3500);
  t.eq(Math.round(await ev(() => HD.S.boatX)), 2110, 'unpatched engine: the Kettle stops at the edge of the Shallows');
  await ev(() => { HD.S.leg.rest.engine = 1; });
  await sail(2500);
  t.ok(await ev(() => HD.S.boatX > 2200), 'patched engine: the Kettle sails into Coral Mesas');
  await H.closePanels(p);

  // --- hull: self-patch with 2 driftwood, +10, never past 70 before re-planking
  await ev(() => { HD.S.hull = 55; HD.openLog('kettle'); }); await H.wait(p, 300);
  await H.shot(p, 'kettle-log');
  await p.click('[data-act=patch]'); await H.wait(p, 200);
  t.eq(Math.round(await ev(() => HD.S.hull)), 65, 'a patch adds 10 hull');
  await ev(() => { HD.S.hull = 66; HD.openLog('kettle'); }); await H.wait(p, 200);
  await p.click('[data-act=patch]'); await H.wait(p, 200);
  t.eq(Math.round(await ev(() => HD.S.hull)), 70, 'hull stops at 70 until Tobi re-planks it');
  t.eq(await ev(() => HD.S.leg.patched), 1, 'patched boards show on the hull');
  await H.closePanels(p);

  // --- seed stall: buy, and warn when a crop cannot ripen before the season ends
  await ev(() => { HD.S.day = 15; HD.openHarbor('buy'); }); await H.wait(p, 300);
  const late = await p.$$eval('.row', rows => rows.filter(r => r.textContent.includes("won't ripen")).map(r => r.querySelector('.nm').textContent));
  t.eq(late, ['Moonbean seeds', 'Coral cauliflower seeds'], 'day 15: only the slow crops get the "won\'t ripen" warning');
  await p.click('[data-act=buys][data-id=lettuce][data-n="5"]');
  t.eq(await ev(() => HD.S.seeds.lettuce), 5, 'buying ×5 lettuce seeds');
  await H.shot(p, 'kettle-seed-stall');
  await H.closePanels(p);

  // --- season turn: everything still growing withers into Compost
  await ev(() => { const S = HD.S; S.day = 20; S.items.compost = 0;
    S.gd.pots[0] = { st: 'crop', crop: 'cauli', age: 2, wat: 1, g: 0, m: 0 }; S.gd.pots[1] = { st: 'crop', crop: 'radish', age: 1, wat: 1, g: 0, m: 0 }; });
  await ev(() => HD.sleep()); await H.wait(p, 200); await H.closePanels(p);
  t.eq(await ev(() => HD.S.day), 21, 'day 21: the last day of Spring');
  await ev(() => { HD.S.gd.pots[0].wat = 1; HD.sleep(); }); await H.wait(p, 300);
  t.ok((await p.textContent('#pB')).includes('withered'), 'the morning summary explains the withering');
  t.eq(await ev(() => HD.S.gd.pots.slice(0, 2).map(c => c.st)), ['empty', 'empty'], 'both crops are gone');
  t.eq(await ev(() => HD.S.items.compost), 2, 'each withered crop became 1 Compost');
  await H.closePanels(p);
  await ev(() => HD.openHarbor('buy')); await H.wait(p, 200);
  t.ok(!(await p.$('[data-act=buys][data-id=radish]')), 'Summer: no Spring seeds for sale');
};
