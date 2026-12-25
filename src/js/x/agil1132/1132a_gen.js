/* 1132 · Ağıl: kuyudan yumurta, soy ve melezleme. Her hayvan iki takım gen taşır; bedeni bu genlerden örülür, gücü bedeninden gelir.
   Baskın ve çekinik kural gerçektir: iki düz sırtlının dikenli yavrusu olabilir. Yakın akraba çiftleşirse saklı kusur çift gelir.
   Gün 1078'in günüdür (girilen her yeni kat). Yem öldürdüğün düşmandan birikir; aç kalan hayvan önce kaleyi yer, sonra gider.
   Kayıt: P.k1132, ilk yumurta alınınca açılır. Kapatma: ?c1132=0. Ortak oyunda işlemez. */
PERSIST.push('k1132');
const GEN1132=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(1132),C=CK1078,kl=(v,a,b)=>v<a?a:v>b?b:v,YER=6,KULUCKA=4,YAVRU=5,YEM=90;
 const on=()=>AK&&!NET.on&&KSF950.acik(1132)&&typeof P!=='undefined'&&!!P;
 const rec=()=>{const r=P&&P.k1132;return r&&typeof r==='object'&&r.v===1?r:null;},gun=()=>C.rec().g;
 function baslat(){return rec()||(P.k1132={v:1,s:(Math.random()*1e9)|0,no:0,y:12,k:0,L:[],Y:[],ana:[],kc:[],hey:[],ol:[],cf:null,yol:0,tas:null,sy:0});}
 const RN=()=>{const r=rec();return KSF950.RNG(r.s^Math.imul(++r.sy,0x9e3779b1));};
 /* ölçü genleri: iki tarafın ortalaması. Öbürleri: sıra baskınlık sırasıdır, küçük olan görünür */
 const OL=['boy','bacak','govde','boyun','kuyruk'],SE=['boynuz','sirt','post','desen','huy'];
 const AD={boynuz:[['Koç boynuzu','Ram horns'],['Azı dişi','Tusks'],['Boynuzsuz','No horns'],['Çatal boynuz','Antlers']],sirt:[['Düz sırt','Smooth back'],['Dikenli sırt','Spined back']],
  post:[['Kül','Ash'],['Kara','Black'],['Kızıl','Red'],['Ak','White']],desen:[['Düz','Plain'],['Çizgili','Striped'],['Benekli','Spotted']],huy:[['İnatçı','Stubborn'],['Ürkek','Skittish'],['Sakin','Calm'],['Yırtıcı','Savage']]};
 /* ne yapar: ekranda yazan her satırın karşılığı 1132c'dedir */
 const IS={boynuz:[['Beş saniyede bir toslar, bir saniye sersemletir.','Rams every five seconds and stuns for one.'],['Yüzde otuz sert vurur.','Hits thirty percent harder.'],['Başı hafif, yüzde on hızlı.','Light head, ten percent faster.'],['Vurduğunda yanındakine de değer.','Its blow also catches the one beside.']],
  sirt:[null,['Ona vuran kendi canını acıtır.','Whoever strikes it is hurt in turn.']],
  huy:[['Kaçmaz. Canı dörtte bir fazla.','Does not run. A quarter more life.'],['Canı azalınca eve kaçar, ölmez.','Runs home when badly hurt instead of dying.'],['Heybesi iki parça fazla alır.','Carries two more pieces.'],['Dörtte bir sert vurur, bir yem fazla yer.','Hits a quarter harder and eats one more.']]};
 /* yabani soylar: her yirmi katta biri */
 const SOY=[{n:['Dipkeçi','Deepgoat'],o:[.42,.72,.38,.5,.14],s:[0,0,0,0,0]},{n:['Tortu domuzu','Silt boar'],o:[.52,.2,.95,.08,.12],s:[1,0,1,0,2]},{n:['İncebacak','Thinshank'],o:[.5,.95,.12,.62,.85],s:[2,0,2,1,1]},{n:['Çatalbaş','Forkhead'],o:[.78,.82,.5,.92,.1],s:[3,0,0,2,2]},{n:['Taşsırt','Stoneback'],o:[.98,.3,.82,.3,.95],s:[2,1,3,0,3]}];
 const soyu=f=>kl(Math.floor((f-1)/20),0,SOY.length-1);
 const KUS=[['kor',['Kör','Blind'],['Üç adımdan ötesini görmez.','Sees nothing past three paces.']],['topal',['Topal','Lame'],['Üçte bir yavaş.','A third slower.']],['kisir',['Kısır','Barren'],['Yavrusu olmaz.','Will never have young.']]];
 function yabani(si,x,no){const b=SOY[si],g={};OL.forEach((k,i)=>g[k]=[0,1].map(()=>+kl(b.o[i]+(x()-.5)*.2,0,1).toFixed(3)));SE.forEach((k,i)=>g[k]=[0,1].map(()=>x()<.8?b.s[i]:Math.floor(x()*AD[k].length)));/* görünen huy ve boynuz soyunkinden sapmasın */for(const k of SE){const a=b.s[SE.indexOf(k)];if(Math.min(...g[k])!==a)g[k]=[a,Math.max(a,...g[k])];}g.kus=[no,0];return g;}
 const alel=(g,k,x)=>g[k][x()<.5?0:1];
 function melez(a,b,x){const g={};for(const k of OL)g[k]=[a,b].map(q=>+kl(alel(q,k,x)+(x()<.3?(x()-.5)*.16:0),0,1).toFixed(3));for(const k of SE)g[k]=[a,b].map(q=>x()<.02?Math.floor(x()*AD[k].length):alel(q,k,x));g.kus=[alel(a,'kus',x),alel(b,'kus',x)];return g;}
 /* görünen beden */
 function gor(g){const f={};for(const k of OL)f[k]=(g[k][0]+g[k][1])/2;for(const k of SE)f[k]=Math.min(g[k][0],g[k][1]);f.kus=g.kus[0]&&g.kus[0]===g.kus[1]?KUS[g.kus[0]%3][0]:null;return f;}
 /* bedenden güç */
 function guc(h){const f=gor(h.g),k=f.kus||h.kus;return{can:(.3+.42*f.boy+.24*f.govde)*(f.huy===0?1.25:1),vur:(.7+.75*f.boy)*(f.boynuz===1?1.3:1)*(f.huy===3?1.25:1),hiz:(3.5+2.3*f.bacak-.9*f.govde)*(f.boynuz===2?1.1:1)*(k==='topal'?.66:1),yuk:2+Math.round(4*f.govde+3*f.boy)+(f.huy===2?2:0),yer:1+Math.round(1.5*f.boy+.9*f.govde)+(f.huy===3?1:0),omur:80-Math.round(24*f.boy),f,k};}
 const yas=h=>gun()-h.d,eris=h=>YAVRU+(h.oks?2:0),yetiskin=h=>yas(h)>=eris(h),buyume=h=>kl(.42+.58*yas(h)/eris(h),.42,1);
 const yerim=h=>{const y=guc(h).yer;return yetiskin(h)?y:Math.max(1,y>>1);},gunluk=r=>r.L.reduce((n,h)=>n+yerim(h),0),bul=(r,i)=>r.L.find(h=>h.i===i),dolu=r=>r.L.length+r.Y.length+(r.cf?1:0);
 const ISIM=[['Lokma','Morsel'],['Zibidi','Rascal'],['Paslı','Rusty'],['Tarhana','Broth'],['Çivi','Nail'],['Bohça','Bundle'],['Kepçe','Ladle'],['Tortul','Dregs'],['Mıh','Tack'],['Yamuk','Crooked'],['Kırıntı','Crumb'],['Çuval','Sack'],['Kandil','Lampwick'],['Tokmak','Mallet'],['Pabuç','Clog'],['Kürek','Shovel'],['Dikiş','Stitch'],['Mandal','Latch'],['Peksimet','Hardtack'],['Çorak','Barrow'],['Boncuk','Bead'],['Kütük','Stump'],['Tespih','Rosary'],['Hırka','Cardigan']];
 const ad=h=>T(...ISIM[h.ad%ISIM.length])+(h.ad>=ISIM.length?' '+(1+Math.floor(h.ad/ISIM.length)):''),adT=(h,i)=>ISIM[h.ad%ISIM.length][i];
 function isim(r,x){const v=new Set([...r.L,...r.kc.map(k=>k.h)].map(h=>h.ad)),b=ISIM.map((_,i)=>i).filter(i=>!v.has(i));return b[Math.floor(x()*b.length)]|0;}
 const yaz=(a,b,n)=>C.yaz(a,b,'kale',n||1);
 function dog(r,y){const x=RN(),h={i:++r.no,ad:0,g:y.g,c:x()<.5?0:1,d:gun(),an:y.an||0,bb:y.bb||0,ac:0,dg:0,so:y.so==null?-1:y.so};h.ad=isim(r,x);if(y.oks)h.oks=1;if(y.cat>1)h.kus='topal';h.yv=y.i;r.L.push(h);return h;}
 /* ---------- gün ---------- */
 const kayip=(r,h,ned)=>{const i=r.L.indexOf(h);if(i>=0)r.L.splice(i,1);r.ol.push({i:h.i,ad:h.ad,g:h.g,c:h.c,y:yas(h),n:ned,an:h.an,bb:h.bb});if(r.ol.length>30)r.ol.shift();if(r.yol===h.i)r.yol=0;if(r.cf&&(r.cf.a===h.i||r.cf.b===h.i))r.cf=null;};
 function gunu(r,g){const x=RN();
  for(let i=r.Y.length-1;i>=0;i--){const y=r.Y[i];if(g<y.b)continue;r.Y.splice(i,1);const h=dog(r,y),f=gor(h.g);yaz(`Ağılda bir yumurta çatladı: ${adT(h,0)}.${f.kus==='kor'?' Gözleri açılmadı.':''}`,`An egg hatched in the fold: ${adT(h,1)}.${f.kus==='kor'?' Its eyes did not open.':''}`,2);}
  if(r.cf&&g>=r.cf.b){const a=bul(r,r.cf.a),b=bul(r,r.cf.d);r.cf=null;if(a&&b){a.dg++;r.Y.push({i:++r.no,g:melez(a.g,b.g,x),b:g+KULUCKA,an:a.i,bb:b.i,cat:0});yaz(`${adT(a,0)} yumurtladı.`,`${adT(a,1)} has laid an egg.`,2);}}
  /* yem: küçükler önce */
  for(const h of r.L.slice().sort((a,b)=>yerim(a)-yerim(b))){const n=yerim(h);if(r.y>=n){r.y-=n;h.ac=Math.max(0,h.ac-1);continue;}h.ac++;
   if(h.ac===2||h.ac===4){const p=Math.min(Math.floor((P.gold||0)*.05),Math.round(C.olcu()*.25));if(p>0)P.gold-=p;const L=[['kilerin kapısını','the larder door'],['bekçinin çizmesini','the guard’s boots'],['nalbantın deri önlüğünü','the farrier’s apron']],q=L[Math.floor(x()*3)];yaz(`${adT(h,0)} aç kaldı, ${q[0]} yedi.${p>0?` Zararı ${p} altın.`:''}`,`${adT(h,1)} went hungry and ate ${q[1]}.${p>0?` It cost you ${p} gold.`:''}`,2);}
   else if(h.ac>=6){const i=r.L.indexOf(h);r.L.splice(i,1);if(r.yol===h.i)r.yol=0;if(r.cf&&(r.cf.a===h.i||r.cf.d===h.i))r.cf=null;r.kc.push({h,f:Math.max(3,(P.floor||3)+1),n:0});if(r.kc.length>4)r.kc.shift();yaz(`${adT(h,0)} ipini kopardı, kuyuya indi.`,`${adT(h,1)} broke its rope and went down the well.`,2);}}
  for(const h of r.L.slice())if(yas(h)>=guc(h).omur){kayip(r,h,'yas');yaz(`${adT(h,0)} yaşlılıktan öldü.`,`${adT(h,1)} died of old age.`,2);}
  /* iki yırtıcı aynı yerde durmaz */
  const V=r.L.filter(h=>yetiskin(h)&&gor(h.g).huy===3&&h.i!==r.yol);if(V.length>1&&x()<.3){const k=V[Math.floor(x()*V.length)];if(!(k.yr>g)){k.yr=g+4;yaz(`Gece ağılda dalaştılar. ${adT(k,0)} yaralı.`,`They fought in the fold at night. ${adT(k,1)} is hurt.`,2);}}
  /* yavrusu alınan anne */
  for(let i=r.ana.length-1;i>=0;i--){const a=r.ana[i];if(g<a.b)continue;const yv=r.Y.some(y=>y.i===a.yv)||r.L.some(h=>h.yv===a.yv);if(!yv){r.ana.splice(i,1);yaz('Kuyudan bir hayvan çıktı, ağılı kokladı, geri döndü.','An animal came up from the well, sniffed at the fold and went back.',2);}
   else if(dolu(r)<YER){r.ana.splice(i,1);const h={i:++r.no,ad:isim(r,x),g:a.g,c:0,d:g-20,an:0,bb:0,ac:0,dg:1,so:a.so,ken:1};r.L.push(h);const c=r.L.find(q=>q.yv===a.yv);if(c)c.an=h.i;yaz(`Yumurtasını aldığın anne yavrusunun kokusunu izleyip kaleye geldi. Bekçi ona ${adT(h,0)} dedi.`,`The mother whose egg you took followed its scent to the castle. The guard calls her ${adT(h,1)}.`,2);}
   else a.b=g+3;}}
 C.gun('agil1132',90,(R,g)=>{const r=rec();if(r&&on())gunu(r,g);});
 /* ---------- hamleler ---------- */
 const cftB=(r,h)=>yetiskin(h)&&(gor(h.g).kus||h.kus)!=='kisir'&&!(h.yr>gun())&&(h.c||h.dg<4)&&h.ac<2;
 function cift(ai,bi){const r=rec(),a=bul(r,ai),b=bul(r,bi);if(!a||!b||r.cf||dolu(r)>=YER||a.c!==0||b.c!==1||!cftB(r,a)||!cftB(r,b))return false;r.cf={a:a.i,d:b.i,b:gun()+3};save();return true;}
 function yolla(i){const r=rec(),h=bul(r,i);if(!h)return false;if(r.yol===i){r.yol=0;save();return true;}if(!yetiskin(h)||h.yr>gun()||(r.cf&&(r.cf.a===i||r.cf.d===i)))return false;r.yol=i;save();return true;}
 function birak(i){const r=rec(),h=bul(r,i);if(!h)return false;if(h.i===r.yol&&r.hey.length)return false;kayip(r,h,'birak');save();return true;}
 /* akrabalık: ortak kurucu taşıyor olabilirler mi (soy ağacından, saklı gene bakmadan) */
 function atalar(r,i,s,d){s=s||new Set();if(!i||(d|0)>5)return s;s.add(i);const h=bul(r,i)||r.ol.find(o=>o.i===i);if(h){atalar(r,h.an,s,(d|0)+1);atalar(r,h.bb,s,(d|0)+1);}return s;}
 const akraba=(r,a,b)=>{const A=atalar(r,a.i);for(const i of atalar(r,b.i))if(A.has(i))return true;return false;};
 /* taşıdığı bilinen çekinik: ana babasında ya da yavrusunda görüldüyse kesindir, tahmin yazılmaz */
 function tasir(r,h){const f=gor(h.g),L=[],hep=[...r.L,...r.ol],ko=hep.filter(q=>q.an===h.i||q.bb===h.i||q.i===h.an||q.i===h.bb);for(const k of SE)for(const q of ko){const v=gor(q.g)[k];if(v>f[k]&&h.g[k].includes(v)&&!L.some(l=>l[0]===k))L.push([k,v]);}return L;}
 if(AK)ON.add('kill',e=>{const r=rec();if(!r||!on()||!e||Math.hypot(e.x-P.x,e.z-P.z)>14)return;r.k+=e.boss?30:e.rar?2:1;while(r.k>=5){r.k-=5;if(r.y<YEM)r.y++;}},0,'agil1132');
 return{T,AK,C,YER,KULUCKA,YEM,on,rec,gun,baslat,RN,OL,SE,AD,IS,SOY,soyu,KUS,yabani,melez,gor,guc,yas,yetiskin,buyume,eris,yerim,gunluk,bul,dolu,ad,adT,dog,kayip,gunu,cftB,cift,yolla,birak,akraba,atalar,tasir,yaz,isim};
})();
