/* 273 · Eşsiz silahların oynanış imzaları. Öz, ruh, görünüm ve aynı tabandaki
   farklı eşyalar bu imzaları taşımaz. Eski yedinci darbe ve buz dikeni kalır. */
{
 const owner={n_kor:'sovalye',n_buz:'cadi'};
 const valid=it=>it?.slot==='weapon'&&it.rar===4&&!it.unid&&it.cls===owner[it.uid]&&!!owner[it.uid];
 const held=(id,it)=>MODE==='play'&&Z?.kind==='dungeon'&&!NET.cosm&&!NET.tg&&P&&!P.dead&&
  P.cls===owner[id]&&it===P.eq?.weapon&&it?.uid===id&&valid(it);
 const tip=tipHTML;
 tipHTML=function(it){
  const html=tip.apply(this,arguments);
  if(!valid(it))return html;
  const text=it.uid==='n_kor'?
   T16('Kor Hattı · Yarma’nın üçüncü darbesi isabet edince hedef yönünde 4 adımlık bir hat 1,4 sn yakar.',
       'Ember Line · Landing the third Cleave strike burns a 4-step line toward the target for 1.4s.'):
   T16('Ayna Yankısı · Takla attığın yerdeki yankı, 0,26 sn sonra yakındaki normal düşmanları 1,1 sn boyunca %40 yavaşlatır. 3 sn bekleme.',
       'Mirror Echo · After 0.26s your roll echo slows nearby non-boss enemies by 40% for 1.1s. 3s cooldown.');
  return html+'<div class="ueff">'+esc(text)+'</div>';
 };
 const show=()=>FX13.on&&!SET.nf12&&!KOR182.reduce.matches&&+SET.impact>0;
 const eligible=e=>!e.dead&&e.hp>0&&e.ail&&e.pvp==null&&!(e.shieldT>0);
 const coal=[1,.27,.045],fire=[1,.72,.27],ice=[.54,.86,1];
 // EPIC266 records the actual cast and equipped object before the arc. The
 // contact exists on LOW/reduced motion too. Consume only its first real hit.
 const used=new WeakSet();
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(s?.sk!==SKILLS.s_yarma||s.combo!==2||!o?.local272||!o.cue262||!EPIC266.strong(s)||
     used.has(s)||!held('n_kor',P?.eq?.weapon)||P.roll>0||P.actSk!==s.sk||e.pvp!=null||
     o.fx!==P.x||o.fz!==P.z||!(dmg>0)||s.cosm)return;
  used.add(s);
  const x=P.x,z=P.z,angle=Math.atan2(e.x-x,e.z-z),dx=Math.sin(angle),dz=Math.cos(angle);
  let length=0;
  for(let i=1;i<=20;i++){const u=i*.2;if(projWall(x+dx*u,z+dz*u))break;length=u;}
  if(length<.4)return;
  // One native ignite, not another dealHit: no feedback into the seventh
  // attack counter, on-hit loot, critical rolls or a second hitstop.
  let base=0;for(const el of ELS)base+=s.pk[el]||0;
  if(!(base>0))return;
  for(const t of Z.enemies){
   if(!eligible(t))continue;
   const a=t.x-x,b=t.z-z,u=a*dx+b*dz;
   if(u<0||u>length||Math.abs(a*dz-b*dx)>.41+t.r||!losClear(x,z,t.x,t.z))continue;
   const dps=base*.10*(1-clamp(t.res.fire||0,-100,90)/100),A=t.ail;
   if(dps*1.4>(A.ignD||0)*Math.max(0,A.ign||0)){A.ignD=dps;A.ign=1.4;}
  }
  if(!show())return;
  const n=LOW?7:14;
  for(let i=0;i<n;i++){
   const u=(i+.5)/n,span=u*length,side=i%2?.054:-.054;
   PA.emit(x+span*dx+side*dz,.16,z+span*dz-side*dx,dx*.28,.31+u*.95,dz*.28,
    .33+u*.17,LOW?.35:.28,i%2?coal:fire,.64,1,-.52,.78*SURFACE_HAZE276);
  }
 },-2,'korHatti273');
 // Capture the departing silhouette at the actual bone positions. Reuse the
 // particle pool; no cloned rig, material, skeleton, listener or extra light.
 const joints=['head','chest','hips','armL','elbowL','handL','armR','elbowR','handR','legL','kneeL','legR','kneeR'];
 const point=new THREE.Vector3(),ready=new WeakMap();
 ON.add('roll',()=>{
  const p=P,it=p?.eq?.weapon;
  if(!held('n_buz',it)||!(p.roll>0)||T<(ready.get(p)??-1))return;
  const x=p.x,z=p.z;
  ready.set(p,T+3);
  after(.26,()=>{
   if(P!==p||!held('n_buz',it))return;
   for(const e of Z.enemies){
    if(e.boss||!eligible(e)||dist(e.x,e.z,x,z)>2.2+e.r||!losClear(x,z,e.x,e.z))continue;
    e.ail.cslow=Math.max(e.ail.cslow||0,1.1);
   }
   if(show())spr13('shatter',x,.77,z,1.33,.27,{col:0x8edcff,gr:.71,op:.51,rv:.21});
  });
  if(!show())return;
  for(const k of joints){
   const joint=p.rig?.[k];if(!joint)continue;
   joint.getWorldPosition(point);
   PA.emit(point.x,point.y,point.z,0,.14,0,.29,k==='head'||k==='chest'?.54:.32,ice,0,0,-.3,.54);
  }
 },-2,'aynaYankisi273');
}
