'use strict';
const { chromium } = require('playwright'),
  fs = require('node:fs'),
  assert = require('node:assert/strict');
const dir = 'tests/out/editor/';
fs.mkdirSync(dir, { recursive: true });
(async () => {
  const b = await chromium.launch();
  try {
    const errors = [];
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [1280, 720]
    ]) {
      const p = await b.newPage({ viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000 });
      p.on('pageerror', e => errors.push(e.message));
      p.setDefaultTimeout(5000);
      if (process.env.WREN_HTML) await p.setContent(fs.readFileSync(process.env.WREN_HTML, 'utf8'));
      else {
        await p.route('http://localhost/**', r =>
          r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() })
        );
        await p.goto('http://localhost/editor.html');
      }
      const flush = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      await flush();
      const pixels = () => p.evaluate(() => document.querySelector('#scene').toDataURL());
      const original = await pixels();
      if (width === 390) {
        const cdp = await p.context().newCDPSession(p);
        const box = await p.locator('#stage').boundingBox();
        for (const [type, delta] of [
          ['touchStart', 0],
          ['touchMove', 22],
          ['touchEnd', 0]
        ]) {
          await cdp.send('Input.dispatchTouchEvent', {
            type,
            touchPoints:
              type === 'touchEnd' ? [] : [{ x: box.x + box.width * 0.64 + delta, y: box.y + box.height * 0.68 }]
          });
        }
        await flush();
        assert(await p.evaluate(() => state.layout.bed.x > 0));
        await p.tap('#undo');
        await p.waitForFunction(() => state.layout.bed.x === 0);
        await flush();
        assert.equal((await pixels()) === original, true);
        await cdp.detach();
      }
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.screenshot({ path: dir + width + '.png', fullPage: true });
      const box = await p.locator('#stage').boundingBox();
      const x = box.x + 0.69 * box.width,
        y = box.y + 0.45 * box.height;
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x - 30, y + 10, { steps: 4 });
      await p.mouse.up();
      await flush();
      assert(await p.evaluate(() => state.layout.pendant.x < 0));
      assert.notEqual(original, await pixels());
      await p.click('#undo');
      await flush();
      assert.equal(original, await pixels());
      await p.click('#redo');
      await flush();
      const h = await p.locator('#handle').boundingBox();
      await p.mouse.move(h.x + 12, h.y + 12);
      await p.mouse.down();
      await p.mouse.move(h.x + 27, h.y + 22, { steps: 3 });
      await p.mouse.up();
      await flush();
      assert(await p.evaluate(() => state.layout.pendant.scale > 100));
      await p.click('#times button:last-child');
      await p.click('#visible');
      await flush();
      const unlit = await pixels();
      await p.evaluate(() => {
        state.lamp = false;
        compose(document.querySelector('#scene'), false);
      });
      assert.equal((await pixels()) === unlit, true, 'hidden lamp must not emit light');
      await p.evaluate(() => {
        state.lamp = true;
      });
      await p.click('#visible');
      await p.click('#swap');
      await p.click('#visible');
      await p.click('#visible');
      await p.click('summary');
      await p.fill('#code', 'W1/#eed7ad/#376f6e/#98653c/120/80/60/0/1/0/0');
      await p.click('#apply');
      await flush();
      assert.equal(await p.evaluate(() => state.style.line), 120);
      const changed = await pixels();
      const [download] = await Promise.all([p.waitForEvent('download'), p.click('#save')]);
      await p.click('#restore');
      await p.setInputFiles('#file', await download.path());
      await p.waitForFunction(() => document.querySelector('#message').textContent === 'Desain dimuat.');
      await flush();
      assert.equal(await pixels(), changed);
      await p.setInputFiles('#file', { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{}') });
      await p.waitForFunction(() => document.querySelector('#message').textContent.includes('tidak valid'));
      assert.equal(await pixels(), changed);
      await p.close();
      console.log(width, 'passed');
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
