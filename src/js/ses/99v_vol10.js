/* ================= 1.0.7+ · Ses ayarı: müzik ve efekt kanalları ayrı; varsayılan müzik %60, efekt %80 (Ayarlar'dan değişir, kalıcı) ================= */
// Old/corrupt saved values must never reach AudioParam or the slider label as NaN.
const VOLDEFAULT10={musVol:.6,sfxVol:.8};
function volValue10(k,v){const n=typeof v==='number'||typeof v==='string'&&v.trim()?Number(v):NaN;return Number.isFinite(n)?clamp(n,0,1):VOLDEFAULT10[k];}
for(const k of Object.keys(VOLDEFAULT10))SET[k]=volValue10(k,SET[k]);
const VOL10={ok:false};
function volBus10(){const c=AU.ctx;if(!c||VOL10.ok)return;try{AU.sfx10=c.createGain();AU.mus10=c.createGain();AU.sfx10.connect(AU.out);AU.mus10.connect(AU.out);
  AU.m.disconnect();AU.m.connect(AU.sfx10);if(AU.rvg){AU.rvg.disconnect();AU.rvg.connect(AU.sfx10);}VOL10.ok=true;volApply10();}catch(e){console.warn('vol10',e);}}
/* müzik ana kazançtan (0,34) geçiyordu; ayrı kanalda aynı seviyeyi koru */
function volApply10(){if(!VOL10.ok)return;const t=AU.ctx.currentTime;AU.sfx10.gain.setTargetAtTime(volValue10('sfxVol',SET.sfxVol),t,.05);AU.mus10.gain.setTargetAtTime(.34*volValue10('musVol',SET.musVol),t,.05);}
function volRoute10(n){if(n&&!n.r10&&VOL10.ok){try{n.disconnect();n.connect(AU.mus10);n.r10=1;}catch(e){}}}
setInterval(()=>{try{if(!AU.ctx)return;volBus10();if(!VOL10.ok)return;volRoute10(typeof BGMG!=='undefined'?BGMG:null);volRoute10(typeof DMG!=='undefined'?DMG:null);if(typeof MU6!=='undefined')volRoute10(MU6.bg);}catch(e){}},300);
{const _sh=setHTML;setHTML=function(){const m=Math.round(SET.musVol*100),s=Math.round(SET.sfxVol*100);return _sh.apply(this,arguments)+`<div class="clw vol10"><div class="row">Müzik <input type="range" min="0" max="100" step="5" value="${m}" data-vol10="musVol"><b>%${m}</b></div>
 <div class="row">Efektler <input type="range" min="0" max="100" step="5" value="${s}" data-vol10="sfxVol"><b>%${s}</b></div></div>`;};}
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.vol10)return;const k=t.dataset.vol10;if(!Object.hasOwn(VOLDEFAULT10,k))return;
 const n=Number(t.value);if(!Number.isFinite(n)||n<0||n>100)return;
 SET[k]=n/100;const b=t.nextElementSibling;if(b)b.textContent='%'+n;
 // Persistence is independent of a suspended/closed/interrupted audio device.
 saveSet();try{volApply10();}catch(_){}});
