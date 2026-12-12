/* 261 · Ağırlık taşıyan kol da yürür. Kök, kemik uzunluğu, oyun saati
   ve temas değiştirilmez; el/ekipman IK'sı bu görsel pozdan sonra çalışır. */
const POSTURE277=(()=>{
 const forms={
  sovalye:[.28,.21,.16],bekci:[.23,.18,.20],rahip:[.25,.20,.15],rahibe:[.23,.20,.11],
  dansci:[.35,.26,.15],avci:[.28,.21,.11],arbalet:[.18,.14,.10],cadi:[.26,.19,.10]
 };
 const fixed={bow:1,xbow:1,spear:1,scythe:1,great:1,axe:1,hammer:1};
 const nec={r_iskelet:'raise',r_buyucu:'raise',r_golem:'raise',
  r_mizrak:'point',r_kanmizrak:'point',r_hapis:'point',r_curume:'point',
  r_kangolu:'gather',r_dalga:'gather',r_ceset:'gather',r_kemikzirh:'gather',r_firtina:'gather'};
 function clear(r){
  const q=r?.post277;if(!q?.written)return;
  q.written=false;for(let i=0;i<q.bones.length;i++)q.bones[i].quaternion.copy(q.saved[i]);
 }
 function save(r){
  let q=r.post277;
  if(!q){const bones=[r.chest,r.head,r.armR,r.armL,r.elbowR,r.elbowL];q=r.post277={bones,saved:bones.map(o=>o.quaternion.clone()),written:false};}
  q.written=true;for(let i=0;i<q.bones.length;i++)q.saved[i].copy(q.bones[i].quaternion);
  return q;
 }
 function apply(r,dt){
  if(!dt||!P||r!==P.rig||!r.elbowR||!r.elbowL||!r.armR||!r.armL||!r.chest||!r.head||
    !forms[P.cls]||MODE!=='play'||P.dead||P.riding||P.roll>0||r.roll10||P.jump||P.leap||P.whirl||
    P.hurt>.20||P.ail?.frozen||SET.nf12||KOR182.reduce.matches||r.vA&&!P.dashS)return;
  const [swing,hinge,open]=forms[P.cls],d=P.dashS,p=P.cls,m=r.wm10,grip=!!fixed[m]||m==='sword'&&p==='sovalye';
  const speed=unit180((P.moving||0)/3.45),gait=ease180(speed*.85+.17);
  const aR=r.armR.rotation,aL=r.armL.rotation,eR=r.elbowR.rotation,eL=r.elbowL.rotation,c=r.chest.rotation,h=r.head.rotation;
  const right=Math.sign(r.armR.position.x)||1,left=Math.sign(r.armL.position.x)||-right;
  if(d){
   save(r);
   const t=unit180(1-d.t/.24),press=Math.sin(Math.PI*t),drive=press*(1-.72*ease180((t-.56)/.44));
   const catchW=ease180((t-.60)/.34);
   const side=clamp(angDiff(Math.atan2(d.dx,d.dz),r.yaw.rotation.y),-1.25,1.25)*(d.back?-1:1);
   const push=d.back?-1:1;
   c.x+=push*drive*.116-catchW*press*.053;c.z-=side*drive*.093;c.y+=side*drive*.124;
   h.x-=push*drive*.091;h.z+=side*drive*.072;h.y-=side*drive*.069;
   aR.x+=push*drive*(grip?.18:.38);aL.x+=push*drive*(grip?.12:-.25);
   aR.z+=right*(drive*.14+catchW*press*.08);aL.z+=left*drive*.12;
   eR.x=clamp(eR.x-drive*.29,-1.42,-.13);eL.x=clamp(eL.x-drive*.19,-1.42,-.13);
   return;
  }
  if(P.act){
   const kind=p==='rahip'&&nec[P.actSk?.key];
   if(!kind||grip)return;
   save(r);
   const phase=unit180(TEMAS272.phase(P)/Math.max(.1,P.actDur||0));
   const w=Math.sin(Math.PI*phase)**1.15,release=ease180(phase/.41);
   const book=!!r.book2?.visible;
   const yr=kind==='point'?-1.52:kind==='raise'?-.64-release*.59:-.86-release*.31;
   const yl=book?-.58:kind==='raise'?-.67-release*.77:kind==='point'?-.84:-.77-release*.38;
   aR.x=lerp(aR.x,yr,w*.77);aL.x=lerp(aL.x,yl,w*.72);
   aR.z=lerp(aR.z,right*(kind==='point'?.18:.35),w*.83);
   aL.z=lerp(aL.z,left*(book?.23:kind==='raise'?.43:.28),w*.83);
   eR.x=lerp(eR.x,kind==='point'?-.92+release*.65:kind==='raise'?-.93+release*.37:-1.08+release*.44,w*.78);
   eL.x=lerp(eL.x,book?-.98:kind==='raise'?-.91+release*.4:-.81,w*.74);return;
  }
  if(speed<.025)return;
  save(r);
  const t=r.ph||0,cycle=Math.sin(t),counter=Math.cos(t);
  // Heavy gear uses a smaller two-arm carry arc; even with both palms on
  // one handle, the shoulders and elbows counter the opposite leg.
  const width=grip?.70:1,book=p==='rahip'&&!!r.book2?.visible;
  const foot=clamp(-(r.legR?.rotation.x||0)*1.9,-1,1),rest=grip?-.62:-.38;
  // Amplify the current authored arm arc, rather than layering a competing
  // oscillator on top of the animation library's foot phase.
  const carry=(aR.x-rest)*.64+foot*swing*.31*width;
  aR.x=clamp(aR.x+carry*gait,-1.38,.56);
  aR.z=lerp(aR.z,right*(open+.048*counter),gait*.44);
  eR.x=clamp(eR.x+((eR.x+.66)*.24-hinge*.18+.105*foot)*gait,-1.46,-.16);
  const other=book?.27:grip?.55:1;
  aL.x=clamp(aL.x-cycle*swing*.81*gait*other,-1.34,.53);
  aL.z=lerp(aL.z,left*(open+.031*counter),gait*(book?.25:.39));
  eL.x=clamp(eL.x-(hinge*.43-.114*counter)*gait*other,-1.47,-.19);
  c.y+=cycle*gait*.037;c.z+=counter*gait*.027;h.y-=cycle*gait*.032;h.z-=counter*gait*.021;
 }
 return {clear,apply};
})();
