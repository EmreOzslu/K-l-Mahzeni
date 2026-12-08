/* ================= 1.0.7+ · Ses ayarı: müzik ve efekt kanalları ayrı; varsayılan müzik %60, efekt %80 (Ayarlar'dan değişir, kalıcı) ================= */
if(SET.musVol==null)SET.musVol=.6;if(SET.sfxVol==null)SET.sfxVol=.8;
const VOL10={ok:false};
function volBus10(){const c=AU.ctx;if(!c||VOL10.ok)return;try{AU.sfx10=c.createGain();AU.mus10=c.createGain();AU.sfx10.connect(AU.out);AU.mus10.connect(AU.out);
  AU.m.disconnect();AU.m.connect(AU.sfx10);if(AU.rvg){AU.rvg.disconnect();AU.rvg.connect(AU.sfx10);}VOL10.ok=true;volApply10();}catch(e){console.warn('vol10',e);}}
/* müzik ana kazançtan (0,34) geçiyordu; ayrı kanalda aynı seviyeyi koru */
function volApply10(){if(!VOL10.ok)return;const t=AU.ctx.currentTime;AU.sfx10.gain.setTargetAtTime(clamp(+SET.sfxVol,0,1),t,.05);AU.mus10.gain.setTargetAtTime(.34*clamp(+SET.musVol,0,1),t,.05);}
function volRoute10(n){if(n&&!n.r10&&VOL10.ok){try{n.disconnect();n.connect(AU.mus10);n.r10=1;}catch(e){}}}
setInterval(()=>{try{if(!AU.ctx)return;volBus10();if(!VOL10.ok)return;volRoute10(typeof BGMG!=='undefined'?BGMG:null);volRoute10(typeof DMG!=='undefined'?DMG:null);if(typeof MU6!=='undefined')volRoute10(MU6.bg);}catch(e){}},300);
{const _sh=setHTML;setHTML=function(){const m=Math.round(SET.musVol*100),s=Math.round(SET.sfxVol*100);return _sh.apply(this,arguments)+`<div class="clw vol10"><div class="row">Müzik <input type="range" min="0" max="100" step="5" value="${m}" data-vol10="musVol"><b>%${m}</b></div>
 <div class="row">Efektler <input type="range" min="0" max="100" step="5" value="${s}" data-vol10="sfxVol"><b>%${s}</b></div></div>`;};}
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.vol10)return;SET[t.dataset.vol10]=(+t.value)/100;const b=t.nextElementSibling;if(b)b.textContent='%'+t.value;volApply10();saveSet();});
