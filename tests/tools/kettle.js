// Capture both paths at the same hour. Run with node tests/tools/kettle.js <checkpoint>.
const { chromium } = require('playwright');
const H = require('../helpers');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [path, query] of [['before',''],['after','?kettle=1']]) {
      const p = await H.open(browser, {...H.PHONE, deviceScaleFactor:2}, query);
      await H.restoredKettle(p);
      await p.evaluate(() => {
        S.time = 9*60;
        S.tips.ring = 1;
        HD.setCalm(true);
        HD.enterCabin();
      });
      for(const [width,height] of [[390,844],[844,390],[1280,720]]) {
        await p.setViewportSize({width,height});
        const name = 'kettle-'+(process.argv[2]||'check')+'-'+path+'-'+width;
        await p.evaluate(() => { S.time = 9*60; HD.kettle?.configure([0,0,0]); });
        await H.wait(p,550);
        await H.shot(p,name);
        if (query) {
          await p.evaluate(() => { S.time=21*60; HD.kettle.configure([2,1,2]); });
          await H.wait(p,300);
          await H.shot(p,name+'-night');
          await p.evaluate(() => { HD.kettle.visit(7); HD.kettle.tick(14); });
          await H.shot(p,name+'-room');
        }
      }
      if (p.errs.length) throw Error(p.errs.join('\n'));
      await p.context().close();
    }
    if (process.argv[2] !== 'A') {
      for (const [width,height] of [[390,844],[844,390],[1280,720]]) {
        const p = await H.open(browser,{viewport:{width,height},deviceScaleFactor:2},'?kettle=1');
        await H.closePanels(p);
        await p.evaluate(()=>{HD.setCalm(true); S.time=540; S.tutDone=1; uncover();});
        await H.wait(p,500);
        const name='kettle-'+process.argv[2]+'-garden-'+width;
        await p.evaluate(()=>{HD.kettle.visit(2);HD.kettle.tick(14)});
        await H.wait(p,300);
        await H.shot(p,name+'-dry');
        await p.evaluate(()=>{for(let i=0;i<6;i++)for(let j=0;j<3;j++)plotTap('pots',i)});
        await H.wait(p,300);
        await H.shot(p,name+'-sown');
        if(p.errs.length)throw Error(p.errs.join('\n'));
        await p.context().close();
      }
    }
  } finally { await browser.close(); }
})();
