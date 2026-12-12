/* Tekli ve çift ekipman · tek giydirme kancası. İsim, özellik ve kayıt üretilmez.
   Eşyanın sabit taban adı + nadirliği görünümü seçer; karışık çiftler de bağımsızdır. */
{
 const previous=eq170,gear183=Object.create(null);
 function pair183(prefix,url,armor,helm,min,max,cls='sovalye'){
  const slots=gear183[cls]||(gear183[cls]={armor:Object.create(null),helm:Object.create(null)});
  const pack={prefix,url,armor,helm,min,max,ready:null,loading:false,retry:0};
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
 function request183(pack,reference){
  const loader=glbLoader();if(!loader)return;
  pack.loading=true;
  const fail=()=>{pack.loading=false;pack.retry=performance.now()+30000;};
  loader.load(pack.url,asset=>{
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
   pack.ready={armor:armor?.geometry,helm:helm?.geometry,material:m};pack.loading=false;
  },undefined,fail);
 }
 function select183(table,item,reference){
  const pack=item&&table[item.base];
  if(!pack||!(item.rar>=pack.min&&item.rar<=pack.max))return null;
  if(!pack.ready&&!pack.loading&&performance.now()>=pack.retry)request183(pack,reference);
  return pack.ready;
 }
 eq170=function(r,K){
  const result=previous(r,K);
  const slots=gear183[r.kgc];
  if(!P||P.rig!==r||!slots)return result;
  const body=K.parts.kg_armor,head=K.parts.kg_helm;
  if(!body||!head)return result;
  const on=MODE!=='create'&&P.cls===r.kgc;
  const armor=on?select183(slots.armor,P.eq?.armor,body):null;
  const helm=on?select183(slots.helm,P.eq?.helm,head):null;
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
