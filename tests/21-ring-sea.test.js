'use strict';

module.exports = async (t, H) => {
  const p = await t.open(H.PC, '?aq=0');
  await H.restoredKettle(p);
  t.eq(await p.evaluate(() => [
    ringPosition(-1), ringPosition(RING_LENGTH + 1),
    ringDistance(-2, 3, 1), ringDistance(3, -2, -1)
  ]), [44799, 1, 5, 5], 'ring coordinates and distances cross the seam in each direction');

  await p.evaluate(() => { S.boatX = -25; S.picked = W.pick.map(p => p.i); });
  await p.keyboard.down('ArrowRight');
  await p.waitForFunction(() => S.boatX > 25);
  await p.keyboard.up('ArrowRight');
  t.ok(await p.evaluate(() => camX < 0 && ringPosition(S.boatX) < 200), 'right key sails across the seam without jumping the camera');
  await p.keyboard.down('ArrowLeft');
  await p.waitForFunction(() => S.boatX < -25);
  await p.keyboard.up('ArrowLeft');
  t.ok(await p.evaluate(() => ringPosition(S.boatX) > 44000), 'left key sails back across the seam');

  await p.evaluate(() => { S.boatX = DOCKS[1].x; B.v = 0; S.leg.rest.engine = 0; });
  await p.waitForFunction(() => el.ringRight.textContent.includes('Engine limit'));
  t.ok(await p.locator('#ringRightTime').textContent() === 'Ask Tobi', 'unpatched motor gives a repair hint');
  t.eq(await p.evaluate(() => ringDestination(SEA_STOPS.find(stop => stop.id === 'lagoon').x)), null, 'unpatched motor makes the lagoon unreachable');
  await p.evaluate(() => {
    S.leg.rest.engine = 1;
    S.lit.b1 = 1;
    S.fuel = 80;
    S.hull = 100;
  });
  t.ok(await p.evaluate(() => ringCruiseTime(470, 1940, 1470) < 1470 / seaCruiseSpeed(false)), 'goal estimate accounts for the part of a trip on the current');

  for (const [side, key, away] of [[-1, 'ArrowLeft', 'ArrowRight'], [1, 'ArrowRight', 'ArrowLeft']]) {
    await p.evaluate(side => {
      S.boatX = side < 0 ? HOME_WEST + 42 : HOME_EAST - 42;
      S.fuel = 65;
      S.hull = 90;
      S.stamina = 70;
      S.sk.sailing = 0;
      B.v = side * 95;
      fogTurn.side = 0;
      fogTurn.active = false;
    }, side);
    await p.keyboard.down(key);
    await p.waitForFunction(() => fogTurn.active);
    t.ok(await p.evaluate(() => actions().length === 0), 'casting is suppressed during the fog turn');
    await p.waitForFunction(() => !fogTurn.active);
    await p.waitForTimeout(350);
    const state = await p.evaluate(() => [S.boatX, S.fuel, S.hull, S.stamina, S.sk.sailing, fogTurn.active]);
    t.eq(state, [side < 0 ? -556 : 6036, 65, 90, 70, 0, false], 'turn stops inside the bank with no cost or repeat while held');
    t.eq(await p.evaluate(() => [...el.toast.children].filter(d => d.textContent.includes("Let's turn back")).length), 1, 'one message for the approach');
    await p.keyboard.up(key);
    await p.keyboard.down(away);
    await p.waitForFunction(() => !edgeFog() && !fogTurn.side);
    await p.keyboard.up(away);
    t.ok(await p.evaluate(() => !fogTurn.side), 'steering inward leaves the band and rearms it');
    await p.evaluate(() => el.toast.replaceChildren());
  }

  t.eq(await p.evaluate(() => {
    const previous = S.boatX;
    S.boatX = -270;
    const west = readSaveCode(exportSaveCode()).boatX;
    S.boatX = 6200;
    const legacy = readSaveCode(exportSaveCode()).boatX;
    S.boatX = HOME_WEST - 1;
    const invalid = readSaveCode(exportSaveCode());
    S.boatX = previous;
    return [west, legacy, invalid, resumeSailingPosition(-619, true), resumeSailingPosition(6098, true)];
  }), [-270, 6200, null, -556, 6036], 'HD1 accepts signed west and legacy east, rejects bad positions, and resumes inside either edge');
  await p.evaluate(() => { S.boatX = -280; B.v = 0; save(); });
  await p.reload();
  await p.waitForFunction(() => window.HD && S.boatX === -280);
  t.ok(await p.evaluate(() => !fogTurn.active && !B.v), 'a western voyage reloads at rest');

  const ring = p.locator('#ringBar');
  await p.evaluate(() => ringExpand());
  // Boot has loaded the voyage before the first HUD frame makes this button focusable.
  await ring.waitFor({state:'visible'});
  await ring.focus();
  await p.keyboard.press('Enter');
  t.eq(await p.locator('#pT').textContent(), "Wren's chart", 'keyboard opens the chart from the bar');
  t.eq(await p.locator('.ring-legend li').allTextContents(), [
    'Breakwater', 'Gullrest Islet', 'Lantern Harbor', 'Beacon One', 'Coral Mesas Lagoon', 'Moonglass Flats'
  ], 'chart lists all six stops in shoreline order');
  await H.shot(p, 'ring-chart-pc');
  await p.keyboard.press('Escape');
  t.ok(await ring.evaluate(e => document.activeElement === e), 'closing the chart returns focus to the bar');
  await p.keyboard.press('M');
  t.eq(await p.locator('#pT').textContent(), "Wren's chart", 'M still opens Wren’s chart');
  await p.keyboard.press('Escape');

  const audio = await p.evaluate(() => {
    const original = AudioParam.prototype.setTargetAtTime;
    const targets = [];
    AudioParam.prototype.setTargetAtTime = function(value, ...rest) {
      targets.push(value);
      return original.call(this, value, ...rest);
    };
    const oldX = S.boatX;
    const oldV = AU.pref.music;
    try {
      S.boatX = HOME_EAST;
      AU.update(1/60);
      S.boatX = 1500;
      AU.update(1/60);
      return [targets.includes(0.65), targets.lastIndexOf(1) > targets.indexOf(0.65), AU.pref.music === oldV];
    } finally {
      S.boatX = oldX;
      AudioParam.prototype.setTargetAtTime = original;
    }
  });
  t.eq(audio, [true, true, true], 'fog scales music to 65 percent and recovers without changing the volume setting');

  for (const [width, height, x] of [[390, 844, 1940], [360, 640, -585], [844, 390, 6065]]) {
    const phone = await t.open({viewport: {width, height}, isMobile: true, hasTouch: true, deviceScaleFactor: 2}, '?aq=0');
    await H.restoredKettle(phone);
    await phone.evaluate(({ x, small }) => {
      S.boatX = x;
      camX = seaCameraX();
      B.v = 0;
      S.picked = W.pick.map(p => p.i);
      S.fuel = 20;
      S.time = 670;
      S.wx = 'clear';
      el.toast.replaceChildren();
      if (small) {
        HD.setCalm(true);
        document.documentElement.style.setProperty('--ts', '1.3');
        SETS.text = 1.3;
      }
      toast('A message over the water.');
      ringExpand();
    }, { x, small: width === 360 });
    const button = phone.locator('#ringBar');
    await button.waitFor({ state: 'visible' });
    await phone.waitForFunction(() => {
      const bar = el.ring.getBoundingClientRect();
      const slip = el.toast.lastElementChild?.getBoundingClientRect();
      const minTop = Math.max($('.topc').getBoundingClientRect().bottom, slip ? slip.bottom : 0);
      return !el.ring.classList.contains('mini') && bar.top >= minTop + 4 && bar.left >= 12 && bar.right <= innerWidth - 12;
    });
    t.ok(await button.evaluate(b => [...b.querySelectorAll('b,small')].every(e => e.scrollWidth <= e.clientWidth + 1)), `${width}×${height}: the one-line bar fits below the meters and the message`);
    t.ok(await button.evaluate(b => {
      const r = b.getBoundingClientRect();
      return document.elementFromPoint(r.x + r.width / 2, r.y - 4)?.closest('#ringBar') === b && document.elementFromPoint(r.x + r.width / 2, r.bottom + 4)?.closest('#ringBar') === b;
    }), `${width}×${height}: the thin bar still has a 40 px tap area`);
    if (width === 844) {
      t.ok(await phone.evaluate(() => {
        const roof = HD.toScreen(18, -135);
        return !document.elementFromPoint(roof.x, roof.y)?.closest('#ringBar');
      }), 'landscape leaves the roof clear of the bar');
    }
    await H.shot(phone, `ring-${width}x${height}`);
    await phone.evaluate(() => { ringUntil = 0; });
    await phone.waitForFunction(() => el.ring.classList.contains('mini'));
    t.ok(await phone.evaluate(() => el.ring.offsetWidth < 260 && el.ringCenter.offsetWidth > 0), `${width}×${height}: after a few seconds the bar shrinks to the stop's name`);
    await button.tap();
    await phone.waitForFunction(() => !el.ring.classList.contains('mini'), null, { timeout: 3000 }).catch(() => {});
    t.ok(await phone.evaluate(() => !el.ring.classList.contains('mini') && pnl.hidden), `${width}×${height}: tapping the chip opens the bar again, not the chart`);
    await button.tap();
    t.eq(await phone.locator('#pT').textContent(), "Wren's chart", `${width}×${height}: tap opens the chart`);
    if (width === 390) await H.shot(phone, 'ring-chart-phone');
    await phone.locator('#pX').tap();
    if (width !== 390) {
      const side = x < 0 ? -1 : 1;
      const cdp = await phone.context().newCDPSession(phone);
      const {x: left, y: top, width: trackW, height: trackH} = await phone.locator('#lever').boundingBox();
      const touch = async (type, offset) => cdp.send('Input.dispatchTouchEvent', {
        type, touchPoints: type === 'touchEnd' ? [] : [{x: left + offset, y: top + trackH / 2}]
      });
      await phone.evaluate(side => { S.boatX = side < 0 ? HOME_WEST + 9 : HOME_EAST - 9; }, side);
      await touch('touchStart', trackW / 2);
      await touch('touchMove', side < 0 ? 8 : trackW - 8);
      await phone.waitForFunction(() => fogTurn.active);
      await touch('touchMove', side < 0 ? trackW - 8 : 8);
      await phone.waitForFunction(() => !fogTurn.active);
      const returning = await phone.evaluate(side => B.v * side < 0, side);
      t.ok(returning, `${width}×${height}: reversing the touch lever takes over the return`);
      await touch('touchEnd', 0);
      await cdp.detach();
    }
    await phone.evaluate(() => { S.stamina = 70; HD.startDive(); });
    await button.waitFor({ state: 'hidden' });
    t.ok(await button.isHidden(), `${width}×${height}: ring bar leaves room for the fishing display`);
  }
};
