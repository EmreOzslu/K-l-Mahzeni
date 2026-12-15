import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {test} from 'node:test';
const src=readFileSync(new URL('middle.js',import.meta.url),'utf8');
function ready({los=()=>true,blocked=()=>false,online=false,mobs=['guard'],turkish=false}={}){
 const calls=[],guard={dead:false},chest={x:0,z:0,used:false,act(){if(!this.used){this.used=true;calls.push('chest');}}};
 const Z={floor:3,kind:'dungeon',act:1,p499:{cages:[{it:chest,open:true}]}};
 const c={Z,P:{},NET:{on:online},MODE:'play',XP:{},XTICK:[],T16:(a,b)=>turkish?a:b,realFloor:()=>true,
  ACTS:{1:{mobs}},ENEMY:{guard:{}},blocked,losClear:los,openX:()=>calls.push('open'),closePanel:()=>{},
  msg:s=>calls.push(s),spawnEnemy:(_z,_k,x,z)=>{calls.push([x,z]);return guard;},sfx:()=>{},dropMat:(k,n)=>calls.push([k,n])};
 runInNewContext(src,c);c.XTICK[1]();chest.act();
 const drawer=c.XP.ashShipment,safe={dataset:{ashShipment:'safe'}},risk={dataset:{ashShipment:'risk'}};
 drawer.bind({querySelectorAll:()=>[safe,risk]});return {c,chest,guard,calls,drawer,safe,risk};
}
test('no walkable space: only safe choice appears, even stale risk button cannot spawn',()=>{
 const x=ready({blocked:()=>true});assert.doesNotMatch(x.drawer.html(),/data-ash-shipment="risk"/);
 x.risk.onclick();assert.ok(x.calls.at(-1).includes('No room'));
 x.chest.act();x.safe.onclick();assert.equal(x.calls.filter(p=>p==='chest').length,1);
});
test('reject wall and blocked midpoint; valid guard opens reward once',()=>{
 const x=ready({blocked:(a,z)=>a===-1.1&&z===0,los:(_a,_b,c)=>c<=0});
 assert.match(x.drawer.html(),/data-ash-shipment="risk"/);x.risk.onclick();
 assert.ok(x.calls.some(p=>Array.isArray(p)&&p[0]===0&&p[1]===2.2));
 x.chest.act();assert.equal(x.chest.used,false);x.guard.dead=true;x.chest.act();x.chest.act();
 assert.deepEqual(x.calls.filter(p=>Array.isArray(p)&&p[0]==='demir'),[['demir',3]]);
});
test('ordinary and online pickups unchanged, no bonus',()=>{
 const a=ready();a.safe.onclick();assert.deepEqual(a.calls,['open','chest']);
 const b=ready({online:true});assert.deepEqual(b.calls,['chest']);
});

test('unavailable challenge never advertises bonus or risk in either language',()=>{
 for(const turkish of [false,true]){
  const noGuard=ready({mobs:['missing'],turkish});const noSpace=ready({blocked:()=>true,turkish});
  for(const x of [noGuard,noSpace]){
   assert.match(x.drawer.html(),/data-ash-shipment="safe"/);
   assert.doesNotMatch(x.drawer.html(),/data-ash-shipment="risk"|3 extra iron|3 demir/);
   x.safe.onclick();assert.deepEqual(x.calls,['open','chest']);
  }
  assert.match(ready({turkish}).drawer.html(),turkish?/3 demir/:/3 extra iron/);
 }
});
test('a challenge which becomes unavailable does not spawn or consume the chest',()=>{
 let covered=false;const x=ready({blocked:()=>covered});
 assert.match(x.drawer.html(),/data-ash-shipment="risk"/);covered=true;x.risk.onclick();
 assert.equal(x.chest.used,false);assert.equal(x.calls.filter(Array.isArray).length,0);
 x.chest.act();assert.doesNotMatch(x.drawer.html(),/data-ash-shipment="risk"/);x.safe.onclick();assert.equal(x.chest.used,true);
});
