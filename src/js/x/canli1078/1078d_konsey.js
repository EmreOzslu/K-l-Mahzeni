/* 1078d · Konsey: yedi sandalye, sekiz günde bir oylama, on altı gün süren gerçek kararlar.
   Gündemi kalenin derdi belirler: kül yükselmişse kapak, hastalık varsa karantina, ambar boşsa pay, grev yakınsa kafes ücreti.
   Her üyenin dört ekseni var (kazı, halk, para, kapak). Oyu bu eksenlerin karara çarpımı, sana karşı huyu ve oylamaya kadar yaptıklarının toplamıdır; panel eğilimi önceden gösterir, kararsız olanın son sözünü kimse bilmez.
   Oyuncunun oylama başına üç sözü vardır: kese (satılık üyede işler, onurlu üyeyi kaybettirir), hatır (sevgisini harcar), kanıt (üyenin derdiyle kalenin bugünkü hâli örtüşüyorsa ikna eder).
   Dagny kanondaki üyedir (29_halk_veri). Kararların etkisi 1078b, c, e ve g'de okunur: CK1078.yasa(k). */
const KON1078=(()=>{
 const C=CK1078,T=C.T,kl=C.kl,ARA=8,OMUR=16;
 /* e: [kazı, halk, para, kapak] · ah: satilik, hesapli, onurlu */
 const UYE=[
  {id:'dagny',n:'Dagny',u:['Eser ve ihracat','Relics and export'],e:[.5,-.1,.9,-.3],ah:'hesapli',s:['Kuyu bir borçtur. Ödeyen olduğu sürece kapatılmaz.','The well is a debt. While someone pays, it stays open.']},
  {id:'torvek',n:'Torvek',u:['Kafes Loncası','Cage Guild'],e:[.3,.8,-.1,-.1],ah:'onurlu',s:['Kolu çeviren adam konuşmaz. Onun yerine ben konuşurum.','The man at the crank does not speak. I speak for him.']},
  {id:'idunn',n:'Idunn',u:['Şifahane','Infirmary'],e:[-.3,1,-.2,.3],ah:'onurlu',s:['Yatak sayımı biliyorum. Sizin sayılarınız ilgimi çekmiyor.','I know my bed count. Your other numbers do not interest me.']},
  {id:'kolgrim',n:'Kolgrim',u:['Eser tüccarları','Relic traders'],e:[1,-.5,.7,-.7],ah:'satilik',s:['Herkesin bir fiyatı var. Benimki ayıp denecek kadar uygun.','Everyone has a price. Mine is almost shamefully fair.']},
  {id:'sote',n:'Sote',u:['Kapakçılar','The Lidders'],e:[-.9,.3,-.4,1],ah:'onurlu',s:['Otuz yıldır aynı cümleyi kuruyorum. Kapatın.','For thirty years I have said the same thing. Close it.']},
  {id:'asgeir',n:'Asgeir',u:['Sur komutanı','Wall commander'],e:[.1,.2,.1,.5],ah:'hesapli',s:['Surun dışını bilirim. İçeriden gelene hazırlığım yok.','I know what is beyond the wall. I am not ready for what comes from within.']},
  {id:'arnulf',n:'Arnulf',u:['Defterdar','Treasurer'],e:[.2,-.2,1,.1],ah:'satilik',s:['Ölü defterini de ben tutuyorum. Sütunlar aynı genişlikte.','I keep the ledger of the dead too. The columns are the same width.']}];
 const BY={};UYE.forEach(u=>BY[u.id]=u);
 const YASA={
  kafes:{n:['Kafes ücreti yarıya insin','Halve the cage fee'],d:['İniş ücretin yarıya düşer. Loncanın payı azalır, öfke her gün biraz birikir.','Your descent fee is halved. The guild earns less and anger grows a little each day.'],e:[.4,.5,-.8,-.2]},
  pay5:{n:['Eser payı %5 olsun','Lower the relic share to 5%'],d:['Satışından Konsey %10 yerine %5 keser.','The Council takes 5% of your sales instead of 10%.'],e:[.8,.1,-.8,-.3]},
  pay15:{n:['Eser payı %15 olsun','Raise the relic share to 15%'],d:['Satışından %15 kesilir. Fark her gün ambara gider.','15% of your sales is taken. The difference feeds the granary every day.'],e:[-.5,.7,.5,.1]},
  kapak:{n:['Kapak geceleri insin','Lower the lid at night'],d:['Kaleye çıkan kül belirgin azalır, geceleri kuyudan kimse çıkamaz. Kazı ekiplerinin kazancı %40 düşer.','Far less ash reaches the keep and nothing climbs out at night. Dig crews earn 40% less.'],e:[-.7,.3,-.4,1]},
  karan:{n:['Barakalara karantina','Quarantine the barracks'],d:['Öksürük yarıdan yavaş yayılır. Ambar biraz çabuk boşalır, öfke birikir.','The cough spreads at less than half speed. The granary drains a little faster and anger grows.'],e:[-.2,.45,-.3,.35]},
  supur:{n:['Süpürücülere zam','Raise the sweepers’ wages'],d:['Süpürücüler iki kat çalışır, kül iner. Eser payı %13 olur.','The sweepers work double and the ash recedes. The relic share becomes 13%.'],e:[0,.6,-.4,.5]},
  derin:{n:['Derin kazı izni','Permit deep digging'],d:['Aynı anda beş ekip indirebilir, %40 fazla kazanırsın. Kül ve öfke daha hızlı artar.','You may field five crews at once and earn 40% more. Ash and anger rise faster.'],e:[1,-.4,.8,-.9]},
  murit:{n:['Müritlere toplanma yasağı','Ban gatherings of the followers'],d:['Dirilenin müritleri çoğalamaz ve kuyunun başından kaldırılır. İçlerinden bir kısmı aşağı iner.','The followers of the Returned cannot grow and are cleared from the well. Some of them go below.'],e:[.1,-.2,.1,.6]}};
 function rec(){const r=C.rec();r.ys=r.ys||{};let k=r.kon;if(!k||!YASA[k.y]){k=r.kon={y:'kafes',n:r.g+ARA,s:3,e:{},gd:0,h:(k&&k.h)||{}};k.y=gundem(r,C.x(41));}k.e=k.e||{};k.h=k.h||{};return k;}
 const huy=(id,d)=>{const k=rec();k.h[id]=kl((k.h[id]||0)+d,-5,5);};
 /* kalenin derdi hangi kararı masaya getirir */
 function agir(r){const m=r.mur||0;return{kafes:.5+(r.ofk||0)*.008,pay5:.6,pay15:.25+(r.amb<35?1.4:0),kapak:.2+(r.kul||0)*.022,karan:(r.has||0)>5?.4+r.has*.07:0,supur:.15+(r.kul||0)*.018,derin:.55-(r.kul||0)*.004,murit:m>8?.2+m*.035:0};}
 function gundem(r,x){const w=agir(r);let t=0;for(const k in w){if(C.yasa(k)||(r.kon&&r.kon.son===k)||(k==='pay5'&&C.yasa('pay15'))||(k==='pay15'&&C.yasa('pay5')))w[k]=0;t+=Math.max(0,w[k]);}let q=x()*t;for(const k in w)if(w[k]>0&&(q-=w[k])<=0)return k;return 'supur';}
 /* üyenin eğilimi: >0 evet. Kalenin hâli eksenleri ağırlaştırır */
 function egilim(id,y){const r=C.rec(),k=rec(),u=BY[id],Y=YASA[y||k.y],w=[1,1+(r.has>12?.4:0)+(r.ofk>55?.3:0)+(r.amb<25?.3:0),1,1+(r.kul>40?(r.kul-40)*.014:0)];let v=0;for(let i=0;i<4;i++)v+=u.e[i]*Y.e[i]*w[i];return v*.95+(k.e[id]||0)*1+(typeof KAPAK1103!=='undefined'?KAPAK1103.oy(y||k.y):0);}
 const KES=.28;
 const durum=v=>v>KES?1:v<-KES?-1:0;
 /* ---------- söz: kese, hatır, kanıt ---------- */
 const keseBedel=id=>Math.round(C.olcu()*(BY[id].ah==='satilik'?.28:.42));
 /* üyenin en ağır derdi bugün gözle görülür mü ve kararla aynı yöne mi bakıyor */
 function kanit(id,yon){const r=C.rec(),u=BY[id],Y=YASA[rec().y],L=[];
  const G=[[0,(P.maxFloor||1)>=20&&(r.kaz||0)>0,['Ekiplerin çıkardığı yükü masaya döktün.','You emptied what the crews hauled up onto the table.']],[1,r.has>7||r.ofk>45||r.amb<32,['Onu barakalara götürdün. Konuşmadın.','You took them to the barracks. You did not speak.']],[2,(P.maxFloor||1)>=10,['Kendi satış defterini açtın.','You opened your own ledger of sales.']],[3,r.kul>28,['Avucundaki külü masaya bıraktın. Dün geceninki.','You set a handful of ash on the table. Last night’s.']]];
  for(const[i,var_,s]of G)if(var_&&Math.abs(u.e[i])>=.3&&u.e[i]*Y.e[i]*yon>.08)L.push([Math.abs(u.e[i]*Y.e[i]),s]);L.sort((a,b)=>b[0]-a[0]);return L[0]||null;}
 function soz(id,tur,yon){const k=rec(),u=BY[id];if(!u||k.s<=0||!C.dy())return null;let d=0,s;
  if(tur==='kese'){const c=keseBedel(id);if(P.gold<c){sfx('ui_err');msg(`${T('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return null;}
   if(u.ah==='onurlu'){d=-.7*yon;huy(id,-2);s=T('Keseye bakmadı. Sana baktı. Bu daha kötüydü.','They did not look at the purse. They looked at you. That was worse.');}
   else{P.gold-=c;d=(u.ah==='satilik'?1:.6)*yon;huy(id,1);s=u.ah==='satilik'?T('Kese, cümle bitmeden cebe girmişti.','The purse was in the pocket before the sentence ended.'):T('“Bunu bir bağış sayıyorum,” dedi, ve saydı.','“I count this as a donation,” they said, and counted it.');}}
  else if(tur==='hatir'){if((k.h[id]||0)<2){sfx('ui_err');msg(T('Sana borçlu değil.','They owe you nothing.'));return null;}huy(id,-2);d=.85*yon;s=T('“Bir kez,” dedi. “Ve bir daha sormayacaksın.”','“Once,” they said. “And you will not ask again.”');}
  else if(tur==='kanit'){const q=kanit(id,yon);if(q){d=(.45+q[0]*.4)*yon;s=T(q[1][0],q[1][1]);}else{d=0;huy(id,-1);s=T('Dinledi, sonra pencereye döndü. Anlattığın onun derdi değildi.','They listened, then turned to the window. Your concern was not theirs.');}}
  else return null;
  k.s--;k.e[id]=kl((k.e[id]||0)+d,-1.6,1.6);sfx(d?'ui_ok':'ui_err');save();return{s,d};}
 /* gündemi değiştir: oylama başına bir kez, bedelli */
 const gundemBedel=()=>Math.round(C.olcu()*.4);
 function koy(y){const k=rec(),c=gundemBedel();if(!YASA[y]||k.gd||k.y===y||C.yasa(y)||P.gold<c){sfx('ui_err');if(P.gold<c)msg(`${T('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return false;}P.gold-=c;k.y=y;k.e={};k.gd=1;k.s=3;sfx('ui_ok');save();return true;}
 /* ---------- oylama ---------- */
 const ek=n=>n+({4:"'e",5:"'e",6:"'ya",7:"'ye"}[n]||"'e");
 function oyla(r,x){const k=rec(),y=k.y,L=UYE.map(u=>{const v=egilim(u.id)+(x()-.5)*KES*1.9;return[u.id,v>0?1:0];}),ev=L.filter(a=>a[1]).length,ok=ev>=4,Y=YASA[y];
  if(ok){if(y==='pay5')delete r.ys.pay15;if(y==='pay15')delete r.ys.pay5;r.ys[y]=r.g+OMUR;}
  r.oy={y,ev,L,g:r.g,ok:ok?1:0};
  C.yaz(ok?`Konsey ${ek(ev)} ${7-ev} kabul etti: ${Y.n[0].toLocaleLowerCase('tr')}. On altı gün geçerli.`:`Konsey ${ek(7-ev)} ${ev} reddetti: ${Y.n[0].toLocaleLowerCase('tr')}.`,ok?`The Council passed it ${ev} to ${7-ev}: ${Y.n[1].toLowerCase()}. In force for sixteen days.`:`The Council rejected it ${7-ev} to ${ev}: ${Y.n[1].toLowerCase()}.`,'konsey',2);
  for(const u of UYE){const h=k.h[u.id]||0;if(Math.abs(h)>0&&x()<.35)k.h[u.id]=h-Math.sign(h);}
  if(ok&&y==='murit'&&typeof TAR1078!=='undefined')TAR1078.yasak(r);
  r.kon={y:'kafes',n:r.g+ARA,s:3,e:{},gd:0,h:k.h,son:y};r.kon.y=gundem(r,x);}
 C.dgun('konsey',40,(r,g,x)=>{const k=rec();for(const y in r.ys)if(r.ys[y]===g){delete r.ys[y];C.yaz(`Karar süresi doldu: ${YASA[y].n[0].toLocaleLowerCase('tr')}.`,`A ruling has lapsed: ${YASA[y].n[1].toLowerCase()}.`,'konsey');}
  if(g>=k.n)oyla(r,x);});
 return{UYE,BY,YASA,ARA,rec,huy,egilim,durum,soz,koy,oyla,kanit,keseBedel,gundemBedel,gundem};
})();
