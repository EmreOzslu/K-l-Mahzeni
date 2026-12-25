/* 1091b · Yüzeyin bedeli (öneri 10): kuyuyu derinleştirdikçe çevredeki köyler sırayla küle gömülür. Varnholm yandı, Kazan boşaldı; kalan altısı burada.
     Örtü     her yeni derinlikte bir artar (Konsey kapağı 0,35'e indirir, derin kazı kararı 1,4'e çıkarır); yeni derinlik yoksa günde 0,12 geriler.
     Haber    köyün eşiğine dörtte bir kala mektup gelir. Üç seçenek: boşalt (üç gün sürer, o arada daha derine inersen yolda kalırlar), rüzgâr perdesi (bir kez, on kat zaman), ya da bırak.
     Boşalan  kaleye bir zanaat getirir ve bir ağız fazlası olur. Gömülen öfke bırakır, ölüsü kuyuya karışır: o katmanın leşçisi çoğalır. İkisinde de tarlası gider.
   Kayıt P.k1078.yz, gün 1078a'nın günü. Kare başı iş yok. Panel: Kuyu Defteri > Yüzey. Kapatma 1091a ile aynı: ?c1091=0 */
const YUZ1091=(()=>{
 const C=CK1078,T=C.T,kl=C.kl,GUN=3,PER=10;
 const K=[
  {n:'Hverne',e:9,h:41,ek:.045,yer:['kuzey sırtı, üç saat','the north ridge, three hours'],ne:['keçi, peynir, kırk bir hane','goats, cheese, forty-one hearths'],
   u:['Hverne’den bir çocuk geldi, elinde keçi çanı. Hayvanlar üç gündür otlağa çıkmıyor.','A child came down from Hverne holding a goat bell. The animals have not gone out to graze for three days.'],
   g:['Hverne’den duman çıkmıyor. Bacalar hâlâ görünüyor. Üstlerindeki kar değil.','No smoke rises from Hverne. The chimneys still show. What lies on them is not snow.'],
   b:['Hverne boşaldı. Kapıları kilitleyip anahtarları sana getirdiler. Kırk bir anahtar.','Hverne has emptied. They locked their doors and brought you the keys. Forty-one keys.'],
   z:['Keçiler kalede. Süt önce hastaya: öksürük her gün biraz geriler.','The goats are at the keep. Milk goes to the sick first: the cough recedes a little every day.']},
  {n:'Kornes',e:26,h:63,ek:.09,yer:['ova, yarım gün','the plain, half a day'],ne:['arpa ve çavdar, kalenin ekmeği','barley and rye, the bread of the keep'],
   u:['Kornes muhtarı yazıyor: “Başak bu yıl gri. Öğütünce de gri.”','The headman of Kornes writes: “The ears are grey this year. They are grey when milled, too.”'],
   g:['Kornes’in tarlaları külün altında. Yoldan bakınca tek bir çit direği görünüyor.','The fields of Kornes are under ash. From the road you can see a single fence post.'],
   b:['Kornes’liler geldi. Eşya getirmemişler. İki araba tohum.','The people of Kornes have arrived. They brought no belongings. Two carts of seed.'],
   z:['Surun dibini ektiler: ambar her gün biraz dolar.','They have sown the foot of the wall: the granary fills a little every day.']},
  {n:'Tolsund',e:50,h:38,ek:.05,yer:['ırmak dirseği, bir gün','the river bend, one day'],ne:['üç değirmen, bir köprü','three mills and a bridge'],
   u:['Tolsund’da çark dönmüyor. Suyun üstü kül tutmuş. Altından aktığı duyuluyormuş.','The wheels at Tolsund have stopped. Ash has skinned over the water. They say you can hear it running underneath.'],
   g:['Tolsund gömüldü. Rüzgârlı günlerde çark hâlâ dönmeye çalışıyormuş.','Tolsund is buried. On windy days, they say, the wheel still tries to turn.'],
   b:['Tolsund’lular çarkı söküp getirdi. Kuracak akarsu sordular. Yok dedik. Yine de kurdular.','The people of Tolsund took the wheel apart and carried it here. They asked for a stream. We have none. They set it up anyway.'],
   z:['Tahılı kalede öğütüyorlar: kervan yarı un, %30 ucuz.','They mill at the keep: a caravan costs 30% less.']},
  {n:'Ulvmark',e:85,h:52,ek:.035,yer:['kuzey ormanı, bir buçuk gün','the northern forest, a day and a half'],ne:['kereste ve kömür','timber and charcoal'],
   u:['Ulvmark’ta ağaçlar kökünden değil tepesinden kırılıyor. Dallar külü taşıyamıyor.','In Ulvmark the trees break at the crown, not the root. The branches cannot carry the ash.'],
   g:['Ulvmark’ın ormanı bir gecede yattı. Köy altında. Ses duyan olmamış.','The forest of Ulvmark lay down in one night, with the village under it. Nobody heard a sound.'],
   b:['Ulvmark’lılar baltalarıyla geldi. Süpürge sapı yontuyorlar, para istemeden.','The people of Ulvmark came with their axes. They are carving broom handles and asking for no pay.'],
   z:['Süpürücülere elli çift el: kalenin külü her gün biraz iner.','Fifty more pairs of hands on the brooms: the ash at the keep drops a little every day.']},
  {n:'Askvik',e:130,h:47,ek:.055,yer:['kıyının kuzeyi, iki gün','up the coast, two days'],ne:['ringa, tuzlu balık, yirmi kayık','herring, salt fish, twenty boats'],
   u:['Askvik’te deniz ağırlaşmış. Ağı çekince içinden balık değil kül çıkıyor.','The sea has grown heavy at Askvik. They haul the nets and bring up ash instead of fish.'],
   g:['Askvik’in limanı doldu. Kayıklar suda değil, külün üstünde yan yatıyor.','The harbour of Askvik has filled. The boats lie on their sides, not on water but on ash.'],
   b:['Askvik’liler kürek çekerek geldi, yirmi kayık. Rıhtımda yer açıldı. Kimse sırayı sormadı.','The people of Askvik rowed here, twenty boats. Room was made at the docks. Nobody asked whose turn it was.'],
   z:['Yirmi ağ daha: ambar her gün biraz dolar.','Twenty more nets: the granary fills a little every day.']},
  {n:'Sanna',e:190,h:29,ek:.03,yer:['tuz düzlüğü, üç gün','the salt flat, three days'],ne:['tuz, sessizlik, bir kuyu','salt, silence, a well'],
   u:['Sanna’dan mektup yok. Postacı önce köyü bulamadığını söyledi, sonra bulduğunu, sonra sustu.','No letter from Sanna. The postman said he could not find the village, then that he had, and then he said nothing.'],
   g:['Sanna, Kazan köyü gibi olmuş. Sofralar kurulu, kimse yok. Kuyusunun kapağı açık.','Sanna has gone the way of Kazan. The tables are laid and no one is there. The lid is off the well.'],
   b:['Sanna’lılar geldi, kapıda sayıldılar. Defterde yazandan bir kişi fazlalar. Kimse kimin fazla olduğunu söylemiyor.','The people of Sanna arrived and were counted at the gate. There is one more of them than the ledger says. Nobody will say which one.'],
   z:['Tuzları var, et dayanıyor: ambar her gün biraz dolar.','They have salt and the meat keeps: the granary fills a little every day.']}];
 /* d: 0 ayakta · 1 haber geldi · 2 boşalıyor (n gün) · 3 boşaldı · 4 gömüldü · 5 yarısı yolda kaldı · es: oyuncu bu hikâyeyi başlamadan gömülmüş */
 function rec(){const r=C.rec();let y=r.yz;if(!y||!Array.isArray(y.k)||y.k.length!==K.length){const m=Math.max(1,P.maxFloor||1),o=Math.min(60,m-1);y=r.yz={o,dip:m,k:K.map(v=>o>=v.e?{d:4,es:1}:{d:0})};}return y;}
 const esik=i=>K[i].e+(rec().k[i].p?PER:0),haber=i=>esik(i)-Math.max(4,K[i].e*.25);
 const say=d=>{const y=P&&P.k1078&&P.k1078.yz;return y?y.k.filter(q=>q.d===d).length:0;};
 const var_=n=>{const y=P&&P.k1078&&P.k1078.yz,i=K.findIndex(v=>v.n===n);return !!(y&&(y.k[i].d===3||y.k[i].d===5));};
 function gom(r,i,yari){const v=K[i],q=r.yz.k[i];q.d=yari?5:4;q.olu=Math.round(v.h*(yari?.5:1));r.ofk=kl(r.ofk+(yari?4:7),0,100);
  /* ölüler kuyuya karışır: bulunduğun katmanın leşçisi çoğalır */const b=C.dy()&&EKO1078.rec().b[C.band(P.floor||1)];if(b)b[2]=kl(b[2]+(yari?.25:.5),0,2.2);
  if(yari)C.yaz(`${v.n} yola çıkmıştı, sen daha derine indin. Kül onları yarı yolda yakaladı. Yarısı kaleye vardı.`,`${v.n} was already on the road when you went deeper. The ash caught them halfway. Half of them reached the keep.`,'kul',2);else C.yaz(v.g[0],v.g[1],'kul',2);}
 function adim(r){KAL1078.rec();const y=rec(),f=P.floor||1;
  if(f>y.dip){y.o+=Math.min(4,f-y.dip)*(C.yasa('kapak')?.35:C.yasa('derin')?1.4:1);y.dip=f;}else y.o=Math.max(0,y.o-.12);
  for(let i=0;i<K.length;i++){const v=K[i],q=y.k[i];
   if(q.d===2){if(y.o>=esik(i))gom(r,i,1);else if(--q.n<=0){q.d=3;r.amb=kl(r.amb-4,0,100);r.ofk=kl(r.ofk-3,0,100);C.yaz(v.b[0],v.b[1],'kale',2);}}
   else if(q.d<2){if(y.o>=esik(i))gom(r,i,0);else if(q.d===0&&y.o>=haber(i)){q.d=1;C.yaz(v.u[0],v.u[1],'kul',2);}}
   if(q.d>2)r.amb=kl(r.amb-v.ek-(q.d===3?.03:q.d===5?.015:0),0,100);}
  const g=n=>var_(n)?1:0;r.amb=kl(r.amb+.22*g('Kornes')+.17*g('Askvik')+.11*g('Sanna'),0,100);r.kul=kl(r.kul-.3*g('Ulvmark'),0,100);if(r.has>0&&g('Hverne'))r.has*=.95;}
 /* oyuncunun eli */
 const E={bosalt:{f:i=>Math.round(C.olcu()*(.35+K[i].h*.006)),ok:i=>rec().k[i].d<2,yap(i){const q=rec().k[i];q.d=2;q.n=GUN;return T(`Arabalar ${K[i].n} yoluna çıktı. Üç gün. O zamana kadar yeni bir derinliğe inmesen iyi olur.`,`The carts are on the road to ${K[i].n}. Three days. Better not reach a new depth before then.`);}},
  perde:{f:i=>Math.round(C.olcu()*.3),ok:i=>rec().k[i].d<2&&!rec().k[i].p,yap(i){rec().k[i].p=1;if(rec().k[i].d===1&&rec().o<haber(i))rec().k[i].d=0;return T(`${K[i].n} rüzgârın geldiği yana çit ördü, içini keçe doldurdu. On kat zaman kazandılar.`,`${K[i].n} built a fence to windward and packed it with felt. It buys them ten floors.`);}}};
 function yap(k,i){const e=E[k];if(!e||!K[i]||!C.on()||Z!==TOWN||!e.ok(i))return false;const c=e.f(i);if(P.gold<c){sfx('ui_err');msg(`${T('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return false;}P.gold-=c;const s=e.yap(i);sfx('gold');msg(s);save();return true;}
 /* ---------- panel: ufuk çizgisi ve köy kartları ---------- */
 const rs=(n)=>{const x=Math.sin(n*127.1+3.7)*43758.5453;return x-Math.floor(x);};
 function ufuk(){const y=rec(),W=760,H=170,Y=132,o=[];const yer=i=>i<0?52:150+i*104;
  const kl0=i=>{const q=y.k[i];return q.d===4||q.d===5?1:kl(y.o/esik(i),0,1)*.62;};
  /* kül çizgisi: köylerin üstünden geçen tek tepe eğrisi */const yk=x=>{let s=0,w=0;for(let i=0;i<K.length;i++){const d=(x-yer(i))/62,g=Math.exp(-d*d);s+=g*kl0(i);w+=g;}const k=kl(P.k1078.kul/100,0,1),d=(x-52)/60,g=Math.exp(-d*d);return (s+g*k*.5)/Math.max(.35,w+g)*33+3;};
  o.push(`<defs><linearGradient id="yz9g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#131517"/><stop offset=".62" stop-color="#2a2521"/><stop offset="1" stop-color="#4a3a2a"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#yz9g)"/>`);
  {let d=`M0 ${Y}`;for(let x=0;x<=W;x+=38)d+=` L${x} ${(Y-26-rs(x)*24-(x>380&&x<560?12:0)).toFixed(0)}`;o.push(`<path d="${d} L${W} ${Y}Z" fill="#1d1a18"/>`);}
  /* kuyunun dumanı: rüzgârla sağa yatar, örtü büyüdükçe kabarır */{const k=.55+kl(y.o/190,0,1)*.9;for(let j=0;j<9;j++){const t=j/8,x=58+t*t*430*k,r=(7+t*46)*k;o.push(`<ellipse cx="${x.toFixed(0)}" cy="${(Y-88-Math.sqrt(t)*44+rs(j)*7).toFixed(0)}" rx="${(r*1.7).toFixed(0)}" ry="${(r*.62).toFixed(0)}" fill="#8f887c" opacity="${(.15*(1-t*.72)).toFixed(3)}"/>`);}}
  const ev=(x,b,e,h,c,isik)=>`<path d="M${x} ${b}V${b-h}L${x+e/2} ${b-h-e*.5}L${x+e} ${b-h}V${b}Z" fill="${c}"/>${isik?`<rect x="${x+e*.36}" y="${(b-h*.86).toFixed(1)}" width="${e*.22}" height="${(h*.22).toFixed(1)}" fill="#e2ab52"/>`:''}`;
  o.push(`<g><path d="M22 ${Y}V${Y-34}H30V${Y-52}H40V${Y-34}H48V${Y-70}H52L58 ${Y-84}L64 ${Y-70}V${Y-34}H74V${Y-46}H84V${Y}Z" fill="#0f0d0c"/><rect x="33" y="${Y-46}" width="3" height="5" fill="#e2ab52"/><rect x="55.500" y="${Y-62}" width="4" height="7" fill="#e2ab52"/><rect x="77" y="${Y-28}" width="3" height="5" fill="#e2ab52"/></g>`);
  K.forEach((v,i)=>{const q=y.k[i],c=q.d===3||q.d===5?'#1b1816':'#100e0d',n=3+(v.h>45?2:v.h>35?1:0),x0=yer(i)-n*9;let g='';for(let j=0;j<n;j++){const e=15+rs(i*9+j)*7;g+=ev(x0+j*18,Y,e,19+rs(i*7+j+3)*15,c,q.d<2&&rs(i*5+j)>.25);}
   if(v.n==='Tolsund')g+=`<circle cx="${x0-7}" cy="${Y-9}" r="10" fill="none" stroke="${c}" stroke-width="3"/>`;if(v.n==='Ulvmark')for(let j=0;j<4;j++)g+=`<path d="M${x0-26+j*7} ${Y}l5 -${36+j*4}l5 ${36+j*4}Z" fill="${c}"/>`;if(v.n==='Askvik')g+=`<path d="M${x0+n*18+2} ${Y-3}h20l-4 5h-12z M${x0+n*18+11} ${Y-4}v-20l8 16z" fill="${c}"/>`;o.push(`<g>${g}</g>`);});
  {let d=`M0 ${H} L0 ${(Y-yk(0)).toFixed(1)}`;for(let x=8;x<=W;x+=8)d+=` L${x} ${(Y-yk(x)-rs(x)*1.4).toFixed(1)}`;o.push(`<path d="${d} L${W} ${H}Z" fill="#6b645b"/><path d="${d.replace(/^M0 \d+ L/,'M')}" fill="none" stroke="#a79f92" stroke-width="1.500"/>`);}
  o.push(`<g font-family="Cinzel,serif" font-size="12.5" text-anchor="middle"><text x="52" y="${H-12}" fill="#f0dfbd">${T('Kale','Keep')}</text>${K.map((v,i)=>`<text x="${yer(i)}" y="${H-12}" fill="${y.k[i].d>=4?'#2f2a25':y.k[i].d===3?'#3d362e':'#17120e'}" ${y.k[i].d>=4?'text-decoration="line-through"':''}>${v.n}</text>`).join('')}</g>`);
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${T(`Ufuk: ${say(4)+say(5)} köy gömüldü, ${say(3)} köy boşaldı`,`Horizon: ${say(4)+say(5)} villages buried, ${say(3)} evacuated`)}">${o.join('')}</svg>`;}
 const DUR=q=>q.d===0?T('ayakta','standing'):q.d===1?T('haber geldi','word has come'):q.d===2?T(`yolda, ${q.n} gün`,`on the road, ${q.n} days`):q.d===3?T('boşaldı','evacuated'):q.d===5?T('yarısı vardı','half arrived'):T('gömüldü','buried');
 function html(){const y=rec(),kd=C.on()&&Z===TOWN;
  return `<div class="ck8o ck8yz"><div class="yz9u">${ufuk()}</div><p>${T('Kuyudan çıkan kül bir yere yağmak zorunda. Her yeni derinlik çevreyi biraz daha örter. Bir kat fazladan inmek bedava değil, yalnız faturası sana gelmiyor.','The ash that leaves the well has to fall somewhere. Every new depth covers a little more of the land. One more floor is not free. The bill simply goes to someone else.')}</p>
   <div class="ck8q">${K.map((v,i)=>{const q=y.k[i],k=Math.max(1,Math.ceil(esik(i)-y.o)),d=(a,s)=>`<button type="button" class="btn" data-yz="${a}:${i}" ${!kd||!E[a].ok(i)||P.gold<E[a].f(i)?'disabled':''}>${s}<small>${PARA728.yaz(E[a].f(i))}</small></button>`;
    return `<article class="d${q.d}"><h4>${v.n}<em class="${q.d===1||q.d===2?'or':q.d>3?'kz':''}">${DUR(q)}</em></h4><small>${T(v.yer[0],v.yer[1])} · ${T(v.ne[0],v.ne[1])}</small>${q.d<3?`<i class="ck8b" aria-hidden="true"><i style="width:${kl(y.o/esik(i)*100,2,100).toFixed(0)}%;background:#8f887c"></i></i>`:''}
     <p>${q.d===4?(q.es?T('Sen saymaya başlamadan önce gömülmüştü.','It was buried before you began to count.'):T(v.g[0],v.g[1])):q.d===3||q.d===5?C.dy()?T(v.z[0],v.z[1]):T('Halkı artık kalede yaşıyor.','Its people live at the keep now.'):q.d===2?T('Kervan yolda. Yeni bir derinliğe inersen kül onlara da yetişebilir.','The carts are on the road. Reach a new depth and the ash may catch them too.'):q.d===1?T(v.u[0],v.u[1]):T(`Bugünkü gidişle ${k} yeni kat sonra örtünün altında.`,`At this pace, under the ash after ${k} more new floors.`)}</p>
     ${q.d===1?`<small class="or">${T(`${k} yeni kat kaldı`,`${k} new floors left`)}</small>`:''}${q.d<2?`<div class="yz9b">${d('bosalt',T('Köyü boşalt','Evacuate'))}${q.p?`<small>${T('perde örüldü','windbreak built')}</small>`:d('perde',T('Rüzgâr perdesi','Windbreak'))}</div>`:q.olu?`<small class="kz">${T(`${q.olu} kişi dönmedi`,`${q.olu} did not come back`)}</small>`:''}</article>`;}).join('')}</div>${kd?'':`<p><small>${T('Araba kaleden yollanır.','Carts are sent from the keep.')}</small></p>`}</div>`;}
 const uyari=()=>{const y=P&&P.k1078&&P.k1078.yz;return !!(y&&y.k.some(q=>q.d===1));};
 if(ORTU1091.AK){C.gun('yuzey',25,adim);const f0=KAL1078.E.kervan.f;KAL1078.E.kervan.f=()=>Math.round(f0()*(var_('Tolsund')?.7:1));}
 return{K,E,rec,adim,yap,html,uyari,esik,haber,ufuk,AK:ORTU1091.AK};
})();
