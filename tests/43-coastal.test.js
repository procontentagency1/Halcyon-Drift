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
      const stage = document.querySelector('#boatStage');
      stage.value = 'repair';
      stage.dispatchEvent(new Event('change'));
      const locked = snapshot('sage');
      const other = snapshot('coral');
      return [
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
    [true, 0, true, true, 0, true, true, true],
    'independent cabin door and awning, idle cache reused, repair hides canopy'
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
