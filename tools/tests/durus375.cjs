// Native fallback, absolute body ownership, repeated draws and timing independence.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const assert=require('node:assert/strict'),THREE=require('../../vendor/three-r147/build/three.min.js');
const dir=path.join(__dirname,'../../src/js/x');
const read=n=>fs.readFileSync(path.join(dir,fs.readdirSync(dir).find(k=>k.startsWith(n+'_'))),'utf8');
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const group=()=>new THREE.Group(),yaw=group(),body=group(),mesh=group(),elbow=group(),chest=group();
yaw.add(body);body.add(mesh);elbow.visible=chest.visible=true;
const shield=group(),weapon=group();elbow.add(shield);chest.add(weapon);
const K={s:mesh,bones:[],pin:1,sole:[0,1].map(()=>({f:group(),fl:new THREE.Vector3(0,-.024,0)}))};
const r={kg170:K,wm10:'sword',yaw,body,shield,weapon,chest,elbowL:elbow,st12:{lsp:0}};
const P={cls:'sovalye',rig:r,eq:{weapon:{il:1,rar:0},armor:{il:1,rar:0}},ail:{},x:5,z:11,mp:36,hp:127,moving:0};
let previous=0;
const c=vm.createContext({THREE,atob,P,clamp,MODE:'play',LOW:false,Z:{kind:'town'},enabled173:()=>true,
 CHG10:{on:false},KOR182:{reduce:{matches:false}},VK72:{},SET:{},klip125:{r,ok:true,G:1},
 ease180:v=>(v=clamp(v,0,1),v*v*(3-2*v)),applyBody180(){return true;},applyStance180(){previous++;return 375;}});
for(const n of [348,369,375])vm.runInContext(read(n),c);
const api=vm.runInContext('IDLE375',c);
assert.equal(api.clip.names.length,20);assert.equal(new Set(api.clip.names).size,20);
assert.equal(api.clip.frames,96);assert.equal(api.clip.duration,9366.7);
for(const n of api.clip.names){const b=new THREE.Bone();mesh.add(b);K.bones.push({n,b});}
const snapshot=()=>[...mesh.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
function frame(stamp,legacy=0){
 // Neither a previous procedural idle nor a second render at the same clock may
 // leak into the new absolute clip once it has acquired full ownership.
 mesh.position.set(legacy,.03,-legacy);
 for(const o of K.bones)o.b.rotation.set(legacy,-legacy,legacy*.52);
 const before=snapshot(),n=previous,root=yaw.matrixWorld.toArray();
 assert.equal(c.applyStance180(r,K,P,stamp),375);assert.equal(previous,n+1);
 assert.deepEqual(yaw.matrixWorld.toArray(),root);
 assert.deepEqual([P.x,P.z,P.mp,P.hp],[5,11,36,127]);
 for(const o of K.bones)assert(Math.abs(o.b.quaternion.length()-1)<1e-6);
 return [before,snapshot()];
}
const quiet=t=>{const [old,now]=frame(t,.38);assert.deepEqual(old,now);};
const profiles=[[c,'LOW',true],[c.SET,'bat',true],[c.SET,'nf12',true],[c.SET,'motion180',false],
 [c.SET,'durus375',false],[c.KOR182.reduce,'matches',true],[c.Z,'kind','dungeon'],[c,'MODE','create'],
 [P,'cls','avci'],[P,'act','cast'],[P,'hurt',.1],[P,'jump',{}],[P,'riding',true],
 [P,'dead',true],[P,'roll',.1],[P,'pend',{}],[P,'leap',{}],[P,'dashS',{}],[P,'whirl',true],
 [P.ail,'frozen',.4],[P,'busy',.2],[P.eq.weapon,'rar',1],[P.eq.armor,'il',2],[r,'tool',true],
 [r,'wm10','great'],[r,'kmPickup349',{}],[r,'vA',{}],[r,'gm',true],[c.CHG10,'on',true],
 [shield,'parent',chest],[shield,'visible',false],[weapon,'visible',false],[weapon,'parent',elbow],
 [mesh,'visible',false],[c.VK72,'preview',true],[c.klip125,'ad','q_walk']];
for(const [o,k,v] of profiles){
 const was=o[k];o[k]=v;quiet(3500);o[k]=was;
}
const sampled=[];
for(const hz of [30,60,120]){
 K.idle375=null;const seq=[];
 for(let f=0;f<=10*hz;f++){
  const t=1000+f*1000/hz,pose=frame(t,-.12)[1];
  if(f>=hz){
   assert.equal(K.idle375.weight,1);assert.deepEqual(frame(t,.88)[1],pose);
   if(f%(hz/10)===0)seq.push(pose);
  }
 }
 for(let i=0;i<20;i++)assert(Math.max(...seq.map(s=>Math.hypot(...s.slice(3+4*i,7+4*i).map((v,k)=>v-seq[0][3+4*i+k]))))>.003,api.clip.names[i]);
 sampled.push(seq);
 let last=1;P.moving=3.6;
 for(let i=1;i<=Math.ceil(.21*hz);i++){
  frame(11000+1000*i/hz);assert(K.idle375.weight<=last);last=K.idle375.weight;
 }
 assert.equal(last,0);quiet(11400);P.moving=0;
}
assert.deepEqual(sampled[0],sampled[1]);assert.deepEqual(sampled[0],sampled[2]);
console.log('375 OK: 20 moving tracks + render root, 30/60/120 Hz, duplicate draws, absolute ownership, '+profiles.length+' scope gates');
