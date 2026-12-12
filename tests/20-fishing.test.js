// 0.6.2 fishing that forgives: common fish (easy: 1) bite longer and never snap the line; rare fish and
// Ama's Daughter keep their challenge; glow bait is used only when a fish is landed; Relaxed fishing
// makes every fish but the legends forgiving; a tip after the third lost fish.
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  await H.restoredKettle(p);
  await p.evaluate(() => { HD.W.pick.length = 0; HD.S.boatX = 1500; HD.S.items.bait = 3; HD.startDive(); });
  await H.until(p, () => HD.scene === 'dive', null, 3000);
  t.eq(await p.evaluate(() => FISH.filter(f => f.easy).map(f => f.id)), ['glassfin', 'puffcod', 'ribbon', 'mossback', 'lanterneel', 'wrasse', 'prismsmelt'], 'the seven fish under 75 coins are common');

  // put a chosen fish on the line, nibbling, and wait for the bite
  const bite = async id => {
    await p.evaluate(id => {
      const D = HD.D; D.reel = null;
      // The real cast may already have a fish swimming to the line. Isolate the chosen bite.
      for (const fish of D.fish) if (fish.st === 'come') fish.st = 'swim';
      const f = D.fish[0]; f.f = FISH.find(x => x.id === id); f.st = 'nib';
      D.eng = f; D.state = 'nib'; D.nib = 0.05;
    }, id);
    // Sample the window on the first bite frame. A second browser round trip can consume
    // the entire 100 ms margin while the game is already counting the window down.
    const biteFrame = await p.waitForFunction(() => HD.D.state === 'bite' && HD.D.win, null, { timeout: 2000 });
    return biteFrame.jsonValue();
  };
  // hook, then hold the reel for ms; returns the state and the line's tension
  const reel = async ms => {
    await p.evaluate(() => { hook(); HD.I.act = 1; });
    // stop watching as soon as the line breaks: another fish may bite soon after
    await H.until(p, () => HD.D.state !== 'reel', null, ms);
    const r = await p.evaluate(() => [HD.D.state, HD.D.reel ? Math.round(HD.D.reel.ten) : null]);
    await p.evaluate(() => { HD.I.act = 0; });
    return r;
  };

  const winEasy = await bite('puffcod');
  t.ok(winEasy > 1.5, `a common fish gives a longer moment to hook (${winEasy.toFixed(2)} s)`);
  const [stEasy, tenEasy] = await reel(5000);
  t.eq(stEasy, 'reel', 'held too long, a common fish stays on the line');
  t.ok(tenEasy <= 97, 'its tension stops just short of breaking');
  t.eq(await p.evaluate(() => HD.S.items.bait), 3, 'hooking uses no bait');
  await p.evaluate(() => miss('test'));
  t.eq(await p.evaluate(() => HD.S.items.bait), 3, 'a lost fish keeps its bait');

  const winRare = await bite('sunsnapper');
  t.ok(winRare < 1.2, 'a rare fish keeps the short window');
  const [stRare] = await reel(6000);
  t.eq(stRare, 'aim', 'held too long, a rare fish snaps the line');

  // landing a fish uses one bait
  await bite('glassfin');
  await p.evaluate(() => { hook(); HD.D.reel.dist = 0.5; HD.I.act = 1; });
  await H.until(p, () => HD.D.state === 'aim', null, 3000);
  await p.evaluate(() => { HD.I.act = 0; });
  t.eq(await p.evaluate(() => [HD.S.items.bait, HD.S.hold.some(f => f.id === 'glassfin')]), [2, true], 'landing a fish uses one glow bait');

  // Relaxed fishing: rare fish forgive too, the legend does not
  await p.evaluate(() => setRelaxed(true));
  t.ok((await bite('sunsnapper')) > 1.5, 'Relaxed fishing: a rare fish gives the longer window');
  t.eq((await reel(6000))[0], 'reel', 'and it never snaps');
  await p.evaluate(() => miss());
  await bite('amadaughter');
  t.eq((await reel(7000))[0], 'aim', "Ama's Daughter still snaps the line, even with Relaxed fishing");
  await p.evaluate(() => setRelaxed(false));

  // the tip after the third lost fish of the session
  await p.evaluate(() => { lostFish = 0; delete HD.S.tips.relaxed; });
  for (let i = 0; i < 3; i++) { await bite('glassfin'); await p.evaluate(() => miss()); }
  await H.until(p, () => document.getElementById('toast').textContent.includes('Relaxed fishing'), null, 4000);
  t.ok((await p.textContent('#toast')).includes('Relaxed fishing at the helm'), 'after three lost fish a tip points to Relaxed fishing');
};
