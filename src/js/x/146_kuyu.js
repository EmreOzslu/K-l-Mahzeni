/* ===== x146 · Sağ Kenar İkon Etkileşim Düğmesi (#ctx) & Mahzen Savaş-Kesmez İnce Paneller =====
   1) #ctx altta yazı yerine sağ kenarda, HUD ile asla üst üste binmeyen karanlık-pirinç ikon düğmesi olarak açılır.
   2) Mahzene girildiğinde (body.dun60) kapı seçimi, diyalog ve bildirimler savaşı kesmez; çok ince üst şerit olur. */
const KUY146={
 lastKey:'',shown:false,doorT:0,doorEl:null,doorPick:null,
 obs:['mmw','bSet','kmver','info','lootlog','ntm10','fcard5','rpb10','xact','s0','s1','s2','s3','s4','sR','sT','f0','f1','hgm','bInv','bSk','bPas','slots']
};

/* ---------- 1) Sağ kenar ikon #ctx (saf satır içi SVG, emoji yok) ---------- */
const SVG146={
 well:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h14M7 4v15M17 4v15M12 4v11"/><rect x="8.5" y="10" width="7" height="7" rx="1"/><path d="M5 19h14"/></svg>',
 smith:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10h14l4-2v4l-4 2H8l-5-2z"/><path d="M9 14v5M15 14v5M6 19h12"/></svg>',
 alch:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.7 3h10.6A2 2 0 0 0 19 17l-5-9V3"/><path d="M7.5 14.5h9"/></svg>',
 rune:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 20 12 12 21 4 12"/><circle cx="12" cy="12" r="2.6"/></svg>',
 shop:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v16M5 8h14M7 19h10"/><path d="M5 8l-2 5h4l-2-5zM19 8l-2 5h4l-2-5z"/></svg>',
 mount:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v6c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6l7-3z"/><path d="M12 8v7M9 11.5h6"/></svg>',
 chest:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="12" rx="1.5"/><path d="M3 12h18M10 12v3h4v-3"/></svg>',
 board:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M8.5 9h7M8.5 13h7M8.5 16.5h4.5"/></svg>',
 talk:'<svg class="ic146" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M8.5 11.5h7"/></svg>'
};

function iconKey146(it){
 if(!it)return'talk';
 const k=String(it.kind||''),l=String(it.label||'').toLocaleLowerCase('tr');
 if(k==='wp'||k==='xs_kuyu'||k==='portal'||k==='exit'||k==='bossexit'||k==='back'||k==='town')return'well';
 if(k==='smith'||k==='xs_forge'||k==='xs_ench')return'smith';
 if(k==='alch')return'alch';
 if(k==='occ'||k==='xs_rune'||k==='xs_atlas'||k==='xs_tree'||k==='xs_mirror'||k==='xs_uber12'||k==='tier'||k==='device'||k==='shrine'||k==='breach')return'rune';
 if(k==='gam'||k==='xs_wheel'||k==='xs_ward'||k==='xs_town')return'shop';
 if(k==='stab'||k==='xs_train'||k==='xs_train10'||k==='xs_clan')return'mount';
 if(k==='stash'||k==='chest'||k==='cchest'||k==='gchest'||k==='xs_filt')return'chest';
 if(k==='xs_tav'||k==='xs_board'||k==='xs_seas')return'board';
 if(k==='npc3'||k==='selvi')return l.includes('ışınlan')?'rune':'talk';
 if(l.includes('kuyu')||l.includes('kafes')||l.includes('portal'))return'well';
 if(l.includes('demir')||l.includes('örs')||l.includes('efsun'))return'smith';
 if(l.includes('simya')||l.includes('iksir'))return'alch';
 if(l.includes('mühür')||l.includes('rün')||l.includes('sunak')||l.includes('ışınlan'))return'rune';
 if(l.includes('çarşı')||l.includes('kumar')||l.includes('çark'))return'shop';
 if(l.includes('talim')||l.includes('binek')||l.includes('ahır'))return'mount';
 if(l.includes('sandık')||l.includes('depo'))return'chest';
 if(l.includes('pano')||l.includes('görev'))return'board';
 return'talk';
}

/* HUD16 çakışma çözücüsünden ctx'i ayır (sağ kenar çözücüsü 146 tarafından yönetilir) */
try{
 if(typeof HUD16!=='undefined'&&Array.isArray(HUD16.R)){
  for(let i=HUD16.R.length-1;i>=0;i--)if(HUD16.R[i][0]==='ctx')HUD16.R.splice(i,1);
 }
}catch(e){}

function visRect146(id,W,H){
 const e=document.getElementById(id);if(!e)return null;
 const s=getComputedStyle(e);
 if(s.display==='none'||s.visibility==='hidden'||parseFloat(s.opacity)<.08)return null;
 const r=e.getBoundingClientRect();
 if(r.width<4||r.height<4)return null;
 if(r.width>W*.55&&r.height>H*.55)return null;
 return r;
}

function placeCtx146(){
 const el=document.getElementById('ctx');
 if(!el||el.style.display==='none')return;
 const W=innerWidth,H=innerHeight,mob=document.body.classList.contains('mob');
 const sz=mob?48:50,pad=8;
 const cs=getComputedStyle(document.documentElement);
 const sr=parseFloat(cs.getPropertyValue('--sr'))||0;
 const st=parseFloat(cs.getPropertyValue('--st'))||0;
 const sb=parseFloat(cs.getPropertyValue('--sb'))||0;
 const rects=[];
 for(let i=0;i<KUY146.obs.length;i++){
  const id=KUY146.obs[i];if(W>H&&document.body.classList.contains('hud-mob')&&(id==='slots'||id==='hgm'))continue;
  const r=visRect146(id,W,H);
  if(r)rects.push(r);
 }
 // Telefon: referans merkezi (71,8%, 69,6%) → sağ +8 / yukarı +5 ekran puanı.
 // Küçük ekran veya özel tuş düzeninde önce güvenli dokunma mesafesini koru.
 if(W>H&&document.body.classList.contains('hud-mob')){
  for(const id of ['s0','s1','s2','s3','s4','sR','sT','f0','f1','oH','oM','mmw','drwb10']){
   const r=visRect146(id,W,H);if(r)rects.push(r);
  }
  const L=Math.max(8,parseFloat(cs.getPropertyValue('--sl'))||0), R=W-sr-sz-8;
  const U=Math.max(8,st), B=H-sb-sz-8;
  const x0=W*.798-sz/2,y0=H*.646-sz/2;
  for(let k=0;k<=Math.ceil(Math.max(W,H)/6);k++){
   for(let i=0;i<=k;i++)for(const sign of (i?[1,-1]:[1]))for(const sy of(k===i?[-1]:[-1,1])){
   const x=Math.round(Math.min(R,Math.max(L,x0+sign*i*6)));
   const y=Math.round(Math.min(B,Math.max(U,y0+sy*(k-i)*6)));
   if(rects.some(r=>x+sz+6>r.left&&x-6<r.right&&y+sz+6>r.top&&y-6<r.bottom))continue;
   el.style.setProperty('--ctx474-x',x+'px');el.style.setProperty('--ctx474-y',y+'px');
   el.classList.add('ctx474');return;
   }
  }
 }
 el.classList.remove('ctx474');
 const cols=[sr+(mob?10:14),sr+(mob?10:14)+sz+10,sr+(mob?10:14)+(sz+10)*2];
 const minY=Math.max(st+54,Math.round(H*.14));
 const maxY=Math.min(H-sb-sz-14,Math.round(H*.82));
 const baseY=Math.max(minY,Math.min(maxY,Math.round(H*.48)));
 const steps=[0,-28,28,-56,56,-84,84,-116,116,-148,148,-184,184];
 let chosen=null;
 outer:
 for(let c=0;c<cols.length;c++){
  const rightPx=cols[c],leftPx=W-rightPx-sz;
  if(leftPx<W*.55)break;
  for(let k=0;k<steps.length;k++){
   const topPx=Math.max(minY,Math.min(maxY,baseY+steps[k]));
   const b={l:leftPx-pad,r:leftPx+sz+pad,t:topPx-pad,b:topPx+sz+pad};
   let hit=false;
   for(let j=0;j<rects.length;j++){
    const o=rects[j];
    if(Math.min(b.r,o.right)>Math.max(b.l,o.left)&&Math.min(b.b,o.bottom)>Math.max(b.t,o.top)){hit=true;break;}
   }
   if(!hit){chosen={right:rightPx,top:topPx+sz*.5};break outer;}
  }
 }
 el.style.translate='';
 if(chosen){
  el.style.setProperty('right',Math.round(chosen.right)+'px','important');
  el.style.top=Math.round(chosen.top)+'px';
 }else{
  el.style.setProperty('right',Math.round(cols[0])+'px','important');
  el.style.top=Math.round(baseY+sz*.5)+'px';
 }
}

function syncCtx146(){
 const el=document.getElementById('ctx');if(!el)return;
 const it=typeof nearestInter==='function'?nearestInter():null;
 if(!it||!it.label){
  KUY146.shown=false;
  return;
 }
 const ik=iconKey146(it);
 const key=ik+'|'+it.label;
 if(KUY146.lastKey!==key||!el.querySelector('svg.ic146')){
  KUY146.lastKey=key;
  el.innerHTML=(SVG146[ik]||SVG146.talk)+'<span class="sr146">'+esc(it.label)+'</span><kbd class="key146">F</kbd>';
  el.title=it.label;
  el.setAttribute('aria-label',it.label);
  el.dataset.k146=ik;
 }
 if(!KUY146.shown){
  KUY146.shown=true;
  placeCtx146();
 }
}

if(typeof hud==='function'){
 const _hud146=hud;
 hud=function(){
  const r=_hud146.apply(this,arguments);
  try{syncCtx146();}catch(e){}
  return r;
 };
}
['resize','orientationchange'].forEach(ev=>addEventListener(ev,()=>{if(KUY146.shown)setTimeout(placeCtx146,80);},{passive:true}));

/* ---------- 2) Mahzende savaş kesmeyen çok ince İki Kapı şeridi (#door146) ---------- */
function closeDoor146(autoPick){
 if(autoPick&&KUY146.doorPick&&typeof NEXTDOOR18!=='undefined'&&!NEXTDOOR18){
  NEXTDOOR18=KUY146.doorPick;
 }
 KUY146.doorT=0;KUY146.doorPick=null;
 if(KUY146.doorEl)KUY146.doorEl.classList.remove('on');
}

function doorRibbon146(ks){
 if(!ks||!ks.length||typeof DOORS==='undefined')return;
 let el=KUY146.doorEl;
 if(!el){
  el=document.createElement('div');el.id='door146';document.body.appendChild(el);
  KUY146.doorEl=el;
 }
 KUY146.doorPick=ks[0];
 KUY146.doorT=14;
 el.innerHTML='<span class="d146-t">Sonraki Kat</span>'+ks.map(k=>{
  const D=DOORS[k];
  return `<button type="button" class="d146-b" data-d146="${k}" style="--c:${D.c}" title="${esc(D.d||'')}"><i>${D.ic}</i><span>${esc(D.n)}</span></button>`;
 }).join('')+'<button type="button" class="d146-x" data-d146="x" aria-label="Kapat">×</button>';
 el.querySelectorAll('[data-d146]').forEach(b=>b.onclick=ev=>{
  ev.stopPropagation();
  const k=b.dataset.d146;
  if(k==='x'){closeDoor146(true);return;}
  if(typeof NEXTDOOR18!=='undefined')NEXTDOOR18=k;
  closeDoor146(false);
  try{sfx('door');}catch(e){}
  try{msg(`<b style="color:${DOORS[k].c}">${DOORS[k].ic} ${DOORS[k].n}</b> sonraki katta hazır`);}catch(e){}
 });
 el.classList.add('on');
}

/* doorAsk18: asla modal/BOON_OPEN açıp savaşı dondurma; ince üst şeritte seçtir */
if(typeof doorAsk18==='function'){
 const _da146=doorAsk18;
 doorAsk18=function(){
  if(KUY146.off)return _da146.apply(this,arguments);
  if(!inDungeon()||guestNet()||Z.boss||Z.rift||Z.heart)return;
  const z=Z;
  setTimeout(()=>{
   if(Z!==z||P.dead||MODE!=='play')return;
   const ks=shuffle(Object.keys(DOORS)).slice(0,2);
   doorRibbon146(ks);
  },600);
 };
}

/* Mahzen replikleri bilgi şerididir; giriş/menü veya girdi kilidi değildir. */
function dlgPassive146(){return !!(Z&&Z.kind==='dungeon');}
if(typeof dlgNext==='function'){
 const _dn146=dlgNext;
 dlgNext=function(){
  const r=_dn146.apply(this,arguments);
  try{
   const el=document.getElementById('dlg');
   const dun=dlgPassive146();
   if(el)el.classList.toggle('thin146',!!dun);
   if(el?.classList.contains('on')){el.scrollTop=0;const p=el.querySelector('p');if(p)p.scrollTop=0;}
  }catch(e){}
  return r;
 };
}

/* Mahzende sinematik siyah şeritler savaşı kesmez; hafif kamera nabzı yeter */
if(typeof cine==='function'){
 const _cn146=cine;
 cine=function(t){
  if(typeof inDungeon==='function'&&inDungeon()){
   try{cam.zoomT=.92;setTimeout(()=>{cam.zoomT=1;},Math.min(900,(t||1)*450));}catch(e){}
   return;
  }
  return _cn146.apply(this,arguments);
 };
}

/* Mahzene geçişte kasaba pop-up'larını kapat, body.dun60'ı anında uygula */
if(typeof switchZone==='function'){
 const _sz146=switchZone;
 switchZone=function(z){
  closeDoor146(false);
  const r=_sz146.apply(this,arguments);
  try{
   const dun=!!(z&&z.kind==='dungeon');
   document.body.classList.toggle('dun60',dun);
   document.body.classList.toggle('town60',!!(z&&z.kind==='town'));
   const el=document.getElementById('dlg');
   if(dun){
    if(typeof BOON_OPEN!=='undefined')BOON_OPEN=false;
    if(typeof close29==='function')close29();
    if(el)el.classList.add('thin146');
   }else{
    if(el){el.classList.remove('thin146','on');}
    if(typeof DLG!=='undefined'&&DLG.on)skip131(true);
   }
   odak127();
  }catch(e){}
  return r;
 };
}

XTICK.push(dt=>{
 if(KUY146.doorT>0){
  KUY146.doorT-=dt;
  if(KUY146.doorT<=0)closeDoor146(true);
 }
});
