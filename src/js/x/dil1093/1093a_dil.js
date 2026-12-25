/* 1093 · Kuyunun dili (öneri 18): Fırtına Cadısı büyüsünü seçmez, cümlesini kurar. "Vurulursam, vuran donar."
   Cümle    koşul + özne + yüklem, isterse bir belirteç. Koşul gerçekleşince cümle kendiliğinden söylenir, mana yakar. 4, 14 ve 26. seviyede birer cümle.
   Kelime   satın alınmaz, yaşanarak öğrenilir: çatlatmayı donmuş düşman öldürerek, unutmayı ölerek (KEL.*.o).
   Sözdizimi bozuk cümle de yazılabilir. Karşılığı olmayan zamir, ölüye verilen emir, kendine gelmek. Bozuk cümle elinde patlar: yakınındakileri çok sert, seni de biraz.
   Zincir   bir cümlenin dondurduğu, "biri donarsa" diyen başka cümleyi söyletir. Üç halkadan sonra dil dolanır ve patlar.
   "Ben" de bir öznedir: donarsan kimse sana dokunamaz, yanarsan çevreni de yakarsın.
   Kayıt P.dil1093={k:{kelime:1},s:{sayaç:n},c:[[koşul,özne,yüklem,belirteç]]}. Halka 1093b, pencere 1093c. Kapatma: ?c1093=0 */
PERSIST.push('dil1093');
const DIL1093=(()=>{
 const AK=acik710(1093),T2=(a,b)=>T16(a,b),EN_=()=>T16(0,1)===1,S={err:null,der:0,bek:[0,0,0],don:{},n:0,dur:0,x:0,z:0,az:0,uc:0,son:null,bozuk:0,soyle:null};
 const cadi=()=>AK&&!!P&&P.cls==='cadi',usta=()=>!!(SET.nf12||KOR182.reduce.matches);
 /* ---------- kelimeler ----------
    t: gösterilen [TR,EN] · o: nasıl öğrenilir [sayaç, kaç kez, TR, EN]; yoksa baştan bilinir
    koşul · z: koşulun getirdiği taraf [TR yalın, TR tamlayan, EN]; yoksa zamir boşta kalır · b: bekleme (sn) · m: ölü mü */
 const KEL={
  k:{
   vurulursam:{t:['Vurulursam','If I am struck'],z:['vuran','vuranın','the striker'],b:1.6},
   oldururse:{t:['Öldürürsem','If I kill'],z:['ölen','ölenin','the dead'],b:1,m:1},
   vurursam:{t:['Vurursam','If I strike'],z:['vurulan','vurulanın','the struck'],b:2.6,o:['isabet',150,'Büyün 150 kez değsin','Land 150 spell hits']},
   kacarsam:{t:['Kaçarsam','If I roll'],b:2.2,o:['takla',25,'25 kez yuvarlan','Roll 25 times']},
   durursam:{t:['Kıpırdamazsam','If I stand still'],b:3,o:['durus',10,'10 kez iki saniye kıpırdama, düşman yakınındayken','Stand still for two seconds with an enemy near, 10 times']},
   azalirsa:{t:['Canım azalırsa','If my life runs low'],b:14,o:['dip',3,'3 kez canın üçte birin altına insin ve yaşa','Drop below a third of your life and live, 3 times']},
   donarsa:{t:['Biri donarsa','If someone freezes'],z:['donan','donanın','the frozen one'],b:1.4,o:['dondur',20,'20 düşman dondur','Freeze 20 enemies']},
   yanarsa:{t:['Biri yanarsa','If someone burns'],z:['yanan','yananın','the burning one'],b:1.4,o:['yak',30,'30 düşman tutuştur','Set 30 enemies alight']},
   uclerse:{t:['Üçü yaklaşırsa','If three come close'],b:4,o:['cevre',12,'12 kez üç düşman birden dibine girsin','Have three enemies reach you at once, 12 times']}},
  o:{
   o:{t:['o','they']},cevrem:{t:['çevremdekiler','those around me']},yakin:{t:['en yakındaki','the nearest']},
   ben:{t:['ben','I'],o:['yara',40,'40 yara al','Take 40 wounds']},
   cevre:{t:['onun çevresi','those around them'],o:['seckin',10,'10 seçkin öldür','Kill 10 elites']},
   uzak:{t:['en uzaktaki','the farthest'],o:['uzaktan',30,'Sekiz metreden uzaktaki 30 düşmanı öldür','Kill 30 enemies from beyond eight metres']},
   hepsi:{t:['herkes','everyone'],o:['patron',1,'Bir patron öldür','Kill a boss']}},
  e:{
   donar:{t:['donar','freezes','freeze'],b:['donarım','freeze'],r:'#8fdcf0',el:'cold',c:7},
   yanar:{t:['yanar','burns','burn'],b:['yanarım','burn'],r:'#ff8a3a',el:'fire',c:7},
   catlar:{t:['çatlar','shatters','shatter'],b:['çatlarım','shatter'],r:'#d8c8a8',el:'phys',c:8,o:['kir',12,'12 donmuş düşman öldür','Kill 12 frozen enemies']},
   carpilir:{t:['çarpılır','is struck by lightning','are struck by lightning'],b:['çarpılırım','am struck by lightning'],r:'#c8a8ff',el:'light',c:8,o:['sok',30,'30 düşmanı şoka sok','Shock 30 enemies']},
   savrulur:{t:['savrulur','is hurled away','are hurled away'],b:['savrulurum','am hurled away'],r:'#b8b0a4',el:'phys',c:5,o:['agir',5,'5 kez tek vuruşta canının beşte birini kaybet ve yaşa','Lose a fifth of your life to one blow and live, 5 times']},
   gelir:{t:['yanıma gelir','comes to me','come to me'],b:['yanına giderim','go to them'],r:'#c9a35a',el:'phys',c:6,o:['okcu',15,'Uzaktan vuran 15 düşman öldür','Kill 15 ranged enemies']},
   susar:{t:['susar','falls silent','fall silent'],b:['susarım','fall silent'],r:'#8a9ab0',el:'phys',c:6,o:['kat',12,'12. kata in','Reach floor 12']},
   unutur:{t:['beni unutur','forgets me','forget me'],b:['unuturum','forget'],r:'#a89cc0',el:'phys',c:9,o:['olum',1,'Bir kez öl','Die once']},
   iyilesir:{t:['iyileşir','heals','heal'],b:['iyileşirim','heal'],r:'#c86a5a',el:'phys',c:12,o:['iksir',12,'12 iksir iç','Drink 12 potions']},
   degisir:{t:['benimle yer değiştirir','trades places with me','trade places with me'],b:['kendimle yer değiştiririm','trade places with myself'],r:'#7fb8a8',el:'phys',c:7,o:['isin',15,'Işınlanma’yı 15 kez kullan','Use Blink 15 times']}},
  b:{
   iki:{t:['iki kez','twice'],c:1.7,o:['sv',12,'12. seviyeye ulaş','Reach level 12']},
   agir:{t:['ağır ağır','slowly'],c:1.2,o:['sv',16,'16. seviyeye ulaş','Reach level 16']},
   sessiz:{t:['sessizce','quietly'],c:0,o:['sv',8,'8. seviyeye ulaş','Reach level 8']},
   ciglik:{t:['çığlıkla','with a scream'],c:1.3,o:['sv',20,'20. seviyeye ulaş','Reach level 20']}}};
 const KAPSAM={o:1,yakin:1,ben:1,uzak:1.1,cevre:1.7,cevrem:1.6,hepsi:2.6},YER=[4,14,26],yer=()=>YER.filter(l=>P.lvl>=l).length;
 const rec=()=>{let r=P.dil1093;if(!r||typeof r!=='object'||!Array.isArray(r.c))r=P.dil1093={v:1,k:{},s:{},c:[['vurulursam','o','donar',null]]};if(!r.k)r.k={};if(!r.s)r.s={};r.c=r.c.map(c=>Array.isArray(c)&&KEL.k[c[0]]&&KEL.o[c[1]]&&KEL.e[c[2]]?[c[0],c[1],c[2],KEL.b[c[3]]?c[3]:null]:null).slice(0,3);return r;};
 const bilir=(g,k)=>{const q=KEL[g][k];if(!q)return false;if(!q.o)return true;const r=rec();if(r.k[g+k])return true;if(q.o[0]==='sv')return P.lvl>=q.o[1];return (r.s[q.o[0]]||0)>=q.o[1];};
 const say=k=>{const r=rec();return r.s[k]||0;};
 /* sayaç: eşik geçilince kelime öğrenilir ve söylenir */
 function gor(k,n){if(!cadi())return;const r=rec(),a=r.s[k]||0;if(a>=200)return;const b=r.s[k]=Math.min(200,a+(n||1));for(const g in KEL)for(const w in KEL[g]){const q=KEL[g][w].o;if(q&&q[0]===k&&a<q[1]&&b>=q[1]&&!r.k[g+w]){r.k[g+w]=1;const t=KEL[g][w].t;msg(`<b style="color:#c9c0e8">${T2('Bir kelime öğrendin','You learned a word')}: ${esc(T2(t[0],t[1]))}</b>`);sfx('lvl');}}}
 /* ---------- dilbilgisi ---------- */
 function parca(c){const K=KEL.k[c[0]],E=KEL.e[c[2]],B=c[3]&&KEL.b[c[3]],z=K.z,en=EN_(),cog=['cevrem','cevre','hepsi'].includes(c[1]);
  let o;if(c[1]==='o')o=z?(en?z[2]:z[0]):(en?'they':'o');else if(c[1]==='cevre')o=en?(z?'those around '+z[2]:'those around them'):(z?z[1]:'onun')+' çevresi';else o=KEL.o[c[1]].t[en?1:0];
  const ben=c[1]==='ben',e=ben?E.b[en?1:0]:en?E.t[cog||c[1]==='o'&&!z?2:1]:E.t[0],b=B?B.t[en?1:0]:'';return{k:K.t[en?1:0],o,e,b};}
 const metin=c=>{const p=parca(c);return EN_()?`${p.k}, ${p.o} ${p.e}${p.b?' '+p.b:''}.`:`${p.k}, ${p.o} ${p.b?p.b+' ':''}${p.e}.`;};
 /* bozukluk: null ya da [TR,EN] açıklaması */
 function denet(c){const K=KEL.k[c[0]],[,o,e]=c;
  if((o==='o'||o==='cevre')&&!K.z)return['“O” dediğin kimse yok. Bu koşul kimseyi göstermiyor.','“They” points at no one. This condition names nobody.'];
  if(o==='ben'&&e==='gelir'&&!K.z)return['Gideceğin kimse yok. Bu koşul kimseyi göstermiyor.','There is no one to go to. This condition names nobody.'];
  if(o==='ben'&&e==='degisir')return['Kendinle yer değiştiremezsin.','You cannot trade places with yourself.'];
  if(o==='o'&&K.m&&e!=='catlar'&&e!=='yanar')return['Ölüye emir verilmez. Ölen yalnız çatlar ya da yanar.','The dead take no orders. They can only shatter or burn.'];
  if(c[0]==='donarsa'&&o==='o'&&e==='donar'||c[0]==='yanarsa'&&o==='o'&&e==='yanar')return['Cümle kendini söylüyor, sonu gelmiyor.','The sentence says itself and never ends.'];return null;}
 /* iki cümle birbirini çağırır mı: dondurma ve yakma üstünden kapalı halka */
 function halka(L){const g=L.map((c,i)=>c&&!denet(c)&&c[1]!=='ben'?L.map((d,j)=>d&&!denet(d)&&(c[2]==='donar'&&d[0]==='donarsa'||c[2]==='yanar'&&d[0]==='yanarsa')?j:-1).filter(j=>j>=0):[]);const gez=(a,b,n)=>n<4&&g[b].some(j=>j===a||gez(a,j,n+1));return L.map((c,i)=>!!c&&gez(i,i,0));}
 const bedel=c=>{const B=c[3]&&KEL.b[c[3]];return Math.round(KEL.e[c[2]].c*KAPSAM[c[1]]*(B?B.c:1)*(1+P.lvl*.022));};
 /* ---------- söz ---------- */
 const SK={};
 function vurus(el,m,ek){const b=skillInst(P.load[0]);let t=0;for(const k of ELS)t+=b.pk[k]||0;const pk={};for(const k of ELS)pk[k]=0;pk[el]=t*m;const sk=SK[el]||(SK[el]={key:'dil1093',n:'Söz',a:'circle',tags:['spell','area'],el,anim:'',cost:0,gen:0,mult:1,cd:0,p:{r:3}});return Object.assign({},b,{sk,a:'circle',atk:false,pk,total:t*m,dil93:1,ign:0,frz:0,shk:0},ek||{});}
 const canli=e=>e&&!e.dead&&!e.ally&&e.pvp==null&&!e.gone,cev=(x,z,r,h)=>Z.enemies.filter(e=>canli(e)&&e!==h&&dist(e.x,e.z,x,z)<r+(e.r||.4)),gorunen=()=>cev(P.x,P.z,10).filter(e=>e.aggro||e.boss);
 function kim(o,t){const x=t?t.x:P.x,z=t?t.z:P.z;switch(o){case'o':return t&&t.e?[t.e]:[];case'cevre':return cev(x,z,3.6,t&&t.e);case'cevrem':return cev(P.x,P.z,4.2);case'yakin':{const L=gorunen();return L.length?[L.sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z))[0]]:[];}case'uzak':{const L=gorunen();return L.length?[L.sort((a,b)=>dist(b.x,b.z,P.x,P.z)-dist(a.x,a.z,P.x,P.z))[0]]:[];}case'hepsi':return gorunen();}return[];}
 const vur=(q,el,m,ek)=>{const h=dealHit(q,vurus(el,m,ek),1,{fx:P.x,fz:P.z,kb:ek&&ek.kb||0,noLuck:true});return h;};
 const FIIL={
  donar(q,m){vur(q,'cold',.7*m);if(q.dead)return;if(q.ail)q.ail.frozen=Math.max(q.ail.frozen||0,(q.boss?.6:1.8)*Math.min(1.5,m));haber('donarsa',q);},
  yanar(q,m){if(q.dead){olu(q,'fire',m);return;}vur(q,'fire',.8*m,{ign:1});if(!q.dead)haber('yanarsa',q);},
  catlar(q,m){if(q.dead){olu(q,'phys',m);return;}const d=q.ail&&q.ail.frozen>0;vur(q,d?'cold':'phys',(d?2.6:1.05)*m,{kb:3});if(d&&q.ail)q.ail.frozen=0;},
  carpilir(q,m){vur(q,'light',1.05*m,{shk:1});if(q.ail&&!q.dead)q.ail.shock=Math.max(q.ail.shock||0,3);},
  savrulur(q,m){vur(q,'phys',.4*m,{kb:15*Math.min(1.4,m)});},
  gelir(q,m){if(q.boss)return;const d=dist(q.x,q.z,P.x,P.z);if(d<1.9)return;const k=(d-1.7)/d;moveEnt(q,(P.x-q.x)*k,(P.z-q.z)*k,q.r||.4);if(q.ail)q.ail.stunned=Math.max(q.ail.stunned||0,.5*m);},
  susar(q,m){q.cd=Math.max(q.cd||0,(q.boss?1.1:3)*Math.min(1.5,m));if(!q.boss)q.act=null;},
  unutur(q,m){if(q.boss){q.cd=Math.max(q.cd||0,.8);return;}q.aggro=false;q.act=null;if(q.tm)q.tm.al=3.6*Math.min(1.5,m);},
  iyilesir(q,m){q.hp=Math.min(q.max,q.hp+q.max*.12*m);},
  degisir(q){if(q.boss||q.r>1.1)return;const x=P.x,z=P.z,a=q.x,b=q.z;if(blocked(a,b,.35))return;P.x=a;P.z=b;q.x=x;q.z=z;P.ifr=Math.max(P.ifr||0,.35);if(q.ail)q.ail.stunned=Math.max(q.ail.stunned||0,.5);}};
 /* ölen: cesedin yerinde açılır */
 function olu(t,el,m){for(const q of cev(t.x,t.z,2.9))vur(q,el,1.05*m,el==='fire'?{ign:1}:{kb:5});if(!usta())elBurst(t.x,.5,t.z,el,1.1);}
 const BEN={
  donar(m){P.ifr=Math.max(P.ifr||0,1.4*Math.min(1.4,m));P.ail.frozen=Math.max(P.ail.frozen||0,1.1);frostBurst(P.x,1,P.z,.8);},
  yanar(m){caneksi(.05);const z=Z;for(let i=0;i<4;i++)after(i*.7,()=>{if(Z!==z||P.dead)return;for(const q of cev(P.x,P.z,2.8))vur(q,'fire',.45*m,{ign:.6});if(!usta())elBurst(P.x,.4,P.z,'fire',.8);});},
  catlar(m){caneksi(.08);for(const q of cev(P.x,P.z,4.4))vur(q,'phys',1.8*m,{kb:9});ringFx(P.x,P.z,0xd8c8a8,.4,4.6,.4);},
  carpilir(m){caneksi(.04);P.mp=Math.min(ST.maxMp||P.mp,P.mp+(ST.maxMp||100)*.22*m);},
  savrulur(){const q=gorunen()[0],a=q?Math.atan2(P.x-q.x,P.z-q.z):P.face+Math.PI;for(let i=0;i<10;i++)moveEnt(P,Math.sin(a)*.42,Math.cos(a)*.42,.35);P.ifr=Math.max(P.ifr||0,.35);},
  gelir(m,t){if(!t)return;const d=dist(t.x,t.z,P.x,P.z);if(d<1.8)return;const k=(d-1.5)/d/12;for(let i=0;i<12;i++)moveEnt(P,(t.x-P.x)*k*(1+i*.05),(t.z-P.z)*k*(1+i*.05),.35);P.ifr=Math.max(P.ifr||0,.3);},
  susar(m){buff('dil93',3*m,T2('Sessizlik','Silence'),'#8a9ab0');},
  unutur(){const A=P.ail;if(A)for(const k of['ign','shock','chill','curse','bleed','poison'])if(A[k]>0)A[k]=0;for(const q of gorunen())if(!q.boss){q.aggro=false;if(q.tm)q.tm.al=1.6;}},
  iyilesir(m){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.07*m);},degisir(){}};
 const caneksi=o=>{P.hp=Math.max(1,P.hp-ST.maxHp*o);};
 /* elde patlama */
 function patla(neden){S.bozuk++;caneksi(.09);const L=cev(P.x,P.z,3.8);for(const q of L)vur(q,'light',2.7,{kb:10,shk:.5});ringFx(P.x,P.z,0xc8a8ff,.3,4,.35);if(!usta())elBurst(P.x,.9,P.z,'light',1.3);shake(.25);sfx('light');dmgNum(P.x,P.z,neden,'hurt',false,1);S.bek=S.bek.map(b=>Math.max(b,T+4));}
 function yap(c,i,t){const E=KEL.e[c[2]],b=c[3],m=b==='sessiz'?.5:b==='ciglik'?1.6:b==='agir'?1.9:b==='iki'?.8:1,z=Z,bir=()=>{if(Z!==z||P.dead)return;S.der++;try{if(c[1]==='ben')BEN[c[2]](m,t);else{let L=kim(c[1],t);if(c[2]==='degisir')L=L.slice(0,1);const p=L.length>1?Math.max(.5,1-.09*(L.length-1)):1;if(!L.length&&t&&t.e&&t.e.dead&&c[1]==='o')L=[t.e];L.slice(0,9).forEach((q,n)=>{const x=q.x,y=q.z;FIIL[c[2]](q,m*p);if(n<4)dmgNum(x,y,parca(c).e,'evade',false,1);});}}finally{S.der--;}};
  if(b==='ciglik'){caneksi(.03);for(const q of cev(P.x,P.z,16))if(!q.aggro)try{aggro(q);}catch(x){}}
  if(b==='agir'){const d=S.der;after(1.1,()=>{const e=S.der;S.der=d;try{bir();}finally{S.der=e;}});}else{bir();if(b==='iki'){const d=S.der;after(.55,()=>{const e=S.der;S.der=d;try{bir();}finally{S.der=e;}});}}}
 function soyle(i,t){const r=P.dil1093,c=r.c[i];if(!c||i>=yer())return false;const zincir=S.der>0;if(!zincir&&S.bek[i]>T||S.bozuk93>T)return false;
  if(S.der>=3){S.bozuk93=T+4;patla(T2('Dilin dolandı','Tongue-tied'));return false;}
  const boz=denet(c);if(!boz&&c[1]!=='ben'&&!(c[1]==='o'&&t&&t.e)&&!kim(c[1],t).length)return false;
  const f=bedel(c);if(P.mp<f)return false;P.mp-=f;S.bek[i]=T+KEL.k[c[0]].b;S.n++;S.son=i;if(S.soyle)S.soyle(i,c,!!boz);
  if(boz){patla(T2('Cümle tutmadı','The sentence broke'));S.bek[i]=T+7;return true;}yap(c,i,t);return true;}
 function olay(k,t){const r=P&&P.dil1093;if(!r||!r.c.length||!cadi()||P.dead||!inDungeon()||guestNet())return;for(let i=0;i<r.c.length;i++)if(r.c[i]&&r.c[i][0]===k){try{soyle(i,t);}catch(e){if(!S.err){S.err=String(e&&e.stack||e);console.warn('1093 dil',e);}}}}
 const haber=(k,e)=>{if(S.der>0)olay(k,{e,x:e.x,z:e.z});};
 if(AK){
  ON.add('hit',(e,s)=>{if(!cadi()||!e||!s||s.cosm||guestNet())return;const A=e.ail;if(!s.dil93){gor('isabet');}
   if(A&&A.frozen>0){if(!(e.dn93>T)){gor('dondur');e.dn93=T+2.5;if(!s.dil93)olay('donarsa',{e,x:e.x,z:e.z});}}if(A&&A.ign>0&&!(e.yn93>T)){gor('yak');e.yn93=T+4;if(!s.dil93)olay('yanarsa',{e,x:e.x,z:e.z});}if(A&&A.shock>0&&!(e.sk93>T)){gor('sok');e.sk93=T+4;}
   if(!s.dil93&&!s.dk92&&!e.dead)olay('vurursam',{e,x:e.x,z:e.z});},-50,'dil1093');
  ON.add('kill',e=>{if(!cadi()||!e||e.ally||e.summon)return;if(e.ail&&e.ail.frozen>0)gor('kir');if(e.boss)gor('patron');else if(e.rar>=2)gor('seckin');if(e.d&&(e.d.bow||e.d.ai==='ranged'||e.d.ai==='caster'||e.d.proj))gor('okcu');if(dist(e.x,e.z,P.x,P.z)>8)gor('uzaktan');olay('oldururse',{e,x:e.x,z:e.z});},-80,'dil1093');
  ON.add('hurt',(d,src)=>{S.src=src||null;S.h0=P.hp;return undefined;},-70,'dil1093');
  ON.add('hurtSon',()=>{if(!cadi()||P.dead)return;gor('yara');if(S.h0-P.hp>ST.maxHp*.2)gor('agir');const e=S.src;olay('vurulursam',e&&!e.dead&&e.ail?{e,x:e.x,z:e.z}:null);if(P.hp<ST.maxHp*.34&&!S.az){S.az=1;S.azt=T;olay('azalirsa',null);}},-70,'dil1093');
  ON.add('roll',()=>{gor('takla');olay('kacarsam',null);},-70,'dil1093');
  ON.add('skill',i=>{if(cadi()&&P.load[i]==='c_isin')gor('isin');},-70,'dil1093');
  ON.add('floor',()=>{if(!cadi())return;S.bek=[0,0,0];S.bozuk93=0;const r=rec();r.s.kat=Math.max(r.s.kat||0,0);if((P.maxFloor||P.floor||1)>=12)gor('kat',12);},-250,'dil1093');
  {const _pd=playerDie;playerDie=function(){const v=P&&!P.dead,r=_pd.apply(this,arguments);if(v&&P.dead)gor('olum');return r;};}
  {const _f=flask;flask=function(i){const a=P.fl&&P.fl[i],r=_f.apply(this,arguments);if(P.fl&&P.fl[i]<a)gor('iksir');return r;};}
  XTICK.push(dt=>{if(!P||P.cls!=='cadi'||!inDungeon()||P.dead)return;dt=dt||.016;const d=Math.abs(P.x-S.x)+Math.abs(P.z-S.z);S.x=P.x;S.z=P.z;
   if(P.buff.dil93>0)P.mp=Math.min(ST.maxMp||P.mp,P.mp+(ST.maxMp||100)*.09*dt);
   if(S.az&&P.hp>ST.maxHp*.5){S.az=0;gor('dip');}
   if(d<.012)S.dur+=dt;else S.dur=0;if((S.t=(S.t||0)-dt)>0)return;S.t=.2;
   const n=cev(P.x,P.z,3.4).filter(e=>e.aggro).length;if(n>=3){if(!S.uc){S.uc=1;gor('cevre');}olay('uclerse',null);}else S.uc=0;
   if(S.dur>1.6&&gorunen().length){if(!S.dd){S.dd=1;gor('durus');}olay('durursam',null);}else if(S.dur<=0)S.dd=0;});
 }
 return{AK,S,KEL,YER,cadi,rec,bilir,say,gor,parca,metin,denet,halka,bedel,yer,soyle,olay,yap,patla,FIIL,BEN,vurus};
})();
