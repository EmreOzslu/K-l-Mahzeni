/* 264 · Nihai / Yol becerisinin gerçekleşen aşamasına takılan görsel poz.
   Sınıf, arketip ve bitiriş niteliği farklıdır. Konum/hasar/sağlık yazılmaz. */
const ULPOSE280=(()=>{
 // pitch, torso turn, lateral weight, right arm, left arm, guard bias, tempo
 const classWeights={
  sovalye:[1.13,1.04,.81,1.13,.99,.12,1.08],
  bekci:[1.06,1.24,1.15,1.19,.71,.21,1.12],
  avci:[.84,.88,.91,.92,1.11,.08,.86],
  arbalet:[.73,.69,.78,.77,.85,.04,.91],
  rahibe:[1.02,.80,.73,.88,1.07,.13,.96],
  dansci:[.78,1.32,1.26,1.12,1.10,.15,.88],
  cadi:[.62,.88,.84,1.02,1.16,.08,.96],
  rahip:[.92,.96,1.04,1.16,.74,.17,1.02]
 };
 // Duration, real cue from SA_ARCH, draw / cede / turn / drop / left/right spread.
 const moves={
  dash:[.43,.19,-.19,.26,.36,.10,.37,-.14,.16],
  leap:[.62,.37,-.20,.38,.31,.06,-.39,-.44,.29],
  spin:[1.17,1.05,-.12,.26,.57,.13,.31,-.18,.33],
  nova:[.57,.32,.14,-.29,.22,.16,-.39,-.53,.34],
  vortex:[1.15,1,.18,-.33,.32,.09,-.51,-.32,.25],
  chain:[.66,.14,-.073,.14,.31,.08,-.33,-.29,.21],
  rain:[.87,.24,.10,-.25,.26,.12,-.43,-.48,.29],
  blink:[.45,.08,-.12,.24,.47,.17,.38,-.13,.21],
  lances:[.59,.20,-.12,.17,.26,.06,-.58,-.21,.14],
  meteor:[.75,.35,.14,-.31,.35,.13,-.31,-.42,.22]
 };
 const states=new WeakMap(),snapshots=new WeakMap();
 const smooth=(t)=>ease180(t);
 function mix(c,k,t,stage,god,limited){
  const row=classWeights[c],m=moves[k];if(!row||!m)return null;
  const [span,at,p0,p1,tw,lean,r,l,z]=m,[sx,sy,sz,sr,sl,guard,tempo]=row;
  const duration=limited?Math.min(span,.53):span*tempo;
  const real=Math.min(duration*.87,at),u=unit180(t/duration),pre=t<real;
  const x=pre?unit180(t/Math.max(.04,real)):unit180((t-real)/Math.max(.05,duration-real));
  const build=pre?Math.sin(x*Math.PI)*.69:0;
  const impact=pre?smooth(x):1-smooth(x*.92);
  const turn=(stage%2?-1:1)*(k==='blink'?-1:1);
  const big=(god?1.16:1)*(1-smooth((u-.86)/.14));
  const base=big*smooth(u/.12),drive=base*impact,wait=base*build;
  const pulse=(k==='spin'||k==='rain'||k==='chain')?Math.sin(u*Math.PI*(k==='chain'?8:5))*drive*.19:0;
  return [
   sx*(wait*p0+drive*p1), sy*turn*(wait*tw*.58-drive*tw*.60+pulse),
   sz*turn*lean*(drive*.64-wait*.79),
   Math.max(-.78,Math.min(.78,sr*(r*drive-(k==='lances'?.23:.11)*wait))),sl*(l*drive+guard*wait),
   z*base*(.52*impact-.31*build),duration
  ];
 }
 function start(arch,stage=0,god=false,successive=false){
  if(!moves[arch]||!classWeights[P?.cls]||!P?.rig||P.dead||MODE!=='play'||Z?.kind==='town')return;
  const q=states.get(P)||{};
  q.arch=arch;q.at=T;q.z=Z;q.p=P;q.stamp=P.actStamp;q.stage=stage;q.god=god;q.successive=successive;
  states.set(P,q);
 }
 function undo(r){
  const q=r&&snapshots.get(r);if(!q?.written)return;q.written=false;
  for(let i=0;i<q.bones.length;i++)q.bones[i].quaternion.copy(q.base[i]);
 }
 function apply(r,p){
  const q=p&&states.get(p);
  if(!r||!q||q.p!==p||q.z!==Z||q.stamp!==p.actStamp||p.dead||p.roll>0||p.riding||p.hurt>.24||
     SET.nf12||KOR182.reduce.matches||SET.motion180===false)return;
  const t=Math.max(0,T-q.at);
  const v=mix(p.cls,q.arch,t,q.stage,q.god,q.successive);
  if(!v||t>=v[6]||!r.armR||!r.armL)return;
  let snapshot=snapshots.get(r);
  if(!snapshot){const bones=[r.chest,r.head,r.armR,r.armL].filter(Boolean);snapshot={bones,base:bones.map(b=>b.quaternion.clone()),written:false};snapshots.set(r,snapshot);}
  snapshot.written=true;for(let i=0;i<snapshot.bones.length;i++)snapshot.base[i].copy(snapshot.bones[i].quaternion);
  const a=r.armR.rotation,b=r.armL.rotation,c=r.chest.rotation,h=r.head.rotation;
  const m=r.wm10,heavy=TWOH10[m]||m==='sword'&&p.cls==='sovalye',recoil=m==='bow'||m==='xbow';
  const w=heavy?.66:recoil?.55:1, sideR=Math.sign(r.armR.position.x)||1,sideL=Math.sign(r.armL.position.x)||-1;
  c.x+=v[0];c.y+=v[1];c.z+=v[2];h.x-=v[0]*.79;h.y-=v[1]*.73;h.z-=v[2]*.81;
  a.x=clamp(a.x+v[3]*w,-2.4,.58);b.x=clamp(b.x+v[4]*w,-2.4,.60);
  a.z+=sideR*v[5]*w;b.z+=sideL*v[5]*w*.83;
  // SA_ARCH advances horizontal motion itself. Its jump height was discarded
  // by the standard grounded render on the next frame, not by collision.
  return q.arch==='leap'&&!p.leap&&t<.35?Math.sin(Math.PI*t/.35)*1.70:0;
 }
 function read(r){const q=P?.rig===r&&states.get(P);return q?{arch:q.arch,stage:q.stage,successive:q.successive,on:!!snapshots.get(r)?.written}:null;}
 return {start,undo,apply,mix,read};
})();
