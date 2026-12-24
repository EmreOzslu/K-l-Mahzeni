/* ================= V6-08 · Malzeme seti ve yıpranma (N05 · Anayasa adım 4) =================
   Altı ortak malzeme sınıfı (MAT08): metal, deri, kumaş, kemik, taş, ahşap. Her sınıf: aşınma (köşe) rengi, aşınma gücü, eğrilik eşiği.
   Sınıf malzemenin dokusundan okunur (pbr adı: brown_leather → deri, metal_plate → metal …); dokusuz V6-07 metali (metal99) metal dokusu alır.
   Kenar aşınması: parçacık başına eğrilik κ = |dN| / |dP| (ekran türevleri; görünüm uzayı normali ve konumu, 1/metre). Keskin kenarda
   (kese ağzı, kın ucu, çizme burnu, kemer kenarı, zırh plakası kıvrımı, kemik eklemi) renk sınıfın köşe rengine kayar; dokunun kendi
   ışığı aşınmayı lekeli yapar (düz şerit değil). Metal kenar parlar (cilalanmış), deri açılır (sürtünme), kumaş solar, kemik sararır.
   Uzakta söner (8–18 m): piksel birden çok üçgeni kapsayınca türev gürültüye döner, hem de çizim yükü yok olur.
   Yük: yalnız karakter/düşman/kahraman malzemeleri (ekranın küçük bölümü); zemin/duvar dokunulmaz. Programlar sınıflar arası ORTAK
   (değerler tekdüze değişken: tek program anahtarı 'w08'); yeni doku dosyası yok. Düşük kalitede ve SET.wear08===false iken kapalı. */
const MAT08={
 cls:{
  /* eşikler 1/m: uzuv yarıçapı 4–5 cm (κ≈22) aşınmaz, kenar/ağız/uç 1–2 cm (κ 50–100) aşınır */
  metal:{w:0xcbc5b6,a:.52,k0:26,k1:72},
  deri: {w:0x9a7652,a:.5, k0:24,k1:66},
  kumas:{w:0xb8ac96,a:.24,k0:32,k1:90},
  kemik:{w:0xe8d6a8,a:.34,k0:18,k1:52},
  tas:  {w:0xb4ab98,a:.34,k0:14,k1:44},
  ahsap:{w:0xb08a58,a:.4, k0:20,k1:58}},
 /* doku adı → sınıf (ilk eşleşen) */
 re:[[/metal|chain|steel|hammer|damask|iron/,'metal'],[/leather|wrap|hide/,'deri'],[/linen|wool|velvet|velour|hessian|cloth|carpet|silk/,'kumas'],
     [/bone/,'kemik'],[/volc|crack|rock|stone|slate|clay|brick|cobble|flag|marble/,'tas'],[/wood|plank|bark/,'ahsap']],
 done:new WeakSet(),n:0,err:0,name:null,color:null};
function on08(){return !(typeof LOW!=='undefined'&&LOW)&&!(typeof SET!=='undefined'&&(SET.wear08===false||SET.q==='low'));}
/* doku → pbr adı (PBRT ters arama; az sayıda doku, önbellekli) */
function tname08(t){if(!t||typeof PBRT==='undefined')return null;if(!MAT08.name)MAT08.name=new WeakMap();let n=MAT08.name.get(t);if(n!==undefined)return n;n=null;
 for(const k in PBRT)if(PBRT[k]===t){n=k.replace(/_(diff|nor|rough)$/,'');break;}
 if(!n&&typeof CHTEX!=='undefined')for(const k in CHTEX)if(CHTEX[k]===t){n='ch_'+k;break;}/* 17_gfx kanvas dokuları: metal, chain, leather, cloth, bone… */
 MAT08.name.set(t,n);return n;}
function cls08(m,cache){if(!m)return null;if(m.userData&&m.userData.cls08)return m.userData.cls08;const n=tname08(m.map);if(!n)return null;
 // Name classification is shared by textures within this pass only.
 // A later pass still observes any changed material/name/class rule.
 const prior=cache?.get(n);if(prior!==undefined)return prior;
 let hit=null;for(const[r,c]of MAT08.re)if(r.test(n)){hit=c;break;}if(cache)cache.set(n,hit);return hit;}
/* aşınma enjeksiyonu: Lambert/Phong/Standard parça gölgelendiricisinde normal hesaplandıktan sonra */
const WEAR08_PARS=`uniform vec4 uW08;uniform vec2 uK08;`;
const WEAR08_FRAG=`
#ifndef FLAT_SHADED
{vec3 gN=normalize(vNormal);float dp=length(fwidth(vViewPosition))+1e-5;float kap=length(fwidth(gN))/dp;
 float fade=smoothstep(18.,8.,-vViewPosition.z)*smoothstep(.18,.5,abs(gN.z));/* siluet kenarında (sıyırma açısı) türev şişer: kameraya bakan yüzeyle sınırla */float e=smoothstep(uK08.x,uK08.y,kap)*fade;
 #ifdef USE_MAP
 float nz=dot(texture2D(map,vUv*2.37+.31).rgb,vec3(.333));
 #else
 float nz=.5;
 #endif
 float w=clamp(e*1.35-(1.-nz)*.55,0.,1.)*uW08.a;
 diffuseColor.rgb=mix(diffuseColor.rgb,uW08.rgb*(.72+.56*nz),w);}
#endif
`;
function wear08(m,c){if(!m||MAT08.done.has(m)||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial))return;
 /* fps17 vekili kaynaktan kopyalanırken bizim onBeforeCompile'ımızı zaten taşır: yeniden kurma (needsUpdate = yeniden derleme = takılma) */
 const ownCompile=Object.prototype.hasOwnProperty.call(m,'onBeforeCompile');if(ownCompile&&m.onBeforeCompile&&m.onBeforeCompile.w08){MAT08.done.add(m);return;}
 const C=MAT08.cls[c];if(!C)return;MAT08.done.add(m);
 const col=(MAT08.color||(MAT08.color=new THREE.Color())).set(C.w);col.convertSRGBToLinear&&col.convertSRGBToLinear();
 const U={uW08:{value:new THREE.Vector4(col.r,col.g,col.b,C.a)},uK08:{value:new THREE.Vector2(C.k0,C.k1)}};
 const prev=ownCompile?m.onBeforeCompile:null,pk=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey')?m.customProgramCacheKey:null;
 m.onBeforeCompile=function(sh,r){if(prev)try{prev.call(this,sh,r);}catch(e){}
  if(sh.fragmentShader.indexOf('uW08')>=0)return;
  Object.assign(sh.uniforms,U);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\n'+WEAR08_PARS).replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\n'+WEAR08_FRAG);};
 m.onBeforeCompile.w08=1;
 m.customProgramCacheKey=function(){return (pk?pk.call(this):'')+'|w08';};
 m.extensions=Object.assign({},m.extensions||{},{derivatives:true});
 m.userData.cls08=c;m.needsUpdate=true;MAT08.n++;
 /* fps17 birleşik ağı vekil malzeme kullanır: vekil önceden kopyalandıysa ona da */
 try{if(typeof PX17!=='undefined'){const p=PX17.get(m);if(p&&p!==m)wear08(p,c);}}catch(e){}}
/* V6-07 dokusuz aksesuar metali: metal dokusu + ortalama parlaklık telafisi (tex12 tablosu: metal_plate 0,611) */
function metal08(){try{const m=typeof DN99!=='undefined'&&DN99.met;if(!m||m.map||typeof pbr!=='function')return;m.map=pbr('metal_plate','diff');
 if(typeof txFull12==='function'&&txFull12())m.normalMap=pbr('metal_plate','nor');m.color.multiplyScalar(1/.611);m.userData.cls08='metal';m.needsUpdate=true;}catch(e){}}
/* sıradan düşman (V6-10 foe10; patron değil) aşınmasız: 60 düşmanlık savaşta GL süresi 14,7 → 19,4 ms/kare (perf --war); 6–10 m kalabalıkta kenar aşınması
   seçilmiyor. Kahraman, kasaba halkı, NPC ve patronlar (bossAcc99) aşınır. foe10 kurulurken (AR10.hold) eski beden de atlanır. */
function rig08(r){if(!r||!r.root||!on08())return;if(r.foe10||typeof AR10!=='undefined'&&AR10.hold){r.w08=1;return;}metal08();
 const seen=new Set(),classes=new Map();
 const f=m=>{if(!m||Array.isArray(m)||MAT08.done.has(m)||seen.has(m))return;seen.add(m);const c=cls08(m,classes);if(c)wear08(m,c);};
 if(r.mats)for(const m of r.mats)f(m);if(r.pm99)for(const m of r.pm99)f(m);
 r.root.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(o.userData.noOl&&m&&m.isMeshBasicMaterial)return;if(Array.isArray(m)){for(const v of m)f(v);}else f(m);});
 r.w08=1;}
{const _b=buildRig;buildRig=function(){const r=_b.apply(this,arguments);try{rig08(r);}catch(e){if(!MAT08.err){MAT08.err=1;console.warn('wear08',e);}}return r;};}
/* sonradan eklenen parçalar (patron aksesuarı, donatı, silah değişimi) için seyrek tarama: 2 sn'de bir, yalnız yeni bedenler + bir dönüşte bir eski */
{let i=0;
 const tick=()=>{try{if(!on08()||typeof FPS17==='undefined'||!FPS17.rigs)return;const L=FPS17.rigs;for(const r of L)if(r&&!r.w08)rig08(r);
  if(L.length){i=(i+1)%L.length;const r=L[i];if(r)rig08(r);}}catch(e){}};
 setInterval(tick,2000);}
