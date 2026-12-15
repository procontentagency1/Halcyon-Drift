'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage();
 await p.route('http://localhost/**',r=>r.fulfill({path:'lab/wren/'+r.request().url().split('/').pop()}));
 await p.goto('http://localhost/cabin.html');
 const sample=(preset={},small=false)=>p.evaluate(([preset,small])=>{
 elevation.apply(preset,small);
 return [[650,125,180,146],[440,360,120,75],[300,670,220,175]].map(([x,y,w,h])=>large.getContext('2d').getImageData(x,y,w,h).data.reduce((h,n)=>Math.imul(h^n,16777619),1));
 },[preset,small]);
 for(const small of [false,true]){
 const base=await sample({},small);
 const preset={global:{width:2,ink:'#245367'}};
 const both=await sample(preset,small);
 assert.notEqual(base[0],both[0]);assert.notEqual(base[1],both[1]);assert.equal(base[2],both[2]);
 preset.materials={tile:{width:1,ink:'#392f2c'}};
 assert.equal((await sample(preset,small))[1],base[1]);
 preset.objects={stack:{width:1,ink:'#392f2c'}};
 assert.deepEqual(await sample(preset,small),base);
 assert.deepEqual(await sample({},small),base);
 }
 console.log('Foundation passed');
 }finally{await b.close()}
})();
