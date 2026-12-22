/* Ayna Dansçısı: omuz yükü ve ters takip; temas pozu ve ayak IK değişmez. */
{
 const apply306=FULL268.apply;
 const ease306=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 const arc306=(x,a,b,c)=>ease306((x-a)/(b-a))*(1-ease306((x-b)/(c-b)));
 // Twin blades do not return to guard as one block. Retain independent
 // elbow/wrist timing after the contact end; both weapon sockets stay owned by the rig.
 function clear315(r){
  const q=r?.arms315;
  if(q?.on){
   for(let i=0;i<q.bones.length;i++)q.bones[i].quaternion.copy(q.restore[i]);
   q.on=false;
  }
 }
 function return315(r,step,p,run){
  if(p<=.08||p>=.97||step>1||!r.armL||!r.armR||!r.elbowL||!r.elbowR||!r.handL||!r.handR)return;
  const first=step===1?'L':'R',second=first==='L'?'R':'L';
  const close=arc306(p,.08,.30,.72)*run,carry=arc306(p,.26,.55,.97)*run;
  const early=first==='R'?1:-1;
  const q=r.arms315||(r.arms315=(()=>{
   const bones=[r.armR,r.armL,r.elbowR,r.elbowL,r.handR,r.handL];
   return {bones,restore:bones.map(n=>n.quaternion.clone()),on:false};
  })());
  for(let i=0;i<q.bones.length;i++)q.restore[i].copy(q.bones[i].quaternion);
  q.on=true;
  r['arm'+first].rotation.x+=.123*close;
  r['arm'+first].rotation.z-=early*.071*close;
  r['elbow'+first].rotation.x-=.246*close;
  r['hand'+first].rotation.z+=early*.158*close;
  r['arm'+second].rotation.x-=.102*carry;
  r['arm'+second].rotation.z-=early*.091*carry;
  r['elbow'+second].rotation.x+=.160*carry;
  r['hand'+second].rotation.z-=early*.175*carry;
 }
 FULL268.apply=function(r,c,t,contact,step,motion,clip,special=false){
  const result=apply306.apply(this,arguments);
  if(c!=='dansci'||!P||!r.full268?.on||P.rig!==r||r.wm10!=='blades'||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
   P.roll>0||P.dashS||P.jump||P.leap||P.whirl||P.riding||P.ail?.frozen)return result;
  const key=P.actSk;
  if(key!==SKILLS.y_kesik&&key!==SKILLS.y_yay)return result;
  if(!Number.isFinite(t)||!Number.isFinite(contact)||contact<=0||contact>=1)return result;
  const p=t<=contact?t/contact-1:(t-contact)/(1-contact),dir=step===1?-1:1;
  const pre=arc306(p,-.91,-.49,0),post=arc306(p,0,special?.38:.30,.94);
  const fin=step>=2&&!special,run=1-.56*ease306(((motion||0)-.7)/2.2);
  const coil=(fin?.132:special?.069:.097)*pre*dir*run;
  const spill=(fin?.182:special?.096:.124)*post*dir*run;
  r.chest.rotation.y+=-coil+spill;
  r.chest.rotation.z+=coil*.62+spill*(fin?-.59:-.40);
  r.head.rotation.y+=coil*.67-spill*.73;
  r.head.rotation.z-=coil*.34-spill*.25;
  if(key===SKILLS.y_kesik&&!special){const q=r.return315||(r.return315={});q.ready=true;q.step=step;q.p=p;q.run=run;}
  return result;
 };
 // Low mode intentionally skips the full-body 215 layer. Retain just the
 // inexpensive split-arm recovery, using the exact native contact time.
 function low317(r,p,dt){
  if(!LOW||!dt||MODE!=='play'||Z?.kind!=='dungeon'||p?.cls!=='dansci'||p.rig!==r||r.wm10!=='blades'||r.gm||!r.weapon?.visible||
   !CLS17.on||!enabled173()||SET.nf12||SET.motion180===false||KOR182.reduce.matches||
   !p.act||p.act==='rollstrike'||p.actSk!==SKILLS.y_kesik||p.actContactStamp07!==p.actStamp||
   !(p.actDur>0)||!(p.actContact07>0)||p.combo!==0&&p.combo!==1||
   p.dead||p.hurt>0||p.riding||p.roll>0||r.roll10||p.leap||p.jump||p.whirl||p.dashS||p.ail?.frozen)return;
  const contact=impact180(p),phase=TEMAS272.phase(p)/p.actDur;
  if(!(phase>contact&&phase<1))return;
  return315(r,p.combo,(phase-contact)/(1-contact),1-.56*ease306(((p.moving||0)-.7)/2.2));
 }
 const visual315=updatePlayerVisual;
 updatePlayerVisual=function(){
  const before=P?.rig;clear315(before);if(before?.return315)before.return315.ready=false;
  const result=visual315.apply(this,arguments),r=P?.rig,q=r?.return315;
  if(q?.ready){q.ready=false;return315(r,q.step,q.p,q.run);}else if(r)low317(r,P,arguments[0]);
  return result;
 };
}

/* Close-in entries resist the first turn; open shapes belong to recovery. */
REF800.adjust('dansci',[
 ['y_bicak',[-4,9,7,-6],[4,-9,-5,5]],      // orbit: remain readable inside four orbiting blades
 ['y_damga',[8,-5,-6,2],[-4,3,5,-3]],      // mark: compact extension, minimal recoil
 ['y_tutulma',[11,1,-4,-7],[-8,-2,7,4]],   // nova: gather into centre, rise after the ring
 ['y_yildiz',[-11,-5,8,6],[4,7,-8,-4]],    // rain: open diagonally, then gather both shoulders
 ['y_perde',[3,-10,8,-4],[8,5,-6,1]],      // guard: lead shoulder catches the turn
 ['y_yarik',[-6,14,-7,7],[5,-13,9,-6]]     // cleave: wider counterturn, no new contact
]);
