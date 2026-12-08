// 0.5 life around the Kettle (js/12b-life.js, data in js/03b-life-data.js):
// friends follow a daily routine and say short lines out loud, Pip wants breakfast and finds things,
// and the harbor cat naps on the crates.
const HX = 430;

module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  await H.restoredKettle(p);
  const ev = (f, a) => p.evaluate(f, a);
  const toast = () => p.textContent('#toast');
  const atHarbor = async (min, extra) => {
    await ev(([m, x]) => { HD.S.boatX = x; HD.B.v = 0; HD.S.time = m; }, [min, HX + 40]);
    await H.wait(p, extra || 1500);
  };

  // 1. routines: Tobi takes his lunch at Marisol's fish tank; Marisol sweeps the dock
  await atHarbor(12 * 60, 7000);
  const tobi = await ev(() => HD.npcX('tobi'));
  t.ok(Math.abs(tobi - (HX - 245)) < 2, `at noon Tobi has walked to the fish tank (x ${Math.round(tobi)})`);
  const m1 = await ev(() => HD.npcX('marisol')); await H.wait(p, 1200);
  const m2 = await ev(() => HD.npcX('marisol'));
  t.ok(m1 !== m2 && m2 >= HX - 201 && m2 <= HX - 139, 'Marisol sweeps back and forth along the dock');
  await atHarbor(10 * 60, 7000);
  t.ok(Math.abs((await ev(() => HD.npcX('tobi'))) - (HX - 120)) < 2, 'at 10 AM Tobi is back at his slipway');

  // 2. chatter: someone near says something within a few seconds
  let said = null;
  for (let i = 0; i < 20 && !said; i++) { await H.wait(p, 1000); said = await ev(() => HD.talk.id && HD.talk.text); }
  t.ok(!!said, `a friend says something out loud (${said})`);
  await H.shot(p, 'life-chatter');

  // 3. Pip's breakfast
  await ev(() => { const S = HD.S; S.pip.fed = 0; S.pip.find = null; S.items.kelp = 0; S.hold = []; S.boatX = 1200; HD.B.v = 0; S.time = 9 * 60; });
  await H.wait(p, 1500);
  t.eq(await p.textContent('#bAct2'), 'Feed Pip', 'a hungry Pip shows up as the small action button');
  await p.click('#bAct2'); await H.wait(p, 200);
  t.ok((await toast()).includes('Pip would like breakfast'), 'with nothing to eat aboard, he says what he likes');
  await ev(() => { HD.S.items.kelp = 2; });
  const rx = await ev(() => HD.PIP.rx);
  await H.tapLocal(p, rx, -143); await H.wait(p, 300);
  t.eq(await ev(() => [HD.S.pip.fed === HD.S.day, HD.S.items.kelp]), [true, 1], 'tapping Pip feeds him a kelp');
  t.ok(!(await p.isVisible('#bAct2')), 'then the button goes away');
  await ev(() => { HD.S.pip.find = 'shell'; HD.S.items.shell = 0; }); await H.wait(p, 300);
  t.eq(await p.textContent('#bAct2'), "Pip's find", 'when he has found something, the button says so');
  await p.click('#bAct2'); await H.wait(p, 200);
  t.eq(await ev(() => [HD.S.items.shell, HD.S.pip.find]), [1, null], 'and you get it');
  // the morning after a breakfast he finds something about 40% of the time
  const finds = await ev(() => {
    let n = 0;
    for (let i = 0; i < 400; i++) { HD.S.pip.find = null; HD.S.pip.fed = HD.S.day - 1; HD.pipNight(); if (HD.S.pip.find) n++; }
    HD.S.pip.find = null; HD.S.pip.fed = HD.S.day;
    const unfed = (() => { HD.S.pip.fed = HD.S.day - 3; HD.pipNight(); return HD.S.pip.find; })();
    HD.S.pip.fed = HD.S.day;
    return [n, unfed];
  });
  t.ok(finds[0] > 110 && finds[0] < 220, `finds come now and then (${finds[0]} of 400 mornings)`);
  t.eq(finds[1], null, 'no breakfast yesterday, no find');
  // a great catch: Pip dances when you're back on deck
  await ev(() => { HD.PIP.proud = true; }); await H.wait(p, 300);
  t.ok((await toast()).includes('Pip dances'), 'after a great catch Pip dances on the roof');

  // 4. indoors Pip follows when asked
  await ev(() => { HD.S.pip.fed = HD.S.day; HD.S.pip.follow = true; HD.enterCabin(); HD.CH.x = -60; }); await H.wait(p, 1200);
  await ev(() => { HD.I.r = 1; }); await H.wait(p, 1800); await ev(() => { HD.I.r = 0; }); await H.wait(p, 1500);
  const f = await ev(() => [HD.CH.x, HD.PIP.x, HD.PIP.f]);
  t.ok(f[2] === 0 && Math.abs(f[0] - f[1]) < 24, `Pip follows you along the deck (you ${Math.round(f[0])}, Pip ${Math.round(f[1])})`);
  await H.shot(p, 'life-pip-indoors');
  await ev(() => HD.leaveCabin());

  // 5. the harbor cat
  await atHarbor(11 * 60);
  await H.tapLocal(p, HX - 129 - (HX + 40), -55); await H.wait(p, 300);
  t.eq(await p.locator('#pT').textContent(), 'Harbor cat', 'tapping the napping cat opens the introduction');
  t.ok((await p.locator('#pB').textContent()).includes('opens one eye'), 'the cat still has its napping reaction');
};
