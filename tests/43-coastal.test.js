module.exports = async (t, H) => {
  const p = await t.open(H.PC, '?lab=1');
  await p.waitForFunction(() => window.harborStudy && kettle.view().illustrated);
  const framing = await p.evaluate(() => {
    const before = kettle.view();
    document.querySelector('#bayGuide').checked = true;
    document.querySelector('#closeBoat').checked = true;
    render();
    const { z, left, right, slots } = kettle.view();
    return [Math.round((right - left) * z * harborStudy.framing * 100 / innerWidth), before.z === z, JSON.stringify(slots) === JSON.stringify(before.slots)];
  });
  t.eq(framing, [44,true,true], 'closer composition leaves play geometry intact');
  await p.setViewportSize({width:390,height:844});
  await p.waitForFunction(()=>harborStudy.framing===1);
  t.eq(await p.evaluate(()=>localStorage.length),0,'portrait fit with no voyage writes');
};
