// 0.6.2 interface (made quieter in 0.6.3.1): the porthole clock and the Menu chip, the meter strip at the
// very top with the goal ribbon under it, the analog sailing lever, the Dock life ring with Cast and Cabin
// beside it, and paper toasts in the goal's place.
// Played through the real buttons on a phone upright, a phone sideways and a PC.
const SIDE = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };

module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  const box = sel => p.locator(sel).boundingBox();
  const title = () => p.evaluate(() => (document.getElementById('panel').hidden ? '' : document.getElementById('pT').textContent));

  t.ok(!await p.locator('#bRoom').isVisible(), 'the hidden room control leaves the sailing lever clear');
  // 1. the pairs sit level and symmetric, nothing overlaps
  const [clock, helm, rib, dock, cast, cab, bag, lever] = await Promise.all(
    ['#clock', '#bMenu', '#obj', '#bAct', '#bAct2', '#bCabin', '#bBag', '#lever'].map(box)
  );
  t.eq(Math.round(clock.y), Math.round(helm.y), 'upright: the porthole and the helm sit on one line');
  t.ok(Math.abs(clock.x - (390 - helm.x - helm.width)) < 1.5, 'upright: they are mirror images');
  t.ok(rib.x > clock.x + clock.width && rib.x + rib.width < helm.x, 'upright: the goal ribbon fits between them');
  const met = await box('#meters');
  t.ok(Math.abs(met.y - clock.y) < 1.5 && met.y + met.height <= rib.y - 6, 'upright: the meters sit at the very top, the goal right under them');
  t.ok(helm.height < clock.height && (await p.textContent('#bMenu')).trim() === 'Menu', 'upright: Menu is a small chip with its name');
  t.eq(dock.width, 84, 'upright: Dock is the big 84 px life ring');
  t.ok(Math.abs(lever.y + lever.height / 2 - (dock.y + dock.height / 2)) < 1.5, 'the lever and Dock share a centre line');
  t.ok(Math.abs(cab.y + cab.height / 2 - (dock.y + dock.height / 2)) < 1.5, 'Cabin sits level with Dock');
  t.ok(cab.x + cab.width <= dock.x - 11, 'Cabin is left of Dock with a gap');
  t.ok(Math.abs(cast.x + cast.width / 2 - (dock.x + dock.width / 2)) < 1.5 && cast.y + cast.height <= dock.y - 11, 'Cast is centred above Dock');
  t.ok(Math.abs(bag.y + bag.height / 2 - (cast.y + cast.height / 2)) < 1.5, 'Bag and Cast share a line');
  t.eq(await p.evaluate(() => [!!document.getElementById('bMap'), !!document.getElementById('bLog'), !!document.getElementById('bL')]), [false, false, false], 'the Map, Log and arrow buttons are gone');
  t.eq(await p.textContent('#clockD'), 'Spring 1', 'the porthole names the day');
  await H.shot(p, 'interface-phone');

  // 2. the porthole and the ribbon open the map; the helm holds Logbook, Map and Settings
  await p.locator('#clock').tap(); await H.until(p, H.PANEL);
  t.ok((await title()).length > 0 && (await p.textContent('#pB')).length > 20, 'tapping the porthole opens the map');
  await H.closePanels(p);
  await p.locator('#obj').tap(); await H.until(p, H.PANEL);
  t.ok(await H.panelOpen(p), 'tapping the ribbon opens the map');
  await H.closePanels(p);
  await p.locator('#bMenu').tap(); await H.until(p, H.PANEL);
  t.eq(await title(), 'The helm', 'the helm opens its sheet');
  t.eq(await p.locator('#pB .tile').allTextContents(), ['Logbook', 'Map', 'Settings'], 'three tiles');
  t.eq(await p.locator('#pB .sw span').allTextContents(), ['Sound', 'Reduce motion', 'Relaxed fishing', 'Save now'], 'four quick switches');
  t.ok((await p.textContent('#pB')).includes('Voyage 1 ·'), 'the helm names the voyage and when it saved');
  await H.shot(p, 'interface-helm-phone');
  const calm0 = await p.evaluate(() => HD.calm);
  await p.locator('#pB [data-act=calm]').tap();
  t.eq(await p.evaluate(() => HD.calm), !calm0, 'the Reduce motion switch works');
  t.eq(await p.getAttribute('#pB [data-act=calm]', 'aria-checked'), String(!calm0), 'and shows its state');
  await p.locator('#pB [data-act=calm]').tap();
  await p.locator('#pB [data-act=log]').tap();
  t.ok((await title()).length > 0 && (await title()) !== 'The helm', 'the Logbook tile opens the log');
  await H.closePanels(p);

  // 3. a low meter turns pink and names itself
  await p.evaluate(() => { HD.S.fuel = 12; }); await H.wait(p, 300);
  t.eq(await p.evaluate(() => [document.getElementById('mtFuel').classList.contains('low'), document.getElementById('lowW').hidden, document.getElementById('lowW').textContent]), [true, false, 'Fuel low'], 'low fuel turns pink with the words "Fuel low"');
  await p.evaluate(() => { HD.S.fuel = 100; }); await H.wait(p, 300);
  t.eq(await p.evaluate(() => document.getElementById('lowW').hidden), true, 'a full tank hides the words again');

  // 4. the lever is analog: a half push sails at about half speed, a release springs back
  // no floating bottles in the way: a Wren page would open and pause the sailing
  await p.evaluate(() => { HD.W.pick.length = 0; HD.S.boatX = 900; HD.B.v = 0; });
  const lv = await box('#lever'), cy = lv.y + lv.height / 2, cx = lv.x + lv.width / 2;
  const travel = (lv.width - (lv.height - 10) - 10) / 2;
  const drag = async (to, ms) => {
    await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + to * travel, cy, { steps: 4 });
    await H.wait(p, ms);
    const v = await p.evaluate(() => [HD.B.v, HD.I.r, document.getElementById('lever').getAttribute('aria-valuenow')]);
    await p.mouse.up();
    return v;
  };
  const [vFull, rFull, nowFull] = await drag(1, 3500);
  t.eq(rFull, 1, 'a full push steers at full strength');
  t.ok(+nowFull >= 95, 'the knob follows the finger to the end');
  await H.wait(p, 200);
  t.eq(await p.evaluate(() => [HD.I.l, HD.I.r]), [0, 0], 'letting go springs the lever back to the middle');
  await p.evaluate(() => { HD.B.v = 0; HD.S.boatX = 900; });
  const [vHalf, rHalf] = await drag(0.55, 3500);
  t.ok(rHalf > 0.3 && rHalf < 0.75, 'a half push is a partial strength');
  t.ok(vHalf > vFull * 0.3 && vHalf < vFull * 0.8, `and the Kettle sails slower (${Math.round(vHalf)} of ${Math.round(vFull)})`);
  await p.evaluate(() => { HD.B.v = 0; });
  await p.mouse.move(cx, cy); await p.mouse.down(); await p.mouse.move(cx + 0.06 * travel, cy, { steps: 2 });
  t.eq(await p.evaluate(() => HD.I.r), 0, 'a tiny push inside the dead zone does not steer');
  await p.mouse.up();
  // a quick tap on the right end nudges the boat that way
  await p.evaluate(() => { HD.B.v = 0; HD.S.boatX = 900; });
  await p.locator('#lever').tap({ position: { x: lv.width - 10, y: lv.height / 2 } });
  await H.wait(p, 250);
  t.ok(await p.evaluate(() => HD.B.v > 5), 'a tap on an end nudges the Kettle that way');
  await H.wait(p, 900);
  t.eq(await p.evaluate(() => HD.I.r), 0, 'and the nudge ends by itself');

  // 5. sideways: smaller pairs, toasts take the ribbon's place
  const s = await t.open(SIDE);
  await H.restoredKettle(s);
  const [sc, sd, sl] = await Promise.all(['#clock', '#bAct', '#lever'].map(sel => s.locator(sel).boundingBox()));
  t.eq([sc.width, sd.width, sl.width, sl.height], [52, 76, 150, 52], 'sideways: porthole 52, Dock 76, lever 150 by 52');
  await s.evaluate(() => toast('A test message for the ribbon.'));
  await H.wait(s, 200);
  t.eq(await s.evaluate(() => getComputedStyle(document.getElementById('obj')).visibility), 'hidden', 'sideways: a message takes the ribbon’s place');
  const tb = await s.locator('#toast div').last().boundingBox();
  t.ok(tb.y < 60, 'sideways: the message sits at the top, where the ribbon was');
  await H.shot(s, 'interface-sideways-message');
  await H.until(s, () => getComputedStyle(document.getElementById('obj')).visibility === 'visible', null, 9000);
  t.eq(await s.evaluate(() => getComputedStyle(document.getElementById('obj')).visibility), 'visible', 'the ribbon comes back after the message');

  // 6. upright, a toast also takes the goal's place, under the meters that never move
  const m0 = await box('#meters');
  await p.evaluate(() => toast('A paper slip that is long enough to need more than two short lines on an upright phone, so it is cut.'));
  await H.wait(p, 200);
  const pt = await p.locator('#toast div').last().boundingBox(), cap = await box('#meters');
  t.ok(pt.y >= cap.y + cap.height + 4 && pt.y < 90, 'upright: the slip sits under the meters, in the goal’s place');
  t.eq([cap.y, cap.height], [m0.y, m0.height], 'upright: the meters do not move for a message');
  t.ok(pt.height < 60 && (await p.evaluate(() => el.toast.lastElementChild.classList.contains('more'))), 'upright: a long slip is cut to two lines with a ›');
  await p.locator('#toast div').last().tap(); await H.until(p, H.PANEL);
  t.eq(await title(), 'Recent messages', 'tapping the slip opens Recent messages');
  t.ok((await p.textContent('#pB')).includes('so it is cut.'), 'which shows the message in full');
  await H.closePanels(p);

  // 7. while fishing the lever moves the line up and down
  await p.evaluate(() => { HD.S.boatX = 1500; HD.B.v = 0; });
  await H.wait(p, 300);
  await p.evaluate(() => HD.startDive());
  await H.until(p, () => HD.scene === 'dive', null, 3000);
  t.eq(await p.evaluate(() => HD.scene), 'dive', 'the line goes down');
  {
    const d0 = await p.evaluate(() => HD.D.depth);
    await drag(1, 800);
    t.ok((await p.evaluate(() => HD.D.depth)) > d0, 'while fishing, pushing the lever right lowers the line');
    t.ok(await p.evaluate(() => document.getElementById('lever').classList.contains('dive')), 'and its arrows turn up and down');
    t.eq(await p.evaluate(() => getComputedStyle(document.getElementById('baggrp')).display), 'none', 'the Bag hides while fishing');
  }
};
