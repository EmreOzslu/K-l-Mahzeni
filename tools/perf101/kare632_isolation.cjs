'use strict';
// CPU/RAF attribution regression: no real browser, GPU timer, or FPS claim.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const src = readFileSync(process.argv[2] || resolve(__dirname,'../../src/js/x/632_kare_olcum.js'),'utf8');
function collect(code) {
  return new Function(`
    let window={},location={search:''},MODE='play',Z={kind:'dungeon',floor:1},draw=false,performance={now:()=>0};
    const renderer={info:{memory:{}},getContext(){return {}}};
    let addEventListener=()=>{},removeEventListener=()=>{},render=()=>{},updatePlayer=()=>{},loop=t=>{updatePlayer();if(draw)render()};
    ${code}
    window.KO632.start({stage:'native-module'});
    render();              // Covered draw done outside loop; not a sampled play frame.
    loop(10);loop(26);     // Scheduled RAFs without play draws.
    draw=true;
    loop(42);loop(58);     // Exactly two play draws, 16 ms apart.
    const v=window.KO632.report();
    return [v.kareSayisi,v.asamalar[0].aralik];
  `)();
}
const [count,gaps]=collect(src);
assert.equal(count,2,'only actual play draws belong to measured frame intervals');
assert.equal(gaps.p50,16);
assert.equal(gaps.p95,16);
console.log('PASS: covered out-of-loop draw + skipped RAFs cannot inflate active draw count or interval.');

// Synthetic timer API: no hardware or FPS measurement.
function load(src,name) {
 return new Function(`
 let window={},location={search:''},MODE='play',Z={kind:'kale'},clock=0,draw=true,ready=false,disjoint=false,elapsed=1200000,deleted=0,created=0,repeat=1;
 let render=()=>{},loop=t=>{if(draw)for(let i=0;i<repeat;i++)render();};
 const performance={now:()=>++clock/10}; const addEventListener=()=>{},removeEventListener=()=>{};
 const gl={QUERY_RESULT_AVAILABLE:1,QUERY_RESULT:2,getExtension:()=>${name!=='unsupported'}?{TIME_ELAPSED_EXT:3,GPU_DISJOINT_EXT:4}:null,
   createQuery:()=>{created++;return {};},beginQuery:()=>{},endQuery:()=>{},deleteQuery:()=>deleted++,getParameter:()=>disjoint,getQueryParameter:(_,flag)=>flag===1?ready:elapsed};
 const renderer={info:{memory:{}},getContext:()=>gl};
 ${src}
 window.KO632.start({stage:'pilot'});
 switch (${JSON.stringify(name)}) {
 case 'outside': render();ready=true;draw=false;loop(16);break;
 case 'pending': loop(16);loop(32);break;
 case 'valid': loop(16);repeat=2;loop(32);ready=true;break;
 case 'disjoint': loop(16);disjoint=true;ready=true;break;
 case 'invalid': elapsed=NaN;loop(16);ready=true;break;
 case 'unsupported': loop(16);break;
 }
 const r=window.KO632.stop();
 return {gpu:r.gpu,k:r.kareSayisi,st:r.asamalar[0].gpu,created,deleted};
 `)();
}
for(const name of ['outside','pending','valid','disjoint','invalid','unsupported']){
  const b=load(src,name);
  if(name==='valid'){assert.equal(b.gpu.olculdu,true);assert.equal(b.gpu.ornek,2);assert.equal(b.st.p50,2.4);}
  else {assert.equal(b.gpu.olculdu,false);assert.equal(b.gpu.ornek,0);assert.ok(b.gpu.neden);}
  if(name==='outside')assert.equal(b.created,0);
  if(name==='pending')assert.equal(b.gpu.atilan,2);
  if(name==='disjoint'||name==='invalid')assert.equal(b.gpu.atilan,1);
  assert.equal(b.created,b.deleted);
  console.log('PASS: GPU timer sample test ('+name+').');
}


function zoneRoute(src,scenario) {
 return new Function(`
 let window={},location={search:''},MODE='play',Z={kind:'kale'},time=0,fail=false;
 let render=()=>{},loop=t=>render(),switchZone=()=>{if(fail)throw new Error('set-up failed');},enterFloor=f=>switchZone(),goTown=()=>switchZone();
 const performance={now:()=>++time/10},addEventListener=()=>{},removeEventListener=()=>{};
 const renderer={info:{memory:{}},getContext:()=>({})};
 ${src}
 window.KO632.start({stage:'route'});
 switch (${JSON.stringify(scenario)}) {
 case 'rapid': enterFloor(1);loop(16);loop(32);enterFloor(2);for(let i=3;i<=13;i++)loop(i*16);break;
 case 'unfinished': goTown();break;
 case 'error': fail=true;try{enterFloor(1);}catch(e){if(e.message!=='set-up failed')throw e;}
    fail=false;enterFloor(2);loop(16);break;
 }
 return window.KO632.stop().bolgeler;
 `)();
}
const route=zoneRoute(src,'rapid');
assert.deepEqual(route.map(z=>[z.fn,z.arg,z.durum,z.onKare.length]),[
 ['enterFloor',1,'yeni-gecis',1],['enterFloor',2,'tamam',10],
]);
assert.ok(route.every(z=>z.kurulumMs>0 && z.ilkKareMs>0));
assert.deepEqual(route[0].onKare,[16]);
assert.ok(route[1].onKare.every(n=>n===16));
const unfinished=zoneRoute(src,'unfinished');
assert.equal(unfinished.length,1);
assert.equal(unfinished[0].fn,'goTown');
assert.equal(unfinished[0].ilkKareMs,null);
assert.deepEqual(unfinished[0].onKare,[]);
assert.equal(unfinished[0].durum,'olcum-bitti');
const recovered=zoneRoute(src,'error');
assert.deepEqual(recovered.map(z=>[z.arg,z.durum]),[[1,'kurulum-hatasi'],[2,'olcum-bitti']]);
assert.equal(recovered[0].ilkKareMs,null);
assert.ok(recovered[1].ilkKareMs>0);
console.log('PASS: independent zone transitions, nested switch, unfinished stop and setup failure.');
