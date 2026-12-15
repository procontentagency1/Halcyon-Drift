'use strict';
const fs = require('fs'),
  { chromium } = require('playwright'),
  assert = require('node:assert/strict');
const out = 'tests/out/r1/';
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    p.on('pageerror', e => {
      console.log(e.stack);
      errors.push(e.message);
    });
    await p.route('http://localhost/**', r => r.fulfill({ path: 'lab/wren/' + r.request().url().split('/').pop() }));
    await p.goto('http://localhost/cabin.html');
    const exportView = async name => {
      const data = await p.evaluate(() => document.querySelector('canvas').toDataURL().split(',')[1]);
      fs.writeFileSync(out + name + '.png', Buffer.from(data, 'base64'));
      return data;
    };
    const click = i => p.locator('button').nth(i).click();
    const day = await exportView('day');
    let previous = day;
    for (const [i, name] of [
      [1, 'dusk'],
      [2, 'night'],
      [3, 'off'],
      [4, 'swap']
    ]) {
      await click(i);
      const current = await exportView(name);
      assert(current !== previous);
      previous = current;
    }
    await click(3);
    await click(4);
    await click(0);
    assert(day === (await exportView('day')));
    for (const [width, height] of [
      [1280, 720],
      [844, 390],
      [390, 844]
    ]) {
      await p.setViewportSize({ width, height });
      await p.screenshot({ path: out + width + '.png' });
      await click(5);
      await p.screenshot({ path: out + width + '-guide.png' });
      await click(6);
      await p.screenshot({ path: out + width + '-wide.png' });
      await click(6);
    }
    // Chat attachments can render HTML with scripts disabled. Include the actual
    // first frame in downloads only, never in runtime assets.
    for (const app of ['editor', 'cabin']) {
      await p.goto('http://localhost/' + app + '.html');
      await p.waitForFunction(
        () => document.querySelector('canvas').getContext('2d').getImageData(1, 1, 1, 1).data[3] > 0
      );
      const image = await p.evaluate(() => document.querySelector('canvas').toDataURL());
      let html = fs.readFileSync('lab/wren/' + app + '.html', 'utf8');
      for (const file of ['study', 'foundation', 'lighting', 'assembly', app]) {
        const js = fs.readFileSync('lab/wren/' + file + '.js', 'utf8');
        html = html.replace('<script src="' + file + '.js"></script>', () => '<script>' + js + '</script>');
      }
      html = html.replace(
        /<div id="fallback"[^>]*>/,
        tag =>
          tag +
          '<img alt="Kabin Wren" style="display:block;width:100%;max-width:820px;margin:auto" src="' +
          image +
          '">'
      );
      fs.writeFileSync(out + app + '.html', html);
      for (const javaScriptEnabled of [false, true]) {
        const mobile = await b.newPage({ viewport: { width: 360, height: 800 }, isMobile: true, javaScriptEnabled });
        mobile.on('pageerror', e => errors.push(e.message));
        await mobile.setContent(html);
        await mobile.waitForSelector(javaScriptEnabled ? 'main canvas' : '#fallback img');
        assert.equal(await mobile.locator('main').isVisible(), javaScriptEnabled);
        assert.equal(await mobile.locator('#fallback').isVisible(), !javaScriptEnabled);
        await mobile.screenshot({ path: out + app + '-' + javaScriptEnabled + '.png' });
        await mobile.close();
      }
    }
    assert.deepEqual(errors, []);
  } finally {
    await b.close();
  }
})();
