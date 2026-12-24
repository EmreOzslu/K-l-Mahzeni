/* ===== 131 · Odak gezgini: her pencere klavye (ok/Tab/Enter/Space/Esc) ve kumandayla gezilir; diyalogda saldırı tuşu atlatmaz (A/Enter/Space ileri, B/Esc atla) ===== */
const OG131={dev:'',mask:0,mg:{axes:[0,0,0,0],buttons:[],connected:true}};
for(let i=0;i<18;i++)OG131.mg.buttons.push({pressed:false,touched:false,value:0});
function tch131(){const b=document.body.classList;return b.contains('mob')||b.contains('tch68')||!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);}
function dev131(){if(OG131.dev)return OG131.dev;return PAD.active?'pad':(tch131()?'ptr':'kb');}
function gez131(on){const c=document.body.classList;if(on!==c.contains('km-gez'))c.toggle('km-gez',on);}
function ctx131(){const ov=typeof padOverlay==='function'?padOverlay():null;if(ov)return ov;
 if(PANEL){const p=$('#panel');if(p&&ovVisible(p))return p;}
 if(typeof BOON_OPEN!=='undefined'&&BOON_OPEN){const b=$('#boonO');if(b&&!b.classList.contains('hide'))return b;}
 // Last visible modal wins; stop once it is found, without allocating two arrays.
 const m=document.querySelectorAll('.modal');for(let i=m.length-1;i>=0;i--)if(ovVisible(m[i]))return m[i];return null;}
function dlgCtx131(){return typeof DLG!=='undefined'&&DLG.on&&!dlgPassive146()&&MODE==='play'&&!PANEL&&!P.dead&&!(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)&&!ctx131();}
/* uzamsal gezinme: yöndeki en yakın öğe */
function gezDir131(root,dx,dy){const L=navCands(root);if(!L.length)return;const ae=document.activeElement;const cur=L.includes(ae)?ae:(PFE&&L.includes(PFE)?PFE:null);
 if(!cur){padMark(L[0]);return;}
 const r0=cur.getBoundingClientRect(),cx=r0.left+r0.width/2,cy=r0.top+r0.height/2;let best=null,bs=1e9;
 for(const b of L){if(b===cur)continue;const r=b.getBoundingClientRect(),x=r.left+r.width/2-cx,y=r.top+r.height/2-cy;const al=x*dx+y*dy;if(al<4)continue;const s=al+Math.abs(x*dy-y*dx)*2.2;if(s<bs){bs=s;best=b;}}
 if(best)padMark(best);}
function gezSeq131(root,d){const L=navCands(root);if(!L.length)return;const ae=document.activeElement;let i=L.indexOf(L.includes(ae)?ae:PFE);i=i<0?(d>0?0:L.length-1):(i+d+L.length)%L.length;padMark(L[i]);}
function gezSonra131(root,rect){setTimeout(()=>{const c=ctx131();if(!c)return;const ae=document.activeElement;if(ae&&ae!==document.body&&c.contains(ae)&&document.body.contains(ae))return;
 const L=navCands(c);if(!L.length)return;let best=L[0],bd=1e9;for(const x of L){const q=x.getBoundingClientRect(),dx=q.left-rect.left,dy=q.top-rect.top;if(Math.abs(dx)>=bd||Math.abs(dy)>=bd)continue;const d=Math.hypot(dx,dy);if(d<bd){bd=d;best=x;}}padMark(best);},70);}
/* padMark: gerçek DOM odağı da taşınır (klavye Enter/Space doğal çalışır); kumanda kullanıldığında halka görünür */
{const _pm=padMark;padMark=function(b){const r=_pm.apply(this,arguments);gez131(true);if(b&&b!==document.activeElement&&!(b.tagName==='INPUT'&&b.type!=='checkbox'&&b.type!=='range'||b.tagName==='TEXTAREA'))try{b.focus({preventScroll:true});}catch(e){}return r;};}
/* ---- diyalog: atla + ipucu ---- */
function skip131(quiet=false){
 if(!DLG.on)return;
 const el=$('#dlg'),focus=document.activeElement;
 if(el&&focus&&el.contains(focus))focus.blur();
 DLG.q.length=0;DLG.t=0;dlgNext();
 if(!quiet)sfx('ui_close');
}
function ipucu131(){const el=$('#dlg');if(!el||!DLG.on)return;let h=el.querySelector('.og131');const d=dev131();
 const passive=dlgPassive146();
 if(!h){h=document.createElement('div');h.className='og131';el.appendChild(h);}
 const key=passive?'ambient':d;if(h.dataset.d===key)return;
 const html=passive?'<button type="button" class="d146-dlg-x" aria-label="'+T16('Diyaloğu kapat','Close dialogue')+'" title="'+T16('Diyaloğu kapat','Close dialogue')+'">×</button>':d==='pad'?`<kbd>A</kbd>${T16('İleri','Next')}<kbd>B</kbd>${T16('Atla','Skip')}`:d==='kb'?`<kbd>Enter</kbd>${T16('İleri','Next')}<kbd>Esc</kbd>${T16('Atla','Skip')}`:`<button type="button" class="og131s">${T16('Atla','Skip')}</button>`;
 h.dataset.d=key;h.innerHTML=html;const b=h.querySelector('button');if(b){b.onpointerdown=e=>e.stopPropagation();b.onclick=e=>{e.stopPropagation();skip131();};}}
{const _dn=dlgNext;dlgNext=function(){const was=DLG.on;const r=_dn.apply(this,arguments);if(DLG.on){if(!was&&!dlgPassive146()){for(let i=0;i<5;i++)INP.hold[i]=false;INP.mDown=false;}ipucu131();}return r;};}
function dev131set(d){if(OG131.dev===d)return;OG131.dev=d;if(typeof DLG!=='undefined'&&DLG.on)ipucu131();}
/* klavye */
addEventListener('keydown',e=>{if(!e.__kb12&&(!tch131()||e.isTrusted&&e.key!=='Unidentified'&&!/^(INPUT|TEXTAREA)$/.test((e.target&&e.target.tagName)||'')))dev131set('kb');
 const t=e.target,tg=t&&t.tagName||'',c=e.code;const txt=tg==='TEXTAREA'||(tg==='INPUT'&&!/^(checkbox|radio|range|button|submit)$/.test(t.type));
 const root=ctx131();
 if(!root&&c==='Escape'&&!txt&&MODE==='play'&&!(typeof DLG!=='undefined'&&DLG.on)&&kartGec131()){e.preventDefault();e.stopImmediatePropagation();return;}
 if(!root){if(!(typeof DLG!=='undefined'&&DLG.on)||MODE!=='play'||txt)return;
  if(typeof IN27!=='undefined'&&IN27.on)return;
  if(dlgPassive146()&&c!=='Escape')return;
  if(c==='Enter'||c==='NumpadEnter'||c==='Space'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dlgNext();return;}
  if(c==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)skip131();return;}
  if(/^Digit[1-9]$/.test(c))e.stopImmediatePropagation();return;}
 if(c==='Escape'){if(txt)t.blur();return;}
 const k=e.key;const ar={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];
 if(txt){if(k==='Tab'){e.preventDefault();e.stopImmediatePropagation();gezSeq131(root,e.shiftKey?-1:1);}else if(ar&&tg==='INPUT'&&ar[1]){e.preventDefault();e.stopImmediatePropagation();gezDir131(root,0,ar[1]);}return;}
 if(ar&&ar[0]&&!e.altKey&&PANEL==='set'&&t?.closest?.('#pBody[data-settings537] .tabs15 [data-st]'))return; // scoped category keys
 if(ar){if(tg==='SELECT'&&ar[1]||tg==='INPUT'&&t.type==='range'&&ar[0]){e.stopImmediatePropagation();return;}e.preventDefault();e.stopImmediatePropagation();gez131(true);gezDir131(root,ar[0],ar[1]);return;}
 if(k==='Tab'){e.preventDefault();e.stopImmediatePropagation();gez131(true);gezSeq131(root,e.shiftKey?-1:1);return;}
 if(c==='Enter'||c==='NumpadEnter'||c==='Space'){e.stopImmediatePropagation();gez131(true);
  const L=navCands(root),ae=document.activeElement;const cur=L.includes(ae)?ae:(PFE&&L.includes(PFE)?PFE:null);
  if(!cur){e.preventDefault();if(L.length)padMark(L[0]);return;}
  if(/^(BUTTON|A|SELECT|INPUT)$/.test(cur.tagName)&&cur===ae){if(!e.repeat)gezSonra131(root,cur.getBoundingClientRect());return;}
  e.preventDefault();if(e.repeat)return;PFE=cur;const rc=cur.getBoundingClientRect();padClick();gezSonra131(root,rc);return;}
},true);
/* Esc: başka işleyici kapatmadıysa bağlamı kapat (B ile aynı) */
addEventListener('keydown',e=>{if(e.code!=='Escape'||e.defaultPrevented)return;const root=ctx131();if(!root)return;
 if(root.id==='panel'&&PANEL)closePanel();else if(root.classList.contains('modal')||root.querySelector('.modal'))modalClose();else if(typeof padBack==='function')padBack();});
/* fare/dokunma: halka gizlenir; diyalogda dünyaya fare tıkı saldırı olmaz */
addEventListener('pointerdown',e=>{gez131(false);dev131set(e.pointerType==='mouse'?'kb':'ptr');
 if(typeof DLG!=='undefined'&&DLG.on&&!dlgPassive146()&&e.pointerType==='mouse'&&e.target&&e.target.id==='touch'&&!ctx131())e.stopImmediatePropagation();},true);
/* kumanda: diyalogda A ileri, B atla; saldırı/takla/iksir düğmeleri maskelenir (padGet kare başına yeniden doldurulan tek nesne) */
const PG131=padGet;
{const _pg=PG131;padGet=function(){const g=_pg.apply(this,arguments);if(!g||!OG131.mask)return g;const m=OG131.mg;for(let i=0;i<4;i++)m.axes[i]=g.axes[i]||0;
  for(let i=0;i<18;i++){const o=m.buttons[i],s=g.buttons[i],keep=i===8||i===9||i===10;const p=keep&&s&&(s.pressed||s.value>.5);o.pressed=!!p;o.value=p?1:0;}return m;};}
{const _up=updatePad;updatePad=function(dt){
  if(!dlgCtx131()){OG131.mask=0;_up.apply(this,arguments);if(INP.pad)OG131.dev==='pad'||dev131set('pad');return;}
  const g=PG131();if(!g){_up.apply(this,arguments);return;}
  const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);},down=i=>B(i)&&!PAD.prev[i];
  if(down(0)||down(1)||down(2)||down(3))dev131set('pad');
  const a=down(0),b=down(1);
  OG131.mask=1;try{_up.apply(this,arguments);}finally{OG131.mask=0;}
  for(let i=0;i<5;i++)INP.hold[i]=false;PAD.cross=false;
  PAD.prev=g.buttons.map(x=>x&&(x.pressed||x.value>.5));
  if(a)dlgNext();else if(b)skip131();};}
/* ---- rehber kartları (İlk adımlar #tut25, Hızlı rehber #reh96): zindanda da klavye Esc, kumanda ▲ (yakında etkileşim yoksa), dokunma Geç ---- */
function kart131(){const t=document.getElementById('tut25');if(t&&t.getClientRects().length)return t;const r=document.getElementById('reh96');if(r&&!r.hidden&&!r.classList.contains('q60')&&r.getClientRects().length&&typeof REH96!=='undefined'&&REH96.on)return r;return null;}
// Cheap conservative presence check; no getClientRects in the ordinary frame.
function kartVar131(){if(document.getElementById('tut25'))return true;if(typeof REH96==='undefined'||!REH96.on)return false;
 const r=document.getElementById('reh96');return !!(r&&!r.hidden&&!r.classList.contains('q60'));}
function kartGec131(k=kart131()){if(!k||k.isConnected===false)return false;const b=k.querySelector('[data-tx25],[data-reh96x]');if(!b)return false;b.click();try{sfx('ui_close');}catch(e){}return true;}
function kartIp131(){const k=kart131();if(!k)return;const b=k.querySelector('[data-tx25],[data-reh96x]');if(!b)return;const d=dev131();const t=d==='pad'?'▲':d==='kb'?'Esc':'';let q=k.querySelector('.og131k');if(!t){if(q)q.remove();return;}if(!q){q=document.createElement('kbd');q.className='og131k';b.appendChild(q);}if(q.textContent!==t)q.textContent=t;}
/* kart kendi bloğunda çizilir (sarmalanamaz): 0,4 sn'de bir denetle, yalnız eksikse yaz */
/* KM-PC-AKICI: getClientRects kare içinde zorunlu yerleşim yaptırıyordu (~4 ms, 0,4 sn'de bir takılma); boş zamanda (çizimden sonra, yerleşim temizken) bakılır */
{let t=0,q=null,bg=!!document.hidden;
 const cancel=()=>{const j=q;q=null;if(!j)return;if(j.idle){if(typeof cancelIdleCallback==='function')cancelIdleCallback(j.id);}else clearTimeout(j.id);};
 const park=()=>{bg=true;cancel();},resume=()=>{bg=!!document.hidden;if(bg)cancel();};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)park();else resume();});
 addEventListener('pagehide',park);addEventListener('pageshow',resume);
 XTICK.push(()=>{if(q||bg)return;const n=performance.now();if(n-t<400)return;t=n;if(!kartVar131())return;
  const j={idle:typeof requestIdleCallback==='function',id:0};q=j;
  const run=()=>{if(q!==j)return;q=null;if(!bg&&!document.hidden)kartIp131();};
  if(j.idle){try{j.id=requestIdleCallback(run,{timeout:250});return;}catch(e){j.idle=false;}}
  j.id=setTimeout(run,0);});}
{const _ds=dev131set;dev131set=function(d){const was=OG131.dev;const r=_ds.apply(this,arguments);if(was!==OG131.dev)kartIp131();return r;};}
{const _up=updatePad;updatePad=function(dt){if(MODE==='play'&&!PANEL&&kartVar131()&&!dlgCtx131()){const g=PG131();const k=g&&g.buttons[12];const dn=!!k&&(k.pressed||k.value>.5)&&!PAD.prev[12];
 if(dn){const card=kart131();if(card&&!(typeof nearestInter==='function'&&nearestInter())){kartGec131(card);PAD.prev[12]=true;}}}return _up.apply(this,arguments);};}
