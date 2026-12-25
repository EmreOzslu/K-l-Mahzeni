/* ================= ALFA 0.9.4 · TUR 2: içerik + akıcılık ================= */
const ok7=()=>MODE==='play'&&Z&&Z.kind!=='town'&&P&&!P.dead;
function near7(x,z,r,skip){let b=null,bd=r;for(const o of Z.enemies){if(o.dead||o.ally||(skip&&skip.has(o)))continue;const d=dist(o.x,o.z,x,z);if(d<bd){bd=d;b=o;}}return b;}
/* ---- 1) DAVRANIŞ MÜHÜRLERİ: mevcut rünlere ek katman · her beceriye 3 mühür (sv 10/20/30), davranışı değiştirir ---- */
const RUNE7={
 yanki:{n:'Yankı',d:'Vurduğun düşmana 0,45 sn sonra %35 hasarlı bir yankı çarpar.'},
 zincir:{n:'Zincir',d:'Vuruşların %30 ihtimalle yakındaki 2 düşmana %40 hasarla sıçrar.'},
 kor:{n:'Kor İzi',d:'İsabet ettiği yerde 3 sn yanan bir zemin bırakır (sık tetiklenmez).'},
 sars:{n:'Sarsıntı',d:'Vuruşlar %35 ihtimalle düşmanı 0,6 sn sersemletir.'},
 kan:{n:'Kanlı',d:'Her isabet maks. canın %1,5\'ini geri verir (saniyede en fazla 5 kez).'},
 patla:{n:'Patlama',d:'Bu beceriyle ölen düşman çevresine %60 hasarla patlar.'},
 cekim:{n:'Çekim',d:'Vurulan düşmanlar isabet noktasına doğru çekilir; kümeler toplanır.'},
 mana:{n:'Mana Akışı',d:'Her isabet 2 mana geri verir; 3+ düşmana çarpınca bekleme süresi %20 kısalır.'},
 don:{n:'Kırağı',d:'Vuruşlar %25 ihtimalle düşmanı 0,8 sn dondurur.'}};
const RSET7={proj:['zincir','yanki','kor'],chain:['zincir','mana','don'],rain:['kor','cekim','yanki'],cone:['sars','kan','patla'],line:['yanki','sars','kor'],circle:['cekim','kan','patla'],slam:['sars','patla','cekim'],leap:['sars','kor','patla'],whirl:['kan','cekim','don'],
 ground:['cekim','kor','mana'],nova:['don','cekim','yanki'],curse:['mana','yanki','patla'],totem:['zincir','kor','mana'],trap:['patla','don','cekim'],summon:['kan','mana','patla'],orbit:['don','zincir','kan']};
function runesOf7(key){const sk=SKILLS[key];return RSET7[sk&&sk.a]||['yanki','kan','sars'];}
function runeOn7(key){const i=(P.rune7||{})[key];if(i==null)return null;if(P.lvl<[10,20,30][i])return null;return runesOf7(key)[i];}
const RN7={t:0,kan:0};
{const _dh=dealHit;dealHit=function(e,s,mult,o){const r=_dh.apply(this,arguments);try{if(!r||!s||!s.key||(o&&o.r7)||!e||e.ally||NET.cosm)return r;const ru=runeOn7(s.key);if(!ru)return r;const now=performance.now();
  if(ru==='yanki'){after(.45,()=>{if(!e.dead)dealHit(e,s,.35,{r7:1,noLuck:1});ringFx(e.x,e.z,0x9ad0ff,.1,.8,.25);});}
  else if(ru==='zincir'&&chance(.3)){const sk=new Set([e]);let a=e;for(let i=0;i<2;i++){const b=near7(a.x,a.z,4,sk);if(!b)break;sk.add(b);boltFx([[a.x,1,a.z],[b.x,1,b.z]],0xbfe0ff,.04);dealHit(b,s,.4,{r7:1,noLuck:1});a=b;}}
  else if(ru==='kor'&&now-(s.kor7||0)>700){s.kor7=now;hazard({x:e.x,z:e.z,r:1.1,t:3,s,mult:.2,own:'p',kind:'fire'});}
  else if(ru==='sars'&&chance(.35)&&!e.boss){e.ail.stunned=Math.max(e.ail.stunned||0,.6);}
  else if(ru==='kan'){if(now-RN7.t>1000){RN7.t=now;RN7.kan=0;}if(RN7.kan++<5)P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.015);}
  else if(ru==='cekim'&&!e.boss){const tx=o&&o.fx!=null?o.fx:P.x,tz=o&&o.fz!=null?o.fz:P.z;const dx=tx-e.x,dz=tz-e.z,l=Math.hypot(dx,dz);if(l>.4)moveEnt(e,dx/l*Math.min(.6,l*.5),dz/l*Math.min(.6,l*.5),e.r);}
  else if(ru==='mana'){P.mp=Math.min(ST.maxMp,P.mp+2);s.mh7=(now-(s.mt7||0)<300)?(s.mh7||0)+1:1;s.mt7=now;if(s.mh7===3&&P.cds[s.key]>0)P.cds[s.key]*=.8;}
  else if(ru==='don'&&chance(.25)&&!e.boss){e.ail.frozen=Math.max(e.ail.frozen||0,.8);}
  if(ru==='patla'&&e.dead&&!e.p7){e.p7=1;fireBurst&&fireBurst(e.x,.8,e.z,.9);hitArea(e.x,e.z,2.2,s,.6,{r7:1,kb:3});}}catch(x){}return r;};}
/* ---- 2) KURAL DEĞİŞTİREN 20 EŞSİZ ---- */
const UNI7=[
 ['yarik','weapon','Yarık Açan','Her beceri önünde ilerleyen bir yer yarığı açar (%60).',{cast(s){const f=P.face,sx=Math.sin(f),cz=Math.cos(f);const t=uS();if(!t)return;for(let i=1;i<=3;i++)after(i*.09,()=>{const x=P.x+sx*i*1.4,z=P.z+cz*i*1.4;impactDecal(TEX.crack,x,z,1.6,0xffffff,.7,3);hitArea(x,z,1.2,t,.6,{kb:2});});}},{physP:30,aspd:8}],
 ['kuzgun','boots','Kuzgun Taklası','Takla attığın yerde 0,3 sn sonra hayalet bıçaklar patlar (%90).',{roll(){const x=P.x,z=P.z;after(.3,()=>{const s=uS();if(s){hitArea(x,z,2.2,s,.9,{kb:3});ringFx(x,z,0x9a7aff,.2,2.2,.35);}});}},{move:12,eva:40}],
 ['ruhhasat','amulet','Ruh Hasadı','Her öldürme etrafında dönen bir ruh küresi ekler (en fazla 6); küreler değdiği düşmana vurur.',{kill(){P.orb7=Math.min(6,(P.orb7||0)+1);P.orbT7=8;},tick(dt){if(!P.orb7)return;P.orbT7-=dt;if(P.orbT7<=0){P.orb7=0;return;}P.orbA7=(P.orbA7||0)+dt*3;if((P.orbH7=(P.orbH7||0)-dt)<=0){P.orbH7=.3;const s=uS();if(!s)return;for(let i=0;i<P.orb7;i++){const a=P.orbA7+i/P.orb7*6.28,x=P.x+Math.sin(a)*1.6,z=P.z+Math.cos(a)*1.6;if(chance(.5))sparks(x,1,z,[[.6,.8,1]],2,1,.3,.06);const e=near7(x,z,.8);if(e)dealHit(e,s,.25,{noLuck:1});}}}},{spellP:25,es:30}],
 ['buzkalp','armor','Buz Kalbi','Kritik vuruşların düşmanı 1 sn dondurur.',{hit(e,s,t,cr){if(cr&&!e.boss)e.ail.frozen=Math.max(e.ail.frozen||0,1);}},{coldRes:25,life:40}],
 ['simsekag','gloves','Yıldırım Ağı','Her vuruş %15 ihtimalle 3 düşmana sıçrayan bir şimşek salar.',{hit(e,s){if(!chance(.15)||P.sa7>performance.now())return;P.sa7=performance.now()+150;const sk=new Set([e]);let a=e;for(let i=0;i<3;i++){const b=near7(a.x,a.z,5,sk);if(!b)break;sk.add(b);boltFx([[a.x,1.1,a.z],[b.x,1.1,b.z]],0xc0e0ff,.05);dealHit(b,s,.45,{noLuck:1});a=b;}}},{lightP:30,crit:2}],
 ['koradim','boots','Kor Adımı','Yürürken ardında yanan izler bırakırsın.',{tick(dt){if(Math.hypot(INP.mv.x,INP.mv.z)<.3)return;P.ka7=(P.ka7||0)-dt;if(P.ka7>0)return;P.ka7=.28;const s=uS();if(s)hazard({x:P.x,z:P.z,r:.7,t:2.2,s,mult:.18,own:'p',kind:'fire'});}},{fireP:25,move:8}],
 ['miknatis','belt','Mıknatıs Kemer','Öldürdüğün düşman çevresindekileri cesedine çeker.',{kill(e){for(const o of Z.enemies)if(!o.dead&&!o.boss&&o!==e){const d=dist(o.x,o.z,e.x,e.z);if(d<5&&d>.5)moveEnt(o,(e.x-o.x)/d*Math.min(1.6,d-.5),(e.z-o.z)/d*Math.min(1.6,d-.5),o.r);}ringFx(e.x,e.z,0x8a5aff,.2,4,.3);}},{life:30,armP:20}],
 ['tersakis','helm','Tersine Akış','Hasar aldığında %25 ihtimalle 1,5 sn hasarsız olursun (8 sn\'de bir).',{hurt(){if(P.ta7>performance.now()||!chance(.25))return;P.ta7=performance.now()+8000;P.ifr=Math.max(P.ifr||0,1.5);ringFx(P.x,P.z,0xc0f0ff,.3,1.6,.5);llPush('⧗ Tersine Akış');}},{es:40,allRes:8}],
 ['agiryum','gloves','Ağır Yumruk','Saldırıların %25 yavaş ama her vuruş çevresine de %45 alan hasarı yapar.',{busy(){return 1.25;},hit(e,s){if(P.ay7>performance.now())return;P.ay7=performance.now()+120;hitArea(e.x,e.z,1.7,s,.45,{kb:2});}},{physP:35,stunP:30}],
 ['kortalih','ring','Kör Talih','Vuruşların %8 ihtimalle 5 kat hasar verir.',{hit(e,s){if(chance(.08)&&!e.dead){dealHit(e,s,4,{noLuck:1});dmgNum(e.x,e.z,'TALİH','light',true,1.3);}}},{crit:3,luck:20}],
 ['kanpakt','amulet','Kan Paktı','Savaştayken saniyede canının %1\'ini kaybedersin; her öldürme %6 can verir.',{tick(dt){if(Z.enemies.some(o=>!o.dead&&o.aggro&&dist(o.x,o.z,P.x,P.z)<10))P.hp=Math.max(1,P.hp-ST.maxHp*.01*dt);},kill(){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.06);}},{physP:40,leech:1.5}],
 ['gozkirp','boots','Göz Kırpması','Takla yerine 3,5 birim ileri ışınlanırsın.',{roll(){const f=Math.atan2(INP.mv.x||Math.sin(P.face),INP.mv.z||Math.cos(P.face));for(let d=3.5;d>.5;d-=.5){const x=P.x+Math.sin(f)*d,z=P.z+Math.cos(f)*d;if(!blocked(x,z,.35)){flashFx(P.x,1,P.z,0x9ad0ff,1.2,.2);P.x=x;P.z=z;flashFx(x,1,z,0x9ad0ff,1.2,.2);break;}}}},{move:10,eva:60}],
 ['mezarcan','helm','Mezar Çanı','Her 15. öldürmede çan çalar: ekrandaki tüm düşmanlar canlarının %10\'unu kaybeder.',{kill(){P.mc7=(P.mc7||0)+1;if(P.mc7<15)return;P.mc7=0;shake(.3);ringFx(P.x,P.z,0xffe0a0,.4,12,.6);sfx('lvl');for(const o of Z.enemies)if(!o.dead&&!o.ally&&dist(o.x,o.z,P.x,P.z)<16){o.hp-=o.max*(o.boss?.03:.1);if(o.hp<=0)killEnemy(o);}}},{life:35,spirit:10}],
 ['yavaszam','amulet','Yavaş Zaman','Canın %30\'un altına düştüğünde çevredeki düşmanlar 2 sn donar (20 sn\'de bir).',{hurt(){if(P.hp>ST.maxHp*.3||P.yz7>performance.now())return;P.yz7=performance.now()+20000;for(const o of Z.enemies)if(!o.dead&&dist(o.x,o.z,P.x,P.z)<7)o.ail.frozen=Math.max(o.ail.frozen||0,o.boss?.6:2);ringFx(P.x,P.z,0xaee8ff,.3,7,.6);llPush('❄ Zaman yavaşladı');}},{coldRes:20,life:30}],
 ['tekatis','weapon','Tek Atış','Her 3. beceri kullanımında sonraki 0,4 sn\'deki vuruşlar +%150 hasar verir.',{cast(){P.tk7=(P.tk7||0)+1;if(P.tk7>=3){P.tk7=0;P.tkT7=performance.now()+400;flashFx(P.x,1.4,P.z,0xffe080,1,.2);}},hit(e,s){if(P.tkT7>performance.now()&&!P.tkB7){P.tkB7=1;try{dealHit(e,s,1.5,{noLuck:1});}finally{P.tkB7=0;}}}},{critM:30,physP:20}],
 ['yanktakla','boots','Yankı Botları','Taklanın bittiği yerde sersemleten bir şok dalgası çıkar.',{roll(){after(.35,()=>{const s=uS();if(!s)return;ringFx(P.x,P.z,0xffd090,.2,2.6,.35);for(const o of Z.enemies)if(!o.dead&&dist(o.x,o.z,P.x,P.z)<2.6){dealHit(o,s,.8,{noLuck:1,kb:3});if(!o.boss)o.ail.stunned=Math.max(o.ail.stunned||0,.5);}});}},{move:10,armor:60}],
 ['karadelik','ring','Kara Delik','Elit ya da şampiyon öldürdüğünde 2 sn düşmanları çeken bir girdap açılır.',{kill(e){if(!(e.rar>=1||e.champ))return;let n=0;const x=e.x,z=e.z;const iv=()=>{if(!Z||n++>12)return;for(const o of Z.enemies)if(!o.dead&&!o.boss){const d=dist(o.x,o.z,x,z);if(d<6&&d>.4)moveEnt(o,(x-o.x)/d*.35,(z-o.z)/d*.35,o.r);}ringFx(x,z,0x6a3aff,.1,2.5,.18);if(n<12)after(.16,iv);};iv();}},{spellP:20,cdr:5}],
 ['sonsuzok','gloves','Sonsuz Sadak','Becerilerin %25 ihtimalle bekleme süresi olmadan tekrar hazır olur.',{cast(s){if(!s||!s.key)return;if(chance(.25))after(.05,()=>{if(P.cds[s.key]>0){P.cds[s.key]=0;sparks(P.x,1.5,P.z,[[1,.9,.5]],6,2,.4,.08);}});}},{cdr:8,aspd:8}],
 ['kiyamet','weapon','Kıyamet Tohumu','Vurduğun düşmana tohum ekilir; 3 sn sonra patlar (%120, düşman başına bir kez).',{hit(e,s){if(e.seed7||e.boss&&e.seedB7>performance.now())return;e.seed7=1;if(e.boss)e.seedB7=performance.now()+3000;after(3,()=>{e.seed7=0;if(!Z)return;fireBurst&&fireBurst(e.x,.8,e.z,1.1);hitArea(e.x,e.z,2.2,s,1.2,{kb:4});});}},{fireP:30,physP:20}],
 ['diken','armor','Diken Zırhı','Sana yakın dövüşte vuran düşman, zırhının %50\'si kadar hasar alır.',{hurt(src){if(!src||src.x==null||dist(src.x,src.z,P.x,P.z)>2.5||src.dead)return;const s=uS();if(!s)return;const cs=Object.assign({},s,{pk:{phys:(ST.armor||0)*.5+5,fire:0,cold:0,light:0}});dealHit(src,cs,1,{noLuck:1});}},{armor:120,armP:30}]];
const UNI7IDS=new Set();
{const N0=UNI.length;const UNI0=UNI.slice();const _uef=uEffOf;
 UNI7.forEach(([id,slot,name,d,fx,mods])=>{const key='u7_'+id;UEFF[key]=Object.assign({d},fx);const b=(BASES[slot]||[])[Math.min(3,(BASES[slot]||[]).length-1)];if(!b)return;UNI.push({id:'u7'+id,slot,base:b.n,name,mods,fx:key,fl:'Kurallar bükülür, bedeli sonra ödenir.'});UNI7IDS.add('u7'+id);});
 uEffOf=function(it){if(it&&it.rar===4&&it.uid&&UNI7IDS.has(it.uid)){const u=UNI.find(x=>x.id===it.uid);return u?u.fx:null;}
  if(!it||it.rar!==4||!it.uid)return null;const all=UNI0.concat(BUNI);const i=all.findIndex(u=>u.id===it.uid);if(i<0)return null;const u=all[i];return u.fx||UKEYS[i%UKEYS.length];};
 try{UCACHE.sig='';}catch(e){}}
/* ---- 3) İNİŞ DALLARI: her 5 katlık bölüm için 3 daldan birini seç (biyom + risk + ödül) ---- */
const ATL7=[{k:'kor',n:'Kor Dalı',b:'Demir Dökümhane',risk:'Düşman hasarı +%25',rew:'Ganimet +%40',dm:1.25,hp:1,wq:40,xp:0},
 {k:'kemik',en:['Bone Branch','Enemy life +30%','Experience +35%'],n:'Kemik Dalı',b:'Kemik Ossuaryumu',risk:'Düşman canı +%30',rew:'Tecrübe +%35',dm:1,hp:1.3,wq:0,xp:35},
 {k:'kristal',en:['Crystal Branch','Enemy life and damage +15%','Loot +20%, experience +20%'],n:'Kristal Dalı',b:'Kristal Damarı',risk:'Düşman canı ve hasarı +%15',rew:'Ganimet +%20, tecrübe +%20',dm:1.15,hp:1.15,wq:20,xp:20},
 {k:'golge',en:['Shadow Branch','Enemy damage +40%','Loot +60%'],n:'Gölge Dalı',b:'Batık Türbe',risk:'Düşman hasarı +%40',rew:'Ganimet +%60',dm:1.4,hp:1,wq:60,xp:0},
 {k:'buz',en:['Ice Branch','Enemy life +20%','Experience +20%, loot +15%'],n:'Buz Dalı',b:'Buz Mahzeni',risk:'Düşman canı +%20',rew:'Tecrübe +%20, ganimet +%15',dm:1,hp:1.2,wq:15,xp:20},
 {k:'katedral',en:['Cathedral Branch','No risk','A steady descent'],n:'Katedral Dalı',b:'Çökmüş Katedral',risk:'Risk yok',rew:'Dengeli yolculuk',dm:1,hp:1,wq:0,xp:0}];
function atlSeg7(f){return Math.floor((f-1)/5);}
function atlCur7(){if(!P||!Z||Z.kind!=='dungeon'||!Z.floor)return null;const k=(P.atl7||{})[atlSeg7(Z.floor)];return ATL7.find(a=>a.k===k)||null;}
function atlOpts7(seg){const r=mulberry(seg*131+7);const L=ATL7.slice();for(let i=L.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[L[i],L[j]]=[L[j],L[i]];}return L.slice(0,3);}
{const _bo=biomeOf;biomeOf=function(z){const B=_bo.apply(this,arguments);try{if(B&&P&&P.atl7&&z.floor&&!z.reg9){const k=P.atl7[atlSeg7(z.floor)];const a=ATL7.find(x=>x.k===k);if(a){const bb=BIOMES.find(x=>x.n===a.b);if(bb&&((z.floor||1)%2===1))return bb;}}}catch(e){}return B;};}
{const _ef=enterFloor;enterFloor=function(f){const r=_ef.apply(this,arguments),zone=Z,owner=P;setTimeout(()=>{try{if(!P||P!==owner||P.dead||Z!==zone||!Z||Z.kind!=='dungeon'||!Z.floor)return;const seg=atlSeg7(Z.floor);P.atl7=P.atl7||{};
  if(Z.floor>=6&&P.atl7[seg]==null&&!$('#atl7'))atlShow7(seg);const a=atlCur7();if(a){Z.wq=(Z.wq||0)+a.wq;Z.atl7=a;}}catch(e){}},700);return r;};}
function atlShow7(seg){const E7=typeof LANG12!=='undefined'&&LANG12==='en',O=atlOpts7(seg).map(a=>E7?Object.assign({},a,{n:a.en[0],risk:a.en[1],rew:a.en[2]}):a);const d=document.createElement('div');d.id='atl7';
 d.innerHTML=`<div class="atl7"><small>${E7?`DESCENT BRANCHES · FLOORS ${seg*5+1}–${seg*5+5}`:`İNİŞ DALLARI · ${seg*5+1}–${seg*5+5}. KATLAR`}</small><h2>${E7?'Which branch will you take?':'HANGİ DALA İNECEKSİN?'}</h2>${(()=>{try{const T=THEMES9[(seg*5+5)%THEMES9.length];return '<em class="rg9">'+(E7?'Realm: ':'Diyar: ')+T.n+'</em>';}catch(e){return '';}})()}<div class="atl7r">${O.map(a=>`<button data-a="${a.k}"><b>${a.n}</b><span class="r">⚠ ${a.risk}</span><span class="g">✦ ${a.rew}</span></button>`).join('')}</div><p>${E7?'Your choice lasts for this five-floor realm; risk and reward come together. The fifth floor is colossal.':'Seçim bu 5 katlık diyar boyunca geçerli; risk ve ödül birlikte gelir. 5. kat devasadır.'}</p></div>`;
 document.body.appendChild(d);d.onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;P.atl7[seg]=b.dataset.a;const a=ATL7.find(x=>x.k===b.dataset.a);if(Z){Z.wq=(Z.wq||0)+a.wq;Z.atl7=a;}d.remove();save();llPush(`⌖ ${a.n} seçildi · ${a.rew}`);sfx('click');};}
{const _se=spawnEnemy;spawnEnemy=function(z){const e=_se.apply(this,arguments);try{const a=z&&z.atl7;if(e&&a&&!e.ally){e.hp*=a.hp;e.max*=a.hp;e.dmg*=a.dm;if(a.xp)e.xpm=(e.xpm||1)*(1+a.xp/100);}}catch(x){}return e;};}
/* ---- 4) YAŞAYAN SİLAH: her silah öldürdükçe uyanır (500 / 2000 / 6000) ---- */
const LIV7=[[500,8,'Uyanan'],[2000,15,'Kana Doymuş'],[6000,25,'Efsaneleşmiş']];
function livLv7(it){const k=(it&&it.k7)||0;let l=0;for(let i=0;i<LIV7.length;i++)if(k>=LIV7[i][0])l=i+1;return l;}
{const _ke=killEnemy;killEnemy=function(e){const w=P&&P.eq&&P.eq.weapon;const l0=w?livLv7(w):0;const r=_ke.apply(this,arguments);try{if(w&&e&&!e.ally){w.k7=(w.k7||0)+1;const l1=livLv7(w);if(l1>l0){calcStats();banner('Silahın uyandı','“'+LIV7[l1-1][2]+'” · tüm hasar +%'+LIV7[l1-1][1]);sfx('lvl');}}}catch(x){}return r;};}
{const _gs=gatherStats;gatherStats=function(){const s=_gs.apply(this,arguments);try{const w=P.eq&&P.eq.weapon;const l=livLv7(w);if(l){s.physP=(s.physP||0)+LIV7[l-1][1];s.spellP=(s.spellP||0)+LIV7[l-1][1];}}catch(e){}return s;};}
{const _tp=tipHTML;tipHTML=function(it){let h=_tp.apply(this,arguments);try{if(it&&it.kind==='gear'&&it.slot==='weapon'){const k=it.k7||0,l=livLv7(it),nx=LIV7[l];h+=`<div class="liv7">⚔ Yaşayan silah · ${l?LIV7[l-1][2]+' (+%'+LIV7[l-1][1]+')':'uyumuyor'} · ${k}${nx?' / '+nx[0]:''} öldürme</div>`;}}catch(e){}return h;};}
/* ---- 5) BESTIARY ARAŞTIRMASI: türe göre 100/500/1000 öldürme → o türe +%5/10/15 hasar ---- */
function besLv7(t){const n=((P.bk7||{})[t])||0;return n>=1000?15:n>=500?10:n>=100?5:0;}
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&e.t&&!e.ally&&!e.boss){P.bk7=P.bk7||{};const t=String(e.t).replace(/^v_/,'');const b0=besLv7(t);P.bk7[t]=(P.bk7[t]||0)+1;const b1=besLv7(t);if(b1>b0)llPush(`❧ Araştırma: ${(ENEMY[t]&&ENEMY[t].n)||t} türüne +%${b1} hasar`);}}catch(x){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,mult,o){try{if(e&&e.t&&P.bk7){const b=besLv7(String(e.t).replace(/^v_/,''));if(b)mult=(mult==null?1:mult)*(1+b/100);}}catch(x){}return _dh.call(this,e,s,mult,o);};}
/* ---- 6) BOSS AŞAMALARI: %66 ve %33'te öfke + çağrı + işaretli ezme ---- */
function tele7(x,z,r,t,fn,col){const g=new THREE.Group();const rg=new THREE.Mesh(new THREE.RingGeometry(r*.92,r,48),new THREE.MeshBasicMaterial({color:col||0xff4020,transparent:true,opacity:WARN_GROUND390.edge,depthWrite:false}));const fl=new THREE.Mesh(new THREE.CircleGeometry(r,48),new THREE.MeshBasicMaterial({color:col||0xff4020,transparent:true,opacity:WARN_GROUND390.fill,depthWrite:false}));
 rg.rotation.x=fl.rotation.x=-Math.PI/2;g.add(rg,fl);g.position.set(x,.06,z);fl.scale.set(.01,.01,.01);Z.group.add(g);const z0=Z;let a=0;const st=()=>{if(Z!==z0){return;}a+=1/30;const k=Math.min(1,a/t);fl.scale.setScalar(Math.max(.01,k));if(k<1)after(1/30,st);else{Z.group.remove(g);fn&&fn();}};st();}
/* ---- 7) MAHZEN OLAYLARI: rehine · gezgin tüccar · lanetli düello · çöken tavan ---- */
function evRoom7(){const L=(Z.rooms||[]).filter((r,i)=>i>0&&r!==Z.exitRoom&&dist(r.cx,r.cy,P.x,P.z)>10);return L.length?pick(L):null;}
function evAdd7(kind,label,col,act){const r=evRoom7();if(!r)return;const x=r.cx+.5,z=r.cy+.5;const g=new THREE.Group();const m=new THREE.Mesh(new THREE.OctahedronGeometry(.35,0),new THREE.MeshBasicMaterial({color:col}));m.position.y=1.3;g.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.05,32),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.6,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.05;g.add(ring);g.position.set(x,0,z);Z.group.add(g);
 const o={kind:'ev7',x,z,r:1.6,label,g,act:function(){if(this.used)return;this.used=true;g.visible=false;act(x,z);}};Z.inter.push(o);Z.labels&&Z.labels.push({x,y:2,z,t:label});XTICK7.push(dt=>{m.rotation.y+=dt*2;m.position.y=1.3+Math.sin(performance.now()/400)*.12;});}
const XTICK7=[];XTICK.push(dt=>{if(!Z||Z.kind==='town'){XTICK7.length=0;return;}for(const f of XTICK7)f(dt);});
function evSpawn7(){if(!Z||Z.kind!=='dungeon'||!Z.rooms||Z.ev7)return;Z.ev7=1;if(!chance(.45)||!(typeof KSF950==='undefined'||KSF950.yer(Z,'ev7')))return;XTICK7.length=0;const k=pick(['rehine','tuccar','duello','tavan']);const A=ACTS[Z.act]||ACTS[0];
 if(k==='rehine')evAdd7(k,'⛓ Rehine · kurtar',0x7fe0ff,(x,z)=>{for(let i=0;i<6;i++)spawnEnemy(Z,pick(A.mobs),x+R(-4,4),z+R(-4,4),i<1?1:0);banner('Pusu!','Rehineyi kurtarmak için dalgayı temizle');const want=Z.enemies.filter(e=>!e.dead).length;let n=0;const chk=()=>{if(!Z)return;const al=Z.enemies.filter(e=>!e.dead&&!e.ally&&dist(e.x,e.z,x,z)<10).length;if(al===0||n++>60){P.gold+=150+P.lvl*15;gainXp(xpNeed(P.lvl)*.08);dropItem(makeGear(Z.alvl,2),x,z);banner('Rehine kurtarıldı','+altın, +tecrübe, nadir eşya');sfx('lvl');}else after(1,chk);};after(2,chk);});
 if(k==='tuccar'){const it=makeGear(Z.alvl+1,chance(.3)?3:2);const pr=Math.round(itemValue(it)*3+100);evAdd7(k,'⚖ Gezgin tüccar · '+pr+' altın',0xffd060,(x,z)=>{if(P.gold<pr){llPush('⚖ Tüccar: “Altının yetmiyor, yolcu.”');const o=Z.inter[Z.inter.length-1];if(o){o.used=false;o.g.visible=true;}return;}P.gold-=pr;dropItem(it,x,z);llPush('⚖ Tüccardan alındı: '+labelText(it));sfx('gold');});}
 if(k==='duello')evAdd7(k,'⚔ Lanetli düello',0xff4060,(x,z)=>{const e=spawnEnemy(Z,pick(A.mobs),x,z,2);if(e){e.hp*=2.5;e.max*=2.5;e.dmg*=1.3;e.name=(e.name||'')+' · Düellocu';e.duel7=1;}banner('Lanetli düello','Onu yen, ödül senin');});
 if(k==='tavan')evAdd7(k,'⚠ Çatlak tavan · yaklaş',0xffa040,(x,z)=>{banner('Tavan çöküyor!','8 saniye hayatta kal');let n=0;const drop=()=>{if(!Z||n++>=16){if(Z&&n>16){dropItem(makeGear(Z.alvl,chance(.4)?3:2),P.x,P.z);llPush('◆ Çöküşten sağ çıktın · ödül düştü');}return;}const tx=P.x+R(-3,3),tz=P.z+R(-3,3);tele7(tx,tz,1.3,.8,()=>{if(dist(P.x,P.z,tx,tz)<1.3)enemyHitPlayer({x:tx,z:tz,name:'Düşen taş',dmg:ST.maxHp*.12},ST.maxHp*.12,'phys','rock');shake(.2);},0xffa040);after(.5,drop);};drop();});}
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&e.duel7){dropItem(makeGear(Z.alvl+2,chance(.5)?3:2),e.x,e.z);banner('Düello kazanıldı','Ödül düştü');}}catch(x){}return r;};}
{const _ef=enterFloor;enterFloor=function(){const r=_ef.apply(this,arguments);setTimeout(()=>{try{evSpawn7();}catch(e){}},1200);return r;};}
/* ---- 9) AKICILIK: animasyon geçişi (80–120 ms) · kor gibi yanarak ölüm · dinamik kamera · sis perdeli harita · adım sesi · sayı biçimi ---- */
/* Three r147's own Object3D Euler callback only recomputes its quaternion.
   Blend all three axes at once for that exact callback. Preserve sequential
   callbacks for custom rotations (e.g. the animal tail's side effects). */
const ROT7={code:Function.prototype.toString.call(scene.rotation._onChangeCallback),set:THREE.Euler.prototype.set};
function blendRot7(r,L,pv,k){
 const ok=r.bc7||(r.bc7=L.map(n=>{const o=n.rotation,cb=o._onChangeCallback;
  return Object.getPrototypeOf(o)===THREE.Euler.prototype&&typeof cb==='function'&&Function.prototype.toString.call(cb)===ROT7.code?cb:null;}));
 for(let i=0;i<L.length;i++){const n=L[i],o=n.rotation,p=pv[i];
  if(ok[i]&&ok[i]===o._onChangeCallback&&o.set===ROT7.set&&n.quaternion.setFromEuler===THREE.Quaternion.prototype.setFromEuler)
   o.set(p[0]+(o.x-p[0])*k,p[1]+(o.y-p[1])*k,p[2]+(o.z-p[2])*k);
  else{o.x=p[0]+(o.x-p[0])*k;o.y=p[1]+(o.y-p[1])*k;o.z=p[2]+(o.z-p[2])*k;}}
}
function bones7(r){if(r.bn7)return r.bn7;const L=[];r.root.traverse(o=>{if(o.isGroup||o.type==='Object3D'){if(o!==r.root)L.push(o);}});r.bn7=L;r.pv7=L.map(o=>[o.rotation.x,o.rotation.y,o.rotation.z]);r.bt7=0;return L;}
{const _ar=animRig;animRig=function(r,dt,s){const res=_ar.apply(this,arguments);try{if(!r||r.off5||(r.lodC5&&r!==(P&&P.rig)))return res;const L=bones7(r),pv=r.pv7;let big=false;
  for(let i=0;i<L.length;i++){const o=L[i].rotation,p=pv[i];if(Math.abs(o.x-p[0])>.45||Math.abs(o.y-p[1])>.45||Math.abs(o.z-p[2])>.45){big=true;break;}}if(big)r.bt7=.1;
  if(r.bt7>0){r.bt7-=dt;const k=1-Math.exp(-(dt||.016)/.03);blendRot7(r,L,pv,k);}
  for(let i=0;i<L.length;i++){const o=L[i].rotation,p=pv[i];p[0]=o.x;p[1]=o.y;p[2]=o.z;}}catch(e){}return res;};}
const BURN7=[];
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e&&e.rig&&e.rig.mats&&!e.boss&&BURN7.length<40&&!(typeof FGOV!=='undefined'&&FGOV.lv>=3))BURN7.push({e,t:0,ms:e.rig.mats.filter(m=>m&&m.emissive)});}catch(x){}return r;};}
XTICK.push(dt=>{for(let i=BURN7.length-1;i>=0;i--){const b=BURN7[i];b.t+=dt;const k=Math.min(1,b.t/.7);for(const m of b.ms){m.emissive.setRGB(1,.35*(1-k)+.1,.05);m.emissiveIntensity=Math.sin(k*Math.PI)*1.8;}
 if(chance(dt*18)&&b.e.rig)PA.emit(b.e.x+R(-.3,.3),R(.3,1.4),b.e.z+R(-.3,.3),R(-.3,.3),R(.8,1.8),R(-.3,.3),.7,.12,[[1,.6,.2],[1,.3,.05]]);if(k>=1)BURN7.splice(i,1);}});
// Keep the player's own zoom intact. Follow the closest engaged boss,
 // with a bounded offset even in portrait and when it teleports.
const CAM7={m:1,x:0,z:0,zone:null};
XTICK.push(dt=>{
 const c=CAM7;
 if(!ok7()||c.zone!==Z||SET.nf12||KOR182.reduce.matches){
  c.zone=Z;c.x=c.z=0;c.m=1;return;
 }
 let n=0,best=196,dx=0,dz=0;
 for(const e of Z.enemies){
  if(e.dead||e.ally)continue;
  const x=e.x-P.x,z=e.z-P.z,d=x*x+z*z;
  if(d<81)n++;
  if(e.boss&&e.aggro&&d<best){best=d;dx=x;dz=z;}
 }
 const range=Math.sqrt(best),boss=best<196;
 const pull=boss?Math.min(.22,(innerWidth<innerHeight?.65:1.15)/Math.max(1,range)):0;
 const target=Math.max(n>=12?1.12:n>=7?1.05:1,boss?1.025+Math.min(.14,range*.016):1);
 const k=1-Math.exp(-dt*3.4);
 c.x+=(dx*pull-c.x)*k;c.z+=(dz*pull-c.z)*k;c.m+=(target-c.m)*(1-Math.exp(-dt*1.9));
});
{const _dm=drawMap;drawMap=function(){const r=_dm.apply(this,arguments);try{if(!Z||Z.kind==='town'||!Z.grid)return r;if(!Z.fog7){const c=document.createElement('canvas');c.width=Z.W;c.height=Z.H;Z.fog7=c;Z.fogx7=c.getContext('2d');Z.fogx7.fillStyle='#fff';}
  const fx=Z.fogx7,R7=7;fx.beginPath();fx.arc(P.x,P.z,R7,0,7);fx.fill();const cw=200,s=Math.min(cw/30,4.2)*(cam.zoom>1.1?.8:1),ox=cw/2-P.x*s,oy=cw/2-P.z*s;
  mmc.save();mmc.globalCompositeOperation='destination-in';mmc.imageSmoothingEnabled=true;mmc.drawImage(Z.fog7,ox,oy,Z.W*s,Z.H*s);mmc.restore();mmc.save();mmc.globalCompositeOperation='destination-over';mmc.fillStyle='rgba(10,6,4,.85)';mmc.fillRect(0,0,cw,cw);mmc.restore();}catch(e){}return r;};}
const STEP7={d:0,lx:0,lz:0,buf:null};
function stepSnd7(){try{if(!AU.ctx||!SET.sound)return;const c=AU.ctx;if(!STEP7.buf){const b=c.createBuffer(1,c.sampleRate*.08,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);STEP7.buf=b;}
 const B=Z.biome5,w=B?B.wall:'town';const f={crystal:[4200,'highpass'],ice:[3600,'highpass'],bone:[2400,'bandpass'],organic:[500,'lowpass'],rock:[900,'lowpass'],obsidian:[1800,'bandpass'],iron:[1500,'bandpass']}[w]||[1100,'lowpass'];
 const s=c.createBufferSource();s.buffer=STEP7.buf;s.playbackRate.value=R(.85,1.15);const q=c.createBiquadFilter();q.type=f[1];q.frequency.value=f[0];const g=c.createGain();g.gain.value=.05;s.connect(q);q.connect(g);g.connect(AU.m);s.start();}catch(e){}}
XTICK.push(dt=>{if(MODE!=='play'||!P||P.dead||!Z)return;const d=dist(P.x,P.z,STEP7.lx,STEP7.lz);STEP7.lx=P.x;STEP7.lz=P.z;if(d>1.5)return;STEP7.d+=d;if(STEP7.d>1.45){STEP7.d=0;stepSnd7();}});
function fmtN7(v){const n=+v;if(!isFinite(n)||Math.abs(n)<10000)return v;return Math.abs(n)>=1e6?(n/1e6).toFixed(1).replace('.',',')+'Mn':(n/1e3).toFixed(1).replace('.',',')+'B';}
{const _dn=dmgNum;dmgNum=function(x,z,v){if(typeof v==='number'||(typeof v==='string'&&/^\d+$/.test(v)))arguments[2]=fmtN7(v);return _dn.apply(this,arguments);};}
/* ---- 10) KODEKS: Mühürler sekmesi ---- */
{const X=XP.codex;X.tabs.push(['run7','Mühürler']);const _h=X.html;X.html=function(){const t=PTAB||'c';
 if(t==='run7'){const keys=(P.load||[]).filter(Boolean);return`<div class="ilg5"><h3>Davranış mühürleri</h3><p>Rünler becerinin sayılarını ve elementini değiştirir; <b>mühür</b> ise davranışını. Her beceriye rününe ek olarak bir mühür takılır: 1. mühür seviye 10'da, 2. si 20'de, 3. sü 30'da açılır.</p>${keys.map(k=>{const sk=SKILLS[k],R=runesOf7(k),cur=(P.rune7||{})[k];return`<div class="rn7"><b>${esc(sk.n)}</b><div>${R.map((rk,i)=>{const lk=P.lvl<[10,20,30][i];return`<button class="btn sm${cur===i?' pri':''}" data-r7="${k}:${i}" ${lk?'disabled':''} title="${esc(RUNE7[rk].d)}">${RUNE7[rk].n}${lk?' · Sv'+[10,20,30][i]:''}</button>`;}).join('')}<button class="btn sm" data-r7="${k}:x">Yok</button></div><small>${cur!=null?esc(RUNE7[R[cur]].d):'Mühür takılı değil.'}</small></div>`;}).join('')}</div>`;}

 return _h.apply(this,arguments);};}
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('[data-r7]');if(r){const[k,i]=r.dataset.r7.split(':');P.rune7=P.rune7||{};if(i==='x')delete P.rune7[k];else P.rune7[k]=+i;save();try{renderPanel();}catch(x){}sfx('click');}
},true);

PERSIST.push('rune7','atl7','bk7');
