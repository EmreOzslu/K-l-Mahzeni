/* ================= 623 · Düşman algısı, pusu ve ortam =================
  7  · Algı: uyuyan düşman seni ancak önündeki 110°'lik koni içinde 9 m'den, 3 m'den yakınsa ya da gürültü yaparsan
       (beceri: 10 m, yakın dövüş vuruşu: 6 m) fark eder. Arkasından sessizce yaklaşıp ilk vuruşu sinsi vurursan %50 fazla
       hasar. Göz teması 4 sn kopar ve 10 m'den uzaksan son gördüğü yere gider, 6 sn arar, bulamazsa vazgeçer.
       Patron, bekçi, dalga/yarık düşmanı ve çağrılanlar hep eskisi gibi takip eder.
  8  · Pusu: 4. kattan sonra her katta en çok iki yakın dövüşçü toprağa gömülü bekler; 3,5 m'ye girince ya da vurulunca
       kalkar. İlk pusuda küçük bir yazı çıkar.
  13 · Ortam: okçu, patlayıcı fıçının 2,4 m yakınında duruyorsan fıçıyı vurur (fıçı önce 0,75 sn kızıl halkayla parlar).
       Vurulan okçu 1,2 sn yakındaki bir siperin (göz teması kesilen nokta) arkasına çekilir. Kapı kapatmak yapılamadı:
       oyunda kapanabilen kapı yok.
 Kapatma: SET.yz623=false. Çevrimiçi misafirde çalışmaz. */
const YZ623={T:0,snT:0,noise:0,nr:0,nx:0,nz:0,fq:0,ambSaid:0,barT:0,
 MIN:{algi:1,arama:2,pusu:4,fici:2,siper:3},
 on(){return YZ621.on()&&!(typeof SET!=='undefined'&&SET.yz623===false);},
 gate(k){if(!this.on())return false;const f=(typeof Z!=='undefined'&&Z&&(Z.ff||Z.floor))||1;if(f<(this.MIN[k]||1))return false;return typeof YZ625==='undefined'||YZ625.allow(k);},
 /* oyuncu bu düşmanı fark ettirmeden görebiliyor mu */
 sees(e){const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz);if(d<3+e.r)return true;
  if(this.noise>0&&Math.hypot(e.x-this.nx,e.z-this.nz)<this.nr)return true;
  if(d<9&&Math.abs(angDiff(Math.atan2(dx,dz),e.face||0))<.96)return true;return false;}
};
function exempt623(e){return !e||e.boss||e.guard||e.ev||e.breach||e.summon||e.ally||e.call622||e.mapBoss||e.lord;}

/* ---------- 7 · algı: yakınlık uyandırmasını süz ---------- */
{const _ag=aggro;aggro=function(e){
 if(e&&!e.aggro&&!e.dead&&YZ623.gate('algi')&&!exempt623(e)&&!(e.hp<e.max)&&!(e.ail&&(e.ail.curse>0||e.ail.cslow>0||e.ail.stunB>0))&&!e.amb623&&!YZ623.sees(e)){
  e.uw623=1;return;}
 if(e&&e.amb623)return;
 if(e)e.uw623=0;return _ag.apply(this,arguments);};}

/* ---------- basicAI: son görülen yer, arama, siper, fıçı ---------- */
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
 if(!YZ623.on()||!e||!e.d||e.boss||e.act||e.ch622)return _ba.apply(this,arguments);
 /* göz teması takibi */
 e.lc623=(e.lc623||0)-dt;if(e.lc623<=0){e.lc623=.3;e.ls623=losClear(e.x,e.z,P.x,P.z);}
 if(e.ls623){e.lk623x=P.x;e.lk623z=P.z;e.nl623=0;if(e.sr623){e.sr623=null;}}else e.nl623=(e.nl623||0)+dt;
 /* 13 · siper */
 const cv=e.cv623;if(cv){cv.t-=dt;const gx=cv.x-e.x,gz=cv.z-e.z,gd=Math.hypot(gx,gz);if(cv.t<=0||gd<.25)e.cv623=null;else{const st=e.spd*slow*dt*1.2;moveEnt(e,gx/gd*st,gz/gd*st,e.r);e.face=Math.atan2(dx,dz);return e.spd;}}
 /* 7 · iz kaybı */
 if(!exempt623(e)&&!NET.on&&YZ623.gate('arama')&&e.nl623>4&&d>(e.sr623?4:10)&&e.lk623x!=null){
  let s=e.sr623;if(!s){s=e.sr623={x:e.lk623x,z:e.lk623z,t:6,a:e.face||0};try{if(typeof growl==='function')growl(e);}catch(_){}}
  const gx=s.x-e.x,gz=s.z-e.z,gd=Math.hypot(gx,gz);
  if(gd>.6){const st=e.spd*slow*dt*.75;moveEnt(e,gx/gd*st,gz/gd*st,e.r);e.face=Math.atan2(gx,gz);return e.spd*.75;}
  s.t-=dt;s.a+=dt*1.6;e.face=s.a+Math.sin(s.a*2)*.6;
  if(s.t<=0){e.sr623=null;e.nl623=0;e.aggro=false;e.uw623=1;e.tm.al=1.5;e.lk623x=null;}
  return 0;}
 /* 13 · fıçı: okçu */
 if(e.d.ai==='ranged'&&YZ623.barT<=0&&e.cd<=0&&YZ623.gate('fici')&&Z.brk){
  for(const b of Z.brk){if(b.dead||!b.boom||b.aim623)continue;const pb=Math.hypot(P.x-b.x,P.z-b.z);if(pb>2.4)continue;const eb=Math.hypot(e.x-b.x,e.z-b.z);
   if(eb<4.2||eb>11||!losClear(e.x,e.z,b.x,b.z))continue;
   b.aim623=1;YZ623.barT=10;enemyAct(e,'shoot',.75);e.hitDone=1;e.face=Math.atan2(b.x-e.x,b.z-e.z);
   try{ringFx(b.x,b.z,0xff3010,.3,2.6,.75);sfx('zap');}catch(_){}
   after(.75,()=>{b.aim623=0;if(e.dead||(e.ail&&(e.ail.stunned>0||e.ail.frozen>0))||b.dead)return;try{breakProp(b);}catch(_){}});
   return 0;}}
 return _ba.apply(this,arguments);};}

function cover623(e){if(e.cv623||!YZ623.gate('siper'))return;for(let i=0;i<8;i++){const a=i*.785+(e.face||0),x=e.x+Math.sin(a)*1.9,z=e.z+Math.cos(a)*1.9;
 if(blocked(x,z,e.r)||!losClear(e.x,e.z,x,z))continue;if(!losClear(x,z,P.x,P.z)){e.cv623={x,z,t:1.2};return;}}}

/* ---------- 8 · pusu ---------- */
function ambush623(z){if(!z||z.p623||!YZ623.gate('pusu')||(typeof realFloor==='function'&&!realFloor(z)))return;z.p623=1;if(z.enemies.filter(e=>!e.dead).length<6)return;
 const I=typeof YZ625!=='undefined'?YZ625.I:.35,n=Math.random()<.4+.4*I?(Math.random()<.35+.3*I?2:1):0;if(!n)return;
 const L=z.enemies.filter(e=>!e.dead&&!e.aggro&&!e.boss&&!e.guard&&!e.summon&&!e.ev&&!e.breach&&e.rig&&e.rig.root&&['melee','charger','leaper','flank'].includes(e.d.ai)&&Math.hypot(e.x-P.x,e.z-P.z)>12);
 for(let i=0;i<n&&L.length;i++){const e=L.splice(Math.random()*L.length|0,1)[0];e.amb623=1;e.rise=1;e.rig.root.position.y=-2.2;}}
function ambTick623(){let live=0;for(const e of Z.enemies)if(!e.dead&&!e.summon)live++;
 for(const e of Z.enemies){if(!e.amb623||e.dead)continue;const d=Math.hypot(e.x-P.x,e.z-P.z);
 if(d<3.5||live<=2||e.hp<e.max||(e.ail&&e.ail.stunB>0)){e.amb623=0;e.aggro=true;e.rig.root.position.y=Math.max(e.rig.root.position.y,-1.1);
  try{sfx('slam');smoke(e.x,.2,e.z,8,[.18,.15,.12]);ringFx(e.x,e.z,0x806040,.2,1.6,.4);}catch(_){}
  if(!YZ623.ambSaid){YZ623.ambSaid=1;try{msg(T16('Pusu! Kül altından çıktılar','Ambush! They rise from the ash'));}catch(_){}}}
 else{e.rig.root.position.y=-2.2;e.rise=1;}}}

if(typeof ON!=='undefined'){
 ON.add('enemies',dt=>{if(!YZ623.on()||!Z||!Z.enemies)return;YZ623.noise=Math.max(0,YZ623.noise-dt);YZ623.barT=Math.max(0,YZ623.barT-dt);YZ623.snT-=dt;
  if(!Z.p623&&Z.enemies.length)ambush623(Z);ambTick623();},3,'yz623');
 ON.add('skill',()=>{if(!YZ623.on())return;YZ623.noise=.6;YZ623.nr=10;YZ623.nx=P.x;YZ623.nz=P.z;},-20,'yz623s');
 ON.add('preHit',(e,s,C)=>{if(!YZ623.on()||!e||!C||e.aggro||e.boss||!YZ623.gate('algi'))return;
  if(!YZ623.noise){YZ623.noise=.4;YZ623.nr=6;YZ623.nx=P.x;YZ623.nz=P.z;}
  const a=Math.atan2(P.x-e.x,P.z-e.z);if(Math.abs(angDiff(a,e.face||0))>1.4&&!e.amb623){C.m*=1.5;try{if(YZ623.snT<=0){YZ623.snT=20;msg(T16('Sinsi vuruş','Sneak attack'));}}catch(_){}}},12,'yz623h');
 ON.add('hit',(e)=>{if(!YZ623.on()||!e||e.dead||e.boss)return;if(e.d&&e.d.ai==='ranged'&&Math.random()<.5)cover623(e);},-21,'yz623c');
}
