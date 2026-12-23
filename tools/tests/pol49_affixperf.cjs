'use strict';
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
let src=fs.readFileSync(path.join(__dirname,'../../src/js/x/964_ozellik_avcisi.js'),'utf8');
src=src.replace('return{clean,match,conf,store,ground,tick,sync};','return{clean,match,conf,store,ground,tick,sync,inventoryCells};');
let reads=0,secretReads=0;
const make=(id,mods,unid=false)=>({id,kind:'gear',unid,get mods(){if(unid){secretReads++;throw Error('secret');}reads++;return mods;}});
const P={cls:'sovalye',inv:Array.from({length:48},(_,i)=>make(i,i%3===0?[{k:'life',v:25},{k:'fireRes',v:18}]:[{k:'life',v:9}],i%7===0))};
const cells=P.inv.map((_,i)=>({dataset:{i:String(i)}})),body={querySelectorAll(){return cells;}};
const ctx=vm.createContext({P,body,T16:(a,b)=>a,location:{search:''},AFFK:{fireRes:{t:'fire {v}'},life:{t:'life {v}'},coldRes:{t:'cold {v}'},
 },CLASSES:{sovalye:{}},SET:{},XTICK:[],saveSet(){},document:{createElement(){return{}},head:{append(){}},getElementById(){return null}}});
vm.runInContext(src,ctx);const run=s=>vm.runInContext(s,ctx);
const cfg={goals:[{k:'life',v:20},{k:'fireRes',v:15},{k:'coldRes',v:0}],all:false};ctx.cfg=cfg;
function oldMatch(it,c){if(!c?.goals?.length||!it||it.kind!=='gear'||it.unid||!Array.isArray(it.mods))return 0;
 let n=0;for(const g of c.goals)if(it.mods.some(m=>m&&m.k===g.k&&typeof m.v==='number'&&Number.isFinite(m.v)&&m.v>=g.v))n++;
 return c.all&&n!==c.goals.length?0:n;
}
const oldScan=()=>P.inv.flatMap((it,i)=>{const n=oldMatch(it,cfg);return n?[{i,it,n}]:[]});
reads=0;const firstOld=oldScan(),oldReads=reads;
reads=0;let first=run('AVCI964.inventoryCells(body,cfg)'),newReads=reads;
const simplified=L=>Array.from(L,x=>[x.i,x.it.id,x.n]);
assert.deepEqual(simplified(first),simplified(firstOld));assert.equal(secretReads,0);
assert.equal(oldReads,newReads*4);
ctx.first=first;reads=0;
for(let i=0;i<120;i++){const stable=run('AVCI964.inventoryCells(body,cfg,first)');assert.equal(stable,first);}
assert.equal(reads,newReads*120);assert.equal(secretReads,0);
const oldObjects=firstOld.length*120;
// Same-ID replacement: the old string stamp cannot see a changed actual item;
// new hit lists must retain the current reference for the Find button.
const hit=first[0];const newItem=make(hit.it.id,[{k:'life',v:25},{k:'fireRes',v:18}]);P.inv[hit.i]=newItem;
const replaced=run('AVCI964.inventoryCells(body,cfg,first)');
assert.notEqual(replaced,first);assert.equal(replaced[0].it,newItem);assert.deepEqual(simplified(replaced),simplified(first));
const originalStamp=L=>L.map(h=>h.i+':'+h.n+':'+h.it.id).join('|');
assert.equal(originalStamp(firstOld),originalStamp(oldScan()));
ctx.replaced=replaced;assert.equal(run('AVCI964.inventoryCells(body,cfg,replaced)'),replaced);
// Last-hit removal (suffix case), changed count, and native hidden identification.
const last=replaced[replaced.length-1];P.inv[last.i]=make(last.it.id,[{k:'life',v:0}]);
let changed=run('AVCI964.inventoryCells(body,cfg,replaced)');assert.deepEqual(simplified(changed),simplified(oldScan()));
P.inv[0]=make(0,[{k:'life',v:31}]);ctx.changed=changed;
const next=run('AVCI964.inventoryCells(body,cfg,changed)');assert.deepEqual(simplified(next),simplified(oldScan()));assert.equal(cells[0].dataset.av964,'1');
assert.equal(secretReads,0);
console.log('PASS exact goal counts/markers; mods reads per scan',oldReads,'→',newReads,'stable hit allocations',oldObjects,'→0; same-ID replacement now reaches actual object');
