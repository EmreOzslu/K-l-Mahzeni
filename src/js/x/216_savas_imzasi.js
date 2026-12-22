/* 216 · İlk doğrulanmış temasta sınıf izi. 182'nin silah motifinden ayrı,
   yalnız mevcut parçacık havuzu; yeni çizim, ışık, zemin işareti veya saat yok. */
let focus216=()=>false;
{
 const signatures={
  sovalye:[1,.46,.16],bekci:[.89,.67,.39],rahibe:[1,.76,.47],dansci:[.69,.87,1],
  avci:[.54,.84,.55],arbalet:[.92,.62,.26],cadi:[.46,.62,1],rahip:[.87,.24,.35]
 },pearl=[1,.9,.74],frost=[.81,.94,1],brass=[.92,.67,.38],steel=[.64,.82,.91],casts=new WeakMap(),cast=uCast,finish=finish17;
 // Local contact profiles: lateral, depth, height, their three velocities,
 // gravity, life, width and pigment. The first three points hold the motif on MID.
 const colors216=[steel,frost,brass,pearl,[.71,.55,.84],[.89,.49,.23],[.71,.27,.32],[.44,.56,.78],[.87,.56,.61]];
 const links216={
  dansci:[
   // Çırak Adımı: two nearly parallel low cuts; the third point trails the leading cut.
   [[-.17,-.05,-.06, 1.65,.16,.25,0,.11,.12,0],[.01,-.035,-.015, 1.65,.16,.25,0,.105,.13,1],[-.13,.06,.085,1.70,.23,.32,0,.095,.10,0],[.075,.07,.14,1.7,.23,.32,0,.09,.10,1]],
   // Kör Ayna: shoulder-high hook turns inward; two splinters fall along the return.
   [[.14,-.052,.17, -.5,.21,-.34,6,.13,.137,1],[.22,.052,.02,-1.65,.42,-.18,7,.138,.112,4],[.085,.15,-.10,-1.40,.56,-.42,7,.12,.104,0],[.215,.113,-.15,-.98,.36,-.34,8,.125,.083,4]],
   // Ay Tutulmasının İkizi: opposite curved halves diverge on the cut, not a center burst.
   [[-.105,-.028,.13,-1.29,.33,-.50,0,.134,.125,1],[.105,.028,-.115,1.29,.33,.50,0,.134,.125,4],[-.195,.076,.055,-1.78,.22,-.55,0,.112,.095,4],[.195,.093,-.044,1.78,.22,.55,0,.112,.095,1]]
  ],
  rahibe:[
   // Kül Harmanı: compact spike in the thrust axis, a streak rather than a spray.
   [[0,-.13,-.025,0,1.45,.02,0,.102,.15,3],[0,-.013,-.018,0,1.85,.05,0,.110,.123,2],[0,.122,-.012,0,2.15,.08,0,.115,.095,2],[.019,.205,-.012,.09,2.35,.1,0,.094,.083,5]],
   // Vardek’in Tırnağı: outgoing point with an offset hooked tail dropping towards the shaft.
   [[-.02,-.045,.035,.15,.78,.14,3,.10,.144,3],[.115,.041,.092,.28,.12,-.36,7,.138,.112,2],[.195,-.023,-.069,.59,-.65,-.68,9,.162,.095,5],[.14,-.158,-.105,.48,-1.12,-.34,9,.14,.088,2]],
   // Yarık Güneş: left and right outward prongs with an off-axis downward core.
   [[-.137,.029,.053,-1.0,.70,.32,2,.126,.116,2],[.137,.029,.053,1.0,.70,.32,2,.126,.116,2],[0,-.02,-.09,0,.91,-.93,10,.144,.147,3],[.014,.136,.144,.04,1.15,.7,3,.11,.087,5]]
  ],
  cadi:[
   // Gök Sürgünü: an ascending serrated zipper in the bolt's plane.
   [[-.14,-.035,-.135,-.27,.72,.56,0,.103,.112,7],[.045,.012,-.015,.43,.91,.81,0,.108,.135,1],[-.065,.078,.144,-.13,.89,1.24,0,.116,.096,7],[.034,.143,.214,.29,.66,1.46,0,.100,.082,1]],
   // Dolu Çatalı: descending split prongs frame a brief upward fleck.
   [[-.148,.02,.082,-1.1,.72,-1.22,11,.14,.119,1],[.148,.02,.082,1.1,.72,-1.22,11,.14,.119,1],[0,-.032,-.035,0,.43,.58,2,.092,.129,7],[0,.11,.137,.05,.89,.77,3,.093,.087,4]],
   // Göğün Açık Gözü: a shallow triangle folds inward towards the contact.
   [[-.164,.047,.03,.88,.72,.64,0,.134,.108,7],[.158,.047,.03,-.87,.72,.64,0,.134,.108,4],[0,-.082,.185,0,.88,-.96,0,.142,.119,1],[0,.126,-.102,0,.44,.67,0,.118,.085,7]]
  ],
  rahip:[
   // Kül Orağı: low sweeping return, all fragments slip back along the blade.
   [[-.17,.092,-.14,1.45,-.78,-.32,4,.128,.107,6],[.005,.044,-.065,1.40,-.77,-.33,4,.123,.134,8],[.145,-.041,-.12,1.22,-.49,-.51,6,.117,.104,5],[.242,-.075,-.169,.93,-.33,-.67,7,.099,.078,6]],
   // Boş Çanın Orakçısı: a high strike then two offset, heavy falling clappers.
   [[.032,-.067,.075,.10,.23,-.07,0,.084,.155,2],[-.135,.055,.026,-.38,.35,-.72,16,.174,.126,6],[.125,.098,-.018,.42,.48,-.92,15,.163,.116,8],[.034,.160,-.108,.05,.71,-.79,14,.138,.086,6]],
   // Son Kandilin Tırpanı: tall wick tapers down and forward through the cut.
   [[.062,-.095,.264,-.31,.35,-.95,8,.111,.098,5],[.007,-.015,.110,-.28,.61,-1.16,8,.125,.119,8],[-.053,.071,-.041,-.15,.78,-1.32,9,.141,.142,6],[-.098,.135,-.134,-.13,1.04,-1.51,9,.116,.087,6]]
  ]
 };
 function weaponMotif216(c,it){
  const k=it?.km222,i=k?.tier-8;
  if(!it||it.uid||k?.cls!==c||k.slot!=='weapon'||!Number.isInteger(i)||i<0||i>2)return null;
  if(c==='dansci'&&it.cls===c&&it.m==='blades'&&it.base===DANCE245[i])return links216.dansci[i];
  if(c==='rahibe'&&it.cls===c&&it.m==='spear'&&it.base===SPEAR241[i])return links216.rahibe[i];
  if(c==='cadi'&&it.cls===c&&it.m==='wand'&&it.base===STORM246[i])return links216.cadi[i];
  if(c==='rahip'&&it.cls===c&&it.m==='scythe'&&it.base===EXTRA247.rahip[i])return links216.rahip[i];
  return null;
 }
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
  const item=P.eq?.weapon;
  casts.set(s,{action:active,cls:P.cls,item,motif:weaponMotif216(P.cls,item),zone:Z,step:a==='proj'?P.pc:s.combo});
 },0,'imza216');
 // 17'nin zaman tabanlı son vuruşu isabetsiz atışta da çalıyordu.
 // Şövalyenin zaten temasla çalışan Yarma bitirişi ve diğer beceriler korunur.
 finish17=function(){
  if(active&&P&&active.stamp===P.actStamp&&active.cls===P.cls&&P.cls!=='sovalye')return;
  return finish.apply(this,arguments);
 };
 function mark(e,c,step,fx,fz,motif){
  if(LOW||fxLv110()===0||!FX13.on||SET.nf12||KOR182.reduce.matches||e.rig?.root?.visible===false)return;
  const n=MID?3:4,focused=!!motif||c==='bekci'||c==='dansci',count=focused?(MID?3:c==='bekci'?5:4):n*2;
  if((PA.sparkCount||0)+count>PA.n*.075)return;
  PA.sparkCount=(PA.sparkCount||0)+count;
  const dx=e.x-fx,dz=e.z-fz,len=Math.hypot(dx,dz);
  const u=len?dx/len:Math.sin(P.face),v=len?dz/len:Math.cos(P.face);
  const radius=Math.min(.82,e.r||.34),x=e.x-u*radius*.7,z=e.z-v*radius*.7,y=Math.min(1.48,.63+radius);
  const power=step>=2?(focused?1.12:1.25):1,side=step===1?-1:1,col=signatures[c];
  for(let i=0;i<count;i++){
   const j=i>>1,t=(j+1)/n,d=(i&1?1:-1)*side;
   let a=0,b=0,h=0,da=0,db=0,dh=0,g=0,tint=col,life=.14+.065*t,size=.22-.06*t;
   if(motif){
    let k;[a,b,h,da,db,dh,g,life,size,k]=motif[i];
    a*=side;da*=side;tint=colors216[k];
   }else switch(c){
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
  const c=P?.cls;if(!CLS17.on||(c!=='bekci'&&c!=='dansci'&&c!=='rahibe'&&c!=='cadi'&&c!=='rahip'))return false;
  const q=contact(e,s,dmg,o);if(!q||q.focusDone||(!q.motif&&c!=='bekci'&&c!=='dansci'))return false;
  q.focusDone=true;return mark(e,c,q.step,o.fx,o.fz,q.motif);
 };
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const q=contact(e,s,dmg,o);if(!q)return;
  casts.delete(s);
  if(!CLS17.on)return;
  if(q.step===2&&q.cls!=='sovalye'&&!cue262.handled(s))snd17(q.cls+'_fin',.8);
  if(!q.focusDone)mark(e,q.cls,q.step,o.fx,o.fz,q.motif);
 },-2,'imza216');
}
