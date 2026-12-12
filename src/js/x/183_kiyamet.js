/* Kırık Çan · yalnız Kül Şövalyesi'nin nadir ve üstü Kıyamet parçaları.
   Eşyanın değişmeyen taban adı kullanılır; kayıt ve düşme tablosuna alan eklenmez. */
{
 const previous=eq170, url='assets/hero/kiyamet.glb?v=915ed2db';
 let pair=null,loading=false,retry=0;
 function request(reference){
  const loader=glbLoader();if(!loader)return;
  loading=true;
  const fail=()=>{loading=false;retry=performance.now()+30000;};
  loader.load(url,asset=>{
   const armor=asset.scene.getObjectByName('Kiyamet_armor'),helm=asset.scene.getObjectByName('Kiyamet_helm');
   for(const mesh of [armor,helm]){
    if(!mesh?.isSkinnedMesh||!mesh.geometry.attributes.color||
       mesh.skeleton.bones.length!==reference.skeleton.bones.length||
       !mesh.skeleton.bones.every((bone,i)=>bone.name===reference.skeleton.bones[i].name&&
          mesh.skeleton.boneInverses[i].equals(reference.skeleton.boneInverses[i])))return fail();
    // Tek köşe boyalı malzeme; göz/kumaş dokusu veya ikinci iskelet kopyalanmaz.
    const m=mesh.material,base=reference.material;
    m.userData.rim170=base.userData.rim170;m.userData.kafesTint=base.userData.kafesTint;
    m.onBeforeCompile=base.onBeforeCompile;m.customProgramCacheKey=base.customProgramCacheKey;
   }
   pair={armor:armor.geometry,helm:helm.geometry,material:armor.material};loading=false;
  },undefined,fail);
 }
 eq170=function(r,K){
  const result=previous(r,K);
  if(!P||P.rig!==r||P.cls!=='sovalye'||r.kgc!=='sovalye')return result;
  const a=P.eq?.armor,h=P.eq?.helm;
  const armor=MODE!=='create'&&a?.base==='Kıyamet Plakası'&&a.rar>=2;
  const helm=MODE!=='create'&&h?.base==='Kıyamet Miğferi'&&h.rar>=2;
  if(!armor&&!helm&&!K.kiyamet183)return result;
  const body=K.parts.kg_armor,head=K.parts.kg_helm;
  if(!body||!head)return result;
  if(!pair){
   if(!loading&&performance.now()>=retry)request(body);
   return result;
  }
  const orig=K.kiyamet183||(K.kiyamet183={body:body.geometry,head:head.geometry,bm:body.material,hm:head.material});
  if(armor)for(const piece of K.kafes)piece.visible=false; // eski göğüs kayışı
  if(orig.armor===armor&&orig.helm===helm)return result;
  body.geometry=armor?pair.armor:orig.body;body.material=armor?pair.material:orig.bm;
  head.geometry=helm?pair.helm:orig.head;head.material=helm?pair.material:orig.hm;
  orig.armor=armor;orig.helm=helm;
  return result;
 };
}
