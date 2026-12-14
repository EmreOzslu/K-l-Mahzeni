/* NET132 · Netlik seçeneği: Ultra (yerel DPR, en çok 3) · Dengeli (en çok 2) · Pil (eski profil tavanı). 31_net'in tavan/uyarlanır inişini kullanır:
 FPS düşünce önce çözünürlük iner (NET31.cap), eski profil tabanına inince FGOV'un bloom/shader/FX kaldıraçları devreye girer. LOW ve APK da dahil. TV kuralı korunur. */
const NET132={v:1};
function autoAndroid132(){return ANDROID296&&!TV10&&(!LOW||SET.q==='auto')&&!renderSafe03;}
function mode132(){let m=SET.netlik;
 if(m==='ultra'||m==='dengeli'||m==='pil'||m==='oto'&&autoAndroid132())return m;
 return SET.net31===false?'pil':autoAndroid132()?'oto':'ultra';
}/* Android varsayılanı uyarlanır; elle seçilen Ultra kilidi korunur. */
function lbl132(m){return {oto:T16('Otomatik (Android)','Auto (Android)'),ultra:T16('Ultra (kilitli)','Ultra (locked)'),dengeli:T16('Dengeli','Balanced'),pil:T16('Pil','Battery')}[m];}
function exp132(m){return {oto:T16('Kare hızına göre çözünürlüğü ayarlar','Adjusts resolution to frame performance'),ultra:T16('Her zaman ekranın kendi çözünürlüğü','Always the screen\'s native resolution'),dengeli:T16('En çok 2×, gerekirse kısılır','Up to 2×, lowers if needed'),pil:T16('Eski taban','Legacy baseline')}[m];}
/* 31_net: LOW dışlamasını kaldır, Pil'de kapat */
netOn31=function(){return mode132()!=='pil'&&!TV10;};
/* Dengeli: yerel DPR tavanı 2 */
{const _nd=natDpr31;natDpr31=function(){const n=_nd.apply(this,arguments);if(n==null)return n;return mode132()==='dengeli'?Math.min(n,2):n;};}
/* W2DR (38_wave2) tabanı bayat kalmasın */
{const _fa=fgApply;fgApply=function(){const r=_fa.apply(this,arguments);try{if(typeof W2DR!=='undefined'&&W2DR.f===1)W2DR.base=renderer.getPixelRatio();}catch(e){}return r;};}
/* Mobil Dengeli ve Pil: 2/4/8. Ultra seçimi ve masaüstü tavanı korunur. */
try{GFX10.an=Math.min(16,renderer.capabilities.getMaxAnisotropy?renderer.capabilities.getMaxAnisotropy():1);}catch(e){}
anis10=function(t){if(!t||!t.isTexture)return;const mode=mode132(),mx=GFX10.an,a=mode==='pil'||(MOBILE&&mode==='dengeli')?(LOW?Math.min(2,mx):MID?Math.min(4,mx):Math.min(8,mx)):(LOW?Math.min(8,mx):mx);if(t.anisotropy!==a){t.anisotropy=a;if(t.image)t.needsUpdate=true;}};
/* ayar satırı: eski "Tam çözünürlük" satırı yerine 3 seçenek */
{const _sh=setHTML;setHTML=function(){let h=_sh.apply(this,arguments);h=h.replace(/<div class="li"><span>[^<]*<\/span><button class="btn sm" data-net31="1">[^<]*<\/button><\/div>/,'');
 return h+`<div class="li"><span>${T16('Çözünürlük','Resolution')}</span><button class="btn sm" data-net132="1">${lbl132(mode132())}</button></div><div class="aciklama132" data-net132x="1">${exp132(mode132())}</div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-net132]');if(!b)return;const o=autoAndroid132()?['oto','ultra','dengeli','pil']:['ultra','dengeli','pil'],m=o[(o.indexOf(mode132())+1)%o.length];SET.netlik=m;SET.net31=m!=='pil';try{saveSet();}catch(_){}
 try{localStorage.removeItem('km_net31');}catch(_){}b.textContent=lbl132(m);try{const x=document.querySelector('[data-net132x]');if(x)x.textContent=exp132(m);}catch(_){}NET31.saved=false;NET31.saveT=0;netInit31();fgApply();},true);
/* açılışta: SET.netlik okunduktan sonra tavanı yeniden kur */
try{netInit31();fgApply();}catch(e){}
