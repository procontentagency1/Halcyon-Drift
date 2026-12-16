'use strict';
const H = require('../helpers'),
  assert = require('node:assert/strict'),
  { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  try {
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [1280, 720]
    ]) {
      const p = await b.newPage({ viewport: { width, height }, isMobile: width < 1000, hasTouch: true });
      p.setDefaultTimeout(30000);
      p.on('pageerror', e => {
        console.error(e.stack);
        process.exitCode = 1;
      });
      await H.serveGame(p);
      await p.route('**/lab/wren/*', r =>
        r.fulfill({ path: 'lab/wren/' + new URL(r.request().url()).pathname.split('/').pop() })
      );
      const url = H.GAME.replace('index.html', 'lab/wren/voyage.html?aq=0');
      await p.goto(url);
      const f = p.frames().find(x => x.url().includes('index.html'));
      await f.waitForFunction(() => window.wrenPilot && window.HD && !document.querySelector('#loading'));
      await H.restoredKettle(f);
      await f.waitForFunction(() => kettle.view().illustrated);
      const probe = await f.evaluate(() => {
        const draw = rc.drawImage;
        let copies = 0;
        rc.drawImage = function (source, ...args) {
          if (source === near) copies++;
          return draw.call(this, source, ...args);
        };
        try {
          render();
        } finally {
          rc.drawImage = draw;
        }
        const p = window.wrenPilot;
        const stacked = p.layout([
          { type: 4, x: -57, y: -28, f: 0 },
          { type: 1, x: -57, y: -118, f: 1 },
          { type: 5, x: -153, y: -28, f: 0 }
        ]);
        return [copies, stacked.rooms[0].exposed, stacked.rooms[0].leftJoin, stacked.stack.y, p.layout([]).stack.y];
      });
      assert.deepEqual(probe, [1, false, true, -236, -146]);
      for (const t of [750, 1116, 1320]) {
        await f.evaluate(t => {
          S.time = t;
          S.wx = 'clear';
          S.boatX = 470;
          camX = seaCameraX();
        }, t);
        await p.waitForTimeout(1100);
        const n = await f.evaluate(() => kettle.view().builds);
        await H.shot(p, 'r8-' + width + '-' + t);
        assert.equal(await f.evaluate(() => kettle.view().builds), n);
      }
      console.log('voyage', width);
      if (width === 390) {
        // Exercise the real helm and invalidate just one furnishing in the cached boat.
        const movement = await f.evaluate(async () => {
          const x = S.boatX;
          const builds = kettle.view().builds;
          const timings = [];
          for (let i = 0; i < 3; i++) {
            wrenRoom.lamp = !wrenRoom.lamp;
            const start = performance.now();
            render();
            timings.push(performance.now() - start);
          }
          wrenRoom.lamp = true;
          render();
          const changed = kettle.view().builds - builds;
          I.r = 1;
          try {
            for (let i = 0; i < 12; i++) await new Promise(requestAnimationFrame);
          } finally {
            I.r = 0;
          }
          return { distance: S.boatX - x, changed, timings };
        });
        console.log('helm', movement);
        assert(movement.distance > 0 && movement.changed === 4);
        await f.evaluate(() => {
          B.v = 0;
          S.boatX = 470;
          camX = seaCameraX();
        });
        const data = await f.evaluate(() => {
          const v = kettle.view(),
            p = window.wrenPilot;
          const target = document.createElement('canvas');
          target.width = 704;
          target.height = 800;
          const frames = {};
          const layout = boatLayout(S.kettle, S.leg.rest);
          for (const [id, parts, types] of [
            ['base', [0, 0, 0], [4, 1, 2, 6]],
            ['upper', [2, 2, 0], [4, 1, 6, 2, 3, 5]],
            ['lower', [0, 0, 0], [2, 1, 4, 6]],
            ['hip', [1, 1, 0], [4, 1, 2, 6, 3, 5]],
            ['removed', [0, 0, 0], [4, 1, 2, 6]]
          ]) {
            kettle.preview(target, {
              night: false,
              color: 0,
              layout: { ...layout, parts, types, roof: +(id === 'hip'), stack: +(id === 'hip') }
            });
            frames[id] = target.toDataURL().split(',')[1];
          }
          return {
            frames,
            stable: JSON.stringify(kettle.view()) === JSON.stringify(v),
            outlet: p.layout(v.slots).stack
          };
        });
        assert(data.stable);
        assert.equal(data.frames.base, data.frames.removed);
        for (const [name, value] of Object.entries(data.frames))
          require('fs').writeFileSync(H.OUT + '/r8-' + name + '.png', Buffer.from(value, 'base64'));
        console.log('draft', data.outlet);
        await f.evaluate(() => {
          HD.setCalm(true);
          S.time = 750;
          S.wx = 'rain';
          S.furn.lamp = 1;
          S.placed.b_small = 'lamp';
        });
        await p.waitForTimeout(700);
        await H.shot(p, 'r8-rain');
        await f.locator('#bCabin').tap();
        await f.waitForFunction(() => HD.scene === 'aboard');
        await f.evaluate(() => kettle.visit(0));
        await f.waitForFunction(() => kettle.view().inside === 0 && !kettle.view().moving);
        await p.waitForTimeout(500);
        await H.shot(p, 'r8-inside');
        await f.evaluate(() => kettle.visit(0));
        await f.waitForFunction(() => kettle.view().inside === -1 && !kettle.view().moving);
        await p.waitForTimeout(500);
        await H.shot(p, 'r8-exit');
        await p.goto(url + '&paint=0');
        const fallback = p.frames().find(x => x.url().includes('index.html'));
        await fallback.waitForFunction(() => window.HD && !document.querySelector('#loading'));
        await H.restoredKettle(fallback);
        assert(await fallback.evaluate(() => !window.wrenPilot && !kettle.view().illustrated));
        await H.shot(p, 'r8-fallback');
      }
      await p.close();
    }
  } finally {
    await b.close();
  }
})();
