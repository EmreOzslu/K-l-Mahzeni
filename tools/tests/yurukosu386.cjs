// Transition selector and ownership. The skinned foot solver is exercised in game_yurukosu386.py.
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
const P={cls:'sovalye',rig:r,eq:{weapon:{il:1,rar:0},armor:{il:1,rar:0}},ail:{},x:5,z:11,mp:36,hp:127,moving:0,face:0};
let calls=0;
const town={kind:'town'};
const c=vm.createContext({THREE,atob,P,clamp,MODE:'play',LOW:false,PANEL:null,angDiff:(a,b)=>a-b,leg180:(_,side)=>({f:K.sole[Number(side==='r')].f,u:body,l:mesh}),solveLeg180:()=>{},readQuat180:(o,q)=>o.getWorldQuaternion(q),Z:town,TOWN:town,enabled173:()=>true,
 CHG10:{on:false},KOR182:{reduce:{matches:false}},VK72:{},SET:{},klip125:{r,ok:true,G:1,u:.31},
 ease180:v=>(v=clamp(v,0,1),v*v*(3-2*v)),applyBody180(){return true;},applyStance180(){calls++;return 379;}});
for(const n of [348,369,375])vm.runInContext(read(n),c);
vm.runInContext('const FULLWALK377={mix:0,gate:()=>true};',c);
const idle=vm.runInContext('IDLE375',c),walk=vm.runInContext('FULLWALK377',c);
// Use the real distance clock, 381 decoder and absolute rig player. Only
// the leg solver is stubbed here; the browser test covers the actual GLB.
for(const n of [379,381])vm.runInContext(read(n).split('\nif(typeof IDLE375')[0],c);
for(const n of idle.clip.names){const b=new THREE.Bone();mesh.add(b);K.bones.push({n,b});}
walk.hero=r;walk.mix=1;
K.gecis381={tracks:K.bones.map(t=>t.b),play:'',tail:0};
K.run379={weight:0};K.idle375={weight:0};
c.applyStance180=()=>{calls++;return 384;};
for(const n of [384,385])vm.runInContext(read(n),c);
vm.runInContext(fs.readFileSync(path.join(dir,'386_sovalye_yurukosu.js'),'utf8'),c);
const api=vm.runInContext('YURUKOSU386',c);
assert.equal(api.clips.length,2);
assert.notEqual(api.clips[0].raw,api.clips[1].raw);
const snapshot=()=>[...mesh.position.toArray(),...K.bones.flatMap(o=>o.b.quaternion.toArray())];
function tick(stamp,sp,legacy=.06){
 P.moving=sp;
 mesh.position.set(legacy,.06,-legacy);
 for(const o of K.bones)o.b.rotation.set(-legacy,legacy,.18);
 root.updateMatrixWorld(true);
 const pre=snapshot(),a=calls,state=[P.x,P.z,P.face,P.mp,P.hp,P.moving,c.klip125.u,walk.mix,K.idle375.weight],matrix=root.matrixWorld.toArray();
 assert.equal(c.applyStance180(r,K,P,stamp),384);assert.equal(calls,a+1);
 assert.deepEqual([P.x,P.z,P.face,P.mp,P.hp,P.moving,c.klip125.u,walk.mix,K.idle375.weight],state);
 assert.deepEqual(root.matrixWorld.toArray(),matrix);
 for(const o of K.bones)assert(Math.abs(o.b.quaternion.length()-1)<1e-6);
 return [pre,snapshot()];
}
const arm=(lead=0)=>{
 P.face=0;K.donus384=K.omuz385=K.yurukosu386=null;
 for(let j=0;j<2;j++){K.sole[j].f.position.y=j===lead?.05:.18;K.sole[j].f.updateMatrixWorld(true);}
 walk.mix=1;
 for(let i=0;i<=20;i++)tick(600+i*20,1.806);
 assert.equal(K.omuz385.blend,1);assert.equal(K.yurukosu386.ready,true);walk.mix=.92;
};
const veto=[[c,'LOW',true],[c.SET,'bat',true],[c.SET,'nf12',true],[c.SET,'motion180',false],
 [c.SET,'kosu379',false],[c.KOR182.reduce,'matches',true],[c,'Z',{kind:'dungeon'}],[c,'MODE','create'],
 [P,'cls','avci'],[P,'act','cast'],[P,'hurt',.1],[P,'jump',{}],[P,'riding',true],
 [P,'dead',true],[P,'roll',.1],[P,'pend',{}],[P,'leap',{}],[P,'dashS',{}],[P,'whirl',true],
 [P.ail,'frozen',.4],[P,'busy',.2],[P.eq.weapon,'rar',1],[P.eq.armor,'il',2],[r,'tool',true],
 [r,'wm10','great'],[r,'kmPickup349',{}],[r,'vA',{}],[r,'gm',true],[c.CHG10,'on',true],
 [shield,'parent',chest],[shield,'visible',false],[weapon,'visible',false],[weapon,'parent',elbow],
 [mesh,'visible',false],[c.VK72,'preview',true],[c.klip125,'ad','q_walk'],[c,'PANEL',{}],
 [r,'kmPickup380',{}],[P,'tpCast',.2],[P,'tpBack',1],[c.SET,'omuz385',false],[c.SET,'yurukosu386',false],[K,'bakin382',{w:1}],
 [K.gecis381,'play','walk_stop'],[K.gecis381,'tail',.8],[K.idle375,'weight',1]];
for(const [o,k,v]of veto){
 arm();const old=o[k];o[k]=v;
 tick(1017,4.2);assert(!K.yurukosu386.play,k);o[k]=old;
}
for(const hz of [30,60,120])for(const lead of [0,1]){
 arm(lead);const rendered=[];let prior=0;
 for(let i=1;i<=hz;i++){
  const t=1000+1000*i/hz;
  P.z-=4.2/hz;
  walk.mix=clamp(1-i/(hz*.22),0,1);
  const pose=tick(t,4.2)[1],s=K.yurukosu386;
  if(s.play){
   assert.equal(s.lead,lead);assert(s.key>prior&&s.key<29);prior=s.key;
   assert.equal(K.omuz385.weight,0);
   assert.deepEqual(tick(t,4.2)[1],pose);
  }
  if(s.weight===1)rendered.push(pose);
 }
 assert(rendered.length>=hz*.13);assert(!K.yurukosu386.play);
 for(let j=0;j<20;j++)assert(Math.max(...rendered.map(s=>Math.hypot(...s.slice(3+4*j,7+4*j).map((v,k)=>v-rendered[0][3+4*j+k]))))>.00001,idle.clip.names[j]);
}
for(const speed of [0,.8,1.55,2.27,3.5,6]){
 arm();tick(1017,speed);assert(!K.yurukosu386.play);
}
for(const action of ['turn','walk','stop']){
 arm();for(let i=1;i<=14;i++)tick(1000+i*16,4.2);
 const s=K.yurukosu386;let prior=s.weight;
 assert.equal(prior,1);
 if(action==='turn')P.face=.64;
 for(let i=15;i<=27;i++){
  tick(1000+i*16,action==='turn'?4.2:action==='walk'?1.806:0);
  assert(s.weight<=prior&&prior-s.weight<.18);
  prior=s.weight;
 }
 assert(!s.play);
}
arm();tick(1017,4.2);assert(K.yurukosu386.play);
P.act='cast';tick(1034,4.2);assert(!K.yurukosu386.play&&!K.yurukosu386.weight);P.act='';
arm();tick(1200,4.2);assert(!K.yurukosu386.play);
console.log('386 OK: one C05, both lead feet, 20 tracks, 30/60/120 Hz, duplicate render, cuts; '+veto.length+' vetoes');
