/* 320 · Gölge Avcısı: koşu kesildiğinde alt/üst sırt sırayla sakinleşir,
   baş üst gövdenin hareketini karşılar. Zemin, nişan ve saldırı sahibi değişmez. */
const SCOUT320={
 bones:{spine_01:[-.038,.010],spine_02:[-.066,.035],spine_03:[-.099,.059],neck_01:[.044,-.031],head:[.067,-.044]},
 smooth(t){t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);},
 pulse(t,at,end){return t<=0||t>=end?0:t<at?this.smooth(t/at):1-this.smooth((t-at)/(end-at));},
 ok(r,p){return MODE==='play'&&r===p?.rig&&p.cls==='avci'&&r.wm10==='bow'&&Z?.kind==='dungeon'&&
  CLS17.on&&enabled173()&&!SET.nf12&&SET.motion180!==false&&!KOR182.reduce.matches&&
  !p.act&&!p.dead&&!p.riding&&!p.jump&&!p.leap&&!p.whirl&&!p.dashS&&!(p.roll>0)&&
  !(p.hurt>0)&&!(p.ail?.frozen>0)&&!r.roll10&&!r.vA&&!r.gm&&!CHG10.on;},
 apply(r,K,p,stamp){
  let S=K.scout320;
  if(!this.ok(r,p)){if(S){S.zone=null;S.walk=0;S.when=-1;S.amp=0;}return;}
  if(!S)S=K.scout320={zone:null,walk:0,when:-1,span:0,x:0,z:0,yaw:0,amp:0,
   bones:K.bones.filter(k=>this.bones[k.n]).map(k=>[k.b,this.bones[k.n]])};
  if(S.zone!==Z){S.zone=Z;S.walk=0;S.when=-1;S.amp=0;}
  const v=p.moving||0,yaw=r.yaw.rotation.y;
  if(v>.20){S.walk=v;S.x=p.x;S.z=p.z;S.yaw=yaw;S.when=-1;S.amp=0;return;}
  if(S.walk){
   const sp=S.walk;S.walk=0;
   if(sp<1.4||Math.abs(angDiff(yaw,S.yaw))>.36)return;
   S.span=Math.min(1,.65+(sp-1.4)*.08);S.when=stamp;
  }
  const t=(stamp-S.when)*.001;
  if(S.when<0||t>=.29||Math.abs(angDiff(yaw,S.yaw))>.36||Math.hypot(p.x-S.x,p.z-S.z)>.055){
   S.when=-1;S.amp=0;return;
  }
  const brake=this.pulse(t,.075,.21)*S.span,settle=this.pulse(t-.075,.095,.215)*S.span;
  S.amp=brake+settle;
  if(S.amp<.002)return;
  // GLB her çizimde doğal pozu tekrar kurar; yerel rotasyon birikmez.
  for(const [b,w] of S.bones)b.rotateX(w[0]*brake+w[1]*settle);
 }
};
{const base320=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const res=base320.apply(this,arguments);
 if(r&&K?.bones&&p?.cls==='avci')SCOUT320.apply(r,K,p,stamp);
 return res;
};}
