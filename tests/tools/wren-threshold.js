'use strict';
// Browser-only study. Project a copy of the live traveler without moving the player.
const assert = require('node:assert/strict');
const fs = require('node:fs');
module.exports = async function threshold(p, dir, width) {
  const before = await p.evaluate(() => kettle.view().feet);
  for (const span of [96, 128]) {
    await p.evaluate(async span => {
      const frame = document.createElement('iframe');
      frame.hidden = true;
      frame.src = '/lab/wren/cabin.html?isolate=exposed&facade=' + span;
      await new Promise(done => {
        frame.onload = done;
        document.body.append(frame);
      });
      window.candidate = frame.contentDocument.querySelector('canvas');
    }, span);
    const lab = p.frames().find(f => f.url().endsWith('facade=' + span));
    const geometry = await lab.evaluate(() => elevation.geometry);
    const bounds = await p.evaluate(geo => {
      window.geometryStudy = geo;
      const actor = document.createElement('canvas');
      actor.width = 320;
      actor.height = 256;
      const ctx = actor.getContext('2d');
      ctx.scale(4, 4);
      kettle.traveler(ctx, 40, 52, 1, 0, false);
      window.studyActor = actor;
      const data = ctx.getImageData(0, 0, 320, 256).data;
      let left = 320,
        right = 0,
        top = 256;
      for (let i = 3; i < data.length; i += 4)
        if (data[i] > 96) {
          const x = (i >> 2) % 320,
            y = Math.floor(i / 1280);
          left = Math.min(left, x);
          right = Math.max(right, x);
          top = Math.min(top, y);
        }
      return { left: left / 4 - 40, right: (right + 1) / 4 - 40, height: 52 - top / 4 };
    }, geometry);
    console.log(width, span, bounds);
    assert(bounds.height > 20 && bounds.height < 39.4 * geometry.doorScale);
    assert(Math.max(-bounds.left, bounds.right) < 8.25 * geometry.doorScale);
    assert.equal(geometry.doorX / 10, 25);
    assert(geometry.right / 10 + 1.2 < 47);
    for (const mode of ['clear', 'actor', 'covered', 'repair', 'paint']) {
      const covered = mode === 'covered';
      if (covered && span !== 96) continue;
      if (width !== 390 && ['paint', 'repair'].includes(mode)) continue;
      await lab.evaluate(mode => {
        elevation.exposed = mode !== 'covered';
        elevation.damaged = mode === 'repair';
        elevation.apply(
          mode === 'paint' ? { objects: { door: { oak: '#397e7a', shade: '#235053', lit: '#8cc4aa' } } } : {},
          true
        );
      }, mode);
      await p.evaluate(
        ({ mode, span, covered }) => {
          const { slots } = kettle.view();
          if (covered) {
            const a = slots.find(r => r.type === 4),
              b = slots.find(r => r.x === a.x && r.f === 0);
            [a.type, b.type] = [b.type, a.type];
          }
          window.fit = span;
          window.parts = window.projectStudy(slots, span);
          window.atDoor = mode === 'actor' || covered;
          window.redrawStudy();
          render();
        },
        { mode, span, covered }
      );
      await p.screenshot({ path: dir + 'r6-' + width + '-' + span + '-' + mode + '.png' });
      if (width === 390) {
        const png = await lab.evaluate(mode => {
          elevation.apply(
            mode === 'paint' ? { objects: { door: { oak: '#397e7a', shade: '#235053', lit: '#8cc4aa' } } } : {},
            false
          );
          return large.toDataURL();
        }, mode);
        const shot = await p.evaluate(async png => {
          const surface = document.createElement('canvas'),
            ctx = surface.getContext('2d');
          const img = new Image();
          img.src = png;
          await img.decode();
          surface.width = img.width;
          surface.height = img.height;
          ctx.drawImage(img, 0, 0);
          const { origin, floor, unit } = geometryStudy;
          if (window.atDoor) ctx.drawImage(studyActor, origin - 15 * unit, floor - 52 * unit, 80 * unit, 64 * unit);
          return surface.toDataURL().split(',')[1];
        }, png);
        fs.writeFileSync(dir + 'detail-' + span + '-' + mode + '.png', Buffer.from(shot, 'base64'));
      }
    }
  }
  assert.deepEqual(await p.evaluate(() => kettle.view().feet), before);
};
