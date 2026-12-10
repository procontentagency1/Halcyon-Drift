// A brand-new game, played the way a player would, on PC and on a phone:
// letter → Marisol → tarp → scrape → clear the cabin → roof pots → plant → water → a few days → harvest.
module.exports = async (t, H) => {
  for (const [dev, opts] of [['pc', H.PC], ['phone', H.PHONE]]) {
    t.log(`-- ${dev}`);
    const p = await t.open(opts);
    const ev = f => p.evaluate(f);

    t.ok(await H.panelOpen(p), 'the game opens on Grandpa Wren\'s letter');
    t.ok((await p.textContent('#pT')).includes('Grandpa Wren'), 'letter title names Grandpa Wren');
    await H.shot(p, `new-${dev}-1-letter`);
    await H.closePanels(p);
    const s0 = await ev(() => ({ intro: HD.S.intro, met: HD.S.leg.met, seeds: HD.S.seeds.radish, tarp: HD.S.leg.tarp, deb: HD.S.deb.length }));
    t.eq(s0, { intro: 1, met: 1, seeds: 10, tarp: 0, deb: 7 }, 'after the opening: met Marisol, 10 radish seeds, tarp still on, 7 debris');
    t.ok((await ev(() => HD.objective().t)).includes('tarp'), 'objective: pull the tarp off');
    await H.shot(p, `new-${dev}-2-tarp`);

    // sailing is blocked under the tarp
    const x0 = await ev(() => HD.S.boatX);
    await ev(() => { HD.I.r = 1; }); await H.wait(p, 800); await ev(() => { HD.I.r = 0; });
    t.ok(Math.abs((await ev(() => HD.S.boatX)) - x0) < 1, 'the Kettle cannot sail with the tarp on');

    // tap the boat: tarp comes off
    await H.tapLocal(p, 0, -60); await H.wait(p, 400);
    t.eq(await ev(() => HD.S.leg.tarp), 1, 'tapping the Kettle pulls the tarp off');
    await H.shot(p, `new-${dev}-3-uncovered`);

    // scrape one debris spot: costs 2 energy, gives an item
    const before = await ev(() => ({ n: HD.S.deb.length, sta: HD.S.stamina, t: HD.S.deb[0].t }));
    const spot = await ev(() => { const s = HD.DSL[HD.S.deb[0].s]; return [s.x, s.y]; });
    await H.tapLocal(p, spot[0], spot[1]); await H.wait(p, 300);
    const after = await ev(() => ({ n: HD.S.deb.length, sta: HD.S.stamina }));
    t.eq(after.n, before.n - 1, `scraping removes the ${before.t}`);
    t.ok(Math.abs(before.sta - after.sta - 2) < .01, 'scraping costs 2 energy');
    await H.closePanels(p);

    // cabin: the bed is buried until the clutter is cleared
    await ev(() => HD.enterCabin()); await H.wait(p, 1500);
    t.eq(await ev(() => HD.scene), 'cabin', 'the cabin opens once the tarp is off');
    await H.shot(p, `new-${dev}-4-cabin`);
    for (let i = 0; i < 6; i++) {
      const k = await ev(() => HD.S.leg.clutter[0]); if (k === undefined) break;
      const x = await p.evaluate(k => HD.CLUT[k].x, k);
      await H.tapLocal(p, x, -40); await H.wait(p, 2500); await H.closePanels(p);
    }
    t.eq(await ev(() => HD.S.leg.clutter), [], 'all five piles of clutter can be cleared by tapping');
    const it = await ev(() => HD.S.items);
    t.ok(it.tea === 2 && it.driftwood >= 4, 'clearing gives tea (bed) and driftwood (crate)');
    await ev(() => HD.leaveCabin()); await H.wait(p, 1200);

    // roof pots: tap → garden panel; clear, plant, water each pot
    await H.tapLocal(p, -60, -150); await H.wait(p, 500);
    t.ok((await p.textContent('#pT')).startsWith('Garden'), 'tapping the roof pots opens the garden');
    for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { const b = await p.$(`.plot[data-g=pots][data-i="${i}"]`); if (b) await b.click(); await H.wait(p, 120); }
    await H.shot(p, `new-${dev}-5-planted`);
    const pots = await ev(() => HD.S.gd.pots);
    t.ok(pots.every(c => c.crop === 'radish' && c.wat === 1), 'each pot: cleared, planted with radish, watered');
    t.eq(await ev(() => HD.S.seeds.radish), 6, '4 seeds used');
    await H.closePanels(p);

    // radish takes 4 watered days
    for (let d = 0; d < 4; d++) { await ev(() => { HD.S.gd.pots.forEach(c => { if (c.crop) c.wat = 1; }); HD.sleep(); }); await H.wait(p, 150); await H.closePanels(p); }
    t.ok(await ev(() => HD.S.gd.pots.every(c => c.age >= 4)), 'radishes are ripe after 4 watered days');
    t.ok(await ev(() => HD.S.deb.length > 6 && HD.S.deb.length <= 8), 'debris grows back overnight, capped at 8');
    await H.tapLocal(p, -60, -150); await H.wait(p, 400);
    const hb = await p.$('[data-g=harvall]:not([disabled])');
    if (hb) await hb.click(); await H.wait(p, 200);
    t.ok(await ev(() => (HD.S.items.radish || 0) >= 4), 'Harvest all puts the radishes in the Bag');
    await H.shot(p, `new-${dev}-6-harvest`);
    const money = await ev(() => HD.S.coins);
    const harvestValue = await ev(() => Object.entries(cropLots('radish')).reduce((total, [grade, count]) => total + cropPrice('radish', grade) * count, 0));
    await p.getByRole('button', { name: 'Sell at Marisol’s' }).click();
    const sales = p.locator('[data-act=sellm][data-id=radish]');
    while (await sales.count()) await sales.last().click();
    t.eq(await ev(() => HD.S.coins), money + harvestValue, 'the opening crop becomes coins at Marisol’s');
    await H.closePanels(p);
  }
};
