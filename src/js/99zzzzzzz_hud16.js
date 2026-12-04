/* ========== HUD16 · HUD yerleşim çözücü + kararlılık (2026-12-03) ==========
   Sorun: HUD öğeleri birbirinden habersiz sabit piksellerle konumlanıyor; ekran boyutu değişince çakışıyorlar
   (bağlam yazısı iksirleri örtüyor, yön hapı bağlam yazısının üstüne biniyor, görev sekmesi haritanın altında kalıyor…).
   Çözüm: kayan öğeleri, sabit kontrollerle kesişiyorsa CSS `translate` ile iter (mevcut `transform`'u bozmaz).
   60 FPS: her karede düzen OKUMAZ. Yalnız boyut/yön/tam ekran değişince ve ucuz görünürlük imzası değişince
   (en çok 2,5 Hz) ölçer. Ölçüm için translate sıfırlanmaz; uygulanan kaydırma çıkarılarak taban konum bulunur.
   Ayrıca hata 9: fare/dokunmayla seçilen düğmeye kumanda odak işaretini (.pfoc) taşır. */
const HUD16={
  // [öğe, kaçınılacak sabit öğeler, yön: 'u' yukarı / 'd' aşağı / 'l' sola, boşluk px]; engel 'id:d' biçiminde kendi yönünü verebilir  (sıra önemli: ar15, ctx taşındıktan sonra çözülür)
  R:[['ctx',['s0','s1','s2','s3','s4','sR','mpot','mpot2','ofk5','tsk','slots'],'u',6],
     ['ar15',['ctx','s0','s1','s2','s3','s4','sR','mpot','mpot2','ofk5','tsk','slots'],'u',6],
     ['hb12',['plate','drwb10','xact'],'d',4],
     ['orb9',['drwb10'],'d',4],
     ['xhud2',['plate','hb12','mmw'],'d',4],
     ['xqt',['mmw','kmver','sT'],'d',8],
     ['lootlog',['mmw:d','sT','xact'],'l',6]],
  dy:{},dx:{},sig:'',t:0,ok:typeof document!=='undefined'&&'translate' in document.documentElement.style,tm:[]
};
HUD16.ids=[...new Set(HUD16.R.flatMap(r=>[r[0],...r[1].map(a=>a.split(':')[0])]))];
function hudVis16(e){if(!e)return false;const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.05}
// Ucuz imza: düzen okumaz (className, satır içi display, çocuk sayısı, metin uzunluğu, pencere boyutu).
function hudSig16(){let s=innerWidth+'x'+innerHeight+'|'+document.body.className+'|';const hud=document.getElementById('hud');if(hud)s+=hud.className+'|';
  for(const id of HUD16.ids){const e=document.getElementById(id);s+=e?(e.className+':'+e.style.display+':'+e.childElementCount+':'+(id==='ctx'||id==='lootlog'||id==='xqt'||id==='ar15'||id==='xhud2'?e.textContent.length:'')):'-';s+=';'}return s}
function hudLay16(){if(!HUD16.ok)return;try{
  const W=innerWidth,H=innerHeight,box={};
  // Taban konum: uygulanmış kaydırma çıkarılır (translate sıfırlanmaz, geçiş animasyonu ölçümü bozmasın).
  const rect=id=>{if(box[id]!==undefined)return box[id];const e=document.getElementById(id);if(!hudVis16(e))return box[id]=null;
    const r=e.getBoundingClientRect();if(r.width<2||r.height<2)return box[id]=null;const d=HUD16.dy[id]||0,x=HUD16.dx[id]||0;
    return box[id]={l:r.left-x,r:r.right-x,t:r.top-d,b:r.bottom-d}};
  // Engel: ekranın %40'ından büyük kapsayıcılar engel sayılmaz (ör. tam boy düğme sütunu), yoksa öğe ekranın ucuna fırlar.
  // Minimap (mmw) sabit boyutlu: alçak yatay ekranda %40'ı aşsa da engeldir.
  const obst=id=>{const o=rect(id);return o&&(id==='mmw'||(o.b-o.t)<H*.4&&(o.r-o.l)<W*.6)?o:null};
  for(const [id,avoid,dir,gap] of HUD16.R){const e=document.getElementById(id),b=rect(id);
    if(!e||!b)continue;   // gizliyken kaydırma korunur: yeniden görününce gecikmeden doğru yerde olur
    let dy=0,dx=0;
    for(let pass=0;pass<3;pass++){let moved=false;
      for(const a0 of avoid){const [a,ad]=a0.split(':'),dr=ad||dir,o=obst(a);if(!o)continue;
        const ix=Math.min(b.r+dx,o.r)-Math.max(b.l+dx,o.l),iy=Math.min(b.b+dy,o.b)-Math.max(b.t+dy,o.t);
        if(ix>2&&iy>2){if(dr==='u')dy=Math.min(dy,o.t-gap-b.b);else if(dr==='d')dy=Math.max(dy,o.b+gap-b.t);else dx=Math.min(dx,o.l-gap-b.r);moved=true}}
      if(!moved)break}
    // Ekran dışına itme yok; çözüm ekranın üçte birinden uzaksa hiç itme (yanlış ölçümde öğe fırlamasın).
    dy=Math.min(Math.max(dy,-b.t),H-b.b);dx=Math.max(dx,-b.l);
    if(Math.abs(dy)>H/3||Math.abs(dx)>W/3){dy=0;dx=0}
    dy=Math.round(dy);dx=Math.round(dx);
    if(Math.abs(dy-(HUD16.dy[id]||0))>1||Math.abs(dx-(HUD16.dx[id]||0))>1){HUD16.dy[id]=dy;HUD16.dx[id]=dx;e.style.translate=(dy||dx)?(dx+'px '+dy+'px'):''}
    box[id]={l:b.l+dx,r:b.r+dx,t:b.t+dy,b:b.b+dy}}
}catch(err){}}
function hudKick16(){HUD16.sig='';for(const t of HUD16.tm)clearTimeout(t);
  // iOS döndürmede boyutu geç bildirir: hemen + kısa ve uzun gecikmeyle tekrar.
  HUD16.tm=[setTimeout(hudLay16,60),setTimeout(hudLay16,350),setTimeout(()=>{HUD16.sig=hudSig16();hudLay16()},900)]}
['resize','orientationchange','fullscreenchange','webkitfullscreenchange','pageshow'].forEach(ev=>addEventListener(ev,hudKick16,{passive:true}));
try{if(window.visualViewport)visualViewport.addEventListener('resize',hudKick16,{passive:true})}catch(e){}
XTICK.push(()=>{const n=performance.now();if(n<HUD16.t)return;HUD16.t=n+400;const s=hudSig16();if(s!==HUD16.sig){HUD16.sig=s;hudLay16()}});
setTimeout(hudKick16,1500);

/* Hata 9 · menüde fare/dokunmayla seçilen düğmede odak görünmüyordu: odak işareti (.pfoc) eski düğmede kalıyor
   ya da yeniden çizimde kayboluyordu. Kumanda bağlıysa ya da kumanda odağı kullanıldıysa işareti tıklanan düğmeye taşı. */
document.addEventListener('pointerup',ev=>{try{
  if(typeof focusables!=='function'||typeof PFE==='undefined')return;
  let pad=!!PFE;if(!pad&&navigator.getGamepads){for(const g of navigator.getGamepads())if(g&&g.connected){pad=true;break}}
  if(!pad)return;
  const L=focusables();if(!L||!L.length)return;
  let b=ev.target;while(b&&b!==document.body&&!L.includes(b))b=b.parentElement;
  if(!b||b===document.body)return;
  const S=typeof pfSig==='function'?pfSig(b):null,mark=typeof pfMark16==='function'?pfMark16:padMark;
  // Tıklama işleyicisi paneli yeniden çizebilir: çizimden sonra aynı düğmeyi (ya da imzasıyla eşini) işaretle.
  setTimeout(()=>{try{if(b.isConnected){if(PFE!==b)mark(b);return}if(S&&typeof pfFind16==='function'){const c=pfFind16(S);if(c&&c!==PFE)mark(c)}}catch(e){}},60);
}catch(e){}},true);
