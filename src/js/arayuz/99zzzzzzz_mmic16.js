/* ========== MMIC16 · Minimapte NPC simgeleri (2026-12-03, Emre isteği) ==========
   Kasabada NPC/istasyon etiketleri uzaklaşınca tek simgeye iniyor (99zzzz_set14 `ic14`). Minimapte ise hepsi
   aynı sarı elmastı; ne oldukları anlaşılmıyordu. Artık minimapte de AYNI simge, aynı görünümle (koyu zemin,
   altın çerçeve, 44_icons SVG glifi) çizilir.
   60 FPS: drawMap saniyede 5 kez çalışır (online 12). Her glif bir kez SVG'den küçük bir tuvale işlenir ve
   önbelleğe alınır; sonra yalnız drawImage. Kare başına iş yok, yeni nesne yok. */
const MMIC16={c:{},R:10,ink:'#f3d9a8',bg:'rgba(20,14,8,.88)',rim:'#8a6a3a'};
// Glif → önbellekli küçük tuval (disk + çerçeve + simge). SVG yüklenene kadar metin glifiyle çizilir.
function mmIco16(ch){let o=MMIC16.c[ch];if(o)return o.cv;
  const R=MMIC16.R,S=R*2+2,cv=document.createElement('canvas');cv.width=cv.height=S*2;   // 2× çözünürlük: retina'da keskin
  o=MMIC16.c[ch]={cv,ok:false};
  const paint=img=>{const g=cv.getContext('2d');g.clearRect(0,0,S*2,S*2);g.save();g.scale(2,2);
    g.beginPath();g.arc(S/2,S/2,R,0,7);g.fillStyle=MMIC16.bg;g.fill();g.lineWidth=1.4;g.strokeStyle=MMIC16.rim;g.stroke();
    if(img){const k=R*1.3;g.drawImage(img,S/2-k/2,S/2-k/2,k,k)}
    else{g.fillStyle=MMIC16.ink;g.font=`${Math.round(R*1.15)}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,S/2,S/2+.5)}
    g.restore()};
  paint(null);
  // Uzak etiketteki ile aynı SVG (44_icons): yalnız eşlemesi olan glifler; yoksa metin glifi kalır (DOM'da da öyle).
  try{if(typeof KGMAP!=='undefined'&&KGMAP[ch]&&typeof kgSvg==='function'){
    const svg=kgSvg(ch).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" ').replace(/currentColor/g,MMIC16.ink);
    const img=new Image();img.onload=()=>{paint(img);o.ok=true};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}}catch(e){}
  return cv}
{const _dm=drawMap;drawMap=function(){const r=_dm.apply(this,arguments);
  try{if(!Z||typeof TOWN==='undefined'||Z!==TOWN||!Z.labels||!P||typeof ic14!=='function')return r;
    const s=Math.min(200/30,4.2)*(cam.zoom>1.1?.8:1),R=MMIC16.R,S=R*2+2;
    for(const L of Z.labels){const X=100+(L.x-P.x)*s,Y=100+(L.z-P.z)*s,dx=X-100,dy=Y-100,d2=dx*dx+dy*dy;
      if(d2>88*88||d2<9*9)continue;   // harita çemberi dışı ve oyuncu okunun üstü atlanır
      const ch=ic14(L.t);if(!ch||ch==='•')continue;
      mmc.drawImage(mmIco16(ch),X-S/2,Y-S/2,S,S)}
  }catch(e){}return r}}
