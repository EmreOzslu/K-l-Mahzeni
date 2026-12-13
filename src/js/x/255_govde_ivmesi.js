/* 255 · Kalça, diz, gövde, omuz ve baş aynı darbeyi taşır.
   Oyun kökü sabit; hasar veya zaman yazılmaz. */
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
 const tucked=[[-1.04,.08,-.21],[.18,-.05,.21],[1.18,0,0],[.96,0,0]]
  .map(v=>new THREE.Quaternion().setFromEuler(new THREE.Euler(...v)));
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
  guard(r,w){
   if(!r.head||!r.chest||!r.hips||!r.legL||!r.legR||!r.kneeL||!r.kneeR||w<.001||SET.nf12||KOR182.reduce.matches)return;
   remember(r);
   const q=r.full268;q.flex=0;
   r.hips.position.y-=.044*w;
   r.hips.rotation.y+=.17*w;
   r.legL.rotation.z-=.22*w;r.legR.rotation.z+=.22*w;
   r.legL.rotation.x-=.41*w;r.kneeL.rotation.x+=.32*w;
   r.legR.rotation.x+=.08*w;r.kneeR.rotation.x+=.19*w;
  },
  clear(r){const s=r?.full268;if(!s?.on)return;s.on=false;
   for(let i=0;i<s.bones.length;i++)s.bones[i].quaternion.copy(s.rot[i]);
   r.hips.position.copy(s.hip);
  },
  apply(r,c,t,contact,step,motion,clip,special=false){
   const p=shape[c];
   if(!p||!r?.hips||!r.head||!r.chest||SET.nf12||KOR182.reduce.matches||P.hurt>0||P.rig!==r||r.vA||CHG10.on)return;
   remember(r);
   const [yaw,push,drop,shoulder,lean,front]=p,dir=side(clip,step);
   const t0=FLUID269.sample(t,contact),lead=FLUID269.hip(t0),
     upper=FLUID269.shoulder(t0),follow=FLUID269.step(t0),eyes=FLUID269.eyes(t0);
   const fin=step>=2?1:(step===1?.67:.73),amount=(special?.91:fin)*(1-.48*unit180((motion||0)/2.9));
   const melee=c==='sovalye'||c==='bekci'||c==='dansci'||c==='rahip'||c==='rahibe';
   const knight=c==='sovalye',finish=knight&&step>=2;
   const sweep=knight?(finish?1.8:1.55):melee?(step>=2?1.46:1.24):1;
   const turn=lead*yaw*dir*amount*sweep,shove=follow*push*front*amount,
     load=(FLUID269.press(t0)+(step>=2?.38:.09)*Math.max(0,1-Math.abs(t0)*3))*drop*amount,sway=(lead*.64+follow*.49)*lean*dir*amount;
   const U0=r.legL,U1=r.legR,K0=r.kneeL,K1=r.kneeR;
   // Sword IK still owns both palms. Shape the body that carries their shared path.
   const cut=knight&&!special&&DUEL279.owns();
   const settle=phase(t0,.06,.32)*(1-phase(t0,.39,1));
   const lift=finish?Math.sin(Math.PI*phase(t0,-.93,-.055)):0;
   const air=cut&&finish?ease180(lift):0;
   const planted=(!LOW||step>=2||melee)&&!P.leap&&!P.jump&&!P.roll&&!P.dashS&&(motion||0)<1.2&&U0&&U1&&K0?.parent===U0&&K1?.parent===U1;
   if(planted){
    r.hips.updateWorldMatrix(true,false);
    U0.updateWorldMatrix(false,false);U1.updateWorldMatrix(false,false);
    K0.updateWorldMatrix(false,false);K1.updateWorldMatrix(false,false);
    before[0].copy(ankle).applyMatrix4(K0.matrixWorld); before[1].copy(ankle).applyMatrix4(K1.matrixWorld);
    // The dancer's fast cross-step already opens the stance. Keep the
    // lower-body addition small there; the shoulders still carry the slash.
    const anchor=c==='dansci'?.36:1;
    // Open before contact, hold through the turn, then recover both ankle targets.
    if(melee&&!cut){
     const stance=phase(t0,-1,-.22)*(1-phase(t0,.27,1))*amount*anchor;
     const span=V[12].subVectors(before[0],before[1]);span.y=0;
     if(knight){
      // Aim the feet in the player's frame, independent of chest twist.
      const width=finish?.34:.29,depth=step===1?-.18:.22;
      span.set(-width,0,depth).applyMatrix4(r.yaw.matrixWorld);
      const back=V[11].set(width,0,-depth).applyMatrix4(r.yaw.matrixWorld);
      span.y=before[0].y;back.y=before[1].y;
      before[0].lerp(span,stance);before[1].lerp(back,stance);
      r.hips.position.y-=.054*stance;
     }else{
      span.setLength(stance*(step>=2?.155:.115));
      before[0].add(span);before[1].sub(span);
     }
     r.hips.position.y-=stance*(step>=2?.078:.048);
    }
    r.hips.position.x+=sway*anchor;r.hips.position.z+=shove*anchor;r.hips.position.y-=load*anchor;
    r.hips.rotation.y+=turn*(c==='dansci'?.46:1);r.hips.rotation.z+=sway*.62*anchor;
    r.hips.updateWorldMatrix(false,false);
    if(!cut){pin(U0,K0,before[0],-1);pin(U1,K1,before[1],1);}
   }
   // A rising pivot winds into the third cut. Move only the visual skeleton.
   if(knight){
    const wind=phase(t0,-1,-.44)*(1-phase(t0,-.44,.04));
    const drive=phase(t0,-.28,.09)*(1-phase(t0,.24,.95));
    if(cut){
     const coil=FLUID269.hip(t0),unwind=FLUID269.shoulder(t0);
     // Hip drive starts before the shoulders. Shift onto the leading boot
     // at contact, then let the trunk continue over the bent knee.
     r.hips.position.x+=dir*(.15*coil+.08*settle)*amount;
     r.hips.position.z+=(.11*drive-.09*wind+.09*settle)*amount;
     r.hips.position.y-=(.081*wind+(finish?.15:.103)*settle)*(1-air)*amount;
     r.hips.rotation.y+=dir*(drive*.24-wind*.30)*amount;
     r.hips.rotation.x+=(.19*drive-.13*wind+.12*settle)*amount;
     r.hips.rotation.z+=dir*(wind*.15-settle*.16)*amount;
     r.chest.rotation.x+=(.21*unwind+.15*settle)*amount;
     r.chest.rotation.y+=dir*(.27*unwind-.14*coil)*amount;
     r.chest.rotation.z+=dir*(wind*.22-drive*.22)*amount;
     r.head.rotation.x-=(.13*unwind+.095*settle)*amount;
     r.head.rotation.y-=dir*(.17*unwind-.07*coil)*amount;
     if(planted&&air<.999){
      // Step out in preparation; the target stays in the same actor-space
      // place from before the cut until recovery, independent of hip twist.
      const brace=phase(t0,-1,-.43)*(1-phase(t0,.39,1))*(1-air);
      const width=finish?.37:.33,depth=step===1?-.25:.28;
      const yaw=r.yaw.matrixWorld;
      const left=V[12].set(-width,0,depth).applyMatrix4(yaw);
      const right=V[11].set(width,0,-depth*.73).applyMatrix4(yaw);
      left.y=before[0].y;right.y=before[1].y;
      before[0].lerp(left,brace);before[1].lerp(right,brace);
      // Solve only after all pelvis transforms. No later knee writes in
      // grounded cuts: pre-solving made the final ankles skate.
      r.hips.updateWorldMatrix(false,false);
      pin(U0,K0,before[0],-1);pin(U1,K1,before[1],1);
     }
     if(air>0&&U0&&U1&&K0&&K1){
      U0.quaternion.slerp(tucked[0],air);U1.quaternion.slerp(tucked[1],air);
      K0.quaternion.slerp(tucked[2],air);K1.quaternion.slerp(tucked[3],air);
     }
    }else{
     r.hips.position.y+=lift*.24;
     r.hips.position.z+=(drive*.18-wind*.085)*amount;
     r.hips.rotation.z+=dir*(wind*.16-drive*.14)*amount;
     r.chest.rotation.z+=dir*(wind*.24-drive*.19)*amount;
    }
    if(!cut&&finish&&U0&&U1&&K1){
     U1.rotation.x+=lift*.85;K1.rotation.x+=lift*.71;
     U0.rotation.x-=lift*.46;
    }
   }
   // Continue the lower body's stride while the upper body completes
   // the cut. Each class braces and releases on its own contact clock.
   const coil=phase(t0,-1,-.42)*(1-phase(t0,-.42,.04));
   const release=phase(t0,-.19,.14)*(1-phase(t0,.22,.94));
   const snap=(release-coil)*dir*amount;
   if(!planted&&melee){
    r.hips.rotation.y+=turn*.42;
    r.hips.rotation.z+=snap*.094;
   }
   if(c==='dansci'){
    r.hips.rotation.y+=snap*.26;
   }else if(c==='bekci'||c==='rahip'){
    r.hips.position.y-=release*.045*amount;
   }else if(c==='rahibe'){
    r.hips.position.z+=amount*(release*.135-coil*.084);
   }else if(!melee){
    const bow=c==='avci'||c==='arbalet';
    r.hips.rotation.y+=snap*(bow?.075:.125);
    r.hips.position.y+=amount*(bow?-.032:.048)*coil;
   }
   // Upper body sails through instead of stopping at the hip's peak.
   const chestYaw=shoulder*dir*amount*upper*sweep,dx=(upper*.16+follow*.10)*amount*front*sweep;
   r.chest.rotation.y+=chestYaw+(planted?.18:.55)*turn;
   r.chest.rotation.x+=dx;
   r.chest.rotation.z+=sway*.83*sweep;
   r.head.rotation.x-=dx*.67-eyes*.08*amount*front;
   r.head.rotation.y-=chestYaw*.50+turn*.38-eyes*.16*dir*amount;
   r.head.rotation.z-=sway*.76;
   // GLB spine distributes a small follow-through across separate vertebrae.
   // Foot and weapon IK run after this layer; no attachment is reparented.
   const q=r.full268;q.flex=amount;
   q.fx=dx*.26+(cut?(.21*upper+.15*settle)*amount:0);
   q.fy=(upper-lead*.62)*(cut?.25:.162)*amount*dir;q.fz=sway*(cut?.71:.38);
  }
 };
})();
