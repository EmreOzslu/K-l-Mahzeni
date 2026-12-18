const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
let seed=995;
const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/2**32);
const run={};
for(const variant of ['old','new']){
 const math=Object.create(Math);let calls=0;math.hypot=(...args)=>{calls++;return Math.hypot(...args)};
 const P={x:0,z:0,dead:false},Z={enemies:[]};
 const ctx=vm.createContext({Math:math,Z,P,NET:{on:false},BOSSPREP285:{undo(){}},chance:()=>false,angDiff:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b))});
 let src=fs.readFileSync(path.resolve(__dirname,'../../../src/js/oynanis/07_combat.js'),'utf8');
 const patch=fs.readFileSync(path.join(__dirname,'patch-game.mjs'),'utf8').split('\n').find(s=>s.startsWith('const frameRules='));
 const rules=JSON.parse(patch.slice('const frameRules='.length,-1));
 if(variant==='new'){
  for(const [a,b] of rules)src=src.replace(a,()=>b);
  src+='\n'+fs.readFileSync(path.join(__dirname,'frame-budget.js'),'utf8')+'\nfunction __end(){}';
 }
 const functionEnd=(s,name)=>{const st=s.indexOf('function '+name+'('); const nx=s.indexOf('\nfunction ',st+1);return s.slice(st,nx).split('\n/*')[0]};
 vm.runInContext(functionEnd(src,'teleHits')+'\n'+functionEnd(src,'updateEnemies')+(variant==='new'?'\n'+functionEnd(src,'enemyCountAtLeast07'):''),ctx);
 run[variant]={ctx,P,Z,get calls(){return calls}};
}
const old=run.old,newer=run.new,compare=(o,x,z,r)=>assert.equal(newer.ctx.teleHits(o,x,z,r),old.ctx.teleHits(o,x,z,r));
for(const shape of ['circle','ring','cone','line'])for(let i=0;i<25000;i++)compare({shape,x:rnd()*6,z:rnd()*6,ang:rnd()*6.28,r:.1+rnd()*12,r2:rnd()*5,w:rnd()*4,len:rnd()*12,arc:rnd()*3},rnd()*120-60,rnd()*120-60,rnd()/2);
for(const shape of ['circle','ring','cone','line'])for(const pos of [0,1,2,3,5,10,1e-9,1e10,Infinity,NaN])for(const delta of [-1e-10,0,1e-10])compare({shape,x:0,z:0,ang:1,r:pos,r2:pos/2,w:pos,len:pos,arc:1},pos+.3+delta,0,.3);
console.log('tele checks=100120; original hypot calls='+old.calls+' candidate='+newer.calls);
const owner1={},owner2={};let visitsOld=0,visitsNew=0;
for(let j=0;j<1000;j++){
 const es=Array.from({length:60},()=>({owner:rnd()<.3?owner1:owner2,dead:rnd()<.3,summon:rnd()<.2}));
 const make=f=>new Proxy(es,{get(a,i){if(/^\d+$/.test(String(i)))f();return a[i]}});
 const a=make(()=>visitsOld++),b=make(()=>visitsNew++);
 assert.equal(a.filter(e=>e.owner===owner1&&!e.dead).length>=4,newer.ctx.enemyCountAtLeast07(b,owner1,4));
 assert.equal(a.filter(e=>e.summon&&!e.dead).length>=8,newer.ctx.enemyCountAtLeast07(b,null,8));
}
console.log('summon gates=2000; original filtered lists=2000, candidate=0; visits='+visitsOld+' -> '+visitsNew);
const c0=old.calls,c1=newer.calls;
for(let i=0;i<3600;i++){
 const g=Array.from({length:60},(_,j)=>({x:40+rnd()*40,z:rnd()*90-45,rig:{root:{visible:true}}}));
 const h=g.map(e=>({...e,rig:{root:{visible:true}}}));
 old.Z.enemies=g;newer.Z.enemies=h;old.ctx.updateEnemies(1/60);newer.ctx.updateEnemies(1/60);
 assert.deepEqual(g,h);
}
console.log('far visibility frames=3600, actors=60; hypot calls='+ (old.calls-c0)+' -> '+ (newer.calls-c1));
for(let i=0;i<1200;i++){
 const g=Array.from({length:60},(_,j)=>({x:j===1?36+(i%3-1)*1e-12:rnd()*90-45,z:j===1?0:rnd()*90-45,boss:j%20===0,rise:1,rig:{root:{visible:true,position:{y:-1}}}}));
 const h=g.map(e=>({...e,rig:{root:{visible:true,position:{y:-1}}}}));
 old.Z.enemies=g;newer.Z.enemies=h;old.ctx.updateEnemies(1/60);newer.ctx.updateEnemies(1/60);assert.deepEqual(g,h);
}
console.log('mixed near/cull boundary/boss fixtures=1200 x 60, outputs unchanged');

const sf=fs.readFileSync(path.join(__dirname,'frame-budget.js'),'utf8');
const hud=new Function('assert',`
let calls=0,layout=0;
const fmtN=n=>{calls++;return String(n)},xpNeed=l=>100+l*5,ilahNeed=()=>200;
const dist=(x,y,xx,yy)=>Math.hypot(x-xx,y-yy);
`+sf+`
for(let i=0;i<16000;i++){assert.equal(ashHudFmt(0,Math.ceil(50.1)),'51');assert.equal(ashHudFmt(1,37),'37');assert.equal(ashHudFmt(2,126),'126');}
assert.equal(calls,3);
for(let lvl=1;lvl<=100;lvl++)for(let i=0;i<10;i++)for(const x of [0,1,12,45,200]){
 const P={lvl,ilah:i,ixp:x,xp:x};
 const prior=(P.lvl>=100?(P.ilah>=9?100:(P.ixp||0)/ilahNeed()*100):P.xp/xpNeed(P.lvl)*100).toFixed(1)+'%';
 assert.equal(prior,ashHudXp(P));
}
const nodes=Array.from({length:5},()=>({get offsetWidth(){layout++;return 10;},classList:{add(s){assert.equal(s,'ready');}}}));
ashHudReady.push(...nodes);ashHudFlushReady();assert.equal(layout,1);assert.equal(ashHudReady.length,0);
for(const f of [-.2,0,NaN,.034,.4,.9,1,1.3,Infinity]){
 const original=f>0?'conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 '+(f*360).toFixed(0)+'deg,transparent 0)':'none';
 assert.equal(original,ashHudMask(f,false));
}
`);
hud(assert);
console.log('HUD: 48000 stable numeric-format requests -> 3; 5 simultaneous cooldowns need one layout read.');
