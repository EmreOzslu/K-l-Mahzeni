#!/usr/bin/env node
'use strict';
const assert=require('assert/strict'),vm=require('vm'),fs=require('fs');
const base=process.cwd(),ctx={location:{search:'?c962=0&c963=0'},T16:(a,b)=>a,Math,Number,Array,String,Set,JSON,MAXFLOOR:300,floorFF:f=>(f-1)%50+1,floorAct:f=>Math.floor((f-1)/50),gateLocked27:id=>id==='s:rune',gateLv27:()=>8,
 K21:{cx:3,cz:3},wellNear21:(x,z)=>Math.hypot(x-3,z-3)>=1&&Math.hypot(x-3,z-3)<4,losClear:()=>true,blocked:()=>false};
vm.createContext(ctx);
for(const f of ['src/js/x/962_sefer_hazirligi.js','src/js/x/963_kale_rehberi.js'])vm.runInContext(fs.readFileSync(base+'/'+f,'utf8'),ctx);
vm.runInContext('globalThis.S=SEFER962;globalThis.K=KALE963',ctx);
const {S,K}=ctx,tiers=[{n:'I',hp:.75,dmg:.7,xp:1,drop:1,res:0},{n:'II',hp:1.15,dmg:1.05,xp:1.25,drop:1.15,res:-10}],p={lvl:3,tier:1,eq:{weapon:{il:2},armor:{il:3}},hp:40,es:0,fl:[0,3],flMax:3},st={res:{fire:-10,cold:12,light:5},maxHp:90,maxEs:0,armor:22,eva:9};
const before=JSON.stringify([p,st]),s=S.snap(p,st,10,tiers,300,f=>1+Math.round(f*.22));
assert.equal(s.f,10);assert.equal(s.al,3);assert.equal(s.dmg,1.05);assert.equal(s.penalty,-10);assert.equal(s.res[0][1],-10);assert.equal(s.missing.length,3);
assert.equal(S.signals(s).length,4);assert.ok(S.signals(s).some(x=>x.includes("eşya sv 2 < alan sv 3")));assert.deepEqual(Array.from(s.gear[0]),["weapon",true,2]);assert.equal(JSON.stringify([p,st]),before);
assert.ok(S.signals({...s,gap:2}).some(x=>x.includes('2 yüksek')));
assert.ok(S.signals({...s,missing:['weapon']}).some(x=>x.includes('Silah')));
assert.equal(S.snap(p,st,0,tiers,300,f=>1),null);
assert.equal(S.snap({...p,tier:9},st,10,tiers,300,f=>1),null);
assert.equal(S.snap(p,st,301,tiers,300,f=>1),null);
const it={kind:'npc',npc:'smith',x:3,z:3,r:2,act(){}},z={W:8,H:8,inter:[{...it,hidden:true},it,{kind:'xs_rune',x:4,z:4,act(){}}]};
assert.equal(K.live(z,'npc:smith'),it);assert.equal(K.live(z,'npc:unknown'),null);
assert.ok(K.valid(z,it));assert.ok(!K.valid(z,{...it,used:true}));assert.ok(!K.valid(z,{...it,x:8}));
assert.equal(K.gate('xs_rune',p),'Sv 8');assert.ok(K.gate('device',p));assert.equal(K.gate('device',{atlas:true}),'');
assert.ok(K.near(it,{x:3,z:4}));assert.ok(!K.near(it,{x:3,z:5}));ctx.losClear=()=>false;assert.ok(!K.near(it,{x:3,z:4}));ctx.losClear=()=>true;
assert.ok(K.near({...it,well21:true},{x:6,z:3}));assert.ok(!K.near({...it,well21:true},{x:3,z:3}));
ctx.cartCell854=()=>true;ctx.cartGraph854=()=>({d:new Int32Array(64).fill(3)});ctx.cartRoute854=(g,k)=>({distance:2,end:{x:k%8+.5,z:Math.floor(k/8)+.5},points:[{x:k%8+.5,z:Math.floor(k/8)+.5}]});ctx.walkLine=()=>true;
assert.ok(K.route(z,{x:1,z:1},it));ctx.walkLine=()=>false;assert.equal(K.route(z,{x:1,z:1},it),null);
console.log('PASS 962/963 stat/tier/slot data read-only, risk facts, valid destination/lock/proximity/path checks.');
