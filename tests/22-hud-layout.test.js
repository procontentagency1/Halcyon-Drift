// 0.6.3.1 Screen layout: Button size, Hand, Ring bar and Minimal screen in Settings, played through the
// Settings sheet on a phone; the choices belong to the device and survive a reload. Also the sideways hint
// that shows only once.
const SIDE = { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true };

module.exports = async (t, H) => {
  const p = await t.open(SIDE);
  await H.restoredKettle(p);
  const box = sel => p.locator(sel).boundingBox();
  const openSettings = async () => {
    await p.locator('#bMenu').tap(); await H.until(p, H.PANEL);
    await p.locator('#pB [data-act=settings]').tap();
    await H.until(p, () => document.getElementById('pT').textContent === 'Settings');
  };
  await openSettings();
  t.eq(await p.locator('#pB [aria-label="Button size"] button').allTextContents(), ['Small', 'Normal', 'Large'], 'Settings offer three button sizes');
  t.eq(await p.locator('#pB [aria-label="Hand"] button[aria-pressed=true]').textContent(), 'Right', 'the right hand is the default');
  t.eq(await p.locator('#pB [aria-label="Ring bar"] button[aria-pressed=true]').textContent(), 'Brief', 'the ring bar is brief by default');
  await H.shot(p, 'layout-settings-sideways');

  // Button size and Hand
  await p.locator('#pB [data-hs="1.18"]').tap();
  await p.locator('#pB [data-hand=left]').tap();
  await p.locator('#pB [data-ring=always]').tap();
  t.eq(await p.locator('#pB [data-hand=left]').getAttribute('aria-pressed'), 'true', 'Left shows as chosen');
  await H.closePanels(p);
  const [dock, lever, clock] = await Promise.all(['#bAct', '#lever', '#clock'].map(box));
  t.eq([Math.round(dock.width), Math.round(clock.width)], [90, 61], 'Large makes Dock and the clock bigger');
  t.ok(dock.x < 40 && lever.x + lever.width > 844 - 40, 'Left puts the actions on the left and the lever on the right');
  const cab = await box('#bCabin');
  t.ok(cab.x > dock.x + dock.width + 8, 'Cabin sits beside Dock on the left side');
  await H.shot(p, 'layout-left-large');

  // Ring bar: Always keeps the full bar after the brief moment
  await p.evaluate(() => { ringUntil = 0; });
  await H.wait(p, 300);
  t.ok(await p.evaluate(() => !el.ring.classList.contains('mini')), 'Ring bar: Always keeps the stops either way');

  // the choices survive a reload
  await p.reload();
  await H.until(p, () => window.HD && HD.S);
  await H.closePanels(p);
  t.ok(await p.evaluate(() => document.getElementById('hud').classList.contains('lefty') && getComputedStyle(document.documentElement).getPropertyValue('--hs').trim() === '1.18'), 'Hand and Button size survive a reload');

  // back to the defaults, then Minimal screen
  await openSettings();
  await p.locator('#pB [data-hs="1"]').tap();
  await p.locator('#pB [data-hand=right]').tap();
  await p.locator('#pB [data-ring=brief]').tap();
  await p.locator('#pB [data-act=minimal]').tap();
  t.eq(await p.locator('#pB [data-act=minimal]').getAttribute('aria-checked'), 'true', 'the Minimal screen switch turns on');
  await H.closePanels(p);
  await p.evaluate(() => { HD.B.v = 0; el.toast.replaceChildren(); lastInput = performance.now() - 7000; });
  await H.until(p, () => document.getElementById('hud').classList.contains('idle'));
  const rest = await p.evaluate(() => ['#bMenu', '#obj', '#bCabin', '#meters', '#bAct', '#clock'].map(s => +getComputedStyle(document.querySelector(s)).opacity));
  await H.until(p, () => +getComputedStyle(document.getElementById('bMenu')).opacity < 0.05, null, 3000);
  t.eq(await p.evaluate(() => ['#meters', '#bAct', '#clock'].map(s => getComputedStyle(document.querySelector(s)).opacity)), ['1', '1', '1'], 'at rest the meters, the clock and the big action stay');
  t.ok(rest.length === 6 && await p.evaluate(() => getComputedStyle(document.getElementById('bCabin')).pointerEvents === 'none'), 'the other buttons fade and cannot be hit by mistake');
  await H.shot(p, 'layout-minimal-rest');
  await p.mouse.click(422, 300);
  await H.until(p, () => !document.getElementById('hud').classList.contains('idle'));
  t.ok(true, 'a tap anywhere wakes the buttons');
  await p.evaluate(() => setPref('minimal', 0));

  // the sideways hint shows once per device
  const u = await t.open(H.PHONE);
  await H.restoredKettle(u);
  t.ok(await u.evaluate(() => getComputedStyle(document.getElementById('hint')).display !== 'none'), 'upright, the hint to turn the phone shows on a first visit');
  await H.until(u, () => getComputedStyle(document.getElementById('hint')).display === 'none', null, 12000);
  await u.reload();
  await H.until(u, () => window.HD && HD.S);
  t.eq(await u.evaluate(() => getComputedStyle(document.getElementById('hint')).display), 'none', 'and not again on this device');
};
