// Scope and cadence of the knight landing. Native GLB and mobile proof: game_kul371.py.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const H=new THREE.Bone(),S=new THREE.Bone(),N=new THREE.Bone(),leg=new THREE.Bone(),actor=new THREE.Group();
actor.add(H);H.add(S,leg);S.position.y=.11;S.add(N);N.position.y=.76;leg.position.y=-.91;
const skill={},K={s:actor,bones:[{n:'pelvis',b:H},{n:'spine_01',b:S},{n:'head',b:N}]};
const r={kg170:K,wm10:'sword'},p={cls:'sovalye',rig:r,act:'k_s_hamle',actStamp:9,actDur:.62,actT:.46,actSk:skill,
 leap:{t:.46,dur:.48,s:{sk:skill}},face:.77,ail:{}};
let calls=0;
const cl=(x,a,b)=>Math.max(a,Math.min(x,b));
const ctx=vm.createContext({THREE,P:p,MODE:'play',Z:{kind:'dungeon'},CLS17:{on:true},enabled173:()=>true,
 SET:{},LOW:false,CHG10:{on:false},KOR182:{reduce:{matches:false}},SKILLS:{s_hamle:skill},clamp:cl,
 ease180:u=>(u=cl(u,0,1),u*u*(3-2*u)),applyStance180(){calls++;return 'old';}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/371_kul_gecis.js'),'utf8'),ctx);
const initial=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),.42);
function frame(){
 actor.rotation.y=p.face;S.quaternion.copy(initial);actor.updateMatrixWorld(true);
 const old=calls,before=leg.matrixWorld.toArray(),root=H.matrixWorld.toArray(),clock=p.actT;
 assert.equal(ctx.applyStance180(r,K),'old');assert.equal(calls,old+1);
 assert.deepEqual(leg.matrixWorld.toArray(),before);assert.deepEqual(H.matrixWorld.toArray(),root);assert.equal(p.actT,clock);
 return initial.angleTo(S.quaternion);
}
const quiet=why=>assert(frame()<1e-6,why);
const leap=p.leap;
p.leap=null;p.actT=.49;quiet('ordinary stationary pose');
p.leap=leap;p.actT=.46;
for(const [o,key,val] of [[p,'cls','avci'],[p,'actSk',{}],[p,'act','rollstrike'],[p,'act',null],[p,'actDur',.55],
 [p,'hurt',.12],[p,'jump',true],[p,'roll',.19],[p,'dashS',{}],[p,'riding',true],[p,'dead',true],[p.ail,'frozen',.3],
 [p,'whirl',{}],[r,'wm10','great'],[r,'vA',{n:'other'}],[r,'roll10',true],[r,'gm',true],[ctx.Z,'kind','town'],
 [ctx.SET,'nf12',true],[ctx.SET,'motion180',false],[ctx.KOR182.reduce,'matches',true],[ctx.CHG10,'on',true],
 [ctx.CLS17,'on',false],[actor,'visible',false],[leap.s,'sk',{}]]){
 const prev=o[key];o[key]=val;quiet(key);o[key]=prev;
}
for(const hz of [30,60,120])for(const low of [false,true])for(const face of [.77,0,Math.PI,-1.5]){
 ctx.LOW=low;p.face=face;p.actStamp++;K.kul371=null;
 let peak=0;
 for(let i=0;i<=Math.ceil(.62*hz);i++){
  const t=i/hz;p.actT=t;leap.t=t;p.leap=t<.48?leap:null;
  const d=frame();if(t<.32||t>=.605)assert(d<1e-6);peak=Math.max(peak,d);
  assert(d<=.54001);
 }
 assert(peak>.30);
 p.actT=.49;p.actStamp++;quiet('new cast cannot inherit a landing');
}
console.log('371 OK: 30/60/120 Hz, four headings, both qualities, 25 vetoes; previous hook + legs untouched');
