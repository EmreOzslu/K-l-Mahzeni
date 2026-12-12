/* 285 · Scene readability. Lower only stone between the camera and a readable
   combatant, never its map/collision cell. No new draw calls or materials. */
const STAGE285=(()=>{
 const zoneIndex=new WeakMap(),tmp=new THREE.Matrix4(),baseBox=new THREE.Box3(),
   ray=new THREE.Ray(),head=new THREE.Vector3(),intersection=new THREE.Vector3(),
   target=new Set(),active=new Set(),dirty=new Set();
 let zone=null,scan=0,fade=0,engaged=false,lock=null,extra=null;
 const eligible=z=>z&&(z.kind==='dungeon'||z.kind==='map')&&!z.world&&!z.kk134&&z.grid;
 function index(z){
  const found=zoneIndex.get(z);if(found)return found;
  const walls=new Map(),amb=[];
  for(const im of z.group.children){
   if(im.userData.stageHaze285)amb.push({im,op:im.material.opacity,k:im.userData.stageHaze285==='mist'?.36:.59});
   if(!im.isInstancedMesh||!im.userData.stageWall285)continue;
   if(!im.geometry.boundingBox)im.geometry.computeBoundingBox();
   for(let j=0;j<im.count;j++){
    im.getMatrixAt(j,tmp);const e=tmp.elements,x=Math.floor(e[12]),y=Math.floor(e[14]);
    if(x<0||y<0||x>=z.W||y>=z.H||e[13]<-.5||z.grid[y*z.W+x]!==1)continue;
    baseBox.copy(im.geometry.boundingBox).applyMatrix4(tmp);
    if(baseBox.max.y<.3)continue;
    const k=y*z.W+x,item=walls.get(k)||{body:null,cap:null,weight:0};
    const v={im,j,mat:tmp.clone(),box:baseBox.clone()};
    if(im.userData.stageWall285===1)item.body=v;else item.cap=v;
    walls.set(k,item);
   }
  }
  const r={walls,amb};zoneIndex.set(z,r);return r;
 }
 // Anchor the visible stone stub to the original lowest point. A cap travels with
 // its body; the rock/cap share the existing instancing, index and material.
 function edit(v,bottom,f){
  if(!v?.im.parent)return;
  tmp.copy(v.mat);
  if(f!==1){const e=tmp.elements;e[1]*=f;e[5]*=f;e[9]*=f;e[13]=bottom+(e[13]-bottom)*f;}
  v.im.setMatrixAt(v.j,tmp);dirty.add(v.im);
 }
 function write(q,f){const v=q.body;if(!v)return;edit(v,v.box.min.y,f);edit(q.cap,v.box.min.y,f);}
 function flush(){for(const im of dirty)im.instanceMatrix.needsUpdate=true;dirty.clear();}
 function reset(){
  for(const q of active){write(q,1);q.weight=0;}
  active.clear();target.clear();flush();
  if(zone){const a=zoneIndex.get(zone)?.amb;if(a)for(const b of a)b.im.material.opacity=b.op;}
  zone=null;engaged=false;lock=extra=null;scan=0;fade=0;
 }
 function assess(z){
  lock=extra=null;let best=6.25;
  const explicit=INP.lockE;
  engaged=false;
  for(const e of z.enemies){
   if(e.dead||e.ally||!e.rig?.root?.visible)continue;
   const dx=e.x-P.x,dz=e.z-P.z,r2=dx*dx+dz*dz;
   if(r2>121)continue;
   if(e.aggro||e.act||e===explicit)engaged=true;
   if(e.boss&&(e.aggro||e===explicit))lock=e;
   else if(r2<64&&e===explicit)lock=e;
   else if(r2<best&&e.act){extra=e;best=r2;}
  }
 }
 function occlusion(z,d,x,y,w){
  head.set(x,y,w);ray.origin.copy(camera.position);
  ray.direction.subVectors(head,ray.origin);const len=ray.direction.length();
  if(len<.1)return;ray.direction.multiplyScalar(1/len);
  const cx=Math.floor(x),cy=Math.floor(w),r=4;
  for(let j=Math.max(0,cy-r);j<=Math.min(z.H-1,cy+r);j++)
   for(let i=Math.max(0,cx-r);i<=Math.min(z.W-1,cx+r);i++){
    const q=d.walls.get(j*z.W+i),v=q?.body;if(!v||!v.im.parent||target.has(q))continue;
    if(!ray.intersectBox(v.box,intersection)&&(!q.cap||!ray.intersectBox(q.cap.box,intersection)))continue;
    if(ray.origin.distanceToSquared(intersection)<(len-.12)**2&&target.size<(LOW?10:18))target.add(q);
   }
 }
 function update(z,dt){
  if(MODE!=='play'||!P?.rig||P.dead||!eligible(z)){if(zone)reset();return;}
  if(zone!==z){reset();zone=z;}
  const d=index(z),calm=KOR182.reduce.matches||SET.nf12;
  if((scan-=dt)<=0){
   assess(z);target.clear();scan=.045;
   const py=gY10(P.x,P.z,z)+(P.riding?.98:.38);
   occlusion(z,d,P.x,py,P.z);
   if(lock&&!lock.dead)occlusion(z,d,lock.x,gY10(lock.x,lock.z,z)+(lock.boss?.95:.45),lock.z);
   if(!LOW&&extra&&extra!==lock&&!extra.dead)occlusion(z,d,extra.x,gY10(extra.x,extra.z,z)+.45,extra.z);
  }
  for(const q of target)active.add(q);
  for(const q of active){
   const w=target.has(q)?1:0,next=calm?w:q.weight+(w-q.weight)*Math.min(1,(w?19:12)*dt);
   const v=Math.abs(w-next)<.013?w:next;
   if(v!==q.weight){q.weight=v;write(q,1-.76*v);}
   if(!v&&!w)active.delete(q);
  }
  flush();
  const blend=fade+((engaged?1:0)-fade)*Math.min(1,dt*(engaged?6:2.4));
  if(Math.abs(blend-fade)>.001){fade=blend;for(const q of d.amb)q.im.material.opacity=q.op*(1-(1-q.k)*fade);}
 }
 let at,bad;
 const renderStage=render;
 render=function(){
  const now=performance.now(),dt=at==null?1/60:clamp((now-at)/1000,.002,.05);at=now;
  if(Z!==bad)try{update(Z,dt);}catch(e){bad=Z;reset();console.warn('sahne285',e);}
  return renderStage.apply(this,arguments);
 };
 return {update,reset};
})();
