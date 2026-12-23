/* Tekli ve çift ekipman · tek giydirme kancası. İsim, özellik ve kayıt üretilmez.
   Eşyanın sabit taban adı + nadirliği görünümü seçer; karışık çiftler de bağımsızdır. */
let hazirla183=null,giysi183=null;
{
 const previous=eq170,gear183=Object.create(null);
 function pair183(prefix,url,armor,helm,min,max,cls='sovalye',strict=false){
  const slots=gear183[cls]||(gear183[cls]={armor:Object.create(null),helm:Object.create(null)});
  const pack={prefix,url,armor,helm,min,max,strict,ready:null,bad:false,asset:null,q:null};
  if(armor)slots.armor[armor]=pack;
  if(helm)slots.helm[helm]=pack;
 }
 pair183('Kiyamet','assets/hero/kiyamet.glb?v=915ed2db','Kıyamet Plakası','Kıyamet Miğferi',2,Infinity);
 pair183('Pul','assets/hero/pul.glb?v=60d4d4bc','Pul Zırh','Çelik Tolga',0,1);
 pair183('Ejder','assets/hero/ejder.glb?v=18aa87e4','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3);
 pair183('Sarnic','assets/hero/sarnic.glb?v=879f8230','Kül Levha','Kül Dökme Miğfer',2,3,'bekci');
 pair183('KulTaci','assets/hero/kultaci.glb?v=c96c002c',null,'Kül Tacı',3,3,'cadi');
 pair183('IsPerdesi','assets/hero/isperdesi.glb?v=44be314f','Gölge Derisi','Gölge Maskesi',2,3,'arbalet');
 pair183('KorIzi','assets/hero/korizi.glb?v=a0ea3b32','Kuzgun Zırhı','Kurt Postu Başlık',2,3,'avci');
 pair183('AyKirigi','assets/hero/aykirigi.glb?v=6ee64efe','Kılıç Dansçısı Yeleği','Gece Kapüşonu',2,3,'dansci');
 pair183('OcakSancagi','assets/hero/ocaksancagi.glb?v=1b9d150a','Kral Muhafız Zırhı','Kıyamet Miğferi',2,3,'rahibe');
 pair183('GeceMuhru','assets/hero/gecemuhru.glb?v=abcfeb34','Mühür Zırhı','Yıldız Hâlesi',2,3,'rahip');
 pair183('YildizYarigi','assets/hero/yildizyarigi.glb?v=5b469280','Yıldız Örtüsü','Yıldız Hâlesi',2,3,'cadi');
 pair183('KapiMuhru','assets/hero/kapimuhru.glb?v=2cca1052','Kral Muhafız Zırhı','Kıyamet Miğferi',2,3,'bekci');
 pair183('PatikaDerisi','assets/hero/patikaderisi.glb?v=e3a214b2','Avcı Yeleği','Gezgin Başlığı',0,1,'avci');
 pair183('SiperKusagi','assets/hero/siperkusagi.glb?v=507351d0','Pul Zırh','Çelik Tolga',0,1,'arbalet');
 pair183('ProvaIzi','assets/hero/provaizi.glb?v=44a68f18','Avcı Yeleği','Gezgin Başlığı',0,1,'dansci');
 pair183('IlkNobet','assets/hero/ilknobet.glb?v=148ed51e','Pul Zırh','Çelik Tolga',0,1,'rahibe');
 pair183('BulutCozgusu','assets/hero/bulutcozgusu.glb?v=f6273e98','Ayin Cübbesi','Ayin Taçlığı',0,1,'cadi');
 pair183('IsciDemiri','assets/hero/iscidemiri.glb?v=50e5811e','Zincir Zırh','Demir Miğfer',0,1,'bekci');
 pair183('KeceMuhur','assets/hero/kecemuhur.glb?v=4b1dc42e','Yırtık Cübbe','Rahip Kukuletası',0,1,'rahip');
 pair183('CirakDemiri','assets/hero/cirakdemiri.glb?v=62171d09','Zincir Zırh','Demir Miğfer',0,1);
 pair183('KizilDis','assets/hero/kizildis.glb?v=6b856e1b','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3,'rahibe');
 pair183('SessizPusu','assets/hero/sessizpusu.glb?v=bab1c81a','Gölge Derisi','Gölge Maskesi',2,3,'avci');
 pair183('KirikAyna','assets/hero/kirikayna.glb?v=ea9bb8b0','Gölge Derisi','Gölge Maskesi',2,3,'dansci');
 pair183('RuhDugumu','assets/hero/ruhdugumu.glb?v=24745770','Ruh Cübbesi','Mühürlü Başlık',2,3,'rahip');
 pair183('TahkimMuhru','assets/hero/tahkimmuhru.glb?v=08d08e62','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3,'arbalet');
 pair183('KM20_Sovalye_Yol','assets/hero/km20_sovalye_yol.glb?v=b63e43a2','Deri Yelek','Deri Başlık',0,1,'sovalye',true);
 pair183('KM20_Sovalye_Kor','assets/hero/km20_sovalye_kor.glb?v=fd9e30e4','Kül Levha','Kül Dökme Miğfer',2,3,'sovalye',true);
 pair183('KM20_Sovalye_Gun','assets/hero/km20_sovalye_gun.glb?v=87c230b9','Kral Muhafız Zırhı','Yıldız Hâlesi',2,3,'sovalye',true);
 pair183('km20_rahibe_gecit','assets/hero/km20_rahibe_gecit.glb?v=31b65f6a','Zincir Zırh','Demir Miğfer',0,1,'rahibe',true);
 pair183('km20_rahibe_oluk','assets/hero/km20_rahibe_oluk.glb?v=ff0a6b4c','Kül Levha','Kül Dökme Miğfer',2,3,'rahibe',true);
 pair183('km20_rahibe_yemin','assets/hero/km20_rahibe_yemin.glb?v=9101518e','Mühür Zırhı','Yıldız Hâlesi',2,3,'rahibe',true);
 pair183('km20_rahibe_mabet','assets/hero/km20_rahibe_mabet.glb?v=4b3036fb','Kül Rahibi Cübbesi','Kül Tacı',2,3,'rahibe',true);
 pair183('km20_cadi_ruzgar','assets/hero/km20_cadi_ruzgar.glb?v=a0476dbd','Yırtık Cübbe','Rahip Kukuletası',0,1,'cadi',true);
 pair183('km20_cadi_tufan','assets/hero/km20_cadi_tufan.glb?v=3fd5dfb2','Ayin Zırhı','Demir Miğfer',0,1,'cadi',true);
 pair183('km20_cadi_sarmal','assets/hero/km20_cadi_sarmal.glb?v=8734eb23','Ruh Cübbesi','Mühürlü Başlık',2,3,'cadi',true);
 pair183('km20_cadi_gece','assets/hero/km20_cadi_gece.glb?v=64eb4f62','Mühür Zırhı','Gece Kapüşonu',2,3,'cadi',true);
 pair183('km20_cadi_simsek','assets/hero/km20_cadi_simsek.glb?v=31ce6dac','Kül Rahibi Cübbesi','Gölge Maskesi',2,3,'cadi',true);
 pair183('KM20_Bekci_Sefer','assets/hero/km20_bekci_sefer.glb?v=3821a447','Avcı Yeleği','Gezgin Başlığı',0,1,'bekci',true);
 pair183('KM20_Bekci_Pul','assets/hero/km20_bekci_pul.glb?v=063d27be','Pul Zırh','Çelik Tolga',0,1,'bekci',true);
 pair183('KM20_Bekci_Halka','assets/hero/km20_bekci_halka.glb?v=15276951','Mühür Zırhı','Mühürlü Başlık',2,3,'bekci',true);
 pair183('KM20_Bekci_Sirt','assets/hero/km20_bekci_sirt.glb?v=15d239fa','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3,'bekci',true);
 pair183('Km20_Avci_Yaban','assets/hero/km20_avci_yaban.glb?v=40b01e36','Deri Yelek','Deri Başlık',0,1,'avci',true);
 pair183('Km20_Avci_Alabalik','assets/hero/km20_avci_alabalik.glb?v=0b87e5a1','Pul Zırh','Çelik Tolga',0,1,'avci',true);
 pair183('Km20_Avci_Guve','assets/hero/km20_avci_guve.glb?v=dcd89e4b','Kılıç Dansçısı Yeleği','Gece Kapüşonu',2,3,'avci',true);
 pair183('Km20_Avci_Omurga','assets/hero/km20_avci_omurga.glb?v=f6d83627','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3,'avci',true);
 pair183('Km20_Arbalet_Ulak','assets/hero/km20_arbalet_ulak.glb?v=2d5b54ba','Avcı Yeleği','Gezgin Başlığı',0,1,'arbalet',true);
 pair183('Km20_Arbalet_Civi','assets/hero/km20_arbalet_civi.glb?v=52f3820a','Zincir Zırh','Demir Miğfer',0,1,'arbalet',true);
 pair183('Km20_Arbalet_Kuzgun','assets/hero/km20_arbalet_kuzgun.glb?v=6d59f597','Kuzgun Zırhı','Kurt Postu Başlık',2,3,'arbalet',true);
 pair183('Km20_Arbalet_Burc','assets/hero/km20_arbalet_burc.glb?v=c4240ecb','Kral Muhafız Zırhı','Kıyamet Miğferi',2,3,'arbalet',true);
 pair183('km20_dansci_ilmek','assets/hero/km20_dansci_ilmek.glb?v=1b6a52d1','Deri Yelek','Deri Başlık',0,1,'dansci',true);
 pair183('km20_dansci_perde','assets/hero/km20_dansci_perde.glb?v=bc0bad3d','Ayin Cübbesi','Ayin Taçlığı',0,1,'dansci',true);
 pair183('km20_dansci_tuy','assets/hero/km20_dansci_tuy.glb?v=642fad67','Kuzgun Zırhı','Kurt Postu Başlık',2,3,'dansci',true);
 pair183('km20_dansci_girdap','assets/hero/km20_dansci_girdap.glb?v=8adaab41','Ruh Cübbesi','Mühürlü Başlık',2,3,'dansci',true);
 pair183('km20_dansci_raks','assets/hero/km20_dansci_raks.glb?v=e7628c37','Yıldız Örtüsü','Yıldız Hâlesi',2,3,'dansci',true);
 pair183('km20_rahip_sukut','assets/hero/km20_rahip_sukut.glb?v=6d4c5e61','Ayin Cübbesi','Ayin Taçlığı',0,1,'rahip',true);
 pair183('km20_rahip_cenaze','assets/hero/km20_rahip_cenaze.glb?v=2b4f19cd','Ayin Zırhı','Demir Miğfer',0,1,'rahip',true);
 pair183('km20_rahip_yildiz','assets/hero/km20_rahip_yildiz.glb?v=e33f936b','Yıldız Örtüsü','Gece Kapüşonu',2,3,'rahip',true);
 pair183('km20_rahip_kizil','assets/hero/km20_rahip_kizil.glb?v=73669252','Kül Rahibi Cübbesi','Kül Tacı',2,3,'rahip',true);
 // Tek indirme yolu 744: düşerse yeniden denenir, inene kadar üstteki önceki görünüm kalır.
 function indir183(pack,cb){
  const loader=glbLoader();if(!loader)return;
  if(!pack.q||pack.q.st===4||cb)pack.q=GORSEL744.iste('zirh:'+pack.prefix,(tm,no)=>loader.load(pack.url,tm,undefined,no),asset=>{pack.asset=asset;if(cb)cb();});
 }
 function kur183(pack,reference){
  const asset=pack.asset,fail=()=>{pack.bad=true;pack.asset=null;console.warn('zirh183',pack.prefix);};
   const armor=pack.armor&&asset.scene.getObjectByName(pack.prefix+'_armor');
   const helm=pack.helm&&asset.scene.getObjectByName(pack.prefix+'_helm');
   if((pack.armor&&!armor)||(pack.helm&&!helm))return fail();
   for(const mesh of [armor,helm]){
    if(!mesh)continue;
    if(!mesh.isSkinnedMesh||!mesh.geometry.attributes.color||
       mesh.skeleton.bones.length!==reference.skeleton.bones.length||
       !mesh.skeleton.bones.every((bone,i)=>bone.name===reference.skeleton.bones[i].name&&
          mesh.skeleton.boneInverses[i].equals(reference.skeleton.boneInverses[i])))return fail();
   }
   // Paket başına tek köşe boyalı malzeme; doku veya ikinci iskelet kopyalanmaz.
   const m=(armor||helm).material,base=reference.material;
   m.userData.rim170=base.userData.rim170;m.userData.kafesTint=base.userData.kafesTint;
   m.onBeforeCompile=base.onBeforeCompile;m.customProgramCacheKey=base.customProgramCacheKey;
   pack.ready={armor:armor?.geometry,helm:helm?.geometry,material:m};pack.asset=null;
 }
 const paket183=(table,item)=>{const pack=item&&table[item.base];return !pack||(pack.strict&&item.uid)||!(item.rar>=pack.min&&item.rar<=pack.max)?null:pack;};
 // null: paket yok · undefined: paket yolda
 function select183(table,item,reference){
  const pack=paket183(table,item);
  if(!pack||pack.bad)return null;
  if(!pack.ready){if(pack.asset)kur183(pack,reference);else indir183(pack);}
  return pack.ready||(pack.bad?null:undefined);
 }
 // Oyuncu kurulurken üstündeki paketler gövdeyle birlikte istenir; gövde açılmadan en çok 2,5 sn beklenir.
 hazirla183=function(cls,cb){
  const slots=gear183[cls],L=slots?[paket183(slots.armor,P?.eq?.armor),paket183(slots.helm,P?.eq?.helm)].filter(p=>p&&!p.ready&&!p.bad&&!p.asset):[];
  if(!cb){for(const p of L)indir183(p);return;}
  if(!L.length){cb();return;}
  let n=L.length,t=0;const son=()=>{if(t===-1)return;clearTimeout(t);t=-1;cb();};
  t=setTimeout(son,2500);for(const p of L)indir183(p,()=>{if(!--n)son();});
 };
 /* 698 menüsü: kayıttaki eşyanın oyundaki modeli; yoldaysa inince cb çağrılır */
 giysi183=function(cls,eq,body,head,cb){
  const s=gear183[cls],o={};if(!s||!body||!head)return o;
  for(const y of ['armor','helm']){const pack=paket183(s[y],eq[y]);if(!pack||pack.bad)continue;if(!pack.ready){if(pack.asset)kur183(pack,y==='armor'?body:head);else indir183(pack,cb);}if(pack.ready)o[y]=pack.ready;}
  return o;
 };
 eq170=function(r,K){
  const result=previous(r,K);
  const slots=gear183[r.kgc];
  if(!P||P.rig!==r||!slots)return result;
  const body=K.parts.kg_armor,head=K.parts.kg_helm;
  if(!body||!head)return result;
  const on=MODE!=='create'&&P.cls===r.kgc;
  let armor=on?select183(slots.armor,P.eq?.armor,body):null;
  let helm=on?select183(slots.helm,P.eq?.helm,head):null;
  if(armor===undefined)armor=K.kiyamet183?.armor||null;
  if(helm===undefined)helm=K.kiyamet183?.helm||null;
  if(!armor&&!helm&&!K.kiyamet183)return result;
  const orig=K.kiyamet183||(K.kiyamet183={body:body.geometry,head:head.geometry,bm:body.material,hm:head.material});
  if(armor){
   // Sv. 1 sıradan zırh hazır olana kadar başlangıç gövdesi görünür.
   if(K.parts.kg_start_armor?.visible){K.parts.kg_start_armor.visible=false;body.visible=true;}
   for(const piece of K.kafes)piece.visible=false; // eski göğüs kayışı
  }
  if((orig.armor||null)!==armor){
   body.geometry=armor?armor.armor:orig.body;body.material=armor?armor.material:orig.bm;orig.armor=armor;
  }
  if((orig.helm||null)!==helm){
   head.geometry=helm?helm.helm:orig.head;head.material=helm?helm.material:orig.hm;orig.helm=helm;
  }
  return result;
 };
}
