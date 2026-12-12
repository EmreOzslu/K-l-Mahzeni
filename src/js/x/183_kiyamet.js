/* Kül Şövalyesi · tek giydirme kancası. İsim, özellik ve kayıt üretilmez.
   Eşyanın sabit taban adı + nadirliği görünümü seçer; karışık çiftler de bağımsızdır. */
{
 const previous=eq170,armor183=Object.create(null),helm183=Object.create(null);
 function pair183(prefix,url,armor,helm,min,max){
  const pack={prefix,url,min,max,ready:null,loading:false,retry:0};
  armor183[armor]=helm183[helm]=pack;
 }
 pair183('Kiyamet','assets/hero/kiyamet.glb?v=915ed2db','Kıyamet Plakası','Kıyamet Miğferi',2,Infinity);
 pair183('Pul','assets/hero/pul.glb?v=60d4d4bc','Pul Zırh','Çelik Tolga',0,1);
 pair183('Ejder','assets/hero/ejder.glb?v=18aa87e4','Ejder Pulu Zırh','Ejder Kemiği Miğfer',2,3);
 function request183(pack,reference){
  const loader=glbLoader();if(!loader)return;
  pack.loading=true;
  const fail=()=>{pack.loading=false;pack.retry=performance.now()+30000;};
  loader.load(pack.url,asset=>{
   const armor=asset.scene.getObjectByName(pack.prefix+'_armor'),helm=asset.scene.getObjectByName(pack.prefix+'_helm');
   for(const mesh of [armor,helm]){
    if(!mesh?.isSkinnedMesh||!mesh.geometry.attributes.color||
       mesh.skeleton.bones.length!==reference.skeleton.bones.length||
       !mesh.skeleton.bones.every((bone,i)=>bone.name===reference.skeleton.bones[i].name&&
          mesh.skeleton.boneInverses[i].equals(reference.skeleton.boneInverses[i])))return fail();
   }
   // Çift başına tek köşe boyalı malzeme; doku veya ikinci iskelet kopyalanmaz.
   const m=armor.material,base=reference.material;
   m.userData.rim170=base.userData.rim170;m.userData.kafesTint=base.userData.kafesTint;
   m.onBeforeCompile=base.onBeforeCompile;m.customProgramCacheKey=base.customProgramCacheKey;
   pack.ready={armor:armor.geometry,helm:helm.geometry,material:m};pack.loading=false;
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
  if(!P||P.rig!==r||r.kgc!=='sovalye')return result;
  const body=K.parts.kg_armor,head=K.parts.kg_helm;
  if(!body||!head)return result;
  const on=MODE!=='create'&&P.cls==='sovalye';
  const armor=on?select183(armor183,P.eq?.armor,body):null;
  const helm=on?select183(helm183,P.eq?.helm,head):null;
  if(!armor&&!helm&&!K.kiyamet183)return result;
  const orig=K.kiyamet183||(K.kiyamet183={body:body.geometry,head:head.geometry,bm:body.material,hm:head.material});
  if(armor)for(const piece of K.kafes)piece.visible=false; // eski göğüs kayışı
  if(orig.armor===armor&&orig.helm===helm)return result;
  body.geometry=armor?armor.armor:orig.body;body.material=armor?armor.material:orig.bm;
  head.geometry=helm?helm.helm:orig.head;head.material=helm?helm.material:orig.hm;
  orig.armor=armor;orig.helm=helm;
  return result;
 };
}
