'use strict';
const H = require('../helpers'),
  fs = require('fs'),
  assert = require('node:assert/strict'),
  { chromium } = require('playwright');
(async () => {
  const play = process.argv.includes('--play');
  const b = await chromium.launch({ headless: !play });
  try {
    const p = await b.newPage(H.PHONE);
    p.setDefaultTimeout(30000);
    p.on('pageerror', e => {
      console.error(e.message);
      process.exitCode = 1;
    });
    await H.serveGame(p);
    // Serve a temporary adapter at the original script URL. Production files stay unchanged.
    const read = name => fs.readFileSync(name, 'utf8');
    const code = read('js/11e-kettle.js')
      .replace('facade(s, true);', 'if (s.type===4 && wrenRoom.active) wrenRoom.draw(g); else facade(s,true);')
      .replace(
        'if (inner && wallKey[s.type] && !furnished)',
        'if (inner && wallKey[s.type] && !(s.type===4 && wrenRoom.active))'
      )
      .replace(
        'window.harborStudy?.seaGlass,',
        'window.harborStudy?.seaGlass,wrenRoom.active,wrenRoom.quilt,wrenRoom.mount,wrenRoom.lamp,wrenRoom.finish,wrenRoom.band(),S.wx,Math.abs(S.boatX-HARBOR_X)<220,'
      );
    await p.route('**/11e-kettle.js*', r =>
      r.fulfill({
        contentType: 'text/javascript',
        body: ['foundation', 'lighting', 'interior'].map(n => read('lab/wren/' + n + '.js')).join('\n') + '\n' + code
      })
    );
    await p.route('**/lab/wren/*', r =>
      r.fulfill({ path: 'lab/wren/' + new URL(r.request().url()).pathname.split('/').pop() })
    );
    const dir = H.OUT + '/r7/';
    fs.mkdirSync(dir, { recursive: true });
    const shot = async name => {
      await p.waitForTimeout(420);
      await p.screenshot({ path: dir + name + '.png' });
    };
    await p.goto(H.GAME + '?aq=0');
    await p.waitForSelector('#bCabin:visible');
    await H.restoredKettle(p);
    await p.evaluate(() => {
      HD.setCalm(true);
      S.time = 750;
      S.wx = 'clear';
      S.furn.lamp = 1;
      delete S.placed.b_small;
      save();
    });
    await p.locator('#bCabin').tap();
    await p.waitForFunction(() => HD.scene === 'aboard');
    const wait = async id => p.waitForFunction(id => kettle.view().inside === id && !kettle.view().moving, id);
    const tap = async (x, y) => {
      const pt = await p.evaluate(
        ([x, y]) => {
          const s = kettle.view().slots.find(s => s.type === 4);
          return HD.toScreen(s.x + x, s.y + y);
        },
        [x, y]
      );
      await p.touchscreen.tap(pt.x, pt.y);
    };
    await p.waitForTimeout(500);
    await tap(0, -42);
    await wait(0);
    await shot('before');
    await p.evaluate(() => (wrenRoom.active = true));
    await shot('after');
    if (play) {
      await new Promise(resolve => p.once('close', resolve));
      return;
    }
    await tap(-10, -6);
    await wait(0);
    assert(Math.abs((await p.evaluate(() => kettle.view().feet.x)) + 67) < 0.1);
    await p.keyboard.press('q');
    await p.locator('[data-spot="b_small"]').click();
    await p.locator('[data-id="lamp"]:visible').click();
    await shot('placed');
    await p.evaluate(async () => {
      const f = document.createElement('iframe');
      f.hidden = true;
      f.src = '/lab/wren/cabin.html?facade=96';
      await new Promise(done => {
        f.onload = done;
        document.body.append(f);
      });
      window.roomStudy = wrenRoom;
    });
    const images = new Set();
    for (const [name, mount, lamp] of [
      ['left', 17, true],
      ['right', 32, true],
      ['off', 32, false],
      ['linen', 32, true]
    ]) {
      await p.evaluate(
        ([mount, lamp, quilt]) => Object.assign(wrenRoom, { mount, lamp, quilt }),
        [mount, lamp, name === 'linen']
      );
      await shot(name);
      const png = await p
        .frames()
        .find(f => f.url().endsWith('facade=96'))
        .evaluate(() => {
          const e = elevation,
            wrenRoom = parent.roomStudy;
          e.lamp = wrenRoom.lamp;
          e.cutaway = c => {
            c.save();
            c.translate(320, 397);
            c.scale(5.1, 5.1);
            wrenRoom.draw(c, 96, 84, true);
            c.restore();
          };
          e.apply({}, false);
          return document.querySelector('canvas').toDataURL().split(',')[1];
        });
      assert(!images.has(png), 'Identical glazing for ' + name);
      images.add(png);
      fs.writeFileSync(dir + name + '-glass.png', Buffer.from(png, 'base64'));
    }
    // Fixed traveler scale. Larger cutaways are construction sheets only.
    for (const [w, h] of [
      [96, 84],
      [128, 96],
      [144, 108],
      [160, 112]
    ]) {
      const out = await p.evaluate(
        ([w, h]) => {
          const tile = document.createElement('canvas'),
            z = 5;
          tile.width = w * z;
          tile.height = h * z;
          const c = tile.getContext('2d'),
            frame = wrenRoom.frame(w, h, z);
          const [x, y] = frame.to(0, 0);
          c.setTransform(z, 0, 0, z, x, y);
          const start = performance.now();
          wrenRoom.draw(c, w, h);
          const cost = performance.now() - start;
          kettle.traveler(c, 0, 0, 1, 0, false);
          return { png: tile.toDataURL().split(',')[1], cost, door: frame.from(...frame.to(25, -12)) };
        },
        [w, h]
      );
      assert.deepEqual(out.door, [25, -12]);
      fs.writeFileSync(dir + 'size' + w + '.png', Buffer.from(out.png, 'base64'));
      console.log(w, h, out.cost);
    }
    const snapshot = () => p.evaluate(() => [S.placed.b_small, comfort(), kettle.view().feet, S.walls.bed]);
    const prior = await snapshot();
    assert.equal(prior[0], 'lamp');
    await p.evaluate(() =>
      Object.assign(wrenRoom, { lamp: true, quilt: false, finish: { materials: { oak: { oak: '#824739' } } } })
    );
    await shot('paint');
    assert.deepEqual(await snapshot(), prior);
    await p.evaluate(() => {
      wrenRoom.finish = {};
      S.time = 1050;
    });
    await shot('evening');
    await p.evaluate(() => (S.time = 1200));
    await shot('night');
    await p.evaluate(() => (S.time = 750));
    for (const [width, height] of [
      [844, 390],
      [1280, 720],
      [360, 640],
      [390, 844]
    ]) {
      await p.setViewportSize({ width, height });
      await shot('room' + width);
    }
    await p.keyboard.press('Enter');
    await p.locator('[data-use]').filter({ hasText: 'Wake here' }).click();
    await wait(0);
    assert.equal(await p.evaluate(() => S.kettle.wake), 4);
    await tap(-25, -12);
    const day = await p.evaluate(() => S.day);
    await p.locator('[data-act="sleep"]').click();
    await p.waitForFunction(day => S.day > day, day);
    await p.waitForTimeout(1400);
    await H.closePanels(p);
    assert.deepEqual(await p.evaluate(() => [HD.scene, S.kettle.room, kettle.view().inside, S.day]), [
      'aboard',
      0,
      0,
      day + 1
    ]);
    await p.evaluate(() => save());
    await p.reload();
    await p.waitForFunction(() => window.HD && HD.scene === 'aboard');
    await H.closePanels(p);
    await p.evaluate(() => (wrenRoom.active = true));
    await wait(0);
    assert.equal((await snapshot())[0], 'lamp');
    await p.keyboard.press('Escape');
    await wait(-1);
    await p.waitForTimeout(500);
    await tap(0, -42);
    await wait(0);
    await p.keyboard.press('Enter');
    await p.locator('[data-exit]').click();
    await wait(-1);
    console.log('R7 passed');
  } finally {
    await b.close();
  }
})();
