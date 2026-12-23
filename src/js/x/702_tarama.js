/* 702 · Birleştirme taraması: 17'nin 2,5 saniyede bir yaptığı tam sahne taraması (kasabada ~13 ms) yalnız sahneye yeni kök parça
   eklendiyse çalışır. Kat girişindeki taramalar aynen kalır. Web paketi bu taramayı zaten kaldırır; bu, kaynak ve Android içindir.
   (99zzzzzzz_fps17.js metni paketleyici çapasıdır, bu yüzden dışarıdan sarılır.) Kapatma: ?c702=0
   Oyun sürerken gelen tarama ayrıca karelere bölünür (kare başına ~1,5 ms): birleşene kadar parçalar tek tek çizilir, görüntü aynıdır. */
if(!/[?&]c702=0\b/.test(location.search)&&typeof dec17==='function'){
 const D={is:null,yine:null,ms:1.5,n:0,kur:0,ek:0,hata:null};window.__km702=()=>({is:!!D.is,n:D.n,kur:D.kur,ek:D.ek,hata:D.hata});
 function* tara(z){const root=z.group,U=root.children.slice(),ex=new Set(),mark=o=>{if(o&&o.isObject3D)o.traverse(x=>ex.add(x));};
  for(const k in z){const A=z[k];if(A&&A.isObject3D&&A!==root){mark(A);yield;continue;}if(!Array.isArray(A)||!DEC17.DYN.test(k))continue;
   for(const it of A.slice()){if(!it||typeof it!=='object')continue;if(it.isObject3D)mark(it);else for(const f in it){const v=it[f];if(v&&v.isObject3D)mark(v);else if(v&&v.root&&v.root.isObject3D)mark(v.root);}yield;}}
  const by=new Map(),cs=DEC17.cell,v=new THREE.Vector3();
  for(const top of U){if(top.parent!==root)continue;if(!top.userData.d17)top.userData.d17=performance.now()|0;if(ex.has(top)||top.isInstancedMesh||top.userData.dec17)continue;
   let rig=false;top.traverse(x=>{if(x.isSkinnedMesh||x.isLight&&x.castShadow||x.isSprite||x.isPoints)rig=true;});if(rig){yield;continue;}
   let ilk=true;top.traverse(m=>{if(ex.has(m)||m.layers.mask!==1||m.userData.dec17||!decOk17(m,root))return;if(ilk){ilk=false;top.updateMatrixWorld(true);}v.setFromMatrixPosition(m.matrixWorld);
    const k=Math.floor(v.x/cs)+','+Math.floor(v.z/cs)+'|'+decKey17(m.material)+'|'+(m.castShadow?1:0)+(m.receiveShadow?1:0)+'|'+m.renderOrder;(by.get(k)||by.set(k,[]).get(k)).push(m);});yield;}
  for(const L0 of by.values()){if(L0.length<2)continue;/* arada değişmiş olabilir: yeniden bakılır */const k0=decKey17(L0[0].material),L=L0.filter(m=>m.layers.mask===1&&!m.userData.dec17&&decOk17(m,root)&&decKey17(m.material)===k0);if(L.length<2)continue;
   for(const m of L)m.updateWorldMatrix(true,false);
   const c={root,mesh:null,z,L:L.map(m=>({m,p:m.parent,g:m.geometry,t:m.material,k:decKey17(m.material),cl:m.material.color?m.material.color.getHex():0,v:m.geometry.attributes.position.version,e:Float32Array.from(m.matrixWorld.elements)}))};
   decBuild17(c);for(const s of c.L){s.c=c;s.m.layers.set(FPS17.L);if(typeof ashMerged!=='undefined')ashMerged.add(s.m);/* web paketinin işareti (frame-pacing.mjs) */if(z===Z)DEC17.S.push(s);}z.dec17.push(c);DEC17.st.parts+=c.L.length;DEC17.st.meshes++;D.kur++;yield;}}
 XTICK.push(()=>{if(!D.is)return;const z=D.is.z;if(z!==Z||z.group!==D.is.g){D.is=null;return;}const son=performance.now()+D.ms;D.ek++;
  try{let r;do r=D.is.t.next();while(!r.done&&performance.now()<son);if(r.done){D.is=null;if(D.yine===z){D.yine=null;D.is={z,g:z.group,t:tara(z)};}}}catch(e){D.is=null;D.hata=String(e);console.warn('702',e);}});
 const tam=dec17,_d=function(z){/* ilk birleştirme (bölgeye giriş, yükleme) tek seferde; sonrakiler dilimli */
  if(!z||!z.group||z!==Z||MODE!=='play'||!z.dec17||!z.dec17.length||SET.dec17===false||typeof AKICI754!=='undefined'&&AKICI754.S.on)return tam.apply(this,arguments);
  if(D.is&&D.is.z===z){D.yine=z;return;}D.n++;D.yine=null;D.is={z,g:z.group,t:tara(z)};};
 let z0=null,n0=-1,t0=0;
 dec17=function(z){if(!z||!z.group)return _d.apply(this,arguments);
  const n=z.group.children.length-(z.decals?z.decals.length:0),t=performance.now();
  if(z===z0&&n<=n0&&t-t0>9000&&t-t0<40000){n0=n;return;}
  if(z!==z0||t-t0>=40000)t0=t;z0=z;n0=n;return _d.apply(this,arguments);};}
