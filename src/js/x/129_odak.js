/* ===== 129 · Odak gezgini: her pencere klavye (ok/Tab/Enter/Space/Esc) ve kumandayla gezilir; diyalogda saldırı tuşu atlatmaz (A/Enter/Space ileri, B/Esc atla) ===== */
const OG129={dev:'',mask:0,mg:{axes:[0,0,0,0],buttons:[],connected:true}};
for(let i=0;i<18;i++)OG129.mg.buttons.push({pressed:false,touched:false,value:0});
function tch129(){const b=document.body.classList;return b.contains('mob')||b.contains('tch68')||!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches);}
function dev129(){if(OG129.dev)return OG129.dev;return PAD.active?'pad':(tch129()?'ptr':'kb');}
function gez129(on){const c=document.body.classList;if(on!==c.contains('km-gez'))c.toggle('km-gez',on);}
function ctx129(){const ov=typeof padOverlay==='function'?padOverlay():null;if(ov)return ov;
 if(PANEL){const p=$('#panel');if(p&&ovVisible(p))return p;}
 if(typeof BOON_OPEN!=='undefined'&&BOON_OPEN){const b=$('#boonO');if(b&&!b.classList.contains('hide'))return b;}
 const m=[...document.querySelectorAll('.modal')].filter(ovVisible).pop();return m||null;}
function dlgCtx129(){return typeof DLG!=='undefined'&&DLG.on&&MODE==='play'&&!PANEL&&!P.dead&&!(typeof BOON_OPEN!=='undefined'&&BOON_OPEN)&&!ctx129();}
/* uzamsal gezinme: yöndeki en yakın öğe */
function gezDir129(root,dx,dy){const L=navCands(root);if(!L.length)return;const ae=document.activeElement;const cur=L.includes(ae)?ae:(PFE&&L.includes(PFE)?PFE:null);
 if(!cur){padMark(L[0]);return;}
 const r0=cur.getBoundingClientRect(),cx=r0.left+r0.width/2,cy=r0.top+r0.height/2;let best=null,bs=1e9;
 for(const b of L){if(b===cur)continue;const r=b.getBoundingClientRect(),x=r.left+r.width/2-cx,y=r.top+r.height/2-cy;const al=x*dx+y*dy;if(al<4)continue;const s=al+Math.abs(x*dy-y*dx)*2.2;if(s<bs){bs=s;best=b;}}
 if(best)padMark(best);}
function gezSeq129(root,d){const L=navCands(root);if(!L.length)return;const ae=document.activeElement;let i=L.indexOf(L.includes(ae)?ae:PFE);i=i<0?(d>0?0:L.length-1):(i+d+L.length)%L.length;padMark(L[i]);}
function gezSonra129(root,rect){setTimeout(()=>{const c=ctx129();if(!c)return;const ae=document.activeElement;if(ae&&ae!==document.body&&c.contains(ae)&&document.body.contains(ae))return;
 const L=navCands(c);if(!L.length)return;let best=L[0],bd=1e9;for(const x of L){const q=x.getBoundingClientRect(),d=Math.hypot(q.left-rect.left,q.top-rect.top);if(d<bd){bd=d;best=x;}}padMark(best);},70);}
/* padMark: gerçek DOM odağı da taşınır (klavye Enter/Space doğal çalışır); kumanda kullanıldığında halka görünür */
{const _pm=padMark;padMark=function(b){const r=_pm.apply(this,arguments);gez129(true);if(b&&b!==document.activeElement&&!(b.tagName==='INPUT'&&b.type!=='checkbox'&&b.type!=='range'||b.tagName==='TEXTAREA'))try{b.focus({preventScroll:true});}catch(e){}return r;};}
/* ---- diyalog: atla + ipucu ---- */
function skip129(){if(!DLG.on)return;DLG.q.length=0;DLG.t=0;dlgNext();sfx('ui_close');}
function ipucu129(){const el=$('#dlg');if(!el||!DLG.on)return;let h=el.querySelector('.og129');const d=dev129();
 const html=d==='pad'?`<kbd>A</kbd>${T16('İleri','Next')}<kbd>B</kbd>${T16('Atla','Skip')}`:d==='kb'?`<kbd>Enter</kbd>${T16('İleri','Next')}<kbd>Esc</kbd>${T16('Atla','Skip')}`:`<button type="button" class="og129s">${T16('Atla','Skip')}</button>`;
 if(!h){h=document.createElement('div');h.className='og129';el.appendChild(h);}
 if(h.dataset.d!==d){h.dataset.d=d;h.innerHTML=html;const b=h.querySelector('button');if(b)b.onclick=e=>{e.stopPropagation();skip129();};}}
{const _dn=dlgNext;dlgNext=function(){const was=DLG.on;const r=_dn.apply(this,arguments);if(DLG.on){if(!was){for(let i=0;i<5;i++)INP.hold[i]=false;INP.mDown=false;}ipucu129();}return r;};}
function dev129set(d){if(OG129.dev===d)return;OG129.dev=d;if(typeof DLG!=='undefined'&&DLG.on)ipucu129();}
/* klavye */
addEventListener('keydown',e=>{if(!e.__kb12&&(!tch129()||e.isTrusted&&e.key!=='Unidentified'&&!/^(INPUT|TEXTAREA)$/.test((e.target&&e.target.tagName)||'')))dev129set('kb');
 const t=e.target,tg=t&&t.tagName||'',c=e.code;const txt=tg==='TEXTAREA'||(tg==='INPUT'&&!/^(checkbox|radio|range|button|submit)$/.test(t.type));
 const root=ctx129();
 if(!root){if(!(typeof DLG!=='undefined'&&DLG.on)||MODE!=='play'||txt)return;
  if(typeof IN27!=='undefined'&&IN27.on)return;
  if(c==='Enter'||c==='NumpadEnter'||c==='Space'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dlgNext();return;}
  if(c==='Escape'){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)skip129();return;}
  if(/^Digit[1-9]$/.test(c))e.stopImmediatePropagation();return;}
 if(c==='Escape'){if(txt)t.blur();return;}
 const k=e.key;const ar={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];
 if(txt){if(k==='Tab'){e.preventDefault();e.stopImmediatePropagation();gezSeq129(root,e.shiftKey?-1:1);}else if(ar&&tg==='INPUT'&&ar[1]){e.preventDefault();e.stopImmediatePropagation();gezDir129(root,0,ar[1]);}return;}
 if(ar){if(tg==='SELECT'&&ar[1]||tg==='INPUT'&&t.type==='range'&&ar[0]){e.stopImmediatePropagation();return;}e.preventDefault();e.stopImmediatePropagation();gez129(true);gezDir129(root,ar[0],ar[1]);return;}
 if(k==='Tab'){e.preventDefault();e.stopImmediatePropagation();gez129(true);gezSeq129(root,e.shiftKey?-1:1);return;}
 if(c==='Enter'||c==='NumpadEnter'||c==='Space'){e.stopImmediatePropagation();gez129(true);
  const L=navCands(root),ae=document.activeElement;const cur=L.includes(ae)?ae:(PFE&&L.includes(PFE)?PFE:null);
  if(!cur){e.preventDefault();if(L.length)padMark(L[0]);return;}
  if(/^(BUTTON|A|SELECT|INPUT)$/.test(cur.tagName)&&cur===ae){if(!e.repeat)gezSonra129(root,cur.getBoundingClientRect());return;}
  e.preventDefault();if(e.repeat)return;PFE=cur;const rc=cur.getBoundingClientRect();padClick();gezSonra129(root,rc);return;}
},true);
/* Esc: başka işleyici kapatmadıysa bağlamı kapat (B ile aynı) */
addEventListener('keydown',e=>{if(e.code!=='Escape'||e.defaultPrevented)return;const root=ctx129();if(!root)return;
 if(root.id==='panel'&&PANEL)closePanel();else if(root.classList.contains('modal')||root.querySelector('.modal'))modalClose();else if(typeof padBack==='function')padBack();});
/* fare/dokunma: halka gizlenir; diyalogda dünyaya fare tıkı saldırı olmaz */
addEventListener('pointerdown',e=>{gez129(false);dev129set(e.pointerType==='mouse'?'kb':'ptr');
 if(typeof DLG!=='undefined'&&DLG.on&&e.pointerType==='mouse'&&e.target&&e.target.id==='touch'&&!ctx129())e.stopImmediatePropagation();},true);
/* kumanda: diyalogda A ileri, B atla; saldırı/takla/iksir düğmeleri maskelenir (padGet kare başına yeniden doldurulan tek nesne) */
const PG129=padGet;
{const _pg=PG129;padGet=function(){const g=_pg.apply(this,arguments);if(!g||!OG129.mask)return g;const m=OG129.mg;for(let i=0;i<4;i++)m.axes[i]=g.axes[i]||0;
  for(let i=0;i<18;i++){const o=m.buttons[i],s=g.buttons[i],keep=i===8||i===9||i===10;const p=keep&&s&&(s.pressed||s.value>.5);o.pressed=!!p;o.value=p?1:0;}return m;};}
{const _up=updatePad;updatePad=function(dt){
  if(!dlgCtx129()){OG129.mask=0;_up.apply(this,arguments);if(INP.pad)OG129.dev==='pad'||dev129set('pad');return;}
  const g=PG129();if(!g){_up.apply(this,arguments);return;}
  const B=i=>{const b=g.buttons[i];return!!b&&(b.pressed||b.value>.5);},down=i=>B(i)&&!PAD.prev[i];
  if(down(0)||down(1)||down(2)||down(3))dev129set('pad');
  const a=down(0),b=down(1);
  OG129.mask=1;try{_up.apply(this,arguments);}finally{OG129.mask=0;}
  for(let i=0;i<5;i++)INP.hold[i]=false;PAD.cross=false;
  PAD.prev=g.buttons.map(x=>x&&(x.pressed||x.value>.5));
  if(a)dlgNext();else if(b)skip129();};}
