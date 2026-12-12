/* 87 · Telefon ve tablet yatay oynanır. Dikeyde yalnız döndürme bildirimi. */
const LAND87={blocked:false,armed:false,trying:false,last:0,previous:new Map(),media:matchMedia('(orientation: portrait)')};
const PT10=LAND87; // older HUD layout hooks read the same timestamp
function isPort10(){return !MOBILE&&LAND87.media.matches;}
function landscapeBlock87(){return LAND87.blocked;}
function landscapeText87(){
 const p=new URLSearchParams(location.search).get('lang');
 const pref=p==='tr'||p==='en'?p:SET.lang;return pref==='tr'||(pref!=='en'&&(navigator.languages||[navigator.language]).some(x=>/^tr\b/i.test(x)));
}
/* Yatay kilit yalnız gerçek oturum başlatma dokunuşunda istenir. */
async function requestLandscape87(){
 if(!MOBILE||LAND87.trying||LAND87.blocked)return;
 LAND87.armed=true;
 if(IS_APK){try{window.KMAndroid?.setOrientation('land');}catch(_){}syncLandscape87();return;}
 const o=screen.orientation,d=document.documentElement;
 if(typeof o?.lock!=='function'){syncLandscape87();return;}
 LAND87.trying=true;
 const timeout=setTimeout(()=>{LAND87.trying=false;syncLandscape87();},1000);
 try{
  if(!document.fullscreenElement&&!matchMedia('(display-mode: standalone)').matches&&d.requestFullscreen){
   try{await d.requestFullscreen({navigationUI:'hide'});}catch(_){}
  }
  await o.lock('landscape');
 }catch(_){}finally{
  clearTimeout(timeout);LAND87.trying=false;syncLandscape87();
 }
}
for(const id of ['bNew','bCont'])document.getElementById(id)?.addEventListener('click',requestLandscape87,true);
// Slot buttons are rebuilt on each open; capture preserves the original tap for lock().
document.getElementById('slotO')?.addEventListener('click',e=>{
 const b=e.target.closest?.('button[data-sl]');
 if(b&&/^[np]\d+$/.test(b.dataset.sl))requestLandscape87();
},true);
function syncLandscape87(){
 const blocked=!!MOBILE&&LAND87.media.matches&&!LAND87.trying&&(IS_APK||LAND87.armed||MODE==='create'||MODE==='ship176'||MODE==='play'),old=LAND87.blocked;
 document.body.classList.toggle('port',!MOBILE&&LAND87.media.matches);
 document.body.classList.toggle('land',!LAND87.media.matches);
 if(blocked===old)return;
 LAND87.blocked=blocked;document.body.classList.toggle('km-landscape-blocked',blocked);
 const panel=$('#kmRotate87');
 if(panel){const tr=landscapeText87();
  panel.querySelector('h1').textContent=tr?'Yatay çevir':'Rotate your device';
  panel.querySelector('p').textContent=tr?'Kül Mahzeni yatay oynanır. Devam etmek için telefonunu veya tabletini çevir.':'Kül Mahzeni plays in landscape. Turn your phone or tablet to continue.';
  panel.hidden=!blocked;
 }
 if(blocked){
  try{if(typeof relAll9==='function')relAll9('screen orientation');INP.keys={};INP.mv.x=INP.mv.z=0;INP.auto0=false;IN9.ptr.clear();}catch(_){}
  try{if(NET.on&&typeof CLK!=='undefined')CLK.kind=null;
   auWake();
  }catch(_){}
  document.activeElement?.blur?.();
  for(const el of document.body.children)if(el!==panel&&el.tagName!=='SCRIPT'){LAND87.previous.set(el,el.inert);el.inert=true;}
 }else{
  for(const [el,was] of LAND87.previous)if(el.isConnected)el.inert=!!was;
  LAND87.previous.clear();
  auWake();
 }
}
function orientLandscape87(){syncLandscape87();if(!landscapeBlock87())reflowHud(90);}
addEventListener('resize',orientLandscape87,{passive:true});
// Some browsers restore a suspended tab without replaying its orientation event.
function resumeLandscape87(){if(MOBILE&&!document.hidden)orientLandscape87();}
addEventListener('pageshow',resumeLandscape87,{passive:true});
document.addEventListener('visibilitychange',resumeLandscape87,{passive:true});
addEventListener('orientationchange',()=>{orientLandscape87();setTimeout(orientLandscape87,220);},{passive:true});
if(LAND87.media.addEventListener)LAND87.media.addEventListener('change',orientLandscape87);
else if(LAND87.media.addListener)LAND87.media.addListener(orientLandscape87);
for(const evt of ['pointerdown','pointerup','touchstart','touchend','click','keydown','keyup','wheel']){
 addEventListener(evt,e=>{if(landscapeBlock87()){if(e.cancelable)e.preventDefault();e.stopImmediatePropagation();}},{capture:true,passive:false});
}
syncLandscape87();
try{if(MOBILE&&window.KMAndroid?.setOrientation)window.KMAndroid.setOrientation('land');}catch(_){}
/* --- dokunmatik HUD: tek otorite. Başparmak yayı + iksirler + harita koridoru --- */
function layoutMobileHud10(){try{if(HMODE!=='mob'||landscapeBlock87()||!document.body.classList.contains('mob'))return;const vw=innerWidth,vh=innerHeight,cs=getComputedStyle(document.documentElement);
 const sr=parseFloat(cs.getPropertyValue('--sr'))||0,sb=Math.max(parseFloat(cs.getPropertyValue('--sbp'))||0,0);const u=Math.max(.82,Math.min(1.15,Math.min(vw,vh)/400));
 const big=Math.round(72*u),sm=Math.round(52*u),util=Math.round(44*u);const bx=vw-big/2-14-sr,by=vh-big/2-14-sb;const R1=big/2+sm/2+12*u,R2=R1+sm/2+util/2+8*u;
 const P2=(r,a)=>[Math.cos(a*Math.PI/180)*r,-Math.sin(a*Math.PI/180)*r];const A=[183,151,119,88];/* 95° yay */
 const pos={s0:[0,0,big],s1:[...P2(R1,A[0]),sm],s2:[...P2(R1,A[1]),sm],s3:[...P2(R1,A[2]),sm],s4:[...P2(R1,A[3]),sm],sR:[...P2(R2,172),util]};
 for(const id in pos){const b=$('#'+id);if(!b)continue;const[dx,dy,z]=pos[id];const st=b.style;st.setProperty('left',(bx+dx-z/2).toFixed(1)+'px','important');st.setProperty('top',(by+dy-z/2).toFixed(1)+'px','important');st.setProperty('width',z+'px','important');st.setProperty('height',z+'px','important');}
 /* iksirler: yayın sol-iç kenarında, haritadan ayrı, ikisi birlikte */const pz=Math.round(36*u);const px0=bx-R2-util/2-pz-14,py0=vh-pz-16-sb;
 [['mpot',px0,py0],['mpot2',px0-pz-10,py0]].forEach(([id,x,y])=>{const b=$('#'+id);if(!b)return;if(b.parentNode!==document.body&&b.closest('#mmw,[style*="transform"]'))document.body.appendChild(b);const st=b.style;st.setProperty('display','flex','important');st.setProperty('left',x+'px','important');st.setProperty('top',y+'px','important');st.setProperty('right','auto','important');st.setProperty('bottom','auto','important');st.setProperty('width',pz+'px','important');st.setProperty('height',pz+'px','important');});
 /* harita ile yay arasında en az 16 px koridor */const mm=$('#mmw');if(mm){const r=mm.getBoundingClientRect();const top=by-R2-util/2;if(r.bottom>top-16){const k=Math.max(.4,(top-16-r.top)/Math.max(1,r.height));const cur=parseFloat((mm.style.transform.match(/scale\(([\d.]+)/)||[])[1]||1),t=`scale(${Math.max(cur*k,(mm._bs||cur)*.4).toFixed(3)})`;if(mm.style.transform!==t)mm.style.transform=t;}}
 HTH={bx,by,R1,R2,big,sm,util,u};LAND87.last=performance.now();}catch(e){console.warn('hud10',e);}}
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);syncLandscape87();layoutMobileHud10();return r;};}
XTICK.push(()=>{if(performance.now()-LAND87.last>500)layoutMobileHud10();});
/* Kaynak yetmiyorsa koyulaş. Bekleme sayacı hud() içinde güncellenir. */
XTICK.push(()=>{if(!P||!P.load||HMODE!=='mob')return;for(let i=0;i<5;i++){const k=P.load[i],b=$('#s'+i);if(!b||!k)continue;
 let c=0;try{c=skillInst(k).cost||0;}catch(e){}const lack=c>0&&!ST.bloodMagic&&P.mp<c;if(b._lk10!==lack){b._lk10=lack;b.classList.toggle('lack10',lack);}}});
/* yetersiz kaynağa basınca mikro titreşim */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#slots .lack10');if(b){try{rumble(.2,.1,18);}catch(x){}}},true);
/* --- sanal klavye açılınca giriş kutusu görünür kalsın --- */
document.addEventListener('focusin',e=>{const t=e.target;if(!landscapeBlock87()&&t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA')&&document.body.classList.contains('mob'))setTimeout(()=>{try{t.scrollIntoView({block:'center',behavior:'smooth'});}catch(x){}},320);});
/* --- yön değişince yeniden kur: tuval, composer, HUD tek karede --- */
addEventListener('resize',()=>{try{resize();}catch(e){}});

/* Sol üstteki karakter kartına dokununca karakter (statlar + envanter) paneli açılır */
{const pl=document.getElementById('plate');if(pl)pl.addEventListener('click',e=>{if(e.target.closest('button,a,#s1btn'))return;if(typeof MODE!=='undefined'&&MODE!=='play')return;togglePanel('inv');});}
