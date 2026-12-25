// Run the production camera tick and light selection against a small room.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict');
const read=name=>fs.readFileSync(path.join(__dirname,'../../src/js',name),'utf8');
const camera=read('paket/77_r2.js'),engine=read('cekirdek/03_engine.js');
const p=camera.indexOf('const CAM7='),q=engine.indexOf('const LIGHT_COLORS277=');
const ctx=vm.createContext({
 XTICK:[],P:{x:0,z:0},Z:{enemies:[{boss:true,aggro:true,x:9,z:0}],lights:[]},
 ok7:()=>true,SET:{},KOR182:{reduce:{matches:false}},innerWidth:390,innerHeight:844,
 lightCand:[],lightSort:0,lightZone277:null,DL:[],
 LP:Array.from({length:3},()=>({position:{set(x){this.x=x}},color:{copy(){},setHex(){}}}))
});
vm.runInContext(camera.slice(p,camera.indexOf('\n});',p)+4)+'\nthis.cam=CAM7;'+
 engine.slice(q,engine.indexOf('\n}',engine.indexOf('function rankLights277(',q))+2),ctx);
const tick=ctx.XTICK[0];
for(let i=0;i<120;i++)tick(1/60);
assert(ctx.cam.m>1.1&&ctx.cam.m<1.17&&ctx.cam.x>0&&ctx.cam.x<=.65);
ctx.SET.nf12=true;tick(.016);assert.equal(ctx.cam.x,0);assert.equal(ctx.cam.m,1);
ctx.Z.lights=[6,4,2,7,1].map(x=>({x,z:0,i:1}));
ctx.rankLights277(.1,0);assert.deepEqual(ctx.LP.map(l=>l.position.x),[1,2,4]);
ctx.DL=[{x:7,i:10,t:.01,max:1},{x:8,i:3,t:1,max:1},{x:9,i:2,t:1,max:1}];
ctx.rankLights277(.1,0);assert.deepEqual(ctx.LP.map(l=>l.position.x),[8,9,1]);
console.log('Boss framing, reduced motion, nearest lights and fading bursts passed.');
