// Absolute ownership, multiple render calls, source travel and fallback vetoes.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const dir=path.join(__dirname,'../../src/js/x');
const read=n=>fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(k=>k.startsWith(n+'_'))),'utf8');
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const group=()=>new THREE.Group(),root=group(),yaw=group(),body=group(),mesh=group(),elbow=group(),chest=group();
root.add(yaw);yaw.add(body);body.add(mesh);yaw.scale.setScalar(1.17);mesh.scale.setScalar(1.115);yaw.position.y=.04;
root.updateMatrixWorld(true);
const shield=group(),weapon=group();elbow.add(shield);chest.add(weapon);
const K={s:mesh,bones:[],pin:0,sole:[0,1].map(()=>({f:group(),fl:new THREE.Vector3(0,-.024,0)}))};
const r={kg170:K,wm10:'sword',root,yaw,body,shield,weapon,chest,elbowL:elbow,st12:{lsp:1}};
const P={cls:'sovalye',rig:r,eq:{weapon:{il:1,rar:0},armor:{il:1,rar:0}},ail:{},x:5,z:11,mp:36,hp:127,moving:4.2};
let calls=0,arm=0;
const town={kind:'town'};
const c=vm.createContext({THREE,atob,P,clamp,MODE:'play',LOW:false,Z:town,TOWN:town,enabled173:()=>true,
 CHG10:{on:false},KOR182:{reduce:{matches:false}},VK72:{},SET:{},klip125:{r,ok:true,G:1,u:.31},
 ease180:v=>(v=clamp(v,0,1),v*v*(3-2*v)),applyBody180(){return true;},applyStance180(){calls++;return 379;}});
for(const n of [348,369,375])vm.runInContext(read(n),c);
vm.runInContext('const FULLWALK377={mix:0,gate:()=>true};',c);
vm.runInContext('KNIGHTTOWN369.apply=notify',Object.assign(c,{notify(){arm++;}}));
vm.runInContext(read(379),c);
const idle=vm.runInContext('IDLE375',c),api=vm.runInContext('RUN379',c),walk=vm.runInContext('FULLWALK377',c);
assert.equal(api.clip.n,47);assert.equal(api.clip.pins.length,47);
for(const n of idle.clip.names){const b=new THREE.Bone();mesh.add(b);K.bones.push({n,b});}
const snapshot=()=>[...mesh.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
function run(t,legacy=.18){
 mesh.position.set(legacy,.03,-legacy);
 for(const o of K.bones)o.b.rotation.set(legacy,-legacy,.13);
 const before=snapshot(),a=calls,ar=arm,sim=[P.x,P.z,P.mp,P.hp,P.moving,c.klip125.u],matrix=root.matrixWorld.toArray();
 assert(c.applyBody180(r,K,P,t));assert.equal(c.applyStance180(r,K,P,t),379);
 assert.equal(calls,a+1);
 assert.deepEqual([P.x,P.z,P.mp,P.hp,P.moving,c.klip125.u],sim);
 assert.deepEqual(root.matrixWorld.toArray(),matrix);
 if(K.run379?.weight===1)assert.equal(arm,ar);else if(P.cls==='sovalye')assert.equal(arm,ar+1);
 for(const o of K.bones)assert(Math.abs(o.b.quaternion.length()-1)<1e-6);
 return [before,snapshot()];
}
const veto=[[c,'LOW',true],[c.SET,'bat',true],[c.SET,'nf12',true],[c.SET,'motion180',false],
 [c.SET,'kosu379',false],[c.KOR182.reduce,'matches',true],[c,'Z',{kind:'dungeon'}],[c,'MODE','create'],
 [P,'cls','avci'],[P,'act','cast'],[P,'hurt',.1],[P,'jump',{}],[P,'riding',true],
 [P,'dead',true],[P,'roll',.1],[P,'pend',{}],[P,'leap',{}],[P,'dashS',{}],[P,'whirl',true],
 [P.ail,'frozen',.4],[P,'busy',.2],[P.eq.weapon,'rar',1],[P.eq.armor,'il',2],[r,'tool',true],
 [r,'wm10','great'],[r,'kmPickup349',{}],[r,'vA',{}],[r,'gm',true],[c.CHG10,'on',true],
 [shield,'parent',chest],[shield,'visible',false],[weapon,'visible',false],[weapon,'parent',elbow],
 [mesh,'visible',false],[c.VK72,'preview',true],[c.klip125,'ad','q_walk'],[walk,'mix',.5],
 [K,'idle375',{weight:.1,blend:0,stamp:-1}],[P,'moving',1.9],[P,'moving',7.0]];
for(const [o,k,v]of veto){
 const old=o[k];o[k]=v;
 const [before,after]=run(1400);assert.deepEqual(before,after,k);
 o[k]=old;
}
for(const hz of [30,60,120]){
 K.run379=null;const start=P.z;P.moving=4.2;
 const seen=[];
 for(let i=0;i<=hz*2;i++){
  const stamp=2000+1000*i/hz;P.z=start+P.moving*i/hz;
  const pose=run(stamp)[1];
  if(i>=hz/2){
   assert.equal(K.run379.weight,1);assert.deepEqual(run(stamp,-.78)[1],pose);
   assert.equal(walk.gate(r,P),false);
   const target=(.8+(P.z-start)/(1.17*1.115*api.clip.span))%1;
   assert(Math.abs(target-K.run379.phase)<1e-10);
   seen.push(pose);
  }
 }
 for(let j=0;j<20;j++)assert(Math.max(...seen.map(s=>Math.hypot(...s.slice(3+4*j,7+4*j).map((v,k)=>v-seen[0][3+4*j+k]))))>.002,idle.clip.names[j]);
 P.moving=0;
 for(let i=1;i<=Math.ceil(.18*hz);i++)run(4000+1000*i/hz);
 assert.equal(K.run379.weight,0);assert.equal(walk.gate(r,P),true);
}
console.log('379 OK: distance-driven at 30/60/120 Hz; 20 tracks, native arm skip, duplicates, '+veto.length+' gates');
