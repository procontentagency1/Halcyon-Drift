// The helm and the walk share the very same projection on the handover frame.
module.exports = async (t, H) => {
  for (const device of [H.PHONE, { ...H.PHONE, viewport: { width: 844, height: 390 } }, H.PC]) {
    const p = await t.open(device, '?kettle=1&midway=1&aq=0');
    await H.closePanels(p);
    const ev = f => p.evaluate(f);
    const width = device.viewport.width;
    const slots = () =>
      ev(() =>
        [scene === 'sea' ? 'lever' : 'bRoom', 'zoomOut', 'zoomIn', 'bCabin', 'bDeco', 'bBag', 'Cast', 'Dock'].map(
          id => {
            const control = document.getElementById(id) || [el.act, el.act2].find(button => button.textContent === id);
            const { x, y, width, height } = control.getBoundingClientRect();
            return [x, y, width, height];
          }
        )
      );
    const sailing = await slots();
    t.ok(
      sailing.every(
        ([x, y, w, h]) => x >= 0 && y >= 0 && w >= 44 && h >= 44 && x + w <= width && y + h <= device.viewport.height
      ),
      'reachable controls ' + width + ' ' + JSON.stringify(sailing)
    );
    if (width === 390) {
      const matches = await ev(() => {
        S.wx = 'clear';
        S.ev = null;
        talk.id = null;
        // Sample the left edge from sky to seabed, clear of the player at the wheel.
        function strip() {
          render();
          return ctx.getImageData(0, 0, 24, cv.height).data;
        }
        return [9, 21].map(hour => {
          S.time = hour * 60;
          // A time jump changes every palette key. Wait for a frame with no sprite refresh.
          for (let i = 0; i < 60; i++) {
            render();
            if (spBudget === 3) break;
          }
          if (spBudget !== 3) throw Error('Harbor palette did not settle');
          const before = strip();
          enterCabin();
          const after = strip();
          leaveCabin();
          return before.every((n, i) => after[i] === n);
        });
      });
      t.eq(matches, [true, true], 'identical harbor pixels on entry in morning and at night');
    }
    const check = await ev(() => {
      const lens = () => kettle.project(palette(S.time));
      const start = lens();
      enterCabin();
      const first = lens();
      kettle.tick(0.15);
      const mid = lens().scale;
      kettle.tick(2);
      const end = lens();
      leaveCabin();
      const back = lens();
      kettle.track(0.15);
      const returning = lens().scale;
      kettle.track(2);
      const point = localToScreen(12, -14);
      const hit = screenToLocal(point.x, point.y);
      return [
        JSON.stringify(start) === JSON.stringify(first),
        mid > start.scale && mid < end.scale,
        JSON.stringify(back) === JSON.stringify(end),
        returning < end.scale && returning > start.scale,
        Math.abs(start.scale - lens().scale) < 0.001,
        Math.abs(hit.x - 12) + Math.abs(hit.y + 14) < 0.001,
        !fade && !fadeTo
      ];
    });
    t.eq(check, Array(7).fill(true), 'continuous projection both ways, inverse and no fade ' + width);
    const size = () => ev(() => HD.kettle.view().z);
    const base = await size();
    await p.click('#zoomIn');
    t.ok((await size()) > base * 1.15, 'helm zoom button ' + width);
    await p.click('#zoomOut');
    t.ok(Math.abs((await size()) - base) < 0.001, 'zoom out ' + width);
    if (device.hasTouch) {
      const client = await p.context().newCDPSession(p);
      const touch = (type, d) =>
        client.send('Input.dispatchTouchEvent', {
          type,
          touchPoints: d
            ? [-1, 1].map((side, id) => ({ id, x: width / 2 + side * d, y: device.viewport.height / 2 }))
            : []
        });
      await touch('touchStart', 40);
      await touch('touchMove', 75);
      await touch('touchEnd', 0);
      await p.waitForFunction(base => HD.kettle.view().z > base * 1.4, base, { timeout: 2500 });
      t.ok(
        (await size()) > base * 1.4 && (await ev(() => scene === 'sea' && !paused)),
        'pinch zoom without tapping through ' + width
      );
    } else {
      await p.keyboard.press('=');
      t.ok((await size()) > base * 1.15, 'keyboard zoom at helm');
    }
    await ev(() => HD.setCalm(true));
    await p.click('#bDeco');
    await p.click('#bCabin');
    await p.waitForSelector('#bRoom');
    t.eq(await slots(), sailing, 'same control positions at sea and aboard ' + width);
    t.ok(
      (await size()) > base && (await p.isHidden('#lever')),
      'Reduce Motion enters immediately and stows lever ' + width
    );
    await p.click('#bCabin');
    await p.waitForSelector('#lever');
    t.ok(Math.abs((await size()) - base) < 0.001, 'Reduce Motion returns immediately ' + width);
  }
};
