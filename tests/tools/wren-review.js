'use strict';
const { chromium } = require('playwright'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const dir = 'tests/out/wren-review/';
fs.mkdirSync(dir, { recursive: true });
(async () => {
  const browser = await chromium.launch();
  try {
    const errors = [];
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [1280, 720]
    ]) {
      const p = await browser.newPage({ viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000 });
      p.on('pageerror', e => errors.push(e.message));
      await p.route('http://localhost/**', r => r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() }));
      await p.goto('http://localhost/review.html');
      await p.waitForFunction(() => document.querySelector('#code').value);
      assert.equal(await p.locator('#size').evaluate(s => s.selectedIndex), width === 390 ? 0 : width === 844 ? 1 : 2);
      const flush = () => p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      await p.screenshot({ path: dir + width + '.png', fullPage: true });
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await p.selectOption('#control', 'E');
      await flush();
      const same = () =>
        p.evaluate(() => document.querySelector('#before').toDataURL() === document.querySelector('#live').toDataURL());
      assert(await same());
      const code = p.locator('#code');
      const original = await code.inputValue();
      for (const [id, value] of Object.entries({
        line: '145',
        texture: '0',
        wall: '#ffeecd',
        beam: '#218281',
        wood: '#a16639',
        spill: '45'
      })) {
        await p.fill('#' + id, value);
        await flush();
        assert(!(await same()), id);
        await code.fill(original);
        await p.click('#apply');
        await flush();
        assert(await same(), id);
      }
      await p.click('#time button:last-child');
      await p.click('#extra');
      await p.click('#shelf');
      await p.fill('#spill', '40');
      await flush();
      const saved = await code.inputValue();
      await p.click('#reset');
      await flush();
      assert.equal(await code.inputValue(), original);
      await code.fill(saved);
      await p.click('#apply');
      await flush();
      assert.equal(await code.inputValue(), saved);
      await p.click('#lamp');
      await flush();
      assert(await p.isDisabled('#spill'));
      await code.fill('W1/bad');
      await p.click('#apply');
      assert.match(await p.innerText('#status'), /Invalid/);
      await p.close();
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
})();
