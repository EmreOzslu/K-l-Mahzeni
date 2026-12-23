/* 1014 · Kare bekçisi: oyun hiçbir karede ekran kartını, sayfayı ya da saatini beklemez.
   Derleme  Oyunun ortasında ilk kez görülen malzemenin gölgelendiricisi arka planda derlenir; bitene kadar yalnız o parça çizilmez (birkaç kare).
            Eskiden three.js bitmesini bekler, bütün oyun donardı. Bağlantı noktaları tools/build.py THREE_YAMA'da. Yalnız ana sahnenin çiziminde geçerlidir;
            portre, kart altı hazırlık ve daha önce çizilmiş malzeme eskisi gibi beklenir (hiçbir şey gözünün önünde kaybolmaz).
   Saat     Tarayıcının kare damgası birkaç ms oynar, hareket de onunla titrerdi. Damga ekranın gerçek aralığının katına yuvarlanır; toplam süre değişmez.
   Panel    Panelin sayfaya kurulduğu iki karede donmuş dünya yeniden çizilmez: iki ağır iş aynı kareye binmez. Ortak oyunda dokunulmaz.
   Soylar   Olaylarla gelen düşmanlar (goblin, mimik, iri, hortlak, 716 soyları…) ve oyun sırasında hazırlıksız yakalanan her tür yükleme kartında kurulur (754 okur).
   Kapatma: ?c1014=0 (hepsi) */
const KARE1014=(()=>{
 const off=/[?&]c1014=0\b/.test(location.search),S={off,cizim:0,atlanan:0,program:0,beklenen:0,f:0,panel:0,saat:0,yeni:[]};
 const gl=typeof renderer!=='undefined'&&renderer?renderer.getContext():null,X=(()=>{try{return gl&&gl.getExtension('KHR_parallel_shader_compile');}catch(e){return null;}})();
 /* true: bu parça bu karede çizilmesin */
 if(!off&&gl)self.KM1014=(p,once,sc)=>{
  if(!S.cizim||sc!==scene||once&&once!==p){if(S.cizim&&sc===scene)S.beklenen++;p.h1014=1;return false;}
  if(p.k1014===S.f)return true;
  if(!p.t1014){p.t1014=performance.now();S.program++;}
  const ge=performance.now()-p.t1014;let bitti=ge>180;/* eklenti yoksa sorulamaz: derlemeye süre tanınır */if(X)try{bitti=gl.getProgramParameter(p.program,X.COMPLETION_STATUS_KHR);}catch(e){}
  if(bitti||ge>2500){p.h1014=1;return false;}
  p.k1014=S.f;S.atlanan++;return true;};
 if(!off&&typeof render==='function'){
  const kart=()=>typeof AKICI754!=='undefined'&&AKICI754.S.on;let acik=null;
  const _r=render;render=function(){S.f++;
   if(PANEL!==acik){acik=PANEL;S.panel=acik&&MODE==='play'&&!NET.on&&!kart()?2:0;}
   if(S.panel>0&&PANEL&&!document.hidden){S.panel--;return;}
   const e=S.cizim;S.cizim=MODE==='play'&&!kart()?1:0;try{return _r.apply(this,arguments);}finally{S.cizim=e;}};
  /* saat: v ekran aralığının tam katlarıyla ilerler, gerçek damgaya yavaşça yaklaşır; gerçek takılmada olduğu gibi bırakılır */
  let v=0,g=0;const _l=loop;loop=function(now){const vs=HZ64.vs;
   if(vs>2&&g){const d=now-g,k=Math.round(d/vs);if(k>=1&&k<=4&&Math.abs(d-k*vs)<vs*.3){v+=k*vs;const f=now-v;if(Math.abs(f)>vs*.6)v=now;else{v+=f*.04;S.saat++;}}else v=now;}else v=now;
   g=now;return _l.call(this,v);};
  /* öğrenen liste: oyun sırasında ilk kez gelen tür bir sonraki kartta hazırlanır */
  const A='km_tur1014',oku=()=>{try{const L=JSON.parse(localStorage.getItem(A)||'[]');return Array.isArray(L)?L.filter(t=>typeof t==='string'&&ENEMY[t]).slice(-16):[];}catch(e){return[];}},gor=new Set();
  S.turler=()=>[...new Set(['goblin','brute','mimic','kulsutun','crawler','hound','knight','zombie','ghoul','bomber',...Object.keys(ENEMY).filter(k=>/716$/.test(k)),...oku()])].filter(t=>ENEMY[t]);
  S.gordu=t=>gor.add(t);
  const _s=spawnEnemy;spawnEnemy=function(z,t){const r=_s.apply(this,arguments);if(!gor.has(t)){gor.add(t);if(MODE==='play'&&z===Z&&Z&&Z.kind==='dungeon'&&!kart()&&!(r&&r.boss)){S.yeni.push(t);try{const L=oku().filter(k=>k!==t);L.push(t);localStorage.setItem(A,JSON.stringify(L.slice(-16)));}catch(e){}}}return r;};}
 return S;})();
