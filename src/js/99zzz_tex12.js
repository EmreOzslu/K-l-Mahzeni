/* ================= Alfa 1.2+ · Emre'nin doku paketleri (assets/tex/em_*: renk + türetilmiş normal + pürüzlülük, döşenebilir)
   Zindan zemin/duvar (bölgeye göre), Kül Kalesi zemini ve çatıları, açık dünya toprağı (yöne göre), kahraman kumaşı/pelerini/derisi/zincir zırhı.
   Önceden gerçek dokular yalnız Orta/Yüksek kalitede yükleniyordu; telefonlar Düşük'e düştüğü için hiç doku görmüyordu.
   Artık her kalitede renk haritası uygulanır; normal/pürüzlülük Orta ve üstünde. ================= */
const TX12={on:SET.tex12!==false,
 dun:{0:['em_cobble','em_crackstone','em_brick'],1:['em_mossflag','em_slate','em_ruinbrick'],2:['em_leaves','em_mudtrack','em_caverock'],3:['em_lavarock','em_emberrock','em_caverock'],4:['em_slate','em_crackstone','em_ruinbrick'],town:['em_cobble','em_mossflag','em_brick']},
 world:{bozkir:['em_drygrass','em_mudtrack','em_cliff'],kuzey:['em_ash','em_gravel','em_cliff'],dogu:['em_ashember','em_cracked','em_caverock'],bati:['em_cracked','em_mud','em_cliff']},
 kind:{cloth:'em_linen',velvet:'em_damask',wool:'em_clothblack',burlap:'em_linen',leather:'em_leather',leather2:'em_straps',pants:'em_leather',chain:'em_chain',fur:'em_fur'},
 cur:{}};
function txFull12(){return !LOW&&SET.q!=='low';}
function txSet12(m,n,tint){if(!m||!n)return;try{m.map=pbr(n,'diff');if(txFull12()){m.normalMap=pbr(n,'nor');if(m.normalScale)m.normalScale.set(1.1,1.1);if(m.isMeshStandardMaterial){m.roughnessMap=pbr(n,'rough');m.roughness=1;}}m.bumpMap=null;m.needsUpdate=true;}catch(e){}}
function txZone12(z){if(!TX12.on||!z)return;const key=z.kind==='town'?'town':z.act;let L=TX12.dun[key];if(z.world)L=TX12.world[z.dir10||'bozkir']||L;if(!L)return;const M=actMats(key);const sig=L.join();if(TX12.cur[key]===sig)return;TX12.cur[key]=sig;
 const tf=z.kind==='town'?.7:z.world?.75:.72;txSet12(M.floor[0],L[0]);txSet12(M.floor[1],L[0]);txSet12(M.wall,L[2]);txSet12(M.cap,L[2]);
 for(const m of[M.floor[0],M.floor[1]])if(m&&m.color){const c=m.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.55)*tf,lerp(c.g/mx,1,.55)*tf,lerp(c.b/mx,1,.55)*tf);}
 if(M.wall&&M.wall.color){const c=M.wall.color;const mx=Math.max(c.r,c.g,c.b,.01);c.setRGB(lerp(c.r/mx,1,.5)*.8,lerp(c.g/mx,1,.5)*.8,lerp(c.b/mx,1,.5)*.8);}
 /* çatılar (Kül Kalesi evleri ve köy/şehir katları): arduvaz kiremit */if(z.group){const rm=new Set();z.group.traverse(o=>{const g=o.geometry;if(o.isMesh&&g&&g.parameters&&g.parameters.radialSegments===4&&g.type==='ConeGeometry'&&o.material&&!rm.has(o.material)){rm.add(o.material);txSet12(o.material,'em_roof');}});}}
{const _sz=switchZone;switchZone=function(z,p){try{txZone12(z);}catch(e){console.warn('tex12',e);}return _sz.apply(this,arguments);};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},0);
/* kahraman malzemeleri: Düşük kalitede de doku; zincir gömlek artık zincir örgüsü (eskiden dokusuzdu); kumaşlar nötr gri → sınıf/pelerin rengi aynen uygulanır */
{const _hm=hMat;hMat=function(kind,col,o){const m=_hm.apply(this,arguments);try{if(!TX12.on||!m)return m;const t=TX12.kind[kind];if(t){txSet12(m,t);if(kind==='chain'&&m.isMeshStandardMaterial){m.metalness=.7;m.roughness=.45;m.roughnessMap=null;}}
  else if(LOW&&(kind==='plate'||kind==='rust')&&!m.map){m.map=pbr(kind==='rust'?'metal_plate_02':'metal_plate','diff');m.needsUpdate=true;}}catch(e){}return m;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Çizim dokular (zemin, duvar, kumaş) <button class="btn sm" data-tx12="1">${TX12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-tx12]');if(!b)return;TX12.on=!TX12.on;SET.tex12=TX12.on;saveSet();b.textContent=TX12.on?'Açık':'Kapalı';});
/* ---------- zemin/duvar tekrarını kır: dünya-uzayı UV + doku bombalama ----------
   Eskiden her 1×1 karo dokunun tamamını baştan gösteriyordu → belirgin ızgara. Şimdi:
   • UV dünya konumundan (yatay yüz xz, dikey yüz xy/zy) → doku karolar ve duvarlar boyunca kesintisiz akar
   • aynı doku 2. kez döndürülmüş + farklı ölçekte örneklenir, alçak frekanslı gürültüyle karıştırılır → desen tekrarı gözden kaybolur
   • geniş ölçekli ton/parlaklık değişimi (lekeler, aşınma) → büyük alanlar tekdüze görünmez */
const WUV12=new WeakSet();
const WUVN12=`float h12(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n12(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h12(i),h12(i+vec2(1,0)),u.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),u.x),u.y);}`;
function wuv12(m,sc){if(!m||WUV12.has(m))return;WUV12.add(m);const prev=m.onBeforeCompile;
 m.onBeforeCompile=function(sh,r){if(prev&&prev!==THREE.Material.prototype.onBeforeCompile)try{prev.call(this,sh,r);}catch(e){}
  sh.uniforms.uS12={value:sc};
  sh.vertexShader=sh.vertexShader.replace('#include <uv_pars_vertex>','#include <uv_pars_vertex>\nuniform float uS12;varying vec2 vW12;').replace('#include <uv_vertex>',`#include <uv_vertex>
  {vec4 w=vec4(position,1.0);
   #ifdef USE_INSTANCING
   w=instanceMatrix*w;
   #endif
   w=modelMatrix*w;vec3 an=abs(normal);vec2 q=an.y>.5?w.xz:(an.x>.5?vec2(w.z,-w.y):vec2(w.x,-w.y));
   #ifdef USE_UV
   vUv=q*uS12;
   #endif
   vW12=w.xz;}`);
  sh.fragmentShader=sh.fragmentShader.replace('#include <uv_pars_fragment>','#include <uv_pars_fragment>\nvarying vec2 vW12;\n'+WUVN12).replace('vec4 sampledDiffuseColor = texture2D( map, vUv );',
   `vec2 p12=vUv;float m12=smoothstep(.3,.7,n12(vW12*.21));vec2 q12=mat2(.0,1.,-1.,.0)*p12*.79+vec2(.37,.71);
   vec4 sampledDiffuseColor=mix(texture2D(map,p12),texture2D(map,q12),m12);
   sampledDiffuseColor.rgb*=mix(.8,1.12,n12(vW12*.09+7.3))*mix(.93,1.04,n12(vW12*.6+3.1));`);};
 m.customProgramCacheKey=function(){return'wuv12_'+sc;};m.needsUpdate=true;}
{const _tz=txZone12;txZone12=function(z){const r=_tz.apply(this,arguments);try{if(!TX12.on||!z)return r;const M=actMats(z.kind==='town'?'town':z.act);
  wuv12(M.floor[0],.42);wuv12(M.floor[1],.42);wuv12(M.wall,.5);wuv12(M.cap,.5);}catch(e){console.warn('wuv12',e);}return r;};}
setTimeout(()=>{try{if(Z)txZone12(Z);if(TOWN)txZone12(TOWN);}catch(e){}},50);
