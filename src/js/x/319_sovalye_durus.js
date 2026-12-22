/* 319 · Şövalyenin duruş geçişi: öndeki uygun ayak ağırlığı kısa süre taşır;
   diğer ayağın var olan boşta duruşa toplanmasına müdahale edilmez.
   Yalnız ekranda çizilen yerel GLB; konum, yön, giriş ve saldırı değişmez. */
const STOP319={
 pick(feet,x,z,dx,dz){
  const low=Math.min(feet[0].y,feet[1].y);let best=-1,score=-Infinity;
  for(let i=0;i<2;i++){
   const f=feet[i],rx=f.x-x,rz=f.z-z,h=f.y-low,p=rx*dx+rz*dz;
   if(h>.09||p<-.30||Math.hypot(rx,rz)>.64)continue;
   const s=p-5*h;if(s>score){score=s;best=i;}
  }return best;
 },
 weight(t){if(t>=.16)return 0;const s=Math.max(0,Math.min(1,(t-.027)/.133));return .78*(1-s*s*(3-2*s));},
 ok(p,r){
  return MODE==='play'&&r===p?.rig&&p.cls==='sovalye'&&SET.motion180!==false&&
   !SET.nf12&&!KOR182.reduce.matches&&!r.gm&&!p.act&&!p.dead&&!p.riding&&!p.jump&&!p.leap&&!p.whirl&&!p.dashS&&
   !(p.roll>0)&&!(p.hurt>0)&&!(p.ail?.frozen>0)&&!r.roll10&&!r.vA&&!CHG10.on;
 },
 apply(r,K,p,stamp){
  let S=r.stop319;
  if(!this.ok(p,r)){if(S){S.side=-1;S.walk=false;S.when=-1;S.amp=0;S.zone=null;}return;}
  if(!S){const legs=[leg180(K,'l'),leg180(K,'r')];if(legs.some(x=>!x))return;
   S=r.stop319={legs,feet:legs.map(()=>new THREE.Vector3()),t:new THREE.Vector3(),goal:new THREE.Vector3(),zone:null,side:-1,last:-1,when:-1,walk:false,amp:0,x:p.x,z:p.z,yaw:0};}
  const a=p.moving||0,yaw=r.yaw.rotation.y;
  if(S.zone!==Z){S.zone=Z;S.walk=false;S.side=-1;S.when=-1;S.amp=0;S.last=-1;}
  if(a>.24){
   if(S.last===stamp)return;
   let dx=p.x-S.x,dz=p.z-S.z,dist=Math.hypot(dx,dz);
   if(!S.walk||dist<.002||dist>.22){dx=Math.sin(yaw);dz=Math.cos(yaw);}else{dx/=dist;dz/=dist;}
   S.walk=true;S.when=-1;S.amp=0;S.yaw=yaw;S.x=p.x;S.z=p.z;S.last=stamp;
   for(let i=0;i<2;i++)readPos180(S.legs[i].f,S.feet[i],S.legs[i].direct);
   S.side=a>=1.2?this.pick(S.feet,p.x,p.z,dx,dz):-1;
   if(S.side>=0)S.t.copy(S.feet[S.side]);
   return;
  }
  if(S.walk){S.walk=false;S.when=stamp;}
  if(S.side<0||S.when<0||Math.abs(angDiff(yaw,S.yaw))>.23||Math.hypot(p.x-S.x,p.z-S.z)>.06){S.side=-1;S.amp=0;return;}
  const w=this.weight(Math.max(0,(stamp-S.when)*.001));
  if(w<=0){S.side=-1;S.amp=0;return;}
  const L=S.legs[S.side],f=readPos180(L.f,S.feet[S.side],L.direct);
  // Yakın hedef kullan: açılan makas çözücünün sınırında bir karede bırakılmaz.
  const dx=S.t.x-f.x,dz=S.t.z-f.z,d=Math.hypot(dx,dz);
  const h=Math.max(0,Math.min(1,(Math.abs(f.y-S.t.y)-.13)/.18)),gain=w*(1-h*h*(3-2*h));
  const c=Math.min(1,.13/Math.max(.002,d));
  if(gain<.002){S.amp=0;return;}
  S.goal.set(f.x+dx*c,f.y,f.z+dz*c);
  S.amp=solveLeg180(L,S.goal,gain,.13)>0?gain:0;
 }
};
{const base319=applyStance180;applyStance180=function(r,K,p=P,stamp=last){
 const o=base319.apply(this,arguments);
 if(r&&K?.s&&p?.cls==='sovalye')STOP319.apply(r,K,p,stamp);
 return o;
};}
