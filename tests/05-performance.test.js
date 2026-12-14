// Canvas calls per frame in each scene: a machine-independent measure of drawing work.
// Before the 0.3.1 sprite cache every scene drew about 16,000 calls per frame; now about 1,700–3,000.
// The budgets below leave about 25% headroom over alpha 0.4. If a change goes over, something heavy
// is being drawn live every frame: put it in a cached() sprite (see AGENTS.md, "Performance rules").
const BUDGET = { harbor: 2400, sea: 2200, mesas: 2500, flats: 2500, cabin: 3800, dive: 1200 };
const SCENES = [['harbor', { t: 20 * 60, x: 470 }], ['sea', { t: 21 * 60, x: 1500 }], ['mesas', { t: 18.5 * 60, x: 3000 }],
  ['flats', { t: 23 * 60, x: 5200 }], ['cabin', { t: 20 * 60, x: 470, cabin: 1 }], ['dive', { t: 12 * 60, x: 1500, dive: 1 }],
  ['rain at harbor', { t: 9 * 60, x: 470, weather: 'rain', budget: BUDGET.harbor }],
  ['fog at sea', { t: 8.5 * 60, x: 1500, weather: 'fog', budget: BUDGET.sea, surprise: 'fogfish' }],
  ['weather fog at the west edge', { t: 8 * 60, x: -595, weather: 'fog', budget: BUDGET.sea }],
  ['right edge at night', { t: 23 * 60, x: 6075, budget: BUDGET.flats }],
  ['Ondo in the Shallows with three pets', { t: 11 * 60, x: 900, day: 3, pets: true, budget: BUDGET.sea }],
  ['promenade at morning', { t: 8 * 60, x: 470, place: 'shop', budget: BUDGET.harbor }],
  ['promenade at noon', { t: 12 * 60, x: 470, place: 'board', budget: BUDGET.harbor }],
  ['promenade at rainy dusk', { t: 19 * 60, x: 470, weather: 'rain', place: 'stall', budget: BUDGET.harbor }],
  ['promenade at night', { t: 22 * 60, x: 470, place: 'square', budget: BUDGET.harbor }],
  ['Gullrest Islet at noon', { t: 12 * 60, x: 100, islet: 300, budget: BUDGET.harbor }],
  ['Gullrest Islet at rainy dusk', { t: 19 * 60, x: 100, islet: 420, weather: 'rain', budget: BUDGET.harbor }],
  ['cabin with the third berth', { t: 11 * 60, x: 470, day: 4, pets: true, cabin: 1, budget: BUDGET.cabin }]];
// counts every CanvasRenderingContext2D method call on the page
const COUNT = `(() => { window.CC = { n: 0 }; const P = CanvasRenderingContext2D.prototype;
  for (const k of Object.getOwnPropertyNames(P)) { const d = Object.getOwnPropertyDescriptor(P, k);
    if (typeof d.value !== 'function' || k === 'constructor') continue; const f = d.value; P[k] = function (...a) { CC.n++; return f.apply(this, a); }; } })();`;

module.exports = async (t, H) => {
  const ctx = await t.browser.newContext(H.PC);
  await ctx.addInitScript(COUNT);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await H.serveGame(p, true);
  await p.goto(H.GAME + '?aq=0'); await H.wait(p, 1200);   // aq=0: no adaptive quality, so numbers are comparable
  await H.closePanels(p);
  // a realistic 0.4 boat: tarp off, the cabin clear, a full set of debris
  await p.evaluate(() => { const S = HD.S; S.tutDone = 1; S.leg.tarp = 1; S.leg.rest.engine = 1; S.leg.clutter = []; HD.upkeepNight(); HD.upkeepNight(); });
  for (const [name, sc] of SCENES) {
    await p.evaluate(o => { const S = HD.S; S.time = o.t; S.boatX = o.x; HD.B.v = 0;
      if (o.day) S.day = o.day;
      if (o.pets) {
        // A benchmark starts at the scene, so skip incidental pickups under the freshly placed hull.
        S.picked = W.pick.filter(pick => Math.abs(pick.x - o.x) < 180).map(pick => pick.i);
        S.leg.rest.coil = S.leg.rest.petCorner = 1;
        S.pets.companions = ['harbor', 'puppy', 'rescued'].map(type => ({ type, name: type, aboard: true }));
      }
      S.wx = o.weather || 'clear';
      S.ev = o.surprise ? { id: o.surprise, day: S.day, x: o.x + 160, stage: 'ready', passenger: false } : null;
      if (scene === 'shore') boardKettle();
      if (HD.scene === 'dive') HD.setScene('sea'); if (o.cabin && HD.scene !== 'cabin') HD.enterCabin(); if (!o.cabin && HD.scene === 'cabin') HD.leaveCabin(); if (o.dive) HD.startDive();
      if (o.islet) { S.intro = 1; wadeAshore(); S.shore.x = o.islet; shoreCamera = shoreCameraTarget(); }
      if (o.place) { S.intro = 1; stepAshore(); S.shore.x = SHORE_PLACES[o.place]; shoreCamera = shoreCameraTarget(); }
    }, sc);
    // A scene swap can also move and zoom the camera. Wait for the actual scene and view to settle
    // before warming their caches, even when browser scheduling makes the transition take longer.
    await p.waitForFunction(({ cabin, dive, place, islet }) => {
      const expected = place || islet ? 'shore' : cabin ? 'cabin' : dive ? 'dive' : 'sea';
      const target = cabin ? HD.S.boatX + CABIN_CENTER - VW / 2 : seaCameraX();
      return HD.scene === expected && !fadeTo && Math.abs(zoomT - (cabin ? 1 : 0)) < 0.01 &&
        Math.abs(camX - target) < 2;
    }, sc).catch(async error => {
      const state = await p.evaluate(() => ({ scene: HD.scene, paused, camX, x: HD.S.boatX }));
      throw new Error(`${name} did not settle (${JSON.stringify(state)}): ${p.errs.join(' | ') || error.message}`);
    });
    await H.wait(p, 2500);
    const n = await p.evaluate(() => new Promise(res => { let i = 0, c0; const f = () => { if (i === 0) c0 = CC.n; if (++i < 61) requestAnimationFrame(f); else res((CC.n - c0) / 60); }; requestAnimationFrame(f); }));
    const budget = sc.budget || BUDGET[name];
    t.ok(n <= budget, `${name}: ${Math.round(n)} canvas calls per frame (budget ${budget})`);
  }
  t.ok(p.errs.length === 0, 'no page errors' + (p.errs.length ? ': ' + p.errs.join(' | ') : ''));
  await ctx.close();

  const boat = await t.open(H.PHONE, '?kettle=1&aq=0');
  await H.restoredKettle(boat);
  await boat.evaluate(() => {
    S.time = 21 * 60;
    S.wx = 'rain';
    HD.enterCabin();
    HD.kettle.configure([2, 1, 2]);
  });
  await boat.waitForFunction(() => HD.kettle.view().builds > 0);
  await boat.evaluate(COUNT);
  await boat.evaluate(()=>{
    S.pets.companions=['harbor','puppy','rescued'].map(type=>({type,name:type,aboard:true}));
    S.leg.rest.petCorner=1;
    HD.upkeepNight();
  });
  for (const [label,id] of [['whole boat',null],['climbing',8],['room',null]]) {
    const n = await boat.evaluate(id => new Promise(resolve => {
      if (id !== null) HD.kettle.visit(id);
      const start = CC.n;
      let frames = 0;
      function count() {
        if (++frames === 61) resolve((CC.n-start)/60);
        else requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    }), id);
    t.ok(n <= BUDGET.cabin, 'One Kettle '+label+': '+Math.round(n)+' calls/frame (budget '+BUDGET.cabin+')');
    if (id !== null) await boat.waitForFunction(() => HD.kettle.view().inside===8 && !HD.kettle.view().moving);
  }
  await boat.evaluate(()=>{HD.leaveCabin();S.leg.rest.pump=1;HD.kettle.sync();S.time=1260;});
  for(const [place,x] of [['harbor',470],['sea',1500]]){
    await boat.evaluate(x=>{S.boatX=x;camX=seaCameraX()},x);
    await boat.waitForFunction(()=>HD.scene==='sea'&&fade<=0&&!fadeTo);
    const calls=await boat.evaluate(()=>new Promise(resolve=>{
      let frames=0,start;
      function frame(){
        if(!frames)start=CC.n;
        if(++frames===61)return resolve((CC.n-start)/60);
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }));
    t.ok(calls<=BUDGET[place],'One Kettle '+place+' with hold, rain and pets: '+Math.round(calls)+' / '+BUDGET[place]);
  }
};
