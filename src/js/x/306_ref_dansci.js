/* Ayna Dansçısı: omuz yükü ve ters takip; temas pozu ve ayak IK değişmez. */
{
 const apply306=FULL268.apply;
 const ease306=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
 const arc306=(x,a,b,c)=>ease306((x-a)/(b-a))*(1-ease306((x-b)/(c-b)));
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
