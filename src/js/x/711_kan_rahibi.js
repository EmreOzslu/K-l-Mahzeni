/* 711 · V9-B02 · Kan Rahibi oynanır. Büyüyü canıyla öder:
     Bedel  : beceri bedeli can'dan gider (bedel × %0,35 azami can). Can yetmezse beceri çıkmaz; kendini öldüremez.
     Kan borcu: ödediğin can 6 sn "borç" olarak bekler. Kemik Kesik vuruşu borcun %20'sini, öldürme %45'ini geri getirir.
     Ruh    : ödedikçe ve biçtikçe dolar. Dolunca sıradaki beceri bedava ve 1,7 kat vurur.
   5 çekirdek beceri (Kemik Kesik, Kan Mızrakları, Kan Gölü, Kan Dalgası, Ceset Patlatma) ilk 4 seviyede; başka sınıfta karşılığı yok.
   Yollar: Kan Lordu (öldürme borcu tümden siler, dolu Ruh çevreyi yarar) · Veba Taşıyıcı (ölen düşman kan gölü bırakır). Kapatma: ?c711=0 */
const RAHIP711=(()=>{
 const S={debt:0,t:0,ruh:0,surge:0,pools:0,paid:0,back:0};
 const me=()=>typeof P!=='undefined'&&P&&P.cls==='rahip';
 if(!acik710(711))return{S,me};
 {const _cp=classPlayable406;classPlayable406=function(c){return c==='rahip'||_cp.apply(this,arguments);};}
 const K=SKILLS;Object.assign(K.r_kanmizrak,{lvl:1,cost:14});K.r_kangolu.lvl=2;K.r_dalga.lvl=3;K.r_ceset.lvl=4;K.r_iskelet.lvl=6;K.r_mizrak.lvl=10;K.r_kemikzirh.lvl=8;K.r_curume.lvl=12;K.r_buyucu.lvl=16;
 const C=CLASSES.rahip;C.load=['r_kesik','r_kanmizrak',null,null,null];C.sk.sort((a,b)=>K[a].lvl-K[b].lvl);
 C.d=T16('Büyüyü canıyla öder, biçerek geri alır. Ne kadar kanarsa o kadar sert vurur.','Pays for spells in life and reaps it back. The more it bleeds, the harder it hits.');
 try{CLASS_FANTASY523.rahip=[C.d,C.d];}catch(_){}
 K.r_kesik.d=T16('Tırpanla geniş bir kesik. Vurdukça kan borcunu geri alır, Ruh doldurur.','A wide scythe cut. Each hit reaps back your blood debt and fills Spirit.');
 PATHS.rahip.a.n=T16('Kan Lordu','Blood Lord');PATHS.rahip.b.n=T16('Veba Taşıyıcı','Plague Bearer');
 PATHS.rahip.a.d=T16('Öldürmek kan borcunu tümüyle siler. Ruh dolunca çevrendekiler yarılır. Can ve can çalma artar.','A kill clears your whole blood debt. Full Spirit tears those around you. More life and leech.');
 PATHS.rahip.b.d=T16('Ölen düşman kan gölü bırakır; göl basanı eritir. Borcun daha geç döner. Hasar artar.','The dead leave pools of blood that melt whoever steps in. Debt returns slower. More damage.');
 const pct=c=>ST.maxHp*c*.0035;
 /* can bedelini bilen yerler (arayüz, düğme karartma) için: kaynağı Ruh ama ödeme candan */
 {const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);if(me())ST.bloodMagic=1;return r;};}
 function heal(v){v=Math.min(v,S.debt,ST.maxHp-P.hp);if(!(v>0))return;P.hp+=v;S.debt-=v;S.back+=v;}
 function ruh(v){const was=S.ruh;S.ruh=Math.min(100,S.ruh+v);if(S.ruh>=100&&was<100){sfx('phase');flashFx(P.x,1.1,P.z,0xd01030,2.4,.35);msg(T16('<b style="color:#ff5a7a">Ruh doldu</b> · sıradaki beceri bedava','<b style="color:#ff5a7a">Spirit is full</b> · next skill is free'));}}
 ON.add('cost',c=>{if(!me())return undefined;
  if(S.ruh>=100){S.ruh=0;S.surge=1.4;
   if(P.path==='a'&&inDungeon()){const s=skillInst('r_dalga');after(.12,()=>{if(P.dead)return;ringFx(P.x,P.z,0xd01030,.4,3.6,.45);hitArea(P.x,P.z,3.6,s,.8,{kb:3});});}
   return true;}
  const h=pct(c);if(P.hp-h<Math.max(1,ST.maxHp*.08)){if(P.noMana<=0){msg(T16('Canın yetmiyor · önce biç','Not enough life · reap first'));P.noMana=1.5;}return false;}
  P.hp-=h;S.debt+=h;S.paid+=h;S.t=P.path==='b'?8:6;ruh(c*1.1);if(!LOW)blood(P.x,1,P.z,4);return true;},20,'rahip711');
 ON.add('preHit',(e,s,C)=>{if(S.surge>0&&me()&&s&&s.key&&s.key!=='r_kesik')C.m*=1.7;},0,'rahip711');
 ON.add('hit',(e,s)=>{if(!me()||!s||s.key!=='r_kesik')return;ruh(4);heal(S.debt*(P.path==='b'?.14:.2));},0,'rahip711');
 ON.add('kill',e=>{if(!me())return;ruh(e.rar>=2?12:5);heal(S.debt*(P.path==='a'?1:P.path==='b'?.3:.45));
  if(P.path==='b'&&inDungeon()&&S.pools<4){S.pools++;hazard({kind:'blood',own:'p',x:e.x,z:e.z,r:1.7,t:3.5,s:skillInst('r_kangolu'),mult:.45});after(3.5,()=>{S.pools=Math.max(0,S.pools-1);});}},0,'rahip711');
 XTICK.push(dt=>{if(!me()||MODE!=='play')return;if(S.surge>0)S.surge-=dt;if(S.t>0){S.t-=dt;if(S.t<=0)S.debt=0;}
  if(P.dead){S.debt=0;S.ruh=0;}P.mp=ST.maxMp*S.ruh/100;});
 return{S,me,pct};
})();
