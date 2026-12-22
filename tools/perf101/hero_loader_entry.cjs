'use strict';
// Uses the real game loader, with a deterministic transport instead of CDN/GLTF.
// Run with the generated game index (default) or the exact source module.
const assert=require('node:assert/strict');
const vm=require('node:vm');
const {readFileSync}=require('node:fs');
const {resolve}=require('node:path');
const file=process.argv[2]||resolve(__dirname,'../../index.html');
const page=readFileSync(file,'utf8');
const marker=page.indexOf('const KG170={');
const begin=page.indexOf('function load170(',marker);
const end=page.indexOf('/* dış hat',begin);
assert(marker>=0&&begin>marker&&end>begin,'KG170 loader source boundary not found');
const definitions=page.slice(marker,page.indexOf('/* yuva parçaları',marker));
class ThreeStub{}
const pending=[],warnings=[];
const table=new vm.Script(definitions+page.slice(begin,end)+'; ({load170,KG170})').runInNewContext({
 THREE:{Vector3:ThreeStub,Quaternion:ThreeStub,Matrix4:ThreeStub},
 glbLoader:()=>({load:(url,ok,_progress,fail)=>pending.push({url,ok,fail})}),
 tune170(){},
 console:{warn:(...w)=>warnings.push(w)},
});
const {load170,KG170}=table, fired=[];
load170('sovalye');
load170('sovalye',()=>fired.push('first'));
load170('sovalye',()=>fired.push('second'));
assert.equal(pending.length,1,'same-class in-flight requests should share transport');
assert.match(pending[0].url,/sovalye\.glb/);
assert.equal(KG170.C.cadi,undefined,'a Knight cold path must not warm Witch');
pending[0].ok({scene:{}});
load170('sovalye',()=>fired.push('cache'));
assert.equal(pending.length,1,'cached model should not request again');
assert.deepEqual(fired,['first','second','cache']);
load170('cadi',()=>fired.push('witch-first'));
load170('cadi',()=>fired.push('witch-second'));
assert.equal(pending.length,2);
pending[1].fail(new Error('simulated missing GLB'));
const initialWaiters=KG170.C.cadi.cb.length;
load170('cadi',()=>fired.push('witch-reopen'));
console.log(JSON.stringify({
 sameClassRequests:1, otherClassWarmRequests:0, cacheHitRequests:0,
 successCallbacks:fired.filter(x=>!x.startsWith('witch')).length,
 errorWarnings:warnings.length,errorWaitersBefore:initialWaiters,
 errorWaitersAfter:KG170.C.cadi.cb.length,reopenRequests:pending.length-2,
 errorCallbacks:fired.filter(x=>x.startsWith('witch')).length
}));
