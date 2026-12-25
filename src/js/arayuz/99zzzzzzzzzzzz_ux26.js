/* ================= UX26 · Kullanım kolaylığı (8 büyük iyileştirme) =================
   U1  Panel başlığı tek düzen: üst satır ← başlık · altın · ✕, altında sekmeler (taşmaz, yatay kayar). Başka panelden kalan parça her çizimde temizlenir.
   U2  Tek Menü (B / ☰ Menü): 35 panel 4 kategoride, açıklamalı ve aramalı; HUD'daki dağınık 🜂 🜄 🜁 düğmeleri bu tek düğmede.
       Kale istasyonları kaledeyken menüden doğrudan açılır, dışarıdayken "Kalede" yazar.
   U3  Geri ve sekme hafızası: ← düğmesi / Backspace önceki panele döner; her panel en son kaldığın sekmeden açılır (önceki panelin sekmesi sızmaz).
   U4  Ayarlarda arama: yazdıkça tüm sekmelerdeki eşleşen satırlar gelir.
   U5  Ayarlar tek tip: alt alta tam genişlik düğmeli satırlar diğerleri gibi tek satıra (düğmeler sağda); çift "Pil" ayarı tek ayarda birleşti.
   U6  Klavye: panel açıkken Q/E sekme değiştirir (iksir içmez), 1–9 sekme seçer, Backspace geri, B menü; altta kısayol şeridi.
   U7  "Yapılacak" rozetleri: harcanmamış pasif/yükseliş/Paragon puanı ve yeni eşya sayısı Menü düğmesinde ve menü kartlarında.
   U8  Mobil: panel tam ekran, dokunma hedefleri büyük, gövdede sağa/sola kaydırınca sekme değişir. Masaüstü: oyun alanına tıklayınca panel kapanır.
   Kare başına iş yok: rozetler 1 sn'lik zamanlayıcıyla ve yalnız değişince yazılır. */
/* ---------- katalog ---------- */
const HUB26=[
 ['kar','Karakter',[['inv','◫','Çanta','Eşyalar, kuşanma, karşılaştırma'],['skills','✦','Beceriler','Beceri yuvaları ve destek taşları'],['pas','⌘','Gelişim','Pasif ağaç, yükseliş, karakter değerleri'],['x:dp25','🜂','Derinlik','Paragon, Güç Kodeksi, tavlama, ustalık'],['x:kahya','⌖','Kâhya','Yapına göre öneri ve hazır yapılar'],['x:armory','⚔','Donanım profilleri','Ekipman takımlarını kaydet ve değiştir'],['x:oath','⚷','Yeminler','Kilit taşları ve yemin bonusları'],['x:ach5','♛','Başarımlar','Unvanlar ve ilerleme']]],
 ['esy','Eşya ve Üretim',[['x:tezgah','⚒','Üretim tezgâhı','Malzemeden eşya ve iksir üret'],['s:forge','♨','Dökümhane','Eşya yükselt ve dönüştür'],['s:ench','✧','Efsun masası','Özellik ekle, değiştir'],['s:rune','ᚱ','Rün sunağı','Rünleri işle ve birleştir'],['s:filt','⛃','Ganimet filtresi','Yerde ne görüneceğini seç'],['s:ward','♢','Gardırop','Görünüm ve kostümler'],['s:kuyu','◉','Kül kuyusu','Eşya feda et, ödül al']]],
 ['mac','Macera',[['x:ch25','🜄','Meydan okumalar','Kâbus, Çukur, Dalgalar, Sınav, oturum hedefleri'],['s:board','❡','Görev panosu','Günlük ve kale görevleri'],['s:atlas','⌖','Kül haritası','Atlas ilerlemesi ve haritalar'],['x:sefer','⛺','Haftalık sefer','Haftanın özel koşusu'],['s:sea','⸸','Kül Denizi limanı','Deniz seferleri'],['s:mirror','◐','Gece aynası','Ayna zindanı'],['s:wheel','✺','Şans çarkı','Günlük çevirme'],['x:s1','☂','Sezon 1','Kül Yağmurları görevleri'],['s:seas','❖','Sezon','Sezon ödülleri'],['s:tree','♣','Kül ağacı','Sezon ağacı']]],
 ['top','Kale ve Topluluk',[['x:on25','🜁','Topluluk','Hediye, birlik, yapı kodu, baskın'],['net','⚑','Parti','Arkadaşınla çevrimiçi oyna'],['s:clan','⚜','Kafes Kardeşliği','Klan'],['s:tav','♁','Taverna','Yoldaşlar'],['s:town','♜','Kale ustası','Kasaba gelişimi'],['x:codex','❧','Kodeks','Rehber, formüller, bestiyer, koleksiyon'],['set','⚙','Ayarlar','Oyun, görsel, ses, kontrol, hesap']]]];
function hubOk26(id){const [t,k]=id.includes(':')?id.split(':'):['p',id];if(t==='x'||t==='s')return !!XP[k];return true;}
function hubOpen26(id){const [t,k]=id.includes(':')?id.split(':'):['p',id];
 if(t==='s'&&!(Z===TOWN)){msg('Bu istasyon kalede · <b>T</b> ile kaleye dön');return;}
 if(t==='x'||t==='s'){openX(k,LT26['x:'+k]||null);return;}SEL=null;openPanel(k,LT26[k]||null);}
/* ---------- U3 geri + sekme hafızası ---------- */
const NAV26=[],LT26={};let NV26=0;
function navKey26(){return PANEL==='x'?'x:'+XK:PANEL==='npc'?'npc:'+NPCK:PANEL;}
function navPush26(){if(NV26||!PANEL)return;const s={p:PANEL,x:typeof XK!=='undefined'?XK:null,n:typeof NPCK!=='undefined'?NPCK:null,t:PTAB};const L=NAV26[NAV26.length-1];if(L&&L.p===s.p&&L.x===s.x&&L.n===s.n)return;NAV26.push(s);if(NAV26.length>12)NAV26.shift();}
function navBack26(){const s=NAV26.pop();if(!s){closePanel();return;}NV26=1;try{if(s.p==='x')openX(s.x,s.t);else{if(s.p==='npc')NPCK=s.n;SEL=null;PTAB=s.t;openPanel(s.p,s.t);}}finally{NV26=0;}try{sfx('ui_tab');}catch(e){}}
{const _ox=openX;openX=function(k,tab){if(PANEL&&!(PANEL==='x'&&XK===k))navPush26();if(!tab&&LT26['x:'+k])tab=LT26['x:'+k];return _ox.call(this,k,tab);};}
{const _op=openPanel;openPanel=function(kind,tab){if(PANEL&&PANEL!==kind&&kind!=='x')navPush26();if(kind!=='x'&&PANEL!==kind){PTAB=tab||LT26[kind==='npc'?'npc:'+NPCK:kind]||null;}return _op.apply(this,arguments);};}
{const _cp=closePanel;closePanel=function(){NAV26.length=0;return _cp.apply(this,arguments);};}
/* ---------- U2 menü paneli ---------- */
const HB26={q:''};
XP.hub26={t:'Menü',html(){const q=HB26.q.toLocaleLowerCase('tr'),B=badges26();
 let h=`<input id="hq26" class="hq26" placeholder="Ara: çanta, paragon, filtre, ses…" value="${esc(HB26.q)}" autocomplete="off">`;
 for(const [ck,cn,L] of HUB26){const items=L.filter(([id,,n,d])=>hubOk26(id)&&(!q||(n+' '+d).toLocaleLowerCase('tr').includes(q)));if(!items.length)continue;
  h+=`<div class="hc26"><div class="ht26">${cn}</div><div class="hg26">`+items.map(([id,ic,n,d])=>{const st=id.startsWith('s:'),lock=st&&Z!==TOWN,b=B[id]||0;
   return `<button type="button" class="hk26${lock?' lk':''}" data-hub26="${id}"><i>${ic}</i><b>${n}${b?`<em>${b}</em>`:''}</b><small>${d}${lock?' · <u>Kalede</u>':''}</small></button>`;}).join('')+'</div></div>';}
 return h+'<div class="hf26">Kısayollar: <b>B</b> menü · <b>M</b> harita · <b>I</b> çanta · <b>K</b> beceri · <b>P</b> gelişim · panelde <b>Q/E</b> sekme · <b>⌫</b> geri · <b>Esc</b> kapat</div>';},
 bind(B){B.querySelectorAll('[data-hub26]').forEach(b=>b.onclick=()=>hubOpen26(b.dataset.hub26));const i=B.querySelector('#hq26');
  if(i){i.oninput=e=>{if(e?.isComposing||HB26.q===i.value)return;HB26.q=i.value;const pos=i.selectionStart;renderPanel();const j=$('#hq26');if(j){j.focus();try{j.setSelectionRange(pos,pos);}catch(e){}}};
   i.addEventListener('compositionend',i.oninput);
   i.onkeydown=e=>{if(e.key==='Enter'){const f=$('#pBody [data-hub26]:not(.lk)');if(f)f.click();}if(e.key==='Escape'){closePanel();}};if(!('ontouchstart' in window))setTimeout(()=>{try{i.focus();}catch(e){}},30);}}};
function hubToggle26(){if(PANEL==='x'&&XK==='hub26'){closePanel();return;}HB26.q='';openX('hub26');}
/* ---------- U7 rozetler ---------- */
function badges26(){const o={};try{if(P){const tp=(P.treePts||0)+(P.ascPts||0);if(tp>0)o.pas=tp;const nw=P.inv.filter(i=>i&&i.nw).length;if(nw)o.inv=nw;
 if(typeof parPts25==='function'&&typeof parUsed25==='function'){const pp=parPts25()-parUsed25();if(pp>0)o['x:dp25']=pp;}}}catch(e){}return o;}
const BG26={s:''};
setInterval(()=>{try{if(MODE!=='play'||!P)return;const B=badges26();let n=0;for(const k in B)n+=B[k];const s=String(n);if(s===BG26.s)return;BG26.s=s;const e=document.getElementById('bSetN');if(e)e.textContent=n>99?'99+':n||'';const b=document.getElementById('bSet');if(b)b.setAttribute('aria-label',n?T16('Ayarlar ve bildirimler: '+n,'Settings and notifications: '+n):T16('Ayarlar','Settings'));}catch(e){}},1000);
/* ---------- U1 başlık + U3 geri düğmesi + U6 alt şerit + U4/U5 ayarlar + U8 ---------- */
function setNorm26(b){b.querySelectorAll('.clw:not([data-n26])').forEach(c=>{if(c.querySelector('input,textarea,select'))return;const bt=[...c.children].filter(x=>x.tagName==='BUTTON');if(!bt.length)return;c.dataset.n26=1;
 const lb=document.createElement('span');lb.className='lb26';while(c.firstChild&&!(c.firstChild.nodeType===1&&(c.firstChild.tagName==='BUTTON'||c.firstChild.tagName==='SMALL')))lb.appendChild(c.firstChild);
 const g=document.createElement('span');g.className='bg26';for(const x of bt)g.appendChild(x);c.insertBefore(lb,c.firstChild);lb.after(g);c.classList.add('n26');});}
const SEARCH_ADV26=new WeakMap();
function setFind26(b,q){
 q=(q||'').trim().toLocaleLowerCase('tr');
 b.classList.toggle('srch26',!!q);
 if(q){if(b.dataset.st15!=='ara26')b.dataset.s26=b.dataset.st15||'';b.dataset.st15='ara26';}
 else if(b.dataset.st15==='ara26')b.dataset.st15=b.dataset.s26||(typeof ST15!=='undefined'?ST15.tab:'oyun');
 const contains=r=>(r?.textContent||'').toLocaleLowerCase('tr').includes(q);
 const rows=b.querySelectorAll('[data-t14]');let n=0;
 for(const r of rows){
  if(r.classList.contains('tabs15')||r.matches('details.adv15,details.adv33'))continue;
  const m=!!q&&!r.classList.contains('sub')&&contains(r);
  r.classList.toggle('h26',!!q&&!m);if(m)n++;
 }
 for(const d of b.querySelectorAll('details.adv15,details.adv33')){
  const children=d.querySelectorAll('.li,.clw');
  if(!q){
   d.classList.remove('h26');for(const r of children)r.classList.remove('h26');
   if(SEARCH_ADV26.has(d)){d.open=SEARCH_ADV26.get(d);SEARCH_ADV26.delete(d);}
   continue;
  }
  if(!SEARCH_ADV26.has(d))SEARCH_ADV26.set(d,d.open);
  const all=contains(d.querySelector('summary'));let found=all;
  for(const r of children){const m=all||contains(r);r.classList.toggle('h26',!m);found||=m;}
  d.classList.toggle('h26',!found);d.open=found;
  if(found)n++;
 }
 const z=b.querySelector('.nf26');if(z)z.style.display=q&&!n?'':'none';
}
const SQ26={q:'',body:null,clickTimer:0};
function settingsClick26(body){
 if(SQ26.body===body)return;
 SQ26.body=body;
 body.addEventListener('click',()=>{
  if(SQ26.clickTimer)return;
  SQ26.clickTimer=setTimeout(()=>{
   SQ26.clickTimer=0;
   if(PANEL==='set'&&SQ26.body===body){
    setNorm26(body);if(SQ26.q)setFind26(body,SQ26.q);
   }
  },0);
 });
}
if(SET.bat14){SET.bat=true;SET.bat14=false;try{saveSet();}catch(e){}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{
 const ph=document.querySelector('#panel .ph');if(ph){
  let bk=document.getElementById('pBack26');if(!bk){bk=document.createElement('button');bk.id='pBack26';bk.type='button';bk.className='btn';bk.title='Geri (Backspace)';bk.textContent='←';bk.onclick=()=>navBack26();ph.insertBefore(bk,ph.firstChild);}
  bk.style.display=NAV26.length?'':'none';const T=$('#pTabs');if(T)T.classList.toggle('e26',!T.querySelector('[data-tab]'));}
 if(PANEL)LT26[navKey26()]=PTAB;
 const body=$('#pBody');
 if(PANEL==='set'&&body){settingsClick26(body);setNorm26(body);const b14=body.querySelector('.bat14');if(b14)b14.remove();
  if(!body.querySelector('.sq26')){const w=document.createElement('div');w.className='sq26';w.innerHTML='<input placeholder="Ayarlarda ara: ses, titreşim, kalite, kayıt…" autocomplete="off"><span class="nf26" style="display:none">Eşleşen ayar yok</span>';
   const bar=body.querySelector('.tabs15');if(bar)bar.after(w);else body.prepend(w);const i=w.querySelector('input');i.value=SQ26.q;i.oninput=e=>{if(e?.isComposing||!body.contains(i)||PANEL!=='set')return;SQ26.q=i.value;setFind26(body,i.value);};i.addEventListener('compositionend',i.oninput);
  }
  if(SQ26.q)setFind26(body,SQ26.q);}
 if(body&&PANEL&&!document.body.classList.contains('mob')&&!PAD.glyph&&!body.querySelector('.kb26')){const n=$('#pTabs')?$('#pTabs').querySelectorAll('[data-tab]').length:0;
  body.insertAdjacentHTML('beforeend',`<div class="kb26">${n>1?'<span><b>Q</b>/<b>E</b> sekme</span><span><b>1–9</b> sekme seç</span>':''}${NAV26.length?'<span><b>⌫</b> geri</span>':''}<span><b>B</b> menü</span><span><b>Esc</b> kapat</span></div>`);}
 }catch(e){console.warn('ux26',e);}return r;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.tabs15 [data-st]');if(b&&SQ26.q){SQ26.q='';const body=$('#pBody'),i=body&&body.querySelector('.sq26 input');if(i)i.value='';if(body)setFind26(body,'');}});
/* ---------- U6 klavye ---------- */
function tabStep26(d,abs){if(PANEL==='set'){const bar=document.querySelector('#pBody .tabs15');if(bar){const T=[...bar.querySelectorAll('[data-st]')];const i=T.findIndex(t=>t.classList.contains('on'));const n=abs!=null?T[abs]:T[i<0?(d<0?T.length-1:0):(i+d+T.length)%T.length];if(n)n.click();return;}}
 const T=[...document.querySelectorAll('#pTabs [data-tab]')].filter(t=>!t.classList.contains('hide'));if(!T.length)return;const i=T.findIndex(t=>t.classList.contains('on'));const n=abs!=null?T[abs]:T[i<0?(d<0?T.length-1:0):(i+d+T.length)%T.length];if(n)n.click();}
addEventListener('keydown',e=>{if(MODE!=='play')return;const tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT')return;const c=e.code;
 if(c==='KeyB'&&!e.ctrlKey&&!e.metaKey&&!Object.values(SET.kb12||{}).includes('KeyB')){e.preventDefault();e.stopImmediatePropagation();hubToggle26();return;}
 if(!PANEL)return;let hit=true;
 if(c==='KeyQ'||c==='ArrowLeft'&&e.altKey)tabStep26(-1);else if(c==='KeyE'||c==='ArrowRight'&&e.altKey)tabStep26(1);
 else if(/^Digit[1-9]$/.test(c)&&!(PANEL==='skills'))tabStep26(0,+c.slice(5)-1);
 else if(c==='Backspace'){e.preventDefault();navBack26();}else hit=false;
 if(hit){e.stopImmediatePropagation();if(c!=='Backspace')e.preventDefault();}},true);
/* ---------- U8 mobil kaydırma + masaüstü dışarı tıkla ---------- */
{let swipe=null;
 addEventListener('touchstart',e=>{
  swipe=null;
  const body=$('#pBody');
  if(!PANEL||e.touches.length!==1||!body?.contains(e.target)||
     e.target.closest?.('button,a,svg,canvas,input,textarea,select,.skg,.ic5,[data-node],.hg26'))return;
  const t=e.touches[0];swipe={id:t.identifier,x:t.clientX,y:t.clientY,panel:navKey26(),tab:PTAB};
 },{passive:true});
 addEventListener('touchcancel',()=>{swipe=null;},{passive:true});
 addEventListener('touchend',e=>{
  const s=swipe;swipe=null;
  if(!s||!PANEL||s.panel!==navKey26()||s.tab!==PTAB||e.touches.length)return;
  const t=Array.from(e.changedTouches).find(t=>t.identifier===s.id);
  if(!t)return;
  const dx=t.clientX-s.x,dy=t.clientY-s.y;
  if(Math.abs(dx)>80&&Math.abs(dy)<40)tabStep26(dx<0?1:-1);
 },{passive:true});}
addEventListener('pointerdown',e=>{if(!PANEL||document.body.classList.contains('mob')||e.pointerType==='touch')return;if(e.target&&e.target.tagName==='CANVAS'&&!document.getElementById('panel').contains(e.target)){const o=document.getElementById('rcO');if(o&&!o.classList.contains('hide'))return;closePanel();}},true);
/* ---------- menü düğmesi (HUD) + çekmece ---------- */
{const _di=drwItems10;drwItems10=function(){const L=_di.apply(this,arguments).filter(x=>!['Derinlik','Meydan Okumalar','Topluluk'].includes(x[1]));return [['☰','Tüm menü',()=>hubToggle26()]].concat(L);};}
{const st=document.createElement('style');st.textContent=`
#bDp25,#bCh25,#bOn25{display:none!important}
#panel .ph{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px}#pBack26{order:0;padding:4px 12px;font-size:18px;line-height:1}#pTitle{order:1;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0}
#pGold{order:2;margin-left:auto}#pClose{order:3}#panel .ph .cg25{order:4;flex-basis:100%;margin:0}#pTabs{order:5;flex-basis:100%;display:flex;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:thin;gap:4px;padding-bottom:2px;min-width:0}#pTabs.e26{display:none}
#pTabs .tab{flex:0 0 auto}
.hq26{width:100%;box-sizing:border-box;margin:2px 0 10px;padding:10px 12px;font:15px inherit;background:#0c0a08;color:#eadfc8;border:1px solid #6a4a24;border-radius:9px}
.hc26{margin-bottom:12px}.ht26{font:700 12px Cinzel,serif;letter-spacing:.14em;color:#c8b090;text-transform:uppercase;margin:0 0 6px 2px}
.hg26{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:8px}
.hk26{display:grid;grid-template-columns:34px 1fr;grid-template-rows:auto auto;column-gap:8px;text-align:left;padding:9px 10px;border-radius:10px;border:1px solid #4a3622;background:linear-gradient(180deg,#22170e,#140d08);color:#eadfc8;cursor:pointer;min-height:58px}
.hk26:hover,.hk26:focus-visible{border-color:#ff9a4a;background:linear-gradient(180deg,#2e1e10,#180f08)}.hk26 i{grid-row:1/3;font-style:normal;font-size:22px;align-self:center;text-align:center}
.hk26 b{font-size:14px;display:flex;align-items:center;gap:6px}.hk26 small{opacity:.7;font-size:11.5px;line-height:1.25}.hk26.lk{opacity:.55}.hk26 u{text-decoration:none;color:#ffb060}
.hk26 em{font-style:normal;background:#e0582a;color:#fff;border-radius:9px;padding:0 6px;font-size:11px}
.hf26,.kb26{margin-top:10px;font-size:11.5px;opacity:.65;display:flex;flex-wrap:wrap;gap:4px 14px}.kb26{border-top:1px solid #c8b09022;padding-top:6px}.hf26 b,.kb26 b{color:#ffd08a}
.sq26{margin:6px 0 8px}.sq26 input{width:100%;box-sizing:border-box;padding:8px 11px;font:14px inherit;background:#0c0a08;color:#eadfc8;border:1px solid #4a3a28;border-radius:8px}.nf26{display:block;margin-top:6px;opacity:.7}
#pBody.srch26>.sub{display:none!important}#pBody .h26{display:none!important}
.clw.n26{flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 10px}.clw.n26 .lb26{flex:1;min-width:150px}.clw.n26 .bg26{display:flex;gap:4px;flex-wrap:wrap}.clw.n26 .bg26 .btn{width:auto;min-width:64px;padding:5px 12px}.clw.n26>small{flex-basis:100%}
body.mob #panel{inset:0!important;max-width:none;border-radius:0;padding:calc(var(--st) + 6px) calc(var(--sr) + 8px) calc(var(--sb) + 6px) calc(var(--sl) + 8px)}
body.mob #panel .tab,body.mob #panel .btn{min-height:40px}body.mob .hg26{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}`;document.head.appendChild(st);}
