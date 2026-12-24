/* ================= KOLLA HER ŞEY =================
   her pencere/panel/seçim ekranı D-pad + analogla gezilir · ✕ seç · ○ geri/kapat · START basılı tut: Komuta Menüsü (bütün işlevler) */
const OV_IDS=['#cmdO','#kmnew','#rcO','#slotO','#boonO','#deadO','#createO','#startO'];
const OV_SKIP=new Set(['panel','rest457','hud','sabar','padbar','padhint','vcur','tip','xhud','grain','dlg','kmver','sarad','minimap','mm']);
function ovVisible(el){if(!el||el.classList.contains('hide'))return false;const cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)return false;const r=el.getBoundingClientRect();return r.width>40&&r.height>40;}
let OVC={t:0,el:null};
function padOverlay(force=false){const now=performance.now();if(!force&&now-OVC.t<120&&(!OVC.el||OVC.el.isConnected&&!OVC.el.hidden&&!OVC.el.classList.contains('hide')))return OVC.el;OVC.t=now;let found=null;
 for(const id of OV_IDS){const e=$(id);if(e&&ovVisible(e)&&e.querySelector('button,[data-door],[data-sl],[data-bc]')){found=e;break;}}
 if(!found&&!PANEL){const rest=$('#rest457');if(rest?.classList.contains('on'))found=rest;}
 if(!found){const vw=innerWidth*innerHeight;for(const e of document.body.children){if(OV_SKIP.has(e.id)||e.tagName==='CANVAS'||e.tagName==='SCRIPT'||e.classList.contains('hide'))continue;
 const cs=getComputedStyle(e);if(cs.position!=='fixed'&&cs.position!=='absolute'||cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)continue;
 const r=e.getBoundingClientRect();if(!(r.width>40&&r.height>40)||r.width*r.height<vw*.12)continue;if(!e.querySelector('button,[data-door],input,select'))continue;if((+cs.zIndex||0)<15)continue;found=e;}}
 OVC.el=found;return found;}
function navCands(root){const sel='button,a[href],input,select,textarea,[data-node],.ic5[data-i],.ic5[data-eq],[role=button],[tabindex]:not([tabindex="-1"]),[data-door],[data-sl],[data-bc]';const L=new Set(root.querySelectorAll(sel));
 /* tıklanabilir div'ler: data-* + el imleci */for(const e of root.querySelectorAll('[class] [data-k],[data-act],[data-x],[data-id],[data-t],[data-tab],[data-upk],[data-n],[data-c],[data-v]')){if(L.has(e))continue;const cs=getComputedStyle(e);if(cs.cursor==='pointer')L.add(e);}
 return [...L].filter(b=>{if(b.disabled||b.classList.contains('hide'))return false;const r=b.getBoundingClientRect();if(r.width<3||r.height<3)return false;const cs=getComputedStyle(b);return cs.visibility!=='hidden'&&cs.display!=='none'&&cs.pointerEvents!=='none';});}
{const _fo=focusables;focusables=function(){const ov=padOverlay();if(ov)return navCands(ov);if(BOON_OPEN&&$('#boonO')&&!$('#boonO').classList.contains('hide'))return navCands($('#boonO'));if(PANEL){const p=$('#panel');return p?navCands(p):_fo();}return _fo();};}
/* seç: select döner, range artar, checkbox değişir, metin klavye açar, div'lere işaretçi olayı */
{const _pc=padClick;padClick=function(){const b=padClickTarget11();if(!b)return;
 if(b.tagName==='SELECT'){b.selectedIndex=(b.selectedIndex+1)%b.options.length;b.dispatchEvent(new Event('change',{bubbles:true}));b.dispatchEvent(new Event('input',{bubbles:true}));sfx('ui_tab');return;}
 if(b.tagName==='INPUT'&&b.type==='range'){const mn=+b.min||0,mx=+b.max||100,st=+b.step||((mx-mn)/10);let v=+b.value+st;if(v>mx+1e-9)v=mn;b.value=v;b.dispatchEvent(new Event('input',{bubbles:true}));b.dispatchEvent(new Event('change',{bubbles:true}));sfx('ui_tab');return;}
 if(b.tagName==='INPUT'&&(b.type==='text'||b.type==='search'||b.type==='number'||!b.type)||b.tagName==='TEXTAREA'){b.focus();return;}
 if(b.tagName!=='BUTTON'&&b.tagName!=='A'&&b.tagName!=='INPUT'&&b.dataset.node==null){const r=b.getBoundingClientRect(),o={bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,pointerType:'mouse',pointerId:1,isPrimary:true,button:0,buttons:1};b.dispatchEvent(new PointerEvent('pointerdown',o));b.dispatchEvent(new PointerEvent('pointerup',Object.assign({},o,{buttons:0})));}
 _pc();OVC.t=0;};}
/* geri: kapat düğmesi → yoksa bilinen kapatma */
function padBack(){const ov=padOverlay();if(!ov)return;sfx('ui_close');
 if(ov.id==='rest457'){if(PANEL)closePanel();else DIN457.rise(false);OVC={t:0,el:null};if(PFE){PFE.classList.remove('pfoc');PFE=null;}return;}
 const btns=[...ov.querySelectorAll('button,[data-sl="x"]')];const cl=btns.find(b=>/^(✕|×|x|kapat|geri|iptal|vazgeç|tamam|mahzene in|devam)$/i.test((b.textContent||'').trim())||b.matches('.x,.close,.cls,[data-close],[data-sl="x"],#kmnewok,[aria-label="Kapat"]'));
 if(ov.id==='rcO'){if(ov.querySelector('[data-door]')){msg('Bir kapı seç (✕)');return;}modalClose();BOON_OPEN=false;}
 else if(ov.id==='boonO'||ov.id==='deadO'||ov.id==='createO'||ov.id==='startO'){if(ov.id==='createO'&&typeof backToTitle==='function')backToTitle();return;}
 else if(cl)cl.click();else{ov.classList.add('hide');if(ov.id==='cmdO')ov.remove();}
 OVC.t=0;if(PFE){PFE.classList.remove('pfoc');PFE=null;}}
/* START: kısa bas = envanter, basılı tut = Komuta Menüsü */
const PST={h:0,done:0};
function padStart(held){const now=performance.now();if(held){if(!PST.h)PST.h=now;if(!PST.done&&now-PST.h>450){PST.done=1;cmdMenu();rumble(.4,.3,80);}}else if(PST.h){if(!PST.done)togglePanel('inv');PST.h=0;PST.done=0;}}
const CMDS=[['☰','Menü çekmecesi','SHARE',()=>drwPadOpen32()],['◫','Envanter','',()=>togglePanel('inv')],['✦','Beceriler','',()=>togglePanel('skills')],['⌘','Pasif Ağaç','SELECT',()=>togglePanel('pas')],['✺','Süper Halka','D-pad ◀',()=>saRing()],
 ['♜','Kasabaya Dön','D-pad ▼',()=>townPortal()],['♞','Binek','D-pad ▶',()=>{if(P.mount)toggleMount();else msg('Önce ahırdan binek al');}],['⚗','İksir 1','L1',()=>flask(0)],['⚗','İksir 2','L2',()=>flask(1)],
 ['⇪','Akıllı Kuşan','',()=>smartEquip()],['¤','Gereksizi Sat','',()=>sellJunk()],['⊃','Hepsini Topla','',()=>pickAll()],['⌗','Ganimet Etiketi','L3',()=>{SET.filt=SET.filt?0:2;msg(SET.filt?'Etiketler: Nadir+':'Etiketler: hepsi');}],
 ['⌘','Sanal İmleç','L3 3sn',()=>vcToggle()],['⎙','Kaydet','',()=>{save();msg('Kaydedildi');}],['▣','Yedekle / Aktar','',()=>openBackup()],['▥','İstatistik','',()=>openStats()]];
function cmdMenu(){if(MODE!=='play'){return;}let o=$('#cmdO');if(o){o.remove();return;}o=document.createElement('div');o.id='cmdO';
 /* HUD'daki bütün düğmeleri de topla */const extra=[];const seen=new Set(CMDS.map(c=>c[1]));for(const b of $$('#hud button,body > button,.dia,#side button')){const r=b.getBoundingClientRect();if(r.width<4)continue;const lab=(b.getAttribute('aria-label')||b.title||b.textContent||'').trim().slice(0,22);if(!lab||seen.has(lab))continue;seen.add(lab);extra.push(['•',lab,'',()=>b.click()]);}
 const all=CMDS.concat(extra);o.innerHTML=`<div class="cw"><div class="ch">KOMUTA MENÜSÜ <small>✕ seç · ○ kapat</small></div><div class="cg">${all.map((c,i)=>`<button data-cmd="${i}"><i>${c[0]}</i><b>${esc(c[1])}</b>${c[2]?`<small>${c[2]}</small>`:''}</button>`).join('')}</div></div>`;
 document.body.appendChild(o);o.addEventListener('click',e=>{const b=e.target.closest('[data-cmd]');if(b){o.remove();OVC.t=0;try{all[+b.dataset.cmd][3]();}catch(x){console.warn(x);}}else if(e.target===o){o.remove();}});OVC.t=0;}
/* ekran altı ipucu çubuğu: o an hangi tuş ne yapar */
let PH=null,PHs='',PHstate31=-1;
function padHintDisplay31(v){if(PH&&PH.style.display!==v)PH.style.display=v;}
setInterval(()=>{if(!PAD.active){padHintDisplay31('none');return;}if(!PH){PH=document.createElement('div');PH.id='padhint';document.body.appendChild(PH);}
 const ov=padOverlay(),menu=!!(ov||PANEL||BOON_OPEN||MODE!=='play'||(P&&P.dead));
 const state=menu?(1|(ov||PANEL?2:0)|(PANEL?4:0)|(PANEL==='inv'?8:0)):(typeof SAR!=='undefined'&&SAR?16:0);
 if(state!==PHstate31){PHstate31=state;let t='';
  if(menu)t=`<span><b>✛</b>Gez</span><span><b>✕</b>Seç</span><span><b>○</b>${ov||PANEL?'Geri':'—'}</span>${PANEL?'<span><b>L1 R1</b>Sekme</span><span><b>L2 R2</b>Panel</span>':''}${PANEL==='inv'?'<span><b>□</b>Kuşan</span><span><b>△</b>Sat</span>':''}`;
  else if(state===16)t='<span><b>✕ ○ □ △ R1</b>Hareket seç</span><span><b>◀</b>Kapat</span>';
  if(t!==PHs){PHs=t;PH.innerHTML=t;}
 }
 padHintDisplay31(state?'flex':'none');},150);
/* yedekleme ve istatistik pencereleri (kolla da kullanılır) */
// The old backup code format remains standard Base64 of UTF-8 JSON.
function backupEncode31(s){
 if(typeof TextEncoder==='function'&&typeof Uint8Array!=='undefined'&&typeof Uint8Array.prototype.toBase64==='function'&&typeof s.isWellFormed==='function'&&s.isWellFormed())return new TextEncoder().encode(s).toBase64();
 return btoa(unescape(encodeURIComponent(s)));
}
function backupDecode31(s){
 // Fatal UTF-8 and preserved BOM match decodeURIComponent's old rejection
 // semantics, including JSON.parse rejecting a leading BOM on import.
 if(typeof TextDecoder==='function'&&typeof Uint8Array!=='undefined'&&typeof Uint8Array.fromBase64==='function')return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.fromBase64(s));
 return decodeURIComponent(escape(atob(s)));
}
function backupDownload31(value){
 let url=null,scheduled=false;
 try{const a=document.createElement('a');url=URL.createObjectURL(new Blob([value],{type:'text/plain'}));a.href=url;a.download='kul-mahzeni-yedek-'+new Date().toISOString().slice(0,10)+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);scheduled=true;}
 catch(e){msg(T16('Dosya indirilemedi · kodu kopyalayabilirsin','Download failed · you can copy the code'));}
 finally{if(url!==null&&!scheduled)try{URL.revokeObjectURL(url);}catch{}}
}
function openBackup(){let code='';try{code=backupEncode31(JSON.stringify(slotDump()));}catch(e){code='';}
 modal(`<div class="rcw xbk"><small>KAYIT GÜVENLİĞİ</small><h3>Yedekle / Aktar</h3><span>Kodu kopyala, notlarına yapıştır. Başka cihazda ya da tarayıcı temizlenince geri yükle.</span><textarea id="bkT" rows="5">${code}</textarea><div class="xbkb"><button class="btn" data-bk="c">Kopyala</button><button class="btn" data-bk="f">Dosya indir</button><button class="btn pri" data-bk="i">Koddan yükle</button><button class="btn" data-bk="x">Kapat</button></div><em>Otomatik yedek: ${autoBkInfo()}</em></div>`,o=>{
  o.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{const k=b.dataset.bk,T=o.querySelector('#bkT');
   if(k==='c'){T.select();try{const p=navigator.clipboard.writeText(T.value);if(p&&p.catch)p.catch(()=>{try{document.execCommand('copy');}catch(x){}});}catch(e){document.execCommand('copy');}msg('Kopyalandı');}
   if(k==='f')backupDownload31(T.value);
   if(k==='i'){try{const d=JSON.parse(backupDecode31(T.value.trim()));if(!d||typeof d!=='object'||!d.v)throw 0;slotRestore(d);msg('Yedek yüklendi · yeniden başlatılıyor');setTimeout(()=>location.reload(),900);}catch(e){msg('Kod geçersiz');sfx('ui_err');}}
   if(k==='x')modalClose();});});}
function slotDump(){const o={v:1,t:Date.now(),k:{}},add=k=>{if(/^km|kul|mahzen/i.test(k)&&!/^km_bk/.test(k))o.k[k]=localStorage.getItem(k);};
 // The protected Storage facade resolves a physical scope on each key/length
 // read. One fresh ordered key snapshot removes the quadratic backup scan.
 if(typeof window.__kmScopedStorageKeys145==='function'){for(const k of window.__kmScopedStorageKeys145())add(k);}
 else for(let i=0;i<localStorage.length;i++)add(localStorage.key(i));return o;
}
function slotRestore(d){for(const k in d.k)try{localStorage.setItem(k,d.k[k]);}catch(e){}}
function autoBkInfo(){try{const t=+localStorage.getItem('km_bk_t');return t?new Date(t).toLocaleString('tr-TR'):'henüz yok';}catch(e){return'—';}}
/* her 5 dk otomatik yedek (son 3) */
setInterval(()=>{if(MODE!=='play')return;try{const d=JSON.stringify(slotDump());const n=((+localStorage.getItem('km_bk_n')||0)+1)%3;localStorage.setItem('km_bk_'+n,d);localStorage.setItem('km_bk_n',n);localStorage.setItem('km_bk_t',Date.now());}catch(e){}},300000);
PERSIST.push('tel');
function openStats(){const T=P.tel||{},S=P.stt||{};const rows=Object.entries(T.deaths||{}).sort((a,b)=>b[1]-a[1]).slice(0,6);
 const cell=(v,l)=>`<div class="sc"><b>${v}</b><small>${l}</small></div>`;
 modal(`<div class="rcw xst"><small>İSTATİSTİK</small><h3>${esc(P.name||'')}</h3><div class="sg">${cell(fmtN(P.kills||S.kills||T.kills||0),'öldürme')+cell(fmtN(S.elites||0),'elit')+cell(fmtN(S.bosses||0),'patron')+cell(T.dn||0,'ölüm')+cell(fmtN(Math.round(T.maxHit||0)),'en büyük vuruş')+cell(fmtN(S.floors||0),'inilen kat')+cell(fmtN(S.chests||0),'sandık')+cell(Math.round((T.play||0)/60)+' dk','oyun süresi (yeni)')}</div>
 <h4>En çok öldüğün yerler</h4>${rows.length?rows.map(([k,v])=>`<p>${esc(k)} · <b>${v}</b></p>`).join(''):'<p>Henüz kayıtlı ölüm yok</p>'}<button class="btn pri" data-stx="1">Kapat</button></div>`,o=>{o.querySelector('[data-stx]').onclick=()=>modalClose();});}
XTICK.push(dt=>{P.tel=P.tel||{};P.tel.play=(P.tel.play||0)+dt;});
{const _kt9=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_kt9(e,s,i);if(e&&!w){P.tel=P.tel||{};P.tel.kills=(P.tel.kills||0)+1;}};}
{const _pd9=playerDie;playerDie=function(){const was=P.dead;_pd9();if(!was&&P.dead){P.tel=P.tel||{};P.tel.dn=(P.tel.dn||0)+1;const k=Z?(Z.name||Z.kind):'?';P.tel.deaths=P.tel.deaths||{};P.tel.deaths[k]=(P.tel.deaths[k]||0)+1;}};}
{const _dh8=dealHit;dealHit=function(e,s,m,o){const h=e&&e.hp;const r=_dh8(e,s,m,o);if(e&&h!=null){const d=h-Math.max(0,e.hp);if(d>0&&d<1e12){P.tel=P.tel||{};if(d>(P.tel.maxHit||0))P.tel.maxHit=d;}}return r;};}
window.__pn={padOverlay,focusables:()=>focusables(),cmdMenu,openBackup,openStats};
