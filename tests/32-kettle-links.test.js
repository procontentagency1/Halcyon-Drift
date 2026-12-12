// Travel between rooms, the helm, both landings and the sea using real controls.
module.exports=async(t,H)=>{
  const p=await t.open(H.PHONE,'?kettle=1&midway=1');
  await H.closePanels(p);
  const ev=fn=>p.evaluate(fn);
  const tap=sel=>p.locator(sel).first().tap({timeout:10000});
  const arrive=()=>p.waitForFunction(()=>!kettle.view().moving);
  await ev(()=>{HD.setCalm(true);S.items.kelp=3;S.pets.companions=[{type:'puppy',name:'Tea',aboard:true}]});
  await p.keyboard.press('e');
  await p.waitForFunction(()=>HD.scene==='aboard');
  for(const [width,height] of [[360,640],[390,844],[844,390],[1280,720]]){
    await p.setViewportSize({width,height});
    for(const left of [false,true]){
      const collisions=await p.evaluate(async left=>{
        document.querySelector('#hud').classList.toggle('lefty',left);
        document.documentElement.style.setProperty('--hs','1.18');
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const ids=['bAct','bAct2','bDeco','bBag','bRoom','bCabin'];
        return ids.filter(id=>{
          const el=document.getElementById(id);
          const r=el.getBoundingClientRect();
          return !el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)) || r.left<0 || r.right>innerWidth || r.bottom>innerHeight;
        });
      },left);
      t.eq(collisions,[],width+' '+(left?'left':'right')+' hand, larger controls reachable');
    }
  }
  await p.setViewportSize({width:390,height:844});
  await p.keyboard.press('Enter');
  await p.getByText('Pip',{exact:true}).tap();
  await arrive();
  t.eq(await ev(()=>S.pip.fed),1,'breakfast on deck');
  await tap('#bRoom');await p.getByText('Tea',{exact:true}).first().tap();
  await p.waitForSelector('[data-pet-pat=puppy]');
  await tap('[data-pet-pat=puppy]');await H.closePanels(p);
  await p.keyboard.press('0');
  await H.tapLocal(p,57,-160);await arrive();
  await p.keyboard.press('q');await p.waitForSelector('[data-wall]');
  t.ok(await p.locator('[data-spot]').count()>0,'galley decor and wallpaper');
  await H.closePanels(p);
  await p.keyboard.press('Space');
  await p.getByText('Cook',{exact:true}).first().tap();
  await p.waitForFunction(()=>pT.textContent==='Galley stove');
  await H.closePanels(p);
  await tap('#bCabin');await tap('#bCabin');
  await p.keyboard.press('s');await arrive();
  await p.keyboard.press('g');await tap('[data-act=dock]');
  await tap('[data-act=step-ashore]');
  await p.waitForFunction(()=>HD.scene==='shore');
  await p.waitForSelector('#hud.ashore');
  t.ok(!await p.locator('#lever').isVisible(),'no lever on promenade');
  const walk=async()=>{
    const x=await ev(()=>S.shore.x);
    await p.keyboard.down('d');
    await p.waitForFunction(x=>S.shore.x>x+4,x);
    await p.keyboard.up('d');
  };
  await walk();
  await tap('#bCabin');
  await ev(()=>{S.boatX=100;B.v=0;});
  await p.getByText('Go ashore',{exact:true}).first().tap();
  await p.waitForFunction(()=>HD.scene==='shore' && isletOn());
  await p.waitForSelector('#hud.ashore');
  t.ok(!await p.locator('#lever').isVisible(),'no lever on Gullrest');
  await walk();await tap('#bCabin');
  await ev(()=>{S.boatX=1500;S.fuel=0;S.lit.b1=0;});
  await p.getByText('Call a tow',{exact:true}).first().tap();
  t.ok(await ev(()=>S.boatX===DOCKS[0].x),'tow home');
};
