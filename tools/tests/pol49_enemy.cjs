const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),base=process.argv[2],THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const read=r=>fs.readFileSync(path.join(r,'src/js/oynanis/07_combat.js'),'utf8');
const part=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const expected={
 "aggro-radius": "c3c9e151b2cd094677fd8538a0cb1151868f6d5c97d2c322c4bcdeef5b2d098f",
 "raw-legacy-contact-glow": "0c7e61ce605c424e9437fa3f14fa2c4e13d56a47af552179d3e24242438811bb",
 "raw-linear-contact-glow": "c1627528ca2cb16326b6386a65416c1ca2b1667be1f12b55bf4dcb76da992af9",
 "raw-network-swap": "3d72d867bb0f7eb8841540691b6510811fc7a0aa53893de6433fd3a7d7b7319d"
}; // fixed candidate references from verified A/B below; shallow CI needs no git.
const clean=x=>JSON.parse(JSON.stringify(x));
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x,(k,v)=>Number.isFinite(v)&&!Number.isInteger(v)?Number(v.toFixed(10)):v)).digest('hex');
function harness(r,{mode=true,net=false,protectedFile}={}){
 const S=read(r),N=protectedFile?fs.readFileSync(protectedFile,'utf8'):S;
 const cnt={hypot:0,rng:0,hex:0,custom:0},trace=[],frames=[];let seed=4902;
 const math=Object.create(Math);math.hypot=(...v)=>{cnt.hypot++;return Math.hypot(...v);};math.random=()=>{cnt.rng++;seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const oldSet=THREE.Color.prototype.setHex,oldMode=THREE.ColorManagement.legacyMode;
 THREE.ColorManagement.legacyMode=mode;
 THREE.Color.prototype.setHex=function(...a){cnt.hex++;return oldSet.apply(this,a);};
 const custom=new THREE.Color(0);custom.setHex=function(v){cnt.custom++;return oldSet.call(this,v);};
 const shared={emissive:new THREE.Color(0)};
 const make=(id)=>{
  let x=id<10?[0,.2,.65,1.1,1.3,-.9,0,0,3,5][id]:((id*37)%67)/3-11;
  let z=id<10?[0,.1,0,0,0,0,.2,1.12,0,0][id]:((id*41)%61)/3-10;
  if(id===63)x=50;
  const pos=new THREE.Vector3(x,0,z),root={position:pos,visible:true,scale:new THREE.Vector3(1,1,1),add(){}};
  const mats=Array.from({length:8},()=>({emissive:new THREE.Color(0)}));
  if(id%3===0)mats[1]=shared;if(id%7===0)mats[2]={emissive:custom};if(id%5===0)delete mats[3];if(id%4===0)mats[4]={};
  return{id,x,z,r:.32+(id%3)*.1,boss:id===12,dead:id===61?.2:0,gone:id===61,face:0,aggro:id%2===0,hp:100+id,max:100+id,flash:id%6===0?.1:0,hurt:0,cd:1,sq:0,shieldT:0,act:null,kb:[0,0],tm:{},d:{ai:'melee',sc:1},
   ail:{frz:0,frozen:id%8===0?.4:0,stunned:id%9===0?.2:0,shock:id%7===0?.7:0,cslow:0,stunB:0},
   rig:{root,yaw:{rotation:{y:0}},body:{rotation:{x:0},scale:new THREE.Vector3(1,1,1)},mats,gm:false},bar:{visible:false,quaternion:new THREE.Quaternion()},fg:{scale:new THREE.Vector3()},sb:{scale:new THREE.Vector3()}};
 };
 const c={Math:math,THREE,cnt,P:{x:0,z:0,dead:false,hp:100},Z:{kind:'dungeon',enemies:Array.from({length:64},(_,i)=>make(i)),allies:[],group:{remove(){}}},T:0,ST:{chillAura:false},NET:{on:net,host:net,remote:net?{a:{x:.2,z:.3,dead:false}}:{},tg:null},SG6:{on:false},sgNear6:()=>c.Z.enemies,
  BOSSPREP285:{undo(){},apply(){},clock:e=>e.actT},TEMAS272:{held:()=>false},FXG:{sph:new THREE.SphereGeometry(.2,3,3)},fadeMat:()=>new THREE.MeshBasicMaterial(),C_FIRE:[1],camera:{quaternion:new THREE.Quaternion()},
  nearestPlayerFor:e=>e.id%3===0?{x:.2,z:.3}:null,gmEnemy:()=>false,gmFlash(){},animRig(){},disposeRig(){trace.push(['dispose']);},smoke(){},PA:{emit(){}},easeOut:x=>x,
  moveEnt(e,dx,dz,r){e.x+=dx;e.z+=dz;trace.push([e.id,dx,dz]);},
  basicAI(e,dt){if(e.id%7===0)e.x+=.32;if(e.id%19===0){e.hp-=.25;c.P.hp-=.1;math.random();}return .3;},bossAI:()=>0,eliteTick(){},isPuppet:e=>e.id===55,puppetStep:()=>0,
  ailTick(e,dt){if(e.ail.frozen>0)e.ail.frozen-=dt;if(e.ail.stunned>0)e.ail.stunned-=dt;if(e.ail.shock>0)e.ail.shock-=dt;},losClear:()=>true,angDiff:(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),
  dist:(ax,az,bx,bz)=>math.hypot(ax-bx,az-bz),chance:p=>math.random()<p,R:(a,b)=>a+(b-a)*math.random(),pick:l=>l[Math.floor(math.random()*l.length)]
 };
 vm.createContext(c);vm.runInContext(part(S,'function aggro(','function enemyAct('),c);
 vm.runInContext(part(N,'function updateEnemies(dt)','function pickTarget('),c);
 const rgb=col=>col?[col.r,col.g,col.b]:null,vec=v=>[v.x,v.y,v.z];
 const frame=()=>frames.push(c.Z.enemies.map(e=>[e.id,e.rig.mats.map(m=>rgb(m.emissive)),vec(e.rig.root.position),e.rig.yaw.rotation.y]));
 const state=()=>clean({frames,P:c.P,net:c.NET.tg,en:c.Z.enemies.map(e=>[e.id,e.x,e.z,e.hp,e.dead,e.aggro,e.ail,e.flash,e.hurt,e.cd,e.rig.root.visible,vec(e.rig.root.position),e.rig.yaw.rotation.y,e.rig.mats.map(m=>rgb(m.emissive)),e.bar.visible,e.fg.scale.x,e.sb.scale.x]),trace,rng:cnt.rng,custom:cnt.custom});
 const reset=()=>{cnt.hypot=cnt.rng=cnt.hex=cnt.custom=0;trace.length=0;};
 const close=()=>{THREE.Color.prototype.setHex=oldSet;THREE.ColorManagement.legacyMode=oldMode;};
 return {c,cnt,state,reset,close,shared,custom,oldSet,frame};
}
const results={};
function run(r,opts,kind){
 const f=harness(r,opts);try{f.reset();const {c}=f;
  if(kind==='aggro'){for(const e of c.Z.enemies)e.aggro=false;c.Z.enemies[1].x=6;c.Z.enemies[1].z=0;c.Z.enemies[2].x=5.999999;c.Z.enemies[2].z=0;c.aggro(c.Z.enemies[0]);assert.equal(c.Z.enemies[1].aggro,false);assert.equal(c.Z.enemies[2].aggro,true);}
  else for(let i=0;i<120;i++){
   c.T=i/60;if(i===40){THREE.ColorManagement.legacyMode=!opts.mode;}
   if(i%5===0)f.shared.emissive.setHex(i%10===0?0xff0000:0x123456);
   if(i===25){f.shared.emissive.r=-0;f.shared.emissive.g=-0;f.shared.emissive.b=-0;}
   c.SG6.on=i%2===0;c.updateEnemies(1/60);f.frame();
  }
  return {state:f.state(),cnt:clean(f.cnt)};
 }finally{f.close();}
}
function compare(name,optsA,optsB,kind){
 const B=run(root,optsB,kind),h=hash([B.state,B.cnt]);
 if(base){const A=run(base,optsA,kind);assert.deepEqual(B.state,A.state,name+' exact ordered state, shared/custom material values and RNG');assert.equal(A.cnt.rng,B.cnt.rng);assert.equal(A.cnt.custom,B.cnt.custom);
  if(kind==='aggro')assert.ok(B.cnt.hypot<A.cnt.hypot);else{assert.ok(B.cnt.hex<A.cnt.hex);assert.ok(B.cnt.hypot<=A.cnt.hypot);}
  results[name]={hypot:[A.cnt.hypot,B.cnt.hypot],hex:[A.cnt.hex,B.cnt.hex],rng:[A.cnt.rng,B.cnt.rng],custom:[A.cnt.custom,B.cnt.custom],hash:h};
 }else{assert.equal(h,expected[name],name+' fixed A/B reference');results[name]=B.cnt;}
}
compare('aggro-radius',{},{},'aggro');
compare('raw-legacy-contact-glow',{mode:true},{mode:true},'update');
compare('raw-linear-contact-glow',{mode:false},{mode:false},'update');
compare('raw-network-swap',{mode:true,net:true},{mode:true,net:true},'update');
if(process.argv[3]&&process.argv[4])compare('protected-existing-crowd-plus-glow',{mode:true,protectedFile:process.argv[4]},{mode:true,protectedFile:process.argv[3]},'update');
console.log(JSON.stringify(results,null,2));
