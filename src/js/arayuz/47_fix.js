/* ================= Ganimet günlüğü mananın üstünde · kol odağı tıklamadan sonra yerinde kalır ================= */
/* --- 1) eşya/küre/malzeme alındı yazıları: mana küresinin hemen üstünde, küçük ve saydam --- */
const LLOG=(function(){const el=document.createElement('div');el.id='lootlog';document.body.appendChild(el);return el;})();
let LLK='';function llFit(){const o=document.getElementById('oM');if(!o)return;const r=o.getBoundingClientRect(),k=r.width?((r.left+r.width/2)|0)+'|'+((innerHeight-r.top+6)|0):'-';if(k===LLK)return;LLK=k;if(!r.width){LLOG.style.display='none';return;}LLOG.style.display='flex';LLOG.style.left=(r.left+r.width/2)+'px';LLOG.style.bottom=(innerHeight-r.top+6)+'px';}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);llFit();return r;};}setTimeout(llFit,400);
function llPush(h){llFit();const d=document.createElement('div');d.className='ll';d.innerHTML=h;LLOG.appendChild(d);while(LLOG.children.length>5)LLOG.removeChild(LLOG.firstChild);setTimeout(()=>{d.classList.add('out');setTimeout(()=>d.remove(),600);},3200);}
{const _pu=pickup;pickup=function(o,manual){const _m=msg;let full=false;msg=function(h){if(/Çanta dolu/.test(h)){full=true;return _m.apply(this,arguments);}llPush(h);};try{return _pu.apply(this,arguments);}finally{msg=_m;}};}
/* --- 2) kol: panel yeniden çizilince odak aynı ya da en yakın öğede kalsın --- */
let PFSIG=null;
function pfSig(b){if(!b)return null;const r=b.getBoundingClientRect();const ds={};for(const k in b.dataset)ds[k]=b.dataset[k];return{tag:b.tagName,cls:(b.className||'').toString().replace(/\bpfoc\b/,'').trim(),ds:JSON.stringify(ds),tx:(b.textContent||'').trim().slice(0,40),x:r.left+r.width/2,y:r.top+r.height/2};}
{const _pm=padMark;padMark=function(b){const r=_pm.apply(this,arguments);if(b){PFSIG=pfSig(b);if(b.dataset&&b.dataset.i!=null)PFSLOT=+b.dataset.i;else if(!(b.closest&&b.closest('#tip,.acts,[data-act]')||b.dataset.act))PFSLOT=null;}return r;};}
let PFSLOT=null;function pfRestore(){if(!PFSIG)return;const L=typeof focusables==='function'?focusables():[];if(PFE&&PFE.isConnected&&L.includes(PFE))return;let cand=null;
 /* envanterde: önce aynı yuva sırasındaki eşya */if(PANEL==='inv'&&PFSLOT!=null){const sl=[...document.querySelectorAll('#panel .ic5[data-i]')].filter(b=>L.includes(b));if(sl.length){const ix=sl.map(b=>+b.dataset.i);let best=sl[0],bd=1e9;sl.forEach((b,k)=>{const d=Math.abs(ix[k]-PFSLOT);if(d<bd){bd=d;best=b;}});cand=best;}}
 if(!cand)
 if(L.length){const S=PFSIG;cand=L.find(b=>{const s=pfSig(b);return s.ds===S.ds&&s.tag===S.tag&&s.ds!=='{}';})||L.find(b=>{const s=pfSig(b);return s.tx===S.tx&&s.tag===S.tag&&S.tx;});
  if(!cand){let bd=1e9;for(const b of L){const s=pfSig(b);const d=Math.hypot(s.x-S.x,s.y-S.y);if(d<bd){bd=d;cand=b;}}}}
 if(cand){const sv=sfx;sfx=()=>{};try{padMark(cand);}finally{sfx=sv;}if(typeof PAD!=='undefined'){const i=L.indexOf(cand);if(i>=0)PAD.focus=i;}}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{pfRestore();requestAnimationFrame(pfRestore);}catch(e){}return r;};}
XTICK.push(()=>{try{pfRestore();}catch(e){}});
setInterval(()=>{try{if(MODE!=='play')pfRestore();}catch(e){}},200);
