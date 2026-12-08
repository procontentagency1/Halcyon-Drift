// A save from before alpha 0.4 (no `leg`, `gd`, `seeds`, `deb`) must load as a restored Kettle,
// keep the player's progress, and get the roof pots, the raft and 10 radish seeds as a gift.
// Also: a 0.4 save survives a reload unchanged.
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  const ev = f => p.evaluate(f);

  // Make a pre-0.4 save: the 0.4 state minus every field 0.4 added, with some progress in it.
  await ev(() => {
    const o = JSON.parse(JSON.stringify(HD.S));
    for (const k of ['leg', 'gd', 'seeds', 'deb', 'news', 'pets']) delete o[k];
    delete o.upg.scraper;
    delete o.pip.follow;
    Object.assign(o, { intro: 1, day: 9, coins: 900, hull: 95, items: { driftwood: 12, kelp: 5 }, met: { pell: 1 } });
    localStorage.setItem('halcyon-drift-alpha-1', JSON.stringify(o));
    // the game saves when the page hides (on reload too); stop this page from overwriting the old save
    Storage.prototype.setItem = () => {};
  });
  await p.reload(); await H.wait(p, 1600);

  t.ok(!(await H.panelOpen(p)), 'an old save skips the opening letter');
  const s = await ev(() => ({ day: HD.S.day, coins: HD.S.coins, hull: HD.S.hull, wood: HD.S.items.driftwood, leg: HD.S.leg, seeds: HD.S.seeds,
    pots: HD.S.gd.pots.map(c => c.st), raft: HD.S.gd.raft.length, deb: HD.S.deb.length, scraper: HD.S.upg.scraper, news: HD.S.news }));
  t.eq([s.day, s.coins, s.wood], [9, 900, 12], 'progress is kept (day, coins, items)');
  t.eq(s.leg.tarp, 1, 'tarp is already off');
  t.eq(s.leg.clutter, [], 'cabin is already clear');
  t.eq(s.leg.rest, { upper: 1, engine: 1, hull: 1, mast: 1 }, 'every restoration job counts as done');
  t.eq(await ev(() => [HD.S.pets.companions, HD.S.pip.follow]), [[], false], 'older saves start with empty pet spaces and Pip stays by default');
  t.eq(s.hull, 95, 'hull is not clamped to 70, because the hull is restored');
  t.eq(s.seeds, { radish: 10 }, 'gift: 10 radish seeds');
  t.eq(s.pots, ['empty', 'empty', 'empty', 'empty'], 'gift: 4 clean roof pots');
  t.eq(s.raft, 24, 'the raft has 24 spots');
  t.eq(s.deb, 0, 'no debris on the first load');
  t.eq(s.scraper, 0, 'scraper upgrade starts at level 0');
  t.eq(s.news, null, 'the gift notice is shown once and cleared');
  await H.wait(p, 800);
  t.ok((await p.textContent('#toast')).includes('roof pots'), 'a toast tells the player about the gift');
  await H.shot(p, 'save-old-migrated');

  // A 0.4 save round-trips: change things, save, reload, compare.
  await ev(() => { const S = HD.S; S.gd.pots[0] = { st: 'crop', crop: 'radish', age: 2, wat: 1, g: 0, m: 0 }; S.leg.pend = 'mast'; S.deb = [{ s: 3, t: 'moss' }]; HD.save(); });
  const before = await ev(() => JSON.stringify({ gd: HD.S.gd, leg: HD.S.leg, deb: HD.S.deb }));
  await p.reload(); await H.wait(p, 1400);
  t.eq(await ev(() => JSON.stringify({ gd: HD.S.gd, leg: HD.S.leg, deb: HD.S.deb })), before, 'a 0.4 save reloads with garden, Kettle and debris unchanged');
};
