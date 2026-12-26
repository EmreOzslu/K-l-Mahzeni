/* 1152 · Ağır denge (Emre, 26 Ara: "ağır güçlü bir oyun; Path of Exile zorluğu, Dark Souls'a %35 yakın; keyif bozan ani can düşüşü değil, mücadele").
   Son sözü söyleyen katman: eski denge dosyaları yerinde kalır, bu modül en dışta sonucu belirler.
   1) Yetenek: sınıfın temel saldırısı 1. seviyede; ilk yetenek 7, ikincisi 15, sonra TAKVIM. Auralar da geriye alınır. Eski karakter öğrendiğini kaybetmez.
   2) Seviye: kazanılan tecrübe, bulunulan katın beklenen seviyesine göre azalır (PoE'deki seviye farkı cezası). 7. seviye ~7. kat, 15. seviye ~16. kat.
   3) Ganimet: öldürme başına tek karar. Sıradan %20, büyülü %5, nadir %1, üstü çok daha seyrek. Seçkin ve patron ayrı tablodan.
      Sandık ve etkinliklerin "en az nadir" garantisi de seyrelir. Görev, bağlı ve kilitli eşya ile para birimi, altın, küre etkilenmez.
   4) Sadelik: katta aynı anda 1–3 yan etkinlik kalır (seviyeyle artar), kasabada istasyonlar ve sohbetler seviyeyle açılır. Hiçbiri silinmedi, sırayla gelir.
   3b) Altın yarıya, demircide 2-5. basamak küçük risk, erken katta güçlü ruh seyrek, ilk 10 pasif düğüm %50 güçlü, iksir dolumu yarı hızda.
   5) Zorluk: düşman daha dayanıklı ve daha sert; tek vuruş canın belli payını geçemez.
   Kapatma: SET.agir1152=false ya da ?c1152=0 */
PERSIST.push('agir1152');
const AGIR1152=(()=>{
 const AK=acik710(1152),S={err:null,son:null,ctx:null,yut:0,at:[0,0,0,0,0,0],oldu:0},on=()=>AK&&SET.agir1152!==false;
 const dus=x=>{if(!S.err){S.err=String(x&&x.stack||x);console.warn('1152',x);}},misafir=()=>typeof guestNet==='function'&&guestNet();
 /* ---- 1 · yetenek takvimi ---- */
 const TAKVIM=[7,15,21,26,31,35,39,43,47,50,53,56,59,62,65,68,70,72,74,75],AURA=[10,14,19,24,29],ESKI={},ESKIA={};
 if(AK){for(const k in SKILLS)ESKI[k]=SKILLS[k].lvl;for(const k in AURAS)ESKIA[k]=AURAS[k].lvl;}
 function takvim(){const p=P,C=p&&CLASSES[p.cls];if(!AK||!C||!C.sk)return;const acik=on()?1:0,iz=p.agir1152;if(S.son===p&&S.acik===acik&&iz)return;S.son=p;S.acik=acik;
  const L=C.sk.filter(k=>SKILLS[k]&&ESKI[k]!=null);if(!iz||typeof iz!=='object')p.agir1152={e:L.filter(k=>ESKI[k]<=(p.lvl||1)),a:Object.keys(AURAS).filter(k=>ESKIA[k]<=(p.lvl||1))};
  const e=new Set(p.agir1152.e||[]),ea=new Set(p.agir1152.a||[]);for(const k in ESKI)SKILLS[k].lvl=ESKI[k];for(const k in ESKIA)AURAS[k].lvl=ESKIA[k];if(!acik)return;
  const ilk=C.load&&C.load[0],iki=C.load&&C.load[1],s=L.filter(k=>k!==ilk).sort((a,b)=>(b===iki)-(a===iki)||ESKI[a]-ESKI[b]);
  s.forEach((k,i)=>{if(!e.has(k))SKILLS[k].lvl=Math.max(ESKI[k],TAKVIM[Math.min(i,TAKVIM.length-1)]);});
  Object.keys(AURAS).filter(k=>ESKIA[k]!=null).sort((a,b)=>ESKIA[a]-ESKIA[b]).forEach((k,i)=>{if(!ea.has(k))AURAS[k].lvl=Math.max(ESKIA[k],AURA[Math.min(i,AURA.length-1)]);});}
 if(AK){const _n=newPlayer;newPlayer=function(){const p=_n.apply(this,arguments);if(p){p.agir1152={e:[],a:[]};if(on()&&Array.isArray(p.load)&&p.lvl<=1)for(let i=1;i<p.load.length;i++)p.load[i]=null;}return p;};
  const _s=startGame;startGame=function(p){const o=P;try{P=p;takvim();}catch(x){dus(x);}finally{P=o;}return _s.apply(this,arguments);};
  const _a=autoLoad;autoLoad=function(){try{takvim();}catch(x){dus(x);}return _a.apply(this,arguments);};}
 /* ---- 2 · seviye hızı ---- */
 /* f. kat bitince beklenen seviye */const bekle=f=>f<=0?1:Math.min(1+.9*f,2+.85*f);
 function hiz(){const f=Math.max(1,Z&&Z.kind==='dungeon'&&Z.floor>0?Z.floor:P.maxFloor||1);if((P.tier||0)>0||f>50)return .6;
  const l=P.lvl+Math.min(1,(P.xp||0)/xpNeed(P.lvl)),d=l-bekle(f-.5);return clamp(.27*(d>0?Math.pow(.42,d):1+Math.min(1.6,-d*.45)),.012,.7);}
 if(AK){const _g=gainXp;gainXp=function(n){if(on()&&P&&P.lvl<100&&typeof n==='number'&&n>0){takvim();n=Math.max(.5,n*hiz());}return _g.call(this,n);};}
 /* ---- 3 · ganimet ---- */
 /* [sıradan, büyülü, nadir, efsanevi, eşsiz, mitik] · bir öldürmede en çok bir eşya */
 const TAB=[[.20,.05,.01,.0012,.0004,.00002],[.20,.12,.03,.003,.001,.00006],[.32,.30,.10,.012,.004,.0004]],TBOS=[.10,.52,.30,.055,.02,.005];
 const ozel=it=>!it||it.kind!=='gear'||it.quest||it.bound||it.lock||it.shop47||it.keep1152||it.rar>=6;
 function zar(t,k){let r=Math.random();for(let i=5;i>=0;i--){const p=t[i]*(i>=2?k:1);if(r<p)return i;r-=p;}return -1;}
 function ver(e,t){const T0=TIERS[P.tier]||{},k=T0.drop||1,r=zar(t,k);if(r<0)return;const il=lootIl08(Z)+(chance(.3)?1:0),it=r===5?makeMythic(il):makeGear(il,r);if(!it)return;it.keep1152=1;it._k=1;/* 53 eleme ve 415 azaltma ikinci kez çalışmasın */S.at[r]++;try{dropItem(it,e.x+R(-.7,.7),e.z+R(-.7,.7));}finally{delete it.keep1152;}}
 const o1152=()=>[0,1].map(i=>(P.fl&&P.fl[i]||0)+(P.flp&&P.flp[i]||0));
 const sayilir=e=>e&&!e.dead&&!e.summon&&!e.ally&&!e.dummy&&!e.noDrop12&&!e.w4gate&&!e.gobLoot&&e.pvp==null&&Z&&Z.kind!=='town'&&!Z.pvp&&!misafir();
 if(AK){const _k=killEnemy;killEnemy=function(e){if(!on()||!sayilir(e))return _k.apply(this,arguments);const f0=o1152(),o=S.ctx,b=!!(e.boss||e.mapBoss),r=b?3:e.lord||e.guard||e.champ||e.mid?2:Math.min(2,e.rar|0),q={x:e.x,z:e.z};S.ctx=q;let y;
   try{y=_k.apply(this,arguments);}finally{S.ctx=o;}
   /* 15 · iksir dolumu yarı hızda */if(!o)try{for(let i=0;i<2;i++){const a=P.fl[i]+(P.flp[i]||0),g=a-f0[i];if(g>0){const y2=f0[i]+g*.5;P.fl[i]=Math.floor(y2+1e-9);P.flp[i]=Math.max(0,y2-P.fl[i]);}}}catch(x){dus(x);}
   if(e.dead)try{S.oldu++;if(b){ver(q,TBOS);ver(q,TBOS);}else ver(q,TAB[r]);}catch(x){dus(x);}return y;};
  const TUT=[1,1,.22,.12,.10,.35];/* sandık, etkinlik, kırılan eşya: zarla gelen nadir ve üstünün kalma payı */
  const _d=dropItem;dropItem=function(it,x,z){try{if(on()&&!ozel(it)&&Z&&Z.kind!=='town'&&!misafir()){if(S.ctx){S.yut++;return;}
     if(it.rar>=2&&!(Math.random()<TUT[it.rar])){const s=it.slot;it=arguments[0]=makeGear(it.il||(Z.alvl||1),Math.random()<.34?1:0,s==='ring1'||s==='ring2'?'ring':s);}}}catch(h){dus(h);}return _d.apply(this,arguments);};
  const _r=rollRarity;rollRarity=function(b){if(!on())return _r.apply(this,arguments);const m=1+(+b||0),r=Math.random();return r<.0012*m?4:r<.005*m?3:r<.04*m?2:r<.23*Math.min(m,2)?1:0;};
  /* sıradan eşya da görünsün: eski varsayılan yalnız nadir ve üstünü yere bırakıyordu */if(typeof gnMin66==='function'){const _m=gnMin66;gnMin66=function(){return on()&&SET.gn66==null?0:_m();};}}
 /* ---- 4 · sadelik ---- */
 const CEK=new Set(['portal','chest','shrine','hearth80','gchest','vault','npc','stash','wp','back','lore557','w3secret','hik722','note','grave','rift','charon','lord','mapboss','device']);
 const DUVAR=new Set(['oda950','giz916','kapi955']);/* örtü duvarı yerinde kalır, yalnız etkileşimi kapanır */
 const pay=()=>{const l=P.lvl||1;return l<7?1:l<15?2:l<30?3:l<50?5:99;};
 const kar=(s,n)=>{let h=n|0;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x45d9f3b)>>>0;return h>>>0;};
 const gor=(it,v)=>{it.hidden=!v;if(it.g&&it.g.isObject3D&&!DUVAR.has(it.kind))it.g.visible=v;};
 function kat(z){const q=z.k1152||(z.k1152={sec:null,giz:new Map()});if(z.quest||z.world||z.boss||z.pvp||z.prolog10||z.train)return;
  const L=z.inter,T0=[];for(const it of L)if(!CEK.has(it.kind)&&it.kind&&!T0.includes(it.kind))T0.push(it.kind);
  const n=pay();if(n>=99){for(const[it,h]of q.giz)gor(it,!h);q.giz.clear();return;}
  if(!q.sec)q.sec=new Set(T0.sort((a,b)=>kar(a,(z.floor||1)*7919+(z.seed|0))-kar(b,(z.floor||1)*7919+(z.seed|0))).slice(0,n));else for(const k of T0)if(q.sec.size<n&&!q.gec)q.sec.add(k);
  for(const it of L){if(CEK.has(it.kind)||!it.kind||q.sec.has(it.kind)||it.used){if(!(it.kind==='chest'&&/Kafesli|Caged/.test(String(it.label))&&!q.sec.has('kol499')))continue;}if(!q.giz.has(it))q.giz.set(it,it.hidden?1:0);if(!it.hidden||it.g&&it.g.visible)gor(it,false);}}
 /* kasaba: istasyon kapısı 27'nin seviyeleri geriye alınır; geri kalanı bu tablodan */
 const G27Y={'x:tezgah':5,'s:forge':5,'x:kahya':7,'s:kuyu':9,'s:ench':12,'s:tav':14,'x:armory':15,'s:wheel':16,'x:on25':16,'s:town':18,'x:ch25':20,'s:rune':22,'s:atlas':24,'s:clan':24,'x:oath':26,'x:sefer':28,'s:mirror':30,'s:sea':32,'x:dp25':35},G27E={};
 if(AK)for(const g of GATE27)G27E[g[0]]=g[1];let gAcik=null;
 function kapi(){const a=on();if(!AK||gAcik===a)return;gAcik=a;const U=[[2,95],[3,90],[4,85],[5,75]],E=[100,100,90,80];U.forEach((u,i)=>{UP160[u[0]].p=a?u[1]:E[i];});for(const g of GATE27)g[1]=a&&G27Y[g[0]]||G27E[g[0]];}
 const KASABA={tier:20,xs_board:4,xs_ward:8,xs_tree:10,xs_filt:12,xs_seas:18,kupa519:10,eser1100:10,divan99:10},SAT={occ:7,gam:8,stab:10};
 function acilir(it){const k=it.kind;if(k==='tier'&&(P.acts||0)>0)return 0;if(KASABA[k])return KASABA[k];if(k==='npc'&&SAT[it.npc])return SAT[it.npc];
  if(k==='npc2'||k==='npc3')return /konuş|talk/i.test(String(it.label))?6:/buildini|build/i.test(String(it.label))?7:/Haftalık|Weekly/.test(String(it.label))?28:0;
  if(/^xs_/.test(k)){const id='s:'+k.slice(3);return gateLocked27(id)?gateLv27(id):0;}return 0;}
 function kasaba(z){const q=z.k1152||(z.k1152={giz:new Map(),lab:[]}),l=on()?P.lvl||1:999;
  for(const it of z.inter){const s=acilir(it),k=l<s;if(k){if(!q.giz.has(it))q.giz.set(it,1);it.hidden=true;}else if(q.giz.has(it)){q.giz.delete(it);it.hidden=false;}}
  if(!z.labels)return;for(let i=q.lab.length-1;i>=0;i--){const o=q.lab[i];if(!q.giz.has(o[1])){z.labels.push(o[0]);q.lab.splice(i,1);}}
  for(const it of q.giz.keys()){if(!/^xs_|^tier$/.test(it.kind))continue;for(let i=z.labels.length-1;i>=0;i--){const L=z.labels[i];if(Math.hypot(L.x-it.x,L.z-it.z)<1.3){if(L.el){L.el.remove();L.el=null;}q.lab.push([L,it]);z.labels.splice(i,1);}}}}
 /* ---- 5 · zorluk ---- */
 /* kat: [sıradan can, büyülü can, seçkin can, hasar]; ara katlar düz geçiş. Yavaş seviye ilk katları zaten zorlaştırdı: orada düşman hafifler, derinde sertleşir. tools/oto.py --dogal ile ayarlandı */
 const ZOR={k:[1,4,8,12,20,35,50],v:[[.9,.9,.5,.55],[.9,.85,.45,.55],[1.05,1,.75,.7],[1.4,1.3,1.1,1.05],[1.9,1.8,1.7,1.25],[1.9,1.8,2.2,1],[1.9,1.8,2.2,1]],patron:1};
 const zor=(f,j)=>{const K=ZOR.k,V=ZOR.v;let i=1;while(i<K.length-1&&f>K[i])i++;const u=clamp((f-K[i-1])/(K[i]-K[i-1]),0,1);return V[i-1][j]+(V[i][j]-V[i-1][j])*u;};
 const SINIF={sovalye:.85,rahip:.85,bekci:.85,rahibe:.9,dansci:.95};
 const TEK=[.20,.20,.30,.40];/* tek vuruşun götürebileceği can payı: sıradan, büyülü, seçkin, patron */
 const zorlu=z=>on()&&z&&z.kind==='dungeon'&&!z.pvp&&!z.train&&!z.prolog10&&!misafir();
 if(AK){const _s=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_s.apply(this,arguments);try{if(e&&zorlu(z)&&!(o&&o.summon)&&!e.ally&&!e.a1152){e.a1152=1;const F=z.ff||z.floor||1,i=Math.min(2,e.rar|0),m=j=>zor(F,j),b=e.boss||e.mapBoss,c=b?ZOR.patron:m(i);if(c!==1){e.max*=c;e.hp*=c;}e.dmg*=m(3);}}catch(h){dus(h);}return e;};
  /* tek vuruş sınırı: canın pay kadarından fazlasını götüremez, sağlamken öldüremez */const H={on:0,h:0,c:0,k:0};
  const _e=enemyHitPlayer;enemyHitPlayer=function(src,dmg){if(!on()||H.on||!P||P.dead||!ST||!Z||Z.pvp||src&&(src.pvp!=null||src.net))return _e.apply(this,arguments);const p=TEK[src&&(src.boss||src.lord)?3:Math.min(2,src&&src.rar|0)],c=ST.maxHp*p;H.on=1;H.h=P.hp;H.c=c;H.k=0;
   arguments[1]=dmg*(SINIF[P.cls]||1.12);try{return _e.apply(this,arguments);}finally{H.on=0;if(!P.dead&&H.h-P.hp>c)P.hp=H.h-c;}};
  const _p=playerDie;playerDie=function(){if(H.on&&H.h>H.c+1&&!P.dead){P.hp=H.h-H.c;return;}const x=P.xp,o=P.grave;const y=_p.apply(this,arguments);
   /* 17 · mezar kaybın tamamını tutar, tecrübeyi de; ikinci ölümde ilk mezar gider */try{if(on()&&P.dead&&P.grave&&P.grave!==o){P.grave.x1152=Math.max(0,x-P.xp);const ek=Math.round(P.gold*.11);P.gold-=ek;P.grave.g=Math.round(P.grave.g/.8)+ek;}}catch(h){dus(h);}return y;};
  const _g=placeGrave;placeGrave=function(){const G=P&&P.grave,n=Z&&Z.inter?Z.inter.length:0,y=_g.apply(this,arguments);try{const it=G&&Z.inter[n];if(it&&it.kind==='grave'&&G.x1152>0){const a=it.act;it.act=function(){const q=G.x1152;G.x1152=0;const r=a.apply(this,arguments);if(q>0&&P.lvl<100){P.xp=Math.min(xpNeed(P.lvl)-1,P.xp+q);msg(T16('Kaybettiğin tecrübe geri geldi','Your lost experience returned'));}return r;};}}catch(h){dus(h);}return y;};
  /* 14 · takla: iki hak durur, hasarsız süre .30 → .24 sn */const _r=doRoll;doRoll=function(){const a=P.roll,y=_r.apply(this,arguments);if(on()&&!(a>0)&&P.roll>0&&P.ifr>.18)P.ifr-=.06;return y;};
  /* 16 · can emme sınırı */const _c=calcStats;calcStats=function(){const y=_c.apply(this,arguments);if(on()&&ST&&ST.leech>.05)ST.leech=.05+(ST.leech-.05)*.25;return y;};
  const _o=dropOrb;dropOrb=function(x,z,t){if(on()&&S.ctx&&t==='life'&&Math.random()<.45)return;return _o.apply(this,arguments);};}
 /* ---- gelir, demirci, ruh, pasif ---- */
 if(AK){const _g=dropGold;dropGold=function(n){if(on()&&Z&&Z.kind!=='town'&&n>1)arguments[0]=Math.max(1,n*.5);return _g.apply(this,arguments);};
  const _o=offerBoons;offerBoons=function(){const w=BRAR.map(b=>b.w);if(on()&&Z&&(Z.act||0)===0){const u=clamp(((Z.ff||1)-5)/35,0,1);BRAR[0].w=80-20*u;BRAR[1].w=17+13*u;BRAR[2].w=3+7*u;}try{return _o.apply(this,arguments);}finally{BRAR.forEach((b,i)=>{b.w=w[i];});}};
  /* ilk on pasif düğüm yarı yarıya daha güçlü: puan seyrek gelir, her biri hissedilir */XSTAT.push(add=>{if(!on()||!P||!P.tree)return;let n=0;for(const id of P.tree){const d=TREE[id];if(!d||!d.st||d.t==='c')continue;if(n++>=10)break;for(const k in d.st)if(typeof d.st[k]==='number')add(k,d.st[k]*.5);}});
  ON.add('panel',()=>{try{if(on()&&PANEL==='pas'&&(PTAB==null||PTAB==='tree')){const b=$('#pBody');if(b&&!b.querySelector('.ilk1152'))b.insertAdjacentHTML('beforeend',`<div class="sub ilk1152">${T16('İlk 10 düğümün etkisi %50 daha güçlüdür.','Your first 10 nodes are 50% stronger.')}</div>`);}}catch(h){dus(h);}},0,'ilk1152');}
 /* koruma mabedi 20 sn hasarsızlık veriyordu; bir patron evresini bedavaya geçiriyordu: 8 sn */
 if(AK){const _u=useShrine;useShrine=function(it){const r=_u.apply(this,arguments);if(on()&&it&&it.sk==='koruma'&&P.buff.koruma>8)buff('koruma',8,SHRINES.koruma.n,'#ffe080');return r;};}
 /* ---- saniyede bir ---- */
 let bek=0,sv=0,zs=null;if(AK)XTICK.push(()=>{const n=performance.now();if(n<bek&&zs===Z||!P||!Z||MODE!=='play')return;bek=n+500;zs=Z;try{takvim();kapi();if(!Z.inter)return;if(Z.kind==='town')kasaba(Z);else if(Z.kind==='dungeon'&&on()&&!misafir())kat(Z);
   if(sv&&P.lvl>sv&&on()&&S.svP===P){const k=(CLASSES[P.cls].sk||[]).filter(q=>SKILLS[q]&&SKILLS[q].lvl>sv&&SKILLS[q].lvl<=P.lvl)[0];if(k&&(P.lvl===7||P.lvl===15))banner(P.lvl===7?T16('İLK YETENEK','FIRST SKILL'):T16('İKİNCİ YETENEK','SECOND SKILL'),esc(SKILLS[k].n));}S.svP=P;sv=P.lvl;}catch(x){dus(x);}});
 return{AK,S,on,TAKVIM,TAB,TBOS,ZOR,bekle,hiz,takvim,pay,kat,kasaba};
})();
/* sıcak fonksiyon göçü (V8-02): 31'in öldürme sayacı ve 39'un mevsim çarpanı sarmalamadan olaya taşındı; ağır denge kapalıyken de çalışır */
ON.add('kill',()=>{P.tel=P.tel||{};P.tel.kills=(P.tel.kills||0)+1;},0,'tel31');
ON.add('hurt',d=>SEAS===SEASON[3]?d*1.25:undefined,0,'mevsim39');
