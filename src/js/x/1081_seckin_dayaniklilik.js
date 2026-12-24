/* 1081 · Seçkin dayanıklılığı ve seçkine özel çarpan tavanı (Emre, 24 Ara: "çarpanlara tavan koy ve seçkinleri dayanıklı yap").
   Ölçüm (önce): seviyesine uygun takımla seçkin 0,8 sn'de, 2–3 vuruşta ölüyordu; üç adımlı düello (1077) 4–5 sn sürdüğü için görülmüyordu.
   Sebep 1: fırsat çarpanları (sersem, kırık duruş, zayıf nokta, arkadan…) ×4'e kadar serbestti (994).
            Seçkinde ve kapı bekçisinde artık ×2'ye kadar aynen, üstünün yedide biri, en çok ×2,7. Düelloda AÇIK ya da KIRILDI iken ×3 / ×4,5:
            ağır vuruşun yeri orasıdır. Kritik ayrı çarpar. Patron ve lord 994'teki gibi.
   Sebep 2: seçkinin canı, çarpansız bile 1,2 sn'lik hasara denkti. Can, ilk karşılaşmada kendi türünün taban seçkin canının KAT katına çıkarılır.
            Zaten dayanıklı olana (mimik, ayna, meydan okuyan…) yalnız eksik kalanı eklenir; kat üst üste binmez.
   Sebep 3: seçkin kavganın %74–90'ını sersemlemiş geçiriyordu; can eklemek tek başına yalnız kum torbasını büyütürdü.
            Kesintisiz sersem ya da donma en çok 1,8 sn sürer, çıkınca 4,5 sn direnir (yazı: DİRENDİ). AÇIK / KIRILDI süresinde direnç yok.
            Direnç bitince düellonun kalanı yine sersemletip kırılabilir. "Rahat" sertlikte direnç yok.
   9 sn'yi geçen kavgada seçkin yorulur ve giderek daha çok hasar alır.
   Yalnız gerçek zindan katları, tek kişilik oyun (paceLife07 ile aynı sınır). Kaçan (hırsız, sandık), çağrılan, patron, lord dışarıda. Kapatma: ?c1081=0 */
const DAY1081=(()=>{
 const AK=acik710(1081),K={orta:34,kat:[[5,7.5],[22,14],[40,8.5],[60,8],[90,5]],bekci:1.25,ilk:[4,7],tam:2,egim:.15,ust:2.7,acTam:3,acUst:4.5,kilit:1.8,diren:4.5,yor:[9,20,2.2]};
 const uygun=e=>!!e&&!e.dead&&(e.rar===2||e.guard)&&!e.boss&&!e.lord&&!e.mid&&!e.mapBoss&&!e.summon&&!e.ally&&!e.gob&&!e.thief&&!e.dummy10&&!e.practice10&&e.pvp==null;
 const yer=z=>!!z&&!NET.on&&realFloor(z)&&Number.isInteger(z.floor)&&z.floor>0&&!z.prolog10&&!z.drill416&&!z.trial&&!z.wave;
 /* taban seçkin canının katı (doğuş zinciri zaten 1,7–2,8 katını veriyor); ölçülen katlar arasında doğrusal */
 const egri=f=>{const L=K.kat;if(f<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(f<=L[i][0])return lerp(L[i-1][1],L[i][1],(f-L[i-1][0])/(L[i][0]-L[i-1][0]));return L[L.length-1][1];};
 const carp=(e,f)=>f<=2?K.ilk[f-1]:egri(f)*(e.guard?K.bekci:1);
 function kur(e){
  if(e.d1081||!uygun(e)||!yer(Z)||!e.d||!(e.d.hp>0))return;e.d1081=1;
  /* türler arası can farkı (22–110) daralır: okçu 0,5 sn, şövalye 13 sn sürüyordu */const hedef=K.orta*Math.pow(e.d.hp/K.orta,.35)*zoneMul(Z).hp*3.5*(Z.floor<=5?1.22:1.3)*(e.ds36||1)*carp(e,Z.floor),k=hedef/e.max;
  if(!(k>1.02))return;e.max*=k;e.hp*=k;e.d1081=k;if(e.poise!=null){e.poise*=k;e.pmax*=k;}}
 const sil=e=>{const A=e.ail;if((A.stunned>0||A.frozen>0)&&!e.y1081){e.y1081=1;dmgNum(e.x,e.z,T16('DİRENDİ','RESISTED'),'evade',false,1.1);}
  A.stunned=A.frozen=A.stunB=A.frz=0;e.stun=0;if(e.stag>60)e.stag=60;if(e.poise!=null)e.poise=e.pmax;};
 function diren(e,dt){
  if(e.a1077>performance.now()){e.r1081=0;e.k1081=0;return;}
  if(e.r1081>0){e.r1081-=dt;sil(e);return;}
  const A=e.ail;if(!(A.stunned>0||A.frozen>0)){if(e.k1081>0){e.k1081=0;e.r1081=K.diren;e.y1081=0;e.brkT=0;}return;}
  e.k1081=(e.k1081||0)+dt;if(e.k1081>=K.kilit){e.k1081=0;e.r1081=K.diren;e.y1081=1;sil(e);e.y1081=0;e.brkT=0;}}
 if(AK){
  let t=0;
  ON.add('enemies',dt=>{if(!yer(Z))return;const yeni=(t-=dt)<=0;if(yeni){t=.2;if(yer(Z))for(const e of Z.enemies)if(e.aggro&&!e.d1081&&(e.rar===2||e.guard))kur(e);}
   if(DUELLO1077.sert()>0)for(const e of Z.enemies)if(e.d1081&&!e.dead)diren(e,dt);},50,'day1081');
  ON.add('hit',e=>{if(!yer(Z)||!e.d1081||e.dead)return;if(e.r1081>0)sil(e);const n=performance.now(),g=n-(e.v1081||n);e.v1081=n;e.s1081=(e.s1081||0)+Math.min(g,2500)/1000;
   if(e.s1081>K.yor[0]&&!e.o1081){e.o1081=1;dmgNum(e.x,e.z,T16('YORULDU','WEARY'),'phys',false,1.1);}},-900,'day1081');
  ON.add('preHit',e=>{if(!e.d1081&&(e.rar===2||e.guard))kur(e);},1e4,'day1081');/* fark edilmeden vurulan */
 }
 /* YUM994 çağırır; null: 994'ün kendi sınırı */
 const tavan=e=>AK&&yer(Z)&&uygun(e)?(e.a1077>performance.now()?[K.acTam,K.acUst]:[K.tam,K.ust]):null;
 /* şifacı, şaman, vampir ve kanal büyüsü canın yüzdesiyle iyileştirir; büyüyen canda pay karekökle azalır */
 const sifa=e=>AK&&yer(Z)&&e.d1081>1?1/Math.sqrt(e.d1081):1;
 /* uzayan kavga: vuruş altında geçen 9. saniyeden 20.'ye kadar aldığı hasar 2,2 katına çıkar; zayıf takım ya da iri tür yüzünden kavga sürünmesin */
 const yorgun=e=>{const v=e.s1081,Y=K.yor;return AK&&yer(Z)&&v>Y[0]?1+(Y[2]-1)*Math.min(1,(v-Y[0])/(Y[1]-Y[0])):1;};
 return{AK,K,kur,sifa,yorgun,tavan,uygun};
})();
