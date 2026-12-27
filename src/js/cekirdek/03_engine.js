/* ================= MOTOR: ayarlar (SET), kalite profili, renderer/sahne/kamera, ışıklar, bloom, parçacık sistemi (PA/PN), efekt yardımcıları, kamera takibi ================= */
let SLOW=0;function slowmo(t){SLOW=Math.max(SLOW,t);}
let Z=null,TOWN=null,DZ=null,P=null,ST={},T=0;
const SET={q:'auto',sound:true,klip:true,hideNormal:false,pick:1,pdWin:.25,aeq9:false};
try{const d=JSON.parse(localStorage.getItem('km2set')||'{}');if(d&&typeof d==='object'&&!Array.isArray(d))for(const k of Object.keys(d))if(k!=='__proto__')SET[k]=d[k];}catch(e){}
if(!['auto','low','mid','high'].includes(SET.q))SET.q='auto';
function saveSet(){try{localStorage.setItem('km2set',JSON.stringify(SET));}catch(e){}}
function gameLanguage489(){
 try{const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='tr')return q;}catch(_){}
 if(SET.lang==='en'||SET.lang==='tr')return SET.lang;
 let os=[];
 try{if(APK10&&typeof window.KMAndroid?.systemLocales==='function')os=String(window.KMAndroid.systemLocales()||'').split(',');}catch(_){}
 const pref=navigator.languages?.length?navigator.languages:[navigator.language];
 for(const l of [...os,...pref]){
  const b=String(l||'').trim().toLowerCase().split(/[-_]/)[0];
  if(b==='tr'||b==='en')return b;
 }
 return 'en';
}
/* 1112 · Oyuncu yalnız hedef kare hızını seçer (SET.fps: 30 ya da 60); görüntüyü oyun cihazı ölçüp seçer (x/zkalite1112).
   Doku ve ışık kademesi açılışta kurulur, oyun sürerken değişmez: ölçülmüş karar km_kare1112'de cihaz adıyla durur ve burada okunur.
   İlk açılışta ölçüm yoktur; ekran kartının adından tahmin edilir. */
const KARE03=(()=>{
 const oto=!!navigator.webdriver&&!/[?&]kare=1\b/.test(location.search),tel=/iPad|iPhone|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
 let d={};try{d=JSON.parse(localStorage.getItem('km_kare1112')||'{}')||{};}catch(e){}
 /* eski ayar yığını bir kez temizlenir: elle kısılmış görüntü yeni düzene taşınmasın */
 if(SET.kare!==1&&!oto){SET.fps=SET.bat===true||SET.bat14===true?30:60;SET.q='auto';SET.kare=1;
  for(const k of ['bat','bat14','netlik','net31','net706','akici706','hz64','fps486','aa10','pre6','taban63','tex12','fx13','body12','dnGL12','vfx10','lan25','fgl25','sin900','gok902','sabah830'])delete SET[k];
  try{for(const k of ['km_net31','km_t63','km_fg25','km_kal995'])localStorage.removeItem(k);}catch(e){}saveSet();}
 if(SET.fps!==30)SET.fps=60;
 const tahmin=g=>{
  if(tel)return /Adreno[^0-9]*(7[3-9]\d|8\d\d)|Immortalis|Mali-G(71[05]|72\d|9\d\d)|Xclipse 9[2-9]\d/i.test(g)?{60:'mid',30:'high'}:{60:'mid',30:'mid'};
  return /RTX|GTX (9[678]|1[0-9])|Radeon RX|Radeon Pro|Radeon.*(5[67]|6[6-9]|7[6-9]|90)\d\d|Apple M\d|Intel.*Arc.*[AB]\d\d\d/i.test(g)?{60:'high',30:'high'}:{60:'mid',30:'mid'};};
 const kartAdi=()=>{try{const c=document.createElement('canvas').getContext('webgl'),x=c.getExtension('WEBGL_debug_renderer_info'),n=String(c.getParameter(x?x.UNMASKED_RENDERER_WEBGL:c.RENDERER)||'');const l=c.getExtension('WEBGL_lose_context');if(l)l.loseContext();return n;}catch(e){return '';}};
 /* Taban: LOW'da mahzenin vitraylı cephesi, uçurumu ve ateşi hiç kurulmaz. Otomatik karar oraya inemez; zorlanan cihazda çözünürlük ve efekt iner.
    Yalnız 2 GB ve altı Android eskisi gibi LOW açılır. Elle seçilen "düşük" etkilenmez. */
 const alt=/Android/i.test(navigator.userAgent)&&navigator.deviceMemory>0&&navigator.deviceMemory<=2?0:1;
 let karar=null;
 if(!oto){
  if(!d.t){d={kart:kartAdi(),t:null,b:{},tavan:null};d.t=tahmin(d.kart);}
  /* en üst kademede telefon belleği yetmeyip sayfa çökerse izi kalır: o cihazda bir daha denenmez */
  try{if(localStorage.getItem('km_kare_dene')){d.tavan='mid';localStorage.removeItem('km_kare_dene');}}catch(e){}
  if(alt)for(const k of [30,60]){if(d.t[k]==='low')d.t[k]='mid';if(d.b&&d.b[k]===0)d.b[k]=1;}
  if(d.tavan==='mid')for(const k of [30,60])if(d.t[k]==='high')d.t[k]='mid';
  karar=d.t[SET.fps];if(!['low','mid','high'].includes(karar))karar=null;
  try{localStorage.setItem('km_kare1112',JSON.stringify(d));if(tel&&karar==='high')localStorage.setItem('km_kare_dene','1');}catch(e){}
 }
 return{oto,tel,d,karar,tahmin,alt};
})();
function qualityBoot489(q,android,tv,mem,karar){
 if(q!=='auto')return q;
 if(!tv&&karar)return android&&karar==='high'&&mem>0&&mem<=4?'mid':karar;
 return android&&!tv&&Number.isFinite(mem)&&mem>0&&mem<=2?'low':'mid';
}
const MOBILE=/iPad|iPhone|iPod|Android/i.test(navigator.userAgent)||(navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent));
const ANDROID296=/Android/i.test(navigator.userAgent);
if(ANDROID296)document.documentElement.classList.add('android296');
const APK10=/KulMahzeniAndroid/.test(navigator.userAgent);
/* Mobilde elle seçilen Dengeli profil kenarları 138 geçişinde yumuşatır.
   Son ekran üçgeni için ayrı MSAA arabelleği ayırma. Açık tercih korunur. */
const TV10=/KulMahzeniTV/.test(navigator.userAgent);
const QREQUEST03=qualityBoot489(SET.q,ANDROID296,TV10,navigator.deviceMemory,KARE03.karar);
const autoMobile03=MOBILE&&!TV10&&QREQUEST03!=='high'&&SET.aa10==null&&
 (SET.netlik==='dengeli'||(SET.q==='auto'&&SET.netlik!=='ultra'&&SET.netlik!=='pil'&&SET.net31!==false&&SET.akici706!==false&&SET.net706!==false&&!SET.bat&&!SET.bat14&&!/[?&](?:fpsdeep=0(?:&|$)|c706=)/.test(location.search)));
 // The real automatic mobile path uses one modest-density canvas. Avoid
 // keeping 4x native multisampling allocations alive by default; explicit
 // AA, Ultra, battery/TV and manual quality choices retain their old path.
const AA10=SET.aa10!=null?!!SET.aa10:(QREQUEST03!=='low'&&!TV10&&!autoMobile03);
let renderSafe03=false,renderBoot03=null;
try{
 renderBoot03=new THREE.WebGLRenderer({antialias:AA10,powerPreference:'high-performance',stencil:false});
}catch(first){
 try{
  /* Yeni canvas: başarısız bağlam/öznitelikler önceki canvas'a bağlı kalabilir. */
  renderBoot03=new THREE.WebGLRenderer({antialias:false,powerPreference:'default',alpha:false,stencil:false,failIfMajorPerformanceCaveat:false});
  renderSafe03=true;
 }catch(second){
  console.warn('Ashbelow · WebGL',first,second);
 }
}
if(!renderBoot03){
 const lang=gameLanguage489();
 const tr=lang==='tr',title=$('#startO'),begin=$('#bNew'),notice=$('#nojs')||document.createElement('div');
 if(begin){begin.textContent=tr?'WebGL gerekli':'WebGL required';begin.disabled=true;}
 const slots=$('#bSlots');if(slots)slots.disabled=true;
 notice.id='webglBoot03';notice.setAttribute('role','alert');notice.lang=lang;
 notice.style.cssText='max-width:34rem;margin:14px auto 18px;padding:12px 15px;border:1px solid #79634e;border-radius:6px;background:#211b17;color:#ffe2c6;font-size:14px;line-height:1.45';
 notice.textContent=tr?'Grafik motoru başlatılamadı. Tarayıcıda donanım hızlandırmayı (varsa) aç, diğer sekmeleri kapat ve yeniden dene. Olmazsa güncel bir tarayıcı veya başka bir cihaz kullan.':'The graphics engine could not start. If available, enable hardware acceleration, close other tabs, and try again. If that does not help, use an updated browser or another device.';
 const retry=document.createElement('button');retry.type='button';retry.className='btn';retry.style.cssText='display:block;margin:10px auto 0';
 retry.textContent=tr?'Yeniden dene':'Try again';retry.addEventListener('click',()=>location.reload());notice.appendChild(retry);
 if(!notice.isConnected)(title?.firstElementChild||document.body).appendChild(notice);
 return;
}
const renderer=renderBoot03;
// A recovery context has a lower pixel budget for this session only. Legacy
// Android/tablet startup hooks must not put its first large allocation back.
if(renderSafe03){
 const assignRatio=renderer.setPixelRatio;
 renderer.setPixelRatio=function(value){return assignRatio.call(this,value===undefined?value:Math.min(1,value));};
}
const oranHam03=renderer.setPixelRatio;/* çözünürlüğün tek sahibi (1112) buradan yazar */
const QL=renderSafe03?'low':QREQUEST03,LOW=QL==='low',MID=QL==='mid',HIGH=QL==='high';
renderer.setPixelRatio(Math.min(devicePixelRatio||1,renderSafe03?1:HIGH?1.75:MID?1.5:1.15));
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=MOBILE?1.22:1.3;
$('#wrap').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x07080a);scene.fog=new THREE.Fog(0x07080a,15,31);
const camera=new THREE.PerspectiveCamera(40,1,.1,120);scene.add(camera);
const hemi=new THREE.HemisphereLight(0x4a546e,0x180c06,.6);scene.add(hemi);
const dirL=new THREE.DirectionalLight(0x98a2aa,.3);dirL.position.set(-6,12,3);scene.add(dirL);scene.add(dirL.target);
const torch=new THREE.PointLight(0xffb070,1.3,11,1.6);scene.add(torch);
const LP=[];for(let i=0;i<(LOW?2:MID?3:5);i++){const l=new THREE.PointLight(0xff9050,0,8.5,2);scene.add(l);LP.push(l);}
/* 1075 · alan efektinin opaklığı: göze %30 daha saydam. Bloom'lu masaüstünde karışım doğrusal ışıkta olduğundan aynı sonuç ×0,5 ister (ölçüm: masaüstü 0,71, telefon 0,70). */
let ALAN03=((LOW||MOBILE)?.7:.5)*kisma1036(1);const UA1036={value:ALAN03},UD1036={value:1};/* 1036 kata göre açar; gölgelendiriciler UA1036'yı, vitray yansıması UD1036'yı (dövüş) okur */
let composer=null,NEEDG=false;
function setupComposer(){composer=null;if(LOW||MOBILE||!THREE.EffectComposer||!THREE.UnrealBloomPass)return;/* mobilde tam ekran bloom pus yapıyordu: doğrudan keskin render */
 try{composer=new THREE.EffectComposer(renderer);composer.addPass(new THREE.RenderPass(scene,camera));
  const bp=new THREE.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.32,.25,.92);if(true){const o=bp.setSize.bind(bp);const dv=(/Android|iPhone|iPad/.test(navigator.userAgent)||navigator.maxTouchPoints>1)?3:2;bp.setSize=(w,h)=>o(Math.max(2,w/dv|0),Math.max(2,h/dv|0));}composer.addPass(bp);
  if(THREE.GammaCorrectionShader)composer.addPass(new THREE.ShaderPass(THREE.GammaCorrectionShader));}catch(e){composer=null;}}
/* Oyun içi izdüşümler: HUD yazımlarından sonra pencereyi tekrar ölçme. */
const VP03={w:innerWidth,h:innerHeight};
function resize(){VP03.w=innerWidth;VP03.h=innerHeight;renderer.setSize(VP03.w,VP03.h);camera.aspect=VP03.w/VP03.h;camera.updateProjectionMatrix();if(composer)composer.setSize(innerWidth,innerHeight);
 const sc=renderer.getDrawingBufferSize(new THREE.Vector2()).y/(2*Math.tan(camera.fov*Math.PI/360));if(window.PA){PA.mat.uniforms.scale.value=sc;PN.mat.uniforms.scale.value=sc;}}
addEventListener('resize',resize);

/* ---------- particles ---------- */
// Mobile scene readability: FX silhouettes, not gameplay telegraphs or scene exposure.
const contrastMobile610={value:0};
function activeContrast610(){return MOBILE&&MODE==='play'&&Z?.kind==='dungeon'&&!Z.world&&!Z.pvp&&!Z.rift&&!IN27.on&&!PRO10.on;}
function obscuringSpark610(px,py,pz,sz,ax,ay,az,vx,vy,vz,inv){
 const dx=px-ax,dy=py-ay,dz=pz-az;
 const t=(dx*vx+dy*vy+dz*vz)*inv;
 if(t<.025||t>.86)return 1;
 const rx=dx-vx*t,ry=dy-vy*t,rz=dz-vz*t;
 const rad=.12+sz*.55+.25*(1-t),q=(rx*rx+ry*ry+rz*rz)/(rad*rad);
 if(q>=1)return 1;
 const k=Math.max(0,q);
 return .36+.64*k*k*(3-2*k);
}
class PSys{
 constructor(n,add){this.n=n;this.p=new Float32Array(n*3);this.v=new Float32Array(n*3);this.c=new Float32Array(n*3);this.s=new Float32Array(n);this.a=new Float32Array(n);this.baseAlpha=new Float32Array(n);
  this.l=new Float32Array(n);this.ml=new Float32Array(n);this.g=new Float32Array(n);this.d=new Float32Array(n);this.gr=new Float32Array(n);this.s0=new Float32Array(n);this.i=0;
  this.liveSlots=new Int32Array(n);this.slotIndex=new Int32Array(n);this.slotIndex.fill(-1);
  for(let k=0;k<n;k++)this.p[k*3+1]=-999;
  const geo=new THREE.BufferGeometry(),dynamic=(a,n)=>new THREE.BufferAttribute(a,n).setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);
  geo.setAttribute('position',dynamic(this.p,3));geo.setAttribute('color',dynamic(this.c,3));
  geo.setAttribute('size',dynamic(this.s,1));geo.setAttribute('alpha',dynamic(this.a,1));geo.setDrawRange(0,0);
  this.mat=new THREE.ShaderMaterial({uniforms:{scale:{value:400}},transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,
   vertexShader:'attribute float size;attribute float alpha;attribute vec3 color;varying vec3 vC;varying float vA;uniform float scale;void main(){vC=color;vA=alpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=size*scale/-mv.z;gl_Position=projectionMatrix*mv;}',
   fragmentShader:'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=(1.-smoothstep(0.,.5,d))*vA;if(a<.01)discard;gl_FragColor=vec4(vC,a);}'});
  this.pts=new THREE.Points(geo,this.mat);this.pts.frustumCulled=false;this.pts.renderOrder=5;scene.add(this.pts);this.geo=geo;this.alive=0;}
 // r147 uploads a whole buffer on first use. Reset then too, so the next change
 // gets a fresh version. Merge edits until upload, even across skipped renders.
 static uploaded(){this.updateRange.count=-1;}
 static dirty(attr,start,end){
  const r=attr.updateRange;
  if(r.count<0){r.offset=start;r.count=end-start;attr.needsUpdate=true;return;}
  const hi=Math.max(end,r.offset+r.count);
  r.offset=Math.min(start,r.offset);r.count=hi-r.offset;
 }
 syncSlots(start,end,color){
  const a=this.geo.attributes;
  PSys.dirty(a.position,start*3,end*3);
  PSys.dirty(a.alpha,start,end);
  PSys.dirty(a.size,start,end);
  if(color)PSys.dirty(a.color,start*3,end*3);
 }
 emit(x,y,z,vx,vy,vz,life,size,col,grav,drag,grow,opacity=1,readabilitySpark=false){const k=this.i;this.i=(this.i+1)%this.n;const k3=k*3;
  this.p[k3]=x;this.p[k3+1]=y;this.p[k3+2]=z;this.v[k3]=vx;this.v[k3+1]=vy;this.v[k3+2]=vz;this.c[k3]=col[0];this.c[k3+1]=col[1];this.c[k3+2]=col[2];
  this.l[k]=this.ml[k]=life;this.s0[k]=this.s[k]=size;this.g[k]=grav||0;this.d[k]=drag||0;this.gr[k]=grow||0;this.baseAlpha[k]=readabilitySpark?-opacity:opacity;this.a[k]=opacity;this.syncSlots(k,k+1,true);
  if(life>0){
   if(this.slotIndex[k]<0){this.slotIndex[k]=this.alive;this.liveSlots[this.alive++]=k;}
   // Some emitters run after update(); never wait a frame to extend visibility.
   const range=this.geo.drawRange;if(!range.count)this.geo.setDrawRange(k,1);
   else if(k<range.start||k>=range.start+range.count){const lo=Math.min(k,range.start),hi=Math.max(k+1,range.start+range.count);this.geo.setDrawRange(lo,hi-lo);}
  }
  else{if(this.slotIndex[k]>=0)this.removeLive(this.slotIndex[k],k);this.p[k3+1]=-999;this.a[k]=0;}}
 removeLive(j,k){const tail=this.liveSlots[--this.alive];if(j<this.alive){this.liveSlots[j]=tail;this.slotIndex[tail]=j;}this.slotIndex[k]=-1;}

 update(dt){this.sparkCount=0;if(dt<=0)return;
  const range=this.geo.drawRange;
  // Include newly expired slots so a later wrap cannot reveal stale pixels.
  if(range.count)this.syncSlots(range.start,range.start+range.count,false);
  if(!this.alive){if(range.count)this.geo.setDrawRange(0,0);return;}
  const fade=typeof PA!=='undefined'&&this===PA&&activeContrast610(),cx=fade?camera.position.x:0,cy=fade?camera.position.y:0,cz=fade?camera.position.z:0;
  const vx=fade?P.x-cx:0,vy=fade?.94-cy:0,vz=fade?P.z-cz:0;
  const inv=fade?1/Math.max(.01,vx*vx+vy*vy+vz*vz):0;
  // The live-slot swap order and every Float32 write remain the same.
  // Cache the fixed typed-array references within this synchronous step.
  const p=this.p,v=this.v,l=this.l,ml=this.ml,g=this.g,d=this.d,sz=this.s,s0=this.s0,gr=this.gr,alpha=this.a,base=this.baseAlpha,slots=this.liveSlots,index=this.slotIndex;
  let alive=this.alive,j=0,lo=this.n,hi=-1;while(j<alive){const k=slots[j];l[k]-=dt;const k3=k*3;
   if(l[k]<=0){p[k3+1]=-999;alpha[k]=0;const tail=slots[--alive];this.alive=alive;if(j<alive){slots[j]=tail;index[tail]=j;}index[k]=-1;continue;}
   j++;if(k<lo)lo=k;if(k>hi)hi=k;
   v[k3+1]-=g[k]*dt;const dr=1-d[k]*dt;v[k3]*=dr;v[k3+1]*=dr;v[k3+2]*=dr;p[k3]+=v[k3]*dt;p[k3+1]+=v[k3+1]*dt;p[k3+2]+=v[k3+2]*dt;
   const t=l[k]/ml[k];const a=base[k];sz[k]=s0[k]*(1+gr[k]*(1-t));
   alpha[k]=Math.abs(a)*Math.min(1,t*2.2)*(fade&&a<0?obscuringSpark610(p[k3],p[k3+1],p[k3+2],sz[k],cx,cy,cz,vx,vy,vz,inv):1);}
  this.geo.setDrawRange(alive?lo:0,alive?hi-lo+1:0);
 }
 clear(){
  const range=this.geo.drawRange;
  if(range.count)this.syncSlots(range.start,range.start+range.count,false);
  while(this.alive){const k=this.liveSlots[--this.alive];this.slotIndex[k]=-1;this.l[k]=0;this.p[k*3+1]=-999;this.a[k]=0;}
  this.geo.setDrawRange(0,0);
 }
}
/* çağrıların bir kısmı renk listesi, onaltılık renk ya da eksik boy/ömür veriyor: NaN renk siyah kare çiziyor, NaN ömür parçacığı hiç göstermiyordu.
   emit'in kendi metni web paketleyicisinin (patch-game.mjs) çapası olduğundan süzgeç dışarıda. */
{const _em=PSys.prototype.emit;PSys.prototype.emit=function(x,y,z,vx,vy,vz,life,size,col,grav,drag,grow,opacity,spark){
 if(typeof col==='number')col=[(col>>16&255)/255,(col>>8&255)/255,(col&255)/255];else if(col&&typeof col[0]!=='number'&&Array.isArray(col[0]))col=pick(col);
 return _em.call(this,x,y,z,vx,vy,vz,life===life?life:1,size===0||size>0?size:.6,col,grav,drag,grow,opacity,spark);};}
const PA=new PSys(LOW?1200:MID?2200:3200,true),PN=new PSys(LOW?450:MID?900:1300,false);window.PA=PA;window.PN=PN;
const QF=LOW?.45:MID?.7:1,qn=n=>Math.max(1,Math.round(n*QF));
const C_FIRE=[[1,.55,.15],[1,.75,.3],[1,.35,.08]],C_ICE=[[.6,.9,1],[.85,.97,1],[.4,.75,1]],C_LIT=[[1,.95,.5],[.8,.8,1],[1,1,.8]],C_BLOOD=[.45,.02,.02];
function sparks(x,y,z,cols,n,spd,life,size,grav){
 // Yoğun karelerde yalnız dekoratif kıvılcımları azalt.
 const count=qn(n),limit=Math.max(0,Math.min(count,Math.ceil(PA.n*.075-(PA.sparkCount||0))));
 PA.sparkCount=(PA.sparkCount||0)+limit;
 for(let i=0;i<limit;i++){const a=R(0,6.283),u=R(-.1,1),s=spd*R(.3,1);PA.emit(x,y,z,Math.cos(a)*s,u*s,Math.sin(a)*s,life*R(.6,1.2),size*R(.7,1.3),Array.isArray(cols[0])?pick(cols):cols,grav==null?7:grav,1.5,0,1,!!MOBILE);}}
const GROUND_DUST_WHITE334=[1,1,1];
function smoke(x,y,z,n,col,size,life,opacity=1){
 if(Z?.kind==='dungeon'&&y<=.22&&opacity===SURFACE_HAZE276){col=GROUND_DUST_WHITE334;opacity=.11;}
 for(let i=0;i<qn(n);i++)PN.emit(x+R(-.3,.3),y+R(0,.3),z+R(-.3,.3),R(-.4,.4),R(.4,1.2),R(-.4,.4),life*R(.7,1.2),size*R(.7,1.2),col||[.08,.07,.07],-.3,1,2.2,opacity);}
function blood(x,y,z,n,dir){for(let i=0;i<qn(n);i++){const a=(dir==null?R(0,6.28):dir+R(-.8,.8)),s=R(1.5,4.5);PN.emit(x,y,z,Math.cos(a)*s,R(1,3.5),Math.sin(a)*s,R(.35,.7),R(.08,.16),[R(.35,.55),.02,.02],12,1,0);}}
function fireBurst(x,y,z,r){const v=Math.min(2.55,r);
 SPELL282.flare(x,y,z,v);sparks(x,y,z,C_FIRE,9*v,3.8*v,.42,.085,4.8);
 smoke(x,y,z,4*v,[.09,.062,.044],.63*v,.86,.57);}
function frostBurst(x,y,z,r){SPELL282.frost(x,Math.max(.04,y*.48),z,Math.min(3.7,r)*1.16);
 sparks(x,y,z,C_ICE,11*r,4.1*r,.37,.072,7.5);}

/* ---------- fx meshes ---------- */
const FXG={ring:new THREE.RingGeometry(.86,1,48),disc:new THREE.CircleGeometry(1,40),arc:new THREE.RingGeometry(.4,1,24,1,-1.2,2.4),sph:new THREE.SphereGeometry(1,14,10),plane:new THREE.PlaneGeometry(1,1),cone:new THREE.ConeGeometry(1,1,10)};
const fxl=[];
function fadeMat(col,op,blend,tex){return new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:op,depthWrite:false,side:THREE.DoubleSide,blending:blend===false?THREE.NormalBlending:THREE.AdditiveBlending,map:tex||null});}
function addFx(mesh,life,upd){scene.add(mesh);fxl.push({mesh,life,max:life,upd});return mesh;}
function updateFx(dt){for(let i=fxl.length-1;i>=0;i--){const f=fxl[i];f.life-=dt;const k=clamp(1-f.life/f.max,0,1);if(f.upd)f.upd(f.mesh,k,dt);
 if(f.life<=0){scene.remove(f.mesh);f.mesh.traverse(o=>{if(o.material&&o.material.dispose)o.material.dispose();if(o.geometry&&o.userData.own)o.geometry.dispose();});fxl.splice(i,1);}}}
/* Ground overlays only; tele()/tele7() warning geometry does not use these styles. */
const GROUND_MARK_MAX334=.20;
function groundAlpha334(op){return Math.min(GROUND_MARK_MAX334,Math.max(0,op));}
function ringFx(x,z,col,r0,r1,life,y,op){
 const floor=Z?.kind==='dungeon'&&(y??.06)<=.18,alpha=floor?groundAlpha334(op||.9):(op||.9);
 const m=new THREE.Mesh(FXG.ring,fadeMat(floor?0xffffff:col,alpha,!floor));
 m.rotation.x=-Math.PI/2;m.position.set(x,y||.06,z);return addFx(m,life,(o,k)=>{o.scale.setScalar(lerp(r0,r1,easeOut(k)));o.material.opacity=alpha*(1-k);});}
/* 678 · parlama düz beyaz küre değil, kenarı yumuşak ışık lekesi (tek geçiş, kameraya dönük) */
let PAR678=null;
function parTex678(){if(PAR678)return PAR678;const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);
 g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.16,'rgba(255,255,255,.62)');g.addColorStop(.42,'rgba(255,255,255,.17)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return PAR678=new THREE.CanvasTexture(c);}
const PG678=new THREE.PlaneGeometry(3.2,3.2);
function flashFx(x,y,z,col,r,life){const M=fadeMat(col,.8,true,parTex678());M.side=THREE.FrontSide;const m=new THREE.Mesh(PG678,M);m.position.set(x,y,z);m.quaternion.copy(camera.quaternion);return addFx(m,life||.25,(o,k)=>{o.scale.setScalar(r*(.45+k*.75));o.material.opacity=.8*(1-k)*(1-k);});}
function boltFx(pts,col,w,fork=false,conceal=false){const g=new THREE.BufferGeometry();const arr=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];const n=6;let px=a[0],py=a[1],pz=a[2];for(let j=1;j<=n;j++){const t=j/n,jit=j===n?0:.35;const x=lerp(a[0],b[0],t)+R(-jit,jit),y=lerp(a[1],b[1],t)+R(-jit,jit)*.5,z=lerp(a[2],b[2],t)+R(-jit,jit);arr.push(px,py,pz,x,y,z);px=x;py=y;pz=z;}}
 if(fork){for(let i=0;i<pts.length-1;i++){
  const a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[2]-a[2],d=Math.hypot(dx,dz);
  if(d<.85)continue;
  // Start on the actual jittered trunk, then splay off it without implying another hit.
  const k=i*36+15,x=arr[k],y=arr[k+1],z=arr[k+2],sg=i%2?1:-1,rad=Math.min(.55,d*.23);
  const mx=x+(dx*.21+dz*sg*rad*.56)/d,mz=z+(dz*.21-dx*sg*rad*.56)/d;
  arr.push(x,y,z,mx,y+.12,mz,mx,y+.12,mz,x+(dx*.39+dz*sg*rad)/d,y-.1,z+(dz*.39-dx*sg*rad)/d);
 }}
 g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:col,transparent:true,blending:THREE.AdditiveBlending}));l.userData.own=1;l.visible=!conceal;
 addFx(l,.18,(o,k)=>{o.material.opacity=1-k;});const l2=l.clone();l2.userData.own=0;/* .1s core borrows the .18s primary line buffer */l2.material=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending});addFx(l2,.1,(o,k)=>{o.material.opacity=1-k;});}

/* ---------- decals ---------- */
const decalGeo=new THREE.PlaneGeometry(1,1);
/* Yalnız darbelerin zeminde bıraktığı görsel katman. */
const GROUND_IMPACT_OPACITY=.63, SURFACE_HAZE276=.40;
const GROUND_MARK_TEX334=new WeakMap();
function groundWhite334(tex){
 const img=tex?.image;
 if(!img?.width||!img?.height)return tex;
 let result=GROUND_MARK_TEX334.get(tex);if(result)return result;
 const c=cnv(img.width,img.height),x=c.getContext('2d');
 if(!x)return tex;
 x.drawImage(img,0,0);x.globalCompositeOperation='source-in';
 x.fillStyle='#ffffff';x.fillRect(0,0,c.width,c.height);
 result=ctex(c);GROUND_MARK_TEX334.set(tex,result);return result;
}
function impactDecal(tex,x,z,size,col,op,life){
 const alpha=op*GROUND_IMPACT_OPACITY*SURFACE_HAZE276;
 return Z?.kind==='dungeon'?decal(groundWhite334(tex),x,z,size,0xffffff,groundAlpha334(alpha),life):
  decal(tex,x,z,size,col,alpha,life);
}
const DMP10=[];function decalFree10(m){if(m&&m.material&&DMP10.length<160){m.material.map=null;DMP10.push(m.material);}}
function decal(tex,x,z,size,col,op,life,blend,zone){const ZZ=zone||Z;if(!ZZ)return;
 // Static and expired scorch marks are cosmetic; preserve the active oil patch marker.
 if(ZZ.kind==='dungeon'&&tex===TEX.scorch&&!(col===0x2a2018&&life>900)){
  tex=groundWhite334(tex);col=0xffffff;op=groundAlpha334(op||1);blend=false;
 }
 const dm=DMP10.pop()||new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});dm.map=tex;dm.color.set(col||0xffffff);dm.opacity=op||1;const bl=blend?THREE.AdditiveBlending:THREE.NormalBlending;if(dm.blending!==bl){dm.blending=bl;dm.needsUpdate=true;}const m=new THREE.Mesh(decalGeo,dm);
 m.rotation.x=-Math.PI/2;m.rotation.z=R(0,6.28);m.position.set(x,.012+(ZZ.decals.length%40)*.0003,z);m.scale.setScalar(size);ZZ.group.add(m);const d={m,life:life||25,max:life||25,op:op||1};ZZ.decals.push(d);
 if(ZZ.decals.length>90){const i=ZZ.decals.findIndex(o=>o.life<900);if(i>=0){const o=ZZ.decals.splice(i,1)[0];ZZ.group.remove(o.m);decalFree10(o.m);}}return d;}
function updateDecals(dt){if(!Z)return;for(let i=Z.decals.length-1;i>=0;i--){const d=Z.decals[i];if(d.life>900)continue;d.life-=dt;if(d.life<4)d.m.material.opacity=d.op*Math.max(0,d.life/4);if(d.life<=0){Z.group.remove(d.m);decalFree10(d.m);Z.decals.splice(i,1);}}}

/* ---------- lights ---------- */
const DL=[];let lightSort=0,lightCand=[],lightZone277=null;
function addLight(x,y,z,c,i,t){DL.push({x,y,z,c:new THREE.Color(c),i,t,max:t});}
function updateLights(dt,T){
 for(let i=DL.length-1;i>=0;i--){DL[i].t-=dt;if(DL[i].t<=0)DL.splice(i,1);}
 rankLights277(dt,T);
}
// Static pool colors are often identical across consecutive frames. Only skip a
// native setHex when the actual RGB, color-space mode and conversion still match.
const LIGHT_COLORS277=[];
function lightColor277(l,hex,i){
 const c=l.color;
 if(typeof THREE==='undefined'||typeof hex!=='number'||c.constructor!==THREE.Color){c.setHex(hex);return;}
 const cm=THREE.ColorManagement,mode=cm?.legacyMode,fn=THREE.Color.prototype.setHex,cv=cm?.toWorkingColorSpace;
 if(c.setHex!==fn){c.setHex(hex);return;}
 let v=LIGHT_COLORS277[i];
 if(v&&v.c===c&&v.h===hex&&v.mode===mode&&v.fn===fn&&v.cv===cv&&Object.is(c.r,v.r)&&Object.is(c.g,v.g)&&Object.is(c.b,v.b))return;
 c.setHex(hex);v=LIGHT_COLORS277[i]||(LIGHT_COLORS277[i]={});v.c=c;v.h=hex;v.mode=mode;v.fn=fn;v.cv=cv;v.r=c.r;v.g=c.g;v.b=c.b;
}
function rankLights277(dt,T){
 lightSort-=dt;
 if(Z&&(lightSort<=0||lightZone277!==Z)){
  lightZone277=Z;lightSort=.25;lightCand.length=0;
  // Keep only lights that can reach an existing pool slot.
  for(const l of Z.lights){
   const x=l.x-P.x,z=l.z-P.z;
   if(Math.abs(x)>=15||Math.abs(z)>=15)continue;
   const d=x*x+z*z;let i=lightCand.length;
   while(i>0){
    const o=lightCand[i-1],dx=o.x-P.x,dz=o.z-P.z;
    if(dx*dx+dz*dz<=d)break;
    i--;
   }
   if(i>=LP.length)continue;
   for(let j=Math.min(LP.length-1,lightCand.length);j>i;j--)lightCand[j]=lightCand[j-1];
   lightCand[i]=l;
  }
 }
 // Rank by remaining brightness. A fading burst frees its slot naturally.
 let first=null,second=null,top=0,next=0,li=0;
 for(const d of DL){
  const power=d.i*d.t/d.max;
  if(power>top){second=first;next=top;first=d;top=power;}
  else if(power>next){second=d;next=power;}
 }
 for(;li<2&&li<LP.length;li++){
  const d=li?second:first;if(!d)break;
  const l=LP[li];l.position.set(d.x,d.y,d.z);l.color.copy(d.c);l.intensity=li?next:top;l.distance=9;
 }
 for(const s of lightCand){if(li>=LP.length)break;const l=LP[li++];l.position.set(s.x,s.y,s.z);lightColor277(l,s.c,li-1);l.distance=s.r||8.5;
  l.intensity=s.i*(s.fl?(.82+.12*Math.sin(T*9+s.x)+.08*Math.sin(T*23+s.z)):1);}
 for(;li<LP.length;li++)LP[li].intensity=0;
}

/* ---------- camera ---------- */
const cam={x:0,z:0,shake:0,zoom:1,px:0,pz:0};function camPunch(dx,dz,a){if(SET.shake===false)return;const l=Math.hypot(dx,dz)||1;cam.px+=dx/l*a;cam.pz+=dz/l*a;}let HS=0;
function shake(a){if(typeof rumble==='function')rumble(Math.min(1,a*1.6),Math.min(1,a*1.2),70+a*220);if(SET.shake===false)return;cam.shake=Math.min(1.1,cam.shake+a);}
function hitstop(t){HS=Math.max(HS,t);}
var CLA={x:0,z:0,m:1.5};
// Normal oyun kamerası: son kadraja göre %19 yakın, yerden yükseliş açısı %15 düşük.
// Dikey/yatay ayrımı, yön, hedef ve zoom korunur; profiller bir kez hesaplanır.
function lens03(h,back,range=.9,tilt=.9){
 const d=range*Math.hypot(h,back),pitch=tilt*Math.atan2(h,back);
 return {h:d*Math.sin(pitch),back:d*Math.cos(pitch)};
}
const wide03=lens03(13.8,7.6,.9*1.07*1.06*.81,.9*.94*.85),tall03=lens03(19,9,.9*.81,.9*.85);
/* telefon: .85 idi; oyuncu isteğiyle kamera %14 geride */
const phoneWide499=lens03(wide03.h,wide03.back,.85*1.14,.90);
const tabletApple499=/iPad/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
function lensForPlay499(view,small){
 return view===wide03&&small&&MOBILE&&!TV10&&!tabletApple499?phoneWide499:view;
}
function gameView03(){
 if(MODE!=='play'||!Z||IN27.on||SHIP176.active||(K21.desc&&K21.cage)||
    (REH96.on&&REH96.st===0&&REH96.fly?.[REH96.fi]))return null;
 return VP03.w<VP03.h?tall03:wide03;
}
function updateCamera(dt,snap){const port=VP03.w<VP03.h,small=document.body.classList.contains('mob'),cm=small?.81:1.35,view=gameView03(),lens=lensForPlay499(view,small),
 focus=!snap&&MODE==='play'&&Z?.kind==='dungeon'&&CAM7.zone===Z&&!P.dead&&cam.zoom>.8&&cam.zoom<1.3,
 zoom=cam.zoom*cm*(focus?CAM7.m:1)*(ANDROID296&&view===wide03?1.18:1),
 h=(lens?lens.h:port?19:13.8)*zoom,back=(lens?lens.back:port?9:7.6)*zoom;
 const k=snap?1:1-Math.exp(-dt*7);{const kk=1-Math.exp(-dt*2.6);CLA.x=lerp(CLA.x,(INP.mv.x||0)*CLA.m,kk);CLA.z=lerp(CLA.z,(INP.mv.z||0)*CLA.m*.8,kk);}const lx=CLA.x+(focus?CAM7.x:0),lz=CLA.z+(focus?CAM7.z:0);cam.x=lerp(cam.x,P.x+lx,k);cam.z=lerp(cam.z,P.z+lz,k);
 const s=cam.shake*cam.shake*.48*(SET.shkM==null?1:SET.shkM);
 const phase=cam.shakePhase=((cam.shakePhase||0)+dt*53)%(20*Math.PI);
 const sx=s*Math.sin(phase)*.5,sz=s*Math.sin(phase*1.3)*.4;cam.shake=Math.max(0,cam.shake-dt*2.2);
 cam.px*=Math.exp(-dt*14);cam.pz*=Math.exp(-dt*14);camera.position.set(cam.x+sx+cam.px,h+s*Math.sin(phase*.9)*.32,cam.z+back+sz+cam.pz);camera.lookAt(cam.x+sx*.5+cam.px*.6,0,cam.z+sz*.5+cam.pz*.6);
 dirL.position.set(cam.x-6,12,cam.z+3);dirL.target.position.set(cam.x,0,cam.z);}
const _v3=new THREE.Vector3();
function toScreen(x,y,z,out){_v3.set(x,y,z).project(camera);
 const sx=(_v3.x+1)/2*VP03.w,sy=(1-_v3.y)/2*VP03.h,v=_v3.z<1&&Math.abs(_v3.x)<1.15&&Math.abs(_v3.y)<1.15;
 if(!out)return[sx,sy,v];
 out[0]=sx;out[1]=sy;out[2]=v;return out;}

/* sis kamera mesafesine bağlı: oyuncu ve yakın çatışma asla sise gömülmez; bölge/hava daha uzak sis istiyorsa o korunur */
const FOG10={bn:15,bf:31,sn:-1,sf:-1};
{const _r=render;render=function(){try{const f=scene.fog;if(f&&typeof cam!=='undefined'){if(f.near!==FOG10.sn)FOG10.bn=f.near;if(f.far!==FOG10.sf)FOG10.bf=f.far;
 const d=Math.hypot(camera.position.x-cam.x,camera.position.y,camera.position.z-cam.z);f.near=FOG10.sn=Math.max(FOG10.bn,d+5,18);f.far=FOG10.sf=Math.max(FOG10.bf,d+24,42);}}catch(e){}return _r.apply(this,arguments);};}
