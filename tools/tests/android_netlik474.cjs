/* Test the source modules together: device/profile gating, measured refresh, resolution hysteresis. */
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const files=process.env.KM_QUALITY_FIXTURE||path.resolve(__dirname,'../../src/js/x');
const read=n=>fs.readFileSync(path.join(files,n),'utf8');
const refresh=read('64_hz.js').split('/* Ayarlar → Oyun:')[0];
const net=read('132_netlik.js').split('/* 31_net:')[0];
const own=read('474_android_netlik.js');
function setup({android=true,low=false,safe=false,tv=false,prefs={},w=851,h=393,dpr=3}={}){
 let now=0,intervals=[],updates=[];
 const c=vm.createContext({ANDROID296:android,TV10:tv,LOW:low,renderSafe03:safe,SET:{...prefs},document:{hidden:false,addEventListener(){}},navigator:{webdriver:true},location:{search:''},renderer:{debug:{}},FGOV:{lv:0,grace:0,ema:16.7},GFX69:{lost:false},MODE:'play',innerWidth:w,innerHeight:h,devicePixelRatio:dpr,performance:{now:()=>now},setInterval:f=>intervals.push(f),queueQuality69:()=>c.fgApply(),dprBase10:()=>2,on138:()=>true,netOn31:()=>true,loop(){},fgApply(){updates.push([c.dprBase10(),c.on138()]);}});
 const ev=s=>vm.runInContext(s,c);
 ev(net+refresh+own);
 return {c,ev,updates,refresh(hz){for(let i=1;i<=91;i++)c.loop(i*1000/hz);},tick(t,fps){now=t;c.FGOV.ema=1000/fps;for(const f of intervals)f();}};
}
for(const mhz of [60,72,75,90,120]){
 const s=setup();s.refresh(mhz);
 assert.equal(s.c.FGOV.hz,mhz);
 assert.equal(s.ev('mode132()'),'oto');assert.equal(s.c.on138(),false);
 assert.ok(s.c.dprBase10()**2*851*393<=2.4e6+.01);
}
const hi=setup();hi.refresh(90);
assert.equal(hi.ev('AND474.step'),2);
hi.tick(400,68);assert.equal(hi.ev('AND474.step'),2);
hi.tick(800,68);assert.equal(hi.ev('AND474.step'),3);assert.equal(hi.c.FGOV.hz,90);
assert.ok(hi.c.dprBase10()<hi.updates[0][0]);
hi.tick(1200,99);assert.equal(hi.ev('AND474.step'),3);
for(let t=1600;t<=12800;t+=400)hi.tick(t,90);
assert.equal(hi.ev('AND474.step'),3);
hi.tick(13200,90);assert.equal(hi.ev('AND474.step'),2);
for(let t=13600;t<=22000;t+=400)hi.tick(t,50);
assert.equal(hi.ev('AND474.step'),5);assert.equal(hi.c.FGOV.hz,60);
const native=setup({dpr:1});native.refresh(90);const initial=native.updates.length;
for(let t=400;t<=4000;t+=400)native.tick(t,64);
assert.equal(native.updates.length,initial,'skip ineffective reallocations at native DPR');
for(const opts of [{android:false},{tv:true},{safe:true},{low:true},{prefs:{netlik:'ultra'}},{prefs:{netlik:'dengeli'}},{prefs:{netlik:'pil'}},{prefs:{bat:true}}]){
 const s=setup(opts);assert.equal(s.ev('auto474()'),false);assert.equal(s.c.dprBase10(),2);assert.equal(s.c.on138(),true);
 s.refresh(75);assert.equal(s.c.FGOV.hz,60);
}
console.log('PASS Android auto: cap, recovery, sustained fallback, 60/72/75/90/120 Hz detection, manual/non-Android unchanged');
