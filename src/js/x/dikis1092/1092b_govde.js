/* 1092b · Dikilen uzvun bedeni. Patronun 760 derisinden kopan kol (860'ın seçtiği üçgenler) kahramanın iskeletine yeniden bağlanır: üst kol, dirsek ve bilek ayrı ayrı kahramanın ölçüsüne oturur,
     kalınlığı patronunkidir. Kahramanın kendi kolu dikiş yerinden aşağıda dizinden çıkar (köşeler paylaşılır, delik görünmez: araya dikiş halkası girer). Uzuv başına tek çizim ve tek dış hat; kare başı iş yok,
     kemik yuvaları kemiğin çocuğudur. Eldeki silah kahramanın bileğinde kalır.
   Patronun gövdesi hiç kurulmadıysa bir kez kurulur; bu iş yükleme kartının ya da ameliyat perdesinin altında yapılır (hazirla). */
const DIKGV1092=(()=>{
 const Y7=YONTU760,U8=UZUV860,S={err:null,r:null,k:'',t:0,m:{},ms:0},V=new THREE.Vector3(),M=new THREE.Matrix4();
 const KEM={R:['upperarm_l','lowerarm_l','hand_l'],L:['upperarm_r','lowerarm_r','hand_r']};
 /* ---------- patron derisi ---------- */
 const G0=()=>new THREE.Group();
 function kaynak(id){for(const[k,K]of Y7.GEO)if(k.startsWith(id+'|')&&K.J)return K;const T=Y7.TAR.get(id);if(!T)return null;const t0=performance.now(),r={base:{},root:G0(),body:G0(),hips:G0(),chest:G0(),head:G0()};
  r.root.add(r.body);r.body.add(r.hips);r.hips.add(r.chest);r.chest.add(r.head);for(const k of['L','R']){r['arm'+k]=G0();r['hand'+k]=G0();r['leg'+k]=G0();r.chest.add(r['arm'+k]);r['arm'+k].add(r['hand'+k]);r.hips.add(r['leg'+k]);}
  const R0=Math.random;let h=0x3c6ef372;Math.random=()=>(h=(Math.imul(h,1664525)+1013904223)>>>0)/4294967296;try{const q=typeof HIGH!=='undefined'&&HIGH&&!(typeof MOBILE!=='undefined'&&MOBILE)?1:0,B=T.iskelet(r,T),J={};for(const n in B.J)J[n]=B.J[n];const Y=new Y7.Yontu(J,q,T.no*31+7);T.yap(Y,false);const K=Y.bitir(T);K.J=J;K.dn=B.dn||{};Y7.GEO.set(id+'|'+q,K);return K;}finally{Math.random=R0;S.ms+=performance.now()-t0;}}
 /* bağlı kabuklar: eldeki silah kolla gelmesin */
 function kok(G){const n=G.attributes.position.count,ix=G.index.array,f=new Int32Array(n);for(let i=0;i<n;i++)f[i]=i;const bul=a=>{while(f[a]!==a){f[a]=f[f[a]];a=f[a];}return a;};
  /* aynı yerdeki köşeler de bağlıdır */const m=new Map(),P=G.attributes.position.array;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*4e3)+','+Math.round(P[i*3+1]*4e3)+','+Math.round(P[i*3+2]*4e3),j=m.get(k);if(j==null)m.set(k,i);else f[bul(i)]=bul(j);}
  for(let t=0;t<ix.length;t+=3){const a=bul(ix[t]);f[bul(ix[t+1])]=a;f[bul(ix[t+2])]=bul(a);}const o=new Int32Array(n);for(let i=0;i<n;i++)o[i]=bul(i);return o;}
 /* d: 860 tablosundaki uzuv · L1,L2: kahramanın üst ve ön kol boyu. Kalınlık patronun kendi kalınlığından gelir, dikiş yerinde kahramanın koluna iner.
    Eldeki silah, asa, fener kabuk kabuk ayıklanır: yalnız kolun ekseninden uzağa taşan parçalar atılır */
 function deri(id,d,L1,L2){const K=kaynak(id);if(!K||!K.J[d.k])return null;const s=d.k.slice(3),J=K.J,A=J[d.k],E=J['elb'+s],H=J['hand'+s],G=K.G,at=G.attributes,si=at.skinIndex.array,sw=at.skinWeight.array,P=at.position.array,N=at.normal.array,ix=G.index.array,nv=P.length/3;
  const ua=A[1]-E[1],fa=E[1]-H[1],k1=L1/ua,k2=L2/fa,k0=(L1+L2)/(ua+fa),kx=k0*Math.min(1.7,Math.max(1,.105/(d.ka*k0))),el=new Set(['hand'+s,'buh','fener']),iy=new Set(d.kem),no=K.B.map(b=>!iy.has(b)?-1:b==='arm'+s?0:el.has(b)?2:1),kb=kok(G),al=-ua*d.kes,sec=new Uint8Array(nv);
  const M=new Map();for(let v=0;v<nv;v++){let w=0,h=0;for(let k=0;k<4;k++){const c=no[si[v*4+k]],q=sw[v*4+k];if(c>=0)w+=q;if(c===2)h+=q;}if(w<.5)continue;sec[v]=1;const r=kb[v],y=P[v*3+1]-A[1],q=Math.hypot(P[v*3]-A[0],P[v*3+2]-A[2]);let m=M.get(r);if(!m)M.set(r,m=[0,0,9,9,0,-9]);m[5]=Math.max(m[5],y);m[0]++;m[1]+=h>.5?1:0;m[2]=Math.min(m[2],y);m[3]=Math.min(m[3],q);m[4]=Math.max(m[4],q);}
  const at0=new Set();if(id!=='kok')for(const[r,m]of M){const e=m[1]>m[0]*.5;if(e?m[4]>.23||m[3]>.12||m[2]<-ua-fa-.26||m[5]>-ua||m[5]-m[2]>.3:m[4]>.38||m[2]<-ua-fa-.5)at0.add(r);}
  const m=new Map(),ve=[],I=[];for(let t=0;t<ix.length;t+=3){const a=ix[t],b=ix[t+1],c=ix[t+2];if(!(sec[a]&&sec[b]&&sec[c])||at0.has(kb[a])||(P[a*3+1]+P[b*3+1]+P[c*3+1])/3-A[1]>al+.03)continue;for(const v of[a,b,c]){if(!m.has(v)){m.set(v,ve.length);ve.push(v);}I.push(m.get(v));}}
  if(I.length<60)return null;const n=ve.length,p=new Float32Array(n*3),nn=new Float32Array(n*3),bi=new Uint16Array(n*4),bw=new Float32Array(n*4);
  for(let i=0;i<n;i++){const v=ve[i],y=Math.min(al+.02,P[v*3+1]-A[1]),w=[0,0,0],u=Math.min(1,Math.max(0,(al-y)/(ua*.5))),q=kx*(.62+.38*u*u*(3-2*u));p[i*3]=(P[v*3]-A[0])*q;p[i*3+1]=y>-ua?y*k1:-L1+(y+ua>-fa?(y+ua)*k2:-L2+(y+ua+fa)*kx);p[i*3+2]=(P[v*3+2]-A[2])*q;nn[i*3]=N[v*3];nn[i*3+1]=N[v*3+1];nn[i*3+2]=N[v*3+2];for(let k=0;k<4;k++){const c=no[si[v*4+k]];if(c>=0)w[c]+=sw[v*4+k];}const t=w[0]+w[1]+w[2]||1;for(let k=0;k<3;k++){bi[i*4+k]=k;bw[i*4+k]=w[k]/t;}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));for(const[a,q]of[['uv',2],['color',4],['aG',1]]){const A0=at[a].array,B=new Float32Array(n*q);for(let i=0;i<n;i++)for(let c=0;c<q;c++)B[i*q+c]=A0[ve[i]*q+c];g.setAttribute(a,new THREE.BufferAttribute(B,q));}
  g.setAttribute('skinIndex',new THREE.BufferAttribute(bi,4));g.setAttribute('skinWeight',new THREE.BufferAttribute(bw,4));g.setIndex(I);g.computeBoundingSphere();g.userData.kes=al*k1;g.userData.r=d.ka*kx*.62;return g;}
 /* baş: patronun başından kopan parça (boynuz) kahramanın başına oturur; tek kemik */
 function basDeri(id,d){const K=kaynak(id);if(!K)return null;const T=U8.secim(K,d).T,G=K.G,at=G.attributes,P=at.position.array,N=at.normal.array,ix=G.index.array,A=K.J.head,m=new Map(),ve=[],I=[];for(let t=0;t<T.length;t++)if(T[t]===1)for(let k=0;k<3;k++){const v=ix[t*3+k];if(!m.has(v)){m.set(v,ve.length);ve.push(v);}I.push(m.get(v));}
  if(I.length<60)return null;const n=ve.length,q=BAS.k,p=new Float32Array(n*3),nn=new Float32Array(n*3);for(let i=0;i<n;i++){const v=ve[i];p[i*3]=(P[v*3]-A[0])*q+BAS.x;p[i*3+1]=(P[v*3+1]-A[1])*q+BAS.y;p[i*3+2]=(P[v*3+2]-A[2])*q+BAS.z;for(let c=0;c<3;c++)nn[i*3+c]=N[v*3+c];}
  const g=new THREE.BufferGeometry(),bw=new Float32Array(n*4);for(let i=0;i<n;i++)bw[i*4]=1;g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(nn,3));for(const[a,w]of[['uv',2],['color',4],['aG',1]]){const A0=at[a].array,B=new Float32Array(n*w);for(let i=0;i<n;i++)for(let c=0;c<w;c++)B[i*w+c]=A0[ve[i]*w+c];g.setAttribute(a,new THREE.BufferAttribute(B,w));}
  g.setAttribute('skinIndex',new THREE.BufferAttribute(new Uint16Array(n*4),4));g.setAttribute('skinWeight',new THREE.BufferAttribute(bw,4));g.setIndex(I);g.computeBoundingSphere();return g;}
 const BAS={k:.47,x:.0,y:.03,z:0};
 /* ---------- kahramanın kolu ---------- */
 const SZ=new Map();
 function suz(o,yan,kes){const G=o.geometry,sk=o.skeleton,id=G.uuid+yan;if(SZ.has(id))return SZ.get(id);const b=KEM[yan],ek=yan==='R'?/_l$/:/_r$/,no=sk.bones.map(x=>x.name===b[0]?1:x.name===b[1]||x.name===b[2]||ek.test(x.name)&&/^(hand|thumb|index|middle|ring|pinky|lowerarm)/.test(x.name)?2:0),u=sk.bones.findIndex(x=>x.name===b[0]);if(u<0||!no.includes(2))return null;
  const e=sk.bones.find(x=>x.name===b[1]),D=e.position.clone(),L=D.length();D.normalize();M.copy(sk.boneInverses[u]).multiply(o.bindMatrix);const at=G.attributes,n=at.position.count,sil=new Uint8Array(n);let c=0;
  for(let i=0;i<n;i++){let w2=0,w1=0;for(let k=0;k<4;k++){const j=no[at.skinIndex.getComponent?at.skinIndex.getComponent(i,k):[at.skinIndex.getX(i),at.skinIndex.getY(i),at.skinIndex.getZ(i),at.skinIndex.getW(i)][k]],w=[at.skinWeight.getX(i),at.skinWeight.getY(i),at.skinWeight.getZ(i),at.skinWeight.getW(i)][k];if(j===2)w2+=w;else if(j===1)w1+=w;}
   if(w2>.5)sil[i]=1;else if(w1+w2>.6){V.fromBufferAttribute(at.position,i).applyMatrix4(M);if(V.dot(D)>L*kes)sil[i]=1;}if(sil[i])c++;}
  if(!c){SZ.set(id,G);return G;}const ix=G.index.array,I=[];for(let t=0;t<ix.length;t+=3)if(!(sil[ix[t]]&&sil[ix[t+1]]&&sil[ix[t+2]]))I.push(ix[t],ix[t+1],ix[t+2]);
  const g=new THREE.BufferGeometry();for(const a in at)g.setAttribute(a,at[a]);if(G.morphAttributes)g.morphAttributes=G.morphAttributes;g.morphTargetsRelative=G.morphTargetsRelative;g.setIndex(new THREE.BufferAttribute(new ix.constructor(I),1));g.boundingSphere=G.boundingSphere;g.boundingBox=G.boundingBox;g.dispose=function(){};g.userData.s92=1;SZ.set(id,g);return g;}
 /* dikiş: kahraman teniyle patron teni arasında deri bant ve kalın iplik */
 let DG=null;function dikis(){if(DG)return DG;const p=[],c=[],I=[],n=14,ek=(q,w)=>{const b=p.length/3;for(const x of q){p.push(...x);c.push(...w);}return b;};
  for(let j=0;j<2;j++)for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;ek([[Math.sin(a)*(1.10-.05*j),.36-.72*j,Math.cos(a)*(1.10-.05*j)]],j?[.10,.055,.045]:[.16,.10,.075]);}for(let i=0;i<n;i++){const a=i,b=i+1,d=n+1+i;I.push(a,d,b,b,d,d+1);}
  for(let i=0;i<11;i++){const a=i/11*Math.PI*2+.1,s=Math.sin(a),k=Math.cos(a),e=.075*(i%2?1:-1),q=(x,y,r)=>[s*r+k*x,y,k*r-s*x],b=ek([q(-.05,.62,1.06),q(.05,.62,1.06),q(-.05+e,0,1.27),q(.05+e,0,1.27),q(-.05,-.62,1.04),q(.05,-.62,1.04)],[.46,.36,.24]);I.push(b,b+2,b+1,b+1,b+2,b+3,b+2,b+4,b+3,b+3,b+4,b+5);}
  DG=new THREE.BufferGeometry();DG.setAttribute('position',new THREE.Float32BufferAttribute(p,3));DG.setAttribute('color',new THREE.Float32BufferAttribute(c,3));DG.setIndex(I);DG.computeVertexNormals();DG.dispose=function(){};return DG;}
 let DM=null;
 /* ---------- takma ---------- */
 function sok(r){if(!r)return;const L=r.dk92;if(!L)return;for(const m of L.M){if(m.parent)m.parent.remove(m);if(m.isSkinnedMesh&&m.skeleton)m.skeleton.dispose();}for(const y of L.Y)if(y.parent)y.parent.remove(y);for(const[o,g]of L.G)if(o.geometry.userData.s92)o.geometry=g;r.dk92=null;}
 const G92=new Map();
 function ag(id,d,L1,L2){const k=id+d.k+L1.toFixed(3)+L2.toFixed(3);let g=G92.get(k);if(g===undefined){g=d.k==='head'?basDeri(id,d):deri(id,d,L1,L2);if(g)g.dispose=function(){};G92.set(k,g);}return g;}
 /* T: {R:{id,d},L:{…},B:{…}} */
 function tak(r,T){const K=r&&r.kg170;if(!K)return false;sok(r);const B={},on={};K.s.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;});const D=r.dk92={M:[],Y:[],G:new Map(),n:0,on};
  const yuva=n=>{const x=B[n],e=K.bones.find(q=>q.n===n),o=new THREE.Object3D();if(e&&e.Ci)o.quaternion.copy(e.Ci);o.name='yuva92';x.add(o);D.Y.push(o);return o;};
  const deril=(g,id,yv,inv)=>{const T0=Y7.TAR.get(id),m=Y7.malzeme(false);if(T0.kenar){m.k79={value:T0.kenar.value.clone()};m.o79=T0.oz||{value:new THREE.Vector3(0,1,1)};}if(typeof kenar628==='function')kenar628(m);if(typeof G671!=='undefined')G671.seen.set(m,'760');
   const sk=new THREE.Skeleton(yv,inv);for(const h of[0,1]){if(h&&(LOW||typeof olSk17!=='function'))break;const q=new THREE.SkinnedMesh(g,h?olSk17(0x060504,.008):m);q.name=h?'dikis1092h':'dikis1092';q.userData.ol=1;q.userData.h76=1;if(h){q.userData.ol17=1;q.renderOrder=-1;}else q.castShadow=!LOW;q.frustumCulled=false;K.s.add(q);q.updateMatrixWorld(true);q.bind(sk,new THREE.Matrix4());D.M.push(q);}D.n++;};
  for(const yan of['R','L']){const t=T[yan];if(!t)continue;const b=KEM[yan].map(n=>B[n]);if(b.some(x=>!x))continue;const L1=b[1].position.length(),L2=b[2].position.length(),g=ag(t.id,t.d,L1,L2);if(!g)continue;
   const yv=KEM[yan].map(yuva);deril(g,t.id,yv,[0,L1,L1+L2].map(y=>new THREE.Matrix4().makeTranslation(0,y,0)));
   DM=DM||new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85,metalness:0,side:THREE.DoubleSide});const q=new THREE.Mesh(dikis(),DM),R=Math.min(.085,Math.max(g.userData.r*1.12,.060));q.scale.set(R,.055,R);q.position.set(0,g.userData.kes+.012,0);q.name='dikis1092i';q.userData.ol=1;yv[0].add(q);D.M.push(q);on[yan]=-g.userData.kes/L1;}
  if(T.B&&B.head){const g=ag(T.B.id,T.B.d,0,0);if(g)deril(g,T.B.id,[yuva('head')],[new THREE.Matrix4()]);}
  gizle(r,on);return D.n>0;}
 function gizle(r,on){const D=r.dk92,K=r.kg170;if(!D||!K)return;K.s.traverse(o=>{if(!o.isSkinnedMesh||o.name.startsWith('dikis1092'))return;let g=o.geometry;if(g.userData.s92)return;const g0=g;for(const y in on){const s=suz({geometry:g,skeleton:o.skeleton,bindMatrix:o.bindMatrix},y,on[y]+.03);if(s)g=s;}if(g!==g0){D.G.set(o,g0);o.geometry=g;}});}
 /* ---------- oyuncunun gövdesi kayıtla eşleşir: gövde ya da kuşanış değişince yeniden takılır; bakış saniyede iki kez ---------- */
 const D9=DIKIS1092,anah=()=>{const r=P.k1092;return r?[r.R,r.L,r.B].join('|'):'||';};
 const hedef=()=>{const r=P.k1092,o={};for(const y of['R','L','B'])if(r&&r[y]){const d=D9.D860(r[y]);if(d)o[y]={id:r[y].split(':')[0],d};}return o;};
 function esle(zorla){const r=P&&P.rig;if(!r||!r.kg170||!Y7.ac())return false;const k=anah();if(k==='||'){if(r.dk92)sok(r);return false;}
  if(r.dk92&&r.dk92.k===k&&!zorla){let y=0;r.kg170.s.traverse(o=>{if(o.isSkinnedMesh&&!y&&!o.geometry.userData.s92&&!o.name.startsWith('dikis1092')&&!r.dk92.gor.has(o.geometry))y=1;});if(y){gizle(r,r.dk92.on);isaret(r);}return true;}
  if(!tak(r,hedef()))return false;r.dk92.k=k;isaret(r);return true;}
 const isaret=r=>{const g=r.dk92.gor=r.dk92.gor||new WeakSet();r.kg170.s.traverse(o=>{if(o.isSkinnedMesh)g.add(o.geometry);});};
 /* patronun gövdesini önceden kurar: yalnız kart ya da perde altında */
 function hazirla(){if(!D9.AK||!P||!P.k1092)return;const h=hedef();for(const y in h)kaynak(h[y].id);}
 if(D9.AK)XTICK.push(dt=>{if(S.err||!P||!P.k1092||(S.t-=dt||.016)>0)return;S.t=.5;try{esle();}catch(e){S.err=String(e&&e.stack||e);console.warn('1092 gövde',e);}});
 return{S,tak,sok,gizle,kaynak,deri,suz,esle,hazirla,BAS,G92};
})();
