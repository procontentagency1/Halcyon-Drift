// Phone and desktop captures of real midway states. No lab frame overrides.
const {chromium}=require('playwright');
const H=require('../helpers');
(async()=>{
 const browser=await chromium.launch();
 try {
  const p=await H.open(browser,{...H.PHONE,deviceScaleFactor:2},'?kettle=1&midway=1');
  await H.closePanels(p);
  await p.evaluate(()=>{HD.setCalm(true); S.tips.ring=1;S.leg.rest.pump=1; S.kettle.color=2; kettle.sync();});
  for(const [width,height] of [[390,844],[844,390],[1280,720],[360,640]]){
   await p.setViewportSize({width,height});
   const snap=async id=>{
     await p.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
     await H.shot(p,'midway-'+width+'-'+id);
   };
   await p.evaluate(()=>{S.time=600;S.kettle.room=-1;});
   await snap('sea');
   await p.evaluate(()=>{HD.enterCabin();HD.kettle.whole()});
   await snap('deck');
   await p.evaluate(()=>{HD.kettle.visit(6);HD.kettle.tick(14);S.time=1260});
   await snap('room');
   await p.evaluate(()=>{HD.leaveCabin();openKettleBuild()});
   await snap('build');
   await H.closePanels(p);
  }
  if(p.errs.length)throw Error(p.errs.join('\n'));
 }finally{await browser.close()}
})();
