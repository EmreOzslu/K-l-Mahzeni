/* 498 · Silah türü dövüş tarzını belirler: Kül Şövalyesi ve Fırtına Cadısı için 8'er silah sınıfı.
   Emre, 13 Ara: "hem şövalye için hem de cadı için 8 sınıf silah ve bu 8 sınıf silah için farklı dövüşme tarzı
   ... çift elli kılıç tek elli kılıç gürz ... asa-küre-uzun asa ... bazısı çok combo çok hareketli bazısı daha ağır ama güçlü".
   • Tür, kuşanılan eşyanın m alanından gelir (eski kayıtlardaki kılıç/balta/gürz/iki elli/asa/değnek/küre zaten türdür, göç yok).
     Yeni tabanlar ganimet havuzuna girer (BASES.weapon, kademe 0-4); nadirlik ve ek sistemi aynen çalışır.
   • Temel saldırı (Yarma / Kıvılcım Oku) her türde kendi kombo boyunu, ritmini, menzilini, yayını, vuruş sayısını,
     sersemletmesini, kaynak kazancını ve son vuruşunu alır. Cadıda tür vuruş biçimini de değiştirir: delen ok, patlayan
     ağır ok, yelpaze, zincir şimşek, hedefe yıldırım, yakın dövüş hançeri.
   • useSkill sıcak (kanca kapısı): sarmalanmaz; ON preSkill/postSkill ve skillInst kullanılır. Özgün kombo adımı (P.combo,
     P.pc) 436 öfke zinciri için sürdürülür: türün son vuruşu özgün son adıma eşlenir, 8'li zincir her türde sayar.
     Özgün adım hasar ve bekleme çarpanları (×1,8 / ×2,4 / ×2,3) önceden bölünür, yerine türün değeri konur; son vuruşun sersem artışı kalır.
   • 8'li zincir bitirişinin adı, boyu ve biçimi türe göre değişir (436 CL).
   • Gövde: 455'in gerçek hareket kaydı kliplerinden türe uygun olan vuruşa bağlanır (yalnız yerel oyuncu, LOW'da yok).
   • Online: silah türü netLook.wm ile zaten gider; 'sk' iletisine tür ve adım eklenir, uzak tekrar aynı biçimi çizer.
   Kare başına iş yok. Kapatma: SET.silah498=false (eski tek tarz geri gelir). */
const W498={
 /* d hasar · s hız · c klip · r/a menzil ve yay çarpanı/değeri · h vuruş sayısı · st sersem · step ileri adım · v savunmasız
    cadı: n mermi · sp yayılma · spd mermi hızı · life · pierce · expl patlama · nova kendi çevresi · strike hedefe yıldırım · chain */
 sword:{cls:'sovalye',n:['Tek Elli Kılıç','One-Handed Sword'],d:['Kalkanlı, dengeli üç vuruş','Balanced three hits behind a shield'],
  spd:1,r:2.4,arc:2.4,lunge:1,gen:1,H:[{d:1,s:1},{d:1,s:1,c:'kanli'},{d:1.8,s:.74,c:'alev'}]},
 great:{cls:'sovalye',n:['İki Elli Kılıç','Greatsword'],d:['Yavaş, geniş savuruşlar; uzun erim','Slow, wide sweeps with long reach'],
  spd:.78,r:3.1,arc:3,lunge:.8,gen:1.15,st:1.3,H:[{d:1.25,s:1,c:'yatay'},{d:1.25,s:1,c:'alev'},{d:2.6,s:.8,c:'ezici'}],
  fin:{n:['DEV KESİŞ','GIANT REND'],r:5.2,m:3.8,fw:1.6,kind:'slam'}},
 axe:{cls:'sovalye',n:['Savaş Baltası','War Axe'],d:['Orta hız, kritik vuruşa yatkın','Mid pace, prone to critical hits'],
  spd:.9,r:2.6,arc:2.5,lunge:1,gen:1.05,crit:5,H:[{d:1.05,s:1,c:'alev'},{d:1.05,s:1,c:'kanli'},{d:2,s:.8,c:'ezici'}],
  fin:{n:['CELLAT İNİŞİ','HEADSMAN FALL'],r:4.2,m:4,fw:1.4,kind:'slam'}},
 mace:{cls:'sovalye',n:['Gürz','Mace'],d:['Sersemletir, son vuruş zırhı kırar','Stuns; the last hit cracks armour'],
  spd:.88,r:2.3,arc:2.2,lunge:.9,gen:1.1,st:2,H:[{d:1,s:1,c:'kanli'},{d:1,s:1,c:'alev'},{d:2,s:.78,c:'deprem',v:.2}],
  fin:{n:['KEMİK KIRAN','BONE BREAKER'],r:4.6,m:3.6,fw:1.2,kind:'slam'}},
 hammer:{cls:'sovalye',n:['Savaş Çekici','War Hammer'],d:['İki ağır vuruş; ikincisi çevreyi döver','Two crushing blows; the second hits all around'],
  spd:.62,r:2.8,arc:2,lunge:.5,gen:1.3,st:2.6,H:[{d:1.5,s:1,c:'ezici'},{d:2.9,s:.8,c:'deprem',a:6.28,r:1.2}],
  fin:{n:['ÖRS DÜŞÜŞÜ','ANVIL FALL'],r:5.4,m:4.2,fw:1,kind:'blast'}},
 spear:{cls:'sovalye',n:['Mızrak','Spear'],d:['Uzun, dar dürtüşler; ileri atılır','Long narrow thrusts that step forward'],
  spd:1.05,r:3.7,arc:.8,lunge:1.5,gen:1,H:[{d:.85,s:1.1,c:'kilic',step:.35},{d:.85,s:1.1,c:'kilic',step:.35},{d:.85,s:1.1,c:'kilic',step:.35},{d:1.7,s:.85,c:'yatay',a:2.6,r:.92}],
  fin:{n:['KAZIK SIRASI','PIKE LINE'],r:3.8,m:3.4,fw:3.2,kind:'slam'}},
 blades:{cls:'sovalye',n:['Çifte Kılıç','Twin Blades'],d:['Altı hızlı ikili kesik; çok hareketli','Six fast double cuts; very mobile'],
  spd:1.55,r:2,arc:2.2,lunge:1.6,gen:.6,crit:3,H:[{d:.34,s:1,c:'zincir',h:2,step:.2},{d:.34,s:1,c:'kanli',h:2,step:.2},{d:.34,s:1,c:'zincir',h:2,step:.2},{d:.34,s:1,c:'kanli',h:2,step:.2},{d:.34,s:1,c:'zincir',h:2,step:.2},{d:.45,s:.85,c:'alev',h:3,a:6.28}],
  fin:{n:['KÜL KASIRGASI','ASH CYCLONE'],r:4.4,m:3.2,fw:0,kind:'whirl'}},
 flail:{cls:'sovalye',n:['Zincirli Topuz','Flail'],d:['Her yanı süpüren dönüşler','Spinning swings that sweep all around'],
  spd:.85,r:2.9,arc:6.28,lunge:.4,gen:1.1,st:1.4,H:[{d:.9,s:1,c:'yatay'},{d:.9,s:1,c:'yatay'},{d:.9,s:1,c:'yatay'},{d:1.7,s:.82,c:'deprem'}],
  fin:{n:['ZİNCİR ÇEMBERİ','CHAIN RING'],r:5,m:3.3,fw:0,kind:'whirl'}},
 wand:{cls:'cadi',n:['Değnek','Wand'],d:['Hızlı oklar; üçüncüsü deler','Quick bolts; the third pierces'],
  spd:1,gen:1,H:[{d:1,s:1,c:'firlat'},{d:1,s:1,c:'firlat'},{d:2.3,s:.77,c:'patlama',pierce:3}]},
 twand:{cls:'cadi',n:['Çifte Değnek','Twin Wands'],d:['Altı seri ok, sonunda yelpaze','Six rapid bolts, then a fan'],
  spd:1.7,gen:.65,H:[{d:.7,s:1,c:'firlat'},{d:.7,s:1,c:'firlat'},{d:.7,s:1,c:'firlat'},{d:.7,s:1,c:'firlat'},{d:.7,s:1,c:'firlat'},{d:.42,s:.8,c:'patlama',n:5,sp:.14}],
  fin:{n:['İKİZ ÇATLAK','TWIN CRACK'],r:4.6,m:3,fw:0,kind:'storm'}},
 staff:{cls:'cadi',n:['Asa','Staff'],d:['Delen oklar, sonunda hızlı mızrak','Piercing bolts, then a fast lance'],
  spd:.9,gen:1.1,H:[{d:1.1,s:1,c:'firlat',pierce:1},{d:1.1,s:1,c:'firlat',pierce:1},{d:2.4,s:.77,c:'asa',pierce:4,spd:22}],
  fin:{n:['GÖK MIZRAĞI','SKY LANCE'],r:4.8,m:3.2,fw:2,kind:'storm'}},
 lstaff:{cls:'cadi',n:['Uzun Asa','Long Staff'],d:['İki ağır, uzağa giden patlayan ok','Two heavy long-range exploding bolts'],
  spd:.6,gen:1.25,range:18,H:[{d:1.6,s:1,c:'patlama',spd:13,life:1.6,expl:1.6},{d:3.1,s:.8,c:'patlama',spd:13,life:1.6,expl:2.6}],
  fin:{n:['YILDIRIM SÜTUNU','THUNDER PILLAR'],r:5.6,m:3.6,fw:4,kind:'storm'}},
 orb:{cls:'cadi',n:['Küre','Orb'],d:['Yavaş, her şeyi delen küreler; mana yağdırır','Slow orbs that pierce all; rich in mana'],
  spd:.85,gen:1.5,H:[{d:.9,s:1,c:'burst',spd:8,life:2.2,pierce:99},{d:.9,s:1,c:'burst',spd:8,life:2.2,pierce:99},{d:.9,s:1,c:'burst',spd:8,life:2.2,pierce:99},{d:1.3,s:.8,c:'yuksel',spd:8,life:2.2,pierce:99,nova:3.2}],
  fin:{n:['FIRTINA GÖZÜ','EYE OF THE STORM'],r:5.8,m:3,fw:0,kind:'nova'}},
 tome:{cls:'cadi',n:['Büyü Kitabı','Tome'],d:['Üçlü yelpaze, sonunda zincir şimşek','Three-bolt fans, then chain lightning'],
  spd:.85,gen:1.1,range:11,H:[{d:.5,s:1,c:'cagir',n:3,sp:.22},{d:.5,s:1,c:'cagir',n:3,sp:.22},{d:2.6,s:.78,c:'patlama',chain:5}],
  fin:{n:['SON SAYFA','LAST PAGE'],r:5,m:3.2,fw:0,kind:'nova'}},
 scepter:{cls:'cadi',n:['Hükümdar Asası','Scepter'],d:['Hedefe gecikmeli yıldırım; sersemletir','Delayed lightning on the target; stuns'],
  spd:.7,gen:1.2,range:11,H:[{d:1.35,s:1,c:'yuksel',strike:1.8},{d:2.6,s:.8,c:'burst',strike:2.8,st:2}],
  fin:{n:['TAHT HÜKMÜ','THRONE VERDICT'],r:5.4,m:3.5,fw:3,kind:'storm'}},
 athame:{cls:'cadi',n:['Kurban Hançeri','Ritual Dagger'],d:['Yakın dövüş kesikleri; bol mana','Close-range cuts; plenty of mana'],
  spd:1.45,gen:2.2,lunge:1.4,arcR:2.1,arcA:2.4,H:[{d:.6,s:1,c:'mizrak',step:.25},{d:.6,s:1,c:'mizrak',step:.25},{d:.6,s:1,c:'mizrak',step:.25},{d:1.1,s:.82,c:'burst',nova:2.6}],
  fin:{n:['KAN ADAĞI','BLOOD OFFERING'],r:4.4,m:3.4,fw:0,kind:'whirl'}}
};
/* yeni tabanlar: [ad, kademe, imp] */
const WB498={
 sovalye:{
  hammer:[['Savaş Çekici',0,{physFlat:[7,12],aspd:[-6,-6]}],['Örs Çekici',2,{physFlat:[11,18],stunP:[20,20]}],['Kıyamet Çekici',4,{physFlat:[20,32],aspd:[-6,-6]}]],
  spear:[['Mızrak',0,{physFlat:[5,9],crit:[2,2]}],['Kül Kargısı',2,{physFlat:[8,14]}],['Kıyamet Kargısı',4,{physFlat:[14,23],crit:[2,2]}]],
  blades:[['Çifte Kılıç',0,{physFlat:[3,6],aspd:[6,6]}],['Kül Pençeleri',2,{physFlat:[6,11],crit:[3,3]}],['Kıyamet İkizleri',4,{physFlat:[11,18],aspd:[6,6]}]],
  flail:[['Zincirli Topuz',0,{physFlat:[5,9],stunP:[15,15]}],['Kemik Topuzu',2,{physFlat:[8,14],stunP:[20,20]}],['Kıyamet Topuzu',4,{physFlat:[15,24],stunP:[25,25]}]],
  mace:[['Demir Gürz',1,{physFlat:[7,11],stunP:[20,20]}],['Kıyamet Gürzü',4,{physFlat:[15,24],stunP:[30,30]}]]},
 cadi:{
  lstaff:[['Uzun Asa',0,{physFlat:[2,4],spellP:[20,30]}],['Gök Asası',2,{spellP:[30,42]}],['Kıyamet Uzun Asası',4,{spellP:[46,60]}]],
  twand:[['Çifte Değnek',0,{spellP:[16,24],cspd:[8,8]}],['İkiz Şimşek',2,{spellP:[24,34],cspd:[10,10]}],['Fırtına İkizleri',4,{spellP:[34,46],cspd:[10,10]}]],
  tome:[['Büyü Kitabı',0,{spellP:[16,24],mana:[10,20]}],['Fırtına Defteri',2,{spellP:[26,36],lightP:[8,12]}],['Kıyamet Kitabı',4,{spellP:[38,50],mana:[20,30]}]],
  scepter:[['Hükümdar Asası',1,{spellP:[22,30],stunP:[15,15]}],['Taht Asası',3,{spellP:[32,44],stunP:[20,20]}],['Kıyamet Hükmü',4,{spellP:[40,54]}]],
  athame:[['Kurban Hançeri',0,{physFlat:[3,6],spellP:[14,20]}],['Kan Bıçağı',2,{physFlat:[5,9],spellP:[22,30]}],['Kıyamet Hançeri',4,{physFlat:[8,14],spellP:[32,42]}]]}
};
for(const cls in WB498)for(const m in WB498[cls])for(const[n,t,imp]of WB498[cls][m])if(!BASES.weapon.some(b=>b.n===n))BASES.weapon.push({n,m,cls,t,imp});
/* yeni türlerin tutuşu bilinen bir türünkine yaslanır; model 498'in */
const WALIAS498={lstaff:'staff',twand:'wand',tome:'orb',scepter:'wand',athame:'wand'};
const SILAH498=(()=>{
 const on=()=>SET.silah498!==false&&MODE==='play'&&!!P&&!P.dead;
 const T=a=>typeof LANG12!=='undefined'&&LANG12==='en'?a[1]:a[0];
 const S={k:-1,t:0,w:null,cur:null,rem:null,save:null,gap0:null,cl0:{}};
 function wtype(){const w=P?.eq?.weapon,m=w?(w.m||(baseOf(w.base)||{}).m):null;const d=m&&W498[m];return d&&d.cls===P.cls?m:null;}
 function basic(){const key=P.load?.[0],sk=key&&SKILLS[key];if(!sk||sk.cost>0)return null;
  if(P.cls==='sovalye'&&sk.a==='arc')return sk;if(P.cls==='cadi'&&sk.a==='proj')return sk;return null;}
 /* özgün adım çarpanları: [hasar, sersem, bekleme, anim süresi] */
 function orig(c){if(P.cls==='cadi')return c===2?[2.3,1,1.3,1]:[1,1,1,1];return c===3?[2.4,2.5,1.5,1.35]:c===2?[1.8,2,1.35,1.2]:[1,1,1,1];}
 /* 455 klibi (yalnız omurga/kol): vuruşa ağırlıkla biner */
 function clip(k){
  try{const M=typeof MOCAP455!=='undefined'?MOCAP455:null;if(!k||!M||!M.on())return;const d=MOCAP455_DATA[P.cls]?.[k];if(!d)return;
   if(!d.f){const s=atob(d.q),n=s.length>>1,f=new Float32Array(n);for(let i=0;i<n;i++){let v=s.charCodeAt(2*i)|s.charCodeAt(2*i+1)<<8;if(v>32767)v-=65536;f[i]=v/32767;}d.f=f;d.k=k;}
   M.cur=d;M.last=k;M.cast={player:P,rig:P.rig,zone:Z,stamp:P.actStamp,skill:P.actSk,tempo:0};}catch(e){}
 }
 /* 436 bitirişi türe göre */
 function fin(m){
  try{const CL=ZINCIR436.CL,c=P.cls;if(!(c in S.cl0))S.cl0[c]=CL[c];const W=m&&W498[m],o=S.cl0[c];
   CL[c]=W&&W.fin?(W.fx||(W.fx=Object.assign({},o,W.fin,{n492:W.fin.n}))):o;}catch(e){}
 }
 /* beceri örneğine türün vuruşunu uygula (yerel ya da uzak tekrar) */
 function shape(s,m,k,c,local){
  const W=W498[m],h=W&&W.H[k];if(!h)return;
  const O=local?orig(c):[1,1,1,1],dm=W.dmg||1;
  for(const e of ELS)s.pk[e]*=h.d*dm/O[0];s.total=s.pk.phys+s.pk.fire+s.pk.cold+s.pk.light;
  s.stun*=(W.st||1)*(h.st||1);s.crit+=W.crit||0;if(h.v)s.vuln=Math.max(s.vuln||0,h.v);
  const p=Object.assign({},s.p);
  if(W.cls==='sovalye'){p.r=(W.r||2.4)*(h.r||1);p.arc=h.a||W.arc||2.4;p.hits=h.h||1;s.range=Math.max(3,p.r+.6);}
  else{
   if(local&&c===2)s.pierce-=3;/* useSkill son adımda +3 ekler */
   s.pierce+=h.pierce||0;if(h.n){s.proj=h.n+Math.max(0,s.proj-1);p.spread=h.sp||.17;}
   if(h.spd)p.spd=h.spd;if(h.life)p.life=h.life;if(h.expl)p.expl=h.expl;
   if(W.range)s.range=W.range;
   const mode=W.arcR?'arc':h.strike?'strike':h.chain?'chain':null;
   if(mode==='arc'){p.r=W.arcR;p.arc=W.arcA;p.hits=1;s.range=3;}
   if(h.chain)s.chains=Math.max(s.chains||0,h.chain);
   if(mode||h.nova)s.w498={mode,nova:h.nova||0,r:h.strike||0};
  }
  s.p=p;s.wt498=m;s.wk498=k;
 }
 {const _si=skillInst;skillInst=function(key){const s=_si.apply(this,arguments);
  try{if(s){const C=S.cur;if(C&&key===C.key)shape(s,C.m,C.k,C.c,true);else if(S.rem&&key===S.rem.key&&W498[S.rem.m])shape(s,S.rem.m,S.rem.k,-1,false);}}catch(e){}
  return s;};}
 /* deneme öncesi: adımı seç, özgün adımı eşle (öncelik 439'dan önce: atılma payı) */
 ON.add('preSkill',idx=>{
  S.cur=null;S.save=null;
  try{
   const A=typeof AKICI439!=='undefined'?AKICI439:null;if(A&&S.gap0==null)S.gap0=A.CFG.gap;
   if(idx!==0||!on()||Z?.kind==='town'||P.rollAtkT>0||P.riding){if(A)A.CFG.gap=S.gap0;return;}
   const sk=basic(),m=sk&&wtype();if(!m){if(A)A.CFG.gap=S.gap0;fin(null);return;}
   const W=W498[m],L=W.H.length,now=performance.now();
   const k=S.w===m&&S.k>=0&&S.k<L-1&&now-S.t<(W.win||.5)*1000?S.k+1:0;/* pencere bekleme bitince başlar: ağır silahta kombo kopmaz */
   const N=P.cls==='cadi'?3:(hasM('combo4')?4:3),c=k===L-1?N-1:k===0?0:1;
   S.save=[P.combo,P.comboT,P.pc];
   if(c===0)P.comboT=0;else{P.comboT=1;if(P.cls==='cadi')P.pc=(c+2)%3;else P.combo=(c-1+N)%N;}
   S.cur={key:P.load[0],m,k,c,L,sk};
   if(A)A.CFG.gap=S.gap0*(W.lunge||1);fin(m);
  }catch(e){S.cur=null;}
 },10,'silah498');
 ON.add('postSkill',(idx,r)=>{
  const C=S.cur;S.cur=null;if(!C)return;
  try{
   if(!r){if(S.save){P.combo=S.save[0];P.comboT=S.save[1];P.pc=S.save[2];}return;}
   const W=W498[C.m],h=W.H[C.k],O=orig(C.c);
   const b0=P.busy||0,b1=b0/O[2]/((W.spd||1)*(h.s||1));P.busy=b1;
   S.w=C.m;S.k=C.k;S.t=performance.now()+b1*1000;
   if(P.actDur>0&&b0>0)P.actDur=clamp(P.actDur/O[3]*(b1/(b0/O[2])),.24,C.k===C.L-1?.9:.7);
   if(C.sk.gen&&!ST.bloodMagic){const g=C.sk.gen*((W.gen||1)-1);P.mp=clamp(P.mp+g,0,ST.maxMp);}
   clip(h.c);
   if(h.step&&!P.leap&&!P.dashS){const n=3,[fx,fz]=fwd(),d=h.step/n;for(let i=0;i<n;i++)after(.02+i*.03,()=>{if(!P.dead&&!(P.roll>0))moveEnt(P,fx*d,fz*d,.3);});}
  }catch(e){}
 },0,'silah498');
 /* online: 'sk' iletisine tür ve adım; uzak tekrar aynı biçim */
 {const _bc=bcast;bcast=function(m){try{if(m&&m.k==='sk'&&S.cur&&m.key===S.cur.key){m.w498=S.cur.m;m.h498=S.cur.k;}}catch(e){}return _bc.apply(this,arguments);};}
 {const _ns=netSkill;netSkill=function(m){const pr=S.rem;S.rem=m&&m.w498&&W498[m.w498]?{key:m.key,m:m.w498,k:m.h498|0}:null;try{return _ns.apply(this,arguments);}finally{S.rem=pr;}};}
 /* cadı biçimleri */
 function strike(s,t){const w=s.w498,[x,z]=tpos(t,6),r=w.r||1.8;
  ringFx(x,z,ELFX[s.sk.el]||0xc0b0ff,.2,r,.28,.2,.6);
  after(.22,()=>{try{boltFx([[x+R(-.4,.4),9,z+R(-.4,.4)],[x,.2,z]],ELFX[s.sk.el]||0xc0b0ff,null,true);circleAt(x,z,s,r,1,false);}catch(e){}});}
 {const _p=ARCH.proj;ARCH.proj=function(s,t){const w=s&&s.w498;if(!w)return _p.apply(this,arguments);
  if(w.mode==='arc')ARCH.arc(s,t);else if(w.mode==='strike')strike(s,t);else if(w.mode==='chain')ARCH.chain(s,t);else _p.apply(this,arguments);
  if(w.nova){const x=P.x,z=P.z;after(.12,()=>{try{circleAt(x,z,s,w.nova,1,false);}catch(e){}});}
 };}
 /* çifte kılıçta kalkan sırta */
 const blades498=r=>!!(r&&r.wm10==='blades'&&r.weaponL10&&r.shield&&SET.silah498!==false);
 try{if(typeof SIRTKALKAN388!=='undefined'){const g=SIRTKALKAN388.grip;SIRTKALKAN388.grip=function(r){return blades498(r)||g.apply(this,arguments);};}}catch(e){}
 /* çizimden hemen önce: sol eldeki kalkan gizlenir, 388 onu sırta asar (kalkan iki kılıçla çakışmaz) */
 if(typeof u170==='function'){const _u=u170;u170=function(r){if(blades498(r))r.shield.visible=false;return _u.apply(this,arguments);};}
 {const _w=wpnW10;wpnW10=function(){try{const w=P.eq&&P.eq.weapon,m=w&&(w.m||(baseOf(w.base)||{}).m);if(m==='blades'||m==='twand'||m==='athame'||m==='tome'||m==='scepter')return 0;if(m==='flail')return 2;}catch(e){}return _w.apply(this,arguments);};}
 return {on,S,shape,wtype,T,fin};
})();
/* ---- modeller ---- */
function mesh498(m,col){
 const g=new THREE.Group(),metal=mkMat(col||0xa8a8b0,{m:.75,r:.32}),wood=mkMat(0x4a3020),dark=mkMat(0x2a2420,{m:.4}),glow=new THREE.MeshBasicMaterial({color:col||0x9fb4ff});
 switch(m){
  case'lstaff':mesh(RG.box,wood,g,0,0,.62,.05,.05,2.05);mesh(RG.sph,glow,g,0,0,1.62,.12);mesh(RG.tor,metal,g,0,0,1.62,.17,.17,.17);mesh(RG.box,metal,g,0,0,1.42,.09,.09,.08);break;
  case'wand1':mesh(RG.box,mkMat(0xd8ccb0),g,0,0,.25,.04,.04,.55);mesh(RG.sph,glow,g,0,0,.55,.06);break;
  case'tome':{const c=mkMat(0x5a1a22,{r:.7});mesh(RG.box,c,g,0,.05,.12,.24,.07,.3);mesh(RG.box,mkMat(0xe8dcc0),g,.01,.05,.12,.22,.075,.28);mesh(RG.box,metal,g,-.12,.05,.12,.02,.08,.3);mesh(RG.sph,glow,g,0,.1,.12,.045);break;}
  case'scepter':mesh(RG.box,metal,g,0,0,.36,.04,.04,.76);mesh(RG.oct,metal,g,0,0,.8,.1);mesh(RG.sph,glow,g,0,0,.9,.065);for(let i=0;i<4;i++){const a=i/4*6.283;const s=mesh(RG.cone,dark,g,Math.cos(a)*.08,Math.sin(a)*.08,.84,.02,.1,.02);s.rotation.x=Math.PI/2;}mesh(RG.box,dark,g,0,0,.04,.1,.05,.05);break;
  case'athame':{mesh(RG.box,dark,g,0,0,.02,.045,.045,.18);mesh(RG.box,metal,g,0,0,.13,.16,.03,.04);const b=mesh(RG.box,metal,g,0,.01,.33,.05,.018,.38);b.rotation.x=-.08;mesh(RG.box,glow,g,0,.035,.33,.012,.005,.34);break;}
  default:return weaponMesh(m,col);
 }
 return g;
}
{const _sw=setWeapon;setWeapon=function(r,m,col){
 try{if(r&&r.weaponL498){r.weaponL498.parent&&r.weaponL498.parent.remove(r.weaponL498);r.weaponL498=null;}if(r)r.wm498=m;}catch(e){}
 const A=WALIAS498[m];if(!A)return _sw.apply(this,arguments);
 const out=_sw.call(this,r,A,col);
 try{const g=r&&r.weapon;if(g){for(const c of g.children.slice()){g.remove(c);c.traverse(o=>{if(o.geometry&&o.geometry.dispose&&!Object.values(RG).includes(o.geometry))o.geometry.dispose();o.material&&o.material.dispose&&o.material.dispose();});}const mine=mesh498(m==='twand'?'wand1':m,col);for(const c of mine.children.slice())g.add(c);g.userData.w498=m;}
  if(m==='twand'&&r.handL){const w2=mesh498('wand1',col);w2.scale.x=-1;r.handL.add(w2);r.weaponL498=w2;}}catch(e){}
 return out;};}
/* ---- simgeler ---- */
const WIC498={
 spear:'<path d="M5 19L17 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M15 5L20 4L19 9Z" fill="currentColor"/>',
 blades:'<path d="M6 18L15 5L16 7L8 19Z M18 18L9 5L8 7L16 19Z" fill="currentColor"/>',
 flail:'<path d="M5 20L10 15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M10 15Q12 11 13 10" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.4 1"/><circle cx="15.5" cy="7.5" r="3.4" fill="currentColor"/>',
 lstaff:'<path d="M6 21L17 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="18" cy="4.8" r="2.3" fill="currentColor"/>',
 twand:'<path d="M5 19L12 8M19 19L12 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12.6" cy="6.6" r="1.6" fill="currentColor"/>',
 tome:'<path d="M5 5H11L12 6L13 5H19V18H13L12 19L11 18H5Z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12 6V19" stroke="currentColor" stroke-width="1.1"/>',
 scepter:'<path d="M8 20L15 9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M14 4L19 6L18 10L14 11L12 8Z" fill="currentColor"/>',
 athame:'<path d="M6 18L9 15M8 13L11 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M10 14Q15 6 20 4Q17 10 10 14Z" fill="currentColor"/>'
};
for(const k in WIC498)if(!IICON[k])IICON[k]=WIC498[k];
try{if(typeof IP12!=='undefined')for(const[k,a]of[['lstaff','staff'],['athame','dagger']])if(!IP12[k]&&IP12[a])IP12[k]=IP12[a];}catch(e){}
/* ---- ipucu: tür ve tarz ---- */
{const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);
 try{if(it&&it.kind==='gear'&&it.slot==='weapon'){const m=it.m||(baseOf(it.base)||{}).m,W=m&&W498[m];
  if(W){const T=SILAH498.T,line=`<div class="md w498"><b>${esc(T(W.n))}</b> · ${esc(T(W.d))} · ${T(['Kombo','Combo'])} ${W.H.length}</div>`;
   h=h.replace(/(<div class="bs">[\s\S]*?<\/div>)/,'$1'+line);}}}catch(e){}
 return h;};}
/* İngilizce eşya adları (sözcük sözcük çeviri) */
try{if(typeof EN12D!=='undefined'&&EN12D.itW)Object.assign(EN12D.itW,{Çekici:'Hammer',Örs:'Anvil',Mızrak:'Spear',Kargısı:'Pike',Çifte:'Twin',Kılıç:'Sword',Pençeleri:'Claws',İkizleri:'Twins',Zincirli:'Chained',Topuz:'Flail',Topuzu:'Flail',Kemik:'Bone',Demir:'Iron',Gürz:'Mace',Gürzü:'Mace',Uzun:'Long',Asa:'Staff',Asası:'Staff',Gök:'Sky',Değnek:'Wand',İkiz:'Twin',Şimşek:'Lightning',Büyü:'Spell',Kitabı:'Tome',Defteri:'Grimoire',Hükümdar:'Sovereign',Taht:'Throne',Hükmü:'Verdict',Kurban:'Ritual',Hançeri:'Dagger',Kan:'Blood',Bıçağı:'Knife'});}catch(e){}
