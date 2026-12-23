/* ================= Alfa 1.1 · Para deflasyonu %99: iç ekonomi (gelir/gider oranları, denge) aynen korunur, oyuncunun gördüğü her altın miktarı 100'e bölünür.
   Tek dönüşüm katmanı: HUD, panel başlığı ve "N altın" geçen her yazı (mesaj, ipucu, fiyat, ödül, diyalog). Düğme bağları bozulmasın diye yalnız yazı düğümleri değişir ================= */
const ECO11={k:100,done:new WeakMap()};
function gNum11(v){const x=v/ECO11.k;if(x>=100)return Math.round(x);if(x>=1)return Math.round(x*10)/10;if(x>0)return Math.max(.01,Math.round(x*100)/100);return 0;}
function gFmt11(v){const x=gNum11(v);return x>=1e6?(x/1e6).toFixed(1).replace('.',',')+'M':x>=1e4?Math.round(x/1e3)+'K':String(x).replace('.',',');}
function gParse11(s){const m=/^(\d[\d.,]*)([KkMm]?)$/.exec(s.trim());if(!m)return NaN;let v=+m[1].replace(/\./g,'').replace(',','.');if(/k/i.test(m[2]))v*=1e3;if(/m/i.test(m[2]))v*=1e6;return v;}
const GRX11=/(\d[\d.,]*[KkMm]?)(\s*)(altın|ALTIN|Altın)/g,GPX11=/(altın|ALTIN|Altın)(\s*\+)(\d[\d.,]*)/g;
function gText11(s){return s.replace(GRX11,(m,n,sp,w)=>{const v=gParse11(n);return isFinite(v)?gFmt11(v)+sp+w:m;}).replace(GPX11,(m,w,pl,n)=>{const v=gParse11(n);return isFinite(v)?w+pl+gFmt11(v):m;});}
function gNode11(t){const v=t.nodeValue;if(!v||!/altın|ALTIN|Altın/.test(v)||ECO11.done.get(t)===v)return;let nv=gText11(v);
 /* "<b>1000</b> altın": sayı önceki kardeşte */if(/^\s*(altın|ALTIN|Altın)/.test(v)){const pv=t.previousSibling;if(pv&&pv.nodeType===1&&!ECO11.done.get(pv)){const n=gParse11(pv.textContent||'');if(isFinite(n)){pv.textContent=gFmt11(n);ECO11.done.set(pv,1);}}}
 if(nv!==v)t.nodeValue=nv;ECO11.done.set(t,nv);}
function gWalk11(root){if(!root)return;if(root.nodeType===3){gNode11(root);return;}if(root.nodeType!==1||!/altın|ALTIN|Altın/.test(root.textContent||''))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))gNode11(n);}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')gNode11(m.target);else for(const n of m.addedNodes)gWalk11(n);}}).observe(document.body,{childList:true,subtree:true,characterData:true});
/* HUD sayacı ve panel başlığı */
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const g=$('#gold'),s=gFmt11(P.gold);const k=s+'|'+HC['#goldt'];if(g&&g._e11!==k){g._e11=k;if(g.textContent!==s)g.textContent=s;}/* 780 metni kısaltır: metne değil son yazılana bakılır, yoksa iki katman her karede birbirini ezip bütün göstergenin stilini yeniden hesaplatıyordu */}catch(e){}return r;};}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{const g=$('#pGold');if(g){const v=gFmt11(P.gold)+' altın';if(g.textContent!==v){g.textContent=v;ECO11.done.set(g.firstChild,v);}}gWalk11($('#pBody'));}catch(e){}return r;};}
