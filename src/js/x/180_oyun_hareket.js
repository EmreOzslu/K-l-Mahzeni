/* 180 · Oyun hareketi: temas fazı ve ayak tutuşu sadece yerel oyuncunun görsel modelinde.
   Konum, ivme, animasyon olayı, yetenek maliyeti, hasar ve tutuş kancaları değişmez. */
const MOTION180={
 // adım desteği, düzeltme payı, gövde salınımı, vuruş hazırlığı (görsel)
 // Gölge Avcısı: yük öne, bakış ufukta. Kalça ve tutuşa ayrı ofset yok.
 scout:{spine_01:.065,spine_02:.078,spine_03:.062,neck_01:-.089,head:-.092},
 profile:{sovalye:[1,.26,.80,1],bekci:[1,.27,.78,1.06],cadi:[.82,.17,.70,.67],rahip:[.89,.18,.74,.84],
  avci:[.92,.24,.83,.80],arbalet:[1,.21,.62,.64],rahibe:[.86,.19,.75,.86],dansci:[.87,.25,.94,.83]},
 axes:['spine_01','spine_02','spine_03','neck_01','head'],
 v:Array.from({length:11},()=>new THREE.Vector3()),q:Array.from({length:9},()=>new THREE.Quaternion()),
 wPos:new THREE.Vector3(),wScale:new THREE.Vector3(),prepAxis:new THREE.Vector3(.90,.40,0).normalize()
};
function unit180(v){return Math.min(1,Math.max(0,v));}
function ease180(v){const t=unit180(v);return t*t*(3-2*t);}
function gate180(p,r){
 return MODE==='play'&&!LOW&&p&&p.rig===r&&enabled173()&&SET.motion180!==false&&
 !p.dead&&!p.riding&&!p.jump&&!p.leap&&!p.whirl&&!(p.roll>0)&&!p.dashS&&!(p.ail?.frozen>0)&&!r.roll10;
}
function leg180(K,s){
 const B=n=>K.bones.find(x=>x.n===n+'_'+s)?.b;
 const u=B('thigh'),l=B('calf'),f=B('foot');
 if(!u||!l||!f||!u.parent||!l.parent||!f.parent)return null;
 return {u,l,f,direct:l.parent===u&&f.parent===l,raw:new THREE.Vector3(),anchor:new THREE.Vector3(),rel:new THREE.Vector3(),lag:0,weight:0};
}
function state180(r,K,p){
 if(K.motion180)return K.motion180;
 return K.motion180={legs:[leg180(K,'l'),leg180(K,'r')],phaseBones:K.bones.filter(b=>MOTION180.axes.includes(b.n)).map(b=>({b,pose:new THREE.Quaternion()})),
  ax:p.x,az:p.z,stamp:-1,footStamp:-1,oldZone:null,hasFoot:false,age:0,side:-1,poll:true,
  clip:null,speed:0,watch:0,attack:'',attackStamp:null,dt:1/60,profile:MOTION180.profile[p.cls]||MOTION180.profile.sovalye};
}
function reset180(S){
 if(!S||S.poll)return;S.poll=true;S.hasFoot=false;S.footStamp=-1;S.side=-1;S.age=0;S.speed=0;S.watch=0;S.clip=null;S.attackStamp=null;
 for(const L of S.legs)if(L){L.weight=0;L.lag=0;}
 for(const b of S.phaseBones)b.pose.identity();
}
function attack180(p){
 const sk=p.actSk;if(!p.act||!Number.isFinite(p.actDur)||p.actDur<.05||p.actT<0||p.actT>=p.actDur||!sk)return null;
 if(p.act==='rollstrike')return null;
 const tags=sk.tags||[],a=sk.a,strike=tags.includes('attack');
 if(!strike&&!tags.includes('spell'))return null;
 const light=(p.load&&p.load[0]&&SKILLS[p.load[0]]===sk)||/^combo[123]$/.test(p.act);
 if(yarma17(p))return p.combo===2?'light_c':p.combo===1?'light_b':'light_a';
 const ix=p.combo||p.pc||0;
 return light?(ix===2?'light_b':ix===3?'light_c':'light_a'):'heavy';
}
function impact180(p){
 if(!p.actSk||!p.actDur)return .32;
 if(p.actContactStamp07===p.actStamp&&Number.isFinite(p.actContact07)&&p.actContact07>0)
  return Math.min(.90,Math.max(.04,p.actContact07/p.actDur));
 // The existing queue is read, never changed. If it already fired, mirror the visual cue.
 if(p.pend&&Number.isFinite(p.pend.t))return Math.min(.65,Math.max(.04,(p.actT+Math.max(0,p.pend.t))/p.actDur));
 const sk=p.actSk,a=sk.a;
 if(['arc','line','cone','circle'].includes(a)&&(sk.tags||[]).includes('attack'))return Math.min(.17/p.actDur,.32);
 if(a==='proj'||a==='chain')return Math.min(.1/p.actDur,.27);
 return .18;
}
function remap180(t,impact,accent){
 if(t<impact)return (t/Math.max(.04,impact))*accent;
 return accent+(1-accent)*(t-impact)/Math.max(.05,1-impact);
}
function layer180(dest,clip,bone,phase){
 const h=HAREKET173,d=clip&&delta173(clip,bone,unit180(phase),h);
 return d?dest.copy(d):dest.identity();
}
function cap180(q,max){
 const a=2*Math.acos(Math.min(1,Math.abs(q.w)));return a>max?q.slerp(MOTION180.q[8].identity(),1-max/a):q;
}
function applyBody180(r,K,p=P,stamp=last){
 if(!gate180(p,r)){reset180(K.motion180);return false;}
 const S=state180(r,K,p);
 const bank=K.bankCls173===p.cls?K.bank173:(K.bankCls173=p.cls,K.bank173=bank173(p.cls));
 if(S.stamp!==stamp){
  S.dt=S.stamp<0?1/60:Math.max(.004,Math.min(.06,(stamp-S.stamp)*.001));
  S.stamp=stamp;S.poll=false;
  const sp=unit180((p.moving||0)/3.5);
  S.speed+=(sp-S.speed)*(1-Math.exp(-S.dt*(sp>S.speed?16:11)));
  const move=ease180((S.speed-.045)/.30),jog=ease180((S.speed-.40)/.50);
  const ph=(((r.ph||0)/(2*Math.PI))%1+1)%1,breath=bank?.data?.klip.idle;
  const idle=(stamp*.001/(breath?.sn||2.7))%1,clips=bank?.data?.klip;
  const key=attack180(p),a=key&&clips?.[key],t=key?unit180(TEMAS272.phase(p)/p.actDur):0;
  if(key&&(S.attackStamp!==p.actStamp||S.attack!==p.act)){
   S.attackStamp=p.actStamp;S.attack=p.act;S.contact=impact180(p);
  }
  if(key&&yarma17(p))S.contact=CH17.contact;
  const cue=a&&a.vurgu>0&&a.vurgu<a.sn?a.vurgu/a.sn:.48;
  const phase=key?remap180(t,S.contact||.32,cue):0;
  const attackWeight=key?ease180(t/.095)*(1-ease180((t-.75)/.25)):0;
  const scout=p.cls==='avci'&&r.wm10==='bow'&&CLS17.on;
  if(scout){
   const rest=!p.act&&!r.vA&&sp<.01&&!(p.hurt>0)&&Math.abs(angDiff(p.face,r.yaw.rotation.y))<.04;
   S.watch+=((rest?1:0)-S.watch)*(1-Math.exp(-S.dt*(rest?5:20)));
  }else S.watch=0;
  const Q=MOTION180.q;
  for(const x of S.phaseBones){
   const n=x.b.n;
   layer180(Q[0],clips?.idle,n,idle);
   layer180(Q[1],clips?.walk,n,ph).slerp(layer180(Q[2],clips?.run,n,ph),jog);
   Q[0].slerp(Q[1],move);
   // Advance the authored accent to the current attack's real fire/release point.
   const w=S.profile[2]*(n==='head'?.82:1);
   Q[0].slerp(Q[3].identity(),1-.53*w);
   if(S.watch>.001&&!p.act&&!r.vA){
    const half=MOTION180.scout[n]*S.watch*.5;
    Q[0].multiply(Q[6].set(Math.sin(half),0,0,Math.cos(half)));
   }
   if(key){
    layer180(Q[4],a,n,phase);
    if(n==='spine_02'||n==='spine_03'){
     const prep=ease180(t/Math.max(.04,S.contact||.32))*(1-ease180((t-(S.contact||.32))/.34));
     const follow=ease180((t-(S.contact||.32))/.18)*(1-ease180((t-.64)/.36));
     const yaw=(follow-prep*.80)*.075*S.profile[3];
     const pitch=(follow*.85-prep*.30)*.061*S.profile[3];
     // Bone-local rotation. Arm/hand and weapon rigs remain in their original animation.
     Q[6].setFromAxisAngle(MOTION180.prepAxis,pitch+yaw*.28);
     Q[4].multiply(Q[6]);
    }
    Q[0].slerp(Q[4],attackWeight*.61*S.profile[3]);
   }
   cap180(Q[0],n==='head'||n==='neck_01'?.118:.151);
   x.pose.slerp(Q[0],1-Math.exp(-S.dt*(key?32:20)));
  }
  S.clip=key||(move<.25?'idle':jog>.40?'run':'walk');
  if(HAREKET173.debug){HAREKET173.debug.last=S.clip;HAREKET173.debug.frames++;}
  if(MOTION180.debug){MOTION180.debug.clip=S.clip;MOTION180.debug.phase=phase;MOTION180.debug.contact=S.contact||0;MOTION180.debug.body++;}
 }
 if(!bank?.data)return false;
 for(const x of S.phaseBones)x.b.b.quaternion.multiply(x.pose);
 FLUID269.spine(K.bones,r.full268);
 return true;
}
/* 2-bone IK: solve length-constrained ankle target, keeping the existing knee bend
   and shoe orientation. No animation matrices or skeletons are allocated per frame. */
function readPos180(o,v,direct){return direct?v.setFromMatrixPosition(o.matrixWorld):o.getWorldPosition(v);}
function readQuat180(o,q,direct){
 if(!direct)return o.getWorldQuaternion(q);
 o.matrixWorld.decompose(MOTION180.wPos,q,MOTION180.wScale);return q;
}
function solveLeg180(L,T,weight,reachCap,pole=null,shoe=null){
 const V=MOTION180.v,Q=MOTION180.q,direct=L.direct;
 const h=readPos180(L.u,V[0],direct),m=readPos180(L.l,V[1],direct),f=readPos180(L.f,V[2],direct);
 const target=V[3].set(T.x-f.x,pole?T.y-f.y:0,T.z-f.z);
 const err=target.length();
 if(!Number.isFinite(err)||err<.002||err>(pole?.86:.53))return 0;
 target.multiplyScalar(Math.min(weight,reachCap/err)).add(f);
 const a=m.distanceTo(h),b=f.distanceTo(m);
 if(!(a>.10&&b>.10&&a<2.4&&b<2.4))return 0;
 const axis=V[4].subVectors(target,h),actual=axis.length();
 if(actual<.05)return 0;
 axis.multiplyScalar(1/actual);
 const d=Math.max(Math.abs(a-b)+.012,Math.min(a+b-.015,actual));
 const proj=(a*a-b*b+d*d)/(2*d),bend=Math.sqrt(Math.max(0,a*a-proj*proj));
 const knee=V[5];
 if(pole)knee.copy(pole);else knee.subVectors(m,h);
 knee.addScaledVector(axis,-knee.dot(axis));
 if(knee.lengthSq()<.00004)return 0;
 knee.normalize().multiplyScalar(bend).addScaledVector(axis,proj).add(h);
 target.copy(axis).multiplyScalar(d).add(h);
 // Reject near-inverted pins (outlying skeletons and equipment remain original).
 const old=V[6].subVectors(m,h).normalize(),next=V[7].subVectors(knee,h).normalize();
 if(old.dot(next)<(pole?.62:.86))return 0;
 if(shoe)Q[0].copy(shoe);else readQuat180(L.f,Q[0],direct);
 readQuat180(L.u,Q[1],direct);readQuat180(L.u.parent,Q[2],direct).invert();
 Q[3].setFromUnitVectors(old,next);L.u.quaternion.copy(Q[2]).multiply(Q[3]).multiply(Q[1]);
 // The direct skeleton uses the already propagated GLB pose and only updates this chain.
 // Keep Three's recursive path when a future rig inserts helpers between these bones.
 L.u.updateWorldMatrix(false,!direct);
 if(direct){L.l.updateWorldMatrix(false,false);L.f.updateWorldMatrix(false,false);}
 readPos180(L.l,m,direct);readPos180(L.f,f,direct);
 old.subVectors(f,m).normalize();next.subVectors(target,m).normalize();
 Q[3].setFromUnitVectors(old,next);readQuat180(L.l,Q[1],direct);readQuat180(L.l.parent,Q[2],direct).invert();
 L.l.quaternion.copy(Q[2]).multiply(Q[3]).multiply(Q[1]);
 L.l.updateWorldMatrix(false,!direct);
 readQuat180(L.f.parent,Q[2],direct).invert();L.f.quaternion.copy(Q[2]).multiply(Q[0]);L.f.updateWorldMatrix(false,true);
 return err;
}
function applyStance180(r,K,p=P,stamp=last){
 const S=K.motion180;if(!S)return;
 if(!gate180(p,r)){reset180(S);return;}
 // Attacks and movement abilities keep their original footwork and input response.
 if(!S.legs[0]||!S.legs[1]||p.act||!(p.moving>.24)){
  if(S.hasFoot){S.hasFoot=false;S.side=-1;for(const L of S.legs)if(L)L.weight=0;}
  return;
 }
 if(S.footStamp!==stamp){
  const dt=S.dt,dx=p.x-S.ax,dz=p.z-S.az,dist=Math.hypot(dx,dz),zone=typeof Z==='undefined'?null:Z;
  S.ax=p.x;S.az=p.z;S.footStamp=stamp;
  if(!Number.isFinite(dist)||dist>.86||dist<.0014||S.oldZone!==zone){S.oldZone=zone;S.hasFoot=false;S.side=-1;for(const L of S.legs)L.weight=0;return;}
  const vx=dx/dist,vz=dz/dist,turn=S.hasFoot?S.vx*vx+S.vz*vz:1;S.vx=vx;S.vz=vz;
  const legs=S.legs;
  for(const l of legs)readPos180(l.f,l.raw,l.direct);
  const low=Math.min(legs[0].raw.y,legs[1].raw.y);
  for(const l of legs){
   const x=l.raw.x-p.x,z=l.raw.z-p.z;
   const slip=S.hasFoot?((x-l.rel.x)*vx+(z-l.rel.z)*vz)/dt:0;
   l.lag+=((Math.max(-8,Math.min(8,slip)))-l.lag)*(1-Math.exp(-dt*21));
   l.rel.set(x,l.raw.y,z);l.score=-l.lag-(l.raw.y-low)*12.5;
  }
  if(!S.hasFoot||turn<.36){
   S.hasFoot=true;S.side=-1;S.age=0;for(const L of legs){L.weight=0;L.lag=0;}return;
  }
  let choice=legs[0].score>=legs[1].score?0:1;
  if(S.side>=0){
   const old=legs[S.side],other=legs[1-S.side];
   S.age+=dt;
   if(S.age<.094||(S.age<.27&&old.raw.y-low<.083&&old.score>.04&&other.score-old.score<.64))choice=S.side;
   else if(S.age>.36&&old.score<.08){S.side=-1;}
  }
  if(legs[choice].raw.y-low>.13||legs[choice].score<.10)choice=-1;
  if(choice!==S.side){
   S.side=choice;S.age=0;
   if(choice>=0){const l=legs[choice];l.anchor.copy(l.raw);l.weight=0;}
  }
  for(let i=0;i<2;i++){
   const l=legs[i],on=i===S.side,goal=on?S.profile[0]:0;
   l.weight+=(goal-l.weight)*(1-Math.exp(-dt*(on?17:25)));
   if(l.weight<.002)l.weight=0;
   if(!on&&l.weight){l.anchor.x+=dx*.72;l.anchor.z+=dz*.72;}
  }
 }
 for(const l of S.legs){
  if(l.weight<.03)continue;
  const pre=solveLeg180(l,l.anchor,l.weight,S.profile[1]);
  if(MOTION180.debug&&pre>.008){
   const f=readPos180(l.f,MOTION180.v[9],l.direct),post=Math.hypot(f.x-l.anchor.x,f.z-l.anchor.z);
   MOTION180.debug.before+=pre;MOTION180.debug.after+=post;MOTION180.debug.stance++;
   MOTION180.debug.peak=Math.max(MOTION180.debug.peak,post);
  }
 }
}
