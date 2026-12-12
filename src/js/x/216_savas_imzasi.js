/* 216 · İlk doğrulanmış temasta sınıf izi. 182'nin silah motifinden ayrı,
   yalnız mevcut parçacık havuzu; yeni çizim, ışık, zemin işareti veya saat yok. */
let focus216=()=>false;
{
 const signatures={
  sovalye:[1,.46,.16],bekci:[.89,.67,.39],rahibe:[1,.76,.47],dansci:[.69,.87,1],
  avci:[.54,.84,.55],arbalet:[.92,.62,.26],cadi:[.46,.62,1],rahip:[.87,.24,.35]
 },pearl=[1,.9,.74],frost=[.81,.94,1],brass=[.92,.67,.38],steel=[.64,.82,.91],casts=new WeakMap(),cast=uCast,finish=finish17;
 let pending=null,active=null;
 uCast=function(s){
  const out=cast.apply(this,arguments);
  pending=s&&P?.actSk===s.sk&&signatures[P.cls]&&s.sk===SKILLS[P.load[0]]?s:null;
  return out;
 };
 ON.add('skill',slot=>{
  const s=pending;pending=null;active=null;
  if(slot!==0||!s||!P.pend||P.act==='rollstrike'||s.sk!==P.actSk)return;
  const a=s.sk.a;
  if(a!=='arc'&&a!=='line'&&!(a==='proj'&&!s.p.expl))return;
  active={cls:P.cls,stamp:P.actStamp};
  casts.set(s,{action:active,cls:P.cls,item:P.eq?.weapon,zone:Z,step:a==='proj'?P.pc:s.combo});
 },0,'imza216');
 // 17'nin zaman tabanlı son vuruşu isabetsiz atışta da çalıyordu.
 // Şövalyenin zaten temasla çalışan Yarma bitirişi ve diğer beceriler korunur.
 finish17=function(){
  if(active&&P&&active.stamp===P.actStamp&&active.cls===P.cls&&P.cls!=='sovalye')return;
  return finish.apply(this,arguments);
 };
 function mark(e,c,step,fx,fz){
  if(LOW||fxLv110()===0||!FX13.on||SET.nf12||KOR182.reduce.matches||e.rig?.root?.visible===false)return;
  const n=MID?3:4,focused=c==='bekci'||c==='dansci',count=focused?(MID?3:c==='bekci'?5:4):n*2;
  if((PA.sparkCount||0)+count>PA.n*.075)return;
  PA.sparkCount=(PA.sparkCount||0)+count;
  const dx=e.x-fx,dz=e.z-fz,len=Math.hypot(dx,dz);
  const u=len?dx/len:Math.sin(P.face),v=len?dz/len:Math.cos(P.face);
  const radius=Math.min(.82,e.r||.34),x=e.x-u*radius*.7,z=e.z-v*radius*.7,y=Math.min(1.48,.63+radius);
  const power=step>=2?(focused?1.12:1.25):1,side=step===1?-1:1,col=signatures[c];
  for(let i=0;i<count;i++){
   const j=i>>1,t=(j+1)/n,d=(i&1?1:-1)*side;
   let a=0,b=0,h=0,da=0,db=0,dh=0,g=0,tint=col,life=.14+.065*t,size=.22-.06*t;
   switch(c){
    case 'sovalye': // önce kısa çelik çizgisi, ardından çapraz kor parçaları
     a=d*(.08+t*.32);h=d*side*(.10+t*.31);b=-.04;
     da=d*t*1.85;dh=d*side*t*1.9;g=4;
     if(!j){tint=pearl;life=.11;size=.255;da*=.35;dh*=.35;g=0;}
     else{life=.16+t*.06;size=.205-t*.045;}
     break;
    case 'bekci': // tek temas parıltısı; ağır, kısa pirinç parçaları aşağı iner
     a=i?d*(.075+.060*j):0;b=i?.035*j:-.075;h=i?-.115-.026*j:-.052;
     da=i?d*(.68+.33*j):0;db=i?.30:.14;dh=i?.54-.26*j:.10;g=i?15:0;
     tint=i?brass:pearl;life=i?.18+j*.018:.083;size=i?.136-j*.017:.187;break;
    case 'rahibe': // açık renkli dar uç, temas ekseninde ardışık pirinç izleri
     a=d*(.042+t*.045);b=(t-.33)*.57;h=(t-.5)*.075;
     da=d*.22;db=1.1+2.55*t;dh=.22;
     if(!j){tint=pearl;life=.105;size=.248;db=.48;}
     else{life=.125+t*.05;size=.175-t*.027;}
     break;
    case 'dansci': // iki bıçak farklı yükseklikte, kısa ve parlak iz bırakır
     a=d*(.073+.073*j);h=.12*d-(j?.045:0);b=j?.038:-.064;
     da=d*(1.64+.2*j);db=.53+.20*j;dh=.82*d;g=0;tint=i&1?frost:steel;
     life=j?.106:.115;size=j?.102:.134;break;
    case 'avci': // geriye açılan tüyler
     a=d*t*.23;b=-t*.18;da=d*t*2.6;db=-1.6*t;dh=.35+1.9*t;g=3;break;
    case 'arbalet': // keskin pirinç kıymıklar
     a=d*.19;h=(t-.5)*.31;da=d*(2+t);db=1.3;dh=6*t-2.7;g=8;if(!j)tint=pearl;break;
    case 'cadi': // çatallanan kıvılcım
     a=d*(j%2?.34:.14);h=t*.48;da=d*1.8*t;dh=1.5+1.7*t;if(j%2)tint=frost;break;
    case 'rahip': // merkeze geri kıvrılan kan damlaları
     a=d*(.33+.32*t);h=.32-.54*t;da=-6*a;dh=1.6*t;g=6;break;
   }
   PA.emit(x+v*a+u*b,y+h,z-u*a+v*b,(v*da+u*db)*power,dh*power,(v*db-u*da)*power,
    life*power,size*power,tint,g,1.1,-.65);
  }
  return focused;
 }
 function contact(e,s,dmg,o){
  const q=casts.get(s);
  if(!q||!e||!o||!(dmg>0)||MODE!=='play'||!P||P.dead||q.zone!==Z||q.cls!==P.cls||q.item!==P.eq?.weapon)return;
  if(s.sk.a==='proj'){
   if(o.kb!==3)return;
   let i=PROJ.length;
   while(i--){
    const p=PROJ[i];
    if(p.s===s&&p.own==='p'&&p.kind===s.p.kind&&p.hit.has(e)&&o.fx===p.x-p.vx&&o.fz===p.z-p.vz)break;
   }
   if(i<0)return;
  }else if(q.action!==active||P.roll>0||P.pend||active.stamp!==P.actStamp||s.sk!==P.actSk||o.fx!==P.x||o.fz!==P.z||
    typeof o.noLuck!=='boolean'||o.kb!==(s.sk.a==='line'?5:s.combo===2?7:3.5))return;
  return q;
 }
 // Run at the positive-damage visual slot, before the generic flash. The outer
 // hit event still owns cast cleanup and audio (including when impact is off).
 focus216=(e,s,dmg,o)=>{
  const c=P?.cls;if(!CLS17.on||(c!=='bekci'&&c!=='dansci'))return false;
  const q=contact(e,s,dmg,o);if(!q||q.focusDone)return false;
  q.focusDone=true;return mark(e,c,q.step,o.fx,o.fz);
 };
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const q=contact(e,s,dmg,o);if(!q)return;
  casts.delete(s);
  if(!CLS17.on)return;
  if(q.step===2&&q.cls!=='sovalye')snd17(q.cls+'_fin',.8);
  if(!q.focusDone)mark(e,q.cls,q.step,o.fx,o.fz);
 },-2,'imza216');
}
