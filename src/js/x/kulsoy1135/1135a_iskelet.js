/* 1135 · Kül Soyu: 18 yaratık ve 9 patron, elle modellenmiş gövdeleriyle (assets/kulsoy1135, üretici tools/blender/oyun).
   Gövde 760 Yontu'nun kapısından girer: tek deri, tek çizim, dış hat ve bestiyer eskisi gibi. Fark: ağ dosyadan gelir, dokusu kendinindir, her kesik yerinde iki yanlı kapak hazırdır.
   Kemik adları oyunun mafsal adlarıdır; kolun sıfır duruşu "aşağı sarkan kol" olacak biçimde çevrilir, böylece saldırı ve yürüyüş kodu değişmez.
   1135a iskelet + yükleme · 1135b canlandırma · 1135c kopma ve ceset · 1135d yaratıklar · 1135e patronlar. Kapatma: ?c1135=0 */
const KEM1135=(()=>{
 const AK=acik710(1135)&&typeof YONTU760!=='undefined',S={yuk:0,bin:0,hata:0,err:null,n:0};
 const KAY=new Map(),V=THREE.Vector3,QQ=THREE.Quaternion;/* kod → {v:durum, p:söz, M, ...} */
 const YOL=(k,u)=>ASSET_BASE+'kulsoy1135/'+k+'.'+u;
 /* ---------- yükleme ---------- */
 function coz(k,b){const n=new DataView(b).getUint32(0,true),M=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));let q=4+n;
  const D=(i,c,s,md)=>{const t=new Uint8Array(c*s);MeshoptDecoder.decodeGltfBuffer(t,c,s,new Uint8Array(b,q,M.s[i]),md);q+=(M.s[i]+3)&~3;return t.buffer;},N=M.n;
  const p=new Int16Array(D(0,N,8,'ATTRIBUTES')),no=new Int8Array(D(1,N,4,'ATTRIBUTES')),u=new Uint16Array(D(2,N,4,'ATTRIBUTES')),si=new Uint8Array(D(3,N,4,'ATTRIBUTES')),sw=new Uint8Array(D(4,N,4,'ATTRIBUTES')),I=M.n>65535?new Uint32Array(D(5,M.f0+M.f1,4,'INDICES')):new Uint16Array(D(5,M.f0+M.f1,2,'INDICES'));
  const A={position:new Float32Array(N*3),normal:new Float32Array(N*3),uv:new Float32Array(N*2),aM:new Float32Array(N),skinIndex:new Uint16Array(si),skinWeight:new Float32Array(N*4)};
  for(let i=0;i<N;i++){for(let c=0;c<3;c++){A.position[i*3+c]=p[i*4+c]/32767*M.ol;A.normal[i*3+c]=no[i*4+c]/127;}A.uv[i*2]=u[i*2]/65535;A.uv[i*2+1]=u[i*2+1]/65535;A.aM[i]=p[i*4+3]/255;for(let c=0;c<4;c++)A.skinWeight[i*4+c]=sw[i*4+c]/255;}
  return{kod:k,M,A,I};}
 function doku(k){return new Promise((ok,no)=>{const i=new Image();i.decoding='async';i.onload=()=>{const t=new THREE.Texture(i);t.name='kem1135_'+k;t.encoding=THREE.sRGBEncoding;t.flipY=false;t.premultiplyAlpha=false;t.anisotropy=2;t.needsUpdate=true;t.dispose=function(){};ok(t);};i.onerror=()=>no(Error('doku '+k));i.src=YOL(k,'webp');});}
 function yukle(k){let q=KAY.get(k);if(q&&(q.v>=0))return q.p;q={v:0,p:null,d:null};KAY.set(k,q);
  q.p=Promise.all([fetch(YOL(k,'bin')).then(r=>{if(!r.ok)throw Error(k+' '+r.status);return r.arrayBuffer();}),doku(k),MeshoptDecoder.ready]).then(([b,t])=>{q.d=coz(k,b);q.d.t=t;q.v=1;S.yuk++;S.bin+=b.byteLength;giydir(k);return q.d;}).catch(e=>{q.v=-1;S.hata++;S.err=String(e);console.warn('1135 yükleme',k,e);return null;});return q.p;}
 const hazir=k=>{const q=KAY.get(k);return q&&q.v===1?q.d:null;};
 /* ---------- malzeme: 760'ın ışık eğrisi, kendi dokum. Alfa kanalı ışıma: 255 kapalı, 40 tam ---------- */
 const MAL=new Map(),TON={value:new THREE.Vector4(1,1,1,1.9)},/* doygunluk, karşıtlık, eksen, soğuk gölge */RNK={value:new THREE.Vector4(2,.55,.125,.2)};
 function kanca(s){s.uniforms.uT760=YONTU760.U;s.uniforms.uN35=TON;s.uniforms.uR35=RNK;s.vertexShader='attribute float aM;varying float vM35;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvM35=aM;');
  s.fragmentShader='uniform vec4 uT760,uN35,uR35;varying float vM35;float i35=0.;\n'+s.fragmentShader.replace('#include <map_fragment>','{vec4 d35=texture2D(map,vUv);i35=clamp((1.-d35.a)*1.186,0.,1.);float l35=max(dot(d35.rgb,vec3(.3,.59,.11)),.004);vec3 c35=max(mix(vec3(l35),d35.rgb,uR35.x),0.)*pow(l35/uR35.z,uR35.y);c35+=vec3(-.35,.02,.5)*uR35.w*l35*(1.-smoothstep(0.,uR35.z*1.6,l35));diffuseColor.rgb*=mix(clamp(c35,0.,1.),d35.rgb,i35)*uN35.rgb;}').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=vM35*.55;roughnessFactor=mix(roughnessFactor,.42,vM35);')
   .replace('#include <output_fragment>','{float L7=dot(outgoingLight,vec3(.3,.59,.11));if(dot(emissive,vec3(1.))<.05){float K7=L7<uT760.x?uT760.x*pow(max(L7,1e-4)/uT760.x,uT760.y):uT760.x+(L7-uT760.x)*.32;outgoingLight=max(vec3(0.),mix(vec3(L7),outgoingLight,uT760.z))*(K7/max(L7,1e-4));}else{vec3 E7=totalEmissiveRadiance;outgoingLight=(outgoingLight-E7)*1.5+E7/(1.+1.4*max(E7.r,max(E7.g,E7.b)));}outgoingLight=mix(outgoingLight,max(outgoingLight,diffuseColor.rgb*uN35.w),i35);}\n#include <output_fragment>');}
 const donat=c=>{c.onBeforeCompile=kanca;c.customProgramCacheKey=()=>'kem1135';c.clone=kopya;return c;};
 function kopya(){const c=donat(THREE.Material.prototype.clone.call(this));if(this.onBeforeCompile&&this.onBeforeCompile.kr628&&typeof kenar628==='function')kenar628(c);return c;}
 function malzeme(D){let m=MAL.get(D.kod);if(!m){m=new THREE.MeshStandardMaterial({color:0xffffff,map:D.t,roughness:.86,metalness:0,side:THREE.DoubleSide});donat(m);MAL.set(D.kod,m);}const c=donat(THREE.Material.prototype.clone.call(m));c.emissiveIntensity=.24;return c;}
 /* ---------- geometri: tam ve uzak kademe köşeleri paylaşır; dizin parçalara göre sıralı ---------- */
 function geo(D,k,q){const id=k+'|'+q;D.G=D.G||new Map();if(D.G.has(id))return D.G.get(id);const A0=D.A,b=q<1?D.M.f0:0,n=q<1?D.M.f1:D.M.f0;
  D.P=D.P||new Map();let at=D.P.get(k);if(!at){const p=k===1?A0.position:A0.position.map(x=>x*k);at={position:new THREE.BufferAttribute(p,3)};for(const[a,w]of[['normal',3],['uv',2],['aM',1],['skinIndex',4],['skinWeight',4]])at[a]=(D.or||(D.or={}))[a]||(D.or[a]=new THREE.BufferAttribute(A0[a],w));D.P.set(k,at);}
  const G=new THREE.BufferGeometry();for(const a in at)G.setAttribute(a,at[a]);const I=D.I.subarray(b,b+n);/* The decoder already chose the native WebGL index width. Share its
     read-only high/low ranges across every scale; cut meshes allocate their own. */
  G.setIndex(new THREE.BufferAttribute(I,1));G.computeBoundingBox();const h=D.M.boy*k;G.boundingSphere=new THREE.Sphere(new V(0,h*.5,0),h*1.25+.5);G.dispose=function(){};
  const par=[];let o=0;for(const p of D.M.par){const s=p[q<1?3:2];par.push([o,s]);o+=s;}const K={G,par,D,k,q,tri:n/3};D.G.set(id,K);return K;}
 /* parça kümesi eksik gövde ya da yalnız o küme: maske metni anahtar */
 const alt=(M,p)=>{const L=[p];for(let i=1;i<M.par.length;i++)if(L.includes(M.par[i][1]))L.push(i);return L;};
 function kume(K,L,ters){const id=(ters?'-':'+')+L.slice().sort((a,b)=>a-b).join();K.km=K.km||new Map();let G=K.km.get(id);if(G)return G;const S0=new Set(L),ix=K.G.index.array;let n=0;K.par.forEach(([,s],i)=>{if(S0.has(i)!==!!ters)n+=s;});const I=new ix.constructor(n);let q=0;K.par.forEach(([o,s],i)=>{if(S0.has(i)!==!!ters){I.set(ix.subarray(o,o+s),q);q+=s;}});
  G=new THREE.BufferGeometry();for(const a in K.G.attributes)G.setAttribute(a,K.G.attributes[a]);G.setIndex(new THREE.BufferAttribute(I,1));G.boundingSphere=K.G.boundingSphere;G.boundingBox=K.G.boundingBox;G.dispose=function(){};K.km.set(id,G);return G;}
 /* ---------- iskelet ---------- */
 /* Bütün gövdede eklem köşeleri iki parçanın kemiğine birden bağlıdır (dirsek yarılmadan bükülsün). Kopunca o bağ da kesilir: köşe yalnız kendi tarafındaki kemikleri izler.
    Model başına en çok sekiz deri dizisi, sahneden çıkanınki yeniden kullanılır */
 function ayir(D,g,kes,ag){const M=D.M,S1=new Set(kes),kok=M.par.map((p,i)=>{while(i>0&&!S1.has(i))i=M.par[i][1];return i;}),n=M.n;
  if(!D.vp){D.vp=new Uint8Array(n);let b=0;M.par.forEach((p,i)=>{for(let t=b;t<b+p[2];t++)D.vp[D.I[t]]=i;b+=p[2];});D.HV=[];}
  const bos=h=>{let o=h.ag;if(!o||o.geometry!==h.g)return true;while(o.parent)o=o.parent;return o!==scene;};let h=D.HV.find(bos);
  if(!h){if(D.HV.length>=8)return g;h={g:new THREE.BufferGeometry(),i:new THREE.BufferAttribute(new Uint8Array(n*4),4),w:new THREE.BufferAttribute(new Uint8Array(n*4),4,true)};h.g.dispose=function(){};for(const a in g.attributes)h.g.setAttribute(a,g.attributes[a]);h.g.setAttribute('skinIndex',h.i);h.g.setAttribute('skinWeight',h.w);D.HV.push(h);}
  const SI=D.A.skinIndex,SW=D.A.skinWeight,P=D.A.position,I=h.i.array,W=h.w.array,kp=M.kem.map(b=>kok[b[4]]),yak=new Map();
  for(let v=0;v<n;v++){const q=kok[D.vp[v]];let t=0;const o=v*4;for(let c=0;c<4;c++){I[o+c]=SI[o+c];const w=SW[o+c]&&kp[SI[o+c]]===q?Math.round(SW[o+c]*255):0;W[o+c]=w;t+=w;}
   if(t>=250)continue;if(t>0){let k=0,m=0,s=0;for(let c=0;c<4;c++){W[o+c]=Math.round(W[o+c]*255/t);s+=W[o+c];if(W[o+c]>m){m=W[o+c];k=c;}}W[o+k]+=255-s;continue;}
   /* hiç bağı kalmadı: kendi tarafındaki en yakın kemik */const x=P[v*3],y=P[v*3+1],z=P[v*3+2];let L=yak.get(q);if(!L){L=[];M.kem.forEach((b,i)=>{if(kp[i]===q)L.push([i,b[2],b[3]]);});yak.set(q,L);}let en=1e9,k=SI[o];
   for(const[i,a,e]of L){const dx=e[0]-a[0],dy=e[1]-a[1],dz=e[2]-a[2],u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz||1))),d=(x-a[0]-dx*u)**2+(y-a[1]-dy*u)**2+(z-a[2]-dz*u)**2;if(d<en){en=d;k=i;}}I[o]=k;W[o]=255;}
  h.i.needsUpdate=h.w.needsUpdate=true;h.g.attributes.position=g.attributes.position;h.g.setIndex(g.index);h.g.boundingSphere=g.boundingSphere;h.g.boundingBox=g.boundingBox;h.ag=ag;return h.g;}
 const BI=new THREE.Quaternion(),MA=new THREE.Matrix4(),vf=(a,b)=>new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]);
 /* −y uzuv boyunca, z bükülme yönü. kol: dirsek −x ile öne; bacak: diz +x ile geriye */
 function cerceve(u,f,bac){u=u.clone().normalize();const y=u.clone().negate(),z=f.clone().addScaledVector(u,-f.dot(u));let te=0;if(z.length()>f.length()*.06){te=u.angleTo(f);z.normalize();if(bac)z.negate();}else z.set(0,0,1).addScaledVector(u,-u.z).normalize();
  /* bükülme yönü modelde dışa bakıyorsa bile eksen öne yakın kalsın: kol yana değil öne kalkar */const x=new V().crossVectors(y,z).normalize();z.crossVectors(x,y);return{q:new QQ().setFromRotationMatrix(MA.makeBasis(x,y,z)),te};}
 const RIG={hips:r=>r.hips,chest:r=>r.chest,head:r=>r.head,armL:r=>r.armL,armR:r=>r.armR,handL:r=>r.handL,handR:r=>r.handR,legL:r=>r.legL,legR:r=>r.legR,elbL:r=>r.elbowL,elbR:r=>r.elbowR,kneL:r=>r.kneeL,kneR:r=>r.kneeR};
 const RAD={legL:'legL',legR:'legR',elbL:'elbowL',elbR:'elbowR',kneL:'kneeL',kneR:'kneeR'};
 function iskelet(r,T){const D=T.D,k=T.k,M=D.M,N={},J={},dn={},din={},qd={},te={},IX={};M.kem.forEach((b,i)=>IX[b[0]]=i);const olc=p=>[p[0]*k,p[1]*k,p[2]*k],ana=a=>a.replace(/\++$/,'');
  N.body=r.body;J.body=[0,0,0];qd.body=BI;r.body.rotation.set(0,0,0);
  /* çerçeveler */
  for(const b of M.kem){const ad=b[0];if(ad!==ana(ad))continue;const m=/^(arm|elb|hand|leg|kne|foot)([LR])(_\d)?$/.exec(ad);let q=BI,t=0;
   if(m){const ek=m[2]+(m[3]||''),bac='legknefoot'.includes(m[1])?1:0,kk=IX[(bac?'leg':'arm')+ek],o=IX[(bac?'kne':'elb')+ek],h=IX[(bac?'foot':'hand')+ek];
    if(kk!=null&&o!=null){const A=M.kem[kk][2],E=M.kem[o][2],H=h!=null?M.kem[h][2]:M.kem[o][3],c=cerceve(vf(A,E),vf(E,H),bac);q=c.q;t=c.te;if(m[1]!=='arm'&&m[1]!=='leg')q=q.clone().multiply(new QQ().setFromAxisAngle(new V(1,0,0),bac?t:-t));}}
   qd[ad]=q;te[ad]=t;}
  /* gruplar */
  const kok=M.kem[0][0]==='hips'?null:'chest';
  for(const b of M.kem){const ad=b[0],A=ana(ad);J[ad]=olc(b[2]);if(ad!==A){N[ad]=N[A];J[ad]=J[A];qd[ad]=qd[A];continue;}
   let g=RIG[ad]&&RIG[ad](r);if(!g){g=new THREE.Group();g.name=ad;if(RAD[ad])r[RAD[ad]]=g;}const us=b[1]>=0?ana(M.kem[b[1]][0]):'body';if(ad==='chest'&&kok){/* leğeni olmayan gövde: hips göğsün yerinde durur */N.hips=r.hips;J.hips=J.chest;qd.hips=BI;if(r.hips.parent!==r.body)r.body.add(r.hips);r.hips.rotation.set(0,0,0);r.hips.position.fromArray(J.chest);}
   const pa=ad==='chest'&&kok?'hips':us,P=N[pa];if(g.parent!==P)P.add(g);const pj=J[pa],qi=qd[pa].clone().invert();g.position.set(J[ad][0]-pj[0],J[ad][1]-pj[1],J[ad][2]-pj[2]).applyQuaternion(qi);g.scale.setScalar(1);const q0=qi.multiply(qd[ad]);g.quaternion.copy(q0);g.visible=true;N[ad]=g;din[ad]=q0;}
  for(const ad in qd)if(qd[ad]!==BI)dn[ad]=new THREE.Matrix4().makeRotationFromQuaternion(qd[ad]);
  r.base.hipY=J.hips?J.hips[1]:J.chest[1];r.base.chX=0;r.pose=null;r.holdStaff=0;if(r.weapon){r.weapon.parent&&r.weapon.parent.remove(r.weapon);r.weapon=null;}r.float=T.ucar?1:0;r.hip0=r.hips.position.clone();
  /* modelde olmayan kol ve baş: boş mafsal, eski yerinde */for(const a of['head','armL','armR'])if(!N[a]&&r[a]&&r[a].parent!==N.chest)N.chest.add(r[a]);
  r.din=din;r.te35=te;return{N,J,dn,s:{},din,te};}
 /* ---------- 760'a tarif ---------- */
 const TARIF=new Map();let no=500;
 function tarif(t,o){TARIF.set(t,Object.assign({t,k:1},o));}
 function giydir(kod){for(const[t,o]of TARIF)if(o.kod===kod&&!YONTU760.TAR.has(t)){const D=hazir(kod);if(!D)continue;const T=Object.assign({no:++no,id:t,isk:'dort',D,vekilsiz:1,iskelet,anim:(r,N,s)=>KEM1135.anim&&KEM1135.anim(r,N,s,T),mal:()=>malzeme(D)},o);YONTU760.TAR.set(t,T);for(const q of[0,1]){const K=geo(D,T.k,q);YONTU760.GEO.set(t+'|'+q,Object.assign({kem:1},K,{B:D.M.kem.map(b=>b[0]),J:null,dn:null}));}
   /* yüklenmeden doğmuş olanlar şimdi giyer */const L=typeof Z!=='undefined'&&Z&&Z.enemies;if(L)for(const e of L)if(e.t===t&&!e.dead&&e.rig){try{BESTIARY635.apply(e,t);}catch(x){}}}}
 return{AK,S,KAY,TARIF,tarif,yukle,hazir,malzeme,geo,kume,ayir,alt,iskelet,TON,RNK,anim:null};
})();
