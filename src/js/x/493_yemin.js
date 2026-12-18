/* 493 · Yeminli eşsizler · birinci bölüm (ilk 50 mahzen)
 24 eşya bir becerinin nasıl oynandığını değiştirir. Her birinin bedeli var; aynı yeminin iki parçası takılınca Bağ açılır.
 Varsayılan kapalı; açmak: Ayarlar · Yeminli eşsizler (SET.yemin493=true). Kapalıyken düşmez, dönüşüm olmaz, defter sekmesi gizlenir; eşyalar çantada kalır, düz stat eşsizi gibi çalışır.
 Tasarım: "Kül Mahzeni · Yeminli Eşsizler" belgesi. Kancalar: ARCH sarmalama, ON olayları, killProj/explode/bounceProj/updateOrbits, skillInst, makeUnique, tipHTML, setHTML, DIN457.
 Kural: türetilen vuruşlar s.y493 taşır ve hiçbir yemini yeniden tetiklemez. Kalıcı nesneler tavanlı dizilerde, tek XTICK'te; yeni dinamik ışık yok. Yemin giyili değilse dinleyiciler sökülür. */
const Y493={
 on(){return SET.yemin493===true;},
 H:new Set(),B:new Set(),pb:[],any:false,bound:false,sig:'',rt:0,st0:0,sn:0,bm:{},zz:null,err:0,
 cr:[],wh:[],sw:[],bn:null,debt:0,dem:0,df:[],byp:0,dashT:0,inv:0,lb:null,storm:null,sh:0,tr:null,
 n4:0,lastK:null,stk:0,pend:null,flip:false,yarma2:0,lastSk:null,tht:0,kiy:0,rope:null,
 Y:{
  fay:{n:'Fay Yemini',i:'çiz, sonra kopar',cls:'sovalye',bag:'Kızgın Fay',bt:'Yer Yarığı\'nın lavı açık yarıklara akar. Lavlı yarık saniyede ateş hasarı verip tutuşturur; patlayınca alev sütunu çıkar.'},
  don:{n:'Dönen Çelik',i:'kasırgayı bırak, kendin dövüş',cls:'sovalye',bag:'Tel Örgü',bt:'Bir kasırganın içinden takla atarsan kasırga patlar (beceri hasarının %120\'si) ve bekleme süresi sıfırlanır.'},
  geri:{n:'Geri Çağrı',i:'fırlat, sapla, topla',cls:'sovalye',bag:'Dolaşan Demir',bt:'Geri dönen her kılıç 5 öfke verir. Altı kılıç aynı anda dönerse sonraki Yarma\'nın alanı iki katı olur.'},
  san:{n:'Kül Sancağı',i:'yeri seç, orada kal',cls:'sovalye',bag:'Sancak Nöbeti',bt:'Sancak alanındaki totem iki kat hızlı vurur ve sancakla aynı süre ayakta kalır.'},
  hes:{n:'Demir Hesap',i:'al, yaz, öde',cls:'sovalye',bag:'Kapanmış Hesap',bt:'Hesap ödendiğinde iki ya da daha çok düşman ölürse Demir Deri\'nin bekleme süresi sıfırlanır.'},
  kor:{n:'Üçlü Kor',i:'patla, bölün, yine geç',cls:'cadi',bag:'Kor Zinciri',bt:'Kıvılcım Oku duvardan geçince küçük bir Ateş Topu\'na döner; patlayınca o da bölünür.'},
  ayna:{n:'Ayna Buz',i:'dondur, sonra sektir',cls:'cadi',bag:'Kırağı Yankısı',bt:'Mutlak Sıfır\'ın vurduğu her donmuş düşman, en yakın düşmana bir Buz Mızrağı fırlatır (%50 hasar, bir kez seker).'},
  goz:{n:'Fırtına Gözü',i:'kuleyi kur, etrafında dön',cls:'cadi',bag:'Dönen Göz',bt:'Kule, her şimşek sekmesinde 0,3 sn uzar (bir kulede en çok +6 sn).'},
  gez:{n:'Gezgin Gök',i:'ışınlan, gök peşinden gelsin',cls:'cadi',bag:'Çapa Gölgesi',bt:'Düşen göktaşının tam altındaysan o an hasar almazsın ve Işınlanma\'nın bekleme süresi sıfırlanır.'},
  kis:{n:'Taşınan Kış',i:'fırtına senin şapkan',cls:'cadi',bag:'Yürüyen Ayaz',bt:'Kar Fırtınası seninleyken Buz Kalkanı\'nın bekleme süresi her donan düşmanda 1 sn kısalır.'}
 },
 /* [anahtar, yemin, parça, yuva, taban, ad, statlar, Dönüşüm, Bedel, Söz] */
 D:[
  ['fay1','fay',1,'gloves','Demir Eldiven','Skeld\'in Çatlak Örsü',{physP:20,armP:25,life:20},'Ezici Darbe\'nin yarığı 5 sn açık kalır (en çok 4). Yarığın üstündeki düşmana saniyede bir artçı vurur (beceri hasarının %25\'i).','Ezici Darbe artık savunmasız bırakmaz.','Örs kırıldı. Çatlak çalışmaya devam etti.'],
  ['fay2','fay',2,'belt','Ağır Kemer','Dikişsiz Toprak',{life:35,physFlat:6,stunP:15},'Deprem alanına değen her açık yarığı patlatır: her yarık kendi hattı boyunca Deprem hasarının %80\'ini verir ve kapanır.','Deprem\'in kendi artçı sarsıntısı yok.','Dikiş tutmadı. Hiçbiri tutmadı.'],
  ['don1','don',1,'boots','Demir Çizme','Varr\'ın Unutulmuş Kasırgası',{move:8,armP:20,physP:12},'Kasırga seninle gitmez; bastığın yerde 3 sn kendi başına döner (aynı anda en çok 2). Sen serbestsin.','Kasırga hasarı %30 az.','Kılıç döndü. Sahibi çoktan gitmişti.'],
  ['don2','don',2,'helm','Demir Miğfer','Girdap Tolgası',{life:25,armP:20,aspd:6},'Bırakılmış kasırga 4 m\'deki düşmanları içine çeker. İki kasırga 5 m\'den yakınsa aralarına kor ipi gerilir; ipten geçen düşman kesilir.','Kasırga\'nın bekleme süresi +2 sn.','Rüzgârın ortası sessizdir. Kenarı değil.'],
  ['geri1','geri',1,'gloves','Demir Eldiven','Asla\'nın Dönüş Kancası',{physP:18,aspd:8,crit:1},'Kılıç Fırlatma\'nın kılıcı çarptığı yere saplanır (en çok 6, 8 sn). Yarma kullanınca saplı kılıçların hepsi sana uçar; dönüş yolundaki her düşmanı keser (%60).','Kılıç Fırlatma artık tutuşturmaz.','Gitmeyi öğrettim. Dönmeyi de.'],
  ['geri2','geri',2,'amulet','Diş Kolye','Sapın Çağrısı',{physP:16,life:20,move:5},'Kalkan Hücumu düşman yerine en yakın saplı kılıca atılır; vardığında kılıç patlar, çevresi 1,5 sn sersemler.','Kalkan Hücumu\'nun kendi sersemletmesi yok.','Demir demiri bulur.'],
  ['san1','san',1,'armor','Zincir Zırh','Ivor\'un Yırtık Sancağı',{life:40,armP:30,fireRes:12},'Savaş Narası yere 12 sn\'lik bir sancak diker. Sancağın 5 m içinde öfke saniyede 6 dolar, Nara\'nın etkisi sürer; dışına çıkınca biter.','Nara artık sersemletmez; sancaktan uzakta Nara etkisi yok.','Bayrak düşmedi. Taşıyanlar düştü.'],
  ['san2','san',2,'ring','Demir Yüzük','Sabırlı Totem',{physFlat:5,life:18,regen:3},'Savaş Totemi\'nin her vuruşu 4 öfke verir. Öfke doluyken totemin vuruşuyla birlikte Kül Kıyameti iner (bedelsiz, 8 sn\'de bir).','Totem süresi yarıya iner.','Ağaç da öfkelenir. Yavaş.'],
  ['hes1','hes',1,'helm','Demir Miğfer','Sverr\'in Borç Defteri',{life:30,armP:25,allRes:6},'Demir Deri açıkken gelen hasar hesaba yazılır. Süre bitince ya da Kalkan Hücumu\'nda hesabın %150\'si önündeki hatta tek darbe olarak ödenir (en çok canının 3 katı, boslarda %60).','Demir Deri anında can vermez.','Her darbe not edildi.'],
  ['hes2','hes',2,'boots','Demir Çizme','Gecikmiş Ceza',{move:6,life:20,armP:15},'Kalkan Hücumu sırasında ve sonraki 1 sn\'de aldığın hasar 3 sn ertelenir. Erteleme bitmeden bir elit öldürürsen ertelenen hasarın yarısı silinir.','Kalkan Hücumu\'nun menzili %30 kısa.','Ödeme günü gelir. Bugün değil.'],
  ['kor1','kor',1,'ring','Yakut Yüzük','Bölünen Söz',{fireP:20,spellP:12,mana:15},'Ateş Topu patlayınca 3 küçük topa bölünür (her biri %40 hasar, 120 derecelik yelpaze, ileri doğru). Küçük toplar bir daha bölünmez.','Ateş Topu ek mermi almaz.','Bir kez söyledi. Üç kez duyuldu.'],
  ['kor2','kor',2,'gloves','İpek Eldiven','Ocak Perdesi',{fireP:15,cspd:8,es:25},'Alev Duvarı\'ndan geçen her mermi ateşe döner ve %40 büyür. Ateş Topu duvardan geçerken bir kez daha bölünme hakkı kazanır.','Alev Duvarı\'nın kendi hasarı %50 az.','Ateşe bakan, ateş olur.'],
  ['ayna1','ayna',1,'ring','Safir Yüzük','Gisla\'nın Kırık Aynası',{coldP:20,spellP:10,mana:15},'Buz Mızrağı donmuş düşmana çarpınca en yakın başka bir düşmana seker; her sekme %25 daha çok vurur (en çok 5 sekme). Donmamış hedefte sekme yok.','Buz Mızrağı artık delmez.','Kendi yüzünü gördü. Beş kez.'],
  ['ayna2','ayna',2,'helm','Rahip Kukuletası','Çöken Kış',{coldP:15,es:30,freezeP:20},'Buz Halkası dışa değil içe çöker: 5 m içindeki düşmanları merkeze çeker ve dondurur.','Alan %25 küçük, ilk dalganın hasarı yarım.','Kış gelmez. Kış toplanır.'],
  ['goz1','goz',1,'amulet','Ay Taşı Kolye','Ulfa\'nın Paratoneri',{lightP:20,spellP:12,mana:15},'Yörünge Küreleri senin yerine en yakın Fırtına Kulesi\'nin etrafında döner; her kule +2 küre taşır. Kule ayakta kaldıkça küreler sönmez.','Kule yokken küre süresi yarıya iner.','Yıldırım en yüksek yeri sever. Onu yüksek yere koydu.'],
  ['goz2','goz',2,'gloves','İpek Eldiven','Bakır Dil',{lightP:18,cspd:8,shock:10},'Zincir Şimşek kürelerden ve kulelerden de seker. Seken şimşek küreyi patlatır (alan hasarı) ve o sekmeyi saymaz.','Zincir Şimşek\'in vuruşu %30 az.','Bakır yalan söylemez. Yalnız taşır.'],
  ['gez1','gez',1,'boots','Keçe Pabuç','Rand\'ın Yanık İzleri',{move:10,fireP:12,es:20},'Işınlanma\'nın çıkış noktasına küçük bir göktaşı düşer (Göktaşı hasarının %35\'i). Her ışınlanma Göktaşı\'nın bekleme süresinden 1 sn düşer.','Işınlanma\'nın buz patlaması yok.','Nereye gittiyse yangın oradan başladı.'],
  ['gez2','gez',2,'amulet','Kehribar Kolye','Yıldız Çapası',{fireP:18,spellP:10,life:15},'Göktaşı hedefe değil, son ışınlandığın noktaya iki kez düşer (ikincisi %60, 0,6 sn sonra).','Göktaşı artık nişan almaz.','Gök onu kaybetmez.'],
  ['kis1','kis',1,'helm','Rahip Kukuletası','Göçmen Bulut',{coldP:15,es:30,manaRegen:3},'Kar Fırtınası başının üstünde seni izler; süresi 2 kat, alanı %30 küçük.','Uzağa atılamaz; ışınlanınca dağılır.','Bulut ona baktı ve onunla gitti.'],
  ['kis2','kis',2,'armor','Yırtık Cübbe','Kırağı Kabuk',{es:45,coldRes:15,life:15},'Buz Kalkanı kırılınca emdiği hasar fırtınaya geçer: Kar Fırtınası 3 sn %50 yoğun yağar; fırtına yoksa küçük bir tane doğar.','Buz Kalkanı %30 az hasar emer.','Kırılan kabuk, karı besler.'],
  ['soz','',0,'ring','Kemik Yüzük','Dördüncü Söz',{crit:1,aspd:5,life:12},'Her 4. temel saldırı, 2. yuvadaki beceriyi bedelsiz ve %60 güçle kendiliğinden çalıştırır (bekleme süresini tetiklemez).','Temel saldırı %20 yavaş.','Üç kez sustu. Dördüncüde konuştu.'],
  ['yuru','',0,'boots','Yol Çizmesi','Kül Yürüyüşü',{move:8,eva:25,life:12},'Takla, son kullandığın becerinin elementinde 3 sn\'lik bir iz bırakır: ateş yakar, buz yavaşlatır, şimşek sıçrar, fiziksel kanatır.','Takla mesafesi %20 kısa.','Ayak izleri hâlâ sıcak.'],
  ['catal','',0,'amulet','Yeşim Kolye','Çatal Dil',{spellP:10,physP:10,allRes:6},'Aynı beceriyi art arda ikinci kez kullanınca karşı elemente döner: ateş buza, buz ateşe, şimşek fiziksele, fiziksel şimşeğe. Element değişen vuruş %20 fazla.','Üçüncü art arda kullanım yeniden ilk elemente döner ve bonus almaz.','İki dili vardı. İkisi de doğruyu söyledi.'],
  ['kapi','',0,'amulet','Ay Taşı Kolye','Vorh\'un Kapısı',{spellP:12,physP:12,life:25,cdr:4},'4. yuvadaki beceri bir kapı açar: beceri normal çalışır, 1 sn sonra en uzak görünür düşmanın arkasında aynı beceri %70 güçle bir kez daha açılır.','O yuvanın bekleme süresi %50 uzar.','Ben kapıyı tutuyordum. Şimdi sen tut.']
 ],
 def:{},
 sk(){const S=P.yem493||(P.yem493={});S.seen=S.seen||[];S.pg=S.pg||[null,null,null];return S;},
 has(k){return this.H.has(k);},
 bond(y){return this.B.has(y);},
 sub(s,m,x){const n=Object.assign({},s,{pk:{},y493:1},x||{});for(const el of ELS)n.pk[el]=(s.pk&&s.pk[el]||0)*m;return n;},
 seal(x,z){ringFx(x,z,0x40e0d0,.2,LOW?.6:1.1,.25,.22,.5);this.snd('zap');},
 snd(k){if(T-this.st0>1){this.st0=T;this.sn=0;}if(this.sn++<6)sfx(k);},
 bm2(y){if(T-(this.bm[y]||-9)<4)return;this.bm[y]=T;try{dmgNum(P.x,P.z,'Bağ: '+this.Y[y].bag,'light',false,1.4);}catch(_){}},
 lineHit(x,z,fx,fz,len,w,s,m){let k=0;for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-x,dz=e.z-z,al=dx*fx+dz*fz,pe=Math.abs(dx*fz-dz*fx);
  if(al>-.5&&al<len+e.r&&pe<w/2+e.r){dealHit(e,s,e.boss&&s.y493b?m*.6:m,{fx:x,fz:z,kb:1.5,noLuck:true});if(e.dead)k++;}}return k;},
 segHit(x0,z0,x1,z1,w,s,m){const L=Math.hypot(x1-x0,z1-z0)||1;return this.lineHit(x0,z0,(x1-x0)/L,(z1-z0)/L,L,w,s,m);},
 segD(px,pz,c){const al=clamp((px-c.x)*c.fx+(pz-c.z)*c.fz,0,c.len);return Math.hypot(c.x+c.fx*al-px,c.z+c.fz*al-pz);},
 rm(m){if(!m)return;if(m.parent)m.parent.remove(m);m.traverse(o=>o.material&&o.material.dispose&&o.material.dispose());},
 clear(){for(const w of this.wh)this.rm(w.m);for(const s of this.sw)this.rm(s.m);if(this.bn)this.rm(this.bn.m);this.rm(this.rope);
  this.cr.length=0;this.wh.length=0;this.sw.length=0;this.df.length=0;this.bn=null;this.storm=null;this.tr=null;this.lb=null;this.rope=null;this.debt=0;this.dem=0;this.sh=0;},
 refresh(){let s='';if(this.on()&&P.eq)for(const sl of EQS){const it=P.eq[sl];if(it&&!it.unid&&this.def[it.uid])s+=it.uid+',';}
  if(s===this.sig)return;this.sig=s;this.H.clear();for(const id of s.split(','))if(id)this.H.add(id.slice(5));
  const was=new Set(this.B);this.B.clear();for(const y in this.Y){const d=this.D.filter(r=>r[1]===y);if(d.every(r=>this.H.has(r[0])))this.B.add(y);}
  for(const y of this.B)if(!was.has(y))this.pb.push(y);this.any=this.H.size>0;this.bind(this.any);}
};
for(const r of Y493.D){const[k,y,pc,slot,base,name,mods,don,bed,fl]=r,id='y493_'+k;Y493.def[id]={k,y,pc,slot,base,name,don,bed,fl,cls:y?Y493.Y[y].cls:''};
 BUNI.push({id,slot,base,name,boss:-1,mods:Object.assign({},mods),fl,fx:'yem493'});}
PERSIST.push('yem493');

/* ---------- düşme ---------- */
Y493.drops=function(){return this.on()&&Z&&Z.kind!=='town'&&(Z.act||0)===0&&(Z.floor||0)>=1&&(Z.floor||0)<=FLOORS_PER_ACT;};
Y493.roll=function(slot){const f=Z.floor||1,S=this.sk(),got=new Set(S.seen),mine=r=>!r[1]||this.Y[r[1]].cls===P.cls;
 let pool=this.D.filter(r=>r[0]!=='kapi'&&(f>15||r[2]!==2)),ch=f<=15?.35:f<=35?.33:.4;
 const ownExists=this.D.some(r=>r[1]&&mine(r)),ownHad=S.seen.some(id=>{const d=this.def[id];return d&&d.cls===P.cls;});
 if(ownExists&&!ownHad&&f>=7){ch=1;pool=pool.filter(r=>r[2]===1&&r[1]&&mine(r));}
 if(!chance(ch))return null;if(slot)pool=pool.filter(r=>r[3]===slot);if(!pool.length)return null;
 if(chance(.85)){const p2=pool.filter(mine);if(p2.length)pool=p2;}
 const w=pool.map(r=>{let v=1;const id='y493_'+r[0];if(S.mk&&S.mk===r[1]&&!got.has(id))v*=3;if(f>35&&r[2]===2&&this.D.some(q=>q[1]===r[1]&&q[2]===1&&got.has('y493_'+q[0])))v*=2;return v;});
 let t=Math.random()*w.reduce((a,b)=>a+b,0);for(let i=0;i<pool.length;i++){t-=w[i];if(t<=0)return'y493_'+pool[i][0];}return'y493_'+pool[pool.length-1][0];};
Y493.note=function(it){if(!it||!this.def[it.uid])return it;it.yem493=1;const S=this.sk();if(!S.seen.includes(it.uid))S.seen.push(it.uid);return it;};
{const _mu=makeUnique;Y493.mu=_mu;makeUnique=function(il,slot,forceId){if(forceId)return Y493.note(_mu.apply(this,arguments));
 let id=null;try{if(Y493.drops())id=Y493.roll(slot);}catch(_){id=null;}if(!id)return _mu.apply(this,arguments);return Y493.note(_mu.call(this,il,null,id));};}
{const _di=dropItem;dropItem=function(it,x,z){const r=_di.apply(this,arguments);try{if(it&&it.yem493&&Y493.on())ringFx(x,z,0x40e0d0,.3,.9,.9,.22,.6);}catch(_){}return r;};}

/* ---------- ipucu ---------- */
{const _tp=tipHTML;tipHTML=function(it){let h=_tp.apply(this,arguments);try{const d=it&&it.kind==='gear'&&!it.unid&&Y493.def[it.uid];if(!d)return h;
 const Yy=d.y?Y493.Y[d.y]:null,act=d.y&&Y493.bond(d.y);
 h+=`<div style="margin-top:6px;padding:6px 8px;border:1px solid #40e0d055;border-radius:6px"><div style="color:#40e0d0;font-size:11px;letter-spacing:.08em">${T16('YEMİN','OATH')} · ${esc(Yy?Yy.n:T16('Tek parça','Single piece'))}${d.pc?` · ${d.pc}/2`:''}</div>`
  +`<div style="color:#B89B6A;margin-top:3px"><b>${T16('Dönüşüm','Change')}:</b> ${esc(d.don)}</div><div style="color:#8a8178;margin-top:3px"><b>${T16('Bedel','Price')}:</b> ${esc(d.bed)}</div>`
  +(Yy?`<div style="color:${act?'#40e0d0':'#6b6b6b'};margin-top:3px"><b>${T16('Bağ','Bond')} · ${esc(Yy.bag)}:</b> ${esc(Yy.bt)}</div>`:'')
  +(Y493.on()?'':`<div style="color:#8a8178;margin-top:3px">${T16('Yeminler kapalı (Ayarlar).','Oaths are off (Settings).')}</div>`)+`</div>`;}catch(_){}return h;};}

/* ---------- ayar ---------- */
{const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);
 return h+`<div class="li"><span>${T16('Yeminli eşsizler','Oath uniques')}</span><button class="btn sm" data-yem493="1">${SET.yemin493===true?T16('Açık','On'):T16('Kapalı','Off')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-yem493]');if(!b)return;SET.yemin493=SET.yemin493!==true;try{saveSet();}catch(_){}
 b.textContent=SET.yemin493===true?T16('Açık','On'):T16('Kapalı','Off');Y493.sig='-';try{Y493.refresh();if(!Y493.on())Y493.clear();}catch(_){}});

/* ---------- ARCH dönüşümleri ---------- */
Y493.wrapA=function(k,f){const o=ARCH[k];if(!o)return;const call=(s,t)=>o.call(ARCH,s,t);
 ARCH[k]=function(s,t){if(!Y493.any||!s||s.y493||!s.key)return o.call(ARCH,s,t);return f(call,s,t);};};
Y493.wrapA('line',(o,s,t)=>{if(s.key!=='s_ezici'||!Y493.has('fay1'))return o(s,t);
 const r=o(Object.assign({},s,{vuln:0}),t);const[fx,fz]=fwd(),a=Math.sqrt(s.area);
 Y493.cr.push({x:P.x,z:P.z,fx,fz,len:s.p.len*a,w:s.p.w*a*.6,t:5,tick:1,s:Y493.sub(s,.25),lava:0,ls:null});if(Y493.cr.length>4)Y493.cr.shift();Y493.seal(P.x,P.z);return r;});
Y493.quake=function(s,x,z,R0){if(this.zz!==Z)return;const sb=this.sub(s,.8);let n=0;
 for(let i=this.cr.length-1;i>=0;i--){const c=this.cr[i];if(this.segD(x,z,c)>R0+.5)continue;this.lineHit(c.x,c.z,c.fx,c.fz,c.len,c.w*1.4,sb,1);
  const lava=c.lava>T;for(let k=.6;k<c.len;k+=1.3){elBurst(c.x+c.fx*k,.3,c.z+c.fz*k,'phys',.9);if(lava&&!LOW)fireBurst(c.x+c.fx*k,.4,c.z+c.fz*k,.9);}
  if(lava&&c.ls)this.lineHit(c.x,c.z,c.fx,c.fz,c.len,c.w*1.4,c.ls,1.3);this.cr.splice(i,1);n++;}
 if(n){shake(.35);this.snd('slam');this.seal(x,z);}};
Y493.anchor=function(s,pt){if(!this.bond('gez'))return;const R0=(s.p.r||2)*Math.sqrt(s.area||1);
 after(Math.max(0,(s.p.delay||1)-.05),()=>{if(this.zz!==Z||P.dead)return;if(dist(P.x,P.z,pt.x,pt.z)<R0){this.inv=T+.35;P.cds.c_isin=0;this.bm2('gez');this.seal(P.x,P.z);}});};
Y493.wrapA('ground',(o,s,t)=>{
 if(s.key==='s_deprem'&&Y493.has('fay2')){const r=o(Object.assign({},s,{p:Object.assign({},s.p,{after:0})}),t);const x=P.x,z=P.z,R0=s.p.r*Math.sqrt(s.area);after(s.p.delay||.5,()=>Y493.quake(s,x,z,R0));return r;}
 if(s.key==='c_goktasi'&&Y493.has('gez2')){const pt=Y493.lb?{x:Y493.lb.x,z:Y493.lb.z}:{x:P.x,z:P.z};const r=o(s,pt);Y493.anchor(s,pt);Y493.seal(pt.x,pt.z);
  after(.6,()=>{if(P.dead||Y493.zz!==Z)return;const s2=Y493.sub(s,.6);ARCH.ground(s2,pt);Y493.anchor(s2,pt);});return r;}
 if(s.key==='c_goktasi'&&Y493.bond('gez')){const[x,z]=tpos(t,6);const r=o(s,t);Y493.anchor(s,{x,z});return r;}
 return o(s,t);});
Y493.wrapA('wall',(o,s,t)=>{
 if(s.key==='c_alevduvar'&&Y493.has('kor2'))return o(Y493.sub(s,.5),t);
 if(s.key==='s_yeryarigi'&&Y493.bond('fay')&&Y493.cr.length){const r=o(s,t);const ls=Y493.sub(s,.6);
  for(const c of Y493.cr){if(c.lava>T)continue;c.lava=T+3;c.ls=ls;let n=0;for(let k=.5;k<c.len&&n<5;k+=1.1,n++)hazard({x:c.x+c.fx*k,z:c.z+c.fz*k,r:.6,t:3,s:ls,mult:1,own:'p',kind:'fire'});}
  Y493.bm2('fay');return r;}
 return o(s,t);});
Y493.addWhirl=function(x,z,s,r,t){const m=new THREE.Mesh(FXG.ring,fadeMat(ELFX[s.sk.el]||0xffd0a0,.4));m.rotation.x=-Math.PI/2;m.position.set(x,.7,z);m.scale.setScalar(r);Z.group.add(m);
 this.wh.push({x,z,r,s,t,max:t,tick:0,m,b:0});if(this.wh.length>2)this.rm(this.wh.shift().m);};
Y493.wrapA('whirl',(o,s,t)=>{if(s.key!=='s_kasirga'||!Y493.has('don1'))return o(s,t);
 Y493.addWhirl(P.x,P.z,Y493.sub(s,.7),s.p.r*Math.sqrt(s.area),3);sfx('swing');Y493.seal(P.x,P.z);
 if(Y493.has('don2')){P.cds[s.key]=(P.cds[s.key]||0)+2;P.cdMax[s.key]=Math.max(P.cdMax[s.key]||0,P.cds[s.key]);}});
Y493.wrapA('proj',(o,s,t)=>{const k=s.key;
 if(k==='c_atestopu'&&Y493.has('kor1')&&s.proj>1)return o(Object.assign({},s,{proj:1}),t);
 if(k==='s_kilic'&&Y493.has('geri1'))return o(Object.assign({},s,{ign:0,pierce:0,y493P:'k'}),t);
 if(k==='c_buzmizrak'&&Y493.has('ayna1'))return o(Object.assign({},s,{pierce:0,bounce:5,y493P:'i'}),t);
 return o(s,t);});
Y493.near=function(){let b=null,bd=12;for(const w of this.sw){if(w.ret!=null)continue;const d=dist(w.x,w.z,P.x,P.z);if(d<bd){bd=d;b=w;}}return b;};
Y493.boom=function(w){if(this.zz!==Z||w.ret!=null)return;const i=this.sw.indexOf(w);if(i<0)return;this.sw.splice(i,1);this.rm(w.m);
 circleAt(w.x,w.z,this.sub(skillInst('s_kilic'),1),2.2,1);for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,w.x,w.z)<2.4+e.r)e.ail.stunned=Math.max(e.ail.stunned||0,e.boss?.5:1.5);this.snd('shatter');};
Y493.pay=function(){const d=Math.min(this.debt*1.5,ST.maxHp*3);this.debt=0;this.dem=0;if(!(d>0)||!Z||Z.kind==='town')return;
 const s=skillInst('s_demir');s.pk={phys:d,fire:0,cold:0,light:0};s.y493=1;s.y493b=1;const[fx,fz]=fwd();const k=this.lineHit(P.x,P.z,fx,fz,8,2.4,s,1);
 for(let i=1;i<8;i+=1.4)elBurst(P.x+fx*i,.3,P.z+fz*i,'phys',.8);shake(.4);this.snd('slam');this.seal(P.x,P.z);if(k>=2&&this.bond('hes')){P.cds.s_demir=0;this.bm2('hes');}};
Y493.wrapA('dash',(o,s,t)=>{
 if(s.key==='s_kalkan'){let s2=s,p=s.p,sw=null;if(Y493.has('hes1')&&Y493.debt>0)Y493.pay();
  if(Y493.has('geri2')){s2=Object.assign({},s2,{stun:0});sw=Y493.near();if(sw){const d=dist(P.x,P.z,sw.x,sw.z);P.face=Math.atan2(sw.x-P.x,sw.z-P.z);p=Object.assign({},p,{dist:Math.max(1,d-.4)});after(.26,()=>Y493.boom(sw));Y493.seal(P.x,P.z);}}
  if(Y493.has('hes2')){if(!sw)p=Object.assign({},p,{dist:p.dist*.7});Y493.dashT=T+.24+1;}
  if(p!==s.p)s2=Object.assign({},s2,{p});return o(s2,t);}
 if(s.key==='c_isin'&&s.p&&s.p.blink){let r;
  if(Y493.has('gez1')){const p=s.p;let[x,z]=tpos(t,p.dist);const d=dist(P.x,P.z,x,z);if(d>p.dist){x=P.x+(x-P.x)/d*p.dist;z=P.z+(z-P.z)/d*p.dist;}if(blocked(x,z,.3))return;
   const x0=P.x,z0=P.z;sparks(x0,1,z0,C_ICE,qn(12),4,.5,.12,0);P.x=x;P.z=z;sfx('tele');try{ADIM332.draw(s,x0,z0,x,z);}catch(_){}
   const ms=Y493.sub(skillInst('c_goktasi'),.35);ms.p=Object.assign({},ms.p,{r:1.6,delay:.45,haz:0});ARCH.ground(ms,{x,z});Y493.anchor(ms,{x,z});
   P.cds.c_goktasi=Math.max(0,(P.cds.c_goktasi||0)-1);Y493.seal(x,z);}
  else r=o(s,t);
  Y493.lb={x:P.x,z:P.z};if(Y493.storm&&Y493.storm.fol)Y493.storm.t=0;return r;}
 return o(s,t);});
Y493.wrapA('circle',(o,s,t)=>{
 if(s.key==='c_buzhalka'&&Y493.has('ayna2')){for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<5+e.r&&d>.7){const m=Math.min(d-.6,e.boss?.8:d);moveEnt(e,(P.x-e.x)/d*m,(P.z-e.z)/d*m,e.r);e.ail.frz=(e.ail.frz||0)+1.2;}}
  Y493.seal(P.x,P.z);return o(Y493.sub(s,.5,{area:s.area*.5625}),t);}
 if(s.key==='c_sifir'&&Y493.bond('ayna')){const r=o(s,t),R0=s.p.r*Math.sqrt(s.area);after(firstSkillImpact07(s)+.03,()=>{if(Y493.zz!==Z)return;let n=0;const ks=Y493.sub(skillInst('c_buzmizrak'),.5);
   for(const e of Z.enemies){if(n>=6)break;if(e.dead||!(e.ail&&e.ail.frozen>0)||dist(e.x,e.z,P.x,P.z)>R0+e.r)continue;let tg=null,bd=9;for(const q of Z.enemies){if(q===e||q.dead)continue;const dd=dist(q.x,q.z,e.x,e.z);if(dd<bd){bd=dd;tg=q;}}if(!tg)continue;n++;
    spawnProj({kind:'ice',x:e.x,z:e.z,y:1,ang:Math.atan2(tg.x-e.x,tg.z-e.z),spd:20,life:.7,own:'p',s:ks,r:.26,pierce:0,bounce:1,hit:new Set([e])});}
   if(n)Y493.bm2('ayna');});return r;}
 return o(s,t);});
Y493.burst=function(ob,x,z){circleAt(x,z,this.sub(ob.s,1.2),1.6,1);const m=ob.meshes&&ob.meshes.pop();this.rm(m);ob.n=ob.meshes?ob.meshes.length:0;if(!ob.n)ob.t=0;};
Y493.wrapA('chain',(o,s,t)=>{if(s.key!=='c_zincir'||!Y493.has('goz2'))return o(s,t);const s2=Object.assign({},s,{pk:{}});for(const el of ELS)s2.pk[el]=(s.pk[el]||0)*.7;const r=o(s2,t);
 const an=[];for(const a of Z.allies)if(an.length<3&&a.kind==='totem'&&a.tk==='chain'&&a.t>0&&dist(a.x,a.z,P.x,P.z)<12)an.push({a,x:a.x,z:a.z});
 for(const ob of P.orbits)if(an.length<3&&ob.meshes&&ob.meshes.length&&ob.s&&ob.s.key==='c_yorunge'){const m=ob.meshes[0];an.push({ob,x:m.position.x,z:m.position.z});}
 an.forEach((q,i)=>after(.1+i*.08,()=>{if(Y493.zz!==Z)return;chainFrom(q.x,q.z,1.4,Y493.sub(s,.7),new Set(),true);if(q.ob)Y493.burst(q.ob,q.x,q.z);
  if(q.a&&Y493.bond('goz')){const add=Math.min(.3*(s.chains||3),6-(q.a.y493t||0));if(add>0){q.a.t+=add;q.a.y493t=(q.a.y493t||0)+add;Y493.bm2('goz');}}}));
 if(an.length)Y493.seal(P.x,P.z);return r;});
Y493.wrapA('orbit',(o,s,t)=>{if(s.key!=='c_yorunge'||!Y493.has('goz1'))return o(s,t);const r=o(s,t);const ob=P.orbits[P.orbits.length-1];if(!ob)return r;
 let tw=null,bd=1e9,n=0;for(const a of Z.allies)if(a.kind==='totem'&&a.tk==='chain'&&a.t>0){n++;const d=dist(a.x,a.z,P.x,P.z);if(d<bd){bd=d;tw=a;}}
 if(tw){ob.tw=tw;ob.n+=2*Math.min(n,2);ob.r=Math.max(ob.r,2);Y493.seal(tw.x,tw.z);}else ob.t*=.5;return r;});
Y493.wrapA('totem',(o,s,t)=>{if(s.key==='s_totem'&&Y493.has('san2'))return o(Object.assign({},s,{dur:s.dur*.5}),t);return o(s,t);});
Y493.wrapA('rain',(o,s,t)=>{if(s.key!=='c_kar'||!Y493.has('kis1'))return o(s,t);const p=s.p,D=p.dur*s.dur*2;
 Y493.storm={s,fol:1,t:D,rate:Math.round(p.n*2)/D,r:p.r*Math.sqrt(s.area*.49),sr:p.sr,vis:p.vis||'ice',acc:0,dense:0};ringFx(P.x,P.z,ELFX.cold,.3,Y493.storm.r,.5,.22,.5);Y493.seal(P.x,P.z);});
Y493.plantBanner=function(){if(this.bn)this.rm(this.bn.m);const g=new THREE.Group();mesh(RG.box,new THREE.MeshBasicMaterial({color:0x2a1d12}),g,0,1.2,0,.07,2.4,.07);
 mesh(RG.box,new THREE.MeshBasicMaterial({color:0x7a2414}),g,.28,1.95,0,.52,.7,.03);g.position.set(P.x,0,P.z);Z.group.add(g);this.bn={x:P.x,z:P.z,t:12,r:5,m:g};
 ringFx(P.x,P.z,0xB89B6A,.4,5,.6,.22,.45);this.seal(P.x,P.z);};
Y493.wrapA('buff',(o,s,t)=>{const k=s.p&&s.p.key;
 if(k==='nara'&&Y493.has('san1')){const L=[];for(const e of Z.enemies)if(!e.dead)L.push(e,e.ail.stunB);const r=o(s,t);for(let i=0;i<L.length;i+=2)L[i].ail.stunB=L[i+1];Y493.plantBanner();return r;}
 if(k==='demir'&&Y493.has('hes1')){const hp=P.hp;const r=o(s,t);P.hp=Math.min(P.hp,hp);Y493.dem=1;Y493.seal(P.x,P.z);return r;}
 if(k==='buzk'&&Y493.has('kis2')){const r=o(s,t);P.shield*=.7;Y493.sh=1;return r;}
 return o(s,t);});

/* ---------- mermi kancaları ---------- */
Y493.plant=function(x,z){if(!Z||Z.kind==='town')return;const m=prjMesh('sword');m.position.set(x,.5,z);m.rotation.z=.22;Z.group.add(m);
 this.sw.push({x,z,t:8,m,ret:null,sx:x,sz:z});if(this.sw.length>6)this.rm(this.sw.shift().m);};
{const _kp=killProj;killProj=function(i){try{const p=PROJ[i];if(p&&p.s&&p.s.y493P==='k'&&Y493.on())Y493.plant(p.x,p.z);}catch(_){}return _kp.apply(this,arguments);};}
{const _bp=bounceProj;bounceProj=function(p,from){if(p&&p.s&&p.s.y493P==='i'){if(!(from&&from.y493f===T)){p.bounce=0;p.life=0;return;}p.mult=(p.mult||1)*1.25;Y493.seal(p.x,p.z);}return _bp.apply(this,arguments);};}
Y493.split=function(p,g){let n=0;for(const q of PROJ)if(q.y493g)n++;if(n>24)return;
 for(let k=-1;k<=1;k++){const c=spawnProj({kind:'fireball',x:p.x,z:p.z,y:1,ang:(p.ang||0)+k*1.047,spd:12,life:.42,own:'p',s:p.s,r:.22,pierce:0,bounce:0,expl:1.05,mult:(p.mult||1)*.4,y493g:g});if(c&&c.m)c.m.scale.setScalar(.7);}
 this.seal(p.x,p.z);};
{const _ex=explode;explode=function(p,direct){const r=_ex.apply(this,arguments);try{if(Y493.any&&p&&p.own==='p'&&p.s&&Y493.has('kor1')&&(p.y493fb||(p.kind==='fireball'&&p.s.key==='c_atestopu'&&!p.s.y493))){
 const g=p.y493g||0;if(g===0||(g===1&&p.y493w&&Y493.has('kor2')))Y493.split(p,g+1);}}catch(_){}return r;};}
Y493.fireS=function(s){const n=Object.assign({},s,{pk:{phys:0,fire:0,cold:0,light:0},sk:Object.assign({},s.sk,{el:'fire'})});for(const el of ELS)n.pk.fire+=s.pk[el]||0;return n;};
Y493.pass=function(p){p.y493w=1;if(this.has('kor2')){if(p.s.sk.el!=='fire')p.s=this.fireS(p.s);p.mult=(p.mult||1)*1.4;if(p.m)p.m.scale.multiplyScalar(1.4);if(!LOW)flashFx(p.x,1,p.z,0xff8030,.5,.15);}
 if(this.bond('kor')&&p.s.key==='c_kivilcim'&&!p.y493fb){p.y493fb=1;p.expl=1.1;this.bm2('kor');}};
{const _uo=updateOrbits;updateOrbits=function(dt){let mine=null;for(let i=P.orbits.length-1;i>=0;i--)if(P.orbits[i].tw){(mine||(mine=[])).push(P.orbits[i]);P.orbits.splice(i,1);}
 const r=_uo.apply(this,arguments);if(mine){for(const o of mine)P.orbits.push(o);try{Y493.orbT(dt,mine);}catch(_){}}return r;};}
Y493.orbT=function(dt,L){for(const o of L){const tw=o.tw;if(!(tw&&tw.t>0&&Z.allies.includes(tw))){o.tw=null;o.t=Math.min(o.t,2);continue;}
 if(!o.meshes){o.meshes=[];for(let k=0;k<o.n;k++){const m=(typeof ORBIT333!=='undefined'&&ORBIT333.mesh(o))||prjMesh('bolt');scene.add(m);o.meshes.push(m);}}
 o.ang+=dt*3.2;const n=o.meshes.length;o.meshes.forEach((m,k)=>{const a=o.ang+k/n*6.283,x=tw.x+Math.sin(a)*o.r,z=tw.z+Math.cos(a)*o.r;m.position.set(x,1.3,z);
  for(const e of Z.enemies){if(e.dead)continue;if(dist(e.x,e.z,x,z)<e.r+.35){const c=o.cd.get(e)||0;if(T-c>.35){o.cd.set(e,T);dealHit(e,o.s,1,{fx:tw.x,fz:tw.z,kb:1.5,noLuck:chance(.7)});}}}});}};

/* ---------- beceri örneği: Çatal Dil, Dolaşan Demir ---------- */
Y493.MAP={fire:'cold',cold:'fire',light:'phys',phys:'light'};
Y493.doFlip=function(s){const np={phys:0,fire:0,cold:0,light:0};for(const el of ELS)np[this.MAP[el]]+=(s.pk[el]||0)*1.2;s.pk=np;s.sk=Object.assign({},s.sk,{el:this.MAP[s.sk.el]||s.sk.el});this.seal(P.x,P.z);};
{const _si=skillInst;skillInst=function(key){const s=_si.apply(this,arguments);try{if(Y493.any&&Y493.pend===key&&s){
 if(key==='s_yarma'&&Y493.yarma2){s.area*=2;Y493.yarma2=0;Y493.seal(P.x,P.z);}if(Y493.flip)Y493.doFlip(s);}}catch(_){}return s;};}

/* ---------- Kapı ---------- */
Y493.gate=function(key){if(P.dead||this.zz!==Z||!this.has('kapi'))return;const sk=SKILLS[key];if(!sk)return;let far=null,fd=0;
 for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<16&&d>fd){fd=d;far=e;}}if(!far)return;
 let x=far.x+(far.x-P.x)/(fd||1)*1.4,z=far.z+(far.z-P.z)/(fd||1)*1.4;if(blocked(x,z,.3)){x=far.x;z=far.z;}
 const s=this.sub(skillInst(key),.7),a=sk.a;const m=new THREE.Mesh(RG.box,fadeMat(0xB89B6A,.7));m.position.set(x,1.2,z);m.scale.set(.06,2.4,.06);addFx(m,1,(q,k)=>{q.material.opacity=.7*(1-k);});this.snd('unique');
 if(a==='proj'){const n=Math.min(3,s.proj||1),ang=Math.atan2(P.x-x,P.z-z);for(let i=0;i<n;i++)spawnProj({kind:s.p.kind,x,z,y:1.1,ang:ang+(i-(n-1)/2)*.17,spd:s.p.spd||14,life:s.p.life||1.3,own:'p',s,r:.28,pierce:s.pierce,bounce:s.bounce,expl:s.p.expl});}
 else if(a==='chain')chainFrom(x,z,1.2,s,new Set(),true,far);
 else if(a==='ground'){s.p=Object.assign({},s.p,{self:0});ARCH.ground(s,{x,z,e:far});}
 else if(a==='rain'||a==='wall'||a==='totem'||a==='trap'||a==='curse')ARCH[a](s,{x,z,e:far});
 else if(a==='whirl')this.addWhirl(x,z,s,(s.p.r||2.5)*Math.sqrt(s.area||1),(s.p.dur||2.4)*(s.dur||1));
 else if(a==='dash'){this.segHit(x,z,P.x,P.z,1.6,s,1);sparks(x,1,z,[[1,.9,.6]],10,4,.3,.08);}
 else if(a==='buff'||a==='orbit'||a==='summon'||a==='corpse')return;
 else circleAt(x,z,s,(s.p.r||2.6)*Math.sqrt(s.area||1),1);};

/* ---------- olaylar ---------- */
Y493.L=[
 ['preSkill',idx=>{const k=P.load[idx];Y493.pend=k;Y493.flip=Y493.has('catal')&&!!k&&k===Y493.lastK&&Y493.stk%2===1;}],
 ['postSkill',(idx,r)=>{const k=P.load[idx];if(r&&k){if(k===Y493.lastK)Y493.stk++;else{Y493.lastK=k;Y493.stk=1;}}Y493.pend=null;Y493.flip=false;}],
 ['skill',idx=>{const Yh=Y493,k=P.load[idx];if(!k)return;Yh.lastSk=k;
  if(Yh.pb.length){for(const y of Yh.pb)Yh.bm2(y);Yh.pb.length=0;flashFx(P.x,1.2,P.z,0xB89B6A,1,.25);Yh.snd('unique');}
  if(idx===0&&Yh.has('soz')){P.busy*=1.2;if(++Yh.n4%4===0){const k2=P.load[1],sk=k2&&SKILLS[k2];
   if(sk&&['arc','line','circle','proj','chain','ground','rain','wall','cone','curse','trap'].includes(sk.a)){after(.12,()=>{if(P.dead||Yh.zz!==Z)return;const s=Yh.sub(skillInst(k2),.6);ARCH[sk.a](s,aimTarget(s.range||12));Yh.seal(P.x,P.z);});}}}
  if(k==='s_yarma'&&Yh.has('geri1')&&Yh.sw.length){const ks=Yh.sub(skillInst('s_kilic'),.6);let n=0;for(const w of Yh.sw){if(w.ret!=null)continue;w.ret=0;w.sx=w.x;w.sz=w.z;n++;Yh.segHit(w.x,w.z,P.x,P.z,.9,ks,1);}
   if(n){Yh.snd('shatter');Yh.seal(P.x,P.z);if(Yh.bond('geri')){P.mp=Math.min(ST.maxMp,P.mp+5*n);if(n>=6)Yh.yarma2=1;Yh.bm2('geri');}}}
  if(idx===3&&Yh.has('kapi')){if(P.cds[k]>0){P.cds[k]*=1.5;P.cdMax[k]=P.cds[k];}after(1,()=>Yh.gate(k));}}],
 ['roll',()=>{const Yh=Y493;if(!Yh.has('yuru'))return;P.roll*=.8;const k=Yh.lastSk||P.load[0];if(k&&SKILLS[k]){const s=Yh.sub(skillInst(k),.3);Yh.tr={s,el:s.sk.el,t:.45,next:0,n:0};}}],
 ['preHit',(e,s)=>{if(s&&s.key==='c_buzmizrak'&&e.ail&&e.ail.frozen>0)e.y493f=T;}],
 ['hit',(e,s)=>{if(!s)return;const Yh=Y493;
  if(s.key==='s_totem'&&!s.y493&&Yh.has('san2')&&T-Yh.tht>.15){Yh.tht=T;P.mp=Math.min(ST.maxMp,P.mp+4);
   if(P.mp>=ST.maxMp-.5&&T>=Yh.kiy){Yh.kiy=T+8;ARCH.ground(Yh.sub(skillInst('s_kiyamet'),1),{x:e.x,z:e.z});Yh.seal(e.x,e.z);Yh.snd('unique');}}
  if(Yh.storm&&Yh.bond('kis')&&e.ail){if(e.ail.frozen>0){if(!e.y493z){e.y493z=1;P.cds.c_buzkalkan=Math.max(0,(P.cds.c_buzkalkan||0)-1);}}else e.y493z=0;}}],
 ['hurt',(d,src,el,kind)=>{const Yh=Y493;if(Yh.byp)return;if(T<Yh.inv)return 0;
  if(Yh.has('hes2')&&T<Yh.dashT&&d>0){if(Yh.df.length<40)Yh.df.push({d,el,t:3});return 0;}
  if(Yh.has('hes1')&&P.buff.demir>0&&d>0)Yh.debt=Math.min(ST.maxHp*2,Yh.debt+d);},-10]
];
Y493.bind=function(on){if(on===this.bound)return;this.bound=on;for(const[ev,fn,pr]of this.L){if(on)ON.add(ev,fn,pr||0,'y493');else ON.off(ev,'y493');}};
ON.add('kill',e=>{if(!Y493.on()||!e)return;
 if(e.boss&&(Z.act||0)===0&&(Z.floor||0)>=FLOORS_PER_ACT){const S=Y493.sk();if(!S.kapi||chance(.08)){S.kapi=1;const it=Y493.note(Y493.mu(Z.alvl||Z.floor||1,null,'y493_kapi'));dropItem(it,e.x,e.z);}}
 if(Y493.has('hes2')&&e.rar>=2)for(const q of Y493.df)q.d*=.5;},0,'y493kapi');

/* ---------- tek tick ---------- */
Y493.tick=function(dt){if(!P||!Z)return;this.rt-=dt;if(this.rt<=0){this.rt=.4;this.refresh();}
 if(this.zz!==Z){this.zz=Z;this.clear();}
 if(!this.any&&!this.wh.length&&!this.sw.length&&!this.bn&&!this.df.length&&!this.storm&&!this.cr.length)return;
 for(let i=this.cr.length-1;i>=0;i--){const c=this.cr[i];c.t-=dt;if(c.t<=0){this.cr.splice(i,1);continue;}c.tick-=dt;
  if(c.tick<=0){c.tick=1;this.lineHit(c.x,c.z,c.fx,c.fz,c.len,c.w,c.s,1);if(!LOW)elBurst(c.x+c.fx*c.len*.5,.2,c.z+c.fz*c.len*.5,'phys',.5);}}
 const pull=this.has('don2');
 for(let i=this.wh.length-1;i>=0;i--){const w=this.wh[i];w.t-=dt;if(w.t<=0){this.rm(w.m);this.wh.splice(i,1);continue;}
  w.m.rotation.z+=dt*9;w.m.material.opacity=.4*Math.min(1,w.t/.4);w.tick-=dt;
  if(w.tick<=0){w.tick=.22;hitArea(w.x,w.z,w.r,w.s,1,{kb:1});
   if(pull)for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,w.x,w.z);if(d<4+e.r&&d>.6){const m=Math.min(d-.5,e.boss?.15:.6);moveEnt(e,(w.x-e.x)/d*m,(w.z-e.z)/d*m,e.r);}}}
  if(this.bond('don')&&P.roll>0&&!w.b&&dist(P.x,P.z,w.x,w.z)<w.r*.8){w.b=1;circleAt(w.x,w.z,this.sub(w.s,1.2/.7),w.r*1.2,1);w.t=Math.min(w.t,.1);P.cds.s_kasirga=0;this.bm2('don');this.seal(w.x,w.z);}}
 const W=this.wh;if(pull&&W.length===2&&dist(W[0].x,W[0].z,W[1].x,W[1].z)<5){const a=W[0],b=W[1];
  if(!this.rope){this.rope=new THREE.Mesh(RG.box,fadeMat(0xff7a30,.55));Z.group.add(this.rope);}const L=dist(a.x,a.z,b.x,b.z);
  this.rope.visible=true;this.rope.position.set((a.x+b.x)/2,.7,(a.z+b.z)/2);this.rope.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);this.rope.scale.set(.06,.06,L);
  if(a.tick>=.2)this.segHit(a.x,a.z,b.x,b.z,.6,a.s,.5);}
 else if(this.rope)this.rope.visible=false;
 for(let i=this.sw.length-1;i>=0;i--){const w=this.sw[i];if(w.ret!=null){w.ret+=dt/.25;const k=Math.min(1,w.ret);w.m.position.set(lerp(w.sx,P.x,k),1,lerp(w.sz,P.z,k));if(k>=1){this.rm(w.m);this.sw.splice(i,1);}continue;}
  w.t-=dt;if(w.t<=0){this.rm(w.m);this.sw.splice(i,1);}}
 const bn=this.bn;if(bn){bn.t-=dt;const inR=dist(P.x,P.z,bn.x,bn.z)<bn.r;if(inR)P.mp=Math.min(ST.maxMp,P.mp+6*dt);P.buff.nara=inR&&bn.t>0?Math.max(P.buff.nara||0,.3):0;
  if(this.bond('san'))for(const a of Z.allies)if(a.kind==='totem'&&a.s&&a.s.key==='s_totem'&&dist(a.x,a.z,bn.x,bn.z)<bn.r){a.cd-=dt;a.t=Math.max(a.t,bn.t);}
  if(bn.t<=0){this.rm(bn.m);this.bn=null;}}
 if(this.dem&&!(P.buff.demir>0))this.pay();
 for(let i=this.df.length-1;i>=0;i--){const q=this.df[i];q.t-=dt;if(q.t>0)continue;this.df.splice(i,1);this.byp=1;try{enemyHitPlayer(null,q.d,q.el,'aoe');}finally{this.byp=0;}}
 const st=this.storm;if(st){st.t-=dt;if(st.t<=0)this.storm=null;else{st.acc+=dt*st.rate*(T<st.dense?1.5:1);let g=0;while(st.acc>=1&&g++<4){st.acc--;const a=R(0,6.28),rr=Math.sqrt(Math.random())*st.r;dropStrike(P.x+Math.sin(a)*rr,P.z+Math.cos(a)*rr,st.s,st.sr,st.vis);}}}
 if(this.sh){if(!(P.shieldT>0))this.sh=0;else if(!(P.shield>0)){this.sh=0;if(this.storm)this.storm.dense=T+3;else this.storm={s:this.sub(skillInst('c_kar'),.5),fol:1,t:3,rate:5,r:3,sr:1.2,vis:'ice',acc:0,dense:0};this.seal(P.x,P.z);}}
 const tr=this.tr;if(tr){tr.t-=dt;tr.next-=dt;if(P.roll>0&&tr.next<=0&&tr.n<(LOW?3:6)){tr.next=.07;tr.n++;hazard({x:P.x,z:P.z,r:.6,t:3,s:tr.s,mult:1,own:'p',kind:tr.el==='fire'?'fire':'pool',el:tr.el});}if(tr.t<=0)this.tr=null;}
 if((this.has('kor2')||this.bond('kor'))&&PROJ.length&&Z.hazards.length){let wall=false;for(const h of Z.hazards)if(h.s&&h.s.key==='c_alevduvar'){wall=true;break;}
  if(wall)for(const p of PROJ){if(p.own!=='p'||!p.s||p.y493w)continue;for(const h of Z.hazards){if(!h.s||h.s.key!=='c_alevduvar')continue;if(Math.abs(p.x-h.x)<.75&&Math.abs(p.z-h.z)<.75){this.pass(p);break;}}}}};
XTICK.push(dt=>{try{Y493.tick(dt);}catch(e){if(!Y493.err){Y493.err=1;console.warn('Y493',e);}}});

/* ---------- dinlenme defteri: Yemin sekmesi ve build sayfaları ---------- */
Y493.slotN=s=>(typeof SLN!=='undefined'&&SLN[s])||s;
Y493.pieceHTML=function(r){const id='y493_'+r[0],S=this.sk(),seen=S.seen.includes(id),wear=this.H.has(r[0]);
 return`<p><b style="color:${wear?'#40e0d0':'#B89B6A'}">${esc(r[5])}</b> · ${esc(this.slotN(r[3]))}${r[2]?` · <span style="opacity:.7">${r[0]==='kapi'?T16('Mahzen 50 · Vorh','Floor 50 · Vorh'):r[2]===2?T16('Mahzen 16 ve sonrası','Floor 16+'):T16('Mahzen 1 ve sonrası','Floor 1+')}</span>`:r[0]==='kapi'?` · <span style="opacity:.7">${T16('Mahzen 50 · Vorh','Floor 50 · Vorh')}</span>`:` · <span style="opacity:.7">${T16('Mahzen 1 ve sonrası','Floor 1+')}</span>`}<br>${esc(r[7])}<br><span style="color:#8a8178">${T16('Bedel','Price')}: ${esc(r[8])}</span>${seen?`<br><i style="opacity:.75">${esc(r[9])}</i>`:''}</p>`;};
Y493.book=function(){const S=this.sk();let h='';
 if(!S.intro&&S.seen.length){h+=`<div class="nt hot">${T16('Bu eşya bir beceriyi değiştirir. İkinci parçasını bulursan bağ açılır.','This item changes a skill. Find its second piece to open the bond.')}</div>`;S.intro=1;}
 h+=`<div class="nt">${T16('Build sayfaları: beceri yuvaları, onlara bağlı destekler ve giyilen eşyalar. Yalnız dinlenme taşında kaydedilir ve değişir.','Build pages: skill slots, their supports and worn items. Saved and swapped only at the rest stone.')}</div>`;
 h+=`<div class="cd"><div class="tx" style="width:100%">`+[0,1,2].map(i=>{const g=S.pg[i];return`<div style="display:flex;gap:6px;align-items:center;margin:3px 0"><b style="flex:1">${esc(g?g.n:T16('Sayfa ','Page ')+(i+1))}</b><button class="btn sm" data-y493="sv:${i}">${T16('Kaydet','Save')}</button>${g?`<button class="btn sm" data-y493="ld:${i}">${T16('Geç','Switch')}</button>`:''}</div>`;}).join('')+`</div></div>`;
 const own=Object.keys(this.Y).filter(y=>this.Y[y].cls===P.cls);
 if(!own.length)h+=`<div class="nt">${T16('Bu sınıfın yeminleri çok yakında.','Oaths for this class are coming soon.')}</div>`;
 for(const y of own){const Yy=this.Y[y],ps=this.D.filter(r=>r[1]===y),mk=S.mk===y,act=this.bond(y);
  h+=`<div class="cd" style="${mk?'border-left:3px solid #B89B6A;':''}"><span class="ic" style="color:#40e0d0">${ps.map(r=>S.seen.includes('y493_'+r[0])?'●':'○').join('')}</span><div class="tx"><b>${esc(Yy.n)} · ${esc(Yy.i)}</b>${ps.map(r=>this.pieceHTML(r)).join('')}`
   +`<p style="color:${act?'#40e0d0':'#6b6b6b'}"><b>${T16('Bağ','Bond')} · ${esc(Yy.bag)}:</b> ${esc(Yy.bt)}</p><button class="btn sm" data-y493="mk:${y}">${mk?T16('İşareti kaldır','Unmark'):T16('İşaretle','Mark')}</button></div></div>`;}
 h+=`<div class="nt">${T16('Her sınıfa açık','Open to every class')}</div>`;
 for(const r of this.D)if(!r[1])h+=`<div class="cd"><span class="ic" style="color:#40e0d0">${S.seen.includes('y493_'+r[0])?'●':'○'}</span><div class="tx">${this.pieceHTML(r)}</div></div>`;
 h+=`<div class="nt" style="opacity:.6">${T16('Diğer yeminler çok yakında.','Other oaths coming soon.')}</div>`;return h;};
Y493.savePage=function(i){const S=this.sk(),eq={};for(const sl of EQS){const it=P.eq[sl];if(it)eq[sl]=it.id;}let n=null;
 for(const y in this.Y)if(this.D.some(r=>r[1]===y&&this.H.has(r[0]))){n=this.Y[y].n.replace(/ Yemini$/,'');break;}
 S.pg[i]={n:n||T16('Sayfa ','Page ')+(i+1),load:(P.load||[]).slice(),eq};msg(esc(T16('Sayfa kaydedildi: ','Page saved: ')+S.pg[i].n));};
Y493.loadPage=function(i){const g=this.sk().pg[i];if(!g)return;let miss=0;
 for(const sl of EQS){const want=g.eq[sl];if(want==null)continue;const cur=P.eq[sl];if(cur&&cur.id===want)continue;
  let it=null;const ix=P.inv.findIndex(q=>q&&q.id===want);
  if(ix>=0){it=P.inv[ix];P.inv.splice(ix,1);if(cur)P.inv.push(cur);P.eq[sl]=it;continue;}
  const other=EQS.find(s2=>s2!==sl&&P.eq[s2]&&P.eq[s2].id===want);if(other){it=P.eq[other];if(cur)P.eq[other]=cur;else delete P.eq[other];P.eq[sl]=it;continue;}
  miss++;if(cur){P.inv.push(cur);delete P.eq[sl];}}
 if(g.load&&P.load)for(let j=0;j<P.load.length&&j<g.load.length;j++){const k=g.load[j];P.load[j]=k&&SKILLS[k]?k:null;}
 calcStats();try{UPC.sig='';}catch(_){}this.sig='-';this.refresh();sfx('buff');
 msg(esc(T16('Build sayfası: ','Build page: ')+g.n)+(miss?esc(T16(` · ${miss} eşya çantada yok, yuvası boş`,` · ${miss} item(s) missing, slot left empty`)):''));};
if(typeof DIN457!=='undefined'){
 DIN457.TABS.push(['yem','✧',['Yemin','Oaths']]);
 DIN457.h_yem=function(){return Y493.book();};
 {const _r=DIN457.render;DIN457.render=function(){const all=this.TABS;if(!Y493.on()){this.TABS=all.filter(t=>t[0]!=='yem');if(this.tab==='yem')this.tab='sk';}try{return _r.apply(this,arguments);}finally{this.TABS=all;}};}
 {const _p=DIN457.panel;DIN457.panel=function(on){try{if(on&&Y493.on()){const S=Y493.sk();if(!S.intro&&S.seen.length)this.tab='yem';}}catch(_){}return _p.apply(this,arguments);};}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-y493]');if(!b)return;const[a,v]=b.dataset.y493.split(':'),S=Y493.sk();
  if(a==='mk')S.mk=S.mk===v?null:v;else if(a==='sv')Y493.savePage(+v);else if(a==='ld')Y493.loadPage(+v);try{DIN457.render();}catch(_){}});
}
