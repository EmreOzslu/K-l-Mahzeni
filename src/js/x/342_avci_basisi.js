/* Hızlı Ok: sabit atışta açık, çapraz iki basış ve alçalan kalça.
   Yalnız çizilen GLB; koşu, yön kontrolü ve gerçek atış zamanına dokunmaz. */
const BRACE342={
 weight(t,c,speed,turn){
  if(!(t>0&&t<1))return 0;
  return ease180(t/Math.max(.055,c*.78))*(1-ease180(((t-c)/Math.max(.07,1-c)-.22)/.64))*
   (1-ease180((speed-.18)/.58))*(1-ease180((Math.abs(turn)-.10)/.39));
 },
 apply(r,K,p){
  if(!BOW341.ok(r,p)||!CLS17.on||!enabled173()||CHG10.on)return;
  const yaw=r.yaw.rotation.y,t=TEMAS272.phase(p)/p.actDur,c=impact180(p);
  const w=this.weight(t,c,p.moving||0,angDiff(p.face,yaw));
  if(w<.004)return;
  let S=K.brace342;
  if(!S){
   const legs=['l','r'].map(n=>leg180(K,n));
   if(legs.some(l=>!l))return;
   const soles=legs.map(l=>K.sole.find(o=>o.f===l.f));
   if(soles.some(o=>!o))return;
   const shoes=legs.map(l=>K.bones.find(o=>o.b===l.f)?.qa);
   if(shoes.some(q=>!q))return;
   S=K.brace342={legs,soles,shoes,feet:legs.map(()=>new THREE.Vector3()),toe:legs.map(()=>new THREE.Vector3()),
    shoe:new THREE.Quaternion(),flat:new THREE.Quaternion(),up:new THREE.Vector3(0,1,0),scale:new THREE.Vector3(),
    goal:new THREE.Vector3(),pole:new THREE.Vector3(),hip:new THREE.Vector3(),shift:new THREE.Vector3(),origin:new THREE.Vector3(),inv:new THREE.Matrix4()};
  }
  for(let i=0;i<2;i++){
   const l=S.legs[i],m=S.soles[i];
   readPos180(l.f,S.feet[i],l.direct);
   S.toe[i].copy(m.fl).applyMatrix4(m.f.matrixWorld);
  }
  const ground=r.root.position.y+.026,dx=Math.sin(yaw),dz=Math.cos(yaw);
  // Lower under the draw instead of straightening the knees to reach the wider stance.
  const u=ease180(t/Math.max(.04,c)),follow=ease180((t-c)/Math.max(.08,(1-c)*.24));
  const load=.038-.091*u+.078*follow,side=-.022+.064*u-.032*follow;
  const h=readPos180(S.legs[0].u,S.hip,S.legs[0].direct);
  h.add(readPos180(S.legs[1].u,S.origin,S.legs[1].direct)).multiplyScalar(.5);
  const drop=Math.max(-.16,Math.min(-.02,ground+1.176-.012*u+.020*follow-h.y));
  const shiftX=Math.max(-.29,Math.min(.29,p.x+dx*load+dz*side-h.x));
  const shiftZ=Math.max(-.29,Math.min(.29,p.z+dz*load-dx*side-h.z));
  S.inv.copy(K.s.parent.matrixWorld).invert();
  S.shift.set(shiftX*w,drop*w,shiftZ*w).applyMatrix4(S.inv).
   sub(S.origin.setFromMatrixPosition(S.inv));
  K.s.position.add(S.shift);
  K.s.updateMatrixWorld(true);
  for(let i=0;i<2;i++){
   const a=S.feet[i],sign=i===0?1:-1,stagger=sign*.151,spread=sign*.234;
   const x=p.x+dz*spread+dx*stagger,z=p.z-dx*spread+dz*stagger;
   // A brief heel release during placement avoids two soles sweeping across the floor.
   // Once tension reaches the draw, both soles hold their targets through release.
   const progress=ease180((t/Math.max(.04,c)-(i===0?.06:0))/(i===0?.68:.71));
   const arc=.049*4*progress*(1-progress),L=S.legs[i];
   // Recover the flat boot from the model's rest orientation, then splay it with the knee.
   L.f.matrixWorld.decompose(S.origin,S.shoe,S.scale);
   S.flat.setFromAxisAngle(S.up,yaw+sign*(i===0?.15:.27)).multiply(S.shoes[i]);
   S.shoe.slerp(S.flat,w*(1-arc*9));
   const soleY=S.shift.copy(S.soles[i].fl).multiply(S.scale).applyQuaternion(S.shoe).y;
   const y=S.toe[i].y+(ground-S.toe[i].y)*w-soleY;
   S.goal.set(a.x+(x-a.x)*w,y+arc*w,a.z+(z-a.z)*w);
   const kx=dx+sign*dz*.34,kz=dz-sign*dx*.34;
   // Let the knees face diagonally out with the stance rather than collapsing inward.
   // During the step and recovery fade back to the unmodified animation's knee plane.
   const rawK=readPos180(L.l,S.pole,L.direct),rawH=readPos180(L.u,S.origin,L.direct);
   rawK.sub(rawH).normalize().multiplyScalar(1-w).addScaledVector(S.shift.set(kx,0,kz),w*.59);
   solveLeg180(L,S.goal,1,.69,rawK,S.shoe);
  }
 }
};
{const stance342=applyStance180;applyStance180=function(r,K,p=P){
 const v=stance342.apply(this,arguments);
 if(r&&K?.s&&p?.cls==='avci')BRACE342.apply(r,K,p);
 return v;
};}
