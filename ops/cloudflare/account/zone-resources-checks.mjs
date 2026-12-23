import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {resourcesBefore,resourcesAfter,resourcesNative,patchZoneResources} from './zone-resources.mjs';
const html=fs.readFileSync(process.argv[2]||new URL('../../../index.html',import.meta.url),'utf8');
const start=html.indexOf('function freeZone12('),end=html.indexOf('\n{const _dz=disposeZone;',start);
assert.ok(start>=0&&end>start);
const cleanup=html.slice(start,end);
assert.equal(patchZoneResources(html),html);
assert.equal(patchZoneResources(resourcesBefore),resourcesAfter);
assert.throws(()=>patchZoneResources(resourcesNative+resourcesNative),/exactly one/);
assert.throws(()=>patchZoneResources(resourcesNative+resourcesBefore),/exactly one/);
assert.throws(()=>patchZoneResources(resourcesBefore+resourcesBefore),/exactly one/);
function run(src,hold,n){
 let reads=0;const log=[],warn=[];
 const resource=id=>({dispose(){log.push(id);}});
 const tex=(id,extra={})=>({...resource(id),isTexture:true,...extra});
 const shared=tex('shared'),cached=tex('cached',{userData:{cache12:true}}),image=tex('image',{image:{src:'asset.png'}}),leave=tex('leave'),unique=tex('unique');
 const mat=(id,options)=>Object.assign({...resource(id), get detail(){reads++;return options[0];}}, {alphaMap:options[1]});
 const safe=mat('town',[shared,cached]),active=mat('active',[shared,image]),player=mat('player',[shared]);
 const dead=mat('gone',[unique,leave]),ground=mat('ground',[image,cached]),corpse=mat('corpse',[shared]);
 const townG=resource('townG'),activeG=resource('activeG'),playerG=resource('playerG'),oldG=resource('oldG'),rg=resource('rg'),extra=resource('extra'),spill=resource('spill');
 const node=(geometry,material)=>({geometry,material});
 const root=(list)=>({isObject3D:true,traverse(cb){for(const v of list)cb(v);}});
 const TOWN={group:root(Array(n).fill(node(townG,safe)))};
 const Z={group:root(Array(n).fill(node(activeG,[player,active])))};
 const P={rig:{root:root([node(playerG,player)])}};
 const z={group:root(Array(n).fill(node(oldG,[safe,dead,ground]))),enemies:[{rig:{root:root([node(extra,corpse),node(rg,dead)])}}],
  ground:[{g:root([node(spill,ground)])}]};
 const PF12={stats:{}};
 const f=vm.runInNewContext(src+'\n'+cleanup+'\nfreeZone12',{window:{},console:{warn:(...args)=>warn.push(String(args[1]))},TOWN,Z,P,RG:{cached:rg},PF12});
 if(hold)f(hold==='town'?TOWN:Z);else f(z);
 return {reads,log,warn,freed:PF12.stats.freed??0};
}
for(const hold of [null,'town','dungeon'])for(const n of [1,37,500]){
 const a=run(resourcesBefore,hold,n),b=run(resourcesAfter,hold,n);
 assert.deepEqual(b.log,a.log);assert.deepEqual(b.warn,[]);assert.deepEqual(b.warn,a.warn);assert.equal(b.freed,a.freed);
 if(hold)assert.deepEqual(b.log,[]);else assert.deepEqual(b.log,['oldG','extra','spill','gone','ground','corpse','unique','leave']);
}
const a=run(resourcesBefore,null,1600),b=run(resourcesNative,null,1600);assert.deepEqual(a.log,b.log);
console.log(JSON.stringify({reads:[a.reads,b.reads],sameDisposalOrder:true,disposed:a.log.length,scope:'synthetic zone cleanup, not FPS or reclaimed Mb'}));
