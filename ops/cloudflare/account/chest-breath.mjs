export function patchChestBreath(s){
 const edit=(old,next)=>{const i=s.indexOf(old);if(i<0||s.indexOf(old,i+old.length)!==-1)throw new Error('chest breath unique anchor: '+old);s=s.slice(0,i)+next+s.slice(i+old.length);};
 const start='function startCursed(it){';
 edit(start,String.raw`/* Ashbelow #54 · breathing room at the authored optional Diggers’ Den chest. */
const ASHCHEST54=(()=>{
 const zones=new WeakMap(),vec=new THREE.Vector3();
 const positions=[[14.15,34.05],[15.55,34.30],[13.65,35.68],[15.60,36.22],[14.35,36.77],[13.25,35.93],[14.10,33.35],[15.35,35.30],[13.5,36.6],[9.85,36.6],[8.25,35.35]];
 const solo=()=>!NET.on&&!NET.cosm&&!NET.tg;
 const inRoom=(p)=>p.x>=6&&p.x<17&&p.z>=30&&p.z<39;
 function claim(cc){
  if(!cc||Z?.hand557!==2||!realFloor(Z)||Z.floor!==2||Z.act!==0||Z.boss||Z.mid||Z.lordArena||!solo()||
   cc.it.kind!=='cchest'||Math.abs(cc.it.x-15.2)>.01||Math.abs(cc.it.z-37.3)>.01)return null;
  let q=zones.get(cc);
  if(!q){q={cc,z:Z,p:P,paused:0,spent:false,pulses:[],slots:[]};zones.set(cc,q);}
  return q;
 }
 const present=q=>q.z===Z&&q.p===P&&!P.dead&&solo()&&Z.ev.cc===q.cc&&inRoom(P);
 function allowed(q,at,view){
  const [x,z]=at;
  if(blocked(x,z,.42)||!losClear(P.x,P.z,x,z)||(P.x-x)**2+(P.z-z)**2<1.8**2)return false;
  if(!view)return true;
  vec.set(x,gY10(x,z,q.z)+.55,z).project(camera);
  return vec.z>-1&&vec.z<1&&Math.abs(vec.x)<.86&&Math.abs(vec.y)<.78;
 }
 const warning=(x,z)=>ringFx(x,z,0xec976e,.48,.82,.85,gY10(x,z,Z)+.19,.54);
 function unmark(q){
  for(const k of q.slots){if(k.marker)k.marker.visible=false;k.marker=null;k.at=null;k.wait=0;}
 }
 function pump(q,dt){
  if(!q.slots.length)return true;
  camera.updateMatrixWorld();
  let ready=true;
  for(let i=0;i<q.slots.length;){
   const k=q.slots[i];
   if(k.at&&blocked(k.at[0],k.at[1],.42)){k.marker.visible=false;k.marker=null;k.at=null;}
   if(!k.at){
    const at=positions.find(p=>allowed(q,p,true)&&!q.slots.some(o=>o!==k&&o.at===p));
    if(!at){ready=false;i++;continue;}
    k.at=at;k.wait=Math.min(.78,Math.max(.40,q.cc.dur-q.cc.t-.08));k.marker=warning(...at);i++;continue;
   }
   k.wait-=dt;if(k.wait>0){i++;continue;}
   const [x,z]=k.at,e=spawnEnemy(q.z,pick(k.A.mobs),x,z,chance(.12)?1:0,{ev:1,aggro:1,aff:['hiz']});
   if(e)k.w.enemies.push(e);
   k.w.pending--;q.slots.splice(i,1);
  }
  return ready;
 }
 function clock(q,dt){
  if(!q)return dt;
  if(!present(q)){if(q.slots.some(k=>k.at))unmark(q);return 0;}
  if(!pump(q,dt)||q.slots.length&&q.cc.dur-q.cc.t<=dt)return 0;
  // The first two *cleared*, non-trivial pulses earn the next scheduled break.
  if(!q.spent&&q.cc.sp-dt<=0&&q.cc.t<q.cc.dur&&belowEventEnemyCap08(Z.enemies,'ev',10)&&
      (q.paused>0||q.pulses.filter(w=>w.pending===0&&w.enemies.length>=2&&w.enemies.every(e=>e.dead)).length>=2)){
   if(q.paused<1.2){q.paused+=dt;return 0;}
   q.spent=true;
  }
  return dt;
 }
 function wave(q){
  if(!q)return null;
  const w={pending:0,enemies:[]};q.pulses.push(w);return w;
 }
 function spawn(q,w,A){w.pending++;q.slots.push({w,A,at:null,marker:null,wait:0});}
 function invalidate(){
  const cc=Z?.ev?.cc,q=cc&&zones.get(cc);if(q)unmark(q);
 }
 {const die=()=>{if(P?.dead)invalidate();};const before=render;
  render=function(){die();return before.apply(this,arguments);};}
 return {claim,clock,wave,spawn};
})();
`+start);
 const tc=' const cc=Z.ev.cc;if(cc){cc.t+=dt;cc.sp-=dt;cc.ring.material.opacity=.35+Math.sin(T*5)*.15;';
 edit(tc,' const cc=Z.ev.cc;if(cc){const q54=ASHCHEST54.claim(cc),dt54=ASHCHEST54.clock(q54,dt);cc.t+=dt54;cc.sp-=dt54;cc.ring.material.opacity=.35+Math.sin(T*5)*.15;');
 const wave='cc.sp=1.3;const n=RI(2,3);for(let i=0;i<n;i++){const a=R(0,6.28),r=R(3,7),x=cc.it.x+Math.sin(a)*r,z=cc.it.z+Math.cos(a)*r;if(blocked(x,z,.4))continue;\n    ringFx(x,z,0xff3030,.2,1.2,.5);after(.4,()=>spawnEnemy(Z,pick(A.mobs),x,z,chance(.12)?1:0,{ev:1,aggro:1,aff:[\'hiz\']}));}';
 edit('if(cc.t<cc.dur&&cc.sp<=0&&belowEventEnemyCap08', 'if(dt54>0&&(!q54||!q54.slots.length)&&cc.t<cc.dur&&cc.sp<=0&&belowEventEnemyCap08');
 edit(wave,'cc.sp=1.3;const n=RI(2,3),w54=ASHCHEST54.wave(q54);for(let i=0;i<n;i++){const a=R(0,6.28),r=R(3,7),x=cc.it.x+Math.sin(a)*r,z=cc.it.z+Math.cos(a)*r;if(blocked(x,z,.4))continue;\n    if(w54){ASHCHEST54.spawn(q54,w54,A);continue;}\n    ringFx(x,z,0xff3030,.2,1.2,.5);after(.4,()=>spawnEnemy(Z,pick(A.mobs),x,z,chance(.12)?1:0,{ev:1,aggro:1,aff:[\'hiz\']}));}');
 return s;
}
