/* 1103a · Kapağın çatladığı gece: beş ağız, beş ayrı gece. Yıl 7'de Büyük Kapak çatladı; kalede beş kişi o geceyi anlatır, beşi de ötekini yalanlar.
   Her anlatım 1103b'de oynanır. Üçünü dinleyen, Ölü Defteri'nin Yıl 7 sayfasına birini yazabilir (1103c). Mürekkep bir kez kullanılır.
   Yazılan doğru çıkmaz; doğru sayılır. Öbür anlatanlar kendi sözlerini hatırlamaz, rivayet havuzu ayıklanır, kale o sayfaya göre yaşar:
     uyku    Konsey nöbetçiyi uyuttu     eser payı yarıya iner, öfke her gün birikir
     balyoz  İnenler balyozla kırdı      Konsey kapaktan yana döner, kaleye daha az kül iner, kazı izni zorlaşır
     harc    Harcın yarısı limana gitti  liman ambara ceza öder, kaçak yükün değeri düşer
     vali    Usta kendi kırdı            Kapakçılar dağılır, öfke diner, kül daha çok iner
     delik   Kafesçiler delik bıraktı    kafes ücreti yarıya iner, kafesçilerin öfkesi hızla birikir
   Hangisinin olduğu hiçbir yerde söylenmez. Kare başı iş yok. Kayıt P.k1103={g:{anahtar:[kanıt]},y,yg}. Kapatma: ?c1103=0; ortak oyunda durur. */
PERSIST.push('k1103');
const KAPAK1103=(()=>{
 const T2=(a,b)=>T16(a,b),C=CK1078,AK=acik710(1103)&&C.AK,S={err:null},ES=3,SIRA=['uyku','balyoz','harc','vali','delik'];
 const on=()=>AK&&C.on(),rec=()=>{const r=P.k1103&&typeof P.k1103==='object'?P.k1103:(P.k1103={});if(!r.g||typeof r.g!=='object')r.g={};if(r.y&&!SIRA.includes(r.y))r.y=null;return r;};
 /* f: saat, başındakiler, ses, taşlar, el; son ikisi sahnede bulunur (kanıt 0 ve 1) */
 const A={
 uyku:{n:'Vigdis',b:['Nöbetçi uyutuldu','The guard was drugged'],kim:['Nöbetçi, Vigdis’in babası','The guard, Vigdis’s father'],
  f:[['Beşinci çandan sonra','After the fifth bell'],['Tek nöbetçi','One guard'],['Hiç ses yok','No sound at all'],['Yerinde duruyor, ince bir çatlak','All in place, one thin crack'],['Pelerinli biri. Kesesinde mühür vardı.','Someone in a cloak. Their purse bore a seal.']],
  ac:['Babam o gece nöbetteydi. Uyudu. Ömrü boyunca bir kez uyudu, o gece. Yerinde sen olsan ne yapardın, bir düşün.','My father stood guard that night. He slept. Once in his whole life, that night. Think what you would have done in his place.'],
  red:['Babam mı? Babam nöbette hiç uyumadı. Kim söyledi sana uyuduğunu?','My father? He never slept on watch. Who told you that he did?'],
  oz:['Nöbetçiyi uyuttular. Kapak sabaha çatlaktı.','They put the guard to sleep. By morning the lid was cracked.'],
  et:['Eserden kesilen pay yarıya iner. Kale Konsey’e diş biler, öfke her gün birikir.','The cut on relics is halved. The keep resents the Council and anger grows each day.'],v:{Vigdis:25,Asger:-20,Halla:6}},
 balyoz:{n:'Hauk',b:['Balyozla kırdılar','They broke it with hammers'],kim:['Bir inen, Hauk’un babası','A delver, Hauk’s father'],
  f:[['İkinci çandan önce','Before the second bell'],['Üç muhafız, bir inen','Three guards, one delver'],['İçeriden, tık tık','From inside, tap, tap'],['Yukarı fırladı','Thrown upward'],['Balyoz son vuruşta kapağa değmedi.','The last blow never touched the lid.']],
  ac:['Kapak dökülünce ekmeğimiz kesildi. Babam bir gece balyozla gitti. Şunu bil: içeriden de vuran vardı.','When the lid was poured our bread was cut. One night my father went with a hammer. Know this: something was striking from inside too.'],
  red:['Babamın balyozu mu? Bizim evde hiç balyoz olmadı.','My father’s hammer? We never had a hammer in the house.'],
  oz:['İnenler balyozla geldi. Kapağı onlar kırdı.','The delvers came with hammers. They broke the lid.'],
  et:['Konsey kapaktan yana döner, kaleye daha az kül iner. Derin kazı izni zorlaşır, avcılar sana küser.','The Council leans toward the lid and less ash falls. Deep digging is harder to permit and the hunters turn cold.'],v:{Hauk:-25,Vali:12,Halla:12,Vigdis:6}},
 harc:{n:'Ingvar',b:['Harcı sattılar','They sold the mortar'],kim:['Bir kayıkçı, Ingvar’ın babası','A boatman, Ingvar’s father'],
  f:[['Şafak sökerken','At daybreak'],['Bir usta, iki kayıkçı','One mason, two boatmen'],['Kürek sesi','The sound of oars'],['İçeri göçtü','Fell inward'],['Eksik çuval ustanın defterinde yazılıydı.','The missing sacks were in the mason’s own book.']],
  ac:['Harcın yarısı kapağa girmedi. Babam taşıdı, kayıkla, bir kese gümüşe. Kaç çuval mı? Onu sen söyle.','Half the mortar never went into the lid. My father carried it off by boat for a purse of silver. How many sacks? You tell me.'],
  red:['Harç mı? Babam balık taşırdı. Yalnız balık.','Mortar? My father carried fish. Only fish.'],
  oz:['Harcın yarısı limana gitti. Kapak kendi ağırlığıyla çöktü.','Half the mortar went to the port. The lid fell under its own weight.'],
  et:['Liman kaleye ceza öder, ambar her gün biraz dolar. Kaçak yükün değeri dörtte bir düşer.','The port pays a fine and the granary fills a little each day. Smuggled loads lose a quarter of their worth.'],v:{Ingvar:-30,Vali:8,Agna:8}},
 vali:{n:'Halla',b:['Usta kendi kırdı','The mason broke it himself'],kim:['Vali Usta','Master Vali'],
  f:[['İki çan arasında','Between two bells'],['Bir usta, bir oğul','One mason, one son'],['Çocuk sesi, aşağıdan','A child’s voice, from below'],['Kenarlara devrildi','Tipped outward'],['Ses Erl’indi. Erl yukarıdaydı, ağzı kapalıydı.','The voice was Erl’s. Erl stood above, his mouth shut.']],
  ac:['Vali Efendi o zaman taş ustasıydı. Kapağı o döktü, çatladığı gece başındaydı. Oğlu da. Ne duyduğunu yalnız bana söyledi.','Vali was a mason then. He poured the lid and stood over it the night it cracked. So did his son. He told only me what he heard.'],
  red:['Vali Efendi’nin oğlu mu? Onun hiç oğlu olmadı ki.','Vali’s son? He never had a son.'],
  oz:['Usta aşağıdan bir ses duydu, kapağı kendi elleriyle söktü.','The mason heard a voice below and pulled the lid apart with his own hands.'],
  et:['Kapakçılar dağılır, öfke diner. Konsey derin kazıya yaklaşır, kaleye daha çok kül iner.','The Lidders scatter and anger cools. The Council warms to deep digging and more ash falls on the keep.'],v:{Halla:-30,Vali:-40,Hauk:12,Grim:6}},
 delik:{n:'Grim',b:['Ortasında delik vardı','There was a hole in the middle'],kim:['Bir çocuk','A child'],
  f:[['Akşam ezilirken','As evening fell'],['Altı çocuk','Six children'],['Taş atıldı, ses gelmedi','Stones were thrown, no sound came'],['Ortadan genişledi','Widened from the middle'],['Taş geri geldi. Eve beş çocuk döndü.','The stone came back. Five children went home.']],
  ac:['Kapak çatlamadı. Ortasında zincir deliği vardı, belki bir gün ineriz diye. Bizim çocuklar taş atardı. Ben de atardım.','The lid did not crack. It had a chain hole in the middle, in case we ever went down. The children threw stones in. So did I.'],
  red:['Delik mi? Kapak yekpareydi. Çocukken üstünde oynardık.','A hole? The lid was solid. We used to play on it as children.'],
  oz:['Kafesçiler ortada delik bıraktı. Kapak o delikten açıldı.','The cage men left a hole in the middle. The lid opened from there.'],
  et:['Kafesçiler suçlanır, iniş ücretin yarıya iner. Kafesçilerin öfkesi hızla birikir.','The cage men take the blame and your descent fee is halved. Their anger builds fast.'],v:{Grim:-30,Vali:8,Halla:8}}};
 const FAD=[['Saat','Hour'],['Başındakiler','Who was there'],['Ses','Sound'],['Taşlar','The stones'],['Gözden kaçan','What was missed']];
 const olu=n=>!!(typeof HALK721!=='undefined'&&HALK721.rec().olu.some(q=>q.n===n)),anlatan=k=>olu(A[k].n)||!HK29.by||!HK29.by[A[k].n]?'Asger':A[k].n;
 const dinle=k=>!!rec().g[k],say=()=>SIRA.filter(dinle).length,yazar=k=>on()&&!rec().y&&dinle(k)&&say()>=ES,y=()=>on()?rec().y||null:null;
 function bitti(k,ev){const r=rec(),o=r.g[k]||[];for(const e of ev)if(!o.includes(e))o.push(e);r.g[k]=o;save();return say();}
 function yaz(k){if(!yazar(k))return false;const r=rec(),v=YER1097.rec().v;r.y=k;r.yg=C.rec().g;for(const n in A[k].v)v[n]=C.kl((v[n]??15)+A[k].v[n],-100,100);
  C.yaz(`Ölü Defteri’nin Yıl 7 sayfası doldu: ${A[k].b[0].toLocaleLowerCase('tr')}. Kale böyle olduğunu hep bilirmiş.`,`The Year 7 page of the ledger is filled: ${A[k].b[1].toLowerCase()}. The keep has always known it, it seems.`,'konsey',2);save();S.degis&&S.degis();return true;}
 /* ---------- kale sayfaya göre yaşar ---------- */
 const pay=()=>y()==='uyku'?.5:1,kafes=()=>y()==='delik'?.5:1,kacak=()=>y()==='harc'?.75:1;
 const OY={balyoz:{kapak:.38,derin:-.38,supur:.1},vali:{kapak:-.42,derin:.3,murit:.12},uyku:{pay5:.3,pay15:-.3},delik:{kafes:.3},harc:{pay15:-.2}},oy=yasa=>{const k=y();return k&&OY[k][yasa]||0;};
 if(AK)C.gun('kapak1103',34,r=>{const k=P.k1103&&P.k1103.y;if(!k)return;const d=(a,v)=>{if(r[a]>=0)r[a]=C.kl(r[a]+v,0,100);};if(k==='uyku')d('ofk',1.1);else if(k==='balyoz')d('kul',-.32);else if(k==='harc')d('amb',.55);else if(k==='vali'){d('ofk',-.8);d('kul',.28);}else d('ofk',1.9);});
 /* ---------- rivayet: yazılana uymayan anlatım bir daha duyulmaz ---------- */
 const RV={uyku:['ka3','ka5'],balyoz:['ka1','ka4'],harc:['ka2','ka11','ka12'],vali:['ka6','ka7'],delik:['ka8','ka9']},izin=id=>{const k=y();return !k||id==='ka10'||RV[k].includes(id);};
 if(AK&&typeof rvFit74==='function'){const _f=rvFit74;rvFit74=function(x){if(x.e==='kapak'&&!izin(x.id))return false;return _f.apply(this,arguments);};
  const _p=rvPick74;rvPick74=function(a,b){const k=y();if(k&&a&&b&&a.h29&&b.h29&&Math.random()<.16)return{A:a,B:b,nA:a.nm28b||nm28(a),nB:b.nm28b||nm28(b),d:['A:'+T2(...A[k].oz),'B:'+T2('Ben öyle hatırlamıyorum.','That is not how I remember it.'),'A:'+T2('Defterde yazıyor.','It is in the ledger.'),'B:'+T2('O zaman ben yanlış hatırlıyorum.','Then I remember it wrong.')],sid:null,rv74:null};return _p.apply(this,arguments);};}
 if(typeof XP!=='undefined'&&XP.rv74){const _h=XP.rv74.html;XP.rv74.html=function(){const h=_h.apply(this,arguments),k=y();return k?h.replace(`<b>${RV74E.kapak[0]}</b>`,`<b>${RV74E.kapak[0]}</b> <small class="kp-d">${T2('Defterde: ','In the ledger: ')+T2(...A[k].b)}. ${T2('Öbürlerini artık kimse anlatmıyor.','No one tells the others any more.')}</small>`):h;};}
 return{AK,S,A,SIRA,FAD,ES,on,rec,olu,anlatan,dinle,say,yazar,bitti,yaz,y,pay,kafes,kacak,oy,izin,T2};
})();
