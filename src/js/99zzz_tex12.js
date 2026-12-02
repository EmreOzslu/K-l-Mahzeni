/* ================= Alfa 1.2+ · Emre'nin doku paketleri (assets/tex/em_*: renk + türetilmiş normal + pürüzlülük, döşenebilir)
   Zindan zemin/duvar (bölgeye göre), Kül Kalesi zemini ve çatıları, açık dünya toprağı (yöne göre), kahraman kumaşı/pelerini/derisi/zincir zırhı.
   Önceden gerçek dokular yalnız Orta/Yüksek kalitede yükleniyordu; telefonlar Düşük'e düştüğü için hiç doku görmüyordu.
   Artık her kalitede renk haritası uygulanır; normal/pürüzlülük Orta ve üstünde. ================= */
const TX12={on:SET.tex12!==false,
 /* bölge: [zemin, zemin lekesi, duvar, duvar lekesi] — lekeler ton eşlenip yumuşak, seyrek karışır */
 dun:{0:['nf_crack_1','nf_flag_0','nw_dbrick_0','sx_dun_wall_0'],1:['nf_slate_0','nf_mud_0','nw_dbrick_1','em_ruinbrick'],2:['nf_forest_0','nf_moss_0','sx_cave_0','em_caverock'],
  3:['nf_volc_0','nf_crack_0','nw_brick_0','em_lavarock'],4:['nf_flag_1','nf_mosaic_0','nw_stone_0','sx_castle_wall_1'],town:['nf_cobble_0','nf_flag_0','nw_stone_1','nw_brick_1']},
 world:{bozkir:['nf_grass_0','nf_dirt_0','sx_cliff_0','em_cliff'],kuzey:['nf_volc_1','nf_gravel_0','sx_rock_face_0','em_cliff'],dogu:['nf_clay_0','nf_gravel_1','sx_cliff_1','em_caverock'],bati:['nf_packed_0','nf_leaves_0','sx_cave_1','em_cliff']},
 kind:{cloth:'ni_cloth_0',velvet:'em_damask',wool:'ni_cloth_1',burlap:'em_linen',leather:'ni_leather_0',leather2:'nh_wrap_0',pants:'ni_leather_1',chain:'ni_chain_0',fur:'nc_fur_0',plate:'ni_hammer_0',rust:'nh_steel_0',skin:'nc_skin_0',hair:'nc_fur_1'},
 avg:{"nf_cobble_0":[0.498,0.466,0.424],"nf_cobble_1":[0.495,0.465,0.428],"nf_flag_0":[0.475,0.465,0.448],"nf_flag_1":[0.471,0.465,0.452],"nf_crack_0":[0.467,0.461,0.46],"nf_crack_1":[0.468,0.461,0.459],"nf_slate_0":[0.461,0.461,0.466],"nf_slate_1":[0.458,0.458,0.472],"nf_dirt_0":[0.486,0.463,0.439],"nf_dirt_1":[0.486,0.463,0.439],"nf_forest_0":[0.485,0.458,0.439],"nf_forest_1":[0.519,0.455,0.406],"nf_mud_0":[0.481,0.465,0.442],"nf_mud_1":[0.48,0.466,0.421],"nf_packed_0":[0.489,0.461,0.437],"nf_packed_1":[0.492,0.461,0.434],"nf_moss_0":[0.504,0.492,0.392],"nf_moss_1":[0.494,0.477,0.411],"nf_grass_0":[0.5,0.468,0.416],"nf_grass_1":[0.517,0.468,0.403],"nf_volc_0":[0.468,0.457,0.462],"nf_volc_1":[0.453,0.447,0.482],"nf_clay_0":[0.516,0.457,0.416],"nf_clay_1":[0.524,0.455,0.409],"nf_gravel_0":[0.479,0.459,0.447],"nf_gravel_1":[0.487,0.459,0.437],"nf_leaves_0":[0.504,0.456,0.423],"nf_leaves_1":[0.499,0.459,0.43],"nf_ashsnow_0":[0.473,0.46,0.454],"nf_ashsnow_1":[0.47,0.459,0.459],"nf_mosaic_0":[0.498,0.468,0.421],"nf_mosaic_1":[0.492,0.467,0.429],"nw_dbrick_0":[0.482,0.475,0.43],"nw_dbrick_1":[0.484,0.472,0.428],"nf_sand_0":[0.477,0.469,0.443],"nf_sand_1":[0.482,0.467,0.439],"nf_pebble_0":[0.47,0.466,0.435],"nf_pebble_1":[0.48,0.469,0.429],"nw_stone_0":[0.47,0.47,0.448],"nw_stone_1":[0.475,0.472,0.442],"nw_brick_0":[0.518,0.468,0.402],"nw_brick_1":[0.505,0.472,0.41],"nr_slate_0":[0.46,0.46,0.468],"nr_slate_1":[0.496,0.463,0.429],"nr_wood_0":[0.507,0.466,0.415],"nr_wood_1":[0.491,0.466,0.432],"np_door_0":[0.494,0.46,0.433],"np_pillar_0":[0.474,0.464,0.45],"nc_skin_0":[0.624,0.582,0.559],"nc_skin_1":[0.634,0.58,0.551],"nc_pale_0":[0.47,0.47,0.448],"nc_pale_1":[0.471,0.468,0.45],"nc_scale_0":[0.599,0.587,0.571],"nc_scale_1":[0.608,0.591,0.562],"nc_fur_0":[0.589,0.583,0.577],"nc_fur_1":[0.589,0.579,0.569],"nc_bone_0":[0.491,0.465,0.433],"nc_bone_1":[0.504,0.466,0.418],"nh_steel_0":[0.584,0.584,0.592],"nh_steel_1":[0.59,0.588,0.587],"nh_damask_0":[0.584,0.578,0.574],"nh_wood_0":[0.5,0.461,0.424],"nh_wrap_0":[0.553,0.458,0.377],"nh_obsid_0":[0.42,0.442,0.471],"ni_hammer_0":[0.588,0.584,0.584],"ni_hammer_1":[0.588,0.584,0.582],"ni_chain_0":[0.555,0.544,0.537],"ni_cloth_0":[0.58,0.579,0.592],"ni_cloth_1":[0.578,0.578,0.578],"ni_leather_0":[0.606,0.585,0.571],"ni_leather_1":[0.593,0.588,0.583],"fx_smoke_0":[0.165,0.162,0.156],"fx_ember_0":[0.148,0.111,0.08],"fx_blood_0":[0.163,0.059,0.062],"fx_blood_1":[0.129,0.051,0.054],"fx_frost_0":[0.447,0.5,0.535],"fx_frost_1":[0.557,0.604,0.625],"fx_rune_0":[0.214,0.224,0.24],"fx_water_0":[0.102,0.154,0.175],"fx_poison_0":[0.233,0.272,0.204],"fx_bolt_0":[0.195,0.227,0.258]},
 cur:{}};
/* ton eşleme: lekenin ortalama rengi ana dokuya çekilir → cırtlak/karo geçiş olmaz (bilinmeyen doku: nötr) */
function tone13(a,b){const A=TX12.avg[a],B=TX12.avg[b];if(!A||!B)return[1,1,1];return[0,1,2].map(i=>clamp(A[i]/Math.max(.03,B[i]),.5,2));}
function txFull12(){return !LOW&&SET.q!=='low';}
function txSet12(m,n,tint){if(!m||!n)return;try{m.map=pbr(n,'diff');if(txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(1.1,1.1);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}}m.bumpMap=null;m.needsUpdate=true;}catch(e){}}
function txZone12(z){if(!TX12.on||!z)return;const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;if(!L)return;const M=actMats(key);const sig=L.join();if(TX12.cur[key]===sig)return;TX12.cur[key]=sig;
 const tf=z.kind==='town'?.7:z.world?.75:.72;txSet12(M.floor[0],L[0]);txSet12(M.floor[1],L[0]);txSet12(M.wall,L[2]);txSet12(M.cap,L[2]);TX12.cur.L=L;
 for(const m of[M.floor[0],M.floor[1]])if(m&&m.color){const c=m.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.55)*tf,lerp(c.g/mx,1,.55)*tf,lerp(c.b/mx,1,.55)*tf);}
 if(M.wall&&M.wall.color){const c=M.wall.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.5)*.8,lerp(c.g/mx,1,.5)*.8,lerp(c.b/mx,1,.5)*.8);}
 /* çatılar (Kül Kalesi evleri ve köy/şehir katları): arduvaz kiremit */if(z.group){const rm=new Set();z.group.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&g.parameters&&g.parameters.radialSegments===4&&g.type==='ConeGeometry'&&o.material&&!rm.has(o.material)){rm.add(o.material);txSet12(o.material,rm.size%2?'nr_slate_0':'nr_wood_0');}});}}
{const _sz=switchZone;switchZone=function(z,p){try{txZone12(z);}catch(e){console.warn('tex12',e);}return _sz.apply(this,arguments);};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},0);
/* kahraman malzemeleri: Düşük kalitede de doku; zincir gömlek artık zincir örgüsü (eskiden dokusuzdu); kumaşlar nötr gri → sınıf/pelerin rengi aynen uygulanır */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(!TX12.on||!m)return m;const t=TX12.kind[kind];if(t){txSet12(m,t);if(/^n[ich]_/.test(t)&&!/hammer|steel|chain/.test(t)&&m.color&&!m.userData.cb13){m.userData.cb13=1;m.color.multiplyScalar(1.45);}if(kind==='chain'&&m.isMeshStandardMaterial){m.metalness=.7;m.roughness=.45;m.roughnessMap=null;}}
  else if(LOW&&(kind==='plate'||kind==='rust')&&!m.map){m.map=pbr(kind==='rust'?'metal_plate_02':'metal_plate','diff');m.needsUpdate=true;}}catch(e){}return m;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim dokular (zemin, duvar, kumaş) <button class="btn sm" data-tx12="1">${TX12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tx12]');if(!b)return;TX12.on=!TX12.on;SET.tex12=TX12.on;saveSet();b.textContent=TX12.on?'Açık':'Kapalı';});
/* ---------- zemin/duvar tekrarını kır: dünya-uzayı UV + doku bombalama ----------
   Eskiden her 1×1 karo dokunun tamamını baştan gösteriyordu → belirgin ızgara. Şimdi:
   • UV dünya konumundan (yatay yüz xz, dikey yüz xy/zy) → doku karolar ve duvarlar boyunca kesintisiz akar
   • aynı doku 2. kez döndürülmüş + farklı ölçekte örneklenir, alçak frekanslı gürültüyle karıştırılır → desen tekrarı gözden kaybolur
   • geniş ölçekli ton/parlaklık değişimi (lekeler, aşınma) → büyük alanlar tekdüze görünmez */
const WUV12=new WeakSet();
/* stokastik döşeme: her doku hücresi 4 yön × 2 ayna = 8 temel varyant + rastgele kaydırma (sonsuz çeşit); 4 komşu hücre yumuşak karışır.
   Normal/pürüzlülük aynı dönüşümle örneklenir, normal yönü döndürmeye göre geri çevrilir → ışık ve gölge de tekrar etmez.
   Bölgenin 2. zemin dokusu geniş ölçekli gürültüyle araya karışır; derz/çatlak boşlukları koyulaşır (boşluk gölgesi). */
const WUVN12=`uniform sampler2D map2_12;uniform float uM2_12;uniform vec3 uT12;uniform float uAO12;varying float vY12;
float h12(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec4 hh12(vec2 p){return fract(sin(vec4(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9)),dot(p,vec2(97.3,53.1))))*43758.5453);}
float n12(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),u.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),u.x),u.y);}
mat2 rot12(float h){float k=floor(h*4.);float c=k<.5?1.:(k<1.5?0.:(k<2.5?-1.:0.));float s=k<.5?0.:(k<1.5?1.:(k<2.5?0.:-1.));return mat2(c,s,-s,c);}
#if __VERSION__>=300
#define TS12(t,u,gx,gy) textureGrad(t,u,gx,gy)
#else
#define TS12(t,u,gx,gy) texture2D(t,u)
#endif
vec2 GX12,GY12;
void stInit12(vec2 uv){
#if __VERSION__>=300 || defined(GL_OES_standard_derivatives)
 GX12=dFdx(uv);GY12=dFdy(uv);
#else
 GX12=vec2(0.);GY12=vec2(0.);
#endif
}
vec4 st12(sampler2D t,vec2 uv){vec2 ip=floor(uv),w=smoothstep(.22,.78,fract(uv));vec4 o=vec4(0.);
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 c=ip+vec2(float(i),float(j));vec4 h=hh12(c);mat2 R=rot12(h.x);vec2 fl=h.y>.5?vec2(-1.,1.):vec2(1.);
  float ww=(i==0?1.-w.x:w.x)*(j==0?1.-w.y:w.y);o+=TS12(t,R*(uv*fl)+h.zw,R*(GX12*fl),R*(GY12*fl))*ww;}return o;}
vec3 st12N(sampler2D t,vec2 uv){vec2 ip=floor(uv),w=smoothstep(.22,.78,fract(uv));vec3 o=vec3(0.);
 for(int j=0;j<2;j++)for(int i=0;i<2;i++){vec2 c=ip+vec2(float(i),float(j));vec4 h=hh12(c);mat2 R=rot12(h.x);vec2 fl=h.y>.5?vec2(-1.,1.):vec2(1.);
  float ww=(i==0?1.-w.x:w.x)*(j==0?1.-w.y:w.y);vec3 n=TS12(t,R*(uv*fl)+h.zw,R*(GX12*fl),R*(GY12*fl)).xyz*2.-1.;n.xy=(n.xy*R)*fl;o+=n*ww;}return normalize(o+vec3(0.,0.,.001));}`;
function wuv12(m,sc,m2,tone,ao){if(!m)return;const ud=m.userData;ud.m2u12=ud.m2u12||{value:null};ud.m2u12.value=m2||m.map;ud.t12=ud.t12||{value:new THREE.Vector3(1,1,1)};if(tone)ud.t12.value.set(tone[0],tone[1],tone[2]);ud.ao12=ud.ao12||{value:0};ud.ao12.value=ao||0;
 if(WUV12.has(m))return;WUV12.add(m);const prev=m.onBeforeCompile;const U2=ud.m2u12,UT=ud.t12,UA=ud.ao12;
 m.onBeforeCompile=function(sh,r){if(prev&&prev!==THREE.Material.prototype.onBeforeCompile)try{prev.call(this,sh,r);}catch(e){}
  sh.uniforms.uS12={value:sc};sh.uniforms.map2_12=U2;sh.uniforms.uM2_12={value:1};sh.uniforms.uT12=UT;sh.uniforms.uAO12=UA;
  sh.vertexShader=sh.vertexShader.replace('#include <uv_pars_vertex>','#include <uv_pars_vertex>\nuniform float uS12;varying vec2 vW12;varying float vY12;').replace('#include <uv_vertex>',`#include <uv_vertex>
  {vec4 w=vec4(position,1.0);
   #ifdef USE_INSTANCING
   w=instanceMatrix*w;
   #endif
   w=modelMatrix*w;vec3 an=abs(normal);vec2 q=an.y>.5?w.xz:(an.x>.5?vec2(w.z,-w.y):vec2(w.x,-w.y));
   #ifdef USE_UV
   vUv=q*uS12;
   #endif
   vW12=w.xz;vY12=w.y;}`);
  let f=sh.fragmentShader.replace('#include <uv_pars_fragment>','#include <uv_pars_fragment>\nvarying vec2 vW12;\n'+WUVN12);
  f=f.replace('vec4 sampledDiffuseColor = texture2D( map, vUv );',`stInit12(vUv);float m12=smoothstep(.5,.85,n12(vW12*.11)*.6+n12(vW12*.37+5.)*.3+n12(vW12*1.3+9.)*.1)*.7*uM2_12;
   vec4 l2_12=st12(map2_12,vUv*1.13+vec2(.31,.17));l2_12.rgb*=mix(vec3(1.),uT12,.85);
   vec4 sampledDiffuseColor=mix(st12(map,vUv),l2_12,m12);
   {float lm=dot(sampledDiffuseColor.rgb,vec3(.3,.59,.11));sampledDiffuseColor.rgb*=mix(.55,1.,smoothstep(.015,.22,lm));}
   sampledDiffuseColor.rgb*=mix(.84,1.08,n12(vW12*.09+7.3))*mix(.94,1.04,n12(vW12*.55+3.1));
   sampledDiffuseColor.rgb*=mix(1.,mix(.55,1.,smoothstep(.0,1.3,vY12)),uAO12);`);
  f=f.replace('vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;','vec3 mapN = st12N( normalMap, vUv );').replace('vec4 texelRoughness = texture2D( roughnessMap, vUv );','vec4 texelRoughness = st12( roughnessMap, vUv );');
  sh.fragmentShader=f;};
 m.customProgramCacheKey=function(){return'wuv13_'+sc;};if(m.normalScale)m.normalScale.set(1.7,1.7);m.needsUpdate=true;}
{const _tz=txZone12;txZone12=function(z){const r=_tz.apply(this,arguments);try{if(!TX12.on||!z)return r;const M=actMats(z.kind==='town'?'town':z.act);
  const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;if(!L)return r;const f2=pbr(L[1],'diff'),w2=L[3]?pbr(L[3],'diff'):null;
  wuv12(M.floor[0],.42,f2,tone13(L[0],L[1]),0);wuv12(M.floor[1],.42,f2,tone13(L[0],L[1]),0);wuv12(M.wall,.5,w2,tone13(L[2],L[3]),1);wuv12(M.cap,.5,w2,tone13(L[2],L[3]),0);}catch(e){console.warn('wuv12',e);}return r;};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},50);
