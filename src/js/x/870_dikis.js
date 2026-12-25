/* 870 · Dikişli Beceri (Emre, 23 Ara 2026: "iki beceriyi ocakta dikip tek yeni beceri yaparsın")
   Kural tek cümle: birinci beceri TAŞIR, ikincisi onun değdiği yerde AÇILIR. Sıra önemli: Ateş Topu + Buz Halkası ile Buz Halkası + Ateş Topu ayrı beceridir.
   Destek taşından farkı: taş bir beceriyi büyütür; dikiş iki becerinin bicimini, elementini ve hasarını tek tuşta birleştirir, yeni ad ve yeni ikon alır.
   Nasıl çalışır: yuvada tek anahtar durur (dk_<taşıyan>__<öz>). Basılınca oyun taşıyanı kendi pozu, sesi ve 773 bicimiyle atar (ON preSkill'de yuva
   bir anlığına taşıyana çevrilir); atılan paket üstünde bir iplik (dk870) taşır. İplik ilk değdiği düşmanda özü o noktada açar, sınırlı kez.
   Kaynakların destek taşı, rünü ve eşya etkisi pakette zaten vardır (skillInst iki kaynak için ayrı çağrılır). İmza: yerde iki renkli çapraz dikiş izi.
   Kayıt: P.dikis870=[[a,b],…] en çok 3. Anahtar bilinmezse autoLoad yuvayı boşaltır, eski kayıt ve eski sürüm bozulmaz. Kapatma: ?c870=0 */
PERSIST.push('dikis870','dk870n');
const DIKIS870=(()=>{
 const AK=acik710(870),EN=3,WA=1,WB=1,S={at:0,oz:0,err:0};
 const AD={/* anahtar: [taşıyan adı, öz sıfatı, EN taşıyan, EN öz] */
  s_ezici:['Balyoz','Yer Kıran','Maul','Groundbreaking'],s_hamle:['Çöküş İnişi','Çöküş Basan','Collapse Leap','Hard-Landing'],s_kasirga:['Hortum','Kasırga Taşıyan','Whirl','Whirling'],s_alev:['Alev Savruğu','Alev Kusan','Flame Sweep','Flame-Spewing'],
  s_kalkan:['Koçbaşı','Koç Başlı','Battering Ram','Ramming'],s_deprem:['Sarsıntı','Yer Sarsan','Tremor','Quaking'],s_kanli:['Kan Yarığı','Kan Emen','Blood Cleave','Blood-Drinking'],s_kilic:['Uçan Kılıç','Kılıç Saçan','Flying Blade','Blade-Scattering'],
  s_yeryarigi:['Lav Yarığı','Lav Sızan','Lava Rift','Lava-Seeping'],s_totem:['Savaş Direği','Direk Diken','War Post','Totem-Raising'],s_gok:['Gök Kazığı','Gök Gürleten','Thunder Stake','Thundering'],s_zincir:['Kor Zinciri','Kor Zincirli','Ember Chain','Ember-Chained'],s_kiyamet:['Kıyamet','Kıyamet Çağıran','Doom','Doom-Calling'],
  c_atestopu:['Köz','Köz Saçan','Cinder','Cinder-Scattering'],c_buzhalka:['Ayaz','Ayaz Açan','Rime','Rime-Blooming'],c_zincir:['Şimşek','Şimşek Sıçratan','Lightning','Lightning-Leaping'],c_buzmizrak:['Buz Sarkıtı','Buz Fırlatan','Icicle','Icicle-Hurling'],
  c_alevduvar:['Alev Perdesi','Alev Örten','Fire Curtain','Fire-Veiled'],c_isin:['Ayaz Adımı','Ayaz İzli','Frost Step','Frost-Stepping'],c_kar:['Tipi','Tipi Getiren','Blizzard','Blizzard-Bringing'],c_yorunge:['Fırtına Tacı','Fırtına Taçlı','Storm Crown','Storm-Crowned'],
  c_goktasi:['Göktaşı','Gök Düşüren','Meteor','Sky-Felling'],c_ejder:['Ejder Nefesi','Ejder Nefesli','Dragon Breath','Dragon-Breathing'],c_tesla:['Fırtına Kulesi','Kule Diken','Storm Spire','Spire-Raising'],c_yildirim:['Yıldırım Seli','Yıldırım İndiren','Thunderstorm','Thunder-Calling'],
  c_atesyag:['Ateş Yağmuru','Ateş Yağdıran','Fire Rain','Fire-Raining'],c_sifir:['Mutlak Sıfır','Zamanı Donduran','Absolute Zero','Time-Freezing'],
  a_coklu:['Ok Yelpazesi','Ok Saçan','Arrow Fan','Arrow-Scattering'],a_geri:['Geri Takla','Geri Sıçrayan','Backflip','Backflipping'],a_yagmur:['Ok Yağmuru','Ok Yağdıran','Arrow Rain','Arrow-Raining'],a_patlayici:['Barutlu Ok','Barut Yüklü','Powder Arrow','Powder-Laden'],a_tuzak:['Diken Tuzağı','Diken Kuran','Thorn Trap','Thorn-Setting'],
  a_golge:['Gölge Adımı','Gölge Geçen','Shadow Step','Shadow-Passing'],a_buzoku:['Buz Oku','Buz Uçlu','Ice Arrow','Ice-Tipped'],a_dans:['Bıçak Dansı','Bıçak Döndüren','Blade Dance','Blade-Dancing'],a_duman:['Zehir Dumanı','Duman Çöken','Venom Smoke','Smoke-Shrouded'],a_isaret:['Av İşareti','İşaret Bırakan','Hunt Mark','Marking'],
  a_balista:['Balista','Balista Kuran','Ballista','Ballista-Planting'],a_yildirim:['Şimşek Oku','Şimşek Uçlu','Lightning Arrow','Lightning-Tipped'],a_delici:['Delici Ok','Delip Geçen','Piercing Shot','Piercing'],a_olum:['Ölüm Seli','Ölüm Yağdıran','Death Volley','Death-Raining'],
  r_mizrak:['Kemik Mızrak','Kemik Fırlatan','Bone Spear','Bone-Hurling'],r_kangolu:['Kan Gölü','Kan Dolduran','Blood Pool','Blood-Pooling'],r_curume:['Çürük','Çürüten','Decay','Decaying'],r_dalga:['Kan Dalgası','Kan Dalgalı','Blood Wave','Blood-Surging'],r_hapis:['Kemik Kafes','Kafese Alan','Bone Cage','Caging'],
  r_kanmizrak:['Kan Mızrakları','Kan Mızraklı','Blood Spears','Blood-Speared'],r_firtina:['Kemik Girdabı','Kemik Savuran','Bone Vortex','Bone-Whirling'],r_hasat:['Ruh Orağı','Ruh Biçen','Soul Scythe','Soul-Reaping'],r_hale:['Ölüm Halesi','Ölüm Haleli','Death Halo','Death-Haloed'],r_can:['Kıyamet Çanı','Çan Çalan','Doom Bell','Bell-Tolling'],
  b_sacma:['Saçma','Saçma Püskürten','Grapeshot','Grapeshot'],b_bomba:['Barut Fıçısı','Fitil Yakan','Powder Bomb','Fuse-Lit'],b_takla:['Geri Tekme','Geri Tepen','Backkick','Recoiling'],b_harpun:['Zıpkın','Zıpkın Saplayan','Harpoon','Harpooning'],b_tuzak:['Kıskaç','Kıskaç Kuran','Jaw Trap','Jaw-Setting'],b_taret:['Taret','Taret Kuran','Turret','Turret-Planting'],
  b_yagmur:['Cıvata Seli','Cıvata Yağdıran','Bolt Rain','Bolt-Raining'],b_zincir:['Zincirli Gülle','Gülle Sektiren','Chain Shot','Chain-Shot'],b_isaret:['Sökücü İşaret','Zırh Söken','Sunder Mark','Armor-Sundering'],b_havan:['Havan','Havan Döven','Mortar','Mortar-Pounding'],b_alev:['Alev Püskürtücü','Alev Püskürten','Flamethrower','Flame-Throwing'],b_yildirim:['Bakır Cıvata','Bakır Uçlu','Copper Bolt','Copper-Tipped'],b_kiyamet:['Demir Fırtına','Demir Yağdıran','Iron Storm','Iron-Raining'],
  m_supurge:['Kıyı Süpürgesi','Kıyı Süpüren','Shore Broom','Shore-Sweeping'],m_firlat:['Uçan Mızrak','Mızrak Atan','Thrown Spear','Spear-Throwing'],m_sicrama:['Kartal','Kartal İnişli','Eagle Leap','Eagle-Diving'],m_kasirga:['Mızrak Çarkı','Çark Döndüren','Spear Wheel','Wheeling'],m_hucum:['Falanks','Falanks Yaran','Phalanx','Phalanx-Breaking'],m_yagmur:['Mızrak Yağmuru','Mızrak Yağdıran','Spear Rain','Spear-Raining'],
  m_yer:['Yer Yaran','Yeri Yaran','Earth Splitter','Earth-Splitting'],m_simsek:['Şimşek Ucu','Şimşekli','Lightning Tip','Lightning-Tipped'],m_sancak:['Sancak','Sancak Diken','Banner','Banner-Planting'],m_ejder:['Ejder Halkası','Ejder Halkalı','Dragon Ring','Dragon-Ringed'],
  z_cek:['Kanca','Kancalı','Hook','Hooked'],z_kanca:['Uçan Kanca','Kanca Atan','Flying Hook','Hook-Throwing'],z_dolama:['Dolama','Zincir Dolayan','Chain Coil','Coiling'],z_cakma:['Çakış','Yere Çakan','Hammerfall','Hammering'],z_ceken:['Girdap','Girdaba Çeken','Maelstrom','Dragging'],z_firtina:['Zincir Fırtınası','Zincir Yağdıran','Chain Storm','Chain-Raining'],
  z_duvar:['Zincir Duvarı','Zincir Ören','Chain Wall','Chain-Weaving'],z_kafes:['Zincir Kafes','Kafes Kuran','Chain Cage','Cage-Raising'],z_pas:['Pas Halkası','Pas Tutan','Rust Ring','Rusting'],z_hamle:['Zincir Hamlesi','Zincirle Geçen','Chain Lunge','Lunging'],
  y_ayna:['Ayna Adımı','Aynadan Geçen','Mirror Step','Mirror-Stepping'],y_bicak:['Ayna Bıçakları','Bıçak Yansıtan','Mirror Blades','Blade-Mirroring'],y_yay:['Ay Yayı','Hilal Saçan','Moon Arc','Crescent-Scattering'],y_dans:['Kılıç Dansı','Dansa Kaldıran','Sword Dance','Dancing'],y_damga:['Ay Damgası','Ay Damgalı','Moon Brand','Moon-Branded'],
  y_tutulma:['Tutulma','Tutulma Açan','Eclipse','Eclipsing'],y_yildiz:['Yıldız Yağmuru','Yıldız Yağdıran','Star Rain','Star-Raining'],y_isin:['Ay Işını','Ay Işıklı','Moonbeam','Moonlit'],y_kule:['Ayna Kulesi','Kule Yansıtan','Mirror Spire','Spire-Mirroring'],y_yarik:['Hilal Yarığı','Hilal Yaran','Crescent Rift','Crescent-Rending']};
 const TAS={proj:['{} uçar, çarptığı yerde ','{} flies; where it lands, '],arc:['{} savrulur, kestiği düşmanda ','{} swings; on the foe it cuts, '],line:['{} yeri yarar, değdiği düşmanda ','{} splits the ground; on the foe it strikes, '],cone:['{} püskürür, yaladığı düşmanda ','{} sprays; on the foe it touches, '],
  circle:['{} yayılır, dokunduğu düşmanda ','{} spreads; on the foe it touches, '],chain:['{} sıçrar, uğradığı düşmanlarda ','{} leaps; on the foes it visits, '],ground:['{} iner, indiği yerde ','{} falls; where it lands, '],leap:['{} ile yere çakılırsın, indiğin yerde ','You land with {}; where you land, '],
  dash:['{} ile geçersin, değdiğin düşmanda ','You rush with {}; on the foe you touch, '],whirl:['{} döner, dönüş boyunca ','{} spins; while it spins, '],rain:['{} yağar, düştüğü yerlerde ','{} pours; where it falls, '],orbit:['{} çevrende döner, çarptığı düşmanda ','{} circles you; on the foe it hits, '],
  totem:['{} dikilir, vurduğu düşmanda ','{} rises; on the foe it hits, '],wall:['{} yükselir, değdiği düşmanda ','{} rises; on the foe it touches, '],trap:['{} kurulur, tetiklenince ','{} is set; when it springs, '],curse:['{} çöker, işaretli düşmanlarda ','{} settles; on the marked foes, ']};
 const OZT={circle:['{} patlar.','{} bursts.'],cone:['{} püskürür.','{} sprays.'],arc:['{} savrulur.','{} swings.'],line:['{} açılır.','{} opens.'],proj:['{} dört yana saçılır.','{} scatters.'],chain:['{} sıçrar.','{} leaps.'],ground:['{} iner.','{} falls.'],leap:['{} çakılır.','{} crashes down.'],
  dash:['{} geçer.','{} cuts through.'],whirl:['{} döner.','{} spins.'],orbit:['{} döner.','{} spins.'],rain:['{} yağar.','{} pours.'],totem:['{} dikilir.','{} rises.'],wall:['{} yükselir.','{} rises.'],trap:['{} kurulur.','{} is set.'],curse:['{} yayılır.','{} spreads.']};
 const uygun=k=>{const s=k&&SKILLS[k];return!!(s&&s.cost>0&&TAS[s.a]&&OZT[s.a]&&!s.gen&&!s.dikis870);};
 const mi=k=>typeof k==='string'&&k.startsWith('dk_'),ayir=k=>{const m=/^dk_(.+?)__(.+)$/.exec(k||'');return m?[m[1],m[2]]:null;},anahtar=(a,b)=>'dk_'+a+'__'+b;
 /* beceri kaydı ilk sorulduğunda kurulur; sayılamaz, bu yüzden SKILLS üstünde dönen listelere girmez */
 function kayit(k){const q=ayir(k),A=SKILLS[q[0]],B=SKILLS[q[1]],na=AD[q[0]],nb=AD[q[1]],en=T16(0,1);
  const n=en?(nb?nb[3]:B.n)+' '+(na?na[2]:A.n):(nb?nb[1]:B.n+' Dikişli')+' '+(na?na[0]:A.n);
  const cd=Math.max(A.cd||0,B.cd||0,2.4)+.6,o=Object.assign({},A,{n,key:k,el:A.el,lvl:Math.max(A.lvl||1,B.lvl||1),cost:Math.round((A.cost+B.cost)*.85),cd,ic:k,dikis870:q,
   tags:[...new Set([...A.tags,...B.tags])],d:TAS[A.a][en].replace('{}',A.n)+OZT[B.a][en].replace('{}',B.n)});delete o.gen;return o;}
 const kur=k=>{let v=null;Object.defineProperty(SKILLS,k,{configurable:true,enumerable:false,get(){return v||(v=kayit(k));}});
  /* ikon: iki kaynağın ikonu kendi renginde, arada çapraz dikiş */
  Object.defineProperty(ICON,k,{configurable:true,enumerable:false,get(){const[a,b]=ayir(k),A=SKILLS[a],B=SKILLS[b];return `<g transform="translate(-.4 -.4) scale(.62)" style="color:${ELC[A.el]}">${ICON[A.ic]||''}</g><g transform="translate(9.5 9.5) scale(.62)" style="color:${ELC[B.el]}">${ICON[B.ic]||''}</g><path d="M21.500 2.500L2.500 21.500" stroke="#120b06" stroke-width="3.200"/><path d="M21.500 2.500L2.500 21.500" stroke="#ead9b4" stroke-width="1" stroke-dasharray="2.200 1.400"/><path d="M17 4.200l2.800 2.800M12.800 8.400l2.800 2.800M8.400 12.800l2.800 2.800M4.200 17l2.800 2.800" stroke="#ead9b4" stroke-width="1.300" stroke-linecap="round"/>`;}});};
 const VAR=new Set();
 function ac(a,b,cls){if(!AK||a===b||!uygun(a)||!uygun(b))return null;if(cls&&(!CLASSES[cls]||!CLASSES[cls].sk.includes(a)||!CLASSES[cls].sk.includes(b)))return null;const k=anahtar(a,b);if(!VAR.has(k)){VAR.add(k);kur(k);}return k;}
 /* sınıf listesinde yalnız bu karakterin dikişleri durur (yol18 ile aynı yöntem) */
 function esle(cls,L){const C=CLASSES[cls];if(!C)return[];const w=[];for(const q of Array.isArray(L)?L:[]){const k=Array.isArray(q)&&ac(q[0],q[1],cls);if(k&&!w.includes(k)&&w.length<EN)w.push(k);}
  if(w.length||C.sk.some(mi)){C.sk=C.sk.filter(k=>!mi(k)).concat(w);}return w;}
 const benim=()=>P&&P.cls?esle(P.cls,P.dikis870):[];
 {const _al=autoLoad;autoLoad=function(){try{benim();}catch(e){console.warn('dikis870',e);}return _al.apply(this,arguments);};}
 {const _ls=loadSave;loadSave=function(){try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');if(d&&d.dikis870)esle(d.cls,d.dikis870);}catch(e){}return _ls.apply(this,arguments);};}

 /* ---------- paket ---------- */
 const olcek=(s,m)=>{const pk={};for(const e of ELS)pk[e]=(s.pk[e]||0)*m;return pk;},topla=pk=>ELS.reduce((n,e)=>n+(pk[e]||0),0);
 /* iplik: [en çok açılış, ilk açılış payı, sonrakiler, ara] */
 const IP={arc:[3,.9,.45,0],line:[3,.9,.45,0],cone:[3,.9,.45,0],circle:[3,.85,.45,0],chain:[3,.8,.45,0],dash:[3,.85,.45,0],whirl:[3,.6,.35,.5],rain:[3,.6,.35,.5],orbit:[4,.55,.35,.9],totem:[4,.55,.35,1.1],wall:[3,.6,.35,.8],curse:[3,.7,.5,0],trap:[1,1,1,0],ground:[1,1,1,0],leap:[1,1,1,0]};
 const KALAN={wall:1,rain:1,totem:1,trap:1,orbit:1,whirl:1};/* süren öz bir atışta en çok iki kez açılır */
 function iplikAyar(A,B){let q=IP[A.a];if(A.a==='proj'){const n=A.proj||1,d=(A.pierce||0)+(A.bounce||0);q=A.p.expl&&n<2&&!d?[1,1,1,0]:n<2&&!d?[1,1,1,0]:[3,.9,.45,0];}q=q.slice();if(KALAN[B.a])q[0]=Math.min(2,q[0]);return q;}
 /* çift ayarı: [taşıyan, öz]. Yalnız ölçüde iki beceriyi art arda atmaktan belirgin güçlü çıkanlar; davranış ve açılış sayısı aynı, vuruş azalır */
 const PAY={dk_c_tesla__c_buzmizrak:[1,.8],dk_c_yorunge__c_sifir:[1,.74],dk_s_totem__s_kiyamet:[1,.9],dk_s_kasirga__s_kiyamet:[1,.9],dk_s_kilic__s_kiyamet:[1,.9],dk_a_isaret__a_patlayici:[1,.62],dk_a_isaret__a_duman:[1,.65],dk_a_duman__a_patlayici:[1,.72],dk_a_dans__a_duman:[1,.73],dk_r_curume__r_kangolu:[1,.77],dk_r_curume__r_mizrak:[1,.92],dk_b_harpun__b_havan:[1,.9],dk_b_isaret__b_sacma:[1,.86],dk_b_isaret__b_harpun:[1,.94],dk_b_zincir__b_havan:[1,.75],dk_b_isaret__b_zincir:[1,.82],dk_a_isaret__a_yildirim:[1,.9],dk_y_damga__y_ayna:[1,.88],dk_y_damga__y_yarik:[1,.89]},pay=k=>PAY[k]||BIR,BIR=[1,1];
 let AT=null;/* şu an atılan dikiş */
 const kaynak=k=>{const q=ayir(k);return[_si(q[0]),_si(q[1])];};
 const _si=skillInst;
 skillInst=function(key){
  if(AT&&key===AT.a&&AT.acik){const s=_si.apply(this,arguments);if(!s)return s;s.key=AT.k;s.pk=olcek(s,WA*pay(AT.k)[0]);s.total=topla(s.pk);s.cost=AT.bedel;s.dk870=AT.ip;AT.cdM=s.cdM||1;return s;}
  if(!mi(key)||!SKILLS[key])return _si.apply(this,arguments);
  const[A,B]=kaynak(key),q=iplikAyar(A,B),y=pay(key),s=Object.assign({},A);s.key=key;s.sk=SKILLS[key];s.pk={};for(const e of ELS)s.pk[e]=(A.pk[e]||0)*WA*y[0]+(B.pk[e]||0)*WB*y[1]*q[1];s.total=topla(s.pk);s.cost=Math.round((A.cost+B.cost)*.85);s.A870=A;s.B870=B;return s;};

 /* ---------- atış: yuva bir anlığına taşıyan olur ---------- */
 const birak=ok=>{const q=AT;AT=null;if(!q)return;if(q.p===P){if(P.load.length>q.n)P.load.length=q.n;if(P.load[q.i]===q.a)P.load[q.i]=q.k;
   if(ok){const h=1-Math.min(50,ST.cdr||0)/100,cd=SKILLS[q.k].cd*(q.cdM||1)*h*(P.buff.kanal?.5:1),kd=k=>(SKILLS[k].cd||0)*h;P.cds[q.k]=cd;P.cdMax[q.k]=cd;
    /* kaynakların soluğu da harcanır: aynı beceri iki tuştan üst üste atılmaz */
    P.cds[q.a]=Math.max(q.a0,kd(q.a));if(P.cds[q.a]>q.a0)P.cdMax[q.a]=P.cds[q.a];const b0=P.cds[q.b]||0,b1=kd(q.b);if(b1>b0){P.cds[q.b]=b1;P.cdMax[q.b]=b1;}S.at++;}
   else P.cds[q.a]=q.a0;}};
 /* 865 Kemik Mahkemesi: kullanım taşıyana değil dikişe yazılır; kaynağı mühürlü dikiş de susar */
 const muhurlu=k=>typeof MAH865!=='undefined'&&MAH865.uyar(k),sayac=(a,k)=>{try{const c=typeof MAH865!=='undefined'&&P.mah865&&P.mah865.r&&P.mah865.r.c;if(c&&c[a]>0){c[k]=(c[k]||0)+1;if(--c[a]<1)delete c[a];}}catch(e){}};
 if(AK){
  ON.add('preSkill',i=>{if(AT)birak(false);const k=P&&P.load&&P.load[i];if(!mi(k)||!SKILLS[k]||!Z||Z.kind==='town'||P.cds[k]>0||P.busy>0||P.dead)return;
   const[a,b]=ayir(k),mu=muhurlu(a)?a:muhurlu(b)?b:null;if(mu){P.cds[k]=P.cdMax[k]=1;msg(T16('Dikişin yarısı mühürlü: ','Half of the stitch is sealed: ')+'<b>'+esc(SKILLS[mu].n)+'</b>');return;}
   const A=_si(a),B=_si(b);AT={i,k,a,b,p:P,n:P.load.length,a0:P.cds[a]||0,bedel:Math.round((A.cost+B.cost)*.85),acik:1,ip:iplik(k,A,B)};P.cds[a]=0;P.load[i]=a;P.load.push(k);/* 773 paketi yuvadaki anahtardan tanır */},1e6,'dikis870');
  ON.add('postSkill',(i,r)=>{if(!AT||AT.i!==i)return;if(!r)birak(false);},-1e6,'dikis870');
  ON.add('skill',i=>{if(AT&&AT.i===i){const{ip,k,a}=AT;birak(true);ip.basla();sayac(a,k);}},-1e6,'dikis870');
  XTICK.push(()=>{if(AT)birak(false);if(CIFT.length)cift();if(IZ.length||izM&&izM.count)izle();});
 }

 /* ---------- iplik ---------- */
 const on773=()=>typeof DIL773!=='undefined'&&DIL773.on();
 const bicim=o=>{try{if(on773())DIL773.koy(o);}catch(e){}},halka=(x,z,r,el,o)=>{try{if(on773())DIL773.halka(x,z,r,el,o);else ringFx(x,z,ELFX[el],.4,r,.4);}catch(e){}};
 function iplik(k,A,B){const q=iplikAyar(A,B),y=pay(k),d={k,A,B,ax:P.x,az:P.z,z:Z,p:P,n:0,t:-9,son:null,yer:[],merkez:/^(ground|leap|curse)$/.test(A.a),
  vur(e){if(d.merkez||d.n>=q[0]||d.z!==Z||T0()-d.t<(d.n?q[3]:0)||q[3]<.3&&(e===d.son||d.yer.some(w=>dist(w[0],w[1],e.x,e.z)<1.5)))return;d.son=e;d.patla(e.x,e.z,Math.atan2(e.x-P.x,e.z-P.z),e);},
  patla(x,z,yon,e){if(d.n>=q[0]||d.z!==Z||!P||P.dead)return;const m=(d.n?q[2]:q[1])*WB*y[1],bek=.07+(q[3]<.3?d.n*.09:0);d.n++;d.t=T0();d.yer.push([x,z]);S.oz++;iz(A.a==='proj'||A.a==='chain'||A.a==='ground'?d.ax:P.x,A.a==='proj'||A.a==='chain'||A.a==='ground'?d.az:P.z,x,z,A.sk.el,B.sk.el);
   after(bek,()=>{if(d.z!==Z||!P||P.dead)return;const s=Object.assign({},B,{key:k,pk:olcek(B,m),echo:0,combo:null,oz870:1});s.total=topla(s.pk);try{OZ[B.a](s,x,z,yon||0,e||null,Math.sqrt(s.area||1));}catch(err){S.err++;console.warn('dikis870 öz',B.a,err);}});},
  /* kimseye değmese de dikiş boşa gitmez: öz taşıyanın bittiği yerde açılır */
  basla(){d.ax=P.x;d.az=P.z;const f=P.face,g=aimTarget(A.range||12),p=A.p,al=Math.sqrt(A.area||1),bos=(t,x,z)=>after(t,()=>{if(!d.n){const X=typeof x==='function'?x():[x,z];if(X)d.patla(X[0],X[1],f,null);}}),ileri=r=>[P.x+Math.sin(f)*r,P.z+Math.cos(f)*r];
   if(/^(arc|line|cone)$/.test(A.a)){const X=ileri((p.r||p.len||3)*al*.7);bos(.5,X[0],X[1]);}else if(A.a==='circle')bos(.4,P.x,P.z);else if(A.a==='chain'){const X=tpos(g,5);bos(.35,X[0],X[1]);}
   else if(/^(dash|whirl|orbit)$/.test(A.a))bos(A.a==='dash'?.36:.7,()=>[P.x,P.z]);else if(A.a==='rain'||A.a==='wall'||A.a==='totem'){const X=tpos(g,A.a==='totem'?3:5);bos(.7,X[0],X[1]);}}};
  return d;}
 const T0=()=>T;
 if(AK){
  ON.add('hit',(e,s)=>{const d=s&&s.dk870;if(d)d.vur(e);},-900,'dikis870');
  {const _k=killProj;killProj=function(i){const p=PROJ[i],d=p&&p.own==='p'&&p.s&&p.s.dk870,x=p&&p.x,z=p&&p.z,a=p&&p.ang;const r=_k.apply(this,arguments);if(d&&!d.n&&d.z===Z)after(.01,()=>{if(!d.n)d.patla(x,z,a,null);});return r;};}
  /* mermi iki renkli uçar: özün elementi yanında ikinci bir baş */
  {const _s=SPELL282.track;SPELL282.track=function(p){const r=_s.apply(this,arguments);if(p&&p.c870===undefined){p.c870=null;const d=p.own==='p'&&p.s&&p.s.dk870;if(d&&p.m)CIFT.push(p);}return r;};}
  for(const a of['ground','leap','curse']){const o=ARCH[a];ARCH[a]=function(s,t){const d=s&&s.dk870;if(!d)return o.apply(this,arguments);const f=P.face,X=s.p.self?[P.x,P.z]:tpos(t,a==='curse'?5:6),r=o.apply(this,arguments);
   if(a==='ground')after((s.p.delay||.3)+.05,()=>d.patla(X[0],X[1],f,null));
   else if(a==='leap'){const q=P.leap;if(q)after(q.dur+.05,()=>d.patla(q.x1,q.z1,f,null));}
   else after(.3,()=>{const R=s.p.r*Math.sqrt(s.area),L=Z.enemies.filter(e=>!e.dead&&dist(e.x,e.z,X[0],X[1])<R+e.r).sort((p,q)=>q.hp-p.hp).slice(0,3);if(!L.length)d.patla(X[0],X[1],f,null);L.forEach((e,i)=>after(i*.14,()=>d.patla(e.x,e.z,Math.atan2(e.x-P.x,e.z-P.z),e)));});
   return r;};}
 }
 const CIFT=[];function cift(){for(const p of CIFT){const d=p.s.dk870;if(PROJ.includes(p)&&on773())bicim({tip:'mermi',el:d.B.sk.el,ana:p.m,x:.2,y:.14,z:-.62,sx:.3,sz:.82,omur:9,kal:1,izle:()=>PROJ.includes(p)?{x:.2+.12*Math.sin(p.life*26),z:-.62}:null});}CIFT.length=0;}

 /* ---------- öz: ikinci beceri, bir noktada ---------- */
 const alanVur=(s,f,o)=>{let n=0;for(const e of Z.enemies.slice())if(!e.dead&&f(e.x-o.fx,e.z-o.fz,e.r||.3))dealHit(e,s,1,Object.assign({kb:3,noLuck:n++>2},o));};
 const donen=(s,x,z,r,n,ara,m)=>{bicim({tip:'girdap',el:s.sk.el,x,z,r:r*1.04,omur:n*ara+.1,kal:1});const h=Object.assign({},s,{pk:olcek(s,m)});for(let i=0;i<n;i++)after(i*ara+.02,()=>{if(!P||P.dead)return;if(!(i%2))sfx('swing');hitArea(x,z,r,h,1,{kb:1});});};
 const OZ={
  circle(s,x,z,y,e,al){const r=s.p.r*al*.85;halka(x,z,r,s.sk.el,{boy:Math.min(1.8,.45+r*.2),omur:.72});circleAt(x,z,s,r,1);},
  arc(s,x,z,y,e,al){const p=s.p,r=p.r*al*1.05,h=Math.min(3.05,p.arc/2+.12),ox=x-Math.sin(y)*.9,oz=z-Math.cos(y)*.9;bicim({tip:'yay',el:s.sk.el,x:ox,z:oz,r:r*1.03,yon:y,h,g:1,omur:.44});halka(ox+Math.sin(y)*r*.5,oz+Math.cos(y)*r*.5,r*.5,s.sk.el,{omur:.42});sfx('swing');
   alanVur(s,(dx,dz,q)=>{const d=Math.hypot(dx,dz);return d<r+q&&(d<.6||Math.abs(angDiff(Math.atan2(dx,dz),y))<h);},{fx:ox,fz:oz});breakAt(x,z,r*.6);},
  cone(s,x,z,y,e,al){const p=s.p,r=p.r*al*.9,ox=x-Math.sin(y)*.9,oz=z-Math.cos(y)*.9,el=s.sk.el;bicim({tip:'koni',el,x:ox,z:oz,r:r*1.03,yon:y,h:p.arc/2+.16,omur:.6});if(el==='fire')SPELL282.breath(ox,oz,y,r,p.arc);sfx(el==='fire'?'fire':el==='cold'?'ice':'swing');
   alanVur(s,(dx,dz,q)=>{const d=Math.hypot(dx,dz);return d<r+q&&(d<1.1||Math.abs(angDiff(Math.atan2(dx,dz),y))<p.arc/2+.2);},{fx:ox,fz:oz});},
  line(s,x,z,y,e,al){const l=s.p.len*al,w=s.p.w*al,ox=x-Math.sin(y)*.9,oz=z-Math.cos(y)*.9,fx=Math.sin(y),fz=Math.cos(y);bicim({tip:'hat',el:s.sk.el,x:ox,z:oz,sx:w*1.7,sz:l+.3,yon:y,en:l,g:4.2,h:.55,omur:1});sfx('slam');shake(.15);
   alanVur(s,(dx,dz,q)=>{const a=dx*fx+dz*fz;return a>-.4&&a<l+q&&Math.abs(dx*fz-dz*fx)<w/2+q;},{fx:ox,fz:oz});},
  proj(s,x,z,y,e,al){const p=s.p,n=clamp((s.proj||1)+2,3,5),h=Object.assign({},s,{pk:olcek(s,.5)});let a0=y,bd=8;for(const o of Z.enemies){if(o.dead||o===e)continue;const d=dist(o.x,o.z,x,z);if(d<bd){bd=d;a0=Math.atan2(o.x-x,o.z-z);}}
   sfx(p.kind==='fireball'?'fire':p.kind==='bolt'?'zap':p.kind==='ice'?'ice':'arrow');bicim({tip:'patla',el:s.sk.el,x,z,y:.8,r:1.1,omur:.3});if(p.expl){halka(x,z,p.expl*al*1.12,s.sk.el,{boy:1.1,omur:.6});hitArea(x,z,p.expl*al,s,.85,{kb:3});}else if(e&&!e.dead)dealHit(e,s,.9,{fx:P.x,fz:P.z,kb:2});
   for(let i=0;i<n;i++){const a=a0+i/n*6.283;spawnProj({kind:p.kind||'arrow',x:x+Math.sin(a)*.4,z:z+Math.cos(a)*.4,y:1,ang:a,spd:p.spd||18,life:.5,own:'p',s:h,r:.28,pierce:Math.min(2,s.pierce||0),bounce:s.bounce||0,expl:p.expl?p.expl*.8:undefined,hit:new Set(e?[e]:[])});}},
  chain(s,x,z,y,e){const G=new Set(),pts=[[x,1.3,z]],el=s.sk.el;let c=e&&!e.dead?e:nearestEnemy(x,z,6),n=(s.chains||3)+1;const L=[];while(c&&n-->0){G.add(c);L.push(c);pts.push([c.x,1,c.z]);let b=null,bd=5.5;for(const o of Z.enemies){if(o.dead||G.has(o))continue;const d=dist(o.x,o.z,c.x,c.z);if(d<bd){bd=d;b=o;}}c=b;}
   sfx('zap');if(L.length){try{if(on773())DIL773.serit(pts.length>1&&L[0]===e?pts.slice(1).length>1?pts.slice(1):[[x,6,z],...pts.slice(1)]:pts,el==='phys'?'light':el,.23,.3,.34);else boltFx(pts,ELFX[el]);}catch(_){}}else halka(x,z,1.4,el,{omur:.4});
   L.forEach((o,i)=>{bicim({tip:'patla',el,x:o.x,z:o.z,y:.9,r:.95,omur:.34});dealHit(o,s,1,{noLuck:i>1});});},
  ground(s,x,z){const p=s.p;s.p=Object.assign({},p,{self:0,after:0,delay:clamp((p.delay||.4)*.6,.15,.6),r:p.r*.85});ARCH.ground(s,{x,z});},
  leap(s,x,z,y,e,al){const r=s.p.r*al*.95,el=s.sk.el;bicim({tip:'hedef',el,x,z,r,omur:.18});after(.16,()=>{halka(x,z,r,el,{boy:1.1,omur:.75});elBurst(x,.2,z,el,1.4);impactDecal(TEX.crack,x,z,r*1.6,0xffffff,.8,10);sfx('slam');shake(.28);hitArea(x,z,r,s,1,{kb:5});});},
  dash(s,x,z,y,e,al){const p=s.p,el=s.sk.el;if(p.blink)return OZ.circle(Object.assign(s,{p:Object.assign({},p,{r:p.nova*1.5})}),x,z,y,e,al);if(p.back)return OZ.proj(Object.assign(s,{p:{kind:'arrow',spd:24},proj:p.volley||3}),x,z,y,e,al);
   const l=p.dist*.9,w=(p.w||1.4)*1.2,fx=Math.sin(y),fz=Math.cos(y),ox=x-fx*l*.4,oz=z-fz*l*.4;bicim({tip:'hat',el,x:ox,z:oz,sx:w*1.1,sz:l,yon:y,en:l,g:5,h:.45,omur:.6});slashFx(x,z,y,ELFX[el],2.6,true);sfx('leap');alanVur(s,(dx,dz,q)=>{const a=dx*fx+dz*fz;return a>-.4&&a<l+q&&Math.abs(dx*fz-dz*fx)<w/2+q;},{fx:ox,fz:oz});},
  whirl(s,x,z,y,e,al){donen(s,x,z,s.p.r*al*.95,6,.2,1);},
  orbit(s,x,z,y,e,al){donen(s,x,z,(s.p.r+.6)*al*.95,6,.26,.9);},
  rain(s,x,z){const p=s.p;s.p=Object.assign({},p,{n:Math.max(4,Math.round(p.n*.55)),r:p.r*.8,dur:p.dur*.7});ARCH.rain(s,{x,z});},
  wall(s,x,z){const p=s.p;s.p=Object.assign({},p,{line:0,n:p.ring?p.n:Math.max(3,Math.round(p.n*.6)),t:(p.t||3)*.6,ring:p.ring?p.ring*.8:0});ARCH.wall(s,{x,z});},
  totem(s,x,z,y,e,al){if(blocked(x,z,.3)){const q=freeSpot(Z,x,z);if(q&&dist(q.x,q.z,x,z)<3){x=q.x;z=q.z;}else return OZ.circle(Object.assign(s,{p:{r:2.6}}),x,z,y,e,al);}s.p=Object.assign({},s.p,{dur:(s.p.dur||8)*.4});ARCH.totem(s,{x,z});},
  trap(s,x,z){ARCH.trap(s,{x,z});},
  curse(s,x,z){ARCH.curse(s,{x,z});}
 };

 /* ---------- dikiş izi: iki renkli çapraz dikiş, tek çizim ---------- */
 const IZ=[],IN=72,RNK={phys:0xffbe62,fire:0xff5a10,cold:0x3aa0ff,light:0x9a5cff};let izM=null;const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_p=new THREE.Vector3(),_o=new THREE.Vector3(),_y=new THREE.Vector3(0,1,0),_c=new THREE.Color();
 function izKur(){const g=new THREE.BufferGeometry(),V=[],I=[],serit=(a,L,w)=>{const c=Math.cos(a),s=Math.sin(a),i=V.length/3;for(const[u,v]of[[-w,-L],[w,-L],[w,L],[-w,L]])V.push(u*c+v*s,0,v*c-u*s);I.push(i,i+2,i+1,i,i+3,i+2);};
  serit(0,.27,.022);serit(.72,.2,.042);serit(-.72,.2,.042);g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setIndex(I);
  izM=new THREE.InstancedMesh(g,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false,toneMapped:false}),IN);izM.frustumCulled=false;izM.renderOrder=5;izM.name='dikis870';izM.count=0;izM.instanceMatrix.setUsage(THREE.DynamicDrawUsage);izM.setColorAt(0,_c);scene.add(izM);}
 function koyIz(x,z,yon,t0,om,el,b){if(IZ.length>=IN)IZ.shift();IZ.push({x,z,yon,t:-t0,om,c:RNK[el]||RNK.phys,b,h:(typeof gY10==='function'?gY10(x,z)||0:0)+.1});}
 function iz(x0,z0,x1,z1,ea,eb){if(!AK)return;const L=Math.hypot(x1-x0,z1-z0),y=Math.atan2(x1-x0,z1-z0),n=Math.min(LOW?9:16,Math.floor((L-.9)/.55));for(let i=0;i<n;i++){const k=(i+.5)/n;koyIz(lerp(x0,x1,k)+(L>1?(x1-x0)/L*.3*(1-k):0),lerp(z0,z1,k)+(L>1?(z1-z0)/L*.3*(1-k):0),y,k*.12,.85,i%2?eb:ea,1);}
  for(let i=0;i<8;i++){const a=i/8*6.283;koyIz(x1+Math.sin(a)*1.05,z1+Math.cos(a)*1.05,a+Math.PI/2,.1+i*.012,.95,i%2?eb:ea,1.15);}}
 let son=0;function izle(){if(!izM)izKur();const n=performance.now()/1000,dt=Math.min(.05,Math.max(0,n-son));son=n;let k=0;for(let i=IZ.length-1;i>=0;i--){const q=IZ[i];q.t+=dt;if(q.t>=q.om)IZ.splice(i,1);}
  for(const q of IZ){if(q.t<0)continue;const g=Math.min(1,q.t/.1),c=Math.max(0,1-Math.max(0,q.t-q.om*.62)/(q.om*.38)),s=q.b*(g<1?g*1.25:1+.25*Math.max(0,1-(q.t-.1)/.1))*(.25+.75*c);_q.setFromAxisAngle(_y,q.yon);_p.set(q.x,q.h,q.z);_o.set(s*c,1,s);_m.compose(_p,_q,_o);izM.setMatrixAt(k,_m);izM.setColorAt(k,_c.setHex(q.c));k++;}
  izM.count=k;izM.instanceMatrix.needsUpdate=true;if(izM.instanceColor)izM.instanceColor.needsUpdate=true;}
 return{AK,EN,S,AD,uygun,mi,ayir,anahtar,ac,esle,benim,kaynak,iplikAyar,OZ,IP,IZ,get at(){return AT;}};
})();
