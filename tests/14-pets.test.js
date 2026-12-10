// Both pet acquisition paths use Mira's boarding and the same two spaces aboard.
module.exports = async (t, H) => {
  const dock = async p => {
    await H.closePanels(p);
    await p.evaluate(() => { HD.S.boatX = LAGOON_X; lastZone = S.zone = zoneAt(LAGOON_X); HD.B.v = 0; HD.S.leg.rest.engine = 1; });
    await p.locator('#bAct').filter({ hasText: 'Visit Mira' }).click();
    await p.locator('#pB [data-act=dock]').click();
  };
  const pets = p => p.evaluate(() => HD.S.pets.companions.map(({ type, name, aboard }) => [type, name, aboard]));
  const coins = p => p.evaluate(() => HD.S.coins);
  const visitCat = async p => {
    await H.closePanels(p);
    await p.evaluate(() => {
      HD.S.boatX = DOCKS[0].x;
      HD.B.v = 0;
      openHarborCat();
    });
  };
  const prep = async p => {
    await H.restoredKettle(p);
    await p.evaluate(() => {
      Object.assign(HD.S, { time: 10 * 60, coins: 650, boatX: DOCKS[0].x, day: 1 });
      HD.B.v = 0;
      W.pick = [];
      HD.S.hold = Array.from({ length: 4 }, () => ({ id: 'glassfin', stars: 1, size: 12 }));
    });
  };
  const adopt = async (p, type, name) => {
    await p.locator(`[data-pet-offer="${type}"]`).click();
    await p.locator('#pet-name').fill(name);
    await p.getByRole('button', { name: 'Bring aboard', exact: true }).click();
  };
  const befriend = async p => {
    for (const day of [1, 2, 4]) {
      await p.evaluate(day => { HD.S.day = day; }, day);
      await visitCat(p);
      await p.locator('[data-cat-feed]').click();
      t.eq(await p.locator('[data-cat-feed]').count(), 0, 'the cat only accepts one fish that day');
      await H.closePanels(p);
    }
    await visitCat(p);
    t.eq(await p.locator('[data-pet-accept]').count(), 0, 'feeding alone does not skip the trust window');
    await H.closePanels(p);
    await p.evaluate(() => { HD.S.day = 7; });
  };

  const p = await t.open(H.PHONE);
  await prep(p);
  t.eq(await p.evaluate(() => HD.S.pip.follow), false, 'Pip stays by default');
  await p.locator('#bCabin').click();
  await H.until(p, () => HD.scene === 'cabin');
  await H.helm(p, 'log');
  await p.locator('[data-tab=more]').click();
  await p.getByRole('button', { name: 'Pets', exact: true }).click();
  await p.getByRole('button', { name: 'Follow me', exact: true }).click();
  t.eq(await p.evaluate(() => HD.S.pip.follow), true, 'Follow me enables following');
  await p.getByRole('button', { name: 'Stay here', exact: true }).click();
  t.eq(await p.evaluate(() => HD.S.pip.follow), false, 'Stay here disables following');
  await H.closePanels(p);
  await p.locator('#bCabin').click();
  await H.until(p, () => HD.scene === 'sea' && zoomT === 0 && boatPos.x > 0);
  await p.evaluate(() => { HD.S.boatX = LAGOON_X; lastZone = S.zone = zoneAt(LAGOON_X); HD.S.leg.rest.engine = 1; camX = seaCameraX(); });
  await H.wait(p, 160);
  const mira = await p.evaluate(() => HD.toScreen(MIRA_HOUSE.x - HD.S.boatX, MIRA_HOUSE.y - 55 - boatPos.y));
  await p.touchscreen.tap(mira.x, mira.y);
  t.eq(await p.locator('#pT').textContent(), "Mira's adoption house", 'Mira’s porch opens by tapping on a phone');
  await H.shot(p, 'pets-mira-portrait');
  await H.closePanels(p);

  // Story first, then adoption. At the limit, an offer cannot charge the donation.
  await befriend(p);
  await visitCat(p);
  await p.locator('#pet-name').fill('Wren & Co');
  await p.locator('[data-pet-accept]').click();
  t.eq(await pets(p), [['harbor', 'Wren & Co', true]], 'the story cat can join without a donation');
  t.eq(await coins(p), 650, 'story acquisition is free');
  await dock(p);
  await adopt(p, 'calico', 'Crumpet');
  t.eq(await coins(p), 400, 'adoption charges the displayed donation once');
  await dock(p);
  await p.locator('[data-pet-offer=spotted]').click();
  t.eq(await p.locator('[data-pet-accept]').count(), 0, 'full boat cannot confirm a paid adoption');
  t.eq(await coins(p), 400, 'reviewing adoption with a full boat charges nothing');
  await p.locator('#panel').getByRole('button', { name: 'Visit Mira', exact: true }).click();
  await p.locator('[data-pet-move=calico]').click();
  await adopt(p, 'spotted', 'Toast');
  await dock(p);
  t.ok(await p.locator('[data-pet-move=calico]').isDisabled(), 'a boarded pet cannot be retrieved into a full boat');
  await p.locator('[data-pet-move=spotted]').click();
  await p.locator('[data-pet-move=calico]').click();
  t.eq(await pets(p), [['harbor', 'Wren & Co', true], ['calico', 'Crumpet', true], ['spotted', 'Toast', false]],
    'boarding and retrieval share the same capacity');
  await p.reload();
  await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
  t.eq(await pets(p), [['harbor', 'Wren & Co', true], ['calico', 'Crumpet', true], ['spotted', 'Toast', false]],
    'names, ownership and boarding persist after reload');
  t.ok(await p.evaluate(() => HD.S.boatX === LAGOON_X), 'the boat reloads at Mira’s lagoon berth');

  // Keep the story offer available while both places are used.
  const q = await t.open(H.PC);
  await prep(q);
  await dock(q);
  await adopt(q, 'calico', 'Melon');
  await dock(q);
  await adopt(q, 'spotted', 'Pepper');
  await befriend(q);
  await visitCat(q);
  t.eq(await q.locator('[data-pet-accept]').count(), 0, 'the story cat waits when the boat is full');
  await dock(q);
  await q.locator('[data-pet-move=spotted]').click();
  await visitCat(q);
  await q.locator('[data-pet-accept]').click();
  t.eq(await pets(q), [['calico', 'Melon', true], ['spotted', 'Pepper', false], ['harbor', 'Marmalade', true]],
    'adoption-first players can make space and return to their story offer');
  await q.locator('#bCabin').click();
  await H.until(q, () => HD.scene === 'cabin');
  await H.shot(q, 'pets-cabin-pc');
};
