/* ================= ATOLYE73 · Varlık Atölyesi: oyunun içinde parça birleştirme + heykel + boya editörü (geliştirici aracı) =================
 Açma: Ayarlar › Geliştirici › Varlık Atölyesi · F9 · adres sonuna ?atolye. Açıkken oyun durur ve çizilmez; atölye yalnız değişince çizer.
 Akış: Yeni (şablon) → Parça modunda ilkel parçaları ekle/taşı/döndür/ölçekle → Heykel modunda biçimlendir → Boya modunda renklendir →
       sağda "Kimlik" sekmesinde ne olduğunu etiketle (silah tipi, sınıf, statlar; dekor bölümleri, sıklık, kırılabilirlik…) →
       Kaydet: <kimlik>.kmvarlik.json indirilir (düzenlenebilir parçalar + heykel + boya + kimlik + 1500 üçgenlik oyun hali) ve kütüphaneye yazılır.
       Dosyayı Claude'a ver: tools/varlik.py ekle → assets/varlik/ → oyunun her yerinde (72_varlik). "Oyunda dene" bu cihazda hemen dener.
 Kontroller: boşlukta sürükle = döndür · iki parmak = kaydır + yakınlaştır · iki parmakla dokun = geri al · fare: sağ tık döndür, orta/Shift kaydır, tekerlek yakınlaştır.
 Kısayollar: Ctrl+Z / Ctrl+Shift+Z · Ctrl+S kaydet · 1 2 3 mod · G R S araç · X Y Z eksen · D çoğalt · M aynala · Del sil · F odakla · [ ] fırça boyu.
 Ölçek: 1 birim = 1 m. Silah: kabza orijinde, namlu +Y (yukarı), yassı yüz kameraya bakar. Dekor: taban y=0, karo 1×1.
 FPS: oyunda kare başına iş yok (yalnız açıkken kendi döngüsü, yalnız değişince çizer). ================= */
const AT73={open:false,doc:null,sel:null,mode:'parca',tool:'tasi',ax:'',snap:true,brush:'ciz',bs:.06,bp:.5,inv:false,sym:true,col:'#c8a878',tab:'parcalar',
 undo:[],redo:[],dirty:true,ui:null,ren:null,scn:null,cam:null,root:null,tgt:new THREE.Vector3(0,.45,0),yaw:.5,pit:.3,dist:2.2,grid:true,ref:false,oyun:null,raf:0,prev:null,uid:0,budget:1500,st:null,g:null,pts:new Map()};
const SOLO73=typeof KM_EDITOR!=='undefined';
const TUR73=[['silah','Silah'],['kalkan','Kalkan'],['migfer','Miğfer'],['zirh','Zırh parçası'],['dekor','Dekor / prop'],['karakter','Karakter (NPC / düşman)'],['esya','Ganimet / eşya']];
const PRIM73=[['kutu','Kutu','▢'],['silindir','Silindir','▮'],['kure','Küre','●'],['koni','Koni','▲'],['halka','Halka','◎'],['kapsul','Kapsül','⬮'],['kama','Kama','◢']];
const MATS73=[['metal','Metal'],['ahsap','Ahşap'],['tas','Taş'],['kemik','Kemik'],['kumas','Kumaş'],['deri','Deri'],['altin','Altın'],['isik','Işıyan']];
const BR73=[['ciz','Çiz','Yüzeyi dışarı çeker (Ters: içeri oyar)'],['sisir','Şişir','Her noktayı kendi yönünde şişirir'],['yumusat','Yumuşat','Pürüzleri düzeltir'],['duz','Düzleştir','Fırça altını tek düzleme yatırır'],['sik','Sıkıştır','Kenarları keskinleştirir'],['cek','Sürükle','Bölgeyi tutup taşı']];
const WM73=[['sword','Kılıç'],['great','Büyük kılıç'],['axe','Balta'],['mace','Gürz'],['hammer','Çekiç'],['dagger','Hançer'],['spear','Mızrak'],['staff','Asa'],['wand','Değnek'],['scythe','Tırpan'],['flail','Döven'],['blades','Hilal bıçak'],['bow','Yay'],['xbow','Arbalet'],['orb','Küre (yan el)']];
const PAL73=['#c8a878','#8a6a48','#5a4030','#b8b8c0','#6a6a72','#2a2622','#e0c060','#a83a2a','#3a5a8a','#4a7a3a','#e8e0d0','#40e0d0'];
const IMP73=[['physFlat','Fiziksel hasar (en az / en çok)'],['crit','Kritik şans %'],['aspd','Saldırı hızı %'],['spellP','Büyü hasarı %'],['life','Can'],['armor','Zırh']];
/* ---------- geometri ---------- */
function weld73(g){const p=g.attributes.position,ix=g.index?g.index.array:null,n=p.count,map=new Map(),rem=new Int32Array(n),pos=[];
 for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.round(x*1e4)+'_'+Math.round(y*1e4)+'_'+Math.round(z*1e4);let j=map.get(k);if(j===undefined){j=pos.length/3;pos.push(x,y,z);map.set(k,j);}rem[i]=j;}
 const I=[],L=ix?ix.length:n;for(let t=0;t<L;t+=3){const a=rem[ix?ix[t]:t],b=rem[ix?ix[t+1]:t+1],c=rem[ix?ix[t+2]:t+2];if(a!==b&&b!==c&&a!==c)I.push(a,b,c);}
 g.dispose();const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pos),3));o.setIndex(I);return o;}
function geoBase73(t,res){const R=Math.max(1,Math.min(3,res|0))-1;let g;
 switch(t){case'kutu':{const n=[1,4,9][R];g=new THREE.BoxGeometry(1,1,1,n,n,n);break;}
  case'kama':{const n=[1,4,9][R];g=new THREE.BoxGeometry(1,1,1,n,n,n);const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)+.5;p.setX(i,p.getX(i)*(1-y*.97));}break;}
  case'silindir':g=new THREE.CylinderGeometry(.5,.5,1,[8,16,28][R],[1,5,12][R]);break;
  case'koni':g=new THREE.ConeGeometry(.5,1,[8,16,28][R],[1,5,12][R]);break;
  case'kure':g=new THREE.SphereGeometry(.5,[10,22,36][R],[7,14,24][R]);break;
  case'halka':g=new THREE.TorusGeometry(.38,.12,[6,10,16][R],[12,24,40][R]);break;
  case'kapsul':g=new THREE.CapsuleGeometry(.25,.5,[2,5,8][R],[8,14,24][R]);break;
  default:g=new THREE.BoxGeometry(1,1,1);}
 return weld73(g);}
/* özel ağ (oyundan alınan model): taban köşeleri + üçgenler parçanın içinde saklanır */
function geoOzel73(pt){let P,I;if(typeof pt.gp==='string'){P=new Float32Array(b64buf72(pt.gp));I=pt.gi32?new Uint32Array(b64buf72(pt.gi)):new Uint16Array(b64buf72(pt.gi));}
 else{P=pt.base?pt.base.slice():new Float32Array(9);I=pt.mesh&&pt.mesh.geometry?pt.mesh.geometry.index.array.slice():new Uint16Array([0,1,2]);}pt.gp=pt.gi=null;
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(new THREE.BufferAttribute(I,1));return g;}
function fill73(arr,hex){const c=new THREE.Color(hex);for(let i=0;i<arr.length;i+=3){arr[i]=c.r;arr[i+1]=c.g;arr[i+2]=c.b;}}
function mat73(pt){const d=VK72.MAT[pt.mat]||VK72.MAT.tas;if(d.glow)return new THREE.MeshBasicMaterial({vertexColors:true});return new THREE.MeshStandardMaterial({vertexColors:true,metalness:d.m,roughness:d.r,flatShading:!!pt.flat});}
function b64e73(buf){const u=new Uint8Array(buf);let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);}
/* ---------- parça ---------- */
function partNew73(t,o){return Object.assign({uid:++AT73.uid,t,res:2,eklem:'',p:[0,.4,0],q:[0,0,0,1],s:[.3,.3,.3],col:AT73.col,mat:'metal',flat:(t==='kutu'||t==='kama')?1:0,ad:'',gizli:0},o||{});}
function partBuild73(pt){const g=pt.t==='ozel'?geoOzel73(pt):geoBase73(pt.t,pt.res),A=g.attributes.position.array,n=A.length;pt.base=A.slice();
 if(pt.d){const D=typeof pt.d==='string'?new Int16Array(b64buf72(pt.d)):null;if(D&&D.length===n)for(let i=0;i<n;i++)A[i]+=D[i]/4000;}pt.d=null;
 const C=new Float32Array(n);if(pt.vc){const U=typeof pt.vc==='string'?new Uint8Array(b64buf72(pt.vc)):null;if(U&&U.length===n){for(let i=0;i<n;i++)C[i]=U[i]/255;pt.painted=1;}else fill73(C,pt.col);}else fill73(C,pt.col);pt.vc=null;
 g.setAttribute('color',new THREE.BufferAttribute(C,3));g.computeVertexNormals();g.computeBoundingSphere();pt.adj=null;
 if(pt.mesh){pt.mesh.geometry=g;pt.mesh.material.dispose();pt.mesh.material=mat73(pt);}else{pt.mesh=new THREE.Mesh(g,mat73(pt));pt.mesh.userData.pt=pt;}xf73(pt);if(!pt.mesh.parent)AT73.root.add(pt.mesh);return pt;}
function xf73(pt){const m=pt.mesh;m.position.fromArray(pt.p);m.quaternion.fromArray(pt.q);m.scale.fromArray(pt.s);m.visible=!pt.gizli;m.updateMatrixWorld(true);}
function pname73(pt){if(pt.ad)return pt.ad;const P=PRIM73.find(x=>x[0]===pt.t);return (P?P[1]:pt.t)+' '+(AT73.doc.parts.indexOf(pt)+1);}
function r4(a){return a.map(v=>Math.round(v*1e4)/1e4);}
function partSer73(pt){const o={t:pt.t,res:pt.res,p:r4(pt.p),q:r4(pt.q),s:r4(pt.s),col:pt.col,mat:pt.mat,flat:pt.flat?1:0};if(pt.ad)o.ad=pt.ad;if(pt.gizli)o.gizli=1;if(pt.eklem)o.eklem=pt.eklem;
 if(pt.t==='ozel'){const I=pt.mesh.geometry.index.array,big=pt.base.length/3>65535;o.gp=b64e73(new Float32Array(pt.base).buffer);o.gi=b64e73((big?new Uint32Array(I):new Uint16Array(I)).buffer);if(big)o.gi32=1;}
 const a=pt.mesh.geometry.attributes.position.array,b=pt.base;let any=0;const D=new Int16Array(a.length);for(let i=0;i<a.length;i++){const v=Math.max(-32767,Math.min(32767,Math.round((a[i]-b[i])*4000)));if(v)any=1;D[i]=v;}if(any)o.d=b64e73(D.buffer);
 if(pt.painted){const c=pt.mesh.geometry.attributes.color.array,U=new Uint8Array(c.length);for(let i=0;i<c.length;i++)U[i]=Math.round(c[i]*255);o.vc=b64e73(U.buffer);}return o;}
function adj73(pt){if(pt.adj)return pt.adj;const g=pt.mesh.geometry,I=g.index.array,n=g.attributes.position.count,S=Array.from({length:n},()=>new Set());
 for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2];S[a].add(b).add(c);S[b].add(a).add(c);S[c].add(a).add(b);}return pt.adj=S.map(s=>Array.from(s));}
/* ---------- oyun hali: 1500 üçgene indirgeme (parça başına köşe kümeleme, ikili arama) ---------- */
function clus73(s,c){const W=s.W,C=s.C,I=s.I,n=W.length/3;if(!c){const J=new Uint32Array(I.length);for(let t=0;t<I.length;t+=3){J[t]=I[t];J[t+1]=s.flip?I[t+2]:I[t+1];J[t+2]=s.flip?I[t+1]:I[t+2];}return{W,C,I:J};}
 const map=new Map(),rem=new Int32Array(n),acc=[];for(let i=0;i<n;i++){const k=Math.floor(W[i*3]/c)+'_'+Math.floor(W[i*3+1]/c)+'_'+Math.floor(W[i*3+2]/c);let j=map.get(k);if(j===undefined){j=acc.length;acc.push([0,0,0,0,0,0,0]);map.set(k,j);}
  const A=acc[j];A[0]+=W[i*3];A[1]+=W[i*3+1];A[2]+=W[i*3+2];A[3]+=C[i*3];A[4]+=C[i*3+1];A[5]+=C[i*3+2];A[6]++;rem[i]=j;}
 const W2=new Float32Array(acc.length*3),C2=new Float32Array(acc.length*3);acc.forEach((A,j)=>{for(let q=0;q<3;q++){W2[j*3+q]=A[q]/A[6];C2[j*3+q]=A[q+3]/A[6];}});
 const seen=new Set(),J=[];for(let t=0;t<I.length;t+=3){let a=rem[I[t]],b=rem[I[t+1]],d=rem[I[t+2]];if(a===b||b===d||a===d)continue;if(s.flip){const x=b;b=d;d=x;}
  const m=Math.min(a,b,d),key=m===a?a+','+b+','+d:m===b?b+','+d+','+a:d+','+a+','+b;if(seen.has(key))continue;seen.add(key);J.push(a,b,d);}return{W:W2,C:C2,I:J};}
function bake73(){const parts=AT73.doc.parts.filter(p=>!p.gizli&&p.mesh),v=new THREE.Vector3(),kar=AT73.doc.tur==='karakter';
 const src=parts.map(p=>{p.mesh.updateMatrixWorld(true);const g=p.mesh.geometry,P=g.attributes.position.array,n=P.length/3,W=new Float32Array(n*3),M=p.mesh.matrixWorld;
  for(let i=0;i<n;i++){v.fromArray(P,i*3).applyMatrix4(M);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z;}return{W,C:g.attributes.color.array,I:g.index.array,flip:M.determinant()<0,key:(kar?ekOf73(p)+'|':'')+p.mat+'|'+(p.flat?1:0)};});
 const cnt=r=>r.reduce((a,x)=>a+x.I.length/3,0),run=c=>src.map(s=>clus73(s,c));const tot=src.reduce((a,s)=>a+s.I.length/3,0);let out;
 const BUD=bud73();if(tot<=BUD)out=run(0);else{let lo=.0004,hi=.6,best=null;for(let it=0;it<16;it++){const mid=Math.sqrt(lo*hi),r=run(mid);if(cnt(r)<=BUD){best=r;hi=mid;}else lo=mid;}out=best||run(hi);}
 const keys=[...new Set(src.map(s=>s.key))],P=[],C=[],I=[],G=[];
 for(const k of keys){const s0=I.length;src.forEach((s,i)=>{if(s.key!==k)return;const o=out[i],base=P.length/3;for(let q=0;q<o.W.length;q++){P.push(o.W[q]);C.push(Math.round(o.C[q]*255));}for(const x of o.I)I.push(x+base);});
  const ks=k.split('|'),e=kar?ks.shift():null,[mat,fl]=ks;if(I.length>s0){const gg={s:s0,n:I.length-s0,mat,flat:+fl};if(kar)gg.e=e;G.push(gg);}}
 const i32=P.length/3>65535,IB=i32?new Uint32Array(I):new Uint16Array(I);
 return{tris:I.length/3,mesh:{p:b64e73(new Float32Array(P).buffer),c:b64e73(new Uint8Array(C).buffer),i:b64e73(IB.buffer),i32:i32?1:0,g:G}};}
function triRaw73(){return AT73.doc?AT73.doc.parts.reduce((a,p)=>a+(!p.gizli&&p.mesh?p.mesh.geometry.index.count/3:0),0):0;}
/* ---------- belge ---------- */
function slug73(s){const M={ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u',Ç:'c',Ğ:'g',İ:'i',Ö:'o',Ş:'s',Ü:'u'};return String(s||'').replace(/[çğıöşüÇĞİÖŞÜ]/g,c=>M[c]).toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'').slice(0,40);}
function metaDef73(tur){return tur==='karakter'?{}:tur==='silah'?{m:'sword',cls:'',t:0,imp:{physFlat:[4,8]}}:tur==='dekor'?{bolum:[],siklik:35,olcek:1,kir:0,rastDon:0,r:.35}:tur==='esya'?{}:{yuva:tur==='kalkan'?'offhand':tur==='migfer'?'helm':'shoulder',d:'arm',t:0};}
function tpl73(k){const P=(t,p,s,col,mat,o)=>Object.assign({t,p,s,col,mat},o||{});const qz=a=>[0,0,Math.sin(a/2),Math.cos(a/2)],qx=a=>[Math.sin(a/2),0,0,Math.cos(a/2)];
 switch(k){
  case'kilic':return{tur:'silah',ad:'Yeni Kılıç',meta:{m:'sword',cls:'',t:0,imp:{physFlat:[4,8]}},parts:[P('silindir',[0,0,0],[.045,.2,.045],'#5a4030','deri',{res:1}),P('kure',[0,-.12,0],[.06,.06,.06],'#b8b8c0','metal',{res:1}),
   P('kutu',[0,.12,0],[.26,.04,.05],'#8a8a92','metal',{res:2}),P('kutu',[0,.5,0],[.065,.72,.016],'#c8c8d0','metal',{res:2}),P('kama',[0,.93,0],[.065,.14,.016],'#c8c8d0','metal',{res:2})]};
  case'balta':return{tur:'silah',ad:'Yeni Balta',meta:{m:'axe',cls:'',t:0,imp:{physFlat:[5,9],aspd:[-5,-5]}},parts:[P('silindir',[0,.3,0],[.05,.9,.05],'#6a4a30','ahsap',{res:1}),
   P('kama',[.12,.66,0],[.22,.28,.035],'#a8a8b0','metal',{res:3,q:qz(Math.PI/2)}),P('kutu',[-.05,.66,0],[.07,.09,.06],'#6a6a72','metal',{res:1})]};
  case'asa':return{tur:'silah',ad:'Yeni Asa',meta:{m:'staff',cls:'',t:0,imp:{physFlat:[2,4],spellP:[15,25]}},parts:[P('silindir',[0,.45,0],[.04,1.5,.04],'#5a3a22','ahsap',{res:2}),
   P('halka',[0,1.18,0],[.2,.2,.2],'#c8a050','altin',{res:2}),P('kure',[0,1.18,0],[.1,.1,.1],'#40e0d0','isik',{res:2})]};
  case'kalkan':return{tur:'kalkan',ad:'Yeni Kalkan',meta:metaDef73('kalkan'),parts:[P('silindir',[0,0,0],[.6,.05,.6],'#6a4a30','ahsap',{res:2,q:qx(Math.PI/2)}),
   P('halka',[0,0,.01],[1.2,1.2,.4],'#8a8a92','metal',{res:2}),P('kure',[0,0,.04],[.14,.14,.08],'#b8b8c0','metal',{res:2})]};
  case'migfer':return{tur:'migfer',ad:'Yeni Miğfer',meta:metaDef73('migfer'),parts:[P('kure',[0,0,0],[.3,.32,.3],'#8a8a92','metal',{res:3}),P('halka',[0,-.07,0],[.36,.36,.3],'#6a6a72','metal',{res:2,q:qx(Math.PI/2)}),
   P('kutu',[0,-.05,.14],[.03,.12,.04],'#6a6a72','metal',{res:1})]};
  case'fici':return{tur:'dekor',ad:'Yeni Fıçı',meta:metaDef73('dekor'),parts:[P('silindir',[0,.4,0],[.55,.8,.55],'#7a5432','ahsap',{res:2}),P('halka',[0,.16,0],[.58,.58,.4],'#4a4a52','metal',{res:1,q:qx(Math.PI/2)}),
   P('halka',[0,.64,0],[.58,.58,.4],'#4a4a52','metal',{res:1,q:qx(Math.PI/2)})]};
  case'sandik':return{tur:'dekor',ad:'Yeni Sandık',meta:Object.assign(metaDef73('dekor'),{kir:1}),parts:[P('kutu',[0,.22,0],[.8,.44,.5],'#6a4a30','ahsap',{res:2}),P('kutu',[0,.5,0],[.82,.12,.52],'#5a3a22','ahsap',{res:2}),
   P('kutu',[-.25,.3,0],[.06,.6,.54],'#4a4a52','metal',{res:1}),P('kutu',[.25,.3,0],[.06,.6,.54],'#4a4a52','metal',{res:1})]};
  default:return{tur:'silah',ad:'Yeni Varlık',meta:metaDef73('silah'),parts:[]};}}
function clearDoc73(){if(AT73.doc)for(const p of AT73.doc.parts)if(p.mesh){AT73.root.remove(p.mesh);}AT73.sel=null;AT73.undo.length=0;AT73.redo.length=0;oyunOff73();}
function loadDoc73(f){clearDoc73();AT73.doc={id:f.id||'',ad:f.ad||'',tur:f.tur||'silah',meta:Object.assign(metaDef73(f.tur||'silah'),f.meta||{}),not:f.not||'',parts:[]};
 for(const s of f.parts||[]){const pt=partNew73(s.t,{res:s.res||2,p:(s.p||[0,0,0]).slice(),q:(s.q||[0,0,0,1]).slice(),s:(s.s||[.3,.3,.3]).slice(),col:s.col||'#c8a878',mat:s.mat||'metal',flat:s.flat?1:0,ad:s.ad||'',gizli:s.gizli?1:0,d:s.d||null,vc:s.vc||null,gp:s.gp||null,gi:s.gi||null,gi32:s.gi32?1:0,eklem:s.eklem||''});AT73.doc.parts.push(partBuild73(pt));}
 AT73.sel=AT73.doc.parts[AT73.doc.parts.length-1]||null;frame73();ui73();dirty73();}
function newDoc73(k){const T=tpl73(k);loadDoc73({id:'',ad:T.ad,tur:T.tur,meta:T.meta,parts:T.parts});AT73.doc.id='';}
function fileOf73(){const d=AT73.doc;if(!d.id)d.id=slug73(d.ad)||('varlik_'+Date.now().toString(36));const b=bake73();
 return{fmt:'kmvarlik',v:1,id:d.id,ad:d.ad,tur:d.tur,meta:JSON.parse(JSON.stringify(d.meta||{})),not:d.not||'',olcu:'1 birim = 1 m'+(d.tur==='silah'?'; kabza orijinde, namlu +Y':d.tur==='dekor'?'; taban y=0':''),
  kayit:new Date().toISOString(),ucgen:b.tris,parts:d.parts.map(partSer73),mesh:b.mesh};}
/* ---------- kütüphane (IndexedDB, 72_varlik ile ortak) ---------- */
function lib73(fn){vkIdb72(db=>{try{fn(db.transaction('docs','readwrite').objectStore('docs'));}catch(e){console.warn('atolye73 idb',e);}});}
function libPut73(file,thumb,test){const F=Object.assign({},file);delete F._p;delete F._ge;delete F.yerel;file=F;lib73(st=>{const g=st.get(file.id);g.onsuccess=()=>{const o=g.result||{};st.put({id:file.id,ad:file.ad,tur:file.tur,t:Date.now(),thumb:thumb||o.thumb||'',file,test:test!=null?!!test:!!o.test});};});}
function libAll73(cb){lib73(st=>{const r=st.getAll();r.onsuccess=()=>cb((r.result||[]).sort((a,b)=>b.t-a.t));});}
function libDel73(id,cb){lib73(st=>{st.delete(id).onsuccess=()=>cb&&cb();});}
/* ---------- görüntü ---------- */
function init73(){if(AT73.ui)return;const d=document.createElement('div');d.id='at73';d.innerHTML=`<canvas id="atc73"></canvas>
 <div class="at-top"><button data-a="kapat">${SOLO73?'↗ Oyunu aç':'✕ Oyuna dön'}</button><input id="atAd73" maxlength="40" placeholder="Varlık adı"><select id="atTur73">${TUR73.map(t=>`<option value="${t[0]}">${t[1]}</option>`).join('')}</select>
  <span class="at-sp"></span><button data-a="tamekran" title="Tam ekran (dokunma ve kalem editöre kilitlenir)">⛶</button><button data-a="yeni">＋ Yeni</button><button data-a="ac">Aç</button><button data-a="dene" title="Bu cihazda oyuna ekle (silahsa eline verir)">Oyunda dene</button><button data-a="kaydet" class="at-pri">⤓ Kaydet</button></div>
 <div class="at-left" id="atL73"></div><div class="at-right" id="atR73"></div>
 <div class="at-bot"><button data-a="geri" title="Geri al (Ctrl+Z · iki parmakla dokun)">↶</button><button data-a="ileri" title="Yinele">↷</button><button data-a="odak">Odakla</button><button data-a="izgara" class="on">Izgara</button><button data-a="boy">Boy ölçeği</button><button data-a="oyun" title="Oyunda görünecek 1500 üçgenlik hal">Oyun hali</button>
  <div class="at-bud"><i id="atBudI73"></i><span id="atBud73"></span></div></div>
 <div class="at-hint" id="atHint73"></div><div class="at-toast" id="atToast73"></div><div class="at-modal" id="atM73"></div>`;
 document.body.appendChild(d);AT73.ui=d;const cv=d.querySelector('#atc73');
 const R=AT73.ren=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
 const S=AT73.scn=new THREE.Scene();S.background=new THREE.Color(0x15110e);AT73.cam=new THREE.PerspectiveCamera(38,1,.01,60);
 S.add(new THREE.HemisphereLight(0xcfd8ff,0x3a2a1c,.9));const k=new THREE.DirectionalLight(0xfff0d8,1.5);k.position.set(2,4,3);S.add(k);const f=new THREE.DirectionalLight(0x9ab8ff,.5);f.position.set(-3,1.5,-2);S.add(f);
 const pl=new THREE.PointLight(0xff9a50,.6,6);pl.position.set(-1.2,1.2,1.5);S.add(pl);
 AT73.root=new THREE.Group();S.add(AT73.root);const gr=AT73.gridO=new THREE.GridHelper(4,20,0x5a4632,0x241d17);S.add(gr);
 const tile=AT73.tileO=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2)),new THREE.LineBasicMaterial({color:0xe0b060}));tile.position.y=.002;S.add(tile);
 const grip=AT73.gripO=new THREE.Mesh(new THREE.TorusGeometry(.055,.008,6,24),new THREE.MeshBasicMaterial({color:0xe0b060}));grip.rotation.x=Math.PI/2;S.add(grip);
 const ref=AT73.refO=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.CapsuleGeometry(.22,1.36,3,10)),new THREE.LineBasicMaterial({color:0x5a7aa8,transparent:true,opacity:.6}));ref.position.set(-.8,.9,0);ref.visible=false;S.add(ref);
 const sb=AT73.selO=new THREE.BoxHelper(undefined,0xffc860);sb.visible=false;S.add(sb);
 const br=AT73.brO=new THREE.Mesh(new THREE.RingGeometry(.92,1,32),new THREE.MeshBasicMaterial({color:0xffe0a0,transparent:true,opacity:.75,depthTest:false,side:THREE.DoubleSide}));br.visible=false;br.renderOrder=9;S.add(br);
 bind73(d,cv);addEventListener('resize',()=>{if(AT73.open)size73();});}
function size73(){const cv=AT73.ren.domElement,w=cv.clientWidth||innerWidth,h=cv.clientHeight||innerHeight;AT73.ren.setSize(w,h,false);AT73.cam.aspect=w/h;AT73.cam.updateProjectionMatrix();dirty73();}
function dirty73(){AT73.dirty=true;}
function cam73(){const c=AT73.cam,t=AT73.tgt,cp=Math.cos(AT73.pit);c.position.set(t.x+AT73.dist*cp*Math.sin(AT73.yaw),t.y+AT73.dist*Math.sin(AT73.pit),t.z+AT73.dist*cp*Math.cos(AT73.yaw));c.lookAt(t);c.updateMatrixWorld();}
function loop73(){if(!AT73.open){AT73.raf=0;return;}AT73.raf=requestAnimationFrame(loop73);if(!AT73.dirty)return;AT73.dirty=false;cam73();
 const tur=AT73.doc&&AT73.doc.tur;AT73.gridO.visible=AT73.grid;AT73.tileO.visible=AT73.grid&&tur==='dekor';AT73.gripO.visible=tur==='silah';AT73.refO.visible=AT73.ref;
 if(AT73.sel&&AT73.sel.mesh&&!AT73.oyun&&AT73.mode==='parca'){AT73.selO.setFromObject(AT73.sel.mesh);AT73.selO.visible=true;}else AT73.selO.visible=false;AT73.ren.render(AT73.scn,AT73.cam);}
function frame73(){const b=new THREE.Box3();let any=0;if(AT73.doc)for(const p of AT73.doc.parts)if(!p.gizli&&p.mesh){b.expandByObject(p.mesh);any=1;}
 if(!any){AT73.tgt.set(0,.4,0);AT73.dist=2;}else{const c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());AT73.tgt.copy(c);AT73.dist=Math.max(.5,Math.max(s.x,s.y,s.z)*1.9);}dirty73();}
function toast73(t){const e=AT73.ui.querySelector('#atToast73');e.innerHTML=t;e.classList.add('on');clearTimeout(AT73.tt);AT73.tt=setTimeout(()=>e.classList.remove('on'),3200);}
/* ---------- geri al ---------- */
function snapDoc73(){return{k:'doc',parts:AT73.doc.parts.slice(),xf:AT73.doc.parts.map(p=>({p:p.p.slice(),q:p.q.slice(),s:p.s.slice(),col:p.col,mat:p.mat,flat:p.flat,gizli:p.gizli,ad:p.ad,res:p.res,eklem:p.eklem,geo:p.mesh.geometry,base:p.base})),sel:AT73.sel};}
function snapGeo73(pt){const g=pt.mesh.geometry;return{k:'geo',pt,geo:g,pos:g.attributes.position.array.slice(),col:g.attributes.color.array.slice(),painted:pt.painted};}
function pushU73(e){oyunOff73();AT73.undo.push(e);if(AT73.undo.length>40)AT73.undo.shift();AT73.redo.length=0;}
function apply73(s){if(s.k==='geo'){const inv=snapGeo73(s.pt),g=s.pt.mesh.geometry;if(g!==s.geo)return inv;g.attributes.position.array.set(s.pos);g.attributes.color.array.set(s.col);g.attributes.position.needsUpdate=g.attributes.color.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();s.pt.painted=s.painted;return inv;}
 const inv=snapDoc73();for(const p of AT73.doc.parts)if(!s.parts.includes(p))AT73.root.remove(p.mesh);AT73.doc.parts=s.parts.slice();
 s.parts.forEach((p,i)=>{const x=s.xf[i],matCh=p.mat!==x.mat||p.flat!==x.flat;Object.assign(p,{p:x.p.slice(),q:x.q.slice(),s:x.s.slice(),col:x.col,mat:x.mat,flat:x.flat,gizli:x.gizli,ad:x.ad,res:x.res,base:x.base,eklem:x.eklem||''});
  if(p.mesh.geometry!==x.geo){p.mesh.geometry=x.geo;p.adj=null;}if(matCh){p.mesh.material.dispose();p.mesh.material=mat73(p);}if(!p.mesh.parent)AT73.root.add(p.mesh);xf73(p);});AT73.sel=s.sel&&s.parts.includes(s.sel)?s.sel:null;return inv;}
function undo73(){const s=AT73.undo.pop();if(!s){toast73('Geri alınacak bir şey yok');return;}oyunOff73();AT73.redo.push(apply73(s));ui73();dirty73();}
function redo73(){const s=AT73.redo.pop();if(!s)return;oyunOff73();AT73.undo.push(apply73(s));ui73();dirty73();}
/* ---------- seçme / ışın ---------- */
const RC73=new THREE.Raycaster(),NDC73=new THREE.Vector2();
function ray73(e){const r=AT73.ren.domElement.getBoundingClientRect();NDC73.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);RC73.setFromCamera(NDC73,AT73.cam);return RC73;}
function pick73(e,only){if(!AT73.doc||AT73.oyun)return null;const L=only?[only.mesh]:AT73.doc.parts.filter(p=>!p.gizli).map(p=>p.mesh);const h=ray73(e).intersectObjects(L,false)[0];if(!h)return null;return{pt:h.object.userData.pt,point:h.point,n:h.face.normal.clone()};}
/* parça çerçevesi: yerel × ölçek (döndürmesiz); fırça burada çalışır, simetri yerel X'te */
function toPF73(pt,w){const l=pt.mesh.worldToLocal(w.clone());return l.multiply(pt.mesh.scale);}
function nPF73(pt,n){const S=pt.mesh.scale;return new THREE.Vector3(n.x/S.x,n.y/S.y,n.z/S.z).normalize();}
function brushRing73(h){const b=AT73.brO;if(!h||AT73.mode==='parca'){if(b.visible){b.visible=false;dirty73();}return;}const wn=h.n.clone().transformDirection(h.pt.mesh.matrixWorld);b.position.copy(h.point).addScaledVector(wn,.002);b.lookAt(h.point.clone().add(wn));b.scale.setScalar(AT73.bs);b.visible=true;dirty73();}
/* ---------- fırça ---------- */
function dab73(pt,c,n,pr){const g=pt.mesh.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,Cl=g.attributes.color.array,S=pt.mesh.scale,sx=S.x,sy=S.y,sz=S.z,R=AT73.bs,R2=R*R;
 const br=AT73.mode==='boya'?'boya':AT73.brush,str=AT73.bp*pr*(AT73.inv&&br!=='boya'?-1:1),col=br==='boya'?new THREE.Color(AT73.col):null,adj=br==='yumusat'?adj73(pt):null;
 const cs=[[c,n]];if(AT73.sym&&Math.abs(c.x)>R*.3)cs.push([new THREE.Vector3(-c.x,c.y,c.z),new THREE.Vector3(-n.x,n.y,n.z)]);
 for(const[cc,nn]of cs){for(let i=0,k=0;k<P.length;i++,k+=3){const x=P[k]*sx,y=P[k+1]*sy,z=P[k+2]*sz,dx=x-cc.x,dy=y-cc.y,dz=z-cc.z,d2=dx*dx+dy*dy+dz*dz;if(d2>R2)continue;
   const t=1-d2/R2,f=t*t*str;let ox=0,oy=0,oz=0;
   switch(br){case'ciz':{const a=f*R*.16;ox=nn.x*a;oy=nn.y*a;oz=nn.z*a;break;}
    case'sisir':{const vx=N[k]/sx,vy=N[k+1]/sy,vz=N[k+2]/sz,l=Math.hypot(vx,vy,vz)||1,a=f*R*.12/l;ox=vx*a;oy=vy*a;oz=vz*a;break;}
    case'yumusat':{const A=adj[i];if(!A.length)break;let ax=0,ay=0,az=0;for(const j of A){ax+=P[j*3];ay+=P[j*3+1];az+=P[j*3+2];}const w=Math.min(1,Math.abs(f)*.7)/A.length;ox=(ax*sx-x*A.length)*w;oy=(ay*sy-y*A.length)*w;oz=(az*sz-z*A.length)*w;break;}
    case'duz':{const dd=dx*nn.x+dy*nn.y+dz*nn.z,w=Math.min(1,Math.abs(f)*.5);ox=-nn.x*dd*w;oy=-nn.y*dd*w;oz=-nn.z*dd*w;break;}
    case'sik':{const dd=dx*nn.x+dy*nn.y+dz*nn.z,w=f*.22;ox=-(dx-nn.x*dd)*w;oy=-(dy-nn.y*dd)*w;oz=-(dz-nn.z*dd)*w;break;}
    case'boya':{const w=Math.min(1,Math.abs(t*t*AT73.bp*pr)*.8);Cl[k]+=(col.r-Cl[k])*w;Cl[k+1]+=(col.g-Cl[k+1])*w;Cl[k+2]+=(col.b-Cl[k+2])*w;continue;}}
   P[k]+=ox/sx;P[k+1]+=oy/sy;P[k+2]+=oz/sz;}}
 if(br==='boya'){g.attributes.color.needsUpdate=true;pt.painted=1;}else{g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();}dirty73();}
function strokeStart73(h,e){const pt=h.pt;pushU73(snapGeo73(pt));const pr=e.pointerType==='pen'&&e.pressure>0?Math.max(.15,e.pressure):1;
 if(AT73.mode==='heykel'&&AT73.brush==='cek'){const P=pt.mesh.geometry.attributes.position.array,S=pt.mesh.scale,c=toPF73(pt,h.point),R2=AT73.bs*AT73.bs*1.6,L=[];
  const sets=[[c,1]];if(AT73.sym&&Math.abs(c.x)>AT73.bs*.3)sets.push([new THREE.Vector3(-c.x,c.y,c.z),-1]);
  for(const[cc,sg]of sets)for(let k=0;k<P.length;k+=3){const dx=P[k]*S.x-cc.x,dy=P[k+1]*S.y-cc.y,dz=P[k+2]*S.z-cc.z,d2=dx*dx+dy*dy+dz*dz;if(d2>R2)continue;const t=1-d2/R2;L.push(k,t*t,sg,P[k],P[k+1],P[k+2]);}
  const nrm=AT73.cam.getWorldDirection(new THREE.Vector3());AT73.st={pt,grab:L,plane:new THREE.Plane().setFromNormalAndCoplanarPoint(nrm,h.point),w0:h.point.clone()};return;}
 const c=toPF73(pt,h.point),n=nPF73(pt,h.n);AT73.st={pt,last:c.clone()};dab73(pt,c,n,pr);}
function strokeMove73(e){const st=AT73.st;if(!st)return;const pt=st.pt;
 if(st.grab){const w=new THREE.Vector3();if(!ray73(e).ray.intersectPlane(st.plane,w))return;const d=w.sub(st.w0),q=pt.mesh.getWorldQuaternion(new THREE.Quaternion()).invert();d.applyQuaternion(q).divide(pt.mesh.scale);
  const P=pt.mesh.geometry.attributes.position.array,L=st.grab;for(let i=0;i<L.length;i+=6){const k=L[i],f=L[i+1],sg=L[i+2];P[k]=L[i+3]+d.x*f*sg;P[k+1]=L[i+4]+d.y*f;P[k+2]=L[i+5]+d.z*f;}
  const g=pt.mesh.geometry;g.attributes.position.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();dirty73();return;}
 const h=pick73(e,pt);brushRing73(h);if(!h)return;const c=toPF73(pt,h.point),n=nPF73(pt,h.n),pr=e.pointerType==='pen'&&e.pressure>0?Math.max(.15,e.pressure):1,sp=AT73.bs*.28,d=c.distanceTo(st.last);if(d<sp)return;
 const steps=Math.min(8,Math.floor(d/sp));for(let s=1;s<=steps;s++){const p=st.last.clone().lerp(c,s/steps);dab73(pt,p,n,pr);}st.last.copy(c);}
/* ---------- parça dönüşümü (sürükleyerek) ---------- */
const AXV73={x:new THREE.Vector3(1,0,0),y:new THREE.Vector3(0,1,0),z:new THREE.Vector3(0,0,1)};
function xfDrag73(st,dx,dy){const pt=st.pt,cam=AT73.cam,ax=AT73.ax;if(!st.pushed){pushU73(snapDoc73());st.pushed=1;st.raw={p:pt.p.slice(),s:pt.s.slice(),a:0};}
 if(AT73.tool==='tasi'){const k=AT73.dist*2*Math.tan(cam.fov*Math.PI/360)/AT73.ren.domElement.clientHeight,r=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),u=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1);
  const d=r.multiplyScalar(dx*k).addScaledVector(u,-dy*k);if(ax){const a=AXV73[ax];d.copy(a).multiplyScalar(d.dot(a));}st.raw.p[0]+=d.x;st.raw.p[1]+=d.y;st.raw.p[2]+=d.z;const sn=AT73.snap?.01:0;pt.p=st.raw.p.map(v=>sn?Math.round(v/sn)*sn:v);}
 else if(AT73.tool==='dondur'){const q=new THREE.Quaternion().fromArray(pt.q);if(ax){st.raw.a+=dx*.012;const st15=Math.PI/12,a=AT73.snap?Math.round(st.raw.a/st15)*st15:st.raw.a,da=a-(st.ap||0);st.ap=a;if(da)q.premultiply(new THREE.Quaternion().setFromAxisAngle(AXV73[ax],da));}
  else{const u=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),r=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0);q.premultiply(new THREE.Quaternion().setFromAxisAngle(u,dx*.012)).premultiply(new THREE.Quaternion().setFromAxisAngle(r,dy*.012));}pt.q=q.normalize().toArray();}
 else{const f=Math.exp((dx-dy)*.006),i=ax==='x'?0:ax==='y'?1:ax==='z'?2:-1;for(let j=0;j<3;j++)if(i<0||i===j)st.raw.s[j]=Math.max(.005,st.raw.s[j]*f);pt.s=st.raw.s.map(v=>AT73.snap?Math.max(.005,Math.round(v*200)/200):v);}
 xf73(pt);dirty73();uiProps73(true);}
/* ---------- işaretçi ---------- */
function bind73(d,cv){const PT=AT73.pts;
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}const now=performance.now();PT.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});
  if(PT.size===2){if(AT73.st){AT73.st=null;}const a=[...PT.values()];AT73.g={k:'iki',d0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,dist0:AT73.dist,mx:(a[0].x+a[1].x)/2,my:(a[0].y+a[1].y)/2,t0:now,mv:0};return;}
  if(PT.size>2)return;
  if(e.pointerType==='mouse'&&(e.button===2||e.button===1||e.shiftKey)){AT73.g={k:e.button===2&&!e.shiftKey?'don':'kay'};return;}
  const h=pick73(e);
  if(AT73.mode==='parca'){if(h){if(AT73.sel!==h.pt){AT73.sel=h.pt;ui73();}AT73.g={k:'xf',pt:h.pt};}else AT73.g={k:'don',bos:1,mv:0};dirty73();return;}
  if(h){if(AT73.sel!==h.pt){AT73.sel=h.pt;uiRight73();}AT73.g={k:'firca'};strokeStart73(h,e);}else AT73.g={k:'don'};});
 cv.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);
  if(!p){if(e.pointerType!=='touch'&&AT73.mode!=='parca')brushRing73(pick73(e));return;}
  const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;const G=AT73.g;if(!G)return;
  if(G.k==='iki'){const a=[...PT.values()];if(a.length<2)return;const dd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2;
   AT73.dist=Math.max(.15,Math.min(20,G.dist0*G.d0/dd));pan73(mx-G.mx,my-G.my);G.mv+=Math.abs(mx-G.mx)+Math.abs(my-G.my)+Math.abs(dd-G.d0)*.02;G.mx=mx;G.my=my;dirty73();return;}
  if(G.k==='don'){AT73.yaw-=dx*.008;AT73.pit=Math.max(-1.45,Math.min(1.45,AT73.pit+dy*.008));G.mv=(G.mv||0)+Math.abs(dx)+Math.abs(dy);dirty73();return;}
  if(G.k==='kay'){pan73(dx,dy);dirty73();return;}
  if(G.k==='xf'){xfDrag73(G,dx,dy);return;}
  if(G.k==='firca')strokeMove73(e);});
 const up=e=>{const p=PT.get(e.pointerId);PT.delete(e.pointerId);const G=AT73.g;if(!G)return;
  if(G.k==='iki'){if(PT.size===0){if(performance.now()-G.t0<260&&G.mv<12)undo73();AT73.g=null;}return;}
  if(G.k==='don'&&G.bos&&(G.mv||0)<6&&AT73.sel){AT73.sel=null;ui73();dirty73();}
  if(G.k==='firca'){AT73.st=null;brushRing73(null);uiBud73();}
  if(G.k==='xf'&&G.pushed)uiProps73();
  if(PT.size===0)AT73.g=null;};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();AT73.dist=Math.max(.15,Math.min(20,AT73.dist*Math.exp(e.deltaY*.0012)));dirty73();},{passive:false});
 d.addEventListener('click',click73);d.addEventListener('input',input73);d.addEventListener('change',input73);}
function pan73(dx,dy){const c=AT73.cam,k=AT73.dist*2*Math.tan(c.fov*Math.PI/360)/AT73.ren.domElement.clientHeight,r=new THREE.Vector3().setFromMatrixColumn(c.matrixWorld,0),u=new THREE.Vector3().setFromMatrixColumn(c.matrixWorld,1);AT73.tgt.addScaledVector(r,-dx*k).addScaledVector(u,dy*k);}
/* ---------- işlemler ---------- */
function add73(t){if(!AT73.doc)return;pushU73(snapDoc73());const c=AT73.tgt,pt=partNew73(t,{p:[Math.round(c.x*100)/100,Math.round(c.y*100)/100,Math.round(c.z*100)/100],s:t==='halka'?[.4,.4,.4]:[.25,.25,.25]});
 AT73.doc.parts.push(partBuild73(pt));AT73.sel=pt;AT73.mode='parca';ui73();dirty73();toast73(pname73(pt)+' eklendi · sürükleyerek taşı');}
function dup73(mir){const s=AT73.sel;if(!s)return;pushU73(snapDoc73());const o=partSer73(s);const pt=partNew73(s.t,{res:s.res,p:s.p.slice(),q:s.q.slice(),s:s.s.slice(),col:s.col,mat:s.mat,flat:s.flat,ad:s.ad?(s.ad+(mir?' (ayna)':' (kopya)')):'',d:o.d||null,vc:o.vc||null,gp:o.gp||null,gi:o.gi||null,gi32:o.gi32||0,eklem:mir?ekAyna73(s.eklem):s.eklem});
 if(mir){pt.p[0]=-pt.p[0];pt.q=[pt.q[0],-pt.q[1],-pt.q[2],pt.q[3]];}else{pt.p[0]+=.08;}
 partBuild73(pt);if(mir)mirGeo73(pt);
 AT73.doc.parts.splice(AT73.doc.parts.indexOf(s)+1,0,pt);AT73.sel=pt;ui73();dirty73();}
/* aynalı kopya: ölçek pozitif kalsın diye köşeler X'te çevrilir ve sargı ters çevrilir */
function mirGeo73(pt){pt.s[0]=Math.abs(pt.s[0]);const g=pt.mesh.geometry,P=g.attributes.position.array,I=g.index.array;for(let k=0;k<P.length;k+=3)P[k]=-P[k];for(let k=0;k<pt.base.length;k+=3)pt.base[k]=-pt.base[k];
 for(let t=0;t<I.length;t+=3){const x=I[t+1];I[t+1]=I[t+2];I[t+2]=x;}g.index.needsUpdate=g.attributes.position.needsUpdate=true;g.computeVertexNormals();pt.adj=null;xf73(pt);}
function del73(){const s=AT73.sel;if(!s)return;pushU73(snapDoc73());AT73.root.remove(s.mesh);AT73.doc.parts.splice(AT73.doc.parts.indexOf(s),1);AT73.sel=null;ui73();dirty73();}
function oyunOff73(){if(!AT73.oyun)return;AT73.scn.remove(AT73.oyun);AT73.oyun=null;AT73.root.visible=true;const b=AT73.ui&&AT73.ui.querySelector('[data-a="oyun"]');if(b)b.classList.remove('on');dirty73();}
function oyun73(){if(AT73.oyun){oyunOff73();return;}const b=bake73(),a={id:'_on',mesh:b.mesh};AT73.oyun=vkMesh72(a);AT73.scn.add(AT73.oyun);AT73.root.visible=false;AT73.ui.querySelector('[data-a="oyun"]').classList.add('on');
 toast73('Oyun hali: <b>'+b.tris+'</b> üçgen'+(triRaw73()>AT73.budget?' (düzenleme '+triRaw73()+' üçgenden indirgendi)':''));dirty73();}
function thumb73(){try{AT73.selO.visible=false;AT73.brO.visible=false;cam73();AT73.ren.render(AT73.scn,AT73.cam);const s=AT73.ren.domElement,c=document.createElement('canvas'),k=160/Math.max(s.width,s.height);c.width=Math.round(s.width*k);c.height=Math.round(s.height*k);
 c.getContext('2d').drawImage(s,0,0,c.width,c.height);dirty73();return c.toDataURL('image/jpeg',.82);}catch(e){return '';}}
function dl73(name,text){const b=new Blob([text],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(u);a.remove();},2000);}
function save73(){if(!AT73.doc)return;if(!AT73.doc.ad.trim()){toast73('Önce bir ad ver (üst çubuk)');AT73.ui.querySelector('#atAd73').focus();return;}if(!AT73.doc.parts.length){toast73('Boş varlık kaydedilmez');return;}
 const f=fileOf73(),th=thumb73();f.kapak=th;libPut73(f,th);dl73(f.id+'.kmvarlik.json',JSON.stringify(f));uiRight73();toast73('Kaydedildi · <b>'+f.id+'.kmvarlik.json</b> indirildi ('+f.ucgen+' üçgen). Dosyayı Claude\'a gönder.');}
function dene73(){if(!AT73.doc||!AT73.doc.parts.length)return;if(!AT73.doc.ad.trim()){toast73('Önce bir ad ver');return;}const f=fileOf73();libPut73(f,thumb73(),true);vkAdd72(f,true);
 if(SOLO73){toast73('Denemeye alındı · oyun yeni sekmede açılıyor: '+(f.tur==='silah'?'karakterine girince eline verilir':f.tur==='dekor'?'zindan odalarında çıkar':'kimlik kartı yüklenir'));setTimeout(()=>window.open('../?vkdene='+encodeURIComponent(f.id),'_blank'),350);uiRight73();return;}
 if(f.tur==='silah'){if(typeof P!=='undefined'&&P&&P.rig&&AT73.prev==='play'){close73();vkTry72(f);msg('<span style="color:#e0b060">Atölye</span> · '+f.ad+' elinde (deneme). Atölyede "Denemeyi bitir" ile kaldır.');return;}toast73('Silah deneme listesine eklendi · oyuna girince ganimet havuzunda; elde denemek için oyundayken aç');}
 else if(f.tur==='dekor')toast73('Dekor bu cihazda etkin · bir sonraki katta odalarda çıkar');else toast73('Kimlik kartı kaydedildi · bu tür oyuna dosya gelince bağlanır');uiRight73();}
function deneBitir73(){try{vkTry72(null);}catch(e){}if(AT73.doc&&AT73.doc.id){vkDel72(AT73.doc.id);lib73(st=>{const g=st.get(AT73.doc.id);g.onsuccess=()=>{if(g.result){g.result.test=false;st.put(g.result);}};});}toast73('Deneme kaldırıldı');uiRight73();}
/* ---------- arayüz ---------- */
const esc73=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ui73(){if(!AT73.ui||!AT73.doc)return;const d=AT73.doc;AT73.ui.querySelector('#atAd73').value=d.ad;AT73.ui.querySelector('#atTur73').value=d.tur;uiLeft73();uiRight73();uiBud73();hint73();}
function uiLeft73(){const m=AT73.mode,on=(a,b)=>a===b?' on':'';let h=`<div class="at-modes">${[['parca','Parça','◧'],['heykel','Heykel','✋'],['boya','Boya','🖌']].map(x=>`<button data-mode="${x[0]}" class="${on(m,x[0])}"><b>${x[2]}</b>${x[1]}</button>`).join('')}</div>`;
 if(m==='parca'){h+=`<h4>Parça ekle</h4><div class="at-grid">${PRIM73.map(p=>`<button data-add="${p[0]}"><b>${p[2]}</b>${p[1]}</button>`).join('')}</div>
  <h4>Sürükleyince</h4><div class="at-seg">${[['tasi','Taşı','G'],['dondur','Döndür','R'],['olcek','Ölçekle','S']].map(t=>`<button data-tool="${t[0]}" class="${on(AT73.tool,t[0])}" title="${t[2]}">${t[1]}</button>`).join('')}</div>
  <h4>Eksen</h4><div class="at-seg at-ax">${[['','Serbest'],['x','X'],['y','Y'],['z','Z']].map(a=>`<button data-ax="${a[0]}" class="${on(AT73.ax,a[0])} ax-${a[0]||'f'}">${a[1]}</button>`).join('')}</div>
  <label class="at-chk"><input type="checkbox" data-opt="snap" ${AT73.snap?'checked':''}> Yasla (1 cm · 15°)</label>
  <h4>Seçili parça</h4><div class="at-grid at-g3"><button data-a="cogalt" ${AT73.sel?'':'disabled'}>Çoğalt</button><button data-a="aynala" ${AT73.sel?'':'disabled'} title="X ekseninde aynalı kopya">Aynala</button><button data-a="sil" class="at-red" ${AT73.sel?'':'disabled'}>Sil</button></div>`;}
 else if(m==='heykel'){h+=`<h4>Fırça</h4><div class="at-grid at-g2">${BR73.map(b=>`<button data-br="${b[0]}" class="${on(AT73.brush,b[0])}" title="${b[2]}">${b[1]}</button>`).join('')}</div>${sliders73()}
  <label class="at-chk"><input type="checkbox" data-opt="inv" ${AT73.inv?'checked':''}> Ters (oy / içeri)</label><label class="at-chk"><input type="checkbox" data-opt="sym" ${AT73.sym?'checked':''}> Simetri (parçanın X'i)</label>
  <p class="at-note">Heykel, parçanın çözünürlüğü kadar ayrıntı tutar: ince iş için sağda Çözünürlük › Yüksek.</p>`;}
 else{h+=`<h4>Renk</h4><div class="at-pal">${PAL73.map(c=>`<button data-col="${c}" style="background:${c}" class="${on(AT73.col,c)}"></button>`).join('')}</div><input type="color" data-opt="col" value="${AT73.col}" class="at-colin">${sliders73()}
  <label class="at-chk"><input type="checkbox" data-opt="sym" ${AT73.sym?'checked':''}> Simetri</label><button data-a="doldur" class="at-wide" ${AT73.sel?'':'disabled'}>Seçili parçayı tümden boya</button>`;}
 AT73.ui.querySelector('#atL73').innerHTML=h;}
function sliders73(){return`<h4>Boyut <span id="atBsV73">${Math.round(AT73.bs*100)} cm</span></h4><input type="range" data-opt="bs" min="1" max="40" value="${Math.round(AT73.bs*100)}">
 <h4>Güç <span id="atBpV73">%${Math.round(AT73.bp*100)}</span></h4><input type="range" data-opt="bp" min="5" max="100" value="${Math.round(AT73.bp*100)}">`;}
function uiRight73(){const t=AT73.tab;let h=`<div class="at-tabs">${[['parcalar','Parçalar'],['ozellik','Özellik'],['kimlik','Kimlik']].map(x=>`<button data-tab="${x[0]}" class="${t===x[0]?'on':''}">${x[1]}</button>`).join('')}</div><div class="at-rb">`;
 if(t==='parcalar'){const L=AT73.doc.parts;h+=L.length?L.map(p=>`<div class="at-row${p===AT73.sel?' on':''}" data-sel="${p.uid}"><span style="background:${p.col}"></span><b>${esc73(pname73(p))}${AT73.doc.tur==='karakter'?` <small style="color:#a8977c">· ${esc73(ekAd73(ekOf73(p)))}</small>`:''}</b><button data-eye="${p.uid}" title="Gizle/göster">${p.gizli?'◌':'◉'}</button></div>`).join(''):'<p class="at-note">Henüz parça yok. Soldan bir parça ekle.</p>';
  h+='<p class="at-note">Parçaya dokun: seç · Sürükle: sol menüdeki araçla dönüştür.</p>';}
 else if(t==='ozellik')h+=propsHTML73();else h+=kimlikHTML73();
 AT73.ui.querySelector('#atR73').innerHTML=h+'</div>';}
function propsHTML73(){const p=AT73.sel;if(!p)return'<p class="at-note">Bir parça seç.</p>';const e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().fromArray(p.q)),dg=v=>Math.round(v*1800/Math.PI)/10,f2=v=>Math.round(v*1000)/1000;
 const tri=(lab,key,vals)=>`<div class="at-f"><label>${lab}</label><div class="at-xyz">${vals.map((v,i)=>`<input type="number" step="any" data-pv="${key}.${i}" value="${v}">`).join('')}</div></div>`;
 return`<div class="at-f"><label>Ad</label><input data-pf="ad" value="${esc73(p.ad)}" placeholder="${esc73(pname73(p))}"></div>
 <div class="at-f"><label>Renk</label><input type="color" data-pf="col" value="${p.col}"></div>
 <div class="at-f"><label>Malzeme</label><select data-pf="mat">${MATS73.map(m=>`<option value="${m[0]}" ${m[0]===p.mat?'selected':''}>${m[1]}</option>`).join('')}</select></div>
 ${p.t==='ozel'?'<p class="at-note">Oyundan alınan model parçası (çözünürlüğü sabit; heykel ve boya çalışır).</p>':`<div class="at-f"><label>Çözünürlük</label><select data-pf="res">${[[1,'Düşük (blok)'],[2,'Orta'],[3,'Yüksek (heykel)']].map(r=>`<option value="${r[0]}" ${r[0]===p.res?'selected':''}>${r[1]}</option>`).join('')}</select></div>`}
 ${ekSec73(p)}<label class="at-chk"><input type="checkbox" data-pf="flat" ${p.flat?'checked':''}> Köşeli gölgelendirme</label>${p.t==='ozel'?`<button data-a="yogun" class="at-wide" title="Her üçgeni 4'e böler: heykel fırçası daha ince çalışır">Yoğunlaştır (heykel için)</button>`:''}
 <div id="atXf73">${tri('Konum (m)','p',p.p.map(f2))}${tri('Dönüş (°)','r',[dg(e.x),dg(e.y),dg(e.z)])}${tri('Ölçek (m)','s',p.s.map(f2))}</div>
 <p class="at-note">${p.mesh.geometry.attributes.position.count} köşe · ${p.mesh.geometry.index.count/3} üçgen</p>`;}
function uiProps73(live){if(AT73.tab!=='ozellik'||!AT73.sel)return;const box=AT73.ui.querySelector('#atXf73');if(!box)return uiRight73();const p=AT73.sel,e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().fromArray(p.q)),dg=v=>Math.round(v*1800/Math.PI)/10,f2=v=>Math.round(v*1000)/1000;
 const V={p:p.p.map(f2),r:[dg(e.x),dg(e.y),dg(e.z)],s:p.s.map(f2)};box.querySelectorAll('[data-pv]').forEach(i=>{if(i===document.activeElement)return;const[k,j]=i.dataset.pv.split('.');i.value=V[k][+j];});}
function kimlikHTML73(){const d=AT73.doc,m=d.meta||{};let h=`<div class="at-f"><label>Kimlik (dosya adı)</label><input data-md="id" value="${esc73(d.id)}" placeholder="${esc73(slug73(d.ad)||'otomatik')}"></div>`;
 if(m.kaynak&&m.kaynak.anahtar)h+=`<h4>Oyundaki karşılığı</h4><label class="at-chk"><input type="checkbox" data-myer="1" ${m.yerine?'checked':''}> Orijinalin yerine geçsin</label>
  <p class="at-note"><b>${esc73(katAd73(m.kaynak.anahtar))}</b> · ${m.yerine?'Kaydedip Claude\'a verince oyunda bunun her kullanımı senin sürümünle değişir. "Oyunda dene" bu cihazda hemen değiştirir.':'Kapalı: ayrı, yeni bir varlık olarak eklenir (aşağıdaki kimlikle).'}</p>`;
 if(d.tur==='karakter')h+=`<p class="at-note">Karakter: her parça bir ekleme bağlıdır (Özellik › Eklem). Oyunda eklemler oynar, parçalar onlarla döner: yürüme, vuruş, ölüm animasyonları aynen çalışır. Silah ayrı kalır (silahı ayrıca düzenleyebilirsin).</p>`;
 if(m.yerine){}else if(d.tur==='silah'){const cl=typeof CLASSES!=='undefined'?Object.keys(CLASSES):[];h+=`<div class="at-f"><label>Silah tipi (oyundaki tutuş ve vuruş)</label><select data-mm="m">${WM73.map(w=>`<option value="${w[0]}" ${w[0]===m.m?'selected':''}>${w[1]}</option>`).join('')}</select></div>
  <div class="at-f"><label>Sınıf</label><select data-mm="cls"><option value="">Herkes</option>${cl.map(c=>`<option value="${c}" ${c===m.cls?'selected':''}>${esc73(CLASSES[c].n||c)}</option>`).join('')}</select></div>
  <div class="at-f"><label>Kademe (0 başlangıç – 4 son)</label><input type="number" min="0" max="4" data-mm="t" value="${m.t|0}"></div><h4>Temel statlar</h4>
  ${IMP73.map(([k,lab])=>{const v=(m.imp&&m.imp[k])||['',''];return`<div class="at-f"><label>${lab}</label><div class="at-xyz at-x2"><input type="number" data-mi="${k}.0" value="${v[0]}"><input type="number" data-mi="${k}.1" value="${v[1]}"></div></div>`;}).join('')}
  <p class="at-note">Oyunda: bu ad ile temel eşya olarak ganimet havuzuna girer; kuşanınca bu model ele oturur. Altın halka = el (kabza).</p>`;}
 else if(d.tur==='dekor'){const A=typeof ACTS!=='undefined'?ACTS:[];h+=`<h4>Hangi bölümlerde çıksın (boş = hepsi)</h4><div class="at-acts">${A.map((a,i)=>`<label class="at-chk"><input type="checkbox" data-mb="${i}" ${(m.bolum||[]).includes(i)?'checked':''}> ${i+1}. ${esc73(a.n)}</label>`).join('')}</div>
  <div class="at-f"><label>Oda başına çıkma olasılığı (%)</label><input type="number" min="0" max="100" data-mm="siklik" value="${m.siklik!=null?m.siklik:35}"></div>
  <div class="at-f"><label>Oyundaki ölçek</label><input type="number" step=".05" data-mm="olcek" value="${m.olcek||1}"></div>
  <div class="at-f"><label>Taban yarıçapı (m)</label><input type="number" step=".05" data-mm="r" value="${m.r!=null?m.r:.35}"></div>
  <label class="at-chk"><input type="checkbox" data-mc="kir" ${m.kir?'checked':''}> Kırılabilir (vurunca kırılır)</label><label class="at-chk"><input type="checkbox" data-mc="rastDon" ${m.rastDon?'checked':''}> Rastgele yöne dönsün (yoksa odaya bakar)</label>
  <p class="at-note">Altın kare = 1 zemin karosu. Duvar dibine yerleşir.</p>`;}
 else if(d.tur!=='esya'){h+=`<div class="at-f"><label>Yuva</label><select data-mm="yuva">${[['helm','Baş'],['offhand','Yan el (kalkan)'],['shoulder','Omuz'],['gloves','El'],['boots','Ayak'],['belt','Bel'],['back','Sırt']].map(y=>`<option value="${y[0]}" ${y[0]===m.yuva?'selected':''}>${y[1]}</option>`).join('')}</select></div>
  <div class="at-f"><label>Savunma türü</label><select data-mm="d">${[['arm','Zırh'],['eva','Kaçınma'],['es','Enerji kalkanı'],['armes','Zırh + enerji']].map(y=>`<option value="${y[0]}" ${y[0]===m.d?'selected':''}>${y[1]}</option>`).join('')}</select></div>
  <div class="at-f"><label>Kademe (0–4)</label><input type="number" min="0" max="4" data-mm="t" value="${m.t|0}"></div>
  <p class="at-note">Sert parça olarak kemiğe sabitlenir (bükülen zırh yok). Oyun bağlantısı dosya gelince eklenir.</p>`;}
 h+=`<div class="at-f"><label>Claude'a not</label><textarea data-md="not" rows="3" placeholder="Örn. 3. bölüm benzersiz silahı olsun, ateş izi bıraksın">${esc73(d.not)}</textarea></div>`;
 const vk=d.id&&typeof VK72!=='undefined'&&VK72.by[d.id];if(vk&&vk.yerel)h+=`<button data-a="denebitir" class="at-wide at-red">Denemeyi bitir (bu cihazdan kaldır)</button>`;return h;}
function uiBud73(){if(!AT73.ui)return;const n=triRaw73(),B=bud73(),el=AT73.ui.querySelector('#atBud73'),bar=AT73.ui.querySelector('#atBudI73');
 el.textContent=n<=B?`${n} / ${B} üçgen`:`${n} üçgen · oyunda ${B}'e indirgenir`;bar.style.width=Math.min(100,n/B*100)+'%';bar.className=n<=B?'':'over';}
function hint73(){const m=AT73.mode,t={tasi:'taşır',dondur:'döndürür',olcek:'ölçekler'}[AT73.tool];AT73.ui.querySelector('#atHint73').textContent=m==='parca'?`Parçaya dokun: seç · Parçayı sürükle: ${t}${AT73.ax?' ('+AT73.ax.toUpperCase()+' ekseni)':''} · Boşluk: döndür · İki parmak: kaydır/yakınlaştır`:
  m==='heykel'?`Parçanın üstünde sürükle: ${BR73.find(b=>b[0]===AT73.brush)[1].toLowerCase()} · Boşlukta sürükle: döndür · İki parmakla dokun: geri al`:'Parçanın üstünde sürükle: boya · Boşlukta sürükle: döndür';}
function modal73(h){const m=AT73.ui.querySelector('#atM73');if(!h){m.classList.remove('on');m.innerHTML='';return;}m.innerHTML=`<div class="at-mw">${h}</div>`;m.classList.add('on');}
function yeniModal73(){modal73(`<h3>Yeni varlık</h3><p class="at-note">Bir şablonla başla ya da boş aç. Kaydedilmemiş değişiklikler taslak olarak kütüphanede kalır.</p><div class="at-tpl">
 ${[['kilic','Kılıç','🗡'],['balta','Balta','🪓'],['asa','Asa','✦'],['kalkan','Kalkan','⛉'],['migfer','Miğfer','⛑'],['fici','Fıçı','🛢'],['sandik','Sandık','▤'],['bos','Boş','＋']].map(t=>`<button data-tpl="${t[0]}"><b>${t[2]}</b>${t[1]}</button>`).join('')}</div><button data-a="katalog" class="at-wide">⇩ Oyundan al (oyundaki bir modeli düzenle)</button><button data-a="mkapat" class="at-wide">Vazgeç</button>`);}
function acModal73(){libAll73(L=>{const repo=typeof VK72!=='undefined'?VK72.list.filter(a=>!a.yerel):[];
 modal73(`<h3>Aç</h3><button data-a="katalog" class="at-wide" style="margin:0 0 6px">⇩ Oyundan al: oyunun silah, eşya ve dekor modellerinden birini düzenle</button><div class="at-libh"><b>Kütüphane (bu cihaz)</b><label class="at-file">Dosyadan aç…<input type="file" accept=".json,.kmvarlik,application/json" data-a="dosya"></label></div>
 <div class="at-lib">${L.length?L.map(e=>`<div class="at-card" data-open="${esc73(e.id)}">${e.thumb?`<img src="${e.thumb}">`:'<i></i>'}<b>${esc73(e.ad||e.id)}</b><small>${esc73((TUR73.find(t=>t[0]===e.tur)||['',''])[1])}${e.test?' · denemede':''} · ${new Date(e.t).toLocaleDateString('tr-TR')}</small><button data-libdel="${esc73(e.id)}" title="Kütüphaneden sil">✕</button></div>`).join(''):'<p class="at-note">Kütüphane boş. Kaydettiğin her şey buraya gelir.</p>'}</div>
 ${repo.length?`<div class="at-libh"><b>Oyundaki varlıklar (depo)</b></div><div class="at-lib">${repo.map(a=>`<div class="at-card" data-openrepo="${esc73(a.id)}">${a.kapak?`<img src="${a.kapak}">`:'<i></i>'}<b>${esc73(a.ad||a.id)}</b><small>${esc73((TUR73.find(t=>t[0]===a.tur)||['',''])[1])}</small></div>`).join('')}</div>`:''}
 <button data-a="mkapat" class="at-wide">Kapat</button>`);});}
function openFile73(f){if(!f||f.fmt!=='kmvarlik'||!Array.isArray(f.parts)){toast73('Bu bir atölye dosyası değil');return;}loadDoc73(f);modal73(null);toast73((f.ad||f.id)+' açıldı');}
function click73(e){const b=e.target.closest('button,[data-sel],[data-open],[data-openrepo],[data-kat]');if(!b||!AT73.ui.contains(b))return;const D=b.dataset;
 if(D.a){switch(D.a){case'kapat':if(SOLO73)window.open('../','_blank');else close73();break;case'tamekran':fs73();break;case'kaydet':save73();break;case'yeni':yeniModal73();break;case'ac':acModal73();break;case'dene':dene73();break;case'denebitir':deneBitir73();break;
  case'geri':undo73();break;case'ileri':redo73();break;case'odak':frame73();break;case'izgara':AT73.grid=!AT73.grid;b.classList.toggle('on',AT73.grid);dirty73();break;case'boy':AT73.ref=!AT73.ref;b.classList.toggle('on',AT73.ref);dirty73();break;
  case'oyun':oyun73();break;case'cogalt':dup73(false);break;case'aynala':dup73(true);break;case'sil':del73();break;case'mkapat':modal73(null);break;case'katalog':katModal73();break;case'yogun':yogun73();break;
  case'doldur':{const p=AT73.sel;if(!p)break;pushU73(snapGeo73(p));const g=p.mesh.geometry;fill73(g.attributes.color.array,AT73.col);g.attributes.color.needsUpdate=true;p.col=AT73.col;p.painted=0;uiRight73();dirty73();break;}}return;}
 if(D.mode){AT73.mode=D.mode;oyunOff73();uiLeft73();hint73();brushRing73(null);dirty73();return;}
 if(D.add){add73(D.add);return;}if(D.tool){AT73.tool=D.tool;uiLeft73();hint73();return;}if(D.ax!=null&&b.closest('.at-ax')){AT73.ax=D.ax;uiLeft73();hint73();return;}
 if(D.br){AT73.brush=D.br;uiLeft73();hint73();return;}if(D.col){AT73.col=D.col;uiLeft73();return;}if(D.tab){AT73.tab=D.tab;uiRight73();return;}
 if(D.eye){const p=AT73.doc.parts.find(x=>x.uid==D.eye);if(p){pushU73(snapDoc73());p.gizli=p.gizli?0:1;xf73(p);uiRight73();uiBud73();dirty73();}e.stopPropagation();return;}
 if(D.sel){AT73.sel=AT73.doc.parts.find(x=>x.uid==D.sel)||null;uiRight73();uiLeft73();dirty73();return;}
 if(D.tpl){newDoc73(D.tpl);modal73(null);toast73('Şablon açıldı · sağda Kimlik sekmesinden etiketle');return;}
 if(D.libdel){e.stopPropagation();libDel73(D.libdel,acModal73);return;}
 if(D.open){libAll73(L=>{const x=L.find(y=>y.id===D.open);if(x)openFile73(x.file);});return;}
 if(D.openrepo){const a=VK72.by[D.openrepo];if(a)openFile73(a);return;}
 if(D.kat){al73(D.kat);return;}}
function input73(e){const t=e.target,D=t.dataset,d=AT73.doc;if(!d)return;
 if(t.id==='atKs73'){katSuz73(t.value);return;}
 if(t.id==='atAd73'){d.ad=t.value;return;}if(t.id==='atTur73'){if(e.type!=='change')return;d.tur=t.value;d.meta=Object.assign(metaDef73(d.tur),{});uiRight73();dirty73();return;}
 if(D.opt){const o=D.opt;if(o==='bs'){AT73.bs=t.value/100;const v=AT73.ui.querySelector('#atBsV73');if(v)v.textContent=t.value+' cm';}else if(o==='bp'){AT73.bp=t.value/100;const v=AT73.ui.querySelector('#atBpV73');if(v)v.textContent='%'+t.value;}
  else if(o==='col'){AT73.col=t.value;if(e.type==='change')uiLeft73();}else AT73[o]=t.checked;return;}
 const p=AT73.sel;
 if(D.pf&&p){if(e.type!=='change'&&D.pf!=='ad')return;pushU73(snapDoc73());const k=D.pf;
  if(k==='ad'){p.ad=t.value;if(e.type==='change')uiRight73();return;}
  if(k==='col'){if(p.painted){AT73.undo.pop();pushU73(snapGeo73(p));}p.col=t.value;const g=p.mesh.geometry;fill73(g.attributes.color.array,p.col);g.attributes.color.needsUpdate=true;p.painted=0;}
  else if(k==='eklem'){p.eklem=t.value;}
  else if(k==='mat'||k==='flat'){p[k]=k==='flat'?(t.checked?1:0):t.value;p.mesh.material.dispose();p.mesh.material=mat73(p);}
  else if(k==='res'){const nr=+t.value;if(nr!==p.res){if(p.mesh.geometry.attributes.position.array.some((v,i)=>Math.abs(v-p.base[i])>1e-5)&&!confirm('Çözünürlük değişince bu parçadaki heykel ve boya sıfırlanır. Devam?')){AT73.undo.pop();t.value=p.res;return;}p.res=nr;p.d=null;p.vc=null;p.painted=0;p.mesh.geometry=null;partBuild73(p);}}
  uiRight73();uiBud73();dirty73();return;}
 if(D.pv&&p&&e.type==='change'){const[k,j]=D.pv.split('.'),v=parseFloat(t.value);if(!isFinite(v))return;pushU73(snapDoc73());
  if(k==='r'){const e0=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().fromArray(p.q)),a=[e0.x,e0.y,e0.z];a[+j]=v*Math.PI/180;p.q=new THREE.Quaternion().setFromEuler(new THREE.Euler(a[0],a[1],a[2])).toArray();}
  else{p[k][+j]=k==='s'?Math.max(.005,v):v;}xf73(p);dirty73();return;}
 if(D.md){d[D.md]=D.md==='id'?slug73(t.value):t.value;if(D.md==='id'&&e.type==='change')t.value=d.id;return;}
 const m=d.meta||(d.meta={});
 if(D.mm){if(e.type!=='change')return;const num=['t','siklik','olcek','r'].includes(D.mm);m[D.mm]=num?(parseFloat(t.value)||0):t.value;return;}
 if(D.myer){m.yerine=t.checked&&m.kaynak?m.kaynak.anahtar:'';uiRight73();return;}
 if(D.mc){m[D.mc]=t.checked?1:0;return;}
 if(D.mb!=null){const i=+D.mb,L=m.bolum||(m.bolum=[]);const ix=L.indexOf(i);if(t.checked&&ix<0)L.push(i);if(!t.checked&&ix>=0)L.splice(ix,1);L.sort();return;}
 if(D.mi){if(e.type!=='change')return;const[k,j]=D.mi.split('.'),I=m.imp||(m.imp={}),v=t.value===''?0:parseFloat(t.value)||0;const a=I[k]||[0,0];a[+j]=v;if(+j===0&&!I[k])a[1]=v;I[k]=a;if(!a[0]&&!a[1])delete I[k];return;}
 if(D.a==='dosya'&&e.type==='change'&&t.files&&t.files[0]){const r=new FileReader();r.onload=()=>{try{openFile73(JSON.parse(r.result));}catch(x){toast73('Dosya okunamadı');}};r.readAsText(t.files[0]);}}
/* ---------- klavye ---------- */
addEventListener('keydown',e=>{if(e.code==='F9'&&!AT73.open){e.preventDefault();open73();return;}if(!AT73.open)return;const tg=e.target.tagName;if(tg==='INPUT'||tg==='TEXTAREA'||tg==='SELECT'){if(e.key==='Escape')e.target.blur();return;}
 const c=e.ctrlKey||e.metaKey,k=e.key.toLowerCase();let hit=true;
 if(c&&k==='z'){e.shiftKey?redo73():undo73();}else if(c&&k==='y')redo73();else if(c&&k==='s')save73();
 else if(k==='1'||k==='2'||k==='3'){AT73.mode=['parca','heykel','boya'][+k-1];oyunOff73();uiLeft73();hint73();dirty73();}
 else if(k==='g'||k==='r'||k==='s'){AT73.tool={g:'tasi',r:'dondur',s:'olcek'}[k];AT73.mode='parca';uiLeft73();hint73();}
 else if(k==='x'||k==='y'||k==='z'){AT73.ax=AT73.ax===k?'':k;uiLeft73();hint73();}
 else if(k==='d')dup73(false);else if(k==='m')dup73(true);else if(k==='delete'||k==='backspace')del73();else if(k==='f')frame73();
 else if(k==='['||k===']'){AT73.bs=Math.max(.01,Math.min(.4,AT73.bs*(k==='['?.85:1.18)));uiLeft73();}
 else if(k==='escape'){if(AT73.ui.querySelector('#atM73.on'))modal73(null);else{AT73.sel=null;ui73();dirty73();}}else hit=false;
 if(hit){e.preventDefault();e.stopPropagation();}},true);
/* ---------- Safari / iPad: dokunma ve kalem editöre kilitlenir (sayfa kaymaz, yakınlaşmaz, Safari çubukları oynamaz) ---------- */
function pd73(e){e.preventDefault();}
function tm73(e){const t=e.target,s=t&&t.closest&&t.closest('.at-left,.at-rb,.at-mw,textarea');if(s&&e.touches&&e.touches.length===1&&s.scrollHeight>s.clientHeight+1)return;if(e.cancelable)e.preventDefault();}
function lock73(on){if(!!AT73.lk===on)return;AT73.lk=on;const D=document,o={passive:false};D.documentElement.classList.toggle('at73lock',on);
 const f=on?'addEventListener':'removeEventListener';D[f]('touchmove',tm73,o);D[f]('gesturestart',pd73,o);D[f]('gesturechange',pd73,o);D[f]('gestureend',pd73,o);D[f]('dblclick',pd73,o);
 if(on)scrollTo(0,0);}
function fs73(){const d=document,el=d.documentElement;if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d);return;}
 const r=el.requestFullscreen||el.webkitRequestFullscreen;const no=()=>toast73('Bu tarayıcı sayfayı tam ekran yapamıyor · Safari: Paylaş › <b>Ana Ekrana Ekle</b> ile tam ekran uygulama olarak aç');
 if(!r){no();return;}try{const p=r.call(el,{navigationUI:'hide'});if(p&&p.catch)p.catch(no);}catch(e){no();}}
['fullscreenchange','webkitfullscreenchange'].forEach(t=>document.addEventListener(t,()=>{if(AT73.open){setTimeout(size73,120);const b=AT73.ui&&AT73.ui.querySelector('[data-a="tamekran"]');if(b)b.classList.toggle('on',!!(document.fullscreenElement||document.webkitFullscreenElement));}}));
/* ---------- aç / kapat ---------- */
function open73(){if(AT73.open)return;init73();AT73.prev=MODE;MODE='atolye';AT73.open=true;AT73.ui.classList.add('on');document.body.classList.add('at73on');lock73(true);size73();if(!AT73.doc)newDoc73('kilic');else ui73();dirty73();if(!AT73.raf)loop73();}
function close73(){if(!AT73.open)return;try{if(AT73.doc&&AT73.doc.parts.length&&AT73.doc.ad.trim())libPut73(fileOf73(),thumb73());}catch(e){}AT73.open=false;AT73.ui.classList.remove('on');document.body.classList.remove('at73on');lock73(false);modal73(null);
 MODE=AT73.prev&&AT73.prev!=='atolye'?AT73.prev:'title';AT73.pts.clear();AT73.g=null;AT73.st=null;}
/* oyun açıkken çizilmez (atölye kendi kanvasında, yalnız değişince çizer) */
{const _rn=render;render=function(){if(AT73.open)return;return _rn.apply(this,arguments);};}
/* giriş: Ayarlar › Geliştirici, ?atolye */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="sub">Geliştirici</div><div class="clw"><button class="btn" data-at73="1">Varlık Atölyesi (F9)</button> <a class="btn" href="editor/" target="_blank" rel="noopener">Ayrı sayfada aç ↗</a></div>`;};}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-at73]')){try{if(typeof closePanel==='function')closePanel();}catch(x){}open73();}});
if(SOLO73){const go=()=>open73();if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();}
else if(/[?&]atolye\b/.test(location.search))setTimeout(()=>{open73();const m=/[?&]atolye=al:([a-z]+:[A-Za-z0-9_-]+)/.exec(location.search);if(m)al73(m[1]);else if(/[?&]atolye=katalog/.test(location.search))katModal73();},1800);
/* ================= Oyundan al: oyunun mevcut görsellerini düzenlenebilir parçalara çevirir =================
 • GLB (179 model): her ağ bir "özel" parça; doku köşe renklerine örneklenir (ince doku ayrıntısı kaybolur), çok yoğunsa ~9000 üçgene kümelenir.
   Ölçek oyundaki boyuna çekilir (silah: kabza orijinde, namlu +Y); meta.kaynak {k,c} oyunda GLB'nin kendi çerçevesine geri çevirir.
 • Prosedürel silah tipleri ve eşyalar (yalnız oyunun içindeki atölyede: oyun kodu orada): kutu/silindir/küre/koni gerçek ilkel parça olur (heykele hazır), gerisi özel parça.
 • İskeletli karakter modelleri alınmaz. Sonuç: meta.yerine = kaynak anahtarı → kaydedince orijinalin yerine geçer (72_varlik). ================= */
const KAT73={list:null};
const PROPK73=[['urn','Küp'],['barrel','Fıçı'],['crate','Sandık'],['coffin','Tabut'],['bones','Kemik yığını'],['candles','Mumlar'],['banner','Sancak'],['statue','Heykel'],['web','Örümcek ağı'],['anvil','Örs'],['crystal','Kristal']];
function katLoad73(cb){if(KAT73.list)return cb(KAT73.list);fetch(ASSET_BASE+'varlik/katalog.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{KAT73.list=(j&&j.glb)||[];cb(KAT73.list);}).catch(()=>{KAT73.list=[];cb([]);});}
function katAd73(k){const[a,b]=String(k).split(':');if(a==='dusman'||a==='boss'||a==='rig'){const S=VK72.rigSeen[k];return'Karakter: '+(S?S.ad:k)+' (bu görünüşteki herkes)';}if(a==='glb')return'Model: '+b;if(a==='silah'){const w=WM73.find(x=>x[0]===b);return'Silah tipi: '+(w?w[1]:b)+' (bu tipteki tüm silahlar)';}if(a==='prop'){const p=PROPK73.find(x=>x[0]===b);return'Eşya: '+(p?p[1]:b)+' (prosedürel)';}return k;}
function katModal73(){katLoad73(L=>{const card=(k,ik,ad,alt,srch)=>`<div class="at-card at-kc" data-kat="${esc73(k)}" data-k="${esc73((srch||ad).toLowerCase())}"><i class="at-ki">${ik}</i><b>${esc73(ad)}</b><small>${esc73(alt)}</small></div>`;
 const g=t=>L.filter(e=>e.tip===t),sec=(bas,html)=>html?`<div class="at-libh at-ksec"><b>${bas}</b></div><div class="at-lib">${html}</div>`:'';
 const pro=SOLO73?' · oyunda açılır ↗':'';
 modal73(`<h3>Oyundan al</h3><p class="at-note">Oyundaki bir modeli düzenlenebilir parçalara çevirir. Düzenle, kaydet, Claude'a ver: oyunda orijinalin yerine geçer (Kimlik sekmesinde açıp kapatabilirsin). Dokulu modellerde renk köşelere işlenir, ince doku ayrıntısı gider. İskeletli karakterler alınamaz.</p>
 <input id="atKs73" placeholder="Ara… (ör. barrel, sword, lamp)" autocomplete="off">
 ${sec('Silah modelleri',g('silah').map(e=>card('glb:'+e.n,'🗡',e.n,(WM73.find(w=>w[0]===e.wm)||['',e.wm])[1]+' · '+e.kb+' KB')).join(''))}
 ${sec('Silah tipleri (prosedürel)',WM73.map(w=>card('silah:'+w[0],'⚔',w[1],'tüm '+w[1].toLowerCase()+' silahları'+pro,w[1]+' '+w[0])).join(''))}
 ${sec('Eşya ve dekor modelleri',g('dekor').map(e=>card('glb:'+e.n,'🛢',e.n,e.yer+' · '+e.kb+' KB')).join(''))}
 ${sec('Eşyalar (prosedürel)',PROPK73.map(p=>card('prop:'+p[0],'▤',p[1],p[0]+pro,p[1]+' '+p[0])).join(''))}
 ${karSec73(card,sec)}
 ${sec('Diğer modeller',g('diger').map(e=>card('glb:'+e.n,'◈',e.n,e.yer+' · '+e.kb+' KB')).join(''))}
 ${L.length?'':'<p class="at-note">Model listesi yüklenemedi (assets/varlik/katalog.json).</p>'}
 <button data-a="mkapat" class="at-wide">Kapat</button>`);});}
function katSuz73(q){q=String(q||'').toLowerCase().trim();const M=AT73.ui.querySelector('#atM73');M.querySelectorAll('.at-kc').forEach(c=>{c.style.display=!q||c.dataset.k.includes(q)?'':'none';});
 M.querySelectorAll('.at-ksec').forEach(h=>{const lib=h.nextElementSibling;h.style.display=lib&&[...lib.children].some(c=>c.style.display!=='none')?'':'none';});}
/* yükleyici (oyunda zaten var; ayrı sayfada gerekince CDN'den) */
function scr73(src){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s);});}
let GL73=null;
async function gltf73(){if(GL73)return GL73;const V=(SOLO73?'../':'')+'vendor/three-r147/examples/js/',C='https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/',ld=f=>scr73(V+f).catch(()=>scr73(C+f));
 if(!THREE.GLTFLoader)await ld('loaders/GLTFLoader.js');if(typeof MeshoptDecoder==='undefined')await ld('libs/meshopt_decoder.js');
 GL73=new THREE.GLTFLoader();GL73.setMeshoptDecoder(MeshoptDecoder);return GL73;}
/* malzeme tahmini */
function matOf73(m){if(!m)return'tas';if(m.isMeshBasicMaterial)return'isik';const e=m.emissive;if(e&&(m.emissiveIntensity||1)*(e.r+e.g+e.b)>1.2&&!m.emissiveMap)return'isik';const nm=(m.name||'').toLowerCase();
 if(/gold|brass|bronze|copper/.test(nm))return'altin';if(/wood|plank|bark|log|branch|trunk|root/.test(nm))return'ahsap';if(/bone|skull/.test(nm))return'kemik';if(/cloth|fabric|banner|linen|rope/.test(nm))return'kumas';if(/leather/.test(nm))return'deri';
 if(/metal|iron|steel|blade/.test(nm))return'metal';
 if(m.metalnessMap){const px=texPx73(m.metalnessMap);if(px){let a=0,k=0;for(let i=2;i<px.d.length;i+=4*61){a+=px.d[i];k++;}if(k&&a/k/255*(m.metalness==null?1:m.metalness)>.5)return'metal';}}
 const hsl={h:0,s:0,l:0};if(m.color)m.color.getHSL(hsl);if(hsl.h>.03&&hsl.h<.15&&hsl.s>.25)return'ahsap';if((m.metalness||0)>.5&&!m.metalnessMap&&hsl.s<.25)return'metal';if(m.isMeshPhongMaterial&&m.shininess>=30)return'metal';
 if(AL73.silah&&hsl.s<.2&&hsl.l>.3)return'metal';return'tas';}
const AL73={silah:false};
/* doku pikselleri (bir kez) */
function texPx73(t){if(!t||!t.image)return null;if(t.__px!==undefined)return t.__px;t.__px=null;try{const im=t.image,w=im.width,h=im.height;if(!w||!h)return null;const c=document.createElement('canvas'),k=Math.min(1,1024/Math.max(w,h));c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
 const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);t.__px={w:c.width,h:c.height,d:x.getImageData(0,0,c.width,c.height).data,fy:!!t.flipY};}catch(e){}return t.__px;}
const S2L73=new Float32Array(256).map((_,i)=>Math.pow(i/255,2.2));
function texAt73(px,u,v,out){u-=Math.floor(u);v-=Math.floor(v);if(px.fy)v=1-v;const x=Math.min(px.w-1,Math.floor(u*px.w)),y=Math.min(px.h-1,Math.floor(v*px.h)),i=(y*px.w+x)*4;out[0]=S2L73[px.d[i]];out[1]=S2L73[px.d[i+1]];out[2]=S2L73[px.d[i+2]];}
/* ilkel tanıma: kutu / silindir / koni / küre (geometri parametresi + sınır kutusu tutarlıysa) */
function primOf73(g){const q=g.parameters,ty=g.type;if(!q)return null;let t=null,d=null;const full=a=>a==null||Math.abs(a-Math.PI*2)<1e-3;
 if(ty==='BoxGeometry'){t='kutu';d=[q.width,q.height,q.depth];}
 else if(ty==='CylinderGeometry'&&!q.openEnded&&full(q.thetaLength)){if(Math.abs(q.radiusTop-q.radiusBottom)<1e-4){t='silindir';d=[q.radiusTop*2,q.height,q.radiusTop*2];}else if(q.radiusTop<1e-4){t='koni';d=[q.radiusBottom*2,q.height,q.radiusBottom*2];}}
 else if(ty==='ConeGeometry'&&!q.openEnded&&full(q.thetaLength)){t='koni';d=[q.radius*2,q.height,q.radius*2];}
 else if(ty==='SphereGeometry'&&full(q.phiLength)&&(q.thetaLength==null||Math.abs(q.thetaLength-Math.PI)<1e-3)&&!q.thetaStart){t='kure';d=[q.radius*2,q.radius*2,q.radius*2];}
 if(!t)return null;if(!g.boundingBox)g.computeBoundingBox();const b=g.boundingBox,c=new THREE.Vector3(),z=new THREE.Vector3();b.getCenter(c);b.getSize(z);
 if(c.length()>1e-3||Math.abs(z.x-d[0])>1e-3||Math.abs(z.y-d[1])>1e-3||Math.abs(z.z-d[2])>1e-3)return null;return{t,d};}
const hex73=(r,g,b)=>'#'+new THREE.Color(Math.min(1,r),Math.min(1,g),Math.min(1,b)).getHexString();
/* bir ağı parçaya çevir. T: kaynak kök → atölye uzayı */
function meshPart73(o,T,prim){const M=new THREE.Matrix4().multiplyMatrices(T,o.matrixWorld),mats=Array.isArray(o.material)?o.material:[o.material],m0=mats[0];
 if(prim&&!Array.isArray(o.material)){const pr=primOf73(o.geometry);if(pr&&M.determinant()>0){const p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3();M.decompose(p,q,s);
   const chk=new THREE.Matrix4().compose(p,q,s);if(chk.elements.every((v,i)=>Math.abs(v-M.elements[i])<1e-3*(1+Math.abs(v)))){const c=m0&&m0.color?m0.color:new THREE.Color(.7,.7,.7);
    return{t:pr.t,res:2,p:p.toArray(),q:q.toArray(),s:[s.x*pr.d[0],s.y*pr.d[1],s.z*pr.d[2]],col:hex73(c.r,c.g,c.b),mat:matOf73(m0),flat:pr.t==='kutu'?1:0,ad:o.name&&!/^\d*$/.test(o.name)?o.name.slice(0,30):''};}}}
 const g=o.geometry,pa=g.attributes.position,n=pa.count;if(!n)return null;const uv=g.attributes.uv,vc=g.attributes.color,ix=g.index?g.index.array:null,L=ix?ix.length:n;
 const W=new Float32Array(n*3),C=new Float32Array(n*3),v=new THREE.Vector3(),tc=[1,1,1],vm=new Int16Array(n).fill(-1),na=g.attributes.normal,N=na?new Float32Array(n*3):null,nm=new THREE.Matrix3().getNormalMatrix(M);
 if(N)for(let i=0;i<n;i++){v.fromBufferAttribute(na,i).applyMatrix3(nm).normalize();N[i*3]=v.x;N[i*3+1]=v.y;N[i*3+2]=v.z;}
 for(const gr of (g.groups&&g.groups.length?g.groups:[{start:0,count:L,materialIndex:0}]))for(let k=gr.start;k<Math.min(L,gr.start+gr.count);k++){const i=ix?ix[k]:k;if(vm[i]<0)vm[i]=gr.materialIndex||0;}
 for(let i=0;i<n;i++){v.fromBufferAttribute(pa,i).applyMatrix4(M);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z;const mt=mats[Math.max(0,vm[i])]||m0,c=mt&&mt.color?mt.color:{r:.7,g:.7,b:.7};let r=c.r,gg=c.g,b=c.b;
  const px=mt&&mt.map&&uv?texPx73(mt.map):null;if(px){texAt73(px,uv.getX(i),uv.getY(i),tc);r*=tc[0];gg*=tc[1];b*=tc[2];}if(vc){r*=vc.getX(i);gg*=vc.getY(i);b*=vc.getZ(i);}C[i*3]=r;C[i*3+1]=gg;C[i*3+2]=b;}
 const flip=M.determinant()<0,I=new Uint32Array(L);for(let t=0;t<L;t+=3){const a=ix?ix[t]:t,b=ix?ix[t+1]:t+1,c=ix?ix[t+2]:t+2;I[t]=a;I[t+1]=flip?c:b;I[t+2]=flip?b:c;}
 const raw=weldC73(W,C,I,N);return{t:'ozel',raw,flat:raw.sharp?1:0,mat:matOf73(m0),ad:(o.name&&!/^\d*$/.test(o.name)?o.name:(m0&&m0.name)||'').slice(0,30)};}
/* konumla kaynaştır, dikiş renklerini ortala */
function weldC73(W,C,I,N){const n=W.length/3,map=new Map(),rem=new Int32Array(n),acc=[];for(let i=0;i<n;i++){const k=Math.round(W[i*3]*1e4)+'_'+Math.round(W[i*3+1]*1e4)+'_'+Math.round(W[i*3+2]*1e4);let j=map.get(k);
  if(j===undefined){j=acc.length;acc.push([W[i*3],W[i*3+1],W[i*3+2],0,0,0,0]);map.set(k,j);}const A=acc[j];A[3]+=C[i*3];A[4]+=C[i*3+1];A[5]+=C[i*3+2];A[6]++;rem[i]=j;}
 const W2=new Float32Array(acc.length*3),C2=new Float32Array(acc.length*3);acc.forEach((A,j)=>{W2[j*3]=A[0];W2[j*3+1]=A[1];W2[j*3+2]=A[2];C2[j*3]=A[3]/A[6];C2[j*3+1]=A[4]/A[6];C2[j*3+2]=A[5]/A[6];});
 const J=[];for(let t=0;t<I.length;t+=3){const a=rem[I[t]],b=rem[I[t+1]],c=rem[I[t+2]];if(a!==b&&b!==c&&a!==c)J.push(a,b,c);}
 /* sert kenarlı model mi? kaynaştırılmış yumuşak normaller asıl normallerden çok sapıyorsa köşeli gölgelendirme */
 let sharp=false;if(N&&J.length){const S=new Float32Array(W2.length),e1=new THREE.Vector3(),e2=new THREE.Vector3(),f=new THREE.Vector3(),pa=new THREE.Vector3();
  for(let t=0;t<J.length;t+=3){pa.fromArray(W2,J[t]*3);e1.fromArray(W2,J[t+1]*3).sub(pa);e2.fromArray(W2,J[t+2]*3).sub(pa);f.crossVectors(e1,e2);for(let q=0;q<3;q++){const o=J[t+q]*3;S[o]+=f.x;S[o+1]+=f.y;S[o+2]+=f.z;}}
  let dot=0;for(let i=0;i<n;i++){const o=rem[i]*3,l=Math.hypot(S[o],S[o+1],S[o+2])||1;dot+=(S[o]*N[i*3]+S[o+1]*N[i*3+1]+S[o+2]*N[i*3+2])/l;}sharp=dot/n<.9;}
 return{W:W2,C:C2,I:J,sharp};}
/* parçalar → atölye belgesi (çok yoğunsa ortak hücreyle kümele; her özel parça kendi merkezine) */
const ALMAX73=9000;
function toDoc73(parts,o){const oz=parts.filter(p=>p&&p.t==='ozel'),cnt=r=>r.reduce((a,x)=>a+x.I.length/3,0),tot=cnt(oz.map(p=>p.raw));
 if(tot>ALMAX73){const run=c=>oz.map(p=>clus73({W:p.raw.W,C:p.raw.C,I:p.raw.I},c));let lo=.0005,hi=.5,best=null;for(let it=0;it<16;it++){const mid=Math.sqrt(lo*hi),r=run(mid);if(cnt(r)<=ALMAX73){best=r;hi=mid;}else lo=mid;}
  (best||run(hi)).forEach((r,i)=>{oz[i].raw={W:r.W,C:r.C,I:Array.from(r.I)};});}
 const out=[];for(const p of parts){if(!p)continue;if(p.t!=='ozel'){out.push(p);continue;}const{W,C,I}=p.raw;if(I.length<3)continue;const n=W.length/3,b=new THREE.Box3(),v=new THREE.Vector3();
  for(let i=0;i<n;i++)b.expandByPoint(v.fromArray(W,i*3));const c=new THREE.Vector3();b.getCenter(c);const P=new Float32Array(n*3),U=new Uint8Array(n*3);let sr=0,sg=0,sb=0;
  for(let i=0;i<n;i++){P[i*3]=W[i*3]-c.x;P[i*3+1]=W[i*3+1]-c.y;P[i*3+2]=W[i*3+2]-c.z;for(let q=0;q<3;q++)U[i*3+q]=Math.round(Math.min(1,C[i*3+q])*255);sr+=C[i*3];sg+=C[i*3+1];sb+=C[i*3+2];}
  const big=n>65535;out.push({t:'ozel',eklem:p.eklem||'',res:2,p:c.toArray(),q:[0,0,0,1],s:[1,1,1],col:hex73(sr/n,sg/n,sb/n),mat:p.mat,flat:p.flat?1:0,ad:p.ad,gp:b64e73(P.buffer),gi:b64e73((big?new Uint32Array(I):new Uint16Array(I)).buffer),gi32:big?1:0,vc:b64e73(U.buffer)});}
 return{fmt:'kmvarlik',id:'',ad:o.ad,tur:o.tur,meta:Object.assign(metaDef73(o.tur),o.meta||{}),not:'',parts:out};}
function walk73(o,cb,noGlb){if(noGlb&&o.userData&&o.userData.glb)return;if(o.isMesh)cb(o);for(const c of o.children)walk73(c,cb,noGlb);}
function alBitir73(f,uyar){loadDoc73(f);AT73.doc.id='';modal73(null);AT73.tab='kimlik';uiRight73();const n=triRaw73();
 toast73('<b>'+esc73(f.ad)+'</b> alındı · '+f.parts.length+' parça, '+n+' üçgen'+(n>AT73.budget?' (oyunda '+AT73.budget+"'e indirgenir)":'')+(uyar?' · '+uyar:'')+' · Kimlik: orijinalin yerine geçer');}
/* giriş: anahtar 'glb:ad' | 'silah:tip' | 'prop:tür' */
async function al73(key){const[k,ad]=String(key).split(':');if(!ad)return;
 if(k!=='glb'&&SOLO73){if(k==='kat'){toast73('Karakterler oyun kodundan üretilir · oyunun içindeki atölye açılıyor…');setTimeout(()=>window.open('../?atolye=katalog','_blank'),400);return;}toast73('Prosedürel modeller oyun kodundan üretilir · oyunun içindeki atölyede açılıyor…');setTimeout(()=>window.open('../?atolye=al:'+encodeURIComponent(k)+':'+encodeURIComponent(ad),'_blank'),400);return;}
 if(AT73.doc&&AT73.doc.parts.length&&AT73.doc.ad.trim())try{libPut73(fileOf73(),thumb73());}catch(e){}
 try{if(k==='glb')await alGlb73(ad);else if(k==='silah')alSilah73(ad);else if(k==='prop')alProp73(ad);else if(k==='dusman'||k==='boss'||k==='rig')alRig73(key);}catch(e){console.warn('atolye73 al',e);toast73('Alınamadı: '+esc73(e&&e.message||e));}}
async function alGlb73(n){toast73(esc73(n)+' yükleniyor…');const L=await gltf73(),e=(KAT73.list||[]).find(x=>x.n===n)||{tip:'diger'};
 const gl=await new Promise((ok,no)=>L.load(ASSET_BASE+n+'.glb',ok,undefined,no));const sc=gl.scene;let skin=0;sc.traverse(o=>{if(o.isSkinnedMesh)skin++;});if(skin){toast73('Bu iskeletli (animasyonlu) bir model · atölyede düzenlenemez');return;}
 sc.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(sc),z=new THREE.Vector3();b.getSize(z);const cx=(b.min.x+b.max.x)/2,cz=(b.min.z+b.max.z)/2,mx=Math.max(z.x,z.y,z.z,1e-4);let k,c;
 if(e.tip==='silah'){k=e.len/Math.max(1e-4,z.y);c=[cx,b.min.y+z.y*e.gt,cz];}else{k=e.h?e.h/Math.max(1e-4,z.y):(mx>3||mx<.08?1.2/mx:1);c=[cx,b.min.y,cz];}
 const T=new THREE.Matrix4().makeScale(k,k,k).multiply(new THREE.Matrix4().makeTranslation(-c[0],-c[1],-c[2])),parts=[];walk73(sc,o=>parts.push(meshPart73(o,T,false)));
 const tur=e.tip==='silah'?'silah':'dekor',meta={yerine:'glb:'+n,kaynak:{anahtar:'glb:'+n,k:Math.round(k*1e6)/1e6,c:c.map(v=>Math.round(v*1e6)/1e6)}};if(tur==='silah')meta.m=e.wm||'sword';
 const f=toDoc73(parts,{ad:n.replace(/_/g,' ')+' (düzenleme)',tur,meta});if(!f.parts.length){toast73('Modelde ağ bulunamadı');return;}alBitir73(f,'doku renkleri köşelere işlendi');}
function alSilah73(m){VK72.noOver=true;let g;try{g=weaponMesh(m,0xa8a8b0);}finally{VK72.noOver=false;}const r=new THREE.Group();r.add(g);r.updateMatrixWorld(true);
 const T=new THREE.Matrix4().makeRotationX(-Math.PI/2),parts=[];AL73.silah=true;try{walk73(g,o=>parts.push(meshPart73(o,T,true)),true);}finally{AL73.silah=false;}
 const w=WM73.find(x=>x[0]===m),f=toDoc73(parts,{ad:(w?w[1]:m)+' (oyun)',tur:'silah',meta:{m,yerine:'silah:'+m,kaynak:{anahtar:'silah:'+m}}});if(!f.parts.length){toast73('Bu silah tipinin prosedürel modeli yok');return;}alBitir73(f);}
function alProp73(kind){const fz={group:new THREE.Group(),lights:[],anim:[],emit:[],brk:[],col10:[],act:(typeof Z!=='undefined'&&Z&&Z.act)|0,kind:'dungeon',floor:1,rooms:[]};
 VK72.noOver=true;VK72.noPlace=true;let g;try{g=propMesh(kind,fz,0,0,0,-1);}finally{VK72.noOver=false;VK72.noPlace=false;}if(!g)return;g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.set(1,1,1);fz.group.updateMatrixWorld(true);
 const parts=[];walk73(g,o=>parts.push(meshPart73(o,new THREE.Matrix4(),true)),true);const p=PROPK73.find(x=>x[0]===kind);
 const f=toDoc73(parts,{ad:(p?p[1]:kind)+' (oyun)',tur:'dekor',meta:{yerine:'prop:'+kind,kaynak:{anahtar:'prop:'+kind}}});if(!f.parts.length){toast73('Bu eşyanın görünen modeli yok');return;}alBitir73(f,'rastgele parçalı eşyalarda bir örnek alındı');}
/* ================= Karakterler (prosedürel rig: düşman, boss, NPC, kasabalı) =================
 Rig dinlenme duruşunda kurulur; her eklemin altındaki ağlar eklem+malzeme başına tek "özel" parçada birleşir (parça.eklem).
 Yeni eklenen parça eklemsizse en yakın ekleme bağlanır (Özellik › Eklem ile değiştir). Oyun hali eklem başına gruplanır → 72_varlik deri ağı kurar.
 Silahlar ayrı kalır. Kahraman (oyuncu) rigleri alınmaz: kuşanılan zırhla her an yeniden kurulurlar. ================= */
const EKAD73={body:'Gövde kökü',hips:'Kalça',chest:'Gövde',head:'Baş',armL:'Sol kol',armR:'Sağ kol',handL:'Sol el',handR:'Sağ el',legL:'Sol bacak',legR:'Sağ bacak',tail:'Kuyruk',kneeL:'Sol diz',kneeR:'Sağ diz',elbL:'Sol dirsek',elbR:'Sağ dirsek',neck:'Boyun'};
function ekAd73(n){if(!n)return'';if(EKAD73[n])return EKAD73[n];const m=/^legs4\.(\d)$/.exec(n);if(m)return['Sol ön bacak','Sağ ön bacak','Sol arka bacak','Sağ arka bacak'][+m[1]]||n;return n;}
function ekAyna73(n){if(!n)return n;if(/L$/.test(n))return n.slice(0,-1)+'R';if(/R$/.test(n))return n.slice(0,-1)+'L';const m=/^legs4\.(\d)$/.exec(n);if(m)return'legs4.'+(+m[1]^1);return n;}
function ekList73(){const K=AT73.doc&&AT73.doc.meta&&AT73.doc.meta.kaynak;return K&&K.ek?K.ek:{hips:[0,.62,0],chest:[0,.62,0],head:[0,1.38,0],armL:[-.36,1.17,0],armR:[.36,1.17,0],handL:[-.36,.57,0],handR:[.36,.57,0],legL:[-.13,.62,0],legR:[.13,.62,0]};}
function ekOf73(p){if(p.eklem)return p.eklem;const E=ekList73(),c=new THREE.Vector3();if(p.mesh){if(!p.mesh.geometry.boundingSphere)p.mesh.geometry.computeBoundingSphere();c.copy(p.mesh.geometry.boundingSphere.center).applyMatrix4(p.mesh.matrixWorld);}else c.fromArray(p.p);
 let best='chest',bd=1e9;for(const n in E){if(n==='body')continue;const d=c.distanceToSquared(new THREE.Vector3().fromArray(E[n]));if(d<bd){bd=d;best=n;}}return best;}
function ekSec73(p){if(!AT73.doc||AT73.doc.tur!=='karakter')return'';const cur=ekOf73(p);return`<div class="at-f"><label>Eklem (animasyonda bununla döner)</label><select data-pf="eklem">${Object.keys(ekList73()).map(n=>`<option value="${esc73(n)}" ${n===cur?'selected':''}>${esc73(ekAd73(n))}</option>`).join('')}</select>${p.eklem?'':'<p class="at-note">Otomatik: en yakın eklem.</p>'}</div>`;}
function bud73(){return AT73.doc&&AT73.doc.tur==='karakter'?2000:AT73.budget;}
/* katalog bölümü */
function karSec73(card,sec){if(SOLO73)return sec('Karakterler',card('kat:hepsi','☻',"Düşmanlar, bosslar, NPC'ler",'oyunun içindeki atölyede açılır ↗','karakter düşman npc boss iskelet'));
 if(typeof ENEMY==='undefined')return'';const E=Object.keys(ENEMY).filter(t=>ENEMY[t]&&ENEMY[t].rig),B=typeof BOSS!=='undefined'?Object.keys(BOSS).filter(t=>BOSS[t]&&BOSS[t].rig):[];
 const N=Object.keys(VK72.rigSeen).filter(k=>k.startsWith('rig:'));
 return sec('Düşmanlar',E.map(t=>card('dusman:'+t,'☠',ENEMY[t].n||t,t+' · '+ENEMY[t].rig,(ENEMY[t].n||'')+' '+t+' düşman')).join(''))+
  sec('Bosslar',B.map(t=>card('boss:'+t,'♛',BOSS[t].n||t,t+' · '+BOSS[t].rig,(BOSS[t].n||'')+' '+t+' boss')).join(''))+
  sec("NPC'ler ve kasabalılar (bu oturumda görülenler)",N.length?N.map(k=>card(k,'☻',VK72.rigSeen[k].ad,VK72.rigSeen[k].o.rig+' · bu görünüşteki herkes',VK72.rigSeen[k].ad+' npc')).join(''):'')+
  (N.length?'':`<p class="at-note">NPC'ler kasabaya girince burada listelenir (her görünüş bir kez).</p>`);}
function rigOpt73(key){const[k,t]=key.split(':');if(k==='dusman'||k==='boss'){const d=(k==='boss'?BOSS:ENEMY)[t];if(!d)return null;
  return{rig:d.rig,col:d.col,skin:d.skin,eye:d.eye,sc:1,pose:d.pose,horns:d.horns,bow:d.bow,crown:d.crown,bloat:d.bloat,tusks:d.tusks,antlers:d.antlers,wpn:d.wpn==='sword'?'great':d.wpn||(t==='caster'||t==='shade'?'staff':(t==='brute'?'mace':null)),wcol:d.eye};}
 const S=VK72.rigSeen[key];return S?Object.assign({},S.o,{sc:1}):null;}
function alRig73(key){const o=rigOpt73(key);if(!o){toast73('Bu karakterin görünüşü bulunamadı');return;}let r=null;VK72.noOver=true;VK72.rigCtx=key;try{r=buildRig(o);}finally{VK72.noOver=false;VK72.rigCtx=null;}if(!r||!r.body)return;
 r.root.position.set(0,0,0);r.root.rotation.set(0,0,0);r.root.scale.set(1,1,1);r.root.updateMatrixWorld(true);const J=rigJoints72(r),inv=new Map();for(const n in J)inv.set(J[n],n);J.body=r.body;inv.set(r.body,'body');
 const T=new THREE.Matrix4(),G=new Map();
 r.body.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||o.userData.ol||o.userData.sk17||rigSilahMi72(o,r.body))return;for(let v=o;v&&v!==r.root;v=v.parent)if(!v.visible)return;
  let e='body';for(let p=o.parent;p&&p!==r.root;p=p.parent)if(inv.has(p)){e=inv.get(p);break;}const pt=meshPart73(o,T,false);if(!pt||!pt.raw.I.length)return;const k=e+'|'+pt.mat;
  let g=G.get(k);if(!g)G.set(k,g={eklem:e,mat:pt.mat,raws:[]});g.raws.push(pt.raw);});
 const parts=[];for(const g of G.values()){let nv=0;const W=[],C=[],I=[];let sh=0;for(const r0 of g.raws){for(let i=0;i<r0.W.length;i++){W.push(r0.W[i]);C.push(r0.C[i]);}for(const x of r0.I)I.push(x+nv);nv+=r0.W.length/3;if(r0.sharp)sh++;}
  const mt=['metal','isik','altin'].includes(g.mat)?g.mat:o.rig==='skel'?'kemik':'kumas';
  parts.push({t:'ozel',raw:{W:new Float32Array(W),C:new Float32Array(C),I},flat:sh*2>=g.raws.length?1:0,mat:mt,eklem:g.eklem,ad:ekAd73(g.eklem)+' · '+((MATS73.find(m=>m[0]===mt)||['',mt])[1])});}
 const ek={},v=new THREE.Vector3();for(const n in J){J[n].getWorldPosition(v);ek[n]=[+v.x.toFixed(4),+v.y.toFixed(4),+v.z.toFixed(4)];}
 try{if(r.sk17&&typeof unsk17==='function')unsk17(r);if(typeof disposeRig==='function')disposeRig(r);}catch(e){}
 const S=VK72.rigSeen[key],f=toDoc73(parts,{ad:(S?S.ad:key)+' (düzenleme)',tur:'karakter',meta:{yerine:key,kaynak:{anahtar:key,ek}}});if(!f.parts.length){toast73('Bu karakterde görünen parça yok');return;}
 alBitir73(f,'parçalar eklemlerine bağlı · ince işler için parçayı seçip Yoğunlaştır');}
/* parçayı yoğunlaştır: her üçgen 4'e (orta nokta), renk ve heykel korunur */
function yogun73(){const p=AT73.sel;if(!p||p.t!=='ozel')return;const g=p.mesh.geometry,I=g.index.array,A=g.attributes.position.array,Cc=g.attributes.color.array,B=p.base;
 if(I.length/3*4>24000){toast73('Bu parça zaten yeterince yoğun ('+I.length/3+' üçgen)');return;}pushU73(snapDoc73());
 const em=new Map(),pa=Array.from(A),pb=Array.from(B),pc=Array.from(Cc),J=[];
 const mid=(a,b)=>{const k=a<b?a*1048576+b:b*1048576+a;let j=em.get(k);if(j===undefined){j=pa.length/3;for(let q=0;q<3;q++){pa.push((A[a*3+q]+A[b*3+q])/2);pb.push((B[a*3+q]+B[b*3+q])/2);pc.push((Cc[a*3+q]+Cc[b*3+q])/2);}em.set(k,j);}return j;};
 for(let t=0;t<I.length;t+=3){const a=I[t],b=I[t+1],c=I[t+2],ab=mid(a,b),bc=mid(b,c),ca=mid(c,a);J.push(a,ab,ca,ab,b,bc,ca,bc,c,ab,bc,ca);}
 const G=new THREE.BufferGeometry(),big=pa.length/3>65535;G.setAttribute('position',new THREE.BufferAttribute(new Float32Array(pa),3));G.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pc),3));
 G.setIndex(new THREE.BufferAttribute(big?new Uint32Array(J):new Uint16Array(J),1));G.computeVertexNormals();G.computeBoundingSphere();p.mesh.geometry=G;p.base=new Float32Array(pb);p.adj=null;p.painted=1;
 uiRight73();uiBud73();dirty73();toast73('Yoğunlaştırıldı · '+J.length/3+' üçgen');}
