/* ===== 60 FPS kilidi: kare sınırlayıcı + uyarlanır kalite yöneticisi (sekme dönüşünde kademeli bozulma yok: sabit DPR tabanı, ısınma koruması, histerezisli geri yükselme) ===== */
const GFX69={lost:false,recover:null,node:null,retry:null,timer:0};
const FGOV={next:0,lv:0,ema:16.7,bad:0,good:0,lockUp:0,base:0,comp:null,last:0,grace:0,need:20,upT:0,pb0:null};
/* 1) 90/120 Hz ekranlarda oyunu 60'a sabitle: gereksiz işi kes, ısınma/kısma olmasın */
{const _lp=loop;loop=function(now){
 if((GFX69.lost||GFX69.recover||wake10.native)&&!NET.on){
  requestAnimationFrame(loop);last=now;
  if(typeof SHIP176!=='undefined'&&SHIP176.active)SHIP176.active.prev=now;
  if(GFX69.recover&&!GFX69.lost&&!wake10.native&&!document.hidden)render();
  return;
 }
 const I=1000/(SET.bat?30:(FGOV.hz||60));/* FGOV.hz: 64_hz ekran hızı ya da tam böleni */
 /* KM-PC-AKICI: hedef ekran aralığının tam katıysa (144→72, 60 Hz'de 60) zamanla değil yenileme sayarak çiz: eşit aralık, sürüklenme yok.
    Eskiden 60,05 Hz gibi biraz hızlı ekranda hedef zamanı öne kayıp birkaç saniyede bir kare atlıyordu (periyodik mikro takılma). */
 const vs=typeof HZ64!=='undefined'?HZ64.vs:0,k=vs?I/vs:0,kr=Math.round(k);
 if(kr>=1&&Math.abs(k-kr)<.04){if(kr>1&&FGOV.vr&&Math.round((now-FGOV.vr)/vs)<kr&&now-FGOV.vr<I*3){requestAnimationFrame(loop);return;}FGOV.vr=now;FGOV.next=0;}
 else{if(!FGOV.next||now-FGOV.next>I*3)FGOV.next=now;
 if(now<FGOV.next-3){requestAnimationFrame(loop);return;}FGOV.next=Math.max(FGOV.next+I,now+I*.75);}
 if(FGOV.last&&now>FGOV.grace){const d=now-FGOV.last;FGOV.agir=d<400?0:(FGOV.agir|0)+1;/* art arda üç 400+ ms kare takılma değil, gerçekten ağır yüktür: sayılmazsa kalite hiç inmiyordu */if(d<400||FGOV.agir>2)FGOV.ema+=(Math.min(d,120)-FGOV.ema)*(FGOV.agir>2?.35:.08);/* çok yavaş kareler de sayılır (eskiden 120+ ms hiç sayılmıyordu → ağır yükte yönetici kör kalıyordu); 400+ ms sekme/yükleme takılmasıdır */}FGOV.last=now;return _lp(now);};}
/* 2) eski çakışan çözünürlük ayarlayıcıyı devre dışı bırak — tek yönetici */
try{drsTick=function(){};}catch(e){}
const FG_PR=[1,.9,.85,.75,.65,.55];/* lv2+: bloom kapalı (en pahalı GPU işi) */
/* taban DPR her zaman profilin hedefi: renderer'dan okunursa (zaten düşürülmüş değer) her resize/sekme dönüşünde üst üste küçülüyordu */
function dprBase10(){if(renderSafe03)return Math.min(devicePixelRatio||1,1);let m=HIGH?1.75:MID?1.5:1.15;try{if(typeof AND_WEB!=='undefined'&&AND_WEB)m=Math.min(m,1.5);}catch(e){}if(TV10)return Math.min(devicePixelRatio||1,1280/Math.max(1,innerWidth));/* TV: iç tampon en çok 1280 px genişlik */
 return Math.min(devicePixelRatio||1,m);}
function fgApply(){try{FGOV.base=renderSafe03?Math.min(dprBase10(),1):dprBase10();const sabit=!!(window.sabit706&&window.sabit706()),factor=sabit?1:FG_PR[FGOV.lv];/* 706 açıksa tuval sabit kalır: kademe geçişi tuvali yeniden kurup takılmaz, küçülmeyi 706 yapar */
 // En pahalı iki ara kademede yalnızca 3B tamponu küçült. HUD CSS pikselinde kalır.
 const balanced=!sabit&&autoMobile03&&typeof mode132==='function'&&mode132()==='dengeli';
 const pr=FGOV.base*(balanced&&FGOV.lv===1?.90:balanced&&FGOV.lv===2?.82:factor);
 if(FGOV.lv>=2){if(composer){FGOV.comp=composer;composer=null;}}else if(FGOV.comp&&!composer){composer=FGOV.comp;FGOV.comp=null;}
 /* 60 FPS şiarı: kademe düştükçe zemin shader'ı da hafifler (tex12: 1 tam · .5 hafif · 0 tek örnek) ve efekt sprite tavanı yarıya iner */
  try{if(typeof TX12!=='undefined'&&TX12.qb!=null)TX12.q.value=Math.min(TX12.qb,[1,1,.5,0,0,0][FGOV.lv]);if(typeof FX13!=='undefined'){if(FX13.max0==null)FX13.max0=FX13.max;FX13.max=FGOV.lv>=3?Math.min(FX13.max0,35):FX13.max0;}}catch(e){}
  renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);if(composer){composer.setPixelRatio&&composer.setPixelRatio(pr);composer.setSize(innerWidth,innerHeight);}
 if(typeof PBUD!=='undefined'){if(FGOV.pb0==null)FGOV.pb0=PBUD;PBUD=FGOV.lv>=2?Math.min(FGOV.pb0,.6):FGOV.pb0;}}catch(e){}}
/* Two automatic Android decisions can become ready during one display
 frame. Keep their hysteresis independent, but resize only once. */
let qualityFrame69=0,resizeTimer69=0,backFrame69=0;
function cancelGfxWork69(){
 if(qualityFrame69)cancelAnimationFrame(qualityFrame69);
 if(backFrame69)cancelAnimationFrame(backFrame69);
 if(resizeTimer69)clearTimeout(resizeTimer69);
 qualityFrame69=resizeTimer69=backFrame69=0;
}
function gfxVisible69(){return !document.hidden&&!GFX69.lost;}
function gfxReady69(){return gfxVisible69()&&!wake10.native;}

function queueQuality69(){
 if(!gfxReady69()||backFrame69)return;
 if(resizeTimer69){clearTimeout(resizeTimer69);resizeTimer69=0;}
 if(typeof auto474!=='function'||!auto474())return fgApply();
 if(qualityFrame69)return;
 qualityFrame69=requestAnimationFrame(()=>{
  qualityFrame69=0;
  if(MODE==='play'&&!document.hidden&&!wake10.native&&!GFX69.lost)fgApply();
 });
}
/* 3) karar: belirgin düşüşte in, 8 sn kesintisiz 55+ FPS'te geri çık; kısa sürede yine düşerse bekleme ikiye katlanır (titreşim yok) */
setInterval(()=>{if(FGOV.sahip)return;/* 1112 yönetiyor */if(typeof MODE==='undefined'||MODE!=='play'||document.hidden||wake10.native||GFX69.lost||GFX69.recover)return;const now=performance.now();if(now<FGOV.grace){FGOV.bad=0;FGOV.good=0;return;}
 const fps=1000/FGOV.ema*(SET.bat?2:FGOV.hz>0&&FGOV.hz<59?60/FGOV.hz:1)/* 995: 45'e sabitlenen cihazda 45 tam puandır */;
 if(fps<56.5){FGOV.good=0;if(++FGOV.bad>=(fps<48?1:2)&&FGOV.lv<FG_PR.length-1){if(FGOV.upT>0&&now-FGOV.upT<20000){FGOV.need=Math.min(80,FGOV.need*2);if(typeof SAGLIK1015!=='undefined')SAGLIK1015.dustu(now);}FGOV.lv++;FGOV.bad=0;FGOV.lockUp=now+3000;queueQuality69();}}
 else{FGOV.bad=0;const cabuk=typeof SAGLIK1015!=='undefined'&&SAGLIK1015.cabuk(now);/* 1015: dövüş bitti ve kartla işlemcide pay var: iki kademe 36 değil ~2 sn'de geri gelir */if(fps>=(cabuk?57.5:59)&&now>FGOV.lockUp&&FGOV.lv>0){if(++FGOV.good>=(cabuk?4:FGOV.need)){FGOV.lv-=cabuk&&FGOV.lv>1?2:1;FGOV.good=0;FGOV.upT=now;FGOV.lockUp=now+(cabuk?400:2000);queueQuality69();}}else FGOV.good=0;
  if(FGOV.lv===0&&now-FGOV.upT>120000)FGOV.need=20;}},400);
addEventListener('resize',()=>{if(!gfxReady69()||resizeTimer69||backFrame69)return;resizeTimer69=setTimeout(()=>{resizeTimer69=0;if(gfxReady69())fgApply();},60);});
/* 4) sekme/arka plan dönüşü: ölçümü dondur, 3,5 sn ısınma koruması, bir kare sonra çözünürlüğü yeniden kur */
function visBack10(){if(!gfxVisible69()){FGOV.grace=Infinity;return;}const now=performance.now();FGOV.next=0;FGOV.last=0;FGOV.ema=16.7;FGOV.bad=0;FGOV.good=0;FGOV.grace=GFX69.recover?Infinity:now+3500;try{last=now;}catch(e){}
 if(backFrame69)return;
 if(resizeTimer69){clearTimeout(resizeTimer69);resizeTimer69=0;}
 if(qualityFrame69){cancelAnimationFrame(qualityFrame69);qualityFrame69=0;}
 backFrame69=requestAnimationFrame(()=>{backFrame69=0;if(!gfxVisible69())return;try{fgApply();resize();}catch(e){}});}
document.addEventListener('visibilitychange',()=>{if(document.hidden){FGOV.grace=Infinity;cancelGfxWork69();}else visBack10();});
addEventListener('pageshow',e=>{if(e.persisted||!document.hidden)visBack10();});
addEventListener('focus',()=>{if(FGOV.grace===Infinity||performance.now()<FGOV.grace)visBack10();});
/* 5) Kayıp canvas altında tek oyunculu dövüş veya sinematik ilerlememeli.
   Çevrimiçi simülasyon korunur; sahne geri geldiğinde yeniden yükleme gerekmez. */
function releaseGfx69(){
 try{resetTransient9('graphics context');}catch(_){}
}
function showGfx69(e){
 e.preventDefault();
 if(GFX69.lost)return;
 GFX69.lost=true;GFX69.recover=null;FGOV.grace=Infinity;cancelGfxWork69();releaseGfx69();
 if(GFX69.node)return;/* second loss while the same recovery overlay is active */
 const n=document.createElement('section');n.id='gfxRepair69';
 const heading=document.createElement('h2'),status=document.createElement('p'),retry=document.createElement('button');
 const tr=typeof LANG12==='undefined'?SET.lang!=='en':LANG12!=='en';
 heading.textContent=tr?'Grafik geri yükleniyor':'Restoring graphics';
 status.setAttribute('role','status');status.textContent=NET.on?
  (tr?'Bağlantı açık. Grafik yeniden hazırlanıyor.':'The connection is active while graphics recover.'):
  (tr?'Görüntü geri gelene kadar oyun duraklatıldı.':'The game is paused until graphics recover.');
 retry.type='button';retry.className='btn';retry.hidden=true;
 retry.textContent=tr?'Sayfayı yenile':'Reload page';retry.onclick=()=>location.reload();
 n.append(heading,status,retry);document.body.appendChild(n);GFX69.node=n;GFX69.retry=retry;
 GFX69.timer=setTimeout(()=>{if((!GFX69.lost&&!GFX69.recover)||GFX69.retry!==retry)return;GFX69.timer=0;retry.hidden=false;
  if(!document.hidden&&!document.body.classList.contains('km-landscape-blocked'))retry.focus({preventScroll:true});
 },4500);
}
/* Actual restored GPU state is not necessarily a visible frame yet. In a
   live dungeon the direct scene is warmed first, then the original quality
   pipeline. Keep the overlay and single-player pause over both frames. */
function finishGfx69(){
 GFX69.recover=null;clearTimeout(GFX69.timer);GFX69.timer=0;
 GFX69.node?.remove();GFX69.node=GFX69.retry=null;
}
function restoreGfx69(){
 if(!GFX69.lost)return;
 GFX69.lost=false;releaseGfx69();
 if(MODE==='play'&&typeof P!=='undefined'&&P?.rig&&!P.dead&&typeof Z!=='undefined'&&Z&&!(typeof HAZIR297!=='undefined'&&HAZIR297.is())&&renderer.getContext?.()?.readPixels)
  GFX69.recover={phase:0,tries:0,busy:false,pixels:new Uint8Array(4*4*4)};
 else finishGfx69();
 visBack10();
}
function visibleGfx69(q){
 const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;
 if(gl.isContextLost()||w<4||h<4||renderer.getRenderTarget()!==null)return false;
 let base=-1,distinct=0,litTiles=0;
 /* Small samples from the entire frame, not an expensive screen readback.
    Even very dark scenes qualify on variation, not a brightness threshold. */
 for(const a of [.15,.5,.85])for(const b of [.2,.5,.8]){
  const p=q.pixels;let lit=false;p.fill(0);gl.readPixels(Math.min(w-4,Math.floor(w*a)),Math.min(h-4,Math.floor(h*b)),4,4,gl.RGBA,gl.UNSIGNED_BYTE,p);
  for(let i=0;i<p.length;i+=4){const v=(p[i]<<16)|(p[i+1]<<8)|p[i+2];if(v)lit=true;if(base<0)base=v;else if(v!==base)distinct++;
   }if(lit)litTiles++;if(litTiles>=3&&distinct>=2)return true;
 }
 return false;
}
for(const k of ['keydown','keyup','pointerdown','pointerup','touchstart','touchend','click','wheel']){
 addEventListener(k,e=>{
  if((!GFX69.lost&&!GFX69.recover)||e.ctrlKey||e.metaKey)return;
  if(e.type==='keydown'||e.type==='keyup'){
   if(e.target===GFX69.retry&&e.type==='keydown'&&(e.key==='Enter'||e.key===' '))GFX69.retry.click();
  }else if(e.target instanceof Node&&GFX69.node?.contains(e.target))return;
  if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();
 },{capture:true,passive:false});
}
{const _r=render;render=function(){
 if(GFX69.lost)return;
 const q=GFX69.recover;if(!q)return _r.apply(this,arguments);
 if(q.busy||document.hidden||wake10.native||q.tries>=8)return;
 q.busy=true;q.tries++;const direct=q.phase===0,c=composer,kl=typeof KL138!=='undefined'&&KL138,b=kl&&kl.busy,ac=renderer.autoClear;
 try{
  if(direct){composer=null;if(kl)kl.busy=true;renderer.setRenderTarget(null);
   const v=renderer.getSize(new THREE.Vector2());renderer.setViewport(0,0,v.x,v.y);renderer.setScissorTest(false);renderer.autoClear=true;}
  const out=_r.apply(this,arguments);
  if(GFX69.recover===q&&!GFX69.lost&&visibleGfx69(q)){
   if(direct)q.phase=1;else{GFX69.recovered=(GFX69.recovered|0)+1;finishGfx69();FGOV.grace=performance.now()+3500;last=performance.now();}
  }else if(!direct)q.phase=0;
  return out;
 }catch(e){if(!q.error){q.error=String(e);console.warn('GFX69 recovery',e);}}
 finally{if(direct){composer=c;if(kl)kl.busy=b;renderer.autoClear=ac;}q.busy=false;if(q.tries>=8&&GFX69.recover===q&&GFX69.retry)GFX69.retry.hidden=false;}
};}
{const _p=updatePad;updatePad=function(){if(!GFX69.lost&&!GFX69.recover)return _p.apply(this,arguments);};}
/* A loss may happen mid-link, before the DOM contextlost event. r147 then
   calls .trim() on null shader/program logs. Discard only incomplete work
   on a truly lost context; preserve every healthy-context exception. */
for(const ad of ['compile','render']){
 const f=renderer[ad];if(typeof f!=='function')continue;
 renderer[ad]=function(){try{return f.apply(this,arguments);}catch(e){if(this===renderer&&renderer.getContext?.()?.isContextLost?.())return;throw e;}};
}
try{const cv=renderer.domElement;cv.addEventListener('webglcontextlost',showGfx69);
 cv.addEventListener('webglcontextrestored',restoreGfx69);}catch(_){}
