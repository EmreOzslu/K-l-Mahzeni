/* ===== 60 FPS kilidi: kare sınırlayıcı + uyarlanır kalite yöneticisi (sekme dönüşünde kademeli bozulma yok: sabit DPR tabanı, ısınma koruması, histerezisli geri yükselme) ===== */
const FGOV={next:0,lv:0,ema:16.7,bad:0,good:0,lockUp:0,base:0,comp:null,last:0,grace:0,need:20,upT:0,pb0:null};
/* 1) 90/120 Hz ekranlarda oyunu 60'a sabitle: gereksiz işi kes, ısınma/kısma olmasın */
{const _lp=loop;loop=function(now){const I=1000/(SET.bat?30:(FGOV.hz||60));/* FGOV.hz: 64_hz yüksek yenilemede 90/120 */if(!FGOV.next||now-FGOV.next>I*3)FGOV.next=now;
 if(now<FGOV.next-3){requestAnimationFrame(loop);return;}FGOV.next=Math.max(FGOV.next+I,now+I*.75);
 if(FGOV.last&&now>FGOV.grace){const d=now-FGOV.last;if(d<400)FGOV.ema+=(Math.min(d,120)-FGOV.ema)*.08;/* çok yavaş kareler de sayılır (eskiden 120+ ms hiç sayılmıyordu → ağır yükte yönetici kör kalıyordu); 400+ ms sekme/yükleme takılmasıdır */}FGOV.last=now;return _lp(now);};}
/* 2) eski çakışan çözünürlük ayarlayıcıyı devre dışı bırak — tek yönetici */
try{drsTick=function(){};}catch(e){}
const FG_PR=[1,.9,.85,.75,.65,.55];/* lv2+: bloom kapalı (en pahalı GPU işi) */
/* taban DPR her zaman profilin hedefi: renderer'dan okunursa (zaten düşürülmüş değer) her resize/sekme dönüşünde üst üste küçülüyordu */
function dprBase10(){let m=HIGH?1.75:MID?1.5:1.15;try{if(typeof AND_WEB!=='undefined'&&AND_WEB)m=Math.min(m,1.5);}catch(e){}if(TV10)return Math.min(devicePixelRatio||1,1280/Math.max(1,innerWidth));/* TV: iç tampon en çok 1280 px genişlik */
 return Math.min(devicePixelRatio||1,m);}
function fgApply(){try{FGOV.base=dprBase10();const pr=FGOV.base*FG_PR[FGOV.lv];
 if(FGOV.lv>=2){if(composer){FGOV.comp=composer;composer=null;}}else if(FGOV.comp&&!composer){composer=FGOV.comp;FGOV.comp=null;}
 /* 60 FPS şiarı: kademe düştükçe zemin shader'ı da hafifler (tex12: 1 tam · .5 hafif · 0 tek örnek) ve efekt sprite tavanı yarıya iner */
  try{if(typeof TX12!=='undefined'&&TX12.qb!=null)TX12.q.value=Math.min(TX12.qb,[1,1,.5,0,0,0][FGOV.lv]);if(typeof FX13!=='undefined'){if(FX13.max0==null)FX13.max0=FX13.max;FX13.max=FGOV.lv>=3?Math.min(FX13.max0,35):FX13.max0;}}catch(e){}
  renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);if(composer){composer.setPixelRatio&&composer.setPixelRatio(pr);composer.setSize(innerWidth,innerHeight);}
 if(typeof PBUD!=='undefined'){if(FGOV.pb0==null)FGOV.pb0=PBUD;PBUD=FGOV.lv>=2?Math.min(FGOV.pb0,.6):FGOV.pb0;}}catch(e){}}
/* 3) karar: belirgin düşüşte in, 8 sn kesintisiz 55+ FPS'te geri çık; kısa sürede yine düşerse bekleme ikiye katlanır (titreşim yok) */
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||document.hidden)return;const now=performance.now();if(now<FGOV.grace){FGOV.bad=0;FGOV.good=0;return;}
 const fps=1000/FGOV.ema*(SET.bat?2:1);
 if(fps<56.5){FGOV.good=0;if(++FGOV.bad>=(fps<48?1:2)&&FGOV.lv<FG_PR.length-1){if(now-FGOV.upT<20000)FGOV.need=Math.min(80,FGOV.need*2);FGOV.lv++;FGOV.bad=0;FGOV.lockUp=now+6000;fgApply();}}
 else{FGOV.bad=0;if(fps>=59&&now>FGOV.lockUp&&FGOV.lv>0){if(++FGOV.good>=FGOV.need){FGOV.lv--;FGOV.good=0;FGOV.upT=now;FGOV.lockUp=now+2000;fgApply();}}else FGOV.good=0;
  if(FGOV.lv===0&&now-FGOV.upT>120000)FGOV.need=20;}},400);
addEventListener('resize',()=>{setTimeout(fgApply,60);});
/* 4) sekme/arka plan dönüşü: ölçümü dondur, 3,5 sn ısınma koruması, bir kare sonra çözünürlüğü yeniden kur */
function visBack10(){const now=performance.now();FGOV.next=0;FGOV.last=0;FGOV.ema=16.7;FGOV.bad=0;FGOV.good=0;FGOV.grace=now+3500;try{last=now;}catch(e){}
 requestAnimationFrame(()=>{try{fgApply();resize();}catch(e){}});}
document.addEventListener('visibilitychange',()=>{if(document.hidden){FGOV.grace=Infinity;}else visBack10();});
addEventListener('pageshow',e=>{if(e.persisted||!document.hidden)visBack10();});
addEventListener('focus',()=>{if(FGOV.grace===Infinity||performance.now()<FGOV.grace)visBack10();});
/* 5) WebGL bağlam kaybı: kaybı kabul et (geri gelebilsin), geri gelince boyutları ve kaliteyi temizce kur */
try{const cv=renderer.domElement;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();FGOV.grace=Infinity;},false);
 cv.addEventListener('webglcontextrestored',()=>{visBack10();try{msg('Grafik bağlamı yenilendi');}catch(e){}},false);}catch(e){}
