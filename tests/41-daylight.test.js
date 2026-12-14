// Exercise the actual rendering path rather than inspecting a concept capture.
module.exports = async (t, H) => {
  const page = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 } }, '?lab=1&scenery');
  page.setDefaultTimeout(7000);
  await page.waitForFunction(() => window.harborStudy && harborDaylight(palette(S.time)) === 1);
  t.ok(
    !(await page.isChecked('#vessel')) && !(await page.isChecked('#quay')),
    'direct scenery link hides the near plane'
  );
  const moon = await page.evaluate(() => {
    const day = S.day;
    const c = document.createElement('canvas').getContext('2d');
    const painted = palette(750);
    const coverage = day => {
      S.day = day;
      harborMoon(c, 1, painted);
      const canvas = noonDisc.canvas;
      const rgba = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      let count = 0;
      for (let i = 3; i < rgba.length; i += 4) if (rgba[i] > 128) count++;
      return count;
    };
    try {
      const full = coverage(2),
        disc = noonDisc.canvas,
        thin = coverage(5);
      return [full > thin * 4, disc === noonDisc.canvas, coverage(2) === full];
    } finally {
      S.day = day;
      harborMoon(c, 1, painted);
    }
  });
  t.eq(moon, [true, true, true], 'daylight moon follows phase and reuses one clean surface');
  const data = await page.evaluate(() => {
    const c = document.createElement('canvas').getContext('2d');
    c.canvas.width = VW;
    let samples;
    c.drawImage = (img, x) => {
      if (daylightSheets.includes(img)) samples.push(x);
    };
    function at(offset) {
      S.boatX = DOCKS[0].x + offset;
      samples = [];
      drawHarborDistance(c, 1, palette(750));
      return samples;
    }
    const a = at(0),
      b = at(10),
      back = at(0);
    const w = () => harborDaylight(palette(750));
    const night = harborDaylight(palette(1320));
    S.wx = 'rain';
    const rain = w();
    S.wx = 'clear';
    S.boatX += 580;
    const crossing = w();
    S.boatX += 150;
    const sea = w();
    at(0);
    save();
    return [
      a.map((x, i) => Math.round((x - b[i]) * 100)),
      JSON.stringify(a) === JSON.stringify(back),
      night,
      rain,
      crossing,
      sea,
      localStorage.length
    ];
  });
  t.eq(
    data,
    [[65, 160, 320], true, 0, 0, 0.5, 0, 0],
    'parallax, reversal, night, weather, crossing and no save writes'
  );
  await page.click('#scenery');
  t.ok((await page.isChecked('#vessel')) && (await page.isChecked('#quay')), 'restore full scene');
  await page.click('[data-view=original]');
  t.eq(await page.evaluate(() => harborDaylight(palette(750))), 0, 'previous renderer');
  await page.click('[data-view=reference]');
  await page.locator('#study').evaluate(img => img.decode());
  t.ok(await page.isVisible('#study'), 'reference decodes');
  await page.click('[data-view=latest]');
  await page.click('#inspect');
  await page.uncheck('#town');
  t.eq(await page.evaluate(() => window.harborStudy.town), false, 'town can be isolated');
  await page.click('#clean');
  await page.touchscreen.tap(402, 120);
  t.ok(await page.isVisible('#clean'), 'tap restores tools');
  const off = await t.open(H.PC, '?paint=0');
  t.eq(await off.evaluate(() => daylightSheets), null, 'no panorama downloads on procedural path');
};
