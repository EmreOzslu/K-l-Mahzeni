/* 633 motor dayanımı (P102): sekmeye ya da uygulamaya dönüşte ilk karenin süresini tek yenileme aralığına indirir.
   Önce: gizliyken geçen süre ilk karede 50 ms sınırına kadar tek adımda işleniyordu; düşmanlar ve mermiler bir karede üç kare yol alıyordu.
   Sonra: dönüşteki ilk kare ekranın yenileme aralığı kadar ilerler; normal oynanışta hiçbir şey değişmez (yalnız gizlenmeden sonraki ilk kare).
   Ağ oyununda da aynı: ağ saati netTick içinde ayrı tutulur, burada yalnız yerel kare adımı kısılır. */
const MD633={gizli:0,donus:0,son:0};
function mdAdim633(){const h=(typeof HZ64!=='undefined'&&HZ64&&HZ64.disp)||60;return 1000/Math.max(30,Math.min(240,h));}
{const isaret=()=>{if(document.hidden)MD633.gizli=1;};
 document.addEventListener('visibilitychange',isaret);addEventListener('pagehide',()=>{MD633.gizli=1;});addEventListener('freeze',()=>{MD633.gizli=1;});}
{const _lp=loop;loop=function(now){
  try{if(MD633.gizli&&!document.hidden){MD633.gizli=0;const s=mdAdim633();if(typeof now==='number'&&now-last>s*2){last=now-s;MD633.donus++;MD633.son=now;}}}catch(e){}
  return _lp.apply(this,arguments);};}
/* 633 · P113 GPU sahipliği: birleştirilmiş iskelet geometrileri (fps17) bölge kapanınca serbest kalır.
   Önce: kapanan bölgedeki canlı düşmanların iskeletleri FPS17.rigs listesinde kalıyor, önbellekten düşen (own17) geometrinin
   son sahibi önceden söküldüyse hiç bırakılmıyordu; 20 kale↔zindan çevriminde GPU geometri sayısı ~+50/çevrim artıyordu (benzetim ölçümü).
   Sonra: bölge söküldükten sonra (freeZone12'den sonra) sahnede, kalede, açık zindanda ya da başka bir sahnede olmayan iskeletler
   birleştirmeden ayrılır; önbellekte de canlı bir iskelette de olmayan birleşik geometri bırakılır. Önbellek sınırı (400) değişmedi.
   Bırakılan geometri yanlışlıkla yeniden kullanılırsa three onu yeniden yükler (bozulmaz, yalnız bir kez yükleme maliyeti). */
MD633.g17=new Set();MD633.supurme={iskelet:0,geo:0,tur:0};
if(typeof geo17==='function'){const _g17=geo17;geo17=function(){const G=_g17.apply(this,arguments);try{if(G)MD633.g17.add(G);}catch(e){}return G;};}
function mdTepe633(o){let p=o,n=0;while(p&&p.parent&&n<200){p=p.parent;n++;}return p;}
function mdSupur633(){if(typeof FPS17==='undefined'||!FPS17||!FPS17.rigs)return;const S=MD633.supurme;S.tur++;
 const tut=new Set();try{if(typeof scene!=='undefined'&&scene)tut.add(scene);if(typeof TOWN!=='undefined'&&TOWN&&TOWN.group)tut.add(TOWN.group);if(typeof DZ!=='undefined'&&DZ&&DZ.group)tut.add(DZ.group);if(typeof Z!=='undefined'&&Z&&Z.group)tut.add(Z.group);}catch(e){}
 const oyuncu=(typeof P!=='undefined'&&P&&P.rig)?P.rig:null;
 for(const r of FPS17.rigs.slice()){try{if(!r||!r.root||r===oyuncu)continue;const t=mdTepe633(r.root);if(tut.has(t)||t.isScene)continue;if(typeof unsk17==='function'){unsk17(r);S.iskelet++;}}catch(e){}}
 const canli=new Set();for(const r of FPS17.rigs)if(r&&r.sk17)for(const sm of r.sk17)if(sm&&sm.geometry)canli.add(sm.geometry);
 const onbellek=new Set(FPS17.G?FPS17.G.values():[]);
 for(const G of MD633.g17){if(onbellek.has(G)||canli.has(G))continue;try{THREE.BufferGeometry.prototype.dispose.call(G);S.geo++;MD633.g17.delete(G);}catch(e){}}}
// Aynı geçiş dizisinde birden fazla büyük iskelet/önbellek taraması yapma;
 // Tek zamanlayıcı, en eski geçişin 1600 ms sınırını korur;
 // daha sonra kapanan bölge için gerekirse bir ardıl tarama kalır.
{let pending=false,due=0;const run=()=>{pending=false;mdSupur633();const wait=due-performance.now();if(wait>0){pending=true;setTimeout(run,wait);}};
 const _dz=disposeZone;disposeZone=function(z){const r=_dz.apply(this,arguments);try{if(z&&(typeof TOWN==='undefined'||z!==TOWN)){
  due=performance.now()+1600;if(!pending){pending=true;setTimeout(run,1600);}
 }}catch(e){}return r;};}

/* Bölge değişiminde silinen geçici efektlerin yalnız fadeMat havuz sahipli malzemelerini geri ver.
   Doğal süre bitimi aynı dispose yolunu zaten kullanır; paylaşılan doku/geometri veya özel materyale dokunma. */
if(typeof clearTransient==='function'){const _ct=clearTransient;clearTransient=function(){
 const owned=new Set(),take=m=>{if(m&&m.__in5===0&&Object.prototype.hasOwnProperty.call(m,'dispose'))owned.add(m);},
 scan=root=>{if(!root||root.parent!==scene)return;root.traverse(o=>{const m=o.material;if(Array.isArray(m)){for(const x of m)take(x);}else take(m);});};
 for(const p of PROJ)scan(p.m);for(const f of fxl)scan(f.mesh);for(const o of P?.orbits||[])for(const m of o.meshes||[])scan(m);
 // Bölgeye ait bekleyen salım/portal/binek kanalı eski sahneye aittir. Harcanmış bedel ve bekleme süreleri değişmez.
 const oyuncu=P,ucus=oyuncu?.leap;if(oyuncu){oyuncu.pend=null;oyuncu.tpCast=0;oyuncu.tpBack=0;oyuncu.mountCast=0;
  if(ucus&&!oyuncu.riding&&oyuncu.rig?.root)oyuncu.rig.root.position.y=0;}
 const r=_ct.apply(this,arguments);if(owned.size){
  // Canlı/park edilmiş sahnelerce hâlâ kullanılan malzeme varsa havuza girmez.
  const keep=new Set([scene,TOWN?.group,DZ?.group,Z?.group]);
  // The live scene already traverses the current zone; visit parked roots only once.
  for(const g of keep)if(g&&owned.size){let p=g.parent;while(p&&!keep.has(p))p=p.parent;if(p)continue;
   g.traverse(o=>{if(Array.isArray(o.material)){for(const m of o.material)owned.delete(m);}else owned.delete(o.material);});}
  for(const m of owned)if(m.__in5===0)m.dispose();
 }return r;};}
