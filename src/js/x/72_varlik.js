/* ================= VARLIK72 · Atölye varlıkları: oyun içi kayıt defteri (Varlık Atölyesi · 73_atolye ile tasarlanan .kmvarlik.json) =================
 Kaynaklar: (1) depo: assets/varlik/index.json → listelenen dosyalar (tools/varlik.py ekler); (2) bu cihaz: atölyede "Oyunda dene" denen taslaklar.
 Bağlantılar:
  • silah: BASES.weapon'a temel eşya olarak girer (ad, silah tipi m, sınıf, kademe t, statlar) → normal ganimet olarak düşer;
    o temel kuşanılınca weaponMesh atölye modelini ele oturtur (kabza orijinde, namlu +Y → oyunda +Z). "Elde dene" önizlemesi de buradan.
  • dekor: seçilen bölümlerin zindan odalarına duvar dibine yerleşir (oda başına sıklık), kırılabilir işaretliyse kırılabilir dekor olur.
    Yerleşim hash2 ile (oyunun rastgele akışını tüketmez → yerel denemeler çevrimiçi haritayı bozmaz).
  • yerine geçme (meta.yerine): 'glb:<ad>' o GLB'nin oyundaki her kullanımı · 'silah:<tip>' o tipteki tüm silahlar · 'prop:<tür>' o prosedürel eşya.
    Atölyenin "Oyundan al"ı bunları kurar; meta.kaynak {k ölçek, c kayma} düzenleme ölçeğinden oyunun kendi çerçevesine geri çevirir.
  • kalkan / miğfer / zırh parçası / ganimet: kimlik kartı saklanır; oyun bağlantısı dosya geldiğinde eklenir.
 Kare başına iş yok (yalnız kuşanma ve kat üretiminde). Kapatma: SET.varlik72=false. ================= */
const VK72={list:[],by:{},byBase:{},over:{},noOver:false,noPlace:false,cur:null,preview:null,on:()=>!(typeof SET!=='undefined'&&SET.varlik72===false),
 MAT:{metal:{m:.8,r:.35},ahsap:{m:0,r:.85},tas:{m:0,r:.95},kemik:{m:0,r:.7},kumas:{m:0,r:1},deri:{m:.05,r:.75},altin:{m:.9,r:.3},isik:{glow:1}}};
function b64buf72(s){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u.buffer;}
/* oyun hali: malzeme grubu başına ayrı geometri (tek malzemeli ağlar: setWeapon dispose zinciri dizi malzeme kaldırmaz) */
function vkParts72(a){if(a._p)return a._p;const M=a.mesh,P=new Float32Array(b64buf72(M.p)),C=new Uint8Array(b64buf72(M.c)),I=M.i32?new Uint32Array(b64buf72(M.i)):new Uint16Array(b64buf72(M.i));
 a._p=(M.g&&M.g.length?M.g:[{s:0,n:I.length,mat:'tas',flat:0}]).map(gr=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('color',new THREE.BufferAttribute(C,3,true));
  g.setIndex(new THREE.BufferAttribute(I.slice(gr.s,gr.s+gr.n),1));g.computeVertexNormals();g.computeBoundingSphere();return{g,mat:gr.mat,flat:!!gr.flat};});return a._p;}
function vkMat72(k,flat){const d=VK72.MAT[k]||VK72.MAT.tas;if(d.glow)return new THREE.MeshBasicMaterial({vertexColors:true});return new THREE.MeshStandardMaterial({vertexColors:true,metalness:d.m,roughness:d.r,flatShading:!!flat});}
function vkMesh72(a){const g=new THREE.Group();for(const p of vkParts72(a)){const m=new THREE.Mesh(p.g,vkMat72(p.mat,p.flat));m.castShadow=true;g.add(m);}g.userData.vk72=a.id;return g;}
/* yerine geçme: GLB girdisi (oyunun GLBW biçimi: {scene, box}); sahne GLB'nin kendi çerçevesinde → placeGLB hesapları aynen işler */
function vkGlbEnt72(a){if(a._ge)return a._ge;const K=(a.meta&&a.meta.kaynak)||{},s=new THREE.Group(),w=vkMesh72(a);w.scale.setScalar(1/(K.k||1));if(K.c)w.position.fromArray(K.c);s.add(w);s.updateMatrixWorld(true);
 return a._ge={scene:s,box:new THREE.Box3().setFromObject(s),vk:a.id};}
function vkOverOn72(a){const k=a.meta.yerine;VK72.over[k]=a;if(k.startsWith('glb:')&&typeof GLBW!=='undefined'){const n=k.slice(4),e=vkGlbEnt72(a);GLBW[n]=e;GLBC[n]=Promise.resolve(e);}}
function vkOverOff72(a){const k=a&&a.meta&&a.meta.yerine;if(!k||VK72.over[k]!==a)return;delete VK72.over[k];if(k.startsWith('glb:')&&typeof GLBW!=='undefined'){const n=k.slice(4);if(GLBW[n]&&GLBW[n].vk===a.id){delete GLBW[n];delete GLBC[n];}}}
/* kayıt */
function vkAdd72(a,yerel){try{if(!a||a.fmt!=='kmvarlik'||!a.id)return false;if(VK72.by[a.id]){const o=VK72.by[a.id];VK72.list.splice(VK72.list.indexOf(o),1);vkOverOff72(o);if(o.tur==='silah'&&o.ad&&VK72.byBase[o.ad]===o)delete VK72.byBase[o.ad];}
 a._p=null;a._ge=null;a.yerel=!!yerel;VK72.by[a.id]=a;VK72.list.push(a);const m=a.meta||{};if(m.yerine){vkOverOn72(a);return true;}
 if(a.tur==='silah'&&a.ad){const B={n:a.ad,m:m.m||'sword',t:m.t|0,vk:a.id};if(m.cls)B.cls=m.cls;const I={};const iv=m.imp||{};for(const k in iv){const v=iv[k];if(Array.isArray(v)&&v.length===2&&(v[0]||v[1]))I[k]=[+v[0],+v[1]];}
  if(!Object.keys(I).length)I.physFlat=[3,6];B.imp=I;const W=BASES.weapon,ix=W.findIndex(b=>b.n===B.n);if(ix>=0)W[ix]=B;else W.push(B);VK72.byBase[a.ad]=a;}
 return true;}catch(e){console.warn('varlik72',e);return false;}}
function vkDel72(id){const a=VK72.by[id];if(!a)return;vkOverOff72(a);VK72.list.splice(VK72.list.indexOf(a),1);delete VK72.by[id];if(a.tur==='silah'){delete VK72.byBase[a.ad];const W=BASES.weapon,ix=W.findIndex(b=>b.vk===id);if(ix>=0)W.splice(ix,1);}}
/* depo varlıkları */
(function vkLoad72(){try{if(!VK72.on()||typeof fetch!=='function'||typeof ASSET_BASE==='undefined')return;const B=ASSET_BASE+'varlik/';
 fetch(B+'index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(ix=>{if(!ix||!Array.isArray(ix.list))return;
  ix.list.forEach(f=>fetch(B+f).then(r=>r.ok?r.json():null).then(a=>{if(a&&!(VK72.by[a.id]&&VK72.by[a.id].yerel))vkAdd72(a,false);}).catch(()=>{}));}).catch(()=>{});}catch(e){}})();
/* bu cihazdaki denemeler (atölye kütüphanesi, test işaretli) */
function vkIdb72(fn){try{const q=indexedDB.open('km_atolye73',1);q.onupgradeneeded=()=>{q.result.createObjectStore('docs',{keyPath:'id'});};q.onsuccess=()=>fn(q.result);q.onerror=()=>{};}catch(e){}}
vkIdb72(db=>{try{const r=db.transaction('docs').objectStore('docs').getAll();r.onsuccess=()=>{for(const d of r.result||[])if(d&&d.test&&d.file)vkAdd72(d.file,true);};}catch(e){}});
/* silah: kuşanılan temel (ya da önizleme) atölye varlığıysa modeli ele oturt */
{const _sw=setWeapon;setWeapon=function(r,m,col){const pr=VK72.cur;try{VK72.cur=null;if(VK72.on()&&r&&typeof P!=='undefined'&&P&&r===P.rig)VK72.cur=VK72.preview||(P.eq&&P.eq.weapon&&VK72.byBase[P.eq.weapon.base])||null;return _sw.apply(this,arguments);}finally{VK72.cur=pr;}};}
{const _wm=weaponMesh;weaponMesh=function(m,col){const a=VK72.cur||(!VK72.noOver&&VK72.over['silah:'+(m||'sword')])||null;if(!a||!a.mesh)return _wm.apply(this,arguments);try{const g=new THREE.Group(),w=vkMesh72(a);w.rotation.x=Math.PI/2;w.userData.keep=1;g.add(w);g.userData.vk72=a.id;return g;}catch(e){console.warn('varlik72 silah',e);return _wm.apply(this,arguments);}};}
function vkTry72(a){if(!P||!P.rig)return false;VK72.preview=a||null;const m=a&&a.meta&&a.meta.m||(P.eq&&P.eq.weapon&&P.eq.weapon.m)||'sword';try{setWeapon(P.rig,m,0xa8a8b0);P.rig.wkey=a?'vk72':'';}catch(e){}return true;}
/* dekor: zindan odalarına (hash2 ile; oyunun rastgele akışına dokunmaz) */
function vkSpot72(z,r,s){const W=z.W;for(let t=0;t<24;t++){const x=r.x+Math.floor(hash2(s,t,11)*r.w),y=r.y+Math.floor(hash2(s,t,23)*r.h);if(cellAt(z,x,y)!==0)continue;
  for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]])if(cellAt(z,x+dx,y+dy)===1)return{x:x+.5,z:y+.5,nx:dx,nz:dy};}return null;}
{const _dc=decorate;decorate=function(z){const ret=_dc.apply(this,arguments);try{if(!VK72.on()||!z||z.kind==='town'||!z.rooms||!z.group)return ret;
 const L=VK72.list.filter(a=>a.tur==='dekor'&&a.mesh&&!(a.meta&&a.meta.yerine)&&(!(a.meta&&a.meta.bolum&&a.meta.bolum.length)||a.meta.bolum.includes(z.act)));if(!L.length)return ret;const sd=(z.seed|0)^((z.floor|0)*131);
 z.rooms.forEach((rm,i)=>{if(i===0||!rm.w)return;L.forEach((a,j)=>{const m=a.meta||{},hs=hash2(i,j*7+3,sd^hstr(a.id));if(hs>(m.siklik!=null?m.siklik:35)/100)return;const s=vkSpot72(z,rm,(sd+i*977+j*131)|0);if(!s)return;
  const g=vkMesh72(a),sc=(m.olcek||1)*(.9+hash2(i,j,sd)*.2);g.scale.setScalar(sc);const o=m.r!=null?m.r:.35;g.position.set(s.x-s.nx*(.5-o*.6),0,s.z-s.nz*(.5-o*.6));
  g.rotation.y=m.rastDon?hash2(j,i,sd)*6.283:Math.atan2(-s.nx,-s.nz);z.group.add(g);if(m.kir&&z.brk)z.brk.push({x:g.position.x,z:g.position.z,r:o,g,kind:'crate'});});});}catch(e){console.warn('varlik72 dekor',e);}return ret;};}
/* prosedürel eşya yerine geçme: konum, çarpışma, ışık, kırılma aynen kalır; görünen gövde atölye modeli (GLB takası da atlanır) */
{const _pm=propMesh;propMesh=function(kind,z,x,y,nx,nz){const a=!VK72.noOver&&VK72.over['prop:'+kind];if(!a||!a.mesh)return _pm.apply(this,arguments);VK72.noPlace=true;let g;try{g=_pm.apply(this,arguments);}finally{VK72.noPlace=false;}
 try{for(const ch of g.children)ch.visible=false;const w=vkMesh72(a);w.userData.keep=1;w.userData.glb=1;g.add(w);}catch(e){console.warn('varlik72 prop',e);}return g;};}
/* GLB yerine geçme: yükleme yarışında asıl dosya geç gelip üstüne yazmasın */
if(typeof placeGLB==='function'){const _pg=placeGLB;placeGLB=function(g,name){if(VK72.noPlace)return;const a=VK72.over['glb:'+name];if(a&&a.mesh){const e=vkGlbEnt72(a);if(GLBW[name]!==e)GLBW[name]=e;}return _pg.apply(this,arguments);};
 const _lg=loadGLB;loadGLB=function(name){const a=VK72.over['glb:'+name];if(a&&a.mesh){const e=vkGlbEnt72(a);GLBW[name]=e;return Promise.resolve(e);}return _lg.apply(this,arguments);};}
/* ayrı sayfadaki atölyeden "Oyunda dene": ?vkdene=<kimlik> → karaktere girilince eline verilir (silah) ya da bildirilir */
(function(){const m=/[?&]vkdene=([a-z0-9_]+)/.exec(location.search);if(!m||typeof KM_EDITOR!=='undefined')return;const id=m[1];
 const iv=setInterval(()=>{try{if(MODE!=='play'||!P||!P.rig||!VK72.by[id])return;clearInterval(iv);const a=VK72.by[id];
  if(a.meta&&a.meta.yerine)msg('<span style="color:#e0b060">Atölye</span> · '+a.ad+' oyunda <b>'+a.meta.yerine+'</b> yerine geçti (yeni oluşan nesnelerde; kat değiştir)');
  else if(a.tur==='silah'){vkTry72(a);msg('<span style="color:#e0b060">Atölye</span> · '+a.ad+' elinde (deneme)');}else msg('<span style="color:#e0b060">Atölye</span> · '+a.ad+' denemede'+(a.tur==='dekor'?': zindan odalarında çıkar':''));}catch(e){}},1000);
 setTimeout(()=>clearInterval(iv),900000);})();
