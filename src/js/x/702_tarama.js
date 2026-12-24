/* 702 · Birleştirme taraması: 17'nin 2,5 saniyede bir yaptığı tam sahne taraması (kasabada ~13 ms) yalnız sahneye yeni kök parça
   eklendiyse çalışır. Kat girişindeki taramalar aynen kalır. Web paketi bu taramayı zaten kaldırır; bu, kaynak ve Android içindir.
   (99zzzzzzz_fps17.js metni paketleyici çapasıdır, bu yüzden dışarıdan sarılır.) Kapatma: ?c702=0
   Oyun sürerken gelen tarama ayrıca karelere bölünür (kare başına ~1,5 ms): birleşene kadar parçalar tek tek çizilir, görüntü aynıdır. */
if(!/[?&]c702=0\b/.test(location.search)&&typeof dec17==='function'){
 const D={is:null,yine:null,ms:1.5,n:0,kur:0,ek:0,hata:null};window.__km702=()=>({is:!!D.is,n:D.n,kur:D.kur,ek:D.ek,hata:D.hata});
 function* tara(z){const root=z.group,U=root.children.slice(),ex=new Set(),mark=o=>{if(o&&o.isObject3D)o.traverse(x=>ex.add(x));};
  for(const k in z){const A=z[k];if(A&&A.isObject3D&&A!==root){mark(A);yield;continue;}if(!Array.isArray(A)||!DEC17.DYN.test(k))continue;
   for(const it of A.slice()){if(!it||typeof it!=='object')continue;if(it.isObject3D)mark(it);else for(const f in it){const v=it[f];if(v&&v.isObject3D)mark(v);else if(v&&v.root&&v.root.isObject3D)mark(v.root);}yield;}}
  const by=new Map(),cs=DEC17.cell,v=new THREE.Vector3(),aday=[];
  /* Statik dalı iki kez gezme; iskelet/ışık bulunduğunda kalan dalı da tarama. */
  function adayTara(m){if(m.isSkinnedMesh||m.isLight&&m.castShadow||m.isSprite||m.isPoints)return false;
   if(!ex.has(m)&&m.layers.mask===1&&!m.userData.dec17&&decOk17(m,root))aday.push(m);
   const C=m.children;for(let i=0;i<C.length;i++)if(!adayTara(C[i]))return false;return true;}

  for(const top of U){if(top.parent!==root)continue;if(!top.userData.d17)top.userData.d17=performance.now()|0;if(ex.has(top)||top.isInstancedMesh||top.userData.dec17)continue;
   aday.length=0;if(!adayTara(top)){yield;continue;}if(aday.length)top.updateMatrixWorld(true);
   for(const m of aday){v.setFromMatrixPosition(m.matrixWorld);const x=Math.floor(v.x/cs),y=Math.floor(v.z/cs),mat=decKey17(m.material),cast=m.castShadow,receive=m.receiveShadow,order=m.renderOrder,k=x+','+y+'|'+mat+'|'+(cast?1:0)+(receive?1:0)+'|'+order;let g=by.get(k);if(!g){g={L:[],x,y,mat,cast,receive,order};by.set(k,g);}g.L.push(m);}yield;}
  for(const g of by.values()){const L=g.L;if(L.length<2)continue;/* arada değişmiş olabilir: konum, katman ve malzeme tekrar doğrulanır */
   let n=0;for(let i=0;i<L.length;i++){const m=L[i];if(m.layers.mask!==1||m.userData.dec17||!decOk17(m,root)||m.castShadow!==g.cast||m.receiveShadow!==g.receive||m.renderOrder!==g.order||decKey17(m.material)!==g.mat)continue;
    m.updateWorldMatrix(true,false);v.setFromMatrixPosition(m.matrixWorld);if(Math.floor(v.x/cs)!==g.x||Math.floor(v.z/cs)!==g.y)continue;L[n++]=m;}L.length=n;if(n<2)continue;
   const c={root,mesh:null,z,L:L.map(m=>({m,p:m.parent,g:m.geometry,t:m.material,k:g.mat,cl:m.material.color?m.material.color.getHex():0,v:m.geometry.attributes.position.version,e:Float32Array.from(m.matrixWorld.elements)}))};
   decBuild17(c);for(const s of c.L){s.c=c;s.m.layers.set(FPS17.L);if(typeof ashMerged!=='undefined')ashMerged.add(s.m);/* web paketinin işareti (frame-pacing.mjs) */if(z===Z)DEC17.S.push(s);}z.dec17.push(c);DEC17.st.parts+=c.L.length;DEC17.st.meshes++;D.kur++;yield;}}
 const vazgec=()=>{D.is=null;D.yine=null;};
 XTICK.push(()=>{if(!D.is)return;const z=D.is.z;if(z!==Z||z.group!==D.is.g||MODE!=='play'||SET.dec17===false||typeof AKICI754!=='undefined'&&AKICI754.S.on){vazgec();return;}const son=performance.now()+D.ms;D.ek++;
  try{let r;do r=D.is.t.next();while(!r.done&&performance.now()<son);if(r.done){D.is=null;if(D.yine===z){D.yine=null;D.is={z,g:z.group,t:tara(z)};}}}catch(e){vazgec();D.hata=String(e);console.warn('702',e);}});
 const tam=dec17,_d=function(z){/* ilk birleştirme (bölgeye giriş, yükleme) tek seferde; sonrakiler dilimli */
  if(!z||!z.group||z!==Z||MODE!=='play'||!z.dec17||!z.dec17.length||SET.dec17===false||typeof AKICI754!=='undefined'&&AKICI754.S.on)return tam.apply(this,arguments);
  if(D.is&&D.is.z===z&&D.is.g===z.group){D.yine=z;return;}D.n++;D.yine=null;D.is={z,g:z.group,t:tara(z)};};
 let z0=null,g0=null,t0=0,onceki=new WeakSet();
 const kokAday=o=>o.geometry!==(typeof decalGeo==='undefined'?null:decalGeo)&&!o.userData.dec17;
 dec17=function(z){if(!z||!z.group)return _d.apply(this,arguments);
  const g=z.group,t=performance.now();
  /* Eşit sayıda kök değişse bile yeni dekor gözden kaçmasın. Leke ve birleşmiş ağ aday değildir. */
  if(z===z0&&g===g0&&t-t0>9000&&t-t0<40000&&!g.children.some(o=>kokAday(o)&&!onceki.has(o)))return;
  if(z!==z0||g!==g0||t-t0>=40000)t0=t;z0=z;g0=g;onceki=new WeakSet();for(const o of g.children)if(kokAday(o))onceki.add(o);return _d.apply(this,arguments);};}
