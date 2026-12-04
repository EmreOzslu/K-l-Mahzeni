/* YOLK20 · Alfa 1.5 · Yol kuralları: 48 yükseliş yolunun her biri oynanışın bir kuralını değiştirir (yüzde bonus değil).
 İlk yol (Sv 50) kendi kuralını verir; ilahlık (Sv 100) üstüne ikinci kuralı ekler (ana yolun kuralı korunur).
 Kancalar: dealHit (önce: çarpan/kesin kritik/kritiksiz · sonra: vuruş etkisi), enemyHitPlayer (alınan hasar), doRoll, useSkill,
 killEnemy, playerDie (ölümden kurtulma), payCost (bedel), XSTAT (takas), XTICK 0,25 sn (aura/sayaç). Kare başına ayırma yok.
 Ek vuruşlar R20.busy ile özyinelemesiz; ağır efektler (boltFx) saniyede en çok ~6 kez. */
const R20={on:1,busy:0,act:[],lastS:null,st:{},t:0,mvT:0,stillT:0,ox:0,oz:0,fx:0};
const K20={};
const EN20=typeof EN18!=='undefined'&&EN18;
function t20(a,b){return EN20?b:a;}
function act20(){return R20.act;}
function near20(x,z,r,max,skip){const out=[];const L=Z&&Z.enemies;if(!L)return out;const r2=r*r;for(const e of L){if(e.dead||e===skip||!e.rig||!e.rig.root.visible)continue;const dx=e.x-x,dz=e.z-z;if(dx*dx+dz*dz<=r2){out.push(e);if(out.length>=(max||99))break;}}return out;}
function hit20(e,m,o){const s=R20.lastS;if(!s||!e||e.dead)return 0;R20.busy=1;let r=0;try{r=dealHit(e,s,m,o||{})||0;}catch(_){}R20.busy=0;return r;}
function heal20(v){if(!P||P.dead)return;P.hp=Math.min(ST.maxHp,P.hp+v);}
function fxOk20(){if(R20.fx>=6)return false;R20.fx++;return true;}
function bolt20(a,b,col){if(!fxOk20()||LOW)return;try{boltFx([[a.x,1.1,a.z],[b.x,1.1,b.z]],col);}catch(_){}}
function tag20(txt,col){try{dmgNum(P.x,P.z,txt,col||'evade',false,2);}catch(_){}}
function elite20(e){return e.boss||e.champ||(e.rar||0)>=1;}
function behind20(e){const fx=Math.sin(e.face||0),fz=Math.cos(e.face||0),dx=P.x-e.x,dz=P.z-e.z,l=Math.hypot(dx,dz)||1;return (fx*dx+fz*dz)/l<-.25;}
function S20(){return R20.st;}
/* ---------- 48 kural: [cls][i] = {n,en,(pre,hit,hurt,roll,kill,skill,tick,die,cost,stat)} ---------- */
const YK20={
avci:[
 {n:'Sabit nişan: 0,8 sn kıpırdamadan durunca vuruşların +%40 hasar verir ve hedefin çevresine %30 parça saçar. Hareket edince biter.',en:'Steady aim: standing still for 0.8 s gives +40% damage and your hits splinter for 30% around the target. Moving ends it.',
  pre:(e,s,C)=>{if(R20.stillT>=.8)C.m*=1.4;},hit:(e,s,v)=>{if(R20.stillT>=.8&&s.key)for(const o of near20(e.x,e.z,2.2,3,e))hit20(o,.3);}},
 {n:'Gölge adımı: takla 1,5 sn görünmez yapar; görünmezken düşmanlar sana isabet edemez, ilk vuruşun kesin kritiktir ve ×1,5 vurur.',en:'Shadow step: dodging makes you invisible for 1.5 s; enemies cannot hit you, and your first hit is a guaranteed crit at ×1.5.',
  roll:()=>{S20().inv=1.5;tag20(t20('Gölgede','Shadowed'));try{vSprite(P.x,1,P.z,'smoke_05',0x302040,2.4,.6,0);}catch(_){}},
  pre:(e,s,C)=>{if(S20().inv>0&&s.key){C.crit=1;C.m*=1.5;S20().inv=0;}},hurt:d=>S20().inv>0?0:d},
 {n:'Rüzgâr yükü: koştuğun her 12 m bir yük doldurur; dolu yükle vuruşun 4 düşmana zincir şimşek atar.',en:'Wind charge: every 12 m you run fills a charge; a charged hit chains lightning to 4 enemies.',
  tick:dt=>{const st=S20();st.wind=Math.min(12,(st.wind||0)+R20.mv);},hit:(e,s,v)=>{const st=S20();if((st.wind||0)>=12&&s.key){st.wind=0;let a=e;for(const o of near20(e.x,e.z,7,4,e)){bolt20(a,o,0xa0e0ff);hit20(o,.6);a=o;}}}},
 {n:'Av içgüdüsü: canı yarının altındaki düşmanlara +%50 hasar; onları öldürmek 2 sn +%30 hız ve canının %3\'ünü verir.',en:'Hunter instinct: +50% damage to enemies below half life; killing them gives +30% speed for 2 s and 3% life.',
  pre:(e,s,C)=>{if(e.hp<e.max*.5)C.m*=1.5;},kill:e=>{S20().rush=2;heal20(ST.maxHp*.03);}},
 {n:'Hayalet beden: hareket ederken %25 isabetten kaçarsın; takla geçtiğin düşmanları 1,5 sn dondurur.',en:'Ghost body: while moving you evade 25% of hits; dodging freezes enemies you pass through for 1.5 s.',
  hurt:d=>R20.mv>0&&chance(.25)?(tag20(t20('Hayalet','Ghost')),0):d,roll:()=>{for(const o of near20(P.x+P.rdx*1.5,P.z+P.rdz*1.5,2.2,6)){o.ail.frozen=Math.max(o.ail.frozen||0,1.5);}}},
 {n:'Kara güneş: her 5. vuruş hedefin gölgesinden ikinci bir tam vuruş çıkarır ve hedefi 3 sn savunmasız bırakır.',en:'Black sun: every 5th hit strikes again from the target\'s shadow at full damage and leaves it vulnerable for 3 s.',
  hit:(e,s,v)=>{if(!s.key)return;const st=S20();st.n5=(st.n5||0)+1;if(st.n5>=5){st.n5=0;e.ail.vuln=Math.max(e.ail.vuln||0,3);hit20(e,1);try{vSprite(e.x,.2,e.z,'smoke_05',0x100818,2,.5,0);}catch(_){}}}}],
rahip:[
 {n:'Kan büyüsü: beceriler mana yerine can harcar. Öldürdüğün her düşman canının %4\'ünü geri verir.',en:'Blood magic: skills cost life instead of mana. Every kill restores 4% of your life.',
  cost:c=>{if(c<=0)return true;if(P.hp<=c*1.1+1)return false;P.hp-=c*1.1;return true;},kill:()=>heal20(ST.maxHp*.04)},
 {n:'Ceset patlatma: öldürdüğün düşmanlar 0,5 sn sonra patlar ve çevresine öldürücü vuruşun %40\'ı kadar soğuk hasar verir.',en:'Corpse burst: enemies you kill explode after 0.5 s, dealing 40% of the killing blow as cold damage around them.',
  kill:e=>{const x=e.x,z=e.z;after(.5,()=>{try{ringFx(x,z,0x80c0ff,.3,2.6,.4);}catch(_){}for(const o of near20(x,z,2.6,6))hit20(o,.4);});}},
 {n:'Kan kalkanı: vuruşların %3 can çalar; canın doluyken çalınan can kalkana dönüşür (en çok canının %30\'u).',en:'Blood shield: hits leech 3% as life; at full life the leech becomes a shield (up to 30% of your life).',
  hit:(e,s,v)=>{const g=v*.03;if(P.hp<ST.maxHp)heal20(g);else{P.shield=Math.min(ST.maxHp*.3,(P.shield||0)+g);P.shieldC=0xc02030;}}},
 {n:'Veba: vuruşlar veba bulaştırır (lanet); vebalı düşman ölünce veba en yakın 3 düşmana sıçrar ve onlara %35 vurur.',en:'Plague: hits infect (curse); when an infected enemy dies the plague jumps to 3 nearby enemies for 35%.',
  hit:e=>{e.ail.curse=Math.max(e.ail.curse||0,4);e.plg20=1;},kill:e=>{if(!e.plg20)return;for(const o of near20(e.x,e.z,6,3)){o.ail.curse=Math.max(o.ail.curse||0,4);o.plg20=1;bolt20(e,o,0x80ff60);hit20(o,.35);}}},
 {n:'Kemik zırhı: öldürdüğün her düşman bir kemik plakası verir (en çok 5). Her plaka gelen darbenin %25\'ini emip kırılır ve çevreye kemik saçar.',en:'Bone armor: each kill grants a bone plate (max 5). A plate absorbs 25% of a hit, then shatters into bone shards around you.',
  kill:()=>{const st=S20();st.bone=Math.min(5,(st.bone||0)+1);},hurt:d=>{const st=S20();if((st.bone||0)>0){st.bone--;for(const o of near20(P.x,P.z,3,5))hit20(o,.3);try{ringFx(P.x,P.z,0xe8dcc0,.3,3,.35);}catch(_){}return d*.75;}return d;}},
 {n:'Boşluk açlığı: manan %30\'un altındayken hasarın +%40; mana bittiğinde beceriler bedavadır ama her biri canının %3\'ünü yakar.',en:'Void hunger: below 30% mana you deal +40% damage; at zero mana skills are free but each burns 3% life.',
  pre:(e,s,C)=>{if(P.mp<ST.maxMp*.3)C.m*=1.4;},cost:c=>{if(c<=0)return true;if(P.mp>=c){P.mp-=c;return true;}if(P.hp<=ST.maxHp*.05)return false;P.hp-=ST.maxHp*.03;return true;}}],
sovalye:[
 {n:'Kalkan duruşu: hareketsizken önünden gelen hasarın %40\'ını bloklarsın; bloklanan hasar bir sonraki vuruşuna eklenir.',en:'Shield stance: while still you block 40% of damage from the front; blocked damage is added to your next hit.',
  hurt:(d,src)=>{if(R20.stillT<.4||!src)return d;const fx=Math.sin(P.face),fz=Math.cos(P.face),dx=src.x-P.x,dz=src.z-P.z;if((fx*dx+fz*dz)/(Math.hypot(dx,dz)||1)<.2)return d;const b=d*.4;S20().blk=Math.min(ST.maxHp,(S20().blk||0)+b);try{sparks(P.x,1.1,P.z,[[1,.9,.5]],5,2,.25,.08);}catch(_){}return d-b;},
  pre:(e,s,C)=>{const st=S20();if(st.blk>0&&s.key){C.add=st.blk;st.blk=0;}}},
 {n:'Öfke: her vuruş bir öfke yığını verir (+%4 hasar, en çok 10). 3 sn vurmazsan sıfırlanır; canın %30\'un altındayken yığınlar iki kat sayılır.',en:'Fury: each hit grants a stack (+4% damage, max 10), lost after 3 s without hitting; below 30% life stacks count double.',
  pre:(e,s,C)=>{const st=S20();C.m*=1+(st.fury||0)*.04*(P.hp<ST.maxHp*.3?2:1);},hit:(e,s)=>{if(!s.key)return;const st=S20();st.fury=Math.min(10,(st.fury||0)+1);st.furyT=3;},tick:dt=>{const st=S20();if(st.furyT>0){st.furyT-=dt;if(st.furyT<=0)st.fury=0;}}},
 {n:'Demir beden: %10 yavaşsın ama aldığın hasar %20 azalır; her 10 darbede ayağının altından demir şok dalgası çıkar.',en:'Iron body: 10% slower, but you take 20% less damage; every 10 hits taken release an iron shockwave.',
  stat:add=>add('move',-10),hurt:d=>{const st=S20();st.ih=(st.ih||0)+1;if(st.ih>=10){st.ih=0;try{ringFx(P.x,P.z,0xff8040,.4,4,.45);shake(.25);}catch(_){}for(const o of near20(P.x,P.z,4,8)){hit20(o,.8);o.ail.stunned=Math.max(o.ail.stunned||0,.8);}}return d*.8;}},
 {n:'Kudret: kritik vuruş yapamazsın; bunun yerine tüm vuruşların +%45 hasar verir ve %20 ihtimalle sersemletir.',en:'Might: you cannot crit; instead all hits deal +45% damage and have a 20% chance to stun.',
  pre:(e,s,C)=>{C.nocrit=1;C.m*=1.45;},hit:e=>{if(chance(.2))e.ail.stunned=Math.max(e.ail.stunned||0,1);}},
 {n:'Kan bedeli: eksik canının her %10\'u +%6 hasar verir; vuruşların %1,5 can çalar.',en:'Blood price: every 10% missing life gives +6% damage; hits leech 1.5% as life.',
  pre:(e,s,C)=>{C.m*=1+Math.floor((1-P.hp/ST.maxHp)*10)*.06;},hit:(e,s,v)=>heal20(v*.015)},
 {n:'Savurma: vuruşların düşmanı geri iter; duvara çarpan düşman ×0,6 ek hasar alır ve 1 sn sersemler.',en:'Hurl: your hits knock enemies back; an enemy slammed into a wall takes ×0.6 extra damage and is stunned for 1 s.',
  hit:(e,s)=>{if(!s.key||e.boss||e.dead)return;const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1;const w=moveEnt(e,dx/l*.9,dz/l*.9,e.r||.5);if(w){e.ail.stunned=Math.max(e.ail.stunned||0,1);hit20(e,.6);try{sparks(e.x,.8,e.z,[[1,.8,.5]],6,3,.3,.1);}catch(_){}}}}],
rahibe:[
 {n:'Uzak uç: 3 m\'den uzaktaki düşmanlara +%35, dibindekilere -%10 hasar. Mızrağın mesafeyi ödüllendirir.',en:'Long point: +35% damage to enemies farther than 3 m, -10% to those right next to you.',
  pre:(e,C0,C)=>{const d=Math.hypot(e.x-P.x,e.z-P.z);C.m*=d>3?1.35:.9;}},
 {n:'Yarma hücumu: takla içinden geçtiğin her düşmana vurur; takla bekleme süresi %40 kısalır.',en:'Cleaving charge: your dodge hits every enemy you pass through; dodge cooldown is 40% shorter.',
  roll:()=>{P.rollCd*=.6;const x=P.x,z=P.z,dx=P.rdx,dz=P.rdz;after(.18,()=>{for(const o of near20(x+dx*1.6,z+dz*1.6,2.2,6))hit20(o,.7,{fx:x,fz:z});});}},
 {n:'Rüzgâr yükleri: her takla bir yük verir (en çok 3); bir beceri kullandığında yük başına +%20 hasar alır, yükler harcanır.',en:'Wind charges: each dodge grants a charge (max 3); your next skill consumes them for +20% damage each.',
  roll:()=>{const st=S20();st.wc=Math.min(3,(st.wc||0)+1);tag20('✦'.repeat(st.wc));},skill:()=>{const st=S20();st.wcB=(st.wc||0);st.wc=0;st.wcT=1.2;},pre:(e,s,C)=>{const st=S20();if(st.wcT>0)C.m*=1+(st.wcB||0)*.2;},tick:dt=>{const st=S20();if(st.wcT>0)st.wcT-=dt;}},
 {n:'Çelik orman: 4 m içindeki her düşman aldığın hasarı %5 azaltır (en çok %30). Kuşatıldıkça sertleşirsin.',en:'Steel forest: each enemy within 4 m reduces damage you take by 5% (max 30%). The more surrounded, the harder you get.',
  tick:()=>{S20().sf=Math.min(6,near20(P.x,P.z,4,6).length);},hurt:d=>d*(1-(S20().sf||0)*.05)},
 {n:'Savaş narası: elit ve patronlara +%30 hasar; elit öldürmek 8 sn boyunca tüm hasarını +%25 artırır.',en:'War cry: +30% damage to elites and bosses; killing an elite gives +25% damage for 8 s.',
  pre:(e,s,C)=>{if(elite20(e))C.m*=1.3;if(S20().cry>0)C.m*=1.25;},kill:e=>{if(elite20(e)){S20().cry=8;tag20(t20('Savaş narası!','War cry!'));}},tick:dt=>{const st=S20();if(st.cry>0)st.cry-=dt;}},
 {n:'Gök gürlemesi: kritik vuruşların en yakın 2 düşmana zincir şimşek olarak sıçrar (%50).',en:'Thunderclap: your crits chain as lightning to the 2 nearest enemies (50%).',
  hit:(e,s,v,crit)=>{if(!crit)return;let a=e;for(const o of near20(e.x,e.z,6,2,e)){bolt20(a,o,0xb0d0ff);hit20(o,.5);a=o;}}}],
dansci:[
 {n:'Arkadan bıçak: düşmanın sırtına vurduğun her darbe kesin kritiktir.',en:'Backstab: every hit to an enemy\'s back is a guaranteed crit.',
  pre:(e,s,C)=>{if(!e.boss&&behind20(e))C.crit=1;}},
 {n:'Yankı: takla attığın yerde 3 sn bir yansıman kalır; bu sürede her vuruşun yansımandan da %35 vurur.',en:'Echo: your reflection stays where you dodged for 3 s; meanwhile every hit strikes again from it for 35%.',
  roll:()=>{const st=S20();st.ex=P.x;st.ez=P.z;st.eT=3;try{vSprite(P.x,1,P.z,'magic_03',0xa0c0ff,1.8,3,.5);}catch(_){}},hit:(e,s)=>{const st=S20();if(st.eT>0&&s.key){bolt20({x:st.ex,z:st.ez},e,0xc0e0ff);hit20(e,.35,{fx:st.ex,fz:st.ez});}},tick:dt=>{const st=S20();if(st.eT>0)st.eT-=dt;}},
 {n:'Cam beden: canın %25 azdır ama hasarın %40 fazladır; her darbe aldığında çevrene cam kırıkları saçarsın.',en:'Glass body: 25% less life but 40% more damage; every hit you take sprays glass shards around you.',
  stat:add=>{add('lifeP',-25);add('allMore',40);},hurt:d=>{if(chance(.6))for(const o of near20(P.x,P.z,3,4))hit20(o,.25);return d;}},
 {n:'Yansıtma: sana gelen mermilerin %30\'unu geri yansıtır, atana yansıyan merminin üç katı hasar verirsin.',en:'Reflection: you reflect 30% of incoming projectiles back at the shooter for triple damage.',
  hurt:(d,src,el,kind)=>{if(kind==='proj'&&chance(.3)){if(src&&!src.dead&&src.hp!=null){bolt20(P,src,0xd0f0ff);hit20(src,1);}tag20(t20('Yansıdı','Reflected'));return 0;}return d;}},
 {n:'Gölge dansı: her öldürme takla bekleme süreni sıfırlar ve 1 sn görünmezlik verir.',en:'Shadow dance: every kill resets your dodge cooldown and makes you invisible for 1 s.',
  kill:()=>{P.rollCd=0;S20().inv=Math.max(S20().inv||0,1);},hurt:d=>S20().inv>0?0:d},
 {n:'Son şaka: darbe alacağın anda %20 ihtimalle yer değiştirip hasarsız kalırsın; bir sonraki vuruşun ×2.',en:'Final joke: when hit, 20% chance to swap places and take no damage; your next hit deals ×2.',
  hurt:d=>{if(d>0&&chance(.2)){const a=R(0,6.28),x=P.x+Math.sin(a)*2.5,z=P.z+Math.cos(a)*2.5;if(!blocked(x,z,.4)){try{vSprite(P.x,1,P.z,'smoke_05',0xffd060,1.8,.5,0);}catch(_){}P.x=x;P.z=z;}S20().joke=1;tag20(t20('Ha ha!','Ha ha!'));return 0;}return d;},pre:(e,s,C)=>{if(S20().joke&&s.key){C.m*=2;S20().joke=0;}}}],
cadi:[
 {n:'Element döngüsü: vuruşların sırayla yakar, dondurur ve şoklar; üçünü taşıyan düşman element patlamasıyla ×1,5 hasar alır.',en:'Element cycle: hits alternate ignite, chill and shock; an enemy carrying all three erupts for ×1.5 damage.',
  hit:(e,s)=>{if(!s.key)return;const st=S20();st.ec=((st.ec||0)+1)%3;const A=e.ail;if(st.ec===0)A.ign=Math.max(A.ign||0,3);else if(st.ec===1)A.frz=Math.max(A.frz||0,.5);else A.shock=Math.max(A.shock||0,3);
   if(A.ign>0&&A.frz>0&&A.shock>0&&!(e.ecT20>0)){e.ecT20=1;after(1.5,()=>{e.ecT20=0;});try{flashFx(e.x,1,e.z,0xffa0ff,2.5,.3);}catch(_){}hit20(e,1.5);for(const o of near20(e.x,e.z,2.5,4,e))hit20(o,.5);}}},
 {n:'Dolu kuyu: manan %90\'ın üstündeyken becerilerin +%35 hasar verir; mana yenilenmen %30 artar, canın %10 azalır.',en:'Full well: above 90% mana your skills deal +35% damage; mana regeneration +30%, life -10%.',
  stat:add=>{add('lifeP',-10);},pre:(e,s,C)=>{if(P.mp>=ST.maxMp*.9)C.m*=1.35;},tick:dt=>{P.mp=Math.min(ST.maxMp,P.mp+(ST.mregen||0)*.3*dt);}},
 {n:'Cehennem tohumu: yanan düşmanlar ölünce patlar, çevresini tutuşturur ve %50 ateş hasarı verir.',en:'Hell seed: burning enemies explode on death, igniting those around them for 50% fire damage.',
  hit:e=>{e.ail.ign=Math.max(e.ail.ign||0,2);},kill:e=>{if(!(e.ail&&e.ail.ign>0))return;try{flashFx(e.x,.8,e.z,0xff6020,2.4,.3);}catch(_){}for(const o of near20(e.x,e.z,3,5)){o.ail.ign=Math.max(o.ail.ign||0,3);hit20(o,.5);}}},
 {n:'Parçalanma: donmuş ya da üşümüş düşmanın canı %25\'in altındaysa vuruşun onu anında paramparça eder (patronlar hariç).',en:'Shatter: hitting a frozen or chilled enemy below 25% life shatters it instantly (not bosses).',
  hit:e=>{if(e.dead||e.boss)return;if((e.ail.frozen>0||e.ail.frz>0)&&e.hp<e.max*.25&&e.hp>0){e.hp=0;try{sparks(e.x,1,e.z,[[.7,.9,1]],12,4,.5,.12);}catch(_){}hit20(e,.1);}}},
 {n:'Statik yük: her beceri bir yük biriktirir; 5. yükte çevrendeki 5 düşmana otomatik şimşek fırtınası iner.',en:'Static charge: each skill builds a charge; at 5 charges a lightning storm strikes 5 enemies around you.',
  skill:()=>{const st=S20();st.sc=(st.sc||0)+1;if(st.sc>=5){st.sc=0;for(const o of near20(P.x,P.z,9,5)){try{boltFx([[o.x,8,o.z],[o.x,0,o.z]],0xc0d0ff);}catch(_){}hit20(o,1.2);}try{shake(.3);}catch(_){}}}},
 {n:'Yıldız yağmuru: her 10 sn en yakın düşmanın üstüne bir yıldız düşer (×3). Her öldürme bu süreyi 1 sn kısaltır.',en:'Starfall: every 10 s a star falls on the nearest enemy (×3). Each kill shortens the timer by 1 s.',
  tick:dt=>{const st=S20();st.star=(st.star==null?10:st.star)-dt;if(st.star<=0&&Z.kind!=='town'){const o=near20(P.x,P.z,12,1)[0];if(o){st.star=10;try{boltFx([[o.x+1,12,o.z-1],[o.x,0,o.z]],0xe0c0ff,3);ringFx(o.x,o.z,0xc0a0ff,.5,3.2,.5);shake(.35);}catch(_){}hit20(o,3);for(const q of near20(o.x,o.z,3,5,o))hit20(q,1);}else st.star=1;}},kill:()=>{const st=S20();if(st.star>1)st.star-=1;}}],
arbalet:[
 {n:'İlk kan: tam canlı bir düşmana yaptığın ilk vuruş iki kat hasar verir.',en:'First blood: your first hit on a full-life enemy deals double damage.',
  pre:(e,s,C)=>{if(e.hp>=e.max-.5)C.m*=2;}},
 {n:'Tuzak: takla attığın yere tuzak bırakırsın; 1,2 sn sonra patlar, çevresine ×1,2 vurur ve 1 sn sersemletir.',en:'Trap: dodging leaves a trap that detonates after 1.2 s, dealing ×1.2 around it and stunning for 1 s.',
  roll:()=>{const x=P.x,z=P.z;try{ringFx(x,z,0xc0a060,.2,.8,1.2);}catch(_){}after(1.2,()=>{try{flashFx(x,.6,z,0xffb060,2.4,.3);}catch(_){}for(const o of near20(x,z,2.6,6)){hit20(o,1.2,{fx:x,fz:z});o.ail.stunned=Math.max(o.ail.stunned||0,1);}});}},
 {n:'Saat işi: her 6 sn göğsündeki mekanizma en yakın 3 düşmana kendiliğinden cıvata atar (×0,8).',en:'Clockwork: every 6 s the mechanism in your chest fires bolts at the 3 nearest enemies (×0.8).',
  tick:dt=>{const st=S20();st.ck=(st.ck==null?6:st.ck)-dt;if(st.ck<=0){st.ck=6;if(Z.kind==='town')return;for(const o of near20(P.x,P.z,10,3)){bolt20(P,o,0xffc080);hit20(o,.8);}}}},
 {n:'Mermi yağmuru: her vuruşun %25 ihtimalle başka bir düşmana ikinci mermi atar (%60).',en:'Bullet storm: each hit has a 25% chance to fire a second bullet at another enemy (60%).',
  hit:(e,s)=>{if(!s.key||!chance(.25))return;const o=near20(e.x,e.z,8,2,e)[0];if(o){bolt20(e,o,0xfff0a0);hit20(o,.6);}}},
 {n:'Yağma: öldürmeler fazladan altın döker; elit öldürmek altın yağmuru getirir ve %3 ihtimalle ek eşya düşürür.',en:'Plunder: kills drop extra gold; elite kills rain gold and have a 3% chance to drop an extra item.',
  kill:e=>{const g=Math.round((5+(P.lvl||1)*.8)*(elite20(e)?6:1));P.gold=(P.gold||0)+g;try{dmgNum(e.x,e.z,'+'+g+'🜚','gold',false,1);}catch(_){}if(elite20(e)&&chance(.03)&&typeof dropItem==='function'){try{dropItem(e.x,e.z);}catch(_){}}}},
 {n:'Barut: vuruşların düşmanı tutuşturur; yanan düşmana vuruşların +%25 hasar verir.',en:'Gunpowder: your hits ignite enemies; hits on burning enemies deal +25% damage.',
  pre:(e,s,C)=>{if(e.ail.ign>0)C.m*=1.25;},hit:e=>{e.ail.ign=Math.max(e.ail.ign||0,2.5);}}],
bekci:[
 {n:'Kutsal çekiç: her 6. vuruşun çevrendeki düşmanlara ışık patlaması (×0,8) yapar ve canının %5\'ini yeniler.',en:'Holy hammer: every 6th hit bursts with light around you (×0.8) and restores 5% of your life.',
  hit:(e,s)=>{if(!s.key)return;const st=S20();st.h6=(st.h6||0)+1;if(st.h6>=6){st.h6=0;heal20(ST.maxHp*.05);try{ringFx(P.x,P.z,0xfff0b0,.4,3.6,.4);}catch(_){}for(const o of near20(P.x,P.z,3.6,6))hit20(o,.8);}}},
 {n:'Sürgün yemini: partide değilken +%20 hasar ve %10 hasar azaltma; yakında tek düşman varken +%30 daha.',en:'Exile\'s oath: when not in a party +20% damage and 10% damage reduction; +30% more when only one enemy is near.',
  pre:(e,s,C)=>{if(!(NET.on&&Object.keys(NET.remote||{}).length)){C.m*=1.2;if(near20(P.x,P.z,7,2).length<=1)C.m*=1.3;}},hurt:d=>NET.on&&Object.keys(NET.remote||{}).length?d:d*.9},
 {n:'Şafak halesi: 4 m içindeki düşmanlar saniyede bir ışık hasarı alır (×0,25) ve savunmasız kalır.',en:'Dawn halo: enemies within 4 m take light damage every second (×0.25) and become vulnerable.',
  tick:dt=>{const st=S20();st.dh=(st.dh||0)+dt;if(st.dh<1)return;st.dh=0;if(Z.kind==='town')return;for(const o of near20(P.x,P.z,4,8)){o.ail.vuln=Math.max(o.ail.vuln||0,1.2);hit20(o,.25);}}},
 {n:'Bariyer: gelen hasarın %30\'unu bariyer emer; emilen hasar birikir ve bir sonraki vuruşuna eklenir.',en:'Barrier: your barrier absorbs 30% of incoming damage; absorbed damage builds up and is added to your next hit.',
  hurt:d=>{const b=d*.3;S20().bar=Math.min(ST.maxHp*1.5,(S20().bar||0)+b);return d-b;},pre:(e,s,C)=>{const st=S20();if(st.bar>0&&s.key){C.add=(C.add||0)+st.bar;st.bar=0;}}},
 {n:'İnanç: ölümcül bir darbeden 90 sn\'de bir kurtulursun; canın yarıya dolar ve 3 sn hasar almazsın.',en:'Faith: once every 90 s you survive a lethal blow; your life refills to half and you are immune for 3 s.',
  die:()=>{const st=S20();if((st.faith||0)>0)return false;st.faith=90;P.hp=ST.maxHp*.5;P.ifr=3;try{ringFx(P.x,P.z,0xfff0c0,.5,5,.7);bigMsg&&bigMsg(t20('İNANÇ','FAITH'));}catch(_){}return true;},tick:dt=>{const st=S20();if(st.faith>0)st.faith-=dt;}},
 {n:'Hüküm: sana vuran düşman suçlu olarak işaretlenir; suçlulara +%40 hasar verirsin, birini öldürmek canının %6\'sını verir.',en:'Verdict: enemies that hit you are marked guilty; you deal +40% damage to them, and killing one restores 6% life.',
  hurt:(d,src)=>{if(src&&src.hp!=null)src.gl20=1;return d;},pre:(e,s,C)=>{if(e.gl20)C.m*=1.4;},kill:e=>{if(e.gl20)heal20(ST.maxHp*.06);}}]};
if(EN20)for(const c in YK20)YK20[c].forEach(r=>{r.n=r.en;});
function yolR20(cls,i){const L=YK20[cls];return L?L[i]:null;}
function refresh20(){if(R20.force){R20.act=R20.force;return;}const a=[];try{const pa=yolA18(),pg=yolG18();if(pa){const r=yolR20(pa.cls,pa.i);if(r)a.push(r);}if(pg){const r=yolR20(pg.cls,pg.i);if(r)a.push(r);}}catch(_){}R20.act=a;}
/* ---------- kancalar ---------- */
{const _dh=dealHit;dealHit=function(e,s,mult,o){const A=R20.act;if(!A.length||!e||e.dead||!s||!R20.on)return _dh.apply(this,arguments);
  const C={m:1,crit:0,nocrit:0,add:0};if(!R20.busy)for(const r of A)if(r.pre)try{r.pre(e,s,C);}catch(_){}
  let ob,sc,res;if(C.crit){ob=P.buff.olum;P.buff.olum=1;}if(C.nocrit&&!C.crit){sc=s.crit;s.crit=0;}
  let m=(mult||1)*C.m;if(C.add>0){const pk=s.pk;let base=0;if(pk)for(const el of ELS)base+=pk[el]||0;if(base>0)m+=C.add/base;}
  R20.cf=0;try{res=_dh.call(this,e,s,m,o);}finally{if(C.crit)P.buff.olum=ob;if(sc!==undefined)s.crit=sc;}
  if(res>0){R20.lastS=s;if(!R20.busy){const crit=!!(C.crit||R20.cf);for(const r of A)if(r.hit)try{r.hit(e,s,res,crit,o);}catch(_){}}}
  return res;};}
/* kritik bilgisi: dmgNum'un crit argümanı (dealHit içinden çağrılır) */
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){if(crit&&typeof v==='number')R20.cf=1;return _dn.apply(this,arguments);};}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){const A=R20.act;if(A.length&&!(NET.tg&&!(src&&src.net))&&!P.dead&&!(P.ifr>0)){for(const r of A)if(r.hurt){try{dmg=r.hurt(dmg,src,el,kind);}catch(_){}if(!(dmg>0))return;}}return _eh.call(this,src,dmg,el,kind);};}
{const _dr=doRoll;doRoll=function(){const ok=!(P.dead||P.roll>0||P.rollCd>0||(P.ail&&P.ail.frozen>0));const r=_dr.apply(this,arguments);if(ok&&P.roll>0)for(const q of R20.act)if(q.roll)try{q.roll();}catch(_){}return r;};}
{const _us=useSkill;useSkill=function(idx){const r=_us.apply(this,arguments);if(r)for(const q of R20.act)if(q.skill)try{q.skill(idx);}catch(_){}return r;};}
{const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);if(was&&e.dead&&!e.owner)for(const q of R20.act)if(q.kill)try{q.kill(e);}catch(_){}return r;};}
{const _pc=payCost;payCost=function(c){for(const q of R20.act)if(q.cost)return q.cost(c);return _pc.apply(this,arguments);};}
{const _pd=playerDie;playerDie=function(){if(!P.dead)for(const q of R20.act)if(q.die)try{if(q.die())return;}catch(_){}return _pd.apply(this,arguments);};}
XSTAT.push(add=>{for(const q of R20.act)if(q.stat)q.stat(add);});
XTICK.push(dt=>{if(!P||MODE!=='play')return;R20.t-=dt;R20.fx=Math.max(0,R20.fx-dt*6);
 const st=R20.st;if(st.inv>0)st.inv-=dt;if(st.rush>0){st.rush-=dt;}
 const mvd=Math.hypot(P.x-R20.ox,P.z-R20.oz);R20.ox=P.x;R20.oz=P.z;R20.mvAcc=(R20.mvAcc||0)+(mvd<2?mvd:0);if(mvd>.005)R20.stillT=0;else R20.stillT+=dt;
 if(R20.t>0)return;const T=.25-R20.t;R20.t=.25;const sig=R20.key;refresh20();R20.key=R20.act.map(q=>q.n).join('|');if(R20.key!==sig)try{uS();}catch(_){}
 R20.mv=R20.mvAcc;R20.mvAcc=0;for(const q of R20.act)if(q.tick)try{q.tick(T);}catch(_){}});
/* hız kuralı (Yırtıcı İlah): 2 sn +%30 hareket */
XSTAT.push(add=>{if(R20.st.rush>0)add('move',30);});
{let rw=0;XTICK.push(dt=>{const on=R20.st.rush>0;if(on!==rw){rw=on;try{uS();}catch(_){}}});}
/* ---------- arayüz: kartlarda ve ağaçta kural satırı ---------- */
function ruleHTML20(p){const r=p&&yolR20(p.cls,p.i);return r?`<p class="y20r" title="${esc(r.n)}">⚙ <b>${t20('Kural','Rule')}:</b> ${esc(r.n)}</p>`:'';}
{const _yc=yolCard18;yolCard18=function(p,o){o=Object.assign({},o||{});o.body=ruleHTML20(p)+(o.body||'');return _yc.call(this,p,o);};}
{const _yi=yolInfo18;yolInfo18=function(){let h=_yi.apply(this,arguments);try{for(const g of [0,1]){const p=g?yolG18():yolA18();if(p)h=h.replace(`${esc(p.n)}</b>`,`${esc(p.n)}</b>${ruleHTML20(p)}`);}}catch(_){}return h;};}
