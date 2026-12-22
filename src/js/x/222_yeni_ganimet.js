/* 222 · Yol kıyafetinden mahzen ustalığına: sekiz sınıf için 160 yeni ekipman.
   Parça havuzu il, nadirlik ve sınıftan seçilir; düşüş sayısı ve atılan özellikler sabit. */
const GEAR222Ready=new Set(['weapon','armor','helm']);
// Stock kalıplarına yeni silüet; nadirlik rulu ve eski seri ayrı kalır.
const SPEAR241=['Kül Harmanı','Vardek’in Tırnağı','Yarık Güneş'];
const BOW242=['Yel Sürgünü','Ayaz Dişi','Kırık Ayın Yayı'];
const CHAIN243={armor:'Çan Dökümcüsünün Göğüslüğü',helm:'Çan Dökümcüsünün Miğferi'};
const DANCE245=['Çırak Adımı','Kör Ayna','Ay Tutulmasının İkizi'];
const STORM246=['Gök Sürgünü','Dolu Çatalı','Göğün Açık Gözü'];
const EXTRA247={
 sovalye:['Kömür Usturası','Kemer Yaran','Ocakların Mührü'],
 bekci:['Kör Çekül','Yarma Çanı','Kilitlerin Fermanı'],
 arbalet:['Kuru Eşik','Siper Mandalı','Kör Mazgalın Yayı'],
 rahip:['Kül Orağı','Boş Çanın Orakçısı','Son Kandilin Tırpanı']
};
const KALIP247={...EXTRA247,rahibe:SPEAR241,avci:BOW242,dansci:DANCE245,cadi:STORM246};
const ARMOR248={
 sovalye:{armor:'Örs Naibinin Plakası',helm:'Çatlak Örsün Tacı'},
 avci:{armor:'Akdağ Avcısının Derisi',helm:'Akdağ’ın Çatalı'},
 arbalet:{armor:'Kuşatma Makarası',helm:'Sürgülü Siper'},
 rahibe:{armor:'Mabet Yürüyüşü',helm:'Nöbet Yayı'},
 dansci:{armor:'Yarım Ayın Dokuması',helm:'Son Dönüşün Yüzlüğü'},
 cadi:{armor:'Gök Yarığının Cübbesi',helm:'Paratoner Tacı'},
 rahip:{armor:'Son Defin Cübbesi',helm:'Kemik Kandil'}
};
const GEAR222={
 sovalye:{m:'sword',armor:['İsli Çırak Yeleği','Kırık Kayış Göğüslüğü','Dövme Ocak Zırhı','Körükçü Muhafazası','Kor Nöbetçisi Plakası','Sönmeyen Ocağın Zırhı'],helm:['Yamalar Başlığı','Yarım Demir Siper','Körükçü Tolgası','Kor Alınlığı','Ocak Muhafızı Miğferi','Kül Hükümdarının Siperliği'],weapon:['Çentikli Demir','Körük Ağzı','Perçin Usturası','Yemin Palası','Ocak Dilimi','Körüğün Yemini','Kara Örsün Dişi','Sönmeyen Ocağın Ağzı']},
 bekci:{m:'flail',armor:['Hamal Omuzluğu','Kapı İşçisi Kuşağı','Sarnıç Göğüslüğü','Düğüm Bekçisi Zırhı','Mühür Kırılmazı','Yedinci Kapının Zırhı'],helm:['İpçi Başlığı','İsli Burunluk','Sarnıç Siperi','Düğüm Miğferi','Kilittaşının Tacı','Yedinci Kapının Miğferi'],weapon:['Kuyu Çekülü','Kırık Kilit','Hamalın Ağırlığı','Sarnıç Çanı','Düğüm Sökücü','Mühür Tokmağı','Yedinci Sürgü','Kapanmayan Kapı']},
 avci:{m:'bow',armor:['Yırtık Patika Derisi','Kavak Kabuğu Yeleği','Sessiz Koru Kürkü','Sis İzleyeni Göğüslüğü','Gece Koru Dikişi','Ayaz İzinin Derisi'],helm:['Diken Başörtüsü','Patika Gölgelisi','Koru Maskesi','Sis Gözlüğü','Gece Korusu Kapüşonu','Ayazın Boynuzları'],weapon:['Düğümlü Dal','Çalı Gergisi','Kavak Kıvrımı','Saz Okçusu','Koru Dişleri','Sis Eşiği','Boynuz Ayı','Ayazın Nefesi']},
 arbalet:{m:'xbow',armor:['İs Lekeli Önlük','Kundakçı Yeleği','Siper Katmanı','Kesik Mazgal Zırhı','Sur Ateşi Göğüslüğü','Burcun Son Muhafazası'],helm:['Çırak Siperliği','Kundakçı Başlığı','Demir Gözlük','Mazgal Sayvanı','Sur Ateşi Miğferi','Burcun Kör Gözü'],weapon:['Eğri Kundak','Tahta Mafsal','Döküm Teli','İsli Mazgal','Tunç Makarası','Sur Nöbeti','Burç Dişlisi','Karanlık Mazgal']},
 rahibe:{m:'spear',armor:['Yıpranmış Nöbet Gömleği','Mabet İşçisi Sargısı','Basamak Zırhı','Yemin Dokuması','Alacakaranlık Sancağı','Son Nöbetin Zırhı'],helm:['Çatlak Alınlık','Yol Yemini Başlığı','Mabet Yüzlüğü','Gümüş Siper','Alacakaranlık Miğferi','Son Nöbetin Hâlesi'],weapon:['Sökük Gönder','Nöbetçi Ucu','Üç Perçin','Basamak Kargısı','Yemin İğnesi','Mabet Dişi','Sancağın Ucu','Son Nöbet']},
 dansci:{m:'blades',armor:['Sökük Prova Yeleği','Perde Arkası Dokuması','Çapraz İpek','Gölge Adım Zırhı','Kırık Sahnenin İpliği','Son Perdenin Zırhı'],helm:['Mat Yüz Örtüsü','Prova Bandı','Kırpık Ayna Maskesi','Çapraz Yüzlük','Sahnenin Kırıkları','Son Perde Maskesi'],weapon:['Mat Cam Çifti','Prova Kancası','Kırpık Kenar','Çapraz Kesi','Sahne Hilalleri','Kırığın Yankısı','Gölgeli Düet','Son Perdenin İkizi']},
 cadi:{m:'wand',armor:['Yamalı Yağmur Gömleği','Sargı Dokuması','Çatlak Bulut Örtüsü','Şimşek Çözgüsü','Fırtına Damgası','Yarılan Göğün Cübbesi'],helm:['Yağmur Başörtüsü','Keten Siper','Bulutçunun Düğümleri','Şimşek Çemberi','Fırtına Çatlağı','Yarılan Göğün Tacı'],weapon:['Islak Çıra','Bağlı Budak','Dolu Çentiği','Bulut İğnesi','Yağmur Çatalı','Şimşeğin Düğümü','Fırtına Yarası','Yarılan Göğün İğnesi']},
 rahip:{m:'scythe',armor:['İsli Mezarcı Bezi','Kuru Keçe Örtü','Sükût Kuşağı','Gölgeli Kefen','Solgun Ayin Zırhı','Kanın Son Yemini'],helm:['Kaba Keçe Başlık','Mezar Ağızlığı','Sükût Kukuletası','Gömü Maskesi','Solgun Ayin Yüzlüğü','Kızıl Sükût Tacı'],weapon:['Kuru Orak','Mezarcının Çentiği','Kemik Bağı','Sessizlik Biçeni','Kefen Kancası','Solgun Hilal','İkinci Defin','Kanın Son Nöbeti']}
};
{
 const levels=[2,4,7,11,17,24],rarities=[0,0,1,1,2,3],
       weaponLv=[2,4,6,8,11,15,20,26],weaponR=[0,0,0,1,1,2,2,3];
 for(const [cls,ref] of Object.entries(GEAR222)){
  Object.freeze(ref.armor);Object.freeze(ref.helm);Object.freeze(ref.weapon);Object.freeze(ref);
  for(const slot of ['armor','helm','weapon'])ref[slot].forEach(n=>GEARBASE222.set(n,{n,...(slot==='weapon'?{cls,m:ref.m}:{})}));
 }
 for(const n of SPEAR241)GEARBASE222.set(n,{n,cls:'rahibe',m:'spear'});
 for(const n of BOW242)GEARBASE222.set(n,{n,cls:'avci',m:'bow'});
 for(const n of Object.values(CHAIN243))GEARBASE222.set(n,{n});
 for(const n of DANCE245)GEARBASE222.set(n,{n,cls:'dansci',m:'blades'});
 for(const n of STORM246)GEARBASE222.set(n,{n,cls:'cadi',m:'wand'});
 for(const [cls,list] of Object.entries(EXTRA247))for(const n of list)GEARBASE222.set(n,{n,cls,m:GEAR222[cls].m});
 for(const pair of Object.values(ARMOR248))for(const n of Object.values(pair))GEARBASE222.set(n,{n});
 Object.freeze(GEAR222);
 // Eşsiz/mitik üreticiler içte sıradan kalıp çeker; bu geçici kalıp koleksiyona girmez.
 let named=0;
 const myth=makeMythic,chase=makeChase;
 makeMythic=function(){named++;try{return myth.apply(this,arguments);}finally{named--;}};
 makeChase=function(){named++;try{return chase.apply(this,arguments);}finally{named--;}};
 const prior=makeGear;
 makeGear=function(){
  const it=prior.apply(this,arguments),cls=P?.cls,ref=GEAR222[cls],slot=it?.slot;
  if(named||!ref||it?.kind!=='gear'||!GEAR222Ready.has(slot)||it.il<2||it.rar>3||
     it.uid||it.set||it.setId||it.fate||it.bound||
     (slot==='weapon'&&(it.cls!==cls||it.m!==ref.m)))return it;
  // UID bazlı dağıtım: aynı RNG akışı, kat tablosu, istatistik ve zanaat temeli.
  let h=Math.imul(it.id^0x461de93,0x7feb352d);h=Math.imul(h^(h>>>15),0x846ca68b);h=(h^(h>>>16))>>>0;
  let tier,n;
  if(h%100>=55){
   const extra=KALIP247[cls];
   const gilded=cls==='bekci'?CHAIN243:ARMOR248[cls];
   if(gilded?.[slot]&&it.rar===3&&it.il>=24&&h%100<70){tier=6;n=gilded[slot];}
   else{
    if(!extra||slot!=='weapon'||h%100>=70)return it;
    const j=it.rar===3&&it.il>=26?2:it.rar>=1&&it.il>=11?1:0;
    tier=8+j;n=extra[j];
   }
  }else{
   const lv=slot==='weapon'?weaponLv:levels,rr=slot==='weapon'?weaponR:rarities;
   tier=lv.length-1;
   while(tier>=0&&(it.il<lv[tier]||it.rar<rr[tier]))tier--;
   if(tier<0)return it;
   if(tier>0&&((h>>>8)%100)<22)tier--;
   n=ref[slot][tier];
  }
  const from=it.base;
  it.km222={cls,slot,tier,from};it.base=n;
  if(it.rar===0)it.name=n;
  else if(it.rar===1&&it.name.endsWith(from))it.name=it.name.slice(0,-from.length)+n;
  return it;
 };
}
