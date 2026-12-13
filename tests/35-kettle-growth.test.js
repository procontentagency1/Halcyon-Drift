// Exercise production quotes, not the lab layout setter.
module.exports = async (t, H) => {
  const { simulate } = require('./tools/year-one-economy');
  for (const mode of ['kettle', 'growth', 'build-first'])
    for (const style of ['farmer', 'mixed', 'fisher']) {
      const runs = [31, 47, 83].map(seed => simulate(style, seed, mode));
      t.ok(
        runs.every(q => q.lowest >= 0 && Object.values(q.timing).every(Boolean) && q.seasons[3].fish > 0),
        mode + ' year · ' + style
      );
    }
  const p = await t.open(H.PHONE, '?kettle=1&midway=1');
  p.setDefaultTimeout(8000);
  const ev = f => p.evaluate(f);
  const tap = sel => p.locator(sel).first().tap();
  const reload = async () => {
    await p.reload();
    await p.waitForSelector('#bCabin');
    await H.closePanels(p);
  };
  await H.closePanels(p);
  t.eq(
    await ev(() => {
      const ring = el.act.getBoundingClientRect(),
        zoom = $('#zoomIn').getBoundingClientRect();
      return [
        ring.width === ring.height,
        zoom.width >= 44 && zoom.height >= 44,
        $('#bBag').contains(el.coins),
        getComputedStyle(el.track).display
      ];
    }),
    [true, true, true, 'none'],
    'round action, full zoom targets, wallet and no track label'
  );
  t.eq(
    await ev(() => {
      S.coins = 20000;
      Object.assign(S.items, { driftwood: 120, glass: 20, scrap: 36 });
      HD.setCalm(true);
      const count = craftList().length;
      S.leg.clutter = [4];
      const lost = count - craftList().length;
      S.leg.clutter = [];
      S.day = 11;
      const early = raftDue();
      newDay(false);
      return [lost, early, S.kettle.raft, hasField(), gardenCells().length];
    }),
    [4, false, 'offered', false, 6],
    'day twelve invitation, no premature field, four workbench plans'
  );
  await ev(() => {
    newDay(false);
    openHarbor('tobi');
  });
  await tap('[data-act=raft]');
  await tap('[data-launch]');
  await reload();
  t.eq(
    await ev(() => [S.kettle.raft, !!readSaveCode(exportSaveCode())]),
    ['braced', true],
    'net cleared once across reload'
  );
  await ev(() => openRaftLaunch());
  await p.keyboard.press('Enter');
  t.eq(
    await ev(() => [hasField(), raftDue(), gardenCells().length, S.gd.raft.filter(x => x.st === 'empty').length]),
    [true, false, 30, 6],
    'secure by keyboard after missed day'
  );
  await H.closePanels(p);
  await ev(() => openKettleBuild('Grow'));
  await tap('[data-choice=frame][data-value="5"]');
  await tap('[data-choice=level][data-value="2"]');
  await H.closePanels(p);
  t.eq(
    await ev(() => [S.coins, S.kettle.stern, kettle.view().slots.length]),
    [20000, 0, 4],
    'preview cancels without changing the hull'
  );
  await ev(() => openKettleBuild('Grow'));
  await tap('[data-choice=frame][data-value="5"]');
  await tap('[data-choice=level][data-value="2"]');
  await tap('[data-grow]');
  t.eq(
    await ev(() => [
      S.leg.pend,
      S.kettle.nights,
      S.coins,
      !!readSaveCode(exportSaveCode()),
      bookExtension(
        REST.find(j => j.id === 'firstEnd'),
        S.kettle.fit
      )
    ]),
    ['firstEnd', 2, 19050, true, false],
    'one payment for two nights'
  );
  await reload();
  t.eq(
    await ev(() => {
      newDay(false);
      return [S.kettle.stern, S.kettle.nights];
    }),
    [0, 1],
    'scaffold for the first dawn'
  );
  await reload();
  t.eq(
    await ev(() => {
      newDay(false);
      return [S.kettle.stern, S.kettle.rooms[5], S.leg.pend];
    }),
    [2, 5, null],
    'bedroom on upper stern'
  );
  t.eq(
    await ev(() => {
      const results = [];
      for (const id of ['pump', 'secondBay', 'otherEnd', 'thirdBay']) {
        const j = REST.find(q => q.id === id);
        if (!(id === 'pump' ? orderRepair(j) : bookExtension(j, { frame: 4, level: 1, type: 0 })))
          return [id, jobUnlock(id), S.leg.pend];
        results.push(!!readSaveCode(exportSaveCode()));
        while (S.leg.pend) newDay(false);
        results.push(!!readSaveCode(exportSaveCode()));
      }
      return results;
    }),
    Array(8).fill(true),
    'each order and completion transfers'
  );
  await ev(() => openKettleBuild('Rooms'));
  t.ok((await p.locator('[data-swap="0"]').count()) === 0, 'Grandpa stays put');
  await tap('[data-swap="3"]');
  await tap('[data-tint="2"]');
  await tap('[data-apply]');
  await tap('[data-choice=selected][data-value="6"]');
  await tap('[data-swap="8"]');
  await tap('[data-apply]');
  t.eq(
    await ev(() => [S.kettle.rooms, S.kettle.accents[2], !!readSaveCode(exportSaveCode())]),
    [[4, 1, 6, 2, 0, 5, 10, 7, 8], 2, true],
    'two layers swap independently'
  );
  await H.closePanels(p);
  await ev(() => openKettleBuild('Paint'));
  await tap('[data-choice=roof][data-value="1"]');
  await tap('[data-choice=stack][data-value="1"]');
  await tap('[data-paint]');
  await H.closePanels(p);
  await reload();
  t.eq(await ev(() => [S.kettle.roof, S.kettle.stack]), [1, 1], 'completed roof and chimney survive reload');
  t.eq(
    await ev(() => {
      const copy = structuredClone(S);
      copy.kettle.rooms[3] = 6;
      const dup = validImportedSave(copy);
      copy.kettle.rooms[3] = 7;
      copy.kettle.rooms[7] = 2;
      const layer = validImportedSave(copy);
      enterCabin();
      S.kettle.wake = 10;
      newDay(false);
      return [dup, layer, kettle.view().inside, kettle.view().slots.length];
    }),
    [false, false, 6, 9],
    'invalid HD1 rejected and fitted wake point follows the room'
  );
  await H.closePanels(p);
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1280, 720]
  ]) {
    await p.setViewportSize({ width, height });
    await ev(() => {
      kettle.whole();
      S.time = 600;
      S.wx = 'clear';
    });
    await p.waitForTimeout(350);
    await H.shot(p, 'growth-' + width);
    await ev(() => openKettleBuild('Rooms'));
    await H.shot(p, 'rooms-' + width);
    await H.closePanels(p);
    await ev(() => leaveCabin());
    await p.waitForSelector('#lever');
    await H.shot(p, 'controls-' + width);
    await ev(() => enterCabin());
  }
  t.eq(
    await ev(() => {
      const k = S.kettle;
      const r = S.leg.rest;
      Object.assign(r, { secondBay: 0, thirdBay: 0, firstEnd: 0, otherEnd: 0, pump: 0 });
      Object.assign(k, {
        rooms: null,
        bow: 0,
        stern: 0,
        wake: 4,
        room: -1,
        roof: 0,
        stack: 0,
        accents: Array(11).fill(0)
      });
      leaveCabin();
      const buy = (id, frame, type) => {
        if (
          !bookExtension(
            REST.find(q => q.id === id),
            { frame, type, level: 1 }
          )
        )
          return false;
        newDay(false);
        newDay(false);
        return true;
      };
      return [buy('firstEnd', 4, 0), buy('otherEnd', 5, 5), k.bow, k.stern, !!readSaveCode(exportSaveCode())];
    }),
    [true, true, 1, 1, true],
    'bow before stern, porch type zero survives'
  );

  t.eq(
    await ev(() => {
      const k = S.kettle;
      enterCabin();
      kettle.visit(4);
      kettle.tick(14);
      kettle.menu();
      const porch = [kettle.view().inside, pB.textContent.includes('Cast'), pB.textContent.includes('Fish collection')];
      closePanel();
      S.leg.rest.petCorner = 1;
      S.pets.companions = [{ type: 'puppy', name: 'Tea', aboard: true }];
      openKettleBuild('Rooms');
      return porch;
    }),
    [4, true, true],
    'porch offers fishing and catch records'
  );
  await tap('[data-choice=selected][data-value="4"]');
  await tap('[data-refit="3"]');
  await tap('[data-level]');
  await tap('[data-apply]');
  await H.closePanels(p);
  t.eq(
    await ev(() => {
      kettle.visit(4);
      kettle.tick(15);
      kettle.menu();
      return [
        S.kettle.bow,
        S.kettle.rooms[4],
        kettle.view().inside,
        pB.textContent.includes('Care for pets'),
        !!readSaveCode(exportSaveCode())
      ];
    }),
    [2, 3, 4, true, true],
    'refit to an upper Pet Corner with the existing berth'
  );
  await H.closePanels(p);
  t.eq(
    await ev(() => {
      Object.assign(S.items, { driftwood: 14, scrap: 5, glass: 3, scales: 3, moss: 6 });
      openCraft();
      for (const id of ['teatable', 'clock', 'chart', 'armchair']) pB.querySelector('[data-id=' + id + ']').click();
      return [
        Object.keys(REPAIR_PLANS).every(id => S.furn[id] > 0),
        ...['driftwood', 'scrap', 'glass', 'scales', 'moss'].map(id => S.items[id] || 0)
      ];
    }),
    [true, 0, 0, 0, 0, 0],
    'four repair plans charge exact materials'
  );
};
