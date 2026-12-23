/* KILIT138 · Ultra = çözünürlük kilidi + tek geçişte keskinlik (CAS benzeri) ve netlik (orta ton yerel kontrast)
 Emre'nin bilinçli isteği: Ultra'da renderer DPR'si oyun boyunca yerel DPR (≤3) kalır; FPS düşse de çözünürlük inmez (bedel: yavaş cihazda FPS).
 1) lock138() = Netlik Ultra && !TV10. Kilitli iken: dprBase10 yerel DPR'yi verir (NET31 tavanı/öğrenilmiş km_net31 kullanılmaz), FG_PR çarpanları fgApply süresince 1,
    renderer.setPixelRatio yerel DPR dışındaki çağrıları (W2DR/DRS/alpha/android) yok sayar, NET31 tavan inişi atlanır (FGOV kademesi doğrudan artar: bloom/TX12/FX13/PBUD çalışır).
    Dengeli/Pil/TV: eski davranış.
 2) SET.kesk (0-30, vars. 10) + SET.clar (0-80, vars. 40): ikisi 0 ise geçiş kapalı (sıfır maliyet). Ton haritası + sRGB'den sonra: yerel min/maks'a kenetli
    kontrast uyarlamalı keskinleştirme (halo yok) + orta tonlarda köşegen bulanıktan yerel kontrast. Masaüstü: composer'ın son ShaderPass'ı (FXAA'dan sonra).
    Composer yoksa (mobil/LOW/FGOV lv2+): WebGL2 + EXT_color_buffer_float ise sahne 4x MSAA half-float hedefe çizilir, tek tam ekran üçgenle ekrana basılır (ACES zaten hedefte uygulanır, geçiş sRGB'ye çevirir).
    WebGL1/uzantı yoksa geçiş atlanır. Kare başına `new` yok; hedef çizim tamponu boyutu değişince yeniden boyutlanır. */
const KL138={rt:null,qs:null,qc:null,qm:null,ok:null,w:0,h:0,v:null,busy:false,sk:-1,sc:-1,u:[]};
function kv138(){const k=null;return k==null?10:Math.max(0,Math.min(30,+k||0));}
function cv138(){const k=null;return k==null?40:Math.max(0,Math.min(80,+k||0));}
function lock138(){try{return !renderSafe03&&mode132()==='ultra'&&!TV10;}catch(e){return false;}}
function on138(){
 // Dengeli mobilde süre bütçesi aşılınca ara hedef ve tam ekran geçişi atlanır.
 if(autoMobile03&&FGOV.lv>=1&&mode132()==='dengeli')return false;
 return !renderSafe03&&(kv138()>0||cv138()>0);
}
/* ---- 1) DPR kilidi ---- */
{const _db=dprBase10;dprBase10=function(){if(lock138())return Math.min(devicePixelRatio||1,3);return _db.apply(this,arguments);};}
{const _fa=fgApply;fgApply=function(){if(!lock138())return _fa.apply(this,arguments);const o=FG_PR.slice();for(let i=0;i<FG_PR.length;i++)FG_PR[i]=1;try{return _fa.apply(this,arguments);}finally{for(let i=0;i<o.length;i++)FG_PR[i]=o[i];}};}
{const _sp=renderer.setPixelRatio;renderer.setPixelRatio=function(v){if(lock138()&&Math.abs(v-Math.min(devicePixelRatio||1,3))>.001)return;return _sp.apply(this,arguments);};}
{const d=Object.getOwnPropertyDescriptor(FGOV,'lv');if(d&&d.set){Object.defineProperty(FGOV,'lv',{configurable:true,get:d.get,set(v){if(lock138()&&v>d.get.call(this)){const c=NET31.cap;NET31.cap=NET31.min;try{d.set.call(this,v);}finally{NET31.cap=c;}}else d.set.call(this,v);}});}}
{const _ni=netInit31;netInit31=function(){const r=_ni.apply(this,arguments);if(lock138()){NET31.cap=NET31.nat;NET31.saved=true;}return r;};}
try{if(lock138())localStorage.removeItem('km_net31');}catch(e){}
/* ---- 2) geçiş ---- */
const VS138='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const FS138=`uniform sampler2D tDiffuse;uniform vec2 px;uniform float sh;uniform float cl;uniform float rad;uniform float hiAA;varying vec2 vUv;
#ifdef LIN
uniform vec2 dr;/* 706: sahnenin hedefte kapladığı pay */
vec3 S7(vec3 c){c=clamp(c,0.,1.);return mix(c*12.92,pow(c,vec3(.416667))*1.055-.055,step(.0031308,c));}
vec3 O7(float x,float y){return clamp(texture2D(tDiffuse,min(vec2(x,y),dr-px*.5)).rgb,0.,1.);}
vec3 T(vec2 o){return S7(texture2D(tDiffuse,min(vUv*dr+o*px,dr-px*.5)).rgb);}
/* küçük çizilen sahneyi büyütürken Catmull-Rom: çift doğrusal bulanıklık yok */
vec3 M7(){if(dr.x>.995)return T(vec2(0.));vec2 p=vUv*dr/px,t=floor(p-.5)+.5,f=p-t,a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),c=f*(.5+f*(2.-1.5*f)),d=f*f*(-.5+.5*f),e=b+c,q=(t-1.)*px,r=(t+2.)*px,m=(t+c/e)*px;
 vec3 s=O7(m.x,q.y)*e.x*a.y+O7(q.x,m.y)*a.x*e.y+O7(m.x,m.y)*e.x*e.y+O7(r.x,m.y)*d.x*e.y+O7(m.x,r.y)*e.x*d.y;return S7(s/(e.x*a.y+a.x*e.y+e.x*e.y+d.x*e.y+e.x*d.y));}
#else
vec3 T(vec2 o){return texture2D(tDiffuse,vUv+o*px).rgb;}
vec3 M7(){return T(vec2(0.));}
#endif
void main(){vec3 c=M7(),a=T(vec2(0.,1.)),b=T(vec2(0.,-1.)),d=T(vec2(-1.,0.)),e=T(vec2(1.,0.));
vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));vec3 av=(a+b+d+e)*.25,o=c;
#ifdef AAF
{vec3 W3=vec3(.299,.587,.114);float lc=dot(c,W3),lN=dot(a,W3),lS=dot(b,W3),lW=dot(d,W3),lE=dot(e,W3);float rg=max(max(lN,lS),max(max(lW,lE),lc))-min(min(lN,lS),min(min(lW,lE),lc));
if((rad<3.||(hiAA>.5&&rad<=3.21))&&rg>max(.06,.16*max(max(lN,lS),max(max(lW,lE),lc)))){float bl=clamp(abs((lN+lS+lW+lE)*.25-lc)/rg,0.,1.);bl=min(bl*1.5,1.)*.6;
bool hz=abs(lN+lS-2.*lc)>=abs(lW+lE-2.*lc);vec2 st=hz?vec2(0.,(abs(lN-lc)>=abs(lS-lc))?1.:-1.):vec2((abs(lW-lc)>=abs(lE-lc))?-1.:1.,0.);
vec3 n=hz?((abs(lN-lc)>=abs(lS-lc))?a:b):((abs(lW-lc)>=abs(lE-lc))?d:e);o=mix(c,n,bl*.5);c=o;}}
#endif
if(sh>0.){vec3 amp=sqrt(clamp(min(mn,1.-mx)/max(mx,.001),0.,1.));o=clamp(c+(c-av)*amp*sh*4.,mn,mx);}
if(cl>0.){float r=rad;vec3 q=(T(vec2(r,r))+T(vec2(-r,r))+T(vec2(r,-r))+T(vec2(-r,-r)))*.25;vec3 bl=q*.5+av*.3+c*.2;
float L=dot(o,vec3(.2126,.7152,.0722)),Lb=dot(bl,vec3(.2126,.7152,.0722));float m=4.*L*(1.-L);
o+=clamp((L-Lb)*cl*1.5*m,-.06,.06);}
gl_FragColor=vec4(clamp(o,0.,1.),1.);}`;
function uni138(u){u.sh.value=kv138()/100;u.cl.value=cv138()/100;}
/* V7-40: yerel DPR>=2'de MSAA gereksiz (ekran zaten yoğun; 4x half-float MSAA en pahalı kısım: ölçüm 51→67 kare) */
function sam138(pr){return 0;}
function px138(){const v=KL138.v||(KL138.v=new THREE.Vector2());renderer.getDrawingBufferSize(v);const w=v.x,h=v.y;
 if(w!==KL138.w||h!==KL138.h){KL138.w=w;KL138.h=h;const pr=renderer.getPixelRatio();for(const u of KL138.u){u.px.value.set(1/w,1/h);u.rad.value=Math.max(2,1.6*pr);}if(KL138.rt){KL138.rt.setSize(w,h);const sm=sam138(pr);if(KL138.rt.samples!==sm){KL138.rt.dispose();KL138.rt.samples=sm;}}}}
function mk138(lin){const u={tDiffuse:{value:null},px:{value:new THREE.Vector2(1/1024,1/768)},sh:{value:0},cl:{value:0},rad:{value:2},hiAA:{value:AA10?1:0}};KL138.u.push(u);return u;}
/* masaüstü: composer'ın son geçişi */
function pass138(c){try{if(!c||c.cas138!==undefined||!THREE.ShaderPass)return;const u=mk138();const p=new THREE.ShaderPass({uniforms:u,vertexShader:VS138,fragmentShader:FS138});KL138.u[KL138.u.length-1]=p.uniforms;p.enabled=on138();c.addPass(p);c.cas138=p;KL138.w=0;}catch(e){c.cas138=null;console.warn('kilit138 pass',e);}}
{const _sc=setupComposer;setupComposer=function(){const r=_sc.apply(this,arguments);pass138(composer);return r;};}
pass138(composer);
/* mobil/composer'sız yol: MSAA half-float hedef + tek üçgen */
function mob138(){if(KL138.ok!==null)return KL138.ok;KL138.ok=false;try{const gl2=renderer.capabilities.isWebGL2;if(!gl2)return false;const ex=renderer.extensions;
 if(!(ex.get('EXT_color_buffer_float')||ex.get('EXT_color_buffer_half_float')))return false;
 const u=mk138();u.dr={value:new THREE.Vector2(1,1)};const m=new THREE.ShaderMaterial({uniforms:u,vertexShader:VS138,fragmentShader:FS138,defines:{LIN:1,AAF:1},depthTest:false,depthWrite:false,toneMapped:false});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,2,0,0,2]),2));
 const q=new THREE.Mesh(g,m);q.frustumCulled=false;KL138.qs=new THREE.Scene();KL138.qs.add(q);KL138.qc=new THREE.OrthographicCamera(-1,1,1,-1,0,1);KL138.qm=m;KL138.mu=u;
 px138();KL138.rt=new THREE.WebGLRenderTarget(KL138.w||2,KL138.h||2,{type:THREE.HalfFloatType,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,samples:sam138(renderer.getPixelRatio()),depthBuffer:true,stencilBuffer:false});
 m.uniforms.tDiffuse.value=KL138.rt.texture;KL138.ok=true;}catch(e){console.warn('kilit138 mob',e);KL138.ok=false;}return KL138.ok;}
function s2l138(c){return c<=.04045?c/12.92:Math.pow((c+.055)/1.055,2.4);}
{const _rr=renderer.render;
 renderer.render=function(sc,cam){
  if(KL138.dogrudan&&sc===scene&&cam===camera&&!KL138.busy&&!composer&&!on138()&&this.getRenderTarget()===null&&KL138.dogrudan())return KL138.ciz706(this,_rr,arguments);/* 706: telefonda doğrudan çizim yolu */
  if(sc!==scene||cam!==camera||KL138.busy||composer||!on138()||this.getRenderTarget()!==null||!mob138())return _rr.apply(this,arguments);
  KL138.busy=true;let bg=null,r0=0,g0=0,b0=0;
  try{px138();uni138(KL138.mu);
   bg=scene.background;if(bg&&bg.isColor){r0=bg.r;g0=bg.g;b0=bg.b;bg.r=s2l138(r0);bg.g=s2l138(g0);bg.b=s2l138(b0);}else bg=null;
   if(KL138.once)KL138.once();/* 706: çizim alanı */this.setRenderTarget(KL138.rt);
   try{_rr.apply(this,arguments);}finally{this.setRenderTarget(null);if(KL138.sonra)KL138.sonra();if(bg){bg.r=r0;bg.g=g0;bg.b=b0;}}
   const ar=this.info.autoReset,ac=this.autoClear;this.info.autoReset=false;this.autoClear=false;
   try{_rr.call(this,KL138.qs,KL138.qc);}finally{this.info.autoReset=ar;this.autoClear=ac;}
  }finally{KL138.busy=false;}};}
/* kare başı: composer geçişini sona al, aç/kapat, değerleri eşitle */
{const _rn=render;render=function(){const c=composer;if(c&&c.cas138){const p=c.cas138,ps=c.passes,on=on138();p.enabled=on;if(on){if(ps[ps.length-1]!==p){const i=ps.indexOf(p);if(i>=0)ps.splice(i,1);ps.push(p);}px138();uni138(p.uniforms);}}return _rn.apply(this,arguments);};}
/* ---- ayarlar: iki işlevsel satır ---- */
const KS138=[0,5,10,15,20,30],CS138=[0,20,40,60,80];
{const _sh=setHTML;setHTML=function(){const T=typeof t27==='function'?t27:(a,b)=>a;
 let h=_sh.apply(this,arguments),net='';
 h=h.replace(/<div class="li"><span>[^<]*<\/span><button class="btn sm" data-net132="1">[\s\S]*?<\/button><\/div><div class="aciklama132"[^>]*>[^<]*<\/div>/,m=>{net=m;return '';});
 return h+`<div class="grup138"><h3>${T('Görüntü','Display')}</h3>${net}<!-- Emre 2026-12-10: Keskinlik ve Netlik ayarları kaldırıldı (varsayılan değerlerde sabit) --></div>`;};}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-kesk138],[data-clar138]');if(!t)return;const k=t.hasAttribute('data-kesk138'),L=k?KS138:CS138,v=k?kv138():cv138();
 let i=L.indexOf(v);i=i<0?0:(i+1)%L.length;if(k)SET.kesk=L[i];else SET.clar=L[i];try{saveSet();}catch(_){}t.textContent='%'+L[i];},true);
