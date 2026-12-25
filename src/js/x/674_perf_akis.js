/* 674 · Savaşta takılma: gölgelendirici savaşın ortasında derlenmez, ekran boyu her karede yerleşim hesaplatmaz. Kapatma: ?p674=0 */
const P674={off:/[?&]p674=0\b/.test(location.search),tut:0,isin:0,z:null,t:0,gor:new Set(),bekle:0,ms:0,bir:0,yeni:0};
/* 0 · CSS animasyonunu baştan oynatır. Eski kalıp (sınıfı sil, offsetWidth oku, sınıfı ekle) her vuruşta bütün sayfanın stil ve yerleşimini
   o anda hesaplatıyordu (body üzerinde vuruş başına ~13 ms). Burada silme bu karenin, ekleme sonraki karenin olağan hesabına girer (çift rAF: zamanlayıcıdan çağrılınca da silme önce işlensin). */
function tazele674(el,c){if(!el)return;if(!el.classList.contains(c)){el.classList.add(c);return;}el.classList.remove(c);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add(c)));}
/* 1 · innerWidth/innerHeight okuması bekleyen yerleşimi zorla hesaplatır; değer yalnız ekran değişince ya da saniyede bir tazelenir */
/* 700 aynı işi en başta yapar. İkinci önbellek burada kurulunca dinleyicisi motorun resize'ından sonra çalışıyor (pencere olayında kayıt sırası geçerli),
   ekran dönünce tuval bir önceki boyla kuruluyordu. 700 açıkken burası devreye girmez */
if(!P674.off&&!(typeof ZAMAN700!=='undefined'&&ZAMAN700.on))for(const ad of ['innerWidth','innerHeight']){try{
 const d=Object.getOwnPropertyDescriptor(window,ad);if(!d||!d.get||!d.configurable)continue;
 let v=d.get.call(window),son=performance.now();const yeni=()=>{v=d.get.call(window);son=performance.now();};
 for(const e of ['resize','orientationchange','pageshow'])addEventListener(e,()=>{son=-1e9;},{capture:true,passive:true});
 document.addEventListener('fullscreenchange',()=>{son=-1e9;},true);window.visualViewport?.addEventListener('resize',()=>{son=-1e9;},{passive:true});
 Object.defineProperty(window,ad,{configurable:true,enumerable:true,get(){if(performance.now()-son>1000)yeni();return v;},set:d.set?x=>d.set.call(window,x):undefined});
}catch(e){}}
/* 2 · Son düşman ölünce program siliniyor, sonraki düşmanda baştan derleniyordu: derlenen program oturum boyunca tutulur */
function tut674(){if(P674.tut>=420)return;const L=renderer.info.programs;if(!L)return;for(const p of L)if(!p.tut674&&P674.tut<420){p.tut674=1;p.usedTimes++;P674.tut++;}}
/* Ön ısıtma, gerçek sahne hedefinin renk uzayında yapılmalı. Composer dışında
   138'in mobil netlik geçişi de doğrusal HalfFloat hedefe çizer; 3001 ekran ve
   3000 hedef üç.js r147'de farklı shader programlarıdır. Yalnız oyun kamerası
   için etkin 138 yolunu kullan, başka sahnelerin ön izlemesini değiştirme. */
/* Dengeli otomatik kalite 138'i açıp kapatabilir. İkinci renk uzayı
   burada da hazırlanır; yükün arttığı ilk gerçek kareye bırakılmaz. */
function donus674(){try{return typeof mode132==='function'&&mode132()==='dengeli'&&
 (typeof autoMobile03!=='undefined'&&autoMobile03||typeof SET!=='undefined'&&SET.q==='auto')&&
 !(typeof renderSafe03!=='undefined'&&renderSafe03)&&
 (typeof kv138==='function'&&kv138()>0||typeof cv138==='function'&&cv138()>0);}catch(e){return false;}}
function hedef674(cam,olasi=false){
 const h=typeof composer!=='undefined'&&composer&&composer.renderTarget1;if(h)return h;
 if(typeof camera==='undefined'||cam!==camera||typeof KL138==='undefined'||typeof on138!=='function'||typeof mob138!=='function')return null;
 try{return (on138()||olasi&&donus674())&&mob138()?KL138.rt:null;}catch(e){return null;}}
function kucuk674(h){
 const x=h.texture,t=P674.kucuk,y=t&&t.texture;
 if(y&&y.encoding===x.encoding&&y.type===x.type&&y.format===x.format)return t;
 if(t)t.dispose();
 return P674.kucuk=new THREE.WebGLRenderTarget(4,4,{encoding:x.encoding,type:x.type,format:x.format});}
const C674=typeof renderer!=='undefined'&&renderer?renderer.compile:null;
if(!P674.off&&C674){const C0=C674;
 renderer.compile=function(sc,cam){const eski=renderer.getRenderTarget(),masaustu=typeof composer!=='undefined'&&composer&&composer.renderTarget1;
  /* Mobilde dış kodun açıkça seçtiği başka hedefi koru. */
  if(!masaustu&&eski)return C0.apply(this,arguments);
  const h=hedef674(cam);if(!h)return C0.apply(this,arguments);
  /* Zaten doğru renk uzayında (ör. 4×4 sahne provası): hedefi tekrar bağlama. */
  if(eski&&eski.texture.encoding===h.texture.encoding)return C0.apply(this,arguments);
  const yuz=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel();
  renderer.setRenderTarget(masaustu?h:kucuk674(h));try{return C0.apply(this,arguments);}finally{renderer.setRenderTarget(eski,yuz,mip);}};}
/* Mobil netlik de dahil olmak üzere ısınma sahnesi 4×4 gerçek renk uzayına çizilir.
   renderer.render'ın 138 yoluna girmesi, tam boy sahne ve ikinci varyantı
   burada kurması engellenir; asıl oyun render'ı ve gölgelendiricileri değişmez. */
if(!P674.off&&typeof warm17==='function'&&typeof renderer!=='undefined'&&renderer){const w0=warm17;
 warm17=function(){const h=hedef674(camera,true);if(!h)return w0.apply(this,arguments);
  const mobil=!(typeof composer!=='undefined'&&composer);
  const eski=renderer.getRenderTarget(),yuz=renderer.getActiveCubeFace(),mip=renderer.getActiveMipmapLevel(),t=kucuk674(h);
  const kes=renderer.getScissor(new THREE.Vector4()),kesAc=renderer.getScissorTest();
  renderer.setRenderTarget(t);
  try{return w0.apply(this,arguments);}finally{
   renderer.setRenderTarget(eski,yuz,mip);
   if(!eski){renderer.setScissor(kes);renderer.setScissorTest(kesAc);}
   /* 138'in son ekran programı da kartın altında hazırlansın; tam boy sahne çizme. */
   if(!eski&&mobil&&typeof KL138!=='undefined'){
    const mesgul=KL138.busy;
    try{
     /* Ekran programının hedefi gerçekten ekran olmalı: r147, sRGB
        dokulu bir hedefi bile ekranla aynı program saymayabilir. Tek
        piksellik scissor korunur, 138/706 araya tam boy hedef sokamaz. */
     KL138.busy=true;renderer.setScissor(0,0,1,1);renderer.setScissorTest(true);
     if(donus674()&&C674){C674.call(renderer,scene,camera);renderer.render(scene,camera);}
     if(KL138.qs&&KL138.qc){
      const u=KL138.mu&&KL138.mu.tDiffuse;
      if(u){const d=u.value;u.value=t.texture;try{renderer.render(KL138.qs,KL138.qc);}finally{u.value=d;}}
      else renderer.compile(KL138.qs,KL138.qc);
     }
    }catch(e){}finally{KL138.busy=mesgul;renderer.setScissor(kes);renderer.setScissorTest(kesAc);}
   }
  }};}
/* Kare hızı düşünce kademe (69, 145) birleştiriciyi tümden kaldırıyordu: çizim hedefi değişince bütün sahne o anda yeniden derlenir, donma tam yavaşlarken gelirdi.
   Birleştirici kalır, yalnız parlama geçidi kapanır, çoklu örneklemenin yerini FXAA alır. */
if(!P674.off&&typeof fgApply==='function'){const f0=fgApply;
 fgApply=function(){const r=f0.apply(this,arguments);try{
  const geri=!composer&&FGOV.comp;if(geri){composer=FGOV.comp;FGOV.comp=null;}
  if(composer){for(const p of composer.passes)if(p.isUnrealBloom674||(p.isUnrealBloom674=THREE.UnrealBloomPass&&p instanceof THREE.UnrealBloomPass))p.enabled=FGOV.lv<1;
   const A=composer.renderTarget1,B=composer.renderTarget2;if(P674.ornek==null)P674.ornek=A.samples||0;const n=FGOV.lv>=1?0:P674.ornek;if(P674.ornek&&composer.fx10)composer.fx10.enabled=!n;/* örnekleme gidince kenarı FXAA yumuşatır */
   if(A.samples!==n){A.samples=B.samples=n;A.dispose();B.dispose();}
   if(geri){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(innerWidth,innerHeight);}}
 }catch(e){P674.fgHata=String(e);}return r;};}
/* 3 · Ölürken saydamlaşan düşman yeni program ister: iki hali de kata girişte derlenir */
const SC674=new THREE.Scene();SC674.matrixAutoUpdate=false;
function isit674(cok){
 if(typeof lights17!=='function')return;const t0=performance.now();let n=0,isik=null;
 // Within this one synchronous pass, shared materials frequently repeat the
 // very same warmed signature. Only default keys/fixed x671 wrappers qualify.
 // Every dynamic key or actual compile invalidates the local observation.
 // Eight dynamic misses without a reuse disable memoization for this pass only.
 let seen=new Map(),miss=0;const nativeKey=THREE.Material.prototype.customProgramCacheKey,nativeString=nativeKey.toString;
 const uncached=o=>{if(n>=cok||!o.isMesh||!o.material||Array.isArray(o.material))return;const m=o.material;if(m.transparent)return;
   const k=[m.type,m.customProgramCacheKey?.().length>90?m.customProgramCacheKey().slice(0,90):m.customProgramCacheKey?.(),!!m.map,!!m.normalMap,!!m.emissiveMap,!!m.roughnessMap,m.vertexColors,m.side,m.flatShading,!!o.isSkinnedMesh,!!o.receiveShadow].join('|');
   if(P674.gor.has(k))return;P674.gor.add(k);n++;if(!isik){isik=lights17();SC674.fog=scene.fog;SC674.environment=scene.environment;}
   const yer=o.children;o.children=[];SC674.children=isik.concat([o]);
   try{m.transparent=true;renderer.compile(SC674,camera);tut674();}catch(x){}finally{m.transparent=false;try{renderer.compile(SC674,camera);}catch(x){}o.children=yer;SC674.children=[];}
   P674.isin++;};
 for(const e of Z.enemies){const r=e.rig&&e.rig.root;if(!r||e.dead)continue;
  r.traverse(!seen?uncached:o=>{if(n>=cok||!o.isMesh||!o.material||Array.isArray(o.material))return;const m=o.material;if(m.transparent)return;
   let fn,stable=false,bit=0,v,same=false,hook;
   if(seen){fn=m.customProgramCacheKey;stable=fn&&(fn.sabit671===true||fn===nativeKey&&typeof m.onBeforeCompile==='function'&&m.onBeforeCompile.toString===nativeString);
   if(stable){hook=m.onBeforeCompile;bit=1<<((o.isSkinnedMesh?2:0)+(o.receiveShadow?1:0));v=seen.get(m);
    same=v&&v.fn===fn&&v.hook===hook&&v.type===m.type&&v.map===!!m.map&&v.normal===!!m.normalMap&&v.emissive===!!m.emissiveMap&&v.rough===!!m.roughnessMap&&v.vc===m.vertexColors&&v.side===m.side&&v.flat===m.flatShading;
    if(same&&(v.mask&bit)){miss=0;return;}
   }else{if(seen.size)seen.clear();if(++miss>=8)seen=null;}}
   const k=[m.type,m.customProgramCacheKey?.().length>90?m.customProgramCacheKey().slice(0,90):m.customProgramCacheKey?.(),!!m.map,!!m.normalMap,!!m.emissiveMap,!!m.roughnessMap,m.vertexColors,m.side,m.flatShading,!!o.isSkinnedMesh,!!o.receiveShadow].join('|');
   if(P674.gor.has(k)){if(stable){if(same)v.mask|=bit;else seen.set(m,{fn,hook,type:m.type,map:!!m.map,normal:!!m.normalMap,emissive:!!m.emissiveMap,rough:!!m.roughnessMap,vc:m.vertexColors,side:m.side,flat:m.flatShading,mask:bit});}return;}
   P674.gor.add(k);n++;if(!isik){isik=lights17();SC674.fog=scene.fog;SC674.environment=scene.environment;}
   const yer=o.children;o.children=[];SC674.children=isik.concat([o]);
   try{m.transparent=true;renderer.compile(SC674,camera);tut674();}catch(x){}finally{m.transparent=false;try{renderer.compile(SC674,camera);}catch(x){}o.children=yer;SC674.children=[];if(seen)seen.clear();}
   P674.isin++;});
  if(n>=cok)break;}
 if(n)P674.ms+=performance.now()-t0;}
/* 4 · Vuruş, düello ve ölüm efektlerinin düz malzemeleri: ilk vuruşta değil girişte derlenir */
function efekt674(){if(typeof lights17!=='function')return;const t0=performance.now(),g=new THREE.PlaneGeometry(1,1),L=[],at=[];
 g.setAttribute('color',new THREE.Float32BufferAttribute(new Float32Array(12).fill(1),3));
 const doku=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);doku.needsUpdate=true;
 const ek=(m,k)=>{at.push(m);let o;if(k==='I'){o=new THREE.InstancedMesh(g,m,1);o.setColorAt(0,new THREE.Color(1,1,1));}else o=k==='S'?new THREE.Sprite(m):k==='L'?new THREE.Line(g,m):new THREE.Mesh(g,m);L.push(o);};
 for(const transparent of [true,false])for(const side of [THREE.FrontSide,THREE.DoubleSide]){
  for(const map of [null,doku])ek(new THREE.MeshBasicMaterial({transparent,side,map}));
  ek(new THREE.MeshBasicMaterial({transparent,side}),'I');ek(new THREE.MeshLambertMaterial({transparent,side}));}
 for(const map of [null,doku])ek(new THREE.SpriteMaterial({map}),'S');
 for(const vertexColors of [false,true])ek(new THREE.LineBasicMaterial({transparent:true,vertexColors}),'L');
 SC674.fog=scene.fog;SC674.environment=scene.environment;SC674.children=lights17().concat(L);
 try{renderer.compile(SC674,camera);tut674();}finally{SC674.children=[];for(const m of at)m.dispose();for(const o of L)o.isInstancedMesh&&o.dispose();g.dispose();doku.dispose();}
 P674.ms+=performance.now()-t0;}
/* 5 · Bestiyar (635) birleşik gövdeyi söküp yeni parçalar takıyor, geri birleştirmiyordu: düşman başına 6-54 çizim.
   Görünüm oturunca parçalar yine malzeme başına tek ağa iner; seçkin/patron dış hattı aynı renk ve kalınlıkla yeniden kurulur. */
function birles674(r){r.p674=(r.p674||0)+1;const kab=[];let kal=0;
 r.root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.userData.ol===1&&o.material&&o.material.side===THREE.BackSide&&o.material.isMeshBasicMaterial){kab.push(o);kal=o.scale.x-1;}});
 const yer=kab.map(o=>o.parent),renk=r.ol;for(const o of kab)o.parent.remove(o);
 sk17(r);if(!r.sk17){kab.forEach((o,i)=>yer[i].add(o));return;}
 P674.bir++;if(kab.length){r.ol=null;outline(r,renk,kal);}
 if(MODE==='play'&&typeof warmRig17==='function')warmRig17(r);}
function birlesT674(){if(!Z||!Z.enemies||typeof sk17!=='function')return;const t0=performance.now();
 for(const e of Z.enemies){const r=e.rig;if(!r||r.sk17||r.gm||e.dead||(r.p674|0)>2||!r.root.parent||(typeof e.wound==='object'&&e.wound))continue;
  if(r.z674!==1){r.z674=1;continue;}/* en az bir kare bekle: doğuş zinciri görünümü bitirsin */
  birles674(r);if(performance.now()-t0>(P674.yeni>0?8:2.5))break;}
 if(P674.yeni>0)P674.yeni--;}
if(!P674.off){
 renderer.domElement.addEventListener('webglcontextrestored',()=>{P674.tut=0;P674.gor.clear();});
 XTICK.push(()=>{try{birlesT674();}catch(e){P674.err=String(e);}});
 XTICK.push(()=>{if(!Z||!Z.enemies)return;const t=performance.now();
  try{if(P674.z!==Z){P674.z=Z;P674.gor.clear();P674.bekle=3;P674.yeni=90;P674.t=t+500;return;}
   if(P674.bekle>0){if(--P674.bekle===0){tut674();efekt674();isit674(24);tut674();}return;}/* yükleme perdesi arkasında, girişten 3 kare sonra */
   if(t<P674.t||!nobet1084())return;P674.t=t+500;tut674();isit674(1);}catch(e){P674.err=String(e);}});}
/* 6 · 63 tabanı (Emre: oyun 63'ün altına düşmesin). Ekran 63 Hz'den hızlıysa kare hızı asla 60'a sabitlenmez; düşen şey 3B tamponun çözünürlüğüdür (arayüz tam çözünürlükte kalır).
   Eskiden: 90/120/144 Hz ekranda ilk zorlanmada hedef 60'a iniyordu; Ultra'da çözünürlük kilidi (138) GPU yetişmese de hiç inmiyordu; yönetici ancak 56,5 altında uyanıyordu.
   60 Hz ekranda fiziksel sınır 60'tır: orada taban 58,5. Pil tasarrufu, TV ve SET.taban63=false dışarıda. */
const T63={s:1,adim:[1,.9,.8,.71,.63,.56],i:0,bad:0,good:0,hold:0,need:32,up:0,t0:0,kayit:0,ac:false};
if(!P674.off&&typeof fgApply==='function'&&typeof hzPick64==='function'&&typeof lock138==='function'){
 const acik=()=>SET.taban63!==false&&!SET.bat&&!SET.bat14&&!TV10&&!renderSafe03,hizli=()=>HZ64.disp>63;
 T63.taban=()=>hizli()&&(SET.hz64||'oto')!=='60'?65.5:58.5;/* uyanma eşiği: 63'e değmeden davranır */
 try{const v=+localStorage.getItem('km_t63');if(v>0&&v<T63.adim.length&&acik()){T63.i=Math.max(0,v-1);T63.s=T63.adim[T63.i];}}catch(e){}/* geçen oturumda öğrenilen yerin bir üstünden başla */
 {const l0=hzLadder64;hzLadder64=function(){if(!acik()||!hizli())return l0.apply(this,arguments);const L=[];for(let k=1;k<4;k++){const t=Math.round(HZ64.disp/k*10)/10;if(t<63)break;L.push(t);}return L;};}
 {const d0=hzDown64;hzDown64=function(){if(acik()&&hizli()&&HZ64.r+1>=hzLadder64().length){HZ64.low=0;return;}return d0.apply(this,arguments);};}
 {const b0=dprBase10;dprBase10=function(){const v=b0.apply(this,arguments);return acik()&&T63.s<1&&!lock138()?Math.max(Math.min(v,.8),v*T63.s):v;};}
 /* Ultra kilidi yerel DPR dışını reddeder: ölçek yalnız buradan geçer */
 {const l0=lock138;lock138=function(){return !T63.ac&&l0.apply(this,arguments);};
  const p0=renderer.setPixelRatio;renderer.setPixelRatio=function(v){if(acik()&&T63.s<1&&l0()){const n=Math.min(devicePixelRatio||1,3);T63.ac=true;try{return p0.call(this,Math.max(Math.min(n,.8),n*T63.s));}finally{T63.ac=false;}}return p0.apply(this,arguments);};
  /* birleştirici de aynı oranı alsın */
  const f0=fgApply;fgApply=function(){const r=f0.apply(this,arguments);if(T63.s<1&&composer&&l0()&&acik()){composer.setPixelRatio(renderer.getPixelRatio());composer.setSize(innerWidth,innerHeight);}return r;};}
 T63.tik=(now,fps)=>{
  if(!acik()){if(T63.i){T63.i=0;T63.s=1;fgApply();}return;}
  if(now<FGOV.grace||now<T63.hold)return;
  if(auto474()&&AND474.step<AND474.budget.length-1&&!T63.i)return;/* Android otomatiği önce kendi basamaklarını kullanır */
  const t=T63.taban(),son=T63.adim.length-1;
  if(fps<t){T63.good=0;if(++T63.bad<(fps<t*.85?1:2))return;T63.bad=0;
   if(T63.i<son){/* gereken alan oranını hesapla, tek hamlede in: art arda tampon kurmak da takılmadır */
    const ist=T63.s*Math.sqrt(fps/(t+4));let i=T63.i+1;while(i<son&&T63.adim[i]>ist)i++;
    if(now-T63.up<20000)T63.need=Math.min(480,T63.need*2);T63.i=i;T63.s=T63.adim[i];}
   else if(FGOV.lv<FG_PR.length-1)FGOV.lv++;else return;
   T63.hold=now+1600;FGOV.lockUp=now+6000;queueQuality69();}
  else{T63.bad=0;const bol=hizli()?Math.min(FGOV.hz*.97,t*1.22):59.2;
   if(T63.i&&FGOV.lv===0&&fps>=bol){if(++T63.good>=T63.need){T63.good=0;T63.i--;T63.s=T63.adim[T63.i];T63.up=now;T63.hold=now+1600;queueQuality69();}}else T63.good=0;
   if(now-T63.up>180000)T63.need=32;}
  if(now-T63.kayit>20000){T63.kayit=now;try{T63.i?localStorage.setItem('km_t63',String(T63.i)):localStorage.removeItem('km_t63');}catch(e){}}};
 setInterval(()=>{if(MODE!=='play'||document.hidden||PANEL||wake10.native||GFX69.lost)return;T63.tik(performance.now(),1000/FGOV.ema);},300);
 if(T63.i)setTimeout(fgApply,0);
}
