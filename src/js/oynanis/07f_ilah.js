/* ================= Level 100 → İlah I–IX ================= */
const ILAHN=['','İlah I','İlah II','İlah III','İlah IV','İlah V','İlah VI','İlah VII','İlah VIII','Ocak Tanrısı'];
const ILAH=[null,
 {n:'Kutsal Hâle',d:'Etrafında altın bir hâle döner; her şeyde %10 daha güçlüsün.',st:{physMore:10,fireMore:10,coldMore:10,lightMore:10,lifeP:10}},
 {n:'İkinci Yaşam',d:'Her katta bir kez ölümcül darbede tam canla dirilirsin.'},
 {n:'Öfke Avatarı',d:'30 katliam serisinde Ocak Avatarı kendiliğinden uyanır.'},
 {n:'Tanrıların Masası',d:'Ruh kartlarında 4 seçenek çıkar ve Destansı kart şansı üç katına çıkar.'},
 {n:'Altın Dokunuş',d:'Düşen eşyaların %25\'i bir üst nadirliğe yükselir.'},
 {n:'Gök Kılıcı',d:'Her 8 saniyede gökten inen bir kılıç en güçlü düşmanı ezer.'},
 {n:'Zaman Bükücü',d:'Beceri bekleme süreleri %25 kısalır, takla anında yenilenir.',st:{cdr:25}},
 {n:'Işık Kanatları',d:'%25 daha hızlı hareket edersin; taklan ışınlanmaya dönüşür ve iz bırakır.',st:{move:25}},
 {n:'Ocak Tanrısı',d:'Her şey %50 artar. Altın taç, ateşten ayak izleri ve Tanrı unvanı. Oyun fethedildi.',st:{physMore:50,fireMore:50,coldMore:50,lightMore:50,lifeP:30,move:10}}];
const hasI=n=>(P.ilah||0)>=n;
function ilahNeed(){return Math.floor(xpNeed(99)*(2+(P.ilah||0)*.9));}
function ilahXp(n){if((P.ilah||0)>=9)return;P.ixp=(P.ixp||0)+n;while(P.ixp>=ilahNeed()&&(P.ilah||0)<9){P.ixp-=ilahNeed();P.ilah=(P.ilah||0)+1;ilahUp();}}
function ilahUp(){const I=ILAH[P.ilah];calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;levelUpFx();cine(2);sfx('myth');after(.5,()=>sfx('lvl'));
 banner(ILAHN[P.ilah],I.n+' · '+I.d);const el=$('#lvlfx');if(el){el.innerHTML=`<b>${ILAHN[P.ilah].toLocaleUpperCase('tr')}</b><span>${esc(I.n)}</span>`;}
 vRune(P.x,P.z,'magic_05',0xffd070,9,2.2,1.5);vRune(P.x,P.z,'magic_02',0xfff0c0,6,2.2,-2);save();}
function ilahStats(add){for(let i=1;i<=(P.ilah||0);i++){const s=ILAH[i].st;if(s)for(const k in s)add(k,s[k]);}}
function ilahTick(dt){if(!P.ilah||!P.rig)return;
 if(hasI(1)){P.ihT=(P.ihT||0)-dt;if(P.ihT<=0){P.ihT=.12;PA.emit(P.x+Math.sin(T*3)*.8,1.9,P.z+Math.cos(T*3)*.8,0,.2,0,.5,.18,[[1,.85,.4]],0,0,0);}}
 if(hasI(3)&&P.streak>=30&&!P.buff.avatar&&!P.ia3){P.ia3=1;buff('avatar',6,'Ocak Avatarı','#ff7a20');calcStats();banner('ÖFKE AVATARI','');}if(P.streak<5)P.ia3=0;
 if(hasI(6)){P.igs=(P.igs||0)+dt;if(P.igs>=8){let b=null;for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,P.x,P.z)<12&&(!b||e.hp>b.hp))b=e;if(b){P.igs=0;const s=uS();vSprite(b.x,4,b.z,'light_03',0x9a7a40,5,.6);after(.25,()=>{if(!s)return;flashFx(b.x,1,b.z,0xfff0c0,3,.3);vRune(b.x,b.z,'magic_02',0xffe080,4,.7,3);hitArea(b.x,b.z,2.8,s,4,{kb:7});shake(.5);sfx('slam');sfx('zap');});}}}
 if(hasI(9)&&P.moving&&chance(.4))PA.emit(P.x,.1,P.z,0,.3,0,.6,.25,pick(C_FIRE),0,0,0);}
function ilahRoll(){if(hasI(7))after(.02,()=>{P.rollCd=0;});if(hasI(8)){vSprite(P.x,1,P.z,'flare_01',0xfff0c0,3,.3);P.roll=Math.min(P.roll,.2);}}
function ilahLethal(){if(!hasI(2)||P.i2f===(Z&&Z.id))return false;P.i2f=Z.id;P.hp=ST.maxHp;vRune(P.x,P.z,'magic_05',0xffffff,7,1.5,2);flashFx(P.x,1,P.z,0xffffff,6,.5);banner('İkinci Yaşam','Tanrılar seni geri gönderdi');sfx('myth');shake(.6);return true;}
function ilahLoot(r){return hasI(5)&&r<4&&chance(.25)?r+1:r;}
function ilahHTML(){if(P.lvl<100&&!P.ilah)return`<div class="sub">İlah yolu · seviye 100'de açılır</div><div class="ilv">${ILAH.slice(1).map((I,i)=>`<div class="ili lk"><i>${i+1}</i><div><b>${esc(I.n)}</b><small>${esc(I.d)}</small></div></div>`).join('')}</div>`;
 return`<div class="sub">İlah yolu · ${ILAHN[P.ilah||0]||'başlangıç'} ${P.ilah<9?`· sonraki: ${Math.round((P.ixp||0)/ilahNeed()*100)}%`:''}</div><div class="ilv">${ILAH.slice(1).map((I,i)=>`<div class="ili${hasI(i+1)?' on':''}"><i>${i+1}</i><div><b>${esc(I.n)}</b><small>${esc(I.d)}</small></div></div>`).join('')}</div>`;}
