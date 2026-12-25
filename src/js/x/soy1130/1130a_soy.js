/* 1130 · Üç kuşak: kahraman yaşlanır, çırak yetiştirir, kaleyi devreder. Çırak yalnız senin gerçekten yaptığın şeyi öğrenir: iş (oyunda olan) → ders (kalıcı).
   Zaman 1078'in günüdür: girilen her kat bir gün, iki gün bir yaş. Hiçbir şey kendiliğinden başlamaz: kaledeki kapı pervazına ilk çentiği oyuncu atar.
   Devirde seviye, beceriler, ağaç, katlar, altın, çanta, silah ve takılar kalır; ad, saç, boy ve huy değişir; giyilen zırh on gün eski kahramanda durur.
   Kayıt: P.k1130. Kapatma: ?c1130=0. Ortak oyunda işlemez. */
PERSIST.push('k1130');
const SOY1130=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(1130),C=CK1078,YIL=2,kl=(v,a,b)=>v<a?a:v>b?b:v;
 const on=()=>AK&&!NET.on&&KSF950.acik(1130)&&typeof P!=='undefined'&&!!P;
 const rec=()=>{const r=P&&P.k1130;return r&&typeof r==='object'&&r.v===1?r:null;};
 const IS=()=>({kil:0,olum:0,kat:P.maxFloor||1,pat:[],y:{}});
 function baslat(){if(rec())return rec();const g=C.rec().g;P.k1130={v:1,k:1,g0:g,y0:24+Math.min(16,Math.floor((P.maxFloor||1)/8)),huy:null,ad:P.name,sac:null,boy:1,h:IS(),ders:{},c:null,aday:null,a:[],s:(Math.random()*1e9)|0,yad:0};C.yaz('Kapı pervazına ilk çentik atıldı.','The first notch was cut in the door frame.','kale',1);save();return P.k1130;}
 const gun=()=>C.rec().g,yas=r=>r.y0+Math.floor((gun()-r.g0)/YIL),cyas=c=>c.y0+Math.floor((gun()-c.g0)/YIL),ayas=a=>a.y+Math.floor((gun()-a.g)/YIL);
 /* dönem: hareket ve güç birbirini dengeler; son dönemde beden gider, göz kalır */
 const DON=[[36,['Genç','Young'],{move:4},['Hızlısın. Neye koştuğunu bilmiyorsun.','You are fast. You do not know what you are running at.']],[50,['Olgun','In your prime'],{allMore:4},['Dizlerin sağlam, elin tartılı.','Your knees are sound and your hand is measured.']],[63,['Kır saçlı','Greying'],{move:-3,crit:5},['Daha az vuruyorsun, daha çok yere geliyor.','You strike less often, and it lands more.']],[999,['Yaşlı','Old'],{move:-7,lifeP:-6,crit:7,cdr:6},['Merdiven uzadı. Gözün hâlâ onlardan önce davranıyor.','The stairs have grown longer. Your eye still moves before they do.']]];
 const donem=y=>DON.findIndex(d=>y<d[0]);
 const HUY={acele:[['Aceleci','Hasty'],{move:6,lifeP:-5},['Kapıyı itmeden önce çekmeyi denemiyor.','Pushes a door before trying to pull it.']],sogukkanli:[['Soğukkanlı','Cool-headed'],{crit:6,aspd:-3},['Tabağı düştü, kırıkları saydı, sonra eğildi.','Dropped a plate, counted the pieces, then bent down.']],kalin:[['Kalın kafalı','Thick-skulled'],{lifeP:9,xpP:-6},['Aynı kapıya iki kere vurdu başını, ikisinde de kapı suçluydu.','Hit the same door twice, head first, and blamed the door both times.']],merakli:[['Meraklı','Curious'],{rares:12,armP:-7},['Cebinde üç anahtar var, hiçbiri bu kalenin değil.','Carries three keys. None of them belong to this castle.']],gozukara:[['Gözü kara','Reckless'],{allMore:6,armP:-14},['Kuyunun ağzında ayaklarını sallandırarak ekmek yiyor.','Eats bread at the mouth of the well with both feet hanging over.']],kuskucu:[['Kuşkucu','Wary'],{allRes:8,move:-3},['Adını sordular, önce niye sorduklarını sordu.','Asked for a name, wanted to know who was asking.']],titiz:[['Titiz','Exacting'],{cdr:6,aspd:-4},['Kemerini üç kere çözüp dördüncüde beğendi.','Undid the belt three times and kept the fourth.']],tutumlu:[['Tutumlu','Thrifty'],{flaskP:16,allMore:-2},['Mum dibini saklıyor. Bir kese dolusu var.','Saves candle ends. Has a pouch full.']]};
 /* iş → ders: [iş adı, gereken sayı, iş anlatımı, ders adı, etki, çırağın sözü] */
 const DERS={yarasiz:[1,['Yara almadan bir kat','A floor without a wound'],['Değmeden geçmek','Passing untouched'],{allRes:3},['Boşluğa bakıyormuş, düşmana değil. Bunu bana iki gün sonra söyledi.','You watch the gap, not the enemy. It took two days to tell me that.']],
  esik:[2,['Ölümün eşiğinden dönüp dövüşmek','Fighting back from the edge of death'],['Eşikte durmak','Standing on the edge'],{lifeP:3},['Az kaldığında yavaşlıyormuş. Ben hızlanırdım.','When little is left, you slow down. I would have hurried.']],
  patron:[2,['Bir patronu devirmek','Bringing down a boss'],['Büyüğe bakmak','Facing the large ones'],{crit:3},['Büyüğün omzuna bakılır. Kol sonra gelir.','You watch the shoulder of the large ones. The arm comes after.']],
  kalabalik:[2,['Kalabalığın içinden çıkmak','Walking out of a crowd'],['Kalabalıkta yürümek','Walking in a crowd'],{aspd:3,cspd:3},['Sırtını duvara değil, en yavaşa veriyormuşsun.','You do not put your back to the wall. You put it to the slowest one.']],
  susuz:[3,['İksir içmeden bir kat','A floor without a flask'],['Susuz inmek','Going down dry'],{flaskP:8},['Şişe dolu dönerse o gün iyi geçmiş demekmiş.','If the flask comes back full, it was a good day.']],
  derin:[4,['Daha önce görmediğin bir kata inmek','Reaching a floor you had never seen'],['İnmek','Going down'],{move:2},['İlk basamak hep ıslak. Onu bilen düşmüyor.','The first step is always wet. If you know that, you do not fall.']],
  donus:[1,['Öldükten sonra aynı kata dönmek','Returning to the floor that killed you'],['Geri dönmek','Going back'],{allMore:2},['Aynı kapıdan girdi. Ben başka kapı arardım.','Went in by the same door. I would have looked for another.']],
  goz:[2,['Yerdeki kıymetliyi görmek','Seeing what is worth picking up'],['Göz','The eye'],{rares:5},['Parlayana değil, parlamayanın arasında duruşuna bakacakmışım.','Do not look at what shines. Look at how it lies among what does not.']],
  uzun:[2,['Bir katta kırk düşman','Forty enemies on one floor'],['Yorulmamak','Not tiring'],{cdr:2},['Kolun yorulursa omzunla, omzun yorulursa yürüyerek.','When the arm tires, use the shoulder. When the shoulder tires, walk.']],
  birakmak:[1,['Bir düşmanı bırakmak','Letting an enemy go'],['Bırakmak','Letting go'],{xpP:5},['Kılıç kalkıkken indi. Kime olduğunu sormadım.','The sword was raised and then it was lowered. I did not ask for whom.']]};
 const AD=[['Ivo','Maren','Teo','Runa','Kasper','Linnea','Osk','Hedda','Bram','Sunniva','Jorik','Alva','Tarn','Yrsa','Emil','Siv','Garm','Nela','Ulf','Dagny']];
 const KOK=[['Kuyunun ipini çeken kadının torunu.','Grandchild of the woman who works the well rope.'],['Demircinin kapısında bulunmuş. Kimin bıraktığını demirci biliyor, söylemiyor.','Found at the smith’s door. The smith knows who left the child there and will not say.'],['Babası otuzuncu katta kaldı. Annesi kapıyı hâlâ kilitlemiyor.','The father stayed on the thirtieth floor. The mother still does not lock the door.'],['Ahırda yatıyor. Atlar buna uyuyor.','Sleeps in the stable. The horses keep the same hours.'],['Kasabada okuma bilen dört kişiden biri.','One of four people in town who can read.'],['Pazarda üç kere hırsızlıktan tutuldu, dördüncüde tutamadılar.','Caught stealing at the market three times. The fourth time they could not catch the thief.'],['Mezarlıkta çalışıyor. Adları ezbere biliyor.','Works in the graveyard. Knows the names by heart.'],['Kimse göndermedi. Kapıda durdu, bekledi.','No one sent this one. Stood at the door and waited.']];
 const SAC=[0x2a1a10,0x6b4526,0x9a5a2c,0x1a1414,0xb08a4e,0x4a2a1e];
 function adaylar(r){const x=KSF950.RNG(r.s^Math.imul(r.k*31+(r.dn||0),0x9e37)),H=Object.keys(HUY),N=AD[0].filter(n=>n!==P.name&&!r.a.some(a=>a.ad===n)),L=[];for(let i=0;i<3;i++)L.push({ad:N.splice(x()*N.length|0,1)[0],y:12+(x()*3|0),huy:H.splice(x()*H.length|0,1)[0],kok:(x()*KOK.length)|0,sac:SAC[x()*SAC.length|0],boy:.95+x()*.11,pel:1+(x()*5|0)});for(let i=1;i<3;i++)while(L[i].kok===L[i-1].kok||L[i].kok===L[0].kok)L[i].kok=(L[i].kok+1)%KOK.length;r.aday=L;return L;}
 function al(i){const r=rec(),q=r&&(r.aday||adaylar(r))[i];if(!q||r.c)return false;r.c={ad:q.ad,y0:q.y,g0:gun(),huy:q.huy,kok:q.kok,sac:q.sac,boy:q.boy,pel:q.pel,ders:[],q:null,yan:0,yara:0,n:[]};r.aday=null;centik(r);C.yaz(`${q.ad} yanına çırak girdi.`,`${q.ad} became your apprentice.`,'kale',1);save();return true;}
 /* çentik: çırağın boyu yaş değiştikçe pervaza işlenir */
 const boyu=(c,y)=>c.boy*(1.22+kl(y-12,0,7)*.075);
 function centik(r){const c=r.c;if(!c)return;const y=cyas(c);if(!c.n.length||c.n[c.n.length-1]!==y&&y<=20){c.n.push(y);return true;}}
 /* ---------- işler: oyunda gerçekten olan ---------- */
 const F={z:null,h:0,k:0,ik:0,kl:[],es:0,iz:null,t0:-9,fl:-1,g4:-1,bag:null};
 function is(k,n){const r=rec();if(!r||!on())return;const y=r.h.y,v=y[k]||0;y[k]=Math.min(99,v+(n||1));if(v<DERS[k][0]&&y[k]>=DERS[k][0]&&r.c)msg(`<i style="color:#d8c08a">${T(`${r.c.ad} buna bakıyordu: ${DERS[k][2][0]}. Artık öğretebilirsin.`,`${r.c.ad} was watching: ${DERS[k][2][1]}. You can teach it now.`)}</i>`);}
 function katBitti(){if(!F.z)return;if(F.k>=10&&!F.h)is('yarasiz');if(F.k>=12&&!F.ik)is('susuz');if(F.k>=40)is('uzun');F.z=null;}
 const ogretir=(r,k)=>!!(r.c&&!r.c.q&&r.c.ders.length<5&&!r.c.ders.includes(k)&&(r.h.y[k]||0)>=DERS[k][0]&&(r.ders[k]||0)<3);
 function ogret(k){const r=rec();if(!r||!ogretir(r,k))return false;r.c.q={k,b:gun()+3};save();return true;}
 function yansin(){const r=rec();if(!r||!r.c||cyas(r.c)<15||r.c.yara>g1(r))return false;r.c.yan=r.c.yan?0:1;save();return true;}
 const g1=()=>gun(),yarali=r=>!!(r.c&&r.c.yara&&r.c.yara>gun());
 function dersBitti(r){const c=r.c,k=c.q.k;c.ders.push(k);c.q=null;C.yaz(`${c.ad} öğrendi: ${DERS[k][2][0]}.`,`${c.ad} learned: ${DERS[k][2][1]}.`,'kale',2);}
 /* ---------- gün ---------- */
 C.gun('soy1130',88,(R,g,x)=>{const r=rec();if(!r||!on())return;const c=r.c;if(c){centik(r);if(c.q){if(c.yan&&!yarali(r))c.q.b--;if(g>=c.q.b)dersBitti(r);}}
  for(const a of r.a){if(a.eq&&g>=a.g+10&&!a.ol)iade(a,0);if(!a.ol&&ayas(a)>=a.son){a.ol=g;if(a.eq)iade(a,1);C.yaz(`${a.ad} uykusunda öldü. ${ayas(a)} yaşındaydı.`,`${a.ad} died asleep, aged ${ayas(a)}.`,'kale',2);}}});
 /* emanet zırh: sandıkta yer yoksa çantaya, o da yoksa bekler */
 function iade(a,ol){for(const k of Object.keys(a.eq)){const it=a.eq[k];if(P.stash.length<STASH_MAX)P.stash.push(it);else if(invCnt()<INV_MAX)P.inv.push(it);else continue;delete a.eq[k];}if(Object.keys(a.eq).length)return false;a.eq=null;if(!ol)C.yaz(`${a.ad} zırhını sandığına bıraktı.`,`${a.ad} left the armour in your chest.`,'kale',2);return true;}
 function iste(i){const r=rec(),a=r&&r.a[i];if(!a||!a.eq||a.ol)return false;const t=iade(a,1);if(t)a.kus=gun()+20;save();return t;}
 /* ---------- devir ---------- */
 const GIY=['armor','helm','gloves','boots','belt'];
 function devri(r){if(!r||!r.c)return T('Önce bir çırak gerek.','You need an apprentice first.');if(r.k>=3)return T('Üçüncü kuşaksın. Pervazda yer kalmadı.','You are the third generation. The frame has no room left.');const y=yas(r),c=cyas(r.c);if(c<18)return T(`${r.c.ad} on sekizine gelmeli. Şimdi ${c}.`,`${r.c.ad} must reach eighteen. Now ${c}.`);if(y<42)return T(`Kırk ikiden önce kimse dinlenmez. Yaşın ${y}.`,`No one rests before forty-two. You are ${y}.`);if(yarali(r))return T(`${r.c.ad} yaralı.`,`${r.c.ad} is wounded.`);return'';}
 function devret(){const r=rec();if(!r||devri(r)||Z!==TOWN)return false;const g=gun(),c=r.c,h=r.h,look=JSON.parse(JSON.stringify(eqLook())),eq={};for(const k of GIY)if(P.eq[k]){eq[k]=P.eq[k];delete P.eq[k];}
  const y=yas(r),x=KSF950.RNG(r.s^(r.k*977));r.a.push({ad:P.name,cls:P.cls,y,g,son:Math.max(y+8,72+(x()*12|0)),look,eq:Object.keys(eq).length?eq:null,sac:r.sac,boy:r.boy,huy:r.huy,h:{kil:h.kil,olum:h.olum,kat:P.maxFloor,pat:h.pat.slice(-6)},ders:c.ders.slice(),k:r.k});
  const w=P.eq.weapon;if(w){r.yad=w.id;r.yadA=r.k;if(!w.yad1130){w.yad1130=[];}w.yad1130.push(P.name);}
  for(const k of c.ders)r.ders[k]=Math.min(3,(r.ders[k]||0)+1);r.cn=(r.cn||[]);r.cn.push(c.n.slice());C.yaz(`${P.name} kaleyi ${c.ad} adına bıraktı.`,`${P.name} left the castle to ${c.ad}.`,'kale',2);
  P.name=c.ad;P.cloak=c.pel;r.k++;r.y0=cyas(c);r.g0=g;r.huy=c.huy;r.sac=c.sac;r.boy=c.boy;r.ad=c.ad;r.c=null;r.aday=null;r.h=IS();calcStats();P.hp=ST.maxHp;buildPlayerRig();save();return true;}
 /* ---------- etkiler ---------- */
 /* hasar, istatistik tavanına (36_denge) takılmasın diye vuruş çarpanıdır: yazan yüzde gerçekten uygulanır */
 let HS=1;const ekle=(add,o,n)=>{for(const k in o)add(k,o[k]*(n||1));};
 const hasar=()=>HS;
 if(AK){XSTAT.push(ad0=>{HS=1;const r=rec();if(!r||!on())return;const add=(k,v)=>{if(k==='allMore')HS*=1+v/100;else ad0(k,v);};ekle(add,DON[donem(yas(r))][2]);if(r.huy)ekle(add,HUY[r.huy][1]);for(const k in r.ders)if(DERS[k])ekle(add,DERS[k][3],r.ders[k]);if(r.yad&&P.eq.weapon&&P.eq.weapon.id===r.yad)add('allMore',2*r.a.length);if(r.og===gun()&&Z!==TOWN)add('allMore',5);if(F.iz&&F.iz===Z)add('allMore',8);});
  ON.add('preHit',(e,s,C)=>{if(HS!==1&&e&&s&&C)C.m*=HS;},2,'soy1130');
  ON.add('floor',()=>{katBitti();const r=rec();if(!r||!on()||!C.gercek(Z))return;F.z=Z;F.t0=T0();F.h=F.k=F.ik=0;F.kl.length=0;F.es=0;const f=Z.floor;if(f>r.h.kat){r.h.kat=f;is('derin');}if(r.h.oldu===f)r.h.don=f;},-430,'soy1130');
  ON.add('bolge',(z,o)=>{if(o===F.z&&z!==o)katBitti();},5,'soy1130');
  ON.add('kill',e=>{const r=rec();if(!r||!on()||!e)return;/* kendi kendine çöken, düşen, uzakta ölen sayılmaz */const t=T0();if(!e.boss&&(t-F.t0<1.5||Math.hypot(e.x-P.x,e.z-P.z)>13))return;r.h.kil++;if(Z!==F.z&&!Z.boss)return;F.k++;F.kl.push(t);while(F.kl.length&&t-F.kl[0]>9)F.kl.shift();if(F.kl.length>=12){F.kl.length=0;is('kalabalik');}if(F.es>0&&++F.es>4){F.es=-1;is('esik');}if(e.boss){is('patron');r.h.pat.push([Z.floor||0,e.name||'']);if(r.h.pat.length>12)r.h.pat.shift();}if(r.h.don===Z.floor&&F.k>=8){r.h.don=r.h.oldu=0;is('donus');}},-3,'soy1130');
  ON.add('hurtSon',()=>{F.h++;if(F.es===0&&P.hp>0&&P.hp<ST.maxHp*.16)F.es=1;},-3,'soy1130');
  /* şişe, kıymetli ve bağışlama: saniyede iki kez farka bakılır, oyunun işlevleri sarılmaz */let t5=0;XTICK.push(dt=>{if((t5-=dt)>0)return;t5=.5;const r=rec();if(!r||!P||!on())return;const f=(P.fl[0]|0)+(P.fl[1]|0);if(F.fl>=0&&f<F.fl&&Z!==TOWN)F.ik++;F.fl=f;const g=P.inv.reduce((n,i)=>n+(i&&i.rar>=4?1:0),0);if(F.g4>=0&&g>F.g4&&Z!==TOWN)is('goz',g-F.g4);F.g4=g;const b=P.bag971&&P.bag971.n||'';if(F.bag!==null&&b&&b!==F.bag)is('birakmak');F.bag=b;});
  ON.add('die',()=>{const r=rec();if(r&&on()&&C.gercek(Z)){r.h.olum++;r.h.oldu=Z.floor;}},-3,'soy1130');}
 const T0=()=>performance.now()/1000;
 return{hasar,T,C,AK,on,rec,baslat,yas,cyas,ayas,DON,donem,HUY,DERS,KOK,adaylar,al,boyu,is,F,katBitti,ogretir,ogret,yansin,yarali,iade,iste,devri,devret,gun,YIL,kl,GIY};
})();
