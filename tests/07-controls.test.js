// The action controls: one big button for the nearest thing, a small one for the second thing in reach,
// and taps on what you can see (friends, Tobi's shed, the boarded-up galley).
// Bugs this guards against: Dock hid Cast near the harbor, Clear hid Sleep at the bed, the action button
// in the cabin threw you outside when nothing was near, and Tobi could not be talked to ("ask Tobi").
const AT_HARBOR = HX => ({ boatX: HX + 40 });

module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  await H.restoredKettle(p);
  const visible = sel => p.evaluate(s => { const e = document.querySelector(s); return !!(e && e.offsetParent && getComputedStyle(e).visibility !== 'hidden'); }, sel);
  const title = () => p.evaluate(() => (document.getElementById('panel').hidden ? '' : document.getElementById('pT').textContent));
  const tab = () => p.evaluate(() => { const b = document.querySelector('#pB .tabs [aria-pressed=true]'); return b ? b.textContent : ''; });
  const HX = await p.evaluate(() => 430);
  const toHarbor = async (time = 10 * 60) => {
    await p.evaluate(([x, tm]) => { HD.S.boatX = x; HD.B.v = 0; HD.S.time = tm; }, [AT_HARBOR(HX).boatX, time]);
    await H.wait(p, 1800);
  };

  // 1. near the harbor: Dock is the big button, Cast is still there on the small one
  await toHarbor();
  t.eq(await p.textContent('#bAct'), 'Dock', 'near the harbor the big button docks');
  t.ok(await visible('#bAct2'), 'a second, small action button shows');
  t.eq(await p.textContent('#bAct2'), 'Cast', 'and it offers Cast, so you can fish by the harbor');
  await p.click('#bAct2'); await H.wait(p, 600);
  t.eq(await p.evaluate(() => HD.scene), 'dive', 'pressing it casts');
  await p.evaluate(() => { HD.D.eng = HD.D.fish[0]; HD.D.eng.st = 'nib'; HD.D.state = 'bite'; HD.D.win = 2; });
  const hookBox = await p.locator('#bAct').boundingBox();
  await p.mouse.move(hookBox.x + hookBox.width / 2, hookBox.y + hookBox.height / 2);
  await p.mouse.down();
  t.eq(await p.evaluate(() => [HD.D.state, HD.I.act]), ['reel', 1], 'holding still hooks and reels');
  await p.mouse.up();
  t.eq(await p.evaluate(() => [HD.D.state, HD.I.act]), ['reel', 0], 'releasing stops reeling without ending the dive');
  await p.evaluate(() => { HD.D.state = 'aim'; HD.onAction(); }); await H.wait(p, 1500);
  t.eq(await p.evaluate(() => HD.scene), 'sea', 'reel up returns to the sea');

  // 2. away from everything only one button shows
  await p.evaluate(() => { HD.S.boatX = 1200; HD.B.v = 0; }); await H.wait(p, 1200);
  t.ok(!(await visible('#bAct2')), 'out at sea only the big button shows');

  // 3. tap Tobi: his slipway opens with a Chat button that works
  await toHarbor();
  await H.tapLocal(p, HX - 120 - (HX + 40), -46);
  await H.wait(p, 300);
  t.eq(await title(), 'Lantern Harbor', 'tapping Tobi opens the harbor');
  t.eq(await tab(), 'Slipway', 'on the Slipway tab');
  await p.click('#pB [data-act=talk][data-npc=tobi]'); await H.wait(p, 300);
  t.eq(await tab(), 'Slipway', 'chatting keeps you on the Slipway');
  t.eq(await p.textContent('#pB [data-act=talk][data-npc=tobi]'), 'Chatted today', 'the chat counted');
  await H.closePanels(p);

  // 4. tap Marisol: friends tab
  await H.tapLocal(p, HX - 178 - (HX + 40), -46); await H.wait(p, 300);
  t.eq(await tab(), 'Friends', 'tapping Marisol opens Friends');
  await H.closePanels(p);

  // 5. at night Tobi has gone home: a note, no panel
  await toHarbor(22 * 60);
  await H.tapLocal(p, HX - 120 - (HX + 40), -46); await H.wait(p, 300);
  t.eq(await title(), '', 'tapping where Tobi stands at night opens nothing');
  t.ok((await p.textContent('#toast')).includes('Tobi has gone in'), 'and says when he is around');

  // 6. the cabin: Go out has its own button; the big button only shows when something is in reach
  await toHarbor();
  await p.evaluate(() => { HD.enterCabin(); HD.CH.f = 0; HD.CH.x = -90; }); await H.wait(p, 1400);
  t.eq(await p.textContent('#bCabin'), 'Go out', 'in the cabin the Cabin button reads Go out');
  t.ok(!(await visible('#bAct')), 'with nothing in reach the big button hides');
  await p.keyboard.press('Space'); await H.wait(p, 300);
  t.eq(await p.evaluate(() => HD.scene), 'cabin', 'and Space no longer throws you outside');

  // 7. at a buried bed both things are offered
  await p.evaluate(() => { HD.S.leg.clutter = [2]; HD.CH.x = 8; }); await H.wait(p, 300);
  t.eq([await p.textContent('#bAct'), await p.textContent('#bAct2')], ['Clear', 'Sleep'], 'at the buried bed: Clear, and Sleep beside it');
  await p.click('#bAct'); await H.wait(p, 600);
  t.eq(await p.evaluate(() => HD.S.leg.clutter), [], 'Clear clears it');
  t.eq(await p.textContent('#bAct'), 'Sleep', 'then the bed is the big button');
  t.ok(!(await visible('#bAct2')), 'and the small one hides again');
  const day = await p.evaluate(() => HD.S.day);
  const actionBox = await p.locator('#bAct').boundingBox();
  await p.mouse.move(actionBox.x + actionBox.width / 2, actionBox.y + actionBox.height / 2);
  await p.mouse.down();
  t.eq(await title(), '', 'pressing the action button does not confirm sleep');
  await p.mouse.up();
  t.eq(await title(), 'Sleep until morning?', 'releasing a normal click opens the sleep confirmation');
  await p.getByRole('button', { name: 'Not yet' }).click();
  t.eq(await p.evaluate(() => HD.S.day), day, 'cancelling sleep keeps the current day');
  await p.keyboard.press('Space');
  await p.locator('#pB [data-act=sleep]').click();
  await p.waitForFunction(before => HD.S.day === before + 1, day);
  t.eq(await p.evaluate(() => HD.S.day), day + 1, 'the confirmation advances exactly one day');
  await H.closePanels(p);
  await p.evaluate(() => { HD.S.time = 10 * 60; });

  // 8. the boarded-up galley sign asks Tobi when he is in sight
  await p.evaluate(() => { HD.S.leg.rest.upper = 0; }); await H.wait(p, 300);
  await H.tapLocal(p, -35, -110); await H.wait(p, 300);
  t.eq(await tab(), 'Slipway', 'tapping the boarded-up galley opens Tobi\'s slipway');
  t.eq(await p.textContent('#pB [data-close]'), 'Back inside', 'and its close button says Back inside');
  await H.closePanels(p);
  t.eq(await p.evaluate(() => HD.scene), 'cabin', 'closing it leaves you in the cabin');
  await p.click('#bCabin'); await H.wait(p, 300);
  t.eq(await p.evaluate(() => HD.scene), 'sea', 'Go out leaves');
  await p.evaluate(() => { HD.setCalm(true); });
  await p.keyboard.press('e');
  await p.waitForFunction(() => HD.scene === 'cabin' && zoomT === 1);
  t.eq(await p.evaluate(() => fade), 0, 'Reduce motion enters the interior without a fade');
  await p.evaluate(() => { HD.CH.x = 100; });
  await H.tapLocal(p, 112, -48);
  await p.waitForFunction(() => HD.scene === 'sea');
  t.eq(await p.evaluate(() => HD.scene), 'sea', 'the workshop door also leads outside');

  // 9. the same on a phone, tapped with a finger
  const q = await t.open(H.PHONE);
  await H.restoredKettle(q);
  await q.evaluate(([x]) => { HD.S.boatX = x; HD.B.v = 0; HD.S.time = 600; }, [HX + 40]); await H.wait(q, 1800);
  const s = await q.evaluate(([x]) => HD.toScreen(x, -46), [HX - 120 - (HX + 40)]);
  await q.touchscreen.tap(s.x, s.y); await H.wait(q, 300);
  t.eq(await q.evaluate(() => document.querySelector('#pB .tabs [aria-pressed=true]')?.textContent || ''), 'Slipway', 'on a phone, tapping Tobi opens his slipway');
  await H.shot(q, 'controls-phone-tobi');
  await H.closePanels(q);
  const cat = await q.evaluate(() => HD.toScreen(CAT.x - HD.S.boatX, CAT.y - boatPos.y));
  await q.touchscreen.tap(cat.x, cat.y);
  t.eq(await q.locator('#pT').textContent(), 'Harbor cat', 'the crate beside Tobi opens the cat panel');
  await H.closePanels(q);
  await q.evaluate(() => { HD.S.boatX = HARBOR_X + 80; HD.B.v = 0; });
  await q.locator('#bAct').tap();
  t.eq(await q.locator('#pT').textContent(), 'Dock at Lantern Harbor?', 'a single phone tap opens the dock confirmation');
  await q.getByRole('button', { name: 'Keep sailing' }).tap();
  t.eq(await q.evaluate(() => HD.S.boatX), HX + 80, 'cancel keeps the boat where it was');
  await q.locator('#bAct').tap();
  await q.locator('#pB [data-act=dock]').tap();
  t.eq(await q.evaluate(() => [HD.S.boatX, HD.B.docked]), [HX + 40, true], 'one confirm tap docks');
  t.eq(await q.locator('#pT').textContent(), 'Lantern Harbor', 'confirm opens the harbor');
  await H.closePanels(q);
  await q.evaluate(() => {
    const crop = { st: 'crop', crop: 'radish', age: 1, wat: 0, g: 0, m: 0 };
    HD.S.gd.pots[0] = { ...crop };
    HD.S.gd.pots[1] = { ...crop, moss: 1 };
    HD.S.gd.pots[2] = { ...crop, age: 4, moss: 1 };
    HD.S.gd.pots[3] = { ...crop, age: 4 };
    HD.openGarden();
  });
  const dryPot = q.getByRole('button', { name: 'Bubble radish · Water · 3 watering days left', exact: true });
  t.ok((await dryPot.boundingBox()).width >= 44, 'garden action and crop age fit on a phone tile');
  await H.shot(q, 'garden-clear-actions-phone');
  await q.locator('[data-g=waterall]').tap();
  await q.locator('[data-g=harvall]').tap();
  t.eq(await q.evaluate(() => HD.S.gd.pots.map(pot => [pot.wat, pot.st])),
    [[1, 'crop'], [0, 'crop'], [0, 'crop'], [0, 'empty']], 'bulk actions match the visible instructions and leave moss-covered crops alone');
};
