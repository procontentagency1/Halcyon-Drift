module.exports = async (t, H) => {
  const p = await t.open(H.PC, '?lab=1');
  await p.waitForFunction(() => window.harborStudy && kettle.view().illustrated);
  const framing = await p.evaluate(() => {
    const before = kettle.view();
    document.querySelector('#bayGuide').checked = true;
    document.querySelector('#closeBoat').checked = true;
    render();
    const { z, left, right, slots } = kettle.view();
    return [
      Math.round(((right - left) * z * harborStudy.framing * 100) / innerWidth),
      before.z === z,
      JSON.stringify(slots) === JSON.stringify(before.slots)
    ];
  });
  t.eq(framing, [44, true, true], 'closer composition leaves play geometry intact');
  t.eq(await p.evaluate(() => nearBand(1,cv.height)[0]), 0, 'close view keeps the mast and stack above the regular crop');
  const result = await p.evaluate(() => {
    const proto = CanvasRenderingContext2D.prototype;
    const draw = proto.drawImage;
    let hull;
    proto.drawImage = function (img, ...args) {
      if (args.length === 4 && args[1] === -270 && args[3] === 400) hull = img;
      return draw.call(this, img, ...args);
    };
    try {
      function snapshot(value) {
        const el = document.querySelector('#canopy');
        el.value = value;
        el.dispatchEvent(new Event('change'));
        render();
        const ctx = hull.getContext('2d');
        return new Uint32Array(ctx.getImageData(0, 0, hull.width, hull.height).data.buffer);
      }
      const a = snapshot('coral');
      const { builds, slots, left } = kettle.view();
      const b = snapshot('sage');
      render();
      const reused = kettle.view().builds === builds + 1;
      const galley = slots.find(s => s.type === 1);
      const scale = hull.height / 400;
      const door = document.querySelector('#seaGlass');
      const cabin = slots.find(s => s.type === 4);
      door.checked = true;
      door.dispatchEvent(new Event('change'));
      const seaGlass = snapshot('sage');
      let doorPixels = 0,
        doorOutside = 0;
      for (let i = 0; i < b.length; i++) {
        if (b[i] === seaGlass[i]) continue;
        doorPixels++;
        const x = (i % hull.width) / scale + left - 8 - cabin.x;
        const y = Math.floor(i / hull.width) / scale - 270 - cabin.y;
        if (x < 12 || x > 38 || y < -49 || y > 0) doorOutside++;
      }
      door.checked = false;
      door.dispatchEvent(new Event('change'));
      const restored = snapshot('sage');
      const stable = restored.every((v, i) => v === b[i]);
      let changed = 0,
        outside = 0;
      for (let i = 0; i < a.length; i++) {
        if (a[i] === b[i]) continue;
        changed++;
        const x = (i % hull.width) / scale + left - 8 - galley.x;
        const y = Math.floor(i / hull.width) / scale - 270 - galley.y;
        if (x < -42 || x > 12 || y < -64 || y > -37) outside++;
      }
      // Compare the cached facades, away from the moving actors and rigging.
      function face(id) {
        const slot = kettle.view().slots.find(s => s.id === id);
        const img = hull
          .getContext('2d')
          .getImageData(
            (slot.x - kettle.view().left + 8 - 41) * scale,
            (270 + slot.y - 70) * scale,
            82 * scale,
            59 * scale
          );
        return new Uint32Array(img.data.buffer);
      }
      const same = (a, b) => a.every((value, i) => value === b[i]);
      const garden = face(2),
        shop = face(3);
      const beds = document.querySelector('#beds');
      function selectBeds(st) {
        beds.value = st;
        beds.dispatchEvent(new Event('change'));
        render();
        return face(2);
      }
      const empty = selectBeds('empty'),
        wilted = selectBeds('dead'),
        crop = selectBeds('crop');
      const gardenStates = !same(empty, wilted) && !same(empty, crop) && same(crop, garden) && same(shop, face(3));
      const stage = document.querySelector('#boatStage');
      stage.value = 'expanded';
      stage.dispatchEvent(new Event('change'));
      render();
      const expandedShop = face(3),
        expandedGarden = face(2);
      const rooms = S.kettle.rooms;
      [rooms[2], rooms[3]] = [rooms[3], rooms[2]];
      kettle.sync();
      render();
      // Translated gradients round differently across canvas tiles. Compare
      // mean channel error after moving, exact pixels for stationary swaps.
      function distance(a, b) {
        const before = new Uint8Array(a.buffer),
          after = new Uint8Array(b.buffer);
        let total = 0;
        for (let i = 0; i < before.length; i++) total += Math.abs(before[i] - after[i]);
        return total / before.length;
      }
      const swap =
        validBoat(S.kettle, S.leg) &&
        distance(expandedShop, face(2)) < 1 &&
        distance(expandedGarden, face(3)) < 1 &&
        distance(expandedShop, face(3)) > 10;
      stage.value = 'repair';
      stage.dispatchEvent(new Event('change'));
      const locked = snapshot('sage');
      const other = snapshot('coral');
      return [
        gardenStates,
        swap,
        doorPixels > 100,
        doorOutside,
        stable,
        changed > 100,
        outside,
        reused,
        locked.every((v, i) => v === other[i]),
        locked.some((v, i) => v !== a[i])
      ];
    } finally {
      proto.drawImage = draw;
    }
  });
  t.eq(
    result,
    [true, true, true, 0, true, true, 0, true, true, true],
    'garden states, room swaps, independent cabin door and awning, idle cache reused, repair hides canopy'
  );
  const ports = await p.evaluate(() => {
    const proto = CanvasRenderingContext2D.prototype,
      ellipse = proto.ellipse;
    const centers = [];
    proto.ellipse = function (x, y, rx, ry, ...args) {
      if (y === -16 && rx === 5.6 && ry === rx) centers.push(x);
      return ellipse.call(this, x, y, rx, ry, ...args);
    };
    try {
      return [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
      ].map(([bow, stern]) => {
        Object.assign(S.kettle, { bow, stern });
        S.kettle.rooms = [4, 1, 2, 6, bow ? 0 : null, stern ? 5 : null, null, null, null];
        S.leg.rest.firstEnd = bow || stern;
        S.leg.rest.otherEnd = bow && stern;
        kettle.sync();
        centers.length = 0;
        render();
        const { left, right } = kettle.view();
        return [
          centers.length,
          centers[0] - left,
          right - centers.at(-1),
          centers.every((x, i) => x === centers[0] + 24 * i)
        ];
      });
    } finally {
      proto.ellipse = ellipse;
    }
  });
  t.eq(
    ports,
    [9, 13, 13, 17].map(n => [n, 72, 72, true]),
    'round ports on standard, bow, stern and double extensions'
  );
  await p.setViewportSize({ width: 390, height: 844 });
  await p.waitForFunction(() => harborStudy.framing === 1);
  t.eq(await p.evaluate(() => localStorage.length), 0, 'portrait fit with no voyage writes');

  const play = await t.open(H.PHONE);
  await H.restoredKettle(play);
  await play.evaluate(() => {
    S.leg.rest.upper = 0;
    HD.enterCabin();
  });
  await play.waitForFunction(() => kettle.view().illustrated);
  const visit = () =>
    play.evaluate(() => {
      kettle.visit(1);
      kettle.tick(14);
      return kettle.view().inside;
    });
  t.eq(await visit(), -1, 'boarded galley blocks entry');
  await H.closePanels(play);
  await play.evaluate(() => {
    S.leg.rest.upper = 1;
    kettle.sync();
  });
  t.eq(await visit(), 1, 'repaired galley admits the player');
};
