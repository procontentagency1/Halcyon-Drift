// Systems from alpha 0.1–0.3, on a fully restored Kettle: harbor (sell, shop, upgrades, friends, gifts),
// cabin (workbench, galley stove, decorating, wallpaper, bed), saving, Beacon One, map, logbook,
// route speed, reduced motion, and the phone layout.
module.exports = async (t, H) => {
  const p = await t.open(H.PC);
  const ev = f => p.evaluate(f);
  await H.restoredKettle(p);

  // --- harbor
  await ev(() => { const S = HD.S; S.hold = [{ id: 'velvetray', size: 70, stars: 2 }, { id: 'puffcod', size: 30, stars: 2 }, { id: 'puffcod', size: 20, stars: 1 }, { id: 'sunsnapper', size: 30, stars: 2 }];
    Object.assign(S.items, { kelp: 10, scales: 6, driftwood: 8, glass: 3, scrap: 3, fillet: 2 }); S.coins = 3000; S.boatX = 470; HD.dock(); });
  await H.wait(p, 400);
  const c0 = await ev(() => HD.S.coins);
  await p.locator('[data-act=sellf][data-id=puffcod]').first().click(); await H.wait(p, 200);
  t.ok((await ev(() => HD.S.coins)) > c0, 'selling puffcod adds coins');
  await p.click('[data-tab=buy]'); await p.click('[data-act=buyf][data-id=sofa]'); await H.wait(p, 200);
  t.ok(await ev(() => (HD.S.furn.sofa || 0) >= 1), 'bought a sofa at the shop');
  await ev(() => { HD.S.boatX = BEACON_X + 40; HD.openBeacon(); });
  await H.closePanels(p);
  await ev(() => HD.openBeacon('tackle'));
  await p.click('[data-act=gear-rod]');
  t.eq(await ev(() => HD.S.upg.rod), 1, 'Pell upgrades the rod');
  await H.closePanels(p);
  await ev(() => { HD.S.boatX = HARBOR_X + 40; HD.openHarbor('sell'); });
  await p.click('[data-tab=friends]'); await p.click('[data-act=giftpick][data-npc=marisol]'); await H.wait(p, 200);
  const fp = await ev(() => HD.S.fr.marisol.p);
  await p.click('[data-act=give][data-id=sunsnapper]'); await H.wait(p, 300);
  t.ok(await ev(() => HD.S.fr.marisol.p) > fp, 'a gift raises Marisol\'s friendship');
  await H.shot(p, 'older-harbor-gift');
  await H.closePanels(p);

  // --- cabin
  await p.keyboard.press('e'); await H.wait(p, 1500);
  t.eq(await ev(() => HD.scene), 'cabin', 'E opens the cabin');
  await H.tapLocal(p, 66, -40); await H.until(p, H.PANEL);
  t.eq(await p.textContent('#pT'), 'Workbench', 'tap the workbench: walk there and open it');
  for (const id of ['lamp', 'kelprug', 'trophy']) await p.click(`#pB [data-id=${id}]`);
  t.ok(await ev(() => HD.S.furn.lamp && HD.S.furn.kelprug && HD.S.furn.trophy), 'crafted a lamp, a kelp rug and a trophy');
  await H.closePanels(p);
  await H.tapLocal(p, -72, -96); await H.until(p, H.PANEL, null, 15000);
  t.eq(await p.textContent('#pT'), 'Galley stove', 'tap the stove: climb the ladder, walk there and open it');
  await p.click('#pB [data-id=soup]'); await H.wait(p, 200);
  t.ok(await ev(() => (HD.S.items.soup || 0) >= 1), 'cooked a soup');
  await H.closePanels(p);

  await p.click('#bDeco'); await H.wait(p, 300);
  const place = async (slot, id) => {
    const xy = { l_big: [-62, -38], l_small: [-31, -38], l_rug: [-58, -27], u_wall: [-50, -114], l_wall1: [-82, -60], l_plant: [-93, -38] }[slot];
    await H.tapLocal(p, xy[0], xy[1]); await H.wait(p, 250);
    const b = await p.$(`#pB [data-id=${id}]:not([disabled])`); if (b) await b.click(); else await H.closePanels(p);
    await H.wait(p, 200); return !!b;
  };
  const placed = [];
  for (const [s, id] of [['l_big', 'sofa'], ['l_small', 'lamp'], ['l_rug', 'kelprug'], ['l_wall1', 'trophy'], ['u_wall', 'clock'], ['l_plant', 'fern']]) placed.push(await place(s, id));
  t.eq(placed, [true, true, true, true, true, true], 'six furniture pieces placed in their slots');
  await H.tapLocal(p, 28, -78); await H.wait(p, 250);
  t.eq(await p.textContent('#pT'), 'Wallpaper', 'tapping a wall while decorating opens wallpaper');
  await H.closePanels(p);
  await p.click('#bDeco'); await H.wait(p, 300);
  t.ok(await ev(() => HD.comfort()) >= 20, 'comfort rises with furniture');
  t.ok(await ev(() => ['rod2', 'cook', 'decor', 'homey'].every(g => HD.S.goals[g])), 'goals: rod2, cook, decor, homey');
  await ev(() => { HD.S.time = 20.5 * 60; }); await H.wait(p, 400);
  await H.shot(p, 'older-cabin-decorated');
  await H.tapLocal(p, 8, -36); await H.until(p, H.PANEL, null, 12000);
  t.eq(await p.textContent('#pT'), 'Sleep until morning?', 'tap the bed: sleep prompt');
  await p.click('#pB [data-act=sleep]'); await H.wait(p, 800);
  t.eq(await ev(() => [HD.S.day, HD.S.time]), [2, 360], 'sleeping moves to 6:00 AM the next day');
  await H.closePanels(p);
  await p.keyboard.press('e'); await H.wait(p, 900);

  // --- the save survives a reload
  await p.reload(); await H.wait(p, 1500);
  t.eq(await ev(() => [HD.S.day, HD.S.upg.rod, Object.keys(HD.S.placed).length]), [2, 1, 6], 'after reload: day, rod upgrade and furniture are kept');
  t.ok(!(await H.panelOpen(p)), 'after reload: no intro');

  // --- Beacon One
  await ev(() => { HD.S.time = 10 * 60; HD.S.boatX = 1940; HD.B.v = 0; }); await H.wait(p, 300);
  t.eq(await p.textContent('#bAct'), 'Visit Pell', 'the action button offers Visit Pell near the beacon');
  await ev(() => { const S = HD.S; S.hold = [{ id: 'glassfin', size: 20, stars: 1 }, { id: 'glassfin', size: 20, stars: 2 }, { id: 'puffcod', size: 20, stars: 1 }, { id: 'ribbon', size: 40, stars: 1 }];
    Object.assign(S.items, { driftwood: 8, kelp: 6, soup: 1 }); S.coins = 500; HD.openBeacon(); });
  await H.wait(p, 300); await H.closePanels(p); await ev(() => HD.openBeacon()); await H.wait(p, 300);
  for (let k = 0; k < 8; k++) { const b = await p.$('[data-act=offer]:not([disabled])'); if (!b) break; await b.click(); await H.wait(p, 80); }
  await p.click('[data-tab=beacon]').catch(() => {});
  const light = await p.$('[data-act=light]:not([disabled])');
  t.ok(!!light, 'all supplies in: the beacon can be lit');
  if (light) { await light.click(); for (let i = 0; i < 6; i++) { const n = await p.$('[data-act=next]:visible'); if (!n) break; await n.click(); await H.wait(p, 80); } }
  t.eq(await ev(() => HD.S.lit.b1), await ev(() => HD.S.day), 'Beacon One is lit (S.lit.b1 stores the day it was lit)');
  await H.closePanels(p);
  await ev(() => { HD.S.time = 21 * 60; HD.S.boatX = 1600; }); await H.wait(p, 1200);
  await H.shot(p, 'older-beacon-lit-night');
  await p.keyboard.press('m'); await H.wait(p, 300);
  t.ok((await p.textContent('#pT')).length > 0, 'M opens the map');
  await H.shot(p, 'older-map'); await H.closePanels(p);
  await ev(() => { HD.addXP('fishing', 300); HD.addFr('marisol', 70); });
  await H.helm(p, 'log'); await p.click('[data-tab=friends]'); await H.shot(p, 'older-log-friends');
  await p.click('[data-tab=more]'); await p.click('[data-tab=skills]'); await H.shot(p, 'older-log-skills');
  await p.click('[data-tab=kettle]'); t.ok((await p.textContent('#pB')).length > 20, 'the logbook has a Kettle tab');
  await H.closePanels(p);

  // --- the lit route makes sailing faster (1.5×)
  await ev(() => { HD.S.time = 12 * 60; HD.S.boatX = 900; HD.B.v = 0; });
  const v = await ev(async () => { HD.I.r = 1; await new Promise(r => setTimeout(r, 2500)); HD.I.r = 0; return HD.B.v; });
  t.ok(v > 130, `route speed is boosted (${Math.round(v)})`);

  // --- reduced motion: toggle, persists over a reload
  await p.click('#bMenu'); await H.wait(p, 300); await p.click('[data-act=calm]');
  const calm = await ev(() => HD.calm);
  await H.closePanels(p); await p.reload(); await H.wait(p, 1500);
  t.eq(await ev(() => HD.calm), calm, 'reduced motion setting survives a reload');
  t.eq(await ev(() => document.body.classList.contains('calm')), calm, 'body class follows the setting');

  // --- phone: map from the objective chip
  const m = await t.open(H.PHONE);
  await H.restoredKettle(m);
  await m.evaluate(() => { HD.S.boatX = 1750; }); await H.wait(m, 600);
  await m.click('#obj'); await H.wait(m, 300);
  t.ok(await H.panelOpen(m), 'phone: tapping the objective chip opens the map');
  await H.shot(m, 'older-phone-map');
};
