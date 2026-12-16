'use strict';
// R5 review fixture. Redirect the exterior in a disposable browser only.
// The walkthrough, collision, camera and save code are untouched.
const assert = require('node:assert/strict');
const fs = require('fs'),
  H = require('../helpers'),
  { chromium } = require('playwright');
(async () => {
  const dir = H.OUT + '/wren-fit/';
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  try {
    for (const [width, height] of [
      [390, 844],
      [844, 390],
      [1280, 720]
    ]) {
      const p = await b.newPage({ viewport: { width, height }, isMobile: width < 1000, hasTouch: width < 1000 });
      await H.serveGame(p);
      await p.route('**/lab/wren/*', r =>
        r.fulfill({ path: 'lab/wren/' + new URL(r.request().url()).pathname.split('/').pop() })
      );
      await p.route('**/11e-kettle.js*', r =>
        r.fulfill({
          contentType: 'text/javascript',
          body: fs
            .readFileSync('js/11e-kettle.js', 'utf8')
            .replace(
              'const chimney = -26;',
              `if(window.fit){
 // The stack has its own scale and ship-local outlet, before room occlusion.
 const {x,y}=window.parts.stack,k=1/8.8;
 g.drawImage(window.proof.stack,x-(92+774*.88)*k,y+61-(250-85*.88)*k,1240*k,1140*k);
 }else{const chimney=-26;`
            )
            .replace('trim, 1.3);\n    g.restore();\n    if (!down)', 'trim, 1.3);}\n    g.restore();\n    if (!down)')
            .replace(
              'traveler(g, right - 42, deck, 1, 0, false);',
              `if(window.atDoor){
 const room=window.parts.rooms.find(s=>s.type===4);
 g.drawImage(window.studyActor,room.x+25-40,room.y-52,80,64);
 }else traveler(g,right-42,deck,1,0,false);`
            )
            .replace('function project(P) {', 'function project(P) {window.redrawStudy=()=>dirty=true;')
            .replace(
              'function room(s, exteriorOnly) {',
              `function room(s, exteriorOnly) {
 if(window.fit && s.f>=0){
 const item=window.parts.rooms.find(r=>r.id===s.id);
 if(item?.type===4){
 if(window.candidate){
 const {origin,floor,unit}=window.geometryStudy;
 g.drawImage(window.candidate,s.x-origin/unit,s.y-floor/unit,1240/unit,1140/unit);
 return;
 }
 const k=window.fit/(960*.88);
 if(!item.exposed){
 // Temporary infill up to the next deck. No door or floor changes.
 rect(s.x-48,s.y-pitch,96,pitch-44,'#efdbba',0,1);
 for(const dx of [-47,44])rect(s.x+dx,s.y-pitch,3,pitch-46,'#926746',0,.7);
 rect(s.x-45,s.y-pitch,90,8,'#aa8870');
 rect(s.x-48,s.y-pitch,96,4,'#367776',0,.8);
 for(const dx of [-43,32])path([s.x+dx,s.y-pitch+4,s.x+dx+11,s.y-pitch+4,s.x+dx+(dx<0?0:11),s.y-pitch+17], '#946341',.7);
 }
 g.drawImage(item.exposed?window.proof.exposed:window.proof.covered,s.x-(92+.88*600)*k,s.y-(250+.88*865)*k,1240*k,1140*k);
 return;
 }
 // Only change the paint argument for the hypothetical exchange.
 if(item && item.type!==s.type)s={...s,type:item.type,id:-1};
 }`
            )
        })
      );
      const errors = [];
      p.on('pageerror', e => errors.push(e));
      await p.goto(H.GAME + '?aq=0');
      await p.waitForFunction(() => window.HD && !document.querySelector('#loading'));
      await H.restoredKettle(p);
      await p.evaluate(async () => {
        S.time = 750;
        S.wx = 'clear';
        S.boatX = 470;
        camX = seaCameraX();
        window.proof = {};
        for (const part of ['stack', 'exposed', 'covered']) {
          const iframe = document.createElement('iframe');
          iframe.hidden = true;
          iframe.src = '/lab/wren/cabin.html?isolate=' + part;
          await new Promise(resolve => {
            iframe.onload = resolve;
            document.body.append(iframe);
          });
          window.proof[part] = iframe.contentDocument.querySelector('canvas');
          window.projectStudy = iframe.contentWindow.wrenProjection;
        }
      });
      await p.waitForTimeout(1200);
      // Hold one simulation instant across the lab-only facade samples.
      await p.evaluate(() => {
        talk.id = null;
        talkT = 60;
        window.requestAnimationFrame = next => (next === frame ? 0 : setTimeout(() => next(performance.now()), 0));
      });
      for (const fit of [0, 96, 128, 160, 'lower']) {
        await p.evaluate(fit => {
          const { slots } = kettle.view();
          if (fit === 'lower') {
            const a = slots.find(r => r.type === 4),
              b = slots.find(r => r.x === a.x && r.f === 0);
            [a.type, b.type] = [b.type, a.type];
          }
          window.fit = fit === 'lower' ? 96 : fit;
          window.parts = window.projectStudy(slots, window.fit);
          if (parts.rooms.find(r => r.type === 4).exposed === (fit === 'lower')) throw Error('Wrong roof owner');
          window.redrawStudy();
          render();
        }, fit);
        await p.screenshot({ path: dir + 'fit' + width + '-' + fit + '.png' });
      }
      // Compare each change at the same camera and provisional width.
      const bay = p.frames().find(f => f.url().endsWith('?isolate=exposed'));
      const shots = {};
      for (const [variant, shelf, lamp] of [
        ['bed', false, true],
        ['shelf', true, true],
        ['off', false, false],
        ['restored', false, true]
      ]) {
        await bay.evaluate(
          ([shelf, lamp]) => {
            Object.assign(elevation, { shelf, lamp });
            elevation.apply({}, true);
          },
          [shelf, lamp]
        );
        await p.evaluate(() => {
          window.fit = 128;
          window.parts = window.projectStudy(kettle.view().slots, window.fit);
          window.redrawStudy();
          render();
        });
        await p.screenshot({ path: dir + 'window-' + width + '-' + variant + '.png' });
        // Compare the rendered ship below the animated status bar.
        shots[variant] = await p.screenshot({ clip: { x: 0, y: 100, width, height: height - 100 } });
      }
      assert(!shots.bed.equals(shots.shelf), 'Insert change missing at ' + width);
      assert(!shots.bed.equals(shots.off), 'Lamp change missing at ' + width);
      assert(shots.bed.equals(shots.restored), 'Frame changed after reset at ' + width);
      await require('./wren-threshold')(p, dir, width);
      await p.close();
      if (errors.length) throw errors[0];
    }
  } finally {
    await b.close();
  }
})();
