/* ================= İSTEMSİZ TIKLAMA KORUMASI ================= */
/* 1) Yeni açılan pencere/panel/ödül ekranı: ilk 550 ms dokunuş ve tıklama yutulur (pad ve klavye dahil) */
const GUARD_MS=550;const GSEL='#boonO,#rcO,#panel,#deadO,#sfres,#s1intro,#dly5,#kmnew,#w4intro,.modal,#createO';
const GSHOW=new WeakMap();
function gVisible(el){if(!el||!el.isConnected)return false;if(el.classList.contains('hide'))return false;const cs=getComputedStyle(el);return cs.display!=='none'&&cs.visibility!=='hidden';}
const GST=new WeakMap(),GWAIT68=new WeakMap();
/* GSEL'in aynısı; bütün belge gezilmez */const GIDS=GSEL.split(',').filter(s=>s[0]==='#').map(s=>s.slice(1)),GMOD=document.getElementsByClassName('modal');
function gList(){const L=[];for(const id of GIDS){const e=document.getElementById(id);if(e)L.push(e);}for(const e of GMOD)if(!L.includes(e))L.push(e);return L;}
function gScan(){for(const el of gList()){const v=gVisible(el),was=GST.get(el);if(v===was)continue;
 if(v){GSHOW.set(el,performance.now());el.classList.add('gwait');const old=GWAIT68.get(el);if(old)clearTimeout(old);
  const id=setTimeout(()=>{if(GWAIT68.get(el)!==id)return;GWAIT68.delete(el);el.classList.remove('gwait');},GUARD_MS);GWAIT68.set(el,id);}
 GST.set(el,v);}}
/* gövde her değiştiğinde bütün pencerelerin stili okunuyordu (telefonda karenin üçte biri): artık işaret konur, tarama 100 ms'lik turda ya da dokunuştan hemen önce */
let gKir=true;const gIste=()=>{gKir=true;};
new MutationObserver(gIste).observe(document.body,{childList:true,subtree:false,attributes:true,attributeFilter:['class','style'],});
for(const id of['boonO','panel','deadO','rcO'])(function w(){const el=document.getElementById(id);if(el)new MutationObserver(gIste).observe(el,{attributes:true,attributeFilter:['class','style']});else setTimeout(w,1000);})();
{let n=0,iv=0;const tick=()=>{if(document.hidden)return;if(gKir||++n>=5){n=0;gKir=false;gScan();}};
 const stop=()=>{if(iv){clearInterval(iv);iv=0;}gKir=true;};
 const start=scan=>{if(iv||document.hidden)return;if(scan){n=0;gKir=false;gScan();}iv=setInterval(tick,100);};
 start(false);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start(true);});
 addEventListener('pagehide',stop);addEventListener('pageshow',e=>{if(e.persisted)start(true);});}
for(const ev of['pointerdown','touchstart','mousedown','keydown'])addEventListener(ev,()=>{if(gKir){gKir=false;gScan();}},true);
function gBlocked(t){const el=t&&t.closest&&t.closest(GSEL);if(!el)return false;let s=GSHOW.get(el);
 // An opening can precede the observer microtask; decide from the fresh marker, not the stale one.
 if(s==null||GST.get(el)===false){gScan();s=GSHOW.get(el);}return s!=null&&performance.now()-s<GUARD_MS;}
for(const ev of['pointerdown','pointerup','click','touchstart','touchend','mousedown'])addEventListener(ev,e=>{
 // Trusted keyboard/AT activation of a focused inventory filter is explicit, never a stray tap.
 const t=e.target;
 if(ev==='click'&&e.isTrusted&&e.detail===0&&t===document.activeElement&&t.matches('#invFilters14.on button[data-bf],#invFilters14.on button[data-bs]'))return;
 if(gBlocked(t)){e.stopImmediatePropagation();if(ev==='click'||ev==='touchend')e.preventDefault();}},true);
/* 2) Kat değiştiren ve geri alınamayan etkileşimler iki adımlı: ilk basışta uyarı, 3 sn içinde ikinci basış onaylar */
const CONF_KINDS={portal:it=>['exit','bossexit','town','back','next','descend'].includes(it.pk)||!it.pk,bossdoor:()=>true,bet5:()=>true,curse5:()=>true,cchest5:()=>true,stairs:()=>true,exit:()=>true,waystone:()=>true};
let CONFP=null;
function confNote(it,reason){let d=document.getElementById('conf5');if(!d){d=document.createElement('div');d.id='conf5';document.body.appendChild(d);}d.innerHTML=`<b>${esc(reason?T16('İniş mühürlü','Descent sealed'):it.label||T16('Onayla','Confirm'))}</b><small>${esc(reason||T16('Onaylamak için tekrar bas','Press again to confirm'))}</small>`;d.classList.remove('out');void d.offsetWidth;d.classList.add('on');clearTimeout(d._t);d._t=setTimeout(()=>{d.classList.remove('on');},2800);}
XTICK.push(()=>{if(!Z||!Z.inter)return;for(const it of Z.inter){if(it._cw||!it.act)continue;const f=CONF_KINDS[it.kind];if(!f||!f(it))continue;it._cw=1;const orig=it.act;it.act=function(){
 if(lordExitBlocked46(Z,it)){
  // Kullanıcı bildirimleri kısılmış olsa da nedenini mevcut etkileşim alanında söyle.
  CONFP=null;confNote(it,lordGateStep46(Z));try{sfx('ui_err');}catch(e){}return;
 }
 if(it.kind==='bossdoor'&&(!lordStopsDescent46(Z)||Z.lordEnter57))return;
 const now=performance.now();if(CONFP&&CONFP.it===it&&now-CONFP.t<3000&&now-CONFP.t>250){CONFP=null;const d=document.getElementById('conf5');if(d)d.classList.remove('on');return orig.apply(this,arguments);}
 CONFP={it,t:now};confNote(it);try{sfx('ui_tab');}catch(e){}};}});
/* yürüyerek portala değince otomatik geçiş varsa onu da durdur: portalAct doğrudan çağrılırsa (etkileşimsiz) ikinci adım iste */
/* Dünya kademeleri: ilk 4 kademe baştan açık */
setInterval(()=>{try{if(P&&typeof TIERS!=='undefined'&&(P.tiersOpen||0)<Math.min(4,TIERS.length))P.tiersOpen=Math.min(4,TIERS.length);}catch(e){}},500);
