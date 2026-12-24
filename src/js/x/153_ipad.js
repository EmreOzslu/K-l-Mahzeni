/* IPAD153 · iPad/büyük dokunmatik ekran: piksel bütçesi + arka plandan dönüş onarımı
 1) Sorun: Ultra kilidi (138_kilit) iPad'de yerel DPR 2'yi sabitliyordu: 1366x1024 @2x = 5,6 MP; her kare bunun üstüne yarı-float hedef + tam ekran keskinlik geçişi.
    Çözüm: büyük dokunmatik ekranda (kısa kenar >= 700 CSS px) çizim tamponu ~2,4 MP ile sınırlanır (1024x768 ~ 1,75x · 1194x834 ~ 1,55x · 1366x1024 ~ 1,31x);
    kilit bu cihazlarda kapalı (FPS düşerse NET31 tavanı → FGOV kademeleri normal çalışır); FGOV kademesi >= 1 iken 138 keskinlik geçişi kapanır. Masaüstü ve telefon değişmez.
 2) Arka plan: gizliyken / dönüşte yanlış öğrenilen çözünürlük (DRS, W2DR, NET31 tavanı, FGOV kademesi) dönüşten ~8 sn sonra gizlenmeden önceki değere geri alınır;
    dönüş süresince DRS/W2DR öğrenmesi dondurulur; yüklenemeyen/boş kalan doku görselleri (sahnedeki materyaller) yeniden yüklenir; bağlam geri gelince boyut yenilenir.
 Normal karede drsTick önünde yalnız bayrak kontrolü; saat yalnız dönüşte okunur. */
const IP153={big:false,budget:2.4e6,hold:0,snap:null,tm:0,poll:0,parked:false,lost:false,rl:0};
try{IP153.big=!!MOBILE&&Math.min(screen.width||0,screen.height||0)>=700;}catch(e){}
/* ---- 1) piksel bütçesi ---- */
if(IP153.big){
{lock138=function(){return false;};
}
{const _db=dprBase10;
dprBase10=function(){const v=_db.apply(this,arguments);
try{if(TV10||(typeof mode132==='function'&&mode132()==='pil'))return v;
const w153=Math.max(1,innerWidth),h153=Math.max(1,innerHeight),d=Math.min(devicePixelRatio||1,3);
let c=Math.min(d,NET31.cap||d,Math.sqrt(IP153.budget/(w153*h153)));
return Math.max(Math.min(1,d),c);
}catch(e){return v;}};
}
{const _o=on138;
on138=function(){return _o.apply(this,arguments)&&!(FGOV.lv>=1);};
}
try{localStorage.removeItem('km_net31');}catch(e){}
try{NET31.cap=Math.min(NET31.cap,Math.max(1,Math.sqrt(IP153.budget/Math.max(1,innerWidth*innerHeight))));}catch(e){}
}
/* ---- 2) arka plan / geri dönüş ---- */
function snap153(){if(IP153.snap&&IP153.snap.t>performance.now()-1)return;
if(IP153.hold>performance.now())return;
try{IP153.snap={w2:W2DR.f,drs:DRS.pr,cap:NET31.cap,lv:FGOV.lv,t:performance.now()};}catch(e){}
}
const TEX153={pending:new WeakMap(),first:0,second:0};
function fixTex153(){try{const seen=new Set(),mats=new Set(),L=new Map();let count=0;
scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
for(const m of ms){if(!m||mats.has(m))continue;mats.add(m);
for(const k of ['map','normalMap','roughnessMap','metalnessMap','aoMap','emissiveMap','alphaMap','bumpMap']){const t=m[k];
if(t&&t.isTexture&&!seen.has(t)){seen.add(t);const im=t.image;
if(im&&im.tagName==='IMG'&&im.src&&im.complete&&!im.naturalWidth){let l=L.get(im);if(!l)L.set(im,l=[]);l.push(t);count++;}}}}});
for(const [im,ts] of L){const src=im.src,cors=im.crossOrigin;let q=TEX153.pending.get(im);
if(q&&q.src===src&&q.cors===cors){for(const t of ts)q.ts.set(t,t.source);continue;}
if(q)q.cancel();
const n=new Image();q={src,cors,ts:new Map(ts.map(t=>[t,t.source])),n,tm:null};TEX153.pending.set(im,q);
const done=()=>{if(TEX153.pending.get(im)!==q)return false;TEX153.pending.delete(im);clearTimeout(q.tm);q.n.onload=q.n.onerror=null;return true;};
n.crossOrigin=cors;
if(im.referrerPolicy)n.referrerPolicy=im.referrerPolicy;
n.onload=()=>{if(!done()||im.src!==src||im.crossOrigin!==cors)return;
// Capture eligible targets before assigning shared Three.js Source.image.
const live=[];for(const[t,source]of q.ts)if(t.source===source&&t.image===im)live.push(t);
for(const t of live){t.image=n;t.needsUpdate=true;}};
n.onerror=done;
q.cancel=()=>{if(done())n.removeAttribute('src');};
q.tm=setTimeout(q.cancel,12000);
try{n.src=src;}catch(e){done();}}
return count;
}catch(e){return 0;}}
function queueTex153(){
if(!TEX153.first){const id=setTimeout(()=>{if(TEX153.first!==id)return;TEX153.first=0;if(document.hidden||IP153.parked||IP153.lost)return;try{fixTex153();resize();}catch(e){}},500);TEX153.first=id;}
if(!TEX153.second){const id=setTimeout(()=>{if(TEX153.second!==id)return;TEX153.second=0;if(document.hidden||IP153.parked||IP153.lost)return;try{fixTex153();}catch(e){}},4000);TEX153.second=id;}}
function stopHold153(){IP153.hold=0;
if(IP153.tm){clearTimeout(IP153.tm);IP153.tm=0;}
if(IP153.poll){clearInterval(IP153.poll);IP153.poll=0;}}
function park153(){if(!IP153.parked){if(!IP153.hold||!IP153.snap)snap153();IP153.parked=true;}stopHold153();
if(TEX153.first){clearTimeout(TEX153.first);TEX153.first=0;}
if(TEX153.second){clearTimeout(TEX153.second);TEX153.second=0;}}
function resetHold153(){try{W2DR.low=0;W2DR.hi=0;}catch(e){}}
function waitHold153(ms){const id=setTimeout(()=>{if(IP153.tm!==id)return;IP153.tm=0;
if(IP153.parked||IP153.lost||document.hidden){park153();return;}
const left=IP153.hold-performance.now();if(left>0){waitHold153(Math.ceil(left));return;}
stopHold153();
try{const s=IP153.snap;
if(s){let ch=0;
if(W2DR.f<s.w2-.001){W2DR.f=s.w2;W2DR.low=0;W2DR.hi=0;ch=1;}
if(NET31.cap<s.cap-.001){NET31.cap=s.cap;NET31.good=0;ch=1;}
if(FGOV.lv>s.lv){FGOV.lv=s.lv;ch=1;}
if(DRS.pr&&DRS.pr<s.drs-.001){DRS.pr=s.drs;ch=1;}
if(ch){fgApply();
if(typeof W2DR!=='undefined'&&W2DR.base){try{renderer.setPixelRatio(W2DR.base*W2DR.f);renderer.setSize(innerWidth,innerHeight,false);if(composer&&composer.setSize)composer.setSize(innerWidth,innerHeight);}catch(e){}}
resize();}}
IP153.snap=null;
}catch(e){}},ms);IP153.tm=id;}
function back153(){if(document.hidden||IP153.lost)return;
IP153.parked=false;IP153.hold=performance.now()+8000;
// Only the latest visible deadline matters; a burst does not allocate N timers.
if(!IP153.tm)waitHold153(8000);
if(!IP153.poll){resetHold153();IP153.poll=setInterval(()=>{if(!document.hidden&&!IP153.lost&&IP153.hold>performance.now())resetHold153();},250);}
queueTex153();
}
/* gizlenme / bağlam kaybı: bir önceki sağlam kalite snapshot'ını sakla.
   Kesilen işlem sahneye yazmaz; yeni görünür dönüş tam onarım süresini başlatır. */
document.addEventListener('visibilitychange',()=>{if(document.hidden)park153();else back153();});
addEventListener('pagehide',park153);
addEventListener('pageshow',e=>{if(e.persisted)back153();});
try{renderer.domElement.addEventListener('webglcontextlost',()=>{IP153.lost=true;park153();},false);
renderer.domElement.addEventListener('webglcontextrestored',()=>{IP153.lost=false;back153();},false);
}catch(e){}
/* dönüşte birikmiş büyük kare süresi DRS'yi yanıltmasın */
{const _dt=drsTick;
drsTick=function(raw){if(raw>.5||(IP153.hold&&IP153.hold>performance.now()))return;
return _dt.apply(this,arguments);
};
}
/* W2DR bekçisi yalnız geri dönüş aralığında çalışır (back153/stopHold153). */
