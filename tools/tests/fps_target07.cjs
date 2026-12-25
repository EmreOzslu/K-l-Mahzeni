const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const s=fs.readFileSync(path.join(__dirname,'../../src/js/oynanis/07_combat.js'),'utf8');
const P={x:0,z:0},Z={allies:[]};let oldCalls=0,newCalls=0;const dist=(ax,az,bx,bz)=>{oldCalls++;return Math.hypot(ax-bx,az-bz);};const math=Object.create(Math);math.hypot=(x,z)=>{newCalls++;return Math.hypot(x,z);};const distNew=(ax,az,bx,bz)=>{newCalls++;return Math.hypot(ax-bx,az-bz);};
const f=new Function('P','Z','dist','Math',s.slice(s.indexOf('function pickTarget('),s.indexOf('function hitTarget('))+';return {pickTarget};')(P,Z,distNew,math);
const old=(e,d)=>{let t=P,td=d;for(const a of Z.allies){if(a.kind==='trap')continue;const ad=dist(a.x,a.z,e.x,e.z);if(ad<td-1.2&&ad<6){t=a;td=ad;}}return[t,td];};
let n=0;for(let i=0;i<2000;i++){Z.allies=Array.from({length:i%19},(_,j)=>({x:(i%17)-j/4,z:(i%11)+j/2,kind:j%4?'minion':'trap'}));const e={x:(i%27)-13,z:(i%23)-11},d=dist(P.x,P.z,e.x,e.z);const a=old(e,d),b=f.pickTarget(e,d);assert.deepStrictEqual(a,b);assert.notEqual(b,f.pickTarget(e,d));n++;}
for(const d of [NaN,-0,Infinity,-Infinity,0,6,7.2]){Z.allies=[{x:6,z:0,kind:'minion'},{x:4.8,z:0,kind:'minion'}];assert.deepStrictEqual(old({x:0,z:0},d),f.pickTarget({x:0,z:0},d));n++;}
for(const x of [NaN,Infinity,-Infinity,-0,6,6-Number.EPSILON*4,6+Number.EPSILON*4,-6,1e300])for(const z of [NaN,0,1e-200,6,-6,Infinity]){Z.allies=[{x,z,kind:'minion'}];assert.deepStrictEqual(old({x:0,z:0},10),f.pickTarget({x:0,z:0},10));n++;}
oldCalls=newCalls=0;
Z.allies=Array.from({length:20},(_,i)=>({x:i-10,z:i*2-15,kind:i%7?'minion':'trap'}));
for(let i=0;i<200;i++){const e={x:i%30-15,z:i%20-10};assert.deepStrictEqual(old(e,10),f.pickTarget(e,10));}
assert.ok(newCalls<oldCalls);console.log('Target identity, distances, order, traps and independent tuples:',n+200,'hypot:',oldCalls,'->',newCalls);

(async()=>{const {patchAllyTarget1410}=await import('../../ops/cloudflare/account/enemy-ally-target.mjs');const f=s.slice(s.indexOf('function pickTarget('),s.indexOf('function hitTarget(')).trim();const scope="if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');";assert.equal(patchAllyTarget1410(scope+'\n'+f),scope+'\n'+f);assert.throws(()=>patchAllyTarget1410(f));assert.throws(()=>patchAllyTarget1410(scope+f+f));assert.throws(()=>patchAllyTarget1410(scope+'function pickTarget(e,d){}'));console.log('Protected identity + 3 fail-closed cases');})().catch(e=>{console.error(e);process.exitCode=1;});
