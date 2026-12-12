// Check the opt-in boat with real inputs and exhaustively walk its frame graph.
module.exports = async (t, H) => {
  const p = await t.open(H.PHONE);
  await H.restoredKettle(p);
  const original = await p.evaluate(() => {
    S.coins = 731;
    paused = true; update(0); // settle income and freeze the source clock through its final visibility save
    save();
    return localStorage.getItem(KEY);
  });
  t.eq(await p.evaluate(() => HD.kettle), null, 'ordinary voyages keep the old cabin');
  await p.goto(H.GAME + '?kettle=1&aq=0');
  await p.waitForSelector('#bCabin:visible');
  await p.locator('#bCabin').tap();
  await p.waitForFunction(() => HD.scene === 'aboard');
  t.eq(await p.evaluate(() => {
    const copied = S.coins;
    S.coins = 32; save();
    return [copied, KEY, localStorage.getItem('halcyon-drift-alpha-1')];
  }), [731, 'one-kettle:halcyon-drift-alpha-1', original], 'preview copies once and saves separately');
  const view = () => p.evaluate(() => HD.kettle.view());
  t.eq((await view()).slots.map(s => s.type), [4,1,2,6], 'cabin, galley, greenhouse, workshop');
  const tap = async id => {
    const pt = await p.evaluate(id => {
      const s = HD.kettle.view().slots.find(s => s.id === id);
      return HD.toScreen(s.x, s.y - 42);
    }, id);
    await p.touchscreen.tap(pt.x, pt.y);
  };
  await tap(0);
  await p.waitForFunction(() => HD.kettle.view().inside === 0 && !HD.kettle.view().moving);
  t.eq((await view()).feet, {x:-57,y:-118,f:1}, 'tap climbs and opens the door');
  await p.keyboard.press('+');
  const zoomed = await view();
  await p.keyboard.press('0');
  t.ok((await view()).z < zoomed.z, 'whole boat returns from zoom');
  await p.mouse.move(200,410); await p.mouse.down(); await p.mouse.move(265,425); await p.mouse.up();
  t.ok(!(await view()).moving, 'panning does not walk');
  t.eq((await view()).builds, zoomed.builds, 'panning and zoom reuse sprites');
  await p.evaluate(() => HD.setCalm(true));
  for(const [width,height] of [[360,640],[390,844],[844,390],[1280,720]]){
    await p.setViewportSize({width,height});
    await p.waitForFunction(w=>innerWidth===w,width);
    await p.evaluate(() => new Promise(resolve=> requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
    const result=await p.evaluate(()=>{
      let visits=0;
      for(let bow=0;bow<3;bow++)for(let stern=0;stern<3;stern++)for(let hold=0;hold<3;hold++){
        HD.kettle.configure([bow,stern,hold]);
        const {slots,left,right}=HD.kettle.view();
        if(HD.toScreen(left,-260).x<0 || HD.toScreen(right,0).x>innerWidth ||
            HD.toScreen(0,-260).y<0 || HD.toScreen(0,hold?120:10).y>innerHeight)return 'clipped';
        for(const s of slots){
          HD.kettle.whole();
          const a=HD.toScreen(s.x,s.y-42), b=HD.toLocal(a.x,a.y);
          if(Math.hypot(b.x-s.x,b.y-s.y+42)>1e-6)return 'inverse';
          HD.kettle.visit(s.id);
          HD.kettle.tick(14);
          const v=HD.kettle.view();
          if(v.inside!==s.id||v.moving||v.feet.f!==s.f)return [bow,stern,hold,s.id,v.feet];
          visits++;
        }
      }
      return visits;
    });
    t.eq(result,189,'all 27 templates fit and route at '+width+'×'+height);
  }
  await p.keyboard.press('Escape');
  await p.waitForFunction(()=>HD.kettle.view().inside===-1);
  await p.keyboard.press('ArrowUp');
  await p.waitForFunction(()=>HD.kettle.view().feet.f===0);
  t.ok(await p.locator('#bCabin').isVisible(),'keyboard returns from hold');
  await p.locator('#bCabin').click();
  t.eq(await p.evaluate(()=>HD.scene),'sea','return to helm');
  await p.reload();
  await p.waitForFunction(()=>window.HD && !document.querySelector('#loading'));
  t.eq(await p.evaluate(()=>S.coins),32,'reload keeps the preview voyage');
};
