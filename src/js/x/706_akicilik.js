/* 706 · Akıcı çözünürlük: ekran kartı yetişemeyince 3B sahne aynı hedefin daha küçük bir köşesine çizilir, son geçişte keskin süzgeçle
   (138, Catmull-Rom + CAS) tam boya büyütülür. Tuval ve hedef yeniden kurulmaz: geçiş takılmaz, arayüz her zaman tam çözünürlüktedir.
   Kart yetişiyorsa ölçek 1'dir ve görüntü bire bir eskisidir. Eskiden Ultra'da çözünürlük hiç inmez, kare hızı düşerdi.
   Karar: kart süresi ölçülebiliyorsa (EXT_disjoint_timer_query_webgl2) doğrudan ondan; yoksa kare aralığından. İşlemci yüzünden yavaşlayan
   karede çözünürlük düşürmek boşuna: iki adımda kazanç gelmezse geri alınır. Kapatma: SET.akici706=false ya da ?c706=0 · __km706() durumu verir */
/* Automatic mobile performance path: one real 3D buffer, one quality owner.
   Before this, the 706 minimum 1.9 overrode the iPad pixel budget, and a
   smaller viewport still allocated/cleared/resolved a full-size 4x target.
   Reserve the native Ultra/manual profiles; HUD and input stay CSS-pixel true. */
const FPSDEEP706={off:/[?&](?:fpsdeep=0(?:&|$)|c706=)/.test(location.search),budget:[2000000,1650000,1350000,1120000,920000,750000],step:2,bad:0,good:0,hold:0,last:0,ups:0,down:0,pc:false,pcBad:0,pcLast:0};
function deepEligible706(){return !FPSDEEP706.off&&!TV10&&!renderSafe03&&SET.q==='auto'&&SET.netlik!=='ultra'&&SET.netlik!=='pil'&&SET.net31!==false&&!SET.bat&&!SET.bat14&&SET.akici706!==false&&SET.net706!==false;}
function deepAuto706(){return deepEligible706()&&(MOBILE||FPSDEEP706.pc);}
function deepMaybePC706(s,now,ema,gpu,cpu){
 if(s.pc||now-s.pcLast<300)return false;s.pcLast=now;
 // Desktop retains its current quality until persistent severe load. Only
 // then move the actual scene/composer buffer, not merely its viewport.
 if(ema<27||gpu>0&&gpu<10&&cpu>15){s.pcBad=0;return false;}
 if(++s.pcBad<4)return false;s.pc=true;s.step=0;s.bad=s.good=0;s.hold=now+1200;return true;
}
function deepRatio706(step,w,h,dpr){return Math.min(Math.max(.1,dpr||1),2,Math.sqrt(FPSDEEP706.budget[step]/Math.max(1,w*h)));}
function deepTick706(s,now,ema,gpu,cpu,hz){
 const H=1000/Math.max(30,Math.min(60,hz||60));if(now<s.hold||now-s.last<250||!(ema>0))return 0;s.last=now;
 // When measured GPU is idle and CPU dominates, another blur step cannot help.
 const cpuBound=gpu>0&&gpu<H*.62&&cpu>H*.82;
 if(ema>H*1.12||gpu>H*.94){s.good=0;if(cpuBound){s.bad=0;return 0;}
  if(++s.bad<2||s.step>=FPSDEEP706.budget.length-1)return 0;
  const n=Math.min(FPSDEEP706.budget.length-1,s.step+(ema>H*1.8||gpu>H*1.45?2:1));s.step=n;s.bad=0;s.down++;s.hold=now+1700;return -1;}
 s.bad=0;
 if(ema>H*1.035||gpu>H*.76||s.step===0){s.good=0;return 0;}
 // A long stable period is required before investing more pixels again.
 if(++s.good<40)return 0;s.step--;s.good=0;s.ups++;s.hold=now+3200;return 1;
}
const AKICI706=(()=>{
 const off=/[?&]c706=0/.test(location.search),zorla=+(/[?&]c706=(0?\.\d+)/.exec(location.search)||[])[1]||0;
 const S={s:1,h:1,ema:0,son:0,cpu:0,gpu:0,t:0,iyi:0,bek:2500,uyku:0,dene:0,e0:0,s0:1,yuk:0,adim:0,q:null,ex:undefined,kul:0,n:0,kare:0};
 const on=()=>!off&&SET.akici706!==false;
 /* GPU query and extension handles are per context generation. Do not poll/delete old handles after restoration. */
 const sorguTemizle=()=>{S.q=null;S.ex=undefined;S.acik=0;S.bos=0;S.gpu=0;};
 renderer.domElement.addEventListener('webglcontextlost',sorguTemizle);
 renderer.domElement.addEventListener('webglcontextrestored',sorguTemizle);
 /* netlik tabanı: ekranın piksel başına en az çizimi. Eskiden üç yönetici (69, 674, 706) habersizce çarpılıp görüntüyü çeyreğe indirebiliyordu.
    Güçlü ya da orta cihazda taban telefonda 1,9 · bilgisayarda ,9'dur; kart kanıtlı biçimde yetişmiyorsa (12 sn, S.zor) bir kademe daha iner.
    Zayıf cihaz, pil tasarrufu ve elle seçilen düşük çözünürlük eski sınırlarında kalır */
 const zayif=()=>LOW||renderSafe03||SET.bat||SET.bat14||typeof FPS486!=='undefined'&&FPS486.weak||off||SET.net706===false;
 const secili=()=>{try{const m=typeof mode132==='function'?mode132():'oto';return m==='pil';}catch(e){return true;}};
 const taban=()=>{const n=Math.min(devicePixelRatio||1,3);if(deepAuto706()||zayif()||secili())return 0;const t=n>=1.9?Math.max(1.9,n*.7):n>1.2?n*.85:n*.9;return S.zor?t*.74:t;};
 const alt=()=>{const p=renderer.getPixelRatio(),t=taban();return t?Math.max(.6,Math.min(1,t*.94/p)):Math.max(.62,Math.min(.8,1.55/p));};
 /* işlemci sınırı: kart boşta ya da karenin çoğu betikte. Çözünürlük düşürmek burada yalnız görüntüyü bozar */
 const islemci=()=>S.gpu>0?S.gpu<hedef()*.72:S.cpu>S.ema*.78&&S.ema>0;
 const hedef=()=>1000/(SET.bat?30:FGOV.hz||60);
 KL138.once=()=>{const r=KL138.rt,s=S.s,w=Math.max(2,Math.round(KL138.w*s)),h=Math.max(2,Math.round(KL138.h*s));r.viewport.set(0,0,w,h);KL138.mu.dr.value.set(w/KL138.w,h/KL138.h);NOKTA706.value=s;S.kul=1;S.kare++;sor();};
 KL138.sonra=()=>{NOKTA706.value=1;const gl=renderer.getContext();if(S.acik){try{if(!gl.isContextLost()&&S.ex)gl.endQuery(S.ex.TIME_ELAPSED_EXT);}finally{S.acik=0;}}};
 const FSB=`uniform sampler2D tDiffuse;uniform vec2 px,dr;varying vec2 vUv;
vec4 O7(float x,float y){return texture2D(tDiffuse,min(vec2(x,y),dr-px*.5));}
void main(){vec2 p=vUv*dr/px,t=floor(p-.5)+.5,f=p-t,a=f*(-.5+f*(1.-.5*f)),b=1.+f*f*(-2.5+1.5*f),c=f*(.5+f*(2.-1.5*f)),d=f*f*(-.5+.5*f),e=b+c,q=(t-1.)*px,r=(t+2.)*px,m=(t+c/e)*px;vec4 o=O7(m.x,m.y);
 vec4 s=O7(m.x,q.y)*e.x*a.y+O7(q.x,m.y)*a.x*e.y+o*e.x*e.y+O7(r.x,m.y)*d.x*e.y+O7(m.x,r.y)*e.x*d.y;s/=e.x*a.y+a.x*e.y+e.x*e.y+d.x*e.y+e.x*d.y;gl_FragColor=clamp(s,o*.5,o*1.6+.02);}`;
 /* birleştiricili yol (bilgisayar): sahne geçişi küçük alana, hemen ardından tek geçiş tam boya; parlama ve kenar yumuşatma değişmez */
 function birlestir(){const c=composer;if(off||!c||c.d706!==undefined||!THREE.ShaderPass)return;c.d706=null;const i=c.passes.findIndex(p=>p.scene===scene&&p.camera);if(i<0)return;const sp=c.passes[i],r0=sp.render;
  const u=new THREE.ShaderPass({uniforms:{tDiffuse:{value:null},px:{value:new THREE.Vector2()},dr:{value:new THREE.Vector2(1,1)}},vertexShader:VS138,fragmentShader:FSB});
  u.enabled=false;c.passes.splice(i+1,0,u);c.d706=u;
  sp.render=function(rn,wb,rb){const s=S.s;S.kul=1;S.kare++;sor();try{if(s>.995||!rb){u.enabled=false;return r0.apply(this,arguments);}
   const w=Math.max(2,Math.round(rb.width*s)),h=Math.max(2,Math.round(rb.height*s));u.enabled=true;u.uniforms.px.value.set(1/rb.width,1/rb.height);u.uniforms.dr.value.set(w/rb.width,h/rb.height);rb.viewport.set(0,0,w,h);NOKTA706.value=s;
   try{return r0.apply(this,arguments);}finally{rb.viewport.set(0,0,rb.width,rb.height);}}finally{KL138.sonra();}};}
 /* doğrudan yol (telefon): ölçek 1 iken hiçbir şey değişmez, ara hedef yoktur. Küçülünce sahne tuvalle aynı renk uzayında ve aynı kenar
    yumuşatmayla ara hedefe çizilir; renk uzayı aynı olduğu için hiçbir gölgelendirici yeniden derlenmez */
 const D={rt:null,w:0,h:0,v:null,ok:null};
 function kur(){D.ok=false;try{if(!renderer.capabilities.isWebGL2)return;D.v=new THREE.Vector2();
  const at=renderer.getContext().getContextAttributes();
  D.rt=new THREE.WebGLRenderTarget(4,4,{encoding:renderer.outputEncoding,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,samples:at&&at.antialias?4:0,depthBuffer:true,stencilBuffer:false});D.rt.isXRRenderTarget=true;D.rt.texture.internalFormat='RGBA8';
  D.u={tDiffuse:{value:D.rt.texture},px:{value:new THREE.Vector2()},dr:{value:new THREE.Vector2(1,1)}};
  const m=new THREE.ShaderMaterial({uniforms:D.u,vertexShader:VS138,fragmentShader:FSB,depthTest:false,depthWrite:false,toneMapped:false}),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,2,0,0,2]),2));
  const q=new THREE.Mesh(g,m);q.frustumCulled=false;D.s=new THREE.Scene();D.s.add(q);D.c=new THREE.OrthographicCamera(-1,1,1,-1,0,1);D.ok=true;}catch(e){D.err=String(e);}}
 KL138.dogrudan=()=>{if(off||MODE!=='play')return false;if(S.s>.995){S.kul=1;S.kare++;S.dog=1;return true;}if(D.ok===null)kur();if(D.ok)S.kul=1,S.kare++,S.dog=0;return D.ok;};
 KL138.ciz706=(rn,_rr,A)=>{sor();if(S.dog){try{return _rr.apply(rn,A);}finally{KL138.sonra();}}
  rn.getDrawingBufferSize(D.v);if(D.w!==D.v.x||D.h!==D.v.y){D.w=D.v.x;D.h=D.v.y;D.rt.setSize(D.w,D.h);}
  const w=Math.max(2,Math.round(D.w*S.s)),h=Math.max(2,Math.round(D.h*S.s));D.rt.viewport.set(0,0,w,h);D.u.px.value.set(1/D.w,1/D.h);D.u.dr.value.set(w/D.w,h/D.h);
  KL138.busy=true;NOKTA706.value=S.s;
  try{rn.setRenderTarget(D.rt);try{_rr.apply(rn,A);}finally{rn.setRenderTarget(null);KL138.sonra();}
   const ar=rn.info.autoReset,ac=rn.autoClear;rn.info.autoReset=false;rn.autoClear=false;try{_rr.call(rn,D.s,D.c);}finally{rn.info.autoReset=ar;rn.autoClear=ac;}
  }finally{KL138.busy=false;}};
 /* kart süresi: on karede bir, sonucu beklemeden */
 function sor(){
  const gl=renderer.getContext();if(gl.isContextLost())return;if(S.ex===undefined){S.ex=null;try{if(gl.createQuery)S.ex=gl.getExtension('EXT_disjoint_timer_query_webgl2');}catch(e){}}
  const x=S.ex;if(!x||off)return;if(S.q){if(!gl.getQueryParameter(S.q,gl.QUERY_RESULT_AVAILABLE)){if(++S.bos>90){gl.deleteQuery(S.q);S.q=null;S.ex=null;S.gpu=0;}return;}const v=gl.getQueryParameter(S.q,gl.QUERY_RESULT)/1e6,d=gl.getParameter(x.GPU_DISJOINT_EXT);gl.deleteQuery(S.q);S.q=null;if(!d&&v>.05&&v<400)S.gpu=S.gpu?S.gpu+(v-S.gpu)*.35:v;}
  if(S.kare%10===0){S.q=gl.createQuery();S.bos=0;gl.beginQuery(x.TIME_ELAPSED_EXT,S.q);S.acik=1;}}
 function karar(now){
  const H=hedef(),m=alt(),E=S.ema,cb=typeof SAGLIK1015!=='undefined'&&SAGLIK1015.cabuk(now),BK=cb?600:S.bek;/* 1015: dövüş bitip pay kalınca netlik ~30 değil ~4 sn'de tam döner */if(zorla){S.h=zorla;return;}
  if(S.uyku>now){S.h=S.uh||1;return;}
  /* kart süresi sahne geçişinindir; son geçiş ve tarayıcı için pay bırakılır */
  if(S.gpu>0&&E<H*1.08&&S.gpu<H*.8){S.iyi+=200;if(S.iyi>=BK&&S.h<1&&S.gpu*1.1<H*.72){S.h=Math.min(1,S.h+(cb?Math.max(.04,Math.min(.1,S.h*(Math.sqrt(H*.7/S.gpu)-1))):.04));S.iyi=0;S.yuk=now;}S.dene=0;return;}
  if(S.h<=m+.005&&taban()&&(S.gpu>0?S.gpu>H*1.02:E>H*1.15&&S.cpu<E*.6)){if((S.zt=(S.zt||0)+200)>12000&&!S.zor){S.zor=1;S.zt=0;queueQuality69();}}else S.zt=Math.max(0,(S.zt||0)-400);
  if(S.zor&&S.gpu>0&&S.gpu<H*.42){if((S.zi=(S.zi||0)+200)>40000){S.zor=0;S.zi=0;queueQuality69();}}else S.zi=0;
  if(E>H*1.1||S.gpu>H*.95){S.iyi=0;if(S.yuk&&now-S.yuk<2500){S.bek=Math.min(40000,S.bek*2);S.yuk=0;if(typeof SAGLIK1015!=='undefined')SAGLIK1015.dustu(now);}
   if(!(S.gpu>0)&&S.cpu>E*.8){S.dene=0;return;}/* işlemci dolu */
   if(S.gpu>0&&S.gpu<H*.6){S.dene=0;return;}/* kart boşta */
   if(!S.dene){S.e0=E;S.s0=S.h;}else if(S.dene>=5&&E>S.e0*.95&&!(S.gpu>H*.9)){S.uh=S.s0;S.uyku=now+15000;S.h=S.s0;S.dene=0;return;}
   S.dene++;S.h=Math.max(m,S.h*(E>H*1.6?.86:.93));
   /* önce çözünürlük: görüntü özelliklerini kapatan yönetici (69) buna 2,5 sn fırsat verir */if(S.h>m&&S.dene<12){FGOV.bad=0;if(typeof AND474!=='undefined')AND474.bad=0;}}
  else{S.dene=0;if(E<H*1.045){S.iyi+=200;if(S.iyi>=BK&&S.h<1){S.h=Math.min(1,S.h+(cb?.06:.03));S.iyi=0;S.yuk=now;}}}}
 if(!off){const _r=render;render=function(){const n=performance.now(),d=n-S.son;S.son=n;
   if(!on()&&!zorla){S.h=S.s=1;return _r.apply(this,arguments);}
   if(!MOBILE&&!FPSDEEP706.pc&&deepEligible706()&&MODE==='play'&&!document.hidden&&!PANEL&&!GFX69.lost&&!GFX69.recover&&n>FGOV.grace&&FGOV.grace!==Infinity&&deepMaybePC706(FPSDEEP706,n,Math.max(FGOV.ema,S.ema),S.gpu,S.cpu))queueQuality69();
   if(deepAuto706()){
    S.h=S.s=1;/* no secondary target / no compounded scale on the automatic mobile path */
    if(MODE==='play'&&!document.hidden&&!PANEL&&!GFX69.lost&&!GFX69.recover&&n>FGOV.grace&&FGOV.grace!==Infinity){
     if(d>0&&(d<400||FGOV.agir>1)){S.ema=S.ema?S.ema+(Math.min(d,120)-S.ema)*.18:Math.min(d,120);const ch=deepTick706(FPSDEEP706,n,Math.max(FGOV.ema,S.ema),S.gpu,S.cpu,FGOV.hz);if(ch)queueQuality69();}
    }else{FPSDEEP706.bad=FPSDEEP706.good=0;}
    const o=_r.apply(this,arguments),b=document.timeline&&document.timeline.currentTime;if(b){const c=performance.now()-b;if(c>0&&c<400)S.cpu+=(c-S.cpu)*.1;}return o;
   }
   if(MODE==='play'&&!document.hidden&&d<1500&&n>FGOV.grace&&FGOV.grace!==Infinity&&!PANEL){S.ema=S.ema?S.ema+(Math.min(d,100)-S.ema)*.1:d;if(n-S.t>200){S.t=n;if(S.kul)karar(n);else S.h=1;S.kul=0;}}else if(zorla)S.h=zorla;
   if(S.s!==S.h){const k=S.h-S.s;S.s=Math.abs(k)<.012?S.h:S.s+Math.sign(k)*Math.max(.01,Math.abs(k)*.2);}
   birlestir();
   const o=_r.apply(this,arguments),b=document.timeline&&document.timeline.currentTime;if(b){const c=performance.now()-b;if(c>0&&c<400)S.cpu+=(c-S.cpu)*.1;}return o;};
  window.__km706=()=>({olcek:+S.s.toFixed(3),hedef:+S.h.toFixed(3),kare:+S.ema.toFixed(1),islemci:+S.cpu.toFixed(1),kart:+S.gpu.toFixed(1),en_az:+alt().toFixed(2),taban:+taban().toFixed(2),oran:+renderer.getPixelRatio().toFixed(2),zor:S.zor||0,isl_sinir:islemci(),uyku:S.uyku>performance.now(),direct:deepAuto706(),pixelBudget:deepAuto706()?FPSDEEP706.budget[FPSDEEP706.step]:null,pixelTier:FPSDEEP706.step});}
 return{S,D,on,karar,alt,taban,floor:()=>deepAuto706()?deepRatio706(FPSDEEP706.budget.length-1,innerWidth,innerHeight,devicePixelRatio):taban(),islemci,zayif};
})();
/* öteki yöneticiler aynı tabana uyar: piksel oranı tabanın altına kurulmaz; işlemci sınırında çözünürlük basamağı atlanır, sıra doğrudan
   görüntüyü bozmayan yüke (efekt, zemin karmaşıklığı) geçer. Geçen oturumdan kalan düşük çözünürlük de taşınmaz */
if(!/[?&]c706=0/.test(location.search)){
 window.sabit706=()=>AKICI706.on()&&AKICI706.taban()>0;
 /* web paketi (steady-render.mjs) kademe başına ayrı piksel bütçesi koyar: sabitken hep birinci kademeninki geçerlidir */
 if(typeof ashPixelRatio==='function'){const a0=ashPixelRatio;ashPixelRatio=function(pr,w,h,lv,m){return a0(pr,w,h,sabit706()?0:lv,m);};}
 const p0=renderer.setPixelRatio;renderer.setPixelRatio=function(v){
  if(deepAuto706()&&this===renderer){const d=deepRatio706(FPSDEEP706.step,innerWidth,innerHeight,devicePixelRatio);if(Math.abs(this.getPixelRatio()-d)>.0001)return p0.call(this,d);return;}
  const t=AKICI706.taban();if(!t||v>=t)return p0.call(this,v);if(Math.abs(this.getPixelRatio()-t)>.004)p0.call(this,t);};
 // One direct scene pass on automatic mobile: native canvas MSAA is retained
 // if enabled at boot; avoid the extra full-screen CAS/half-float target.
 const o138=on138;on138=function(){return !(MOBILE&&deepAuto706())&&o138.apply(this,arguments);};
 // Oto mobile targets useful 60 FPS rather than 90/120 work/thermal pressure.
 // Explicit refresh targets and desktop modes remain on the existing ladder.
 if(typeof hzPick64==='function'){const hr=hzPick64;hzPick64=function(){const r=hr.apply(this,arguments);if(MOBILE&&deepAuto706()&&(SET.hz64||'oto')==='oto'&&FGOV.hz>60){HZ64.tgt=60;FGOV.hz=60;FGOV.next=0;}return r;};}

 const composerRatio706=c=>{if(!c||c._deep706Ratio||typeof c.setPixelRatio!=='function')return;const f=c.setPixelRatio;c._deep706Ratio=true;c.setPixelRatio=function(v){return f.call(this,deepAuto706()&&this===composer?renderer.getPixelRatio():v);};};
 const f0=fgApply;fgApply=function(){composerRatio706(composer);const t=AKICI706.taban(),o=t?FG_PR.slice():null;if(o)for(let i=1;i<o.length;i++)FG_PR[i]=Math.max(o[i],.94);let r;try{r=f0.apply(this,arguments);}finally{if(o)for(let i=0;i<o.length;i++)FG_PR[i]=o[i];}
  if(composer){composerRatio706(composer);if(deepAuto706()&&Math.abs(composer._pixelRatio-renderer.getPixelRatio())>.0001||t&&composer._pixelRatio<t-.004){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(innerWidth,innerHeight);}}return r;};
 if(typeof T63!=='undefined'&&T63.tik){const t0=T63.tik;T63.tik=function(now,fps){
   if(deepAuto706()){T63.bad=T63.good=0;return;}
   if(!AKICI706.taban()||fps>=T63.taban()||!sabit706()&&!AKICI706.islemci())return t0.apply(this,arguments);
   /* küçülmeyi 706 tuvale dokunmadan yapar: o daha inebiliyorsa beklenir; indiyse ya da boşunaysa sıra efektlere gelir */
   if(sabit706()&&!AKICI706.islemci()&&!(AKICI706.S.uyku>now)&&AKICI706.S.h>AKICI706.alt()+.005){FGOV.bad=0;return;}
   const i=T63.i;T63.i=T63.adim.length-1;T63.kayit=now;try{return t0.apply(this,arguments);}finally{T63.i=i;}};
  setTimeout(()=>{if(AKICI706.taban()&&T63.i){T63.i=0;T63.s=1;try{localStorage.removeItem('km_t63');}catch(e){}fgApply();}},0);}
 if(typeof AND474!=='undefined')setInterval(()=>{if(deepAuto706()){AND474.bad=AND474.good=0;}else if(AKICI706.taban()&&AKICI706.islemci())AND474.bad=0;},180);
 if(deepAuto706()){
  // Start phones conservatively; large tablets retain a sharper initial tier.
  // A stable 60 automatically earns the higher pixel budgets again.
  if(MOBILE&&!(typeof IP153!=='undefined'&&IP153.big))FPSDEEP706.step=3;
  if(typeof FPS486!=='undefined'&&FPS486.weak)FPSDEEP706.step=4;
  try{hzPick64();fgApply();}catch(e){}
 }
}
