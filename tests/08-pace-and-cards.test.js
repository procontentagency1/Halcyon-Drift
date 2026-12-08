// 0.5 foundations.
//  1. Pacing like other farming games: skills and friendships come fast early and slow down later
//     (XPT and FR_AT in js/02-data.js). Older saves keep their levels and hearts.
//  2. Gifts: once a day and twice a week per friend. Friends you ignore drift a little, never below a heart.
//  3. Friend cards: a short card at each friend's place, the full card in the Friends tab.
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  const ev = (f, a) => p.evaluate(f, a);

  // 1a. a 0.4 save (no `pace`) keeps hearts and levels on the new scales
  await ev(() => {
    const o = JSON.parse(JSON.stringify(HD.S));
    delete o.pace;
    o.intro = 1;
    o.fr.tobi.p = 65;        // old scale: 3 hearts and a quarter
    o.fr.marisol.p = 200;    // old scale: 10 hearts
    o.sk = { fishing: 600, sailing: 0 }; // old curve: level 5
    localStorage.setItem('halcyon-drift-alpha-1', JSON.stringify(o));
    Storage.prototype.setItem = () => {};
  });
  await p.reload(); await H.wait(p, 1500);
  const m = await ev(() => ({ t: HD.hrt('tobi'), m: HD.hrt('marisol'), f: HD.slv('fishing'), s: HD.slv('sailing'), xp: HD.S.sk.fishing, tp: HD.S.fr.tobi.p, pace: HD.S.pace }));
  t.eq([m.t, m.m], [3, 10], 'an older save keeps every friend\'s hearts');
  t.eq([m.f, m.s], [5, 1], 'and every skill\'s level');
  t.ok(m.xp >= 1150 && m.xp < 1900, `fishing XP moved onto the new curve, inside level 5 (${m.xp})`);
  t.ok(m.tp > 120 && m.tp < 180, `Tobi keeps his share of the way to heart 4 (${m.tp})`);
  t.eq(m.pace, 1, 'the save is marked as converted, so it is converted once');

  // 1b. the curve itself, on a new game
  const q = await t.open(H.PC);
  await H.restoredKettle(q);
  const lv = await q.evaluate(() => {
    const out = [], S = HD.S;
    for (const xp of [0, 99, 100, 300, 1149, 1150, 6900, 9999, 10000, 50000]) { S.sk.fishing = xp; out.push(HD.slv('fishing')); }
    S.sk.fishing = 0;
    const hs = [];
    for (const pt of [0, 29, 30, 120, 899, 900]) { S.fr.tobi.p = pt; hs.push(HD.hrt('tobi')); }
    S.fr.tobi.p = 0;
    return [out, hs];
  });
  t.eq(lv[0], [1, 1, 2, 3, 4, 5, 9, 9, 10, 10], 'skill levels follow the table (fast at first, slow later)');
  t.eq(lv[1], [0, 0, 1, 3, 9, 10], 'hearts follow the table');
  await q.evaluate(() => { HD.S.sk.fishing = 0; HD.addXP('fishing', 120); });
  t.eq(await q.evaluate(() => HD.slv('fishing')), 2, 'the first catches of the game already give a level');

  // 2. gifts: twice a week
  await q.evaluate(() => { HD.S.items.kelp = 9; HD.S.day = 1; HD.S.time = 600; });
  const giftTo = async who => {
    await q.evaluate(() => HD.openHarbor('friends'));
    const b = `#npc-${who} [data-act=giftpick]`;
    if (await q.$eval(b, e => e.disabled)) return q.textContent(b);
    await q.click(b); await H.wait(q, 100);
    await q.click(`#pB [data-act=give][data-id=kelp]`); await H.wait(q, 100);
    return 'given';
  };
  t.eq(await giftTo('marisol'), 'given', 'day 1: a gift');
  t.eq(await q.textContent('#npc-marisol [data-act=giftpick]'), 'Gift given today', 'only one a day');
  await q.evaluate(() => { HD.S.day = 2; });
  t.eq(await giftTo('marisol'), 'given', 'day 2: a second gift');
  await q.evaluate(() => { HD.S.day = 3; });
  t.eq(await giftTo('marisol'), 'Two gifts this week', 'day 3: the week\'s two gifts are used');
  t.eq(await giftTo('tobi'), 'given', 'the limit is per friend');
  await q.evaluate(() => { HD.S.day = 8; });
  t.eq(await giftTo('marisol'), 'given', 'a new week: gifts again');
  await H.closePanels(q);

  // 2b. drifting
  const drift = await q.evaluate(() => {
    const f = HD.S.fr.tobi;
    f.p = 140; f.t = HD.S.day - 2; HD.newDay(); const a = f.p;          // 3 days without a chat
    f.p = 122; f.t = HD.S.day - 5; HD.newDay(); const b = f.p;          // would fall under heart 3 (120)
    f.p = 140; f.t = HD.S.day; HD.newDay(); const c = f.p;              // chatted yesterday
    return [a, b, c];
  });
  t.eq(drift, [136, 120, 140], 'an ignored friend drifts 4 points a night, never below the hearts earned');
  await H.closePanels(q);

  // 3. cards
  await q.evaluate(() => HD.openHarbor('sell'));
  t.ok(await q.isVisible('#npc-marisol.mini [data-act=talk]'), 'Sell starts with Marisol\'s short card');
  t.ok(!(await q.isVisible('#npc-marisol .perk')), 'the short card has no perk list');
  await q.evaluate(() => HD.openHarbor('tobi'));
  t.ok(await q.isVisible('#npc-tobi.mini'), 'the Slipway starts with Tobi\'s short card');
  t.ok(await q.isVisible('#pB [data-act=upg] >> nth=0'), 'and the slipway\'s jobs follow right after');
  await q.evaluate(() => HD.openHarbor('friends'));
  t.eq(await q.$$eval('#pB .npc:not(.mini)', l => l.length), 2, 'Friends shows full cards');
  t.ok(await q.isVisible('#npc-tobi .perk'), 'with perks');
  await H.shot(q, 'cards-friends');
};
