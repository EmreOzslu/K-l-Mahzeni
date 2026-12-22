/* 686 · Referans bedenler (Kül Şövalyesi, Fırtına Cadısı): 170'in modeli yerinde kalır, yeni gövde ve başlangıç kıyafeti aynı kemiklere takılan
   ikinci bir GLB'dir (assets/hero/<sınıf>_yeni.glb · tools/blender/taban/referans). Rig, animasyon, silah tutuşu ve eski zırh parçaları değişmez.
   Eski taban ve başlangıç giysisi `visible` kalır, yalnız katmandan çıkar: 540/546/553/388 onları ölçü olarak okuyor.
   Eşya giyilince ilgili parça gizlenir, eşya görünür. Kapatma: SET.yb686=false ya da ?yb686=0. */
const YB686={URL:{cadi:'assets/hero/cadi_yeni.glb',sovalye:'assets/hero/sovalye_yeni.glb'},C:{},
 ESKI:/^(kg_base|kg_shoes|kg_start_)/,off:/[?&]yb686=0/.test(location.search)};
{
 const on=()=>!YB686.off&&!(typeof SET!=='undefined'&&SET.yb686===false);
 const DUZ='mix(vec3(kY),kC,kSkin?.995:.76)*(1.0-kBias*.23)+kafesTint*kBias*.8';
 // 170'in kenar ışığı ve dolgusu kalır; atlası solduran renk katı uygulanmaz
 function derle(sh){rim170.call(this,sh);sh.fragmentShader=sh.fragmentShader.replace(DUZ,'kC');}
 const anahtar=()=>'rim170-yeni686';
 function ayar(s,cls){
  const c=new THREE.Color(RIM170[cls]).multiplyScalar(RIMK170*(KG170.rm||1)),tint={value:new THREE.Color(0,0,0)},an=LOW||mode132()==='pil'?1:Math.min(2,GFX10.an),seen=new Set();
  RIM170L.push({c,h:RIM170[cls]});
  // zayıf cihaz: 2K atlaslar GPU'ya gitmeden yarıya iner
  const kucuk=new Set(),yari=t=>{const g=t&&t.image;if(!LOW||!g||kucuk.has(t)||g.width<1024)return;kucuk.add(t);const k=document.createElement('canvas');k.width=g.width>>1;k.height=g.height>>1;k.getContext('2d').drawImage(g,0,0,k.width,k.height);t.image=k;t.needsUpdate=true;if(g.close)g.close();};
  s.traverse(o=>{const m=o.isMesh&&o.material;if(!m||seen.has(m))return;seen.add(m);
   for(const t of[m.map,m.normalMap])if(t&&t.anisotropy<an)t.anisotropy=an;
   for(const t of[m.map,m.normalMap,m.roughnessMap,m.metalnessMap,m.aoMap])yari(t);
   m.envMapIntensity=1.2;m.metalness=.88;m.roughness=1;m.aoMapIntensity=.8;
   m.userData.rim170={value:c};m.userData.kafesTint=tint;m.onBeforeCompile=derle;m.customProgramCacheKey=anahtar;m.needsUpdate=true;});
 }
 const yukle=load170;
 load170=function(cls,cb){
  if(!YB686.URL[cls]||!on())return yukle.apply(this,arguments);
  const E=YB686.C[cls]||(YB686.C[cls]={g:null,st:0,cb:[]});
  if(!E.st){const L=glbLoader();if(L){E.st=1;const son=()=>{const q=E.cb;E.cb=[];for(const f of q)f();};
   L.load(YB686.URL[cls],g=>{E.g=g;E.st=2;try{ayar(g.scene,cls);}catch(e){console.warn('yb686',e);}son();},null,e=>{E.st=3;console.warn('yb686 glb',e);son();});}}
  // iki dosya da hazır olunca takılır; ikincisi inmezse eski gövde görünür
  return yukle.call(this,cls,cb&&(()=>{if(E.st===1)E.cb.push(cb);else cb();}));
 };
 const sinif=src=>{for(const k in YB686.URL)if(KG170.C[k]&&KG170.C[k].g&&KG170.C[k].g.scene===src)return k;return null;};
 const kopya=clone170;
 clone170=function(src){
  const c=kopya.apply(this,arguments),k=sinif(src),E=k&&YB686.C[k];
  if(!E||!E.g||!on())return c;
  const by={};let base=null;c.traverse(o=>{if(o.isBone)by[o.name]=o;else if(o.name==='kg_base'&&o.isSkinnedMesh)base=o;});
  if(!base)return c;
  let sk=null;const yeni=[];
  E.g.scene.traverse(o=>{if(!o.isSkinnedMesh)return;
   if(!sk)sk=new THREE.Skeleton(o.skeleton.bones.map(b=>by[b.name]),o.skeleton.boneInverses);
   const m=new THREE.SkinnedMesh(o.geometry,o.material);m.name=o.name;m.userData.ol=1;m.userData.h76=1;m.frustumCulled=false;m.castShadow=m.receiveShadow=true;
   m.position.copy(base.position);m.quaternion.copy(base.quaternion);m.scale.copy(base.scale);m.bind(sk,base.bindMatrix);yeni.push(m);});
  if(sk.bones.some(b=>!b)){console.warn('yb686 kemik eksik');return c;}
  for(const m of yeni)base.parent.add(m);
  c.traverse(o=>{if(o.isMesh&&YB686.ESKI.test(o.name))o.layers.disableAll();});
  return c;
 };
 /* pt: ad → ağ (eski ve yeni parçalar birlikte) · E: kuşam · vitrin: yaratma ekranı, yalnız başlangıç kıyafeti */
 const siradan=a=>!a||a.kmStarter225===1||(!a.kind&&!a.id&&a.il===1&&a.rar===0);
 function giydir(pt,kafes,E,vitrin){
  if(!pt.yg_base)return;
  const ilk=vitrin||siradan(E.armor),v=(n,b)=>{if(pt[n])pt[n].visible=b;};
  v('yg_base',true);v('yg_sac',vitrin||!E.helm||!!pt.yg_topuz);v('yg_topuz',vitrin||!E.helm);v('yg_govde',ilk);v('yg_etek',ilk);v('yg_eldiven',vitrin||!E.gloves);v('yg_cizme',vitrin||!E.boots);
  if(ilk){v('kg_armor',false);for(const k of kafes)k.visible=false;}
  if(vitrin)for(const n in EQ170)v(n,false);
 }
 const bak=look170;
 look170=function(pt,kafes,E,display){const o=bak.apply(this,arguments);giydir(pt,kafes,E,display);return o;};
 const tak=att170;
 att170=function(r){
  const o=tak.apply(this,arguments),K=r&&r.kg170;
  if(K&&!K.yb686){const p={};let n=0;K.s.traverse(x=>{if(x.isSkinnedMesh&&x.name.startsWith('yg_')){p[x.name]=x;n++;}});
   if(n){K.yb686=Object.assign({},K.parts,p);eq170(r,K);}}
  return o;
 };
 const kusan=eq170;
 eq170=function(r,K){
  const o=kusan.apply(this,arguments),pt=K&&K.yb686;if(!pt)return o;
  const vitrin=MODE==='create'&&!r.net429,E=r.net429?eqOf429(remOf429(r)):(P&&P.eq)||{};
  giydir(pt,K.kafes,E,vitrin);
  if(vitrin||siradan(E.armor)){if(K.panel213)K.panel213.visible=false;}
  return o;
 };
 window.__yb686=()=>{const K=P&&P.rig&&P.rig.kg170,o={acik:on(),st:P&&YB686.C[P.cls]&&YB686.C[P.cls].st,p:{}};if(K&&K.yb686)for(const n in K.yb686)o.p[n]=K.yb686[n].visible&&!!(K.yb686[n].layers.mask&1);return o;};
}
