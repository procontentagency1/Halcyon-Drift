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

  // 8. the boarded-up galley sign asks Tobi when he is in sight
  await p.evaluate(() => { HD.S.leg.rest.upper = 0; }); await H.wait(p, 300);
  await H.tapLocal(p, -35, -110); await H.wait(p, 300);
  t.eq(await tab(), 'Slipway', 'tapping the boarded-up galley opens Tobi\'s slipway');
  t.eq(await p.textContent('#pB [data-close]'), 'Back inside', 'and its close button says Back inside');
  await H.closePanels(p);
  t.eq(await p.evaluate(() => HD.scene), 'cabin', 'closing it leaves you in the cabin');
  await p.click('#bCabin'); await H.wait(p, 300);
  t.eq(await p.evaluate(() => HD.scene), 'sea', 'Go out leaves');

  // 9. the same on a phone, tapped with a finger
  const q = await t.open(H.PHONE);
  await H.restoredKettle(q);
  await q.evaluate(([x]) => { HD.S.boatX = x; HD.B.v = 0; HD.S.time = 600; }, [HX + 40]); await H.wait(q, 1800);
  const s = await q.evaluate(([x]) => HD.toScreen(x, -46), [HX - 120 - (HX + 40)]);
  await q.touchscreen.tap(s.x, s.y); await H.wait(q, 300);
  t.eq(await q.evaluate(() => document.querySelector('#pB .tabs [aria-pressed=true]')?.textContent || ''), 'Slipway', 'on a phone, tapping Tobi opens his slipway');
  await H.shot(q, 'controls-phone-tobi');
};
