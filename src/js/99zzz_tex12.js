/* ================= Alfa 1.2+ · Doku sistemi (assets/tex/sx_*: 22 kategori × 2 varyant, Emre'nin fotoğraf paketlerinden kesilmiş)
   • Karo seçimi: her kategori için en düzgün kenarlı ve etiketsiz karolar (gensx.py, sx_pick.json)
   • Çukur ve engebe: duvar/kaya/metallerin normal ve renk haritasına kavite ve çukurlar gömülü; kavite derinleştirilmiş gölge
   • Stokastik döşeme: her hücre 4 yön × 2 ayna + rastgele kaydırma; komşu hücreler karışır → tekrar hissi kalmaz
   • Gölgelendirme: zemin derzleri ve duvar tabanı koyulaşır (yükseklik tabanlı kavite), ince çukur gölgesi shader'da
   • Bölge: zemin ve duvar kümesi bölge/kat ve dünya yönüne göre; kahraman kumaş/deri/metal ve sahne eşyaları da bağlı
   Düşük kalitede yalnız renk haritası (normal/pürüzlülük Orta ve üstünde). ================= */
const TX12={on:SET.tex12!==false,
 dun:{0:['floor_flag','floor_moss','wall_block'],1:['floor_ash','floor_cobble','dun_wall'],2:['floor_soil','floor_moss','cave'],3:['floor_ash','floor_flag','brick_ruin'],4:['floor_flag','floor_cobble','castle_wall'],
  town:['floor_cobble','floor_flag','castle_wall'],bozkir:['floor_soil','floor_ash','cliff'],kuzey:['floor_ash','floor_soil','rock_face'],dogu:['floor_ash','floor_moss','brick_ruin'],bati:['floor_soil','floor_flag','cave']},
 kind:{cloth:'cloth_dark',velvet:'drape',wool:'knit',burlap:'burlap',leather:'leather',leather2:'leather',pants:'linen',plate:'plate',rust:'iron',chain:'em_chain'},
 props:{wood:'wood',woodD:'bark',stone:'wall_block',stoneD:'castle_wall',metal:'scratch'},
 last:'',lastM:null,cur:{}};
function zKey12(z){if(z.world)return z.dir10||'bozkir';if(z.kind==='town')return'town';return String(z.act);}
function txFull12(){return !LOW&&SET.q!=='low';}
/* tek bir malzemeye doku kümesi bağlar: renk, normal, pürüzlülük (kalite uygunsa) */
function txSet12(m,n){if(!m||!n)return;try{m.map=pbr(n,'diff');if(txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(1.7,1.7);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}}m.bumpMap=null;m.needsUpdate=true;}catch(e){}}
/* ---------- shader: stokastik döşeme + kavite gölgesi + çukur ----------
   vUv dünya-uzayı UV'si (karo ve duvar boyunca kesintisiz). Her hücre rastgele döndürülmüş/aynalanmış/kaydırılmış örneklenir.
   Yükseklik tabanlı AO: duvarların tabanı (vY) ve derzler koyulaşır. */
const WUV12=new WeakSet();
const WUVN12=`uniform sampler2D map2_12;uniform float uM2_12;uniform float uAO12;uniform float uPit12;varying float vY12;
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
/* her malzeme için bir kez derlenen kabuk; değerler (ao, pit, 2. doku) paylaşılan uniform nesnelerinden okunur */
function wuv12(m,sc,m2,ao,pit){if(!m)return;const u=m.userData.u12||(m.userData.u12={sc:{value:sc},m2:{value:null},ao:{value:ao},pit:{value:pit}});u.m2.value=m2||m.map;u.ao.value=ao;u.pit.value=pit;
 if(WUV12.has(m))return;WUV12.add(m);const prev=m.onBeforeCompile;
 m.onBeforeCompile=function(sh,r){if(prev&&prev!==THREE.Material.prototype.onBeforeCompile)try{prev.call(this,sh,r);}catch(e){}
  sh.uniforms.uS12=u.sc;sh.uniforms.map2_12=u.m2;sh.uniforms.uM2_12={value:1};sh.uniforms.uAO12=u.ao;sh.uniforms.uPit12=u.pit;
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
  f=f.replace('vec4 sampledDiffuseColor = texture2D( map, vUv );',`stInit12(vUv);
   float m12=smoothstep(.62,.8,n12(vW12*.13)*.65+n12(vW12*.41+5.)*.35)*uM2_12;
   vec4 sampledDiffuseColor=mix(st12(map,vUv),st12(map2_12,vUv*1.13+vec2(.31,.17)),m12);
   float pt12=smoothstep(.72,.9,n12(vW12*6.3+2.1));
   sampledDiffuseColor.rgb*=1.-.28*pt12*uPit12;
   sampledDiffuseColor.rgb*=mix(.8,1.12,n12(vW12*.09+7.3))*mix(.92,1.05,n12(vW12*.55+3.1));
   sampledDiffuseColor.rgb*=mix(1.,mix(.3,1.,smoothstep(0.,1.6,vY12)),uAO12);`);
  f=f.replace('vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;','vec3 mapN = st12N( normalMap, vUv );').replace('vec4 texelRoughness = texture2D( roughnessMap, vUv );','vec4 texelRoughness = st12( roughnessMap, vUv );');
  sh.fragmentShader=f;};
 m.customProgramCacheKey=function(){return'wuv12d';};m.needsUpdate=true;}
/* ---------- bölge/kat zemin ve duvar kümesi ---------- */
function txZone12(z){if(!TX12.on||!z)return;const key=zKey12(z),L=TX12.dun[key];if(!L)return;const M=actMats(z.kind==='town'?'town':z.act);
 const sig=key+'|'+L.join();if(TX12.last===sig&&TX12.lastM===M)return;TX12.last=sig;TX12.lastM=M;
 txSet12(M.floor[0],'sx_'+L[0]+'_0');txSet12(M.floor[1],'sx_'+L[1]+'_1');txSet12(M.wall,'sx_'+L[2]+'_0');txSet12(M.cap,'sx_'+L[2]+'_1');
 const tf=z.kind==='town'?.8:z.world?.78:.74;
 for(const m of[M.floor[0],M.floor[1]])if(m&&m.color){const c=m.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.5)*tf,lerp(c.g/mx,1,.5)*tf,lerp(c.b/mx,1,.5)*tf);}
 if(M.wall&&M.wall.color){const c=M.wall.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.45)*.85,lerp(c.g/mx,1,.45)*.85,lerp(c.b/mx,1,.45)*.85);}
 try{wuv12(M.floor[0],.42,pbr('sx_'+L[1]+'_1','diff'),0,0);wuv12(M.floor[1],.42,pbr('sx_'+L[0]+'_0','diff'),0,0);
  wuv12(M.wall,.5,pbr('sx_'+L[2]+'_1','diff'),1,1);wuv12(M.cap,.5,pbr('sx_'+L[2]+'_0','diff'),1,1);}catch(e){console.warn('wuv12',e);}
 /* çatılar: arduvaz kiremit */if(z.group){const rm=new Set();z.group.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&g.parameters&&g.parameters.radialSegments===4&&g.type==='ConeGeometry'&&o.material&&!rm.has(o.material)){rm.add(o.material);txSet12(o.material,'em_roof');}});}}
{const _sz=switchZone;switchZone=function(z,p){try{txZone12(z);}catch(e){console.warn('tex12',e);}return _sz.apply(this,arguments);};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},50);
/* ---------- kahraman malzemeleri: sınıf/zırh türüne göre doku (Düşük kalitede de renk haritası) ---------- */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(!TX12.on||!m)return m;const t=TX12.kind[kind];if(t){txSet12(m,t.indexOf('em_')===0?t:'sx_'+t+'_0');if(kind==='chain'&&m.isMeshStandardMaterial){m.metalness=.7;m.roughness=.45;m.roughnessMap=null;}}}catch(e){}return m;};}
/* ---------- sahne eşyaları: ahşap, kaya, taş, metal (sandık, sütun, fener, kazık…) ---------- */
{const _pm=propMats;propMats=function(){const M=_pm.apply(this,arguments);try{if(TX12.on&&M&&!M._tx12){M._tx12=1;const P=TX12.props;txSet12(M.wood,'sx_'+P.wood+'_0');txSet12(M.woodD,'sx_'+P.woodD+'_0');txSet12(M.stone,'sx_'+P.stone+'_0');txSet12(M.stoneD,'sx_'+P.stoneD+'_1');txSet12(M.metal,'sx_'+P.metal+'_0');}}catch(e){}return M;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim dokular (zemin, duvar, kumaş, metal) <button class="btn sm" data-tx12="1">${TX12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tx12]');if(!b)return;TX12.on=!TX12.on;SET.tex12=TX12.on;saveSet();b.textContent=TX12.on?'Açık':'Kapalı';});
