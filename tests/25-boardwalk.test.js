module.exports = async (t, H) => {
  const phone = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 } });
  const title = () => phone.locator('#pT').innerText();
  const setPier = place => phone.evaluate(place => {
    S.shore.x = SHORE_PLACES[place];
    cancelShoreWalk();
    shoreCamera = shoreCameraTarget();
  }, place);
  const tapPier = async (x, y) => {
    const point = await phone.evaluate(([x, y]) => {
      const scale = shoreZoom();
      return { x: (x - shoreCamera) * scale * k / dpr,
        y: (shoreScreenY() + (y - SHORE_Y) * scale) * k / dpr };
    }, [x, y]);
    await phone.touchscreen.tap(point.x, point.y);
  };
  const act = () => phone.locator('#bAct').tap();

  await H.restoredKettle(phone);
  await phone.evaluate(() => {
    Object.assign(S, { boatX: DOCKS[0].x, day: 5, time: 660, coins: 160, wx: 'clear' });
    B.docked = false;
  });
  await act();
  await phone.locator('[data-act=dock]').tap();
  await phone.locator('#pB [data-act=step-ashore]').tap();
  await H.until(phone, () => scene === 'shore');
  t.eq(await phone.evaluate(() => [S.shore.floor, S.shore.x, B.docked]), ['promenade', 505, true], 'Dock and Step ashore keep the Kettle moored');
  await H.shot(phone, 'boardwalk-gangway-landscape');

  const meters = await phone.evaluate(() => [S.fuel, S.hull, S.stamina]);
  await tapPier(585, 210);
  await H.until(phone, H.PANEL);
  t.eq(await title(), 'Lantern Harbor', 'a direct tap walks to the request board and opens the panel');
  t.ok(await phone.locator('[data-tab=requests]').getAttribute('aria-pressed') === 'true', 'request board opens the Requests tab');
  await H.closePanels(phone);
  t.eq(await phone.evaluate(() => [S.shore.x, S.fuel, S.hull, S.stamina]), [585, ...meters], 'closing the panel resumes on the pier with the same boat meters');
  await setPier('shop');
  await act();
  t.ok(await phone.locator('.shore-panel-art').count(), 'Marisol’s service panel has an illustrated header');
  t.ok(await phone.locator('[data-tab=buy]').getAttribute('aria-pressed') === 'true', 'Marisol’s counter still opens the shop');
  await H.closePanels(phone);
  await H.shot(phone, 'promenade-marisol-landscape');
  await phone.setViewportSize({ width: 390, height: 844 });
  await H.shot(phone, 'promenade-marisol-portrait');
  await phone.setViewportSize({ width: 360, height: 640 });
  await setPier('square');
  await H.shot(phone, 'promenade-square-portrait');
  t.ok(await phone.evaluate(() => SHORE_POINTS.every(point => point.id !== 'stairs')), 'all destinations are on the same level');
  t.ok(await phone.evaluate(() => {
    const places = shorePoints().map(point => point.x).sort((a, b) => a - b);
    return places.every((x, i) => i === 0 || x - places[i - 1] > SHORE_REACH);
  }), 'neighboring interaction centers are distinct');
  await phone.evaluate(() => {
    S.coins = 160;
    S.shorePet = 'pip';
    S.leg.pend = 'coil';
    S.shore = { berth: 'harbor', floor: 'upper', x: 430 };
    save();
  });
  await phone.reload();
  await H.until(phone, () => window.HD && scene === 'shore');
  t.eq(await phone.evaluate(() => [S.shore.floor, S.shore.x, S.shorePet, S.leg.pend]), ['promenade', 1032, 'pip', 'coil'], 'old upper-level saves resume at the square and keep pending work');
  t.eq(await phone.evaluate(() => shorePosition({ ...S, shore: { berth: 'harbor', floor: 'pier', x: 210 } })), { berth: 'harbor', floor: 'promenade', x: 96 }, 'old pier saves resume at the nearest landmark');
  t.ok(await phone.evaluate(() => readSaveCode(exportSaveCode()).shore.floor === 'promenade'), 'HD1 round-trips promenade data');
  t.ok(await phone.evaluate(() => validImportedSave({ ...S, shore: { ...S.shore, floor: 'unknown' } }) === false), 'HD1 rejects an unknown floor');
  await setPier('requests');
  await H.wait(phone, 200);
  t.eq(await phone.evaluate(() => [shoreActions().map(action => action.label).includes('Board the Kettle'), document.querySelector('#bCabin').textContent]), [false, 'Kettle'], 'the big button never turns into boarding; the Kettle button has its own place');
  await phone.locator('#bCabin').tap();
  t.eq(await phone.evaluate(() => [scene, S.shore, S.boatX, B.docked]), ['sea', null, 470, true], 'the Kettle button boards from anywhere on the promenade');
  await phone.evaluate(() => { S.shore = { berth: 'harbor', floor: 'promenade', x: GANGWAY_X }; startShore(); });
  await setPier('board');
  await phone.keyboard.press('KeyE');
  t.eq(await phone.evaluate(() => [scene, S.shore, S.boatX, B.docked]), ['sea', null, 470, true], 'keyboard Board the Kettle returns to the same berth');
  await phone.locator('#bAct2').tap();

  await setPier('stall');
  await phone.evaluate(() => { S.time = 16 * 60 + 58; });
  await act();
  t.ok((await phone.locator('#pB').innerText()).includes('Closed · opens at 5 PM'), 'the stall sign explains the next opening');
  await phone.getByRole('button', { name: 'Show on chart' }).tap();
  t.ok((await phone.locator('#service-harbor').innerText()).includes('Closed · opens 5 PM'), 'chart agrees with the closed stall');
  await H.closePanels(phone);
  await phone.evaluate(() => { S.time = 17 * 60; S.wx = 'rain'; S.coins = 65; });
  await act();
  await phone.locator('[data-stall-buy=soup]').tap();
  t.eq(await phone.evaluate(() => [S.items.soup, S.coins]), [1, 0], 'the stall sells one hot bowl without changing recipes');
  t.ok((await phone.locator('#pB').innerText()).includes('Short 12 coins'), 'the stall explains a coin shortfall');
  await phone.getByRole('button', { name: 'Ask for a rumour' }).tap();
  const rumour = await phone.evaluate(() => S.stallRumour);
  t.eq(await phone.locator('[data-stall-rumour]').count(), 0, 'only one new rumour can be requested that day');
  await phone.reload();
  await H.until(phone, () => window.HD && scene === 'shore');
  t.eq(await phone.evaluate(() => readSaveCode(exportSaveCode()).stallRumour), rumour, 'today’s rumour survives reload and export');
  await phone.setViewportSize({ width: 560, height: 283 });
  await phone.evaluate(() => openSettings());
  await phone.locator('[data-hand=left]').tap();
  await phone.getByRole('switch', { name: 'Reduce motion' }).tap();
  await H.closePanels(phone);
  t.ok(await phone.evaluate(() => {
    const bag = document.querySelector('#bBag').getBoundingClientRect();
    const lever = document.querySelector('#lever').getBoundingClientRect();
    return CALM && document.querySelector('#hud').classList.contains('lefty') && bag.right < lever.left;
  }), 'short landscape keeps mirrored controls clear with Reduce motion');
  await H.shot(phone, 'boardwalk-stall-small-landscape');

  const pc = await t.open(H.PC);
  await H.restoredKettle(pc);
  await pc.evaluate(() => {
    Object.assign(S, { boatX: DOCKS[0].x, time: 1540, coins: 500 });
    B.docked = true;
  });
  await pc.keyboard.press('KeyG');
  await H.until(pc, () => scene === 'shore');
  await H.shot(pc, 'boardwalk-night-pc');
  const day = await pc.evaluate(() => S.day);
  await pc.evaluate(() => { S.time = 1559.9; });
  await H.until(pc, H.PANEL);
  t.eq(await pc.evaluate(() => [S.day, scene, S.shore]), [day + 1, 'sea', null], 'late-night recovery advances the day once and returns aboard');
  await H.closePanels(pc);
  t.eq(await pc.evaluate(() => [nightStallOpen(1019), nightStallOpen(1020), nightStallOpen(1439), nightStallOpen(1440)]),
    [false, true, true, false], 'hours switch at 17:00 and midnight');
  t.eq(await pc.evaluate(() => Object.keys(FURN).length), 36, 'six new pieces reach the furniture target');
  await pc.evaluate(() => { S.coins = 500; openHarbor('buy'); });
  await pc.locator('[data-act=buyf][data-id=wharflamp]').click();
  t.eq(await pc.evaluate(() => [S.furn.wharflamp, S.coins]), [1, 230], 'Marisol sells a new lamp at its listed price');
  await H.closePanels(pc);
  await pc.evaluate(() => {
    enterCabin();
  });
  await H.until(pc, () => scene === 'cabin');
  const slot = await pc.evaluate(() => {
    const slot = SLOTS.find(place => place.type === 'wall');
    openSlot(slot);
    return slot.id;
  });
  await pc.locator('#pB [data-id=wharflamp]').click();
  t.eq(await pc.evaluate(id => readSaveCode(exportSaveCode()).placed[id], slot),
    'wharflamp', 'placing the new lamp survives save transfer');
  await pc.evaluate(() => leaveCabin());
  await H.until(pc, () => scene === 'sea');
  await pc.evaluate(() => {
    S.leg.rest.engine = 0;
    S.boatX = LAGOON_X;
    B.v = 0;
  });
  t.eq(await pc.evaluate(() => canVisitMira()), false, 'the lagoon still needs the engine patch');
};
