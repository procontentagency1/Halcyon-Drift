// Browser timings vary by machine. Protect the work removed from both sailing paths instead.
module.exports = async (t, H) => {
  for (const query of ['?aq=0', '?kettle=1&midway=1&aq=0']) {
    const p = await t.open({ ...H.PHONE, viewport: { width: 844, height: 390 }, deviceScaleFactor: 2 }, query);
    await H.restoredKettle(p);
    const result = await p.evaluate(() => {
      S.boatX = 470;
      camX = seaCameraX();
      S.time = 540;
      S.wx = 'clear';
      S.ev = null;
      talk.id = null;
      update(0);
      let slots = [];
      let nearCount = 0,
        tiles = 0,
        reflection = 0,
        scenery = 0,
        far = 0;
      const old = { paintNear, paintSeaHarborRow, drawIslands, blit: rc.drawImage };
      paintNear = (...args) => {
        nearCount++;
        return old.paintNear(...args);
      };
      paintSeaHarborRow = (...args) => {
        tiles++;
        slots.push(args[2] + 2);
        return old.paintSeaHarborRow(...args);
      };
      drawIslands = (...args) => {
        scenery++;
        return old.drawIslands(...args);
      };
      rc.drawImage = function (source, ...args) {
        if (source === near) reflection++;
        else far++;
        return old.blit.call(this, source, ...args);
      };
      try {
        HARBOR_SPC.clear();
        render();
        const cold = tiles;
        slots = [];
        tiles = nearCount = scenery = reflection = far = 0;
        for (let i = 0; i < 12; i++) {
          S.time = 540 + i * 2;
          S.boatX = 470 + i;
          camX = seaCameraX();
          update(0);
          render();
        }
        // The right edge crosses x=540 during the run. Only that newly visible tile should paint.
        const crossing = { nearCount, scenery, reflection, far, tiles, slots: slots.slice() };
        tiles = 0;
        for (const scale of [0.9, 0.8, 0.7, 1]) {
          QS = scale;
          resize();
          update(0);
          render();
        }
        const resizePaints = tiles;
        S.time = 1260;
        const counts = [];
        for (let i = 0; i < 12; i++) {
          tiles = 0;
          render();
          counts.push(tiles);
        }
        const atNight = rc.getImageData(0, Math.floor(toPxY(WL) * RS), refl.width, 24).data;
        return {
          cold,
          crossing,
          counts,
          resizePaints,
          wet: atNight.some((v, i) => i % 4 === 3 && v > 100),
          clean: !mirrorScenery && !seaLens
        };
      } finally {
        paintNear = old.paintNear;
        paintSeaHarborRow = old.paintSeaHarborRow;
        drawIslands = old.drawIslands;
        rc.drawImage = old.blit;
      }
    });
    const c = result.crossing;
    t.ok(result.cold >= 4, 'populate the harbor at full resolution ' + query);
    t.eq(
      [c.nearCount, c.scenery, c.reflection],
      [12, 12, 12],
      'one near and one island pass, live reflection each frame ' + query
    );
    t.ok(
      c.far >= 12 && result.wet && result.clean,
      'distant sprites and lit reflections reach water without leaking camera state ' + query
    );
    t.eq(c.slots, [540], 'only the new eastern tile paints during daylight ' + query);
    t.eq(result.resizePaints, 0, 'no tile rebuilds as adaptive quality changes ' + query);
    t.ok(
      Math.max(...result.counts) === 1 &&
        result.counts.reduce((a, b) => a + b, 0) === result.cold + 1 &&
        result.counts.at(-1) === 0,
      'night change replaces every visible tile one at a time ' + query + ' ' + result.counts
    );
  }
};
