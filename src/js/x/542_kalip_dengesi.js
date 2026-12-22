/* 542 · Ortak kalıp dengesi: yalnız yeni, sıradan Şövalye/Cadı tabanları.
   Renk ek özellikleri ve 424 işçiliği ayrıca gelir; kaplama ikinci kez güç vermez.
   222 yeniden adlandırsa da fiziksel kalıp aynıdır. Kayıt okunurken işlem yok. */
{
 const gear=makeGear,chase=makeChase,mythic=makeMythic;
 let named=0;
 // Bu iki üretici önce sıradan bir kalıp çeker; asıl eşya özel olacağı için dokunma.
 makeChase=function(){named++;try{return chase.apply(this,arguments);}finally{named--;}};
 makeMythic=function(){named++;try{return mythic.apply(this,arguments);}finally{named--;}};
 const grades=[.98,1,1.02,1.04];
 function settle(obj,key,lo,hi,rar){
  const old=obj?.[key];
  if(!Number.isSafeInteger(old)||old<10||!(hi>lo&&lo>0&&Number.isFinite(hi)))return;
  const a=Math.round(lo),b=Math.round(hi);
  if(old<a||old>b)return;
  const mean=(lo+hi)/2,cap=Math.floor(old/10);
  const next=Math.round(mean*grades[rar]+(old-mean)*.5);
  obj[key]=Math.min(b,old+cap,Math.max(a,old-cap,next));
 }
 function temper(it,cls){
  if((cls!=='sovalye'&&cls!=='cadi')||it?.kind!=='gear'||!Number.isInteger(it.rar)||it.rar<0||it.rar>3||
     !Number.isSafeInteger(it.il)||it.il<2||it.il>100||it.uid||it.set||it.setId||it.fate||it.bound||
     it.quest||it.shop47||it.lock||it.chase||it.mx||it.myth||it.cor||it.kmStarter225||
     it.mw523||it.tp523||it.codex523||it.cls&&it.cls!==cls)return;
  const weapon=it.slot==='weapon',m=DEFM[it.slot];
  if(!weapon&&!m)return;
  const n=it.km222?.from||it.base;
  if(!n||typeof VK72!=='undefined'&&VK72.byBase?.[n])return;
  const b=baseOf(n);
  if(!b||(b.t||0)!==it.bt)return;
  if(weapon){
   if(b.cls!==cls||it.cls!==cls||b.m!==it.m||W498[it.m]?.cls!==cls)return;
   const k=cls==='sovalye'?'physFlat':'spellP',range=b.imp?.[k];
   if(!Array.isArray(range))return;
   const f=(FLATK.has(k)?tierM(it.il):1)*(1+it.bt*.1);
   settle(it.imp,k,range[0]*f,range[1]*f,it.rar);
  }else if(b.d&&it.def){
   const f=m*(1+it.bt*.18)*(b.d==='armes'?.6:1);
   const a=(12+it.il*4)*f,e=(6+it.il*1.7)*f;
   if(b.d==='arm'||b.d==='armes')settle(it.def,'armor',a*.85,a*1.15,it.rar);
   if(b.d==='eva')settle(it.def,'eva',a*.85,a*1.15,it.rar);
   if(b.d==='es'||b.d==='armes')settle(it.def,'es',e*.85,e*1.15,it.rar);
  }
 }
 makeGear=function(){
  const it=gear.apply(this,arguments);
  if(!named)temper(it,P?.cls);
  return it;
 };
}
