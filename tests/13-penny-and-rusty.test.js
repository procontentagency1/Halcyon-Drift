// Penny delivers across seasons. Both the deck and keyboard Log open the same letter archive.
module.exports = async (t, H) => {
  const p = await t.open({ viewport: { width: 667, height: 375 }, hasTouch: true, isMobile: true });
  await H.restoredKettle(p);
  await p.evaluate(() => { HD.S.day = 20; HD.newDay(false); HD.newDay(false); HD.S.wx = 'clear'; });
  await H.wait(p, 450);
  t.eq(await p.evaluate(() => HD.S.mail.inbox.map(({ id, day, read }) => [id, day, read])),
    [['wren-1', 21, false], ['marisol-request', 22, false]], 'unread letters accumulate in delivery order across the season turn');
  await p.evaluate(() => deliverMail());
  t.eq(await p.evaluate(() => HD.S.mail.inbox.length), 2, 'Penny delivers only once on the same morning');
  await H.shot(p, 'surprises-penny-landscape');
  await H.tapLocal(p, 55, -48);
  await p.getByRole('button', { name: 'Read The second circle' }).click();
  t.ok((await p.locator('#pB').textContent()).includes('Grandpa Wren'), 'mailbox tap opens Grandpa Wren’s letter');
  await p.getByRole('button', { name: 'Back to letters' }).click();
  t.eq(await p.evaluate(() => HD.S.mail.inbox.map(letter => letter.read)), [true, false], 'opening one letter leaves the other unread');
  await H.shot(p, 'surprises-mailbox-landscape');
  await p.reload();
  await p.waitForFunction(() => !document.querySelector('#loading'));
  await p.keyboard.press('l');
  await p.getByRole('button', { name: 'More · 1' }).click();
  await p.getByRole('button', { name: 'Letters · 1' }).click();
  t.eq(await p.getByRole('button', { name: 'Read The second circle' }).count(), 1, 'read story letters remain available in the Log after reload');
  await H.closePanels(p);

  // In daylight, Rusty sits left of the Kettle and Tobi remains tappable farther left.
  await p.evaluate(() => { HD.S.time = 9.5 * 60; HD.S.gd.ver++; HD.S.deb = []; });
  await H.wait(p, 500);
  const rusty = await p.evaluate(() => [RUSTY.x - HD.S.boatX, RUSTY.y - 5 - boatPos.y]);
  await H.tapLocal(p, ...rusty);
  t.ok((await p.locator('#toast').textContent()).includes('Rusty leans'), 'Rusty is tappable next to Tobi’s shed on a small phone');
  await H.shot(p, 'surprises-rusty-landscape');
  const tobi = await p.evaluate(() => [HD.npcX('tobi') - HD.S.boatX, -46]);
  await H.tapLocal(p, ...tobi);
  t.eq(await p.locator('#pT').textContent(), 'Lantern Harbor', 'Tobi keeps his own tap target');
  await p.getByRole('button', { name: 'Pat Rusty' }).click();
  t.ok((await p.locator('#toast').textContent()).includes('Rusty leans'), 'the slipway also lets the player pat Rusty');
};
