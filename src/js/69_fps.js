/* ===== 60 FPS kilidi: kare sınırlayıcı + uyarlanır kalite yöneticisi ===== */
const FGOV={next:0,lv:0,ema:16.7,bad:0,good:0,lockUp:0,base:0,comp:null,last:0};
/* 1) 90/120 Hz ekranlarda oyunu 60'a sabitle: gereksiz işi kes, ısınma/kısma olmasın */
{const _lp=loop;loop=function(now){const I=1000/(SET.bat?30:60);if(!FGOV.next||now-FGOV.next>I*3)FGOV.next=now;
 if(now<FGOV.next-3){requestAnimationFrame(loop);return;}FGOV.next=Math.max(FGOV.next+I,now+I*.75);
 if(FGOV.last){const d=now-FGOV.last;if(d<120)FGOV.ema+=(d-FGOV.ema)*.08;}FGOV.last=now;return _lp(now);};}
/* 2) eski çakışan çözünürlük ayarlayıcıyı devre dışı bırak — tek yönetici */
try{drsTick=function(){};}catch(e){}
const FG_PR=[1,.88,.88,.78,.66];/* lv2+: bloom kapalı (en pahalı GPU işi) */
function fgApply(){try{if(!FGOV.base)FGOV.base=renderer.getPixelRatio();const pr=FGOV.base*FG_PR[FGOV.lv];
 if(FGOV.lv>=2){if(composer){FGOV.comp=composer;composer=null;}}else if(FGOV.comp&&!composer){composer=FGOV.comp;FGOV.comp=null;}
 renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight,false);if(composer){composer.setPixelRatio&&composer.setPixelRatio(pr);composer.setSize(innerWidth,innerHeight);}
 if(typeof PBUD!=='undefined')PBUD=Math.min(PBUD,FGOV.lv>=2?.6:1);}catch(e){}}
/* 3) karar: hızlı düş, yavaş ve temkinli yüksel (titreşim yapmasın) */
setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play'||document.hidden)return;const fps=1000/FGOV.ema*(SET.bat?2:1),now=performance.now();
 if(fps<56.5){FGOV.good=0;if(++FGOV.bad>=(fps<45?1:2)&&FGOV.lv<FG_PR.length-1){FGOV.lv++;FGOV.bad=0;FGOV.lockUp=now+15000;fgApply();}}
 else{FGOV.bad=0;if(fps>59.3&&now>FGOV.lockUp&&FGOV.lv>0){if(++FGOV.good>=10){FGOV.lv--;FGOV.good=0;FGOV.lockUp=now+4000;fgApply();}}else FGOV.good=0;}},400);
addEventListener('resize',()=>{setTimeout(()=>{FGOV.base=0;fgApply();},60);});
/* 4) sekme geri gelince sıçrama yapma */
document.addEventListener('visibilitychange',()=>{FGOV.next=0;FGOV.last=0;FGOV.ema=16.7;});
