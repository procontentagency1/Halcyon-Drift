// The 0.6.1 Art pass: the body kit gives every person their own shape (the silhouette test), children
// are shorter than adults, elders are drawn as elders, and speech cues sit above each person's head.
const fs = require('fs');
const path = require('path');

module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  await H.closePanels(p);

  // Draw everyone as a flat dark shape, feet on one line, and compare every pair of shapes.
  const r = await p.evaluate(() => {
    const ids = Object.keys(NPCS),
      W = 90,
      HGT = 220,
      sc = 3.6;
    const masks = {},
      tops = {};
    const row = document.createElement('canvas');
    row.width = W * (ids.length + 1);
    row.height = HGT;
    const rc = row.getContext('2d');
    rc.fillStyle = '#fff';
    rc.fillRect(0, 0, row.width, HGT);
    [...ids, 'player'].forEach((id, i) => {
      const cv = document.createElement('canvas');
      cv.width = W;
      cv.height = HGT;
      const c = cv.getContext('2d');
      c.translate(W / 2, HGT - 12);
      c.scale(sc, sc);
      if (id === 'player') personRaw(c, 0, 0, 1, 0, false, 0, {}, 0, false);
      else personKit(c, 0, 0, 1, 0, 0, NPCS[id].look, 0, false, 0);
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = '#2a2340';
      c.fillRect(0, 0, W, HGT);
      const d = c.getImageData(0, 0, W, HGT).data,
        m = new Uint8Array(W * HGT);
      for (let k = 0; k < m.length; k++) m[k] = d[k * 4 + 3] > 40 ? 1 : 0;
      masks[id] = m;
      rc.drawImage(cv, W * i, 0);
      tops[id] = id === 'player' ? 35 : headTop(NPCS[id].look);
    });
    const names = Object.keys(masks),
      pairs = [];
    for (let a = 0; a < names.length; a++)
      for (let b = a + 1; b < names.length; b++) {
        const A = masks[names[a]],
          B = masks[names[b]];
        let x = 0,
          u = 0;
        for (let k = 0; k < A.length; k++) {
          if (A[k] || B[k]) u++;
          if (A[k] !== B[k]) x++;
        }
        pairs.push([names[a] + '/' + names[b], x / u]);
      }
    return { pairs, tops, png: row.toDataURL(), looks: Object.fromEntries(ids.map(id => [id, NPCS[id].look])) };
  });
  fs.writeFileSync(path.join(H.OUT, 'silhouettes.png'), Buffer.from(r.png.split(',')[1], 'base64'));

  // Before the kit Marisol and Mira had exactly the same shape (0%); now every pair must differ by at least 20%.
  const worst = r.pairs.reduce((a, b) => (b[1] < a[1] ? b : a));
  t.ok(worst[1] >= 0.2, `every two people differ in shape by at least 20% (closest: ${worst[0]} ${(worst[1] * 100).toFixed(0)}%)`);

  // Every person in the game uses the body kit, and no two share a garment or a hair style.
  const looks = Object.values(r.looks);
  t.ok(looks.every(l => l && l.kit), 'all seven people are drawn with the body kit');
  t.eq(new Set(looks.map(l => l.cloth)).size >= 6, true, 'clothes come in at least six different shapes');
  t.eq(new Set(looks.map(l => l.hairStyle)).size, looks.length, 'no two people share a hair style');
  t.eq(new Set(looks.map(l => l.c1)).size, looks.length, 'no two people share a main colour');

  // Children are shorter than every adult; elders are elders.
  const adults = Object.keys(r.looks).filter(id => r.looks[id].age !== 'child');
  for (const kid of ['kiki', 'bas'])
    t.ok(
      adults.every(a => r.tops[kid] < r.tops[a] - 5),
      `${kid} is clearly shorter than every adult (${r.tops[kid].toFixed(0)} units)`
    );
  t.eq([r.looks.pell.age, r.looks.ondo.age], ['elder', 'elder'], 'Pell and Auntie Ondo are drawn as elders');

  // The speech bubble and the chat cue follow each head, so a child's is lower than Tobi's.
  const bub = await p.evaluate(() => {
    const out = {},
      was = nearS;
    nearS = 1; // between frames it is left at the reflection's half size
    for (const id of ['kiki', 'tobi']) {
      talk.id = id;
      saying = null;
      const c = document.createElement('canvas').getContext('2d');
      npcAt[id] = npcAt[id] || {};
      Object.assign(npcAt[id], { on: true, x: camX + 100, dir: 1, walk: 0, amt: 0 });
      drawFriend(c, id, 200);
      out[id] = saying && saying.y;
    }
    talk.id = null;
    saying = null;
    nearS = was;
    return out;
  });
  t.ok(bub.kiki > bub.tobi + 5, `a child's speech bubble sits lower than Tobi's (${bub.kiki} vs ${bub.tobi})`);
  t.ok(bub.kiki !== null && 200 - bub.kiki > r.tops.kiki, "Kiki's bubble sits above her head");

  // The twins are shorter now, but their tap area is as big as before: tap each on a small phone.
  const ph = await t.open({ viewport: { width: 560, height: 283 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await H.restoredKettle(ph);
  await H.closePanels(ph);
  for (const [id, name] of [
    ['kiki', 'Kiki'],
    ['bas', 'Bas']
  ]) {
    await ph.evaluate(() => {
      // the Kettle stays west of the twins (her mailbox is not in front of them) and close enough to visit
      Object.assign(HD.S, { day: 2, time: 11 * 60, wx: 'clear', boatX: HARBOR_X - 60 });
      B.v = 0;
    });
    await H.wait(ph, 600);
    // tap the middle of the child's body, in the Kettle's local units
    const at = await ph.evaluate(id => ({ x: npcX(id) - HD.S.boatX, y: WL - 27 - 14 - boatPos.y }), id);
    await H.tapLocal(ph, at.x, at.y);
    await H.until(ph, H.PANEL);
    const txt = await ph.locator("#pT").textContent();
    t.ok(txt.includes(name), `tapping ${name} on a small phone opens the twins (${txt})`);
    await H.closePanels(ph);
  }

  // No old name is left in the visible text (0.6.1 clearer names): the HUD, the Bag and the harbor.
  await ph.evaluate(() => {
    HD.S.boatX = HARBOR_X - 40;
    HD.S.items.glass = 1;
  });
  await H.wait(ph, 400);
  const OLD = /\b(TM|Bloomtide|Glimmertide|Driftfall|Stillwater|Moonglass shard|drip coil|offerings?)\b/;
  let seen = await ph.evaluate(() => document.getElementById('hud').innerText);
  t.ok(!OLD.test(seen) && /Spring/.test(seen) && /coins$/.test(await ph.getAttribute('#bBag', 'aria-label')), 'the HUD says coins and Spring');
  for (const open of [() => openBag(), () => openHarbor('marisol'), () => openHarbor('tobi'), () => openBeacon()]) {
    await ph.evaluate(open);
    await H.until(ph, H.PANEL);
    seen = await ph.locator('#pB').innerText();
    t.ok(!OLD.test(seen), `no old name in ${await ph.locator('#pT').innerText()} (${(seen.match(OLD) || ['none'])[0]})`);
    await H.closePanels(ph);
  }
};

