/* 255 · Kalça, diz, gövde, omuz ve baş aynı darbeyi taşır.
   Mevcut ayak izi / gameplay kökü sabit; hasar veya zaman yazılmaz. */
const FULL268=(()=>{
 // Yaw (kalça), ileri yığılma, basış basıncı, omuz sargısı, yana yük, aktarma ekseni.
 const shape={
  sovalye:[.37,.094,.064,.36,.065,1],
  bekci:[.40,.082,.079,.41,.079,1],
  dansci:[.34,.062,.054,.43,.077,1],
  rahibe:[.18,.123,.069,.26,.047,1],
  avci:[.17,.050,.037,.25,.039,-1],
  arbalet:[.13,.071,.045,.28,.045,-1],
  cadi:[.22,.066,.038,.33,.059,1],
  rahip:[.32,.070,.060,.43,.065,1]
 };
 const V=Array.from({length:13},()=>new THREE.Vector3()),
  before=[new THREE.Vector3(),new THREE.Vector3()],direction=new Map(),turn=new THREE.Quaternion(),
  inv=new THREE.Matrix4(),ankle=new THREE.Vector3(0,-.279,.030);
 function pos(v,o){return v.setFromMatrixPosition(o.matrixWorld);}
 function tilt(o,from,to){
  inv.copy(o.parent.matrixWorld).invert();
  if(from.lengthSq()<.00001||to.lengthSq()<.00001)return;
  o.quaternion.premultiply(turn.setFromUnitVectors(from.transformDirection(inv),to.transformDirection(inv))).normalize();
  o.updateWorldMatrix(false,false);
 }
 function pin(leg,knee,goal,side){
  leg.updateWorldMatrix(false,false);knee.updateWorldMatrix(false,false);
  const H=pos(V[0],leg),K=pos(V[1],knee),F=V[2].copy(ankle).applyMatrix4(knee.matrixWorld);
  const A=H.distanceTo(K),B=K.distanceTo(F),axis=V[3].subVectors(goal,H),d=axis.length();
  if(!(A>.11&&B>.10&&d>.05))return;
  axis.multiplyScalar(1/d);
  const length=clamp(d,Math.abs(A-B)+.009,A+B-.005),a=(A*A-B*B+length*length)/(2*length);
  const pole=V[4].subVectors(K,H);
  pole.addScaledVector(axis,-pole.dot(axis));
  if(pole.lengthSq()<.00030){
   pole.set(side*.12,0,1).transformDirection(leg.parent.parent.matrixWorld);
   pole.addScaledVector(axis,-pole.dot(axis));
  }
  const bend=pole.setLength(Math.sqrt(Math.max(0,A*A-a*a))).addScaledVector(axis,a);
  tilt(leg,V[5].subVectors(K,H),V[6].copy(bend));
  knee.updateWorldMatrix(false,false);
  pos(K,knee);F.copy(ankle).applyMatrix4(knee.matrixWorld);
  tilt(knee,V[5].subVectors(F,K),V[6].copy(axis).multiplyScalar(length).add(H).sub(K));
 }
 function phase(t,a,b){return ease180((t-a)/(b-a));}
 function side(clip,step){
  let d=direction.get(clip);if(d===undefined){
   let torque=0;for(const k of ANIMS[clip]||[]){const y=k[1]?.chY||0;if(k[0]>.09&&k[0]<.345&&Math.abs(torque)<Math.abs(y))torque=y;}
   d=Math.abs(torque)>.045?-Math.sign(torque):0;direction.set(clip,d);
  }
  return d||(step===1?1:-1);
 }
 function remember(r){
  let s=r.full268;
  if(!s){const bones=[r.hips,r.chest,r.head,r.legL,r.legR,r.kneeL,r.kneeR].filter(Boolean);
   s=r.full268={bones,rot:bones.map(b=>b.quaternion.clone()),hip:r.hips.position.clone(),on:false};}
  for(let i=0;i<s.bones.length;i++)s.rot[i].copy(s.bones[i].quaternion);
  s.hip.copy(r.hips.position);s.on=true;
 }
 return {
  clear(r){const s=r?.full268;if(!s?.on)return;s.on=false;
   for(let i=0;i<s.bones.length;i++)s.bones[i].quaternion.copy(s.rot[i]);
   r.hips.position.copy(s.hip);
  },
  apply(r,c,t,contact,step,motion,clip,special=false){
   const p=shape[c];
   if(!p||!r?.hips||!r.head||!r.chest||SET.nf12||KOR182.reduce.matches||P.hurt>0||P.rig!==r||r.vA||CHG10.on)return;
   remember(r);
   const [yaw,push,drop,shoulder,lean,front]=p,dir=side(clip,step);
   const inAttack=unit180(t/Math.max(.05,contact)),outAttack=unit180((t-contact)/Math.max(.08,1-contact));
   const prep=t<contact?phase(inAttack,.04,.74)*(1-phase(inAttack,.89,1)) : 0;
   const snap=t<contact?phase(inAttack,.67,1):1-phase(outAttack,.025,.58);
   const brake=t>contact?phase(outAttack,.10,.39)*(1-phase(outAttack,.52,.97)):0;
   const fin=step>=2?1:(step===1?.67:.73),amount=(special?.91:fin)*(1-.48*unit180((motion||0)/2.9));
   // Mismatch between hips and shoulders winds up; aligned follow-through
   // carries the strike. Bows and crossbows recoil along their own axis.
   const turn=(-.72*prep+.94*snap+.33*brake)*yaw*dir*amount;
   const shove=(-.52*prep+.76*snap+.38*brake)*push*front*amount;
   const load=(.55*prep+.30*snap+.53*brake)*drop*amount;
   const sway=(-.70*prep+.78*snap+.22*brake)*lean*dir*amount;
   const U0=r.legL,U1=r.legR,K0=r.kneeL,K1=r.kneeR;
   const planted=!LOW&&(motion||0)<1.2&&U0&&U1&&K0?.parent===U0&&K1?.parent===U1;
   if(planted){
    r.hips.updateWorldMatrix(true,false);
    U0.updateWorldMatrix(false,false);U1.updateWorldMatrix(false,false);
    K0.updateWorldMatrix(false,false);K1.updateWorldMatrix(false,false);
    before[0].copy(ankle).applyMatrix4(K0.matrixWorld); before[1].copy(ankle).applyMatrix4(K1.matrixWorld);
    // The dancer's fast cross-step already opens the stance. Keep the
    // lower-body addition small there; the shoulders still carry the slash.
    const anchor=c==='dansci'?.36:1;
    r.hips.position.x+=sway*anchor;r.hips.position.z+=shove*anchor;r.hips.position.y-=load*anchor;
    r.hips.rotation.y+=turn*(c==='dansci'?.46:1);r.hips.rotation.z+=sway*.62*anchor;
    r.hips.updateWorldMatrix(false,false);
    pin(U0,K0,before[0],-1);pin(U1,K1,before[1],1);
   }
   // Light footprint on fallback graphics: no extra leg solve, comparable silhouette.
   const compensation=planted?.49:.86;
   r.chest.rotation.y+=compensation*turn+shoulder*dir*amount*(.45*snap-.40*prep-.11*brake);
   const pitch=(.23*snap+.13*brake-.14*prep)*amount*front;
   r.chest.rotation.x+=pitch;r.head.rotation.x-=pitch*.64;
   r.chest.rotation.z+=sway*1.15;
   r.head.rotation.y-=turn*.31;r.head.rotation.z-=sway*.72;
  }
 };
})();
