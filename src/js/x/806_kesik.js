/* 806 · Kesik: ağır, kritik ya da zincir bitirişiyle ölen düşman kılıcın geçtiği düzlemden gerçekten ikiye ayrılır.
 Önce bir an ayakta kalır, gövdesinden ince ışıklı bir çizgi geçer; sonra üst yarı çizgi boyunca kayar, devrilir. Kesit yüzü kor kırmızısı parlar ve soğur.
 Kesim o anki duruşun üçgenlerinde yapılır (düşmanın kendi gövdesi), iki yarı ayrı ağırlıkla düşer, külde iz bırakır, sonra küle karışır.
 Patron, lord, buz, ateş ve şimşek ölümleri kendi yollarında kalır. Parçalanma ayarı kapalıysa çalışmaz. Kapatma: ?c806=0 */
const KESIK806=(()=>{
 const off=/[?&]c806=0\b/.test(location.search),EN=MOBILE?3:6,S={L:[],n:0,son:-9,ms:0,h:0},V=new THREE.Vector3(),M4=new THREE.Matrix4(),N3=new THREE.Matrix3(),C=new THREE.Color(),Q=new THREE.Quaternion(),E=new THREE.Vector3();
 const on=()=>!off&&!LOW&&GORE437.lv()>0;
 let MB=null,MK=null;
 const mat=()=>MB||(MB=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.05,side:THREE.DoubleSide}),MB.onBeforeCompile=h=>{h.fragmentShader=h.fragmentShader.replace('float b678=0.;','float b678=1.;');},MB.customProgramCacheKey=()=>'k806',MB);
 /* birden çok kemiğe bağlı köşe: ağırlıklı ortak dönüşüm */
 const KR=new Float64Array(16),kar=(B,si,sw,k)=>{KR.fill(0);let t=0;for(const[i,w]of[[si.getX(k),sw.getX(k)],[si.getY(k),sw.getY(k)],[si.getZ(k),sw.getZ(k)],[si.getW(k),sw.getW(k)]]){if(!w||!B[i])continue;t+=w;for(let q=0;q<16;q++)KR[q]+=B[i][q]*w;}if(t>0)for(let q=0;q<16;q++)KR[q]/=t;return KR;};
 /* ---- düşmanın o anki duruşu: dünya uzayında köşeler (her köşe bir kez), üçgen dizini ---- */
 const EK=5200;
 function topla(r){
  const L=[];let V9=0,I9=0;r.root.updateMatrixWorld(true);
  r.root.traverseVisible(o=>{
   if(!o.isMesh||o.isInstancedMesh||o.userData.ol17||o.userData.sk17==null&&!o.layers.test(camera.layers))return;const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m||m.transparent||m.isMeshBasicMaterial||m.isShaderMaterial)return;
   const g=o.geometry,p=g.attributes.position;if(!g.attributes.normal||p.count>40000)return;const say=g.index?g.index.count:p.count;L.push([o,m,g,V9,say]);V9+=p.count;I9+=say;});
  const n=V9+EK,T1={n:V9,say:I9,P0:new Float32Array(n*3),N0:new Float32Array(n*3),C0:new Float32Array(n*3),I0:new Uint32Array(I9),bas:[]},{P0,N0,C0,I0}=T1;let iw=0;
  for(const[o,m,g,v0,say]of L){const p=g.attributes.position,nr=g.attributes.normal,c=g.attributes.color,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,mc=m.color||{r:1,g:1,b:1};let MW=null,B=null;
   if(o.isSkinnedMesh&&si)B=o.skeleton.bones.map((b,i)=>new THREE.Matrix4().multiplyMatrices(b.matrixWorld,o.skeleton.boneInverses[i]).multiply(o.bindMatrix).elements);else MW=o.matrixWorld.elements;
   for(let k=0,w=v0*3;k<p.count;k++,w+=3){const e=B?(sw&&sw.getX(k)<.985?kar(B,si,sw,k):B[si.getX(k)]):MW,x=p.getX(k),y=p.getY(k),z=p.getZ(k),a=nr.getX(k),b=nr.getY(k),d=nr.getZ(k);
    P0[w]=e[0]*x+e[4]*y+e[8]*z+e[12];P0[w+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P0[w+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
    N0[w]=e[0]*a+e[4]*b+e[8]*d;N0[w+1]=e[1]*a+e[5]*b+e[9]*d;N0[w+2]=e[2]*a+e[6]*b+e[10]*d;
    if(c){C0[w]=mc.r*c.getX(k);C0[w+1]=mc.g*c.getY(k);C0[w+2]=mc.b*c.getZ(k);}else{C0[w]=mc.r;C0[w+1]=mc.g;C0[w+2]=mc.b;}}
   T1.bas.push(iw);const ix=g.index&&g.index.array;for(let k=0;k<say;k++)I0[iw++]=v0+(ix?ix[k]:k);}
  return T1;}
 /* ---- düzlem (nx,ny,nz,d) ile kes: iki üçgen dizini aynı köşeleri paylaşır; kesilen kenarlara yeni köşe eklenir ---- */
 function kes(T1,nx,ny,nz,d){
  const{P0,N0,C0,I0}=T1,D1=new Float32Array(T1.n),U=new Uint32Array(T1.say+EK*3),A=new Uint32Array(T1.say+EK*3),G=[],son=T1.n+EK;let u=0,a9=0,yn=T1.n,bi=0;
  for(let k=0,w=0;k<T1.n;k++,w+=3)D1[k]=P0[w]*nx+P0[w+1]*ny+P0[w+2]*nz-d;
  const ara=(i,j)=>{const t=D1[i]/(D1[i]-D1[j]),a=i*3,b=j*3,w=yn*3;for(let q=0;q<3;q++){P0[w+q]=P0[a+q]+(P0[b+q]-P0[a+q])*t;N0[w+q]=N0[a+q]+(N0[b+q]-N0[a+q])*t;C0[w+q]=C0[a+q]+(C0[b+q]-C0[a+q])*t;}return yn++;};
  for(let i=0;i<T1.say;i+=3){while(bi+1<T1.bas.length&&i>=T1.bas[bi+1])bi++;
   const a=I0[i],b=I0[i+1],c=I0[i+2],p=D1[a]>=0,q=D1[b]>=0,r=D1[c]>=0,w=p+q+r;
   if(w===3||w===0||yn+2>son){if(w>1){U[u++]=a;U[u++]=b;U[u++]=c;}else{A[a9++]=a;A[a9++]=b;A[a9++]=c;}continue;}
   const tek=w===1?(p?0:q?1:2):(!p?0:!q?1:2),x=I0[i+tek],y=I0[i+(tek+1)%3],z=I0[i+(tek+2)%3],m=ara(x,y),n=ara(x,z);
   if(w===1){U[u++]=x;U[u++]=m;U[u++]=n;A[a9++]=m;A[a9++]=y;A[a9++]=z;A[a9++]=m;A[a9++]=z;A[a9++]=n;}else{A[a9++]=x;A[a9++]=m;A[a9++]=n;U[u++]=m;U[u++]=y;U[u++]=z;U[u++]=m;U[u++]=z;U[u++]=n;}
   const e=m*3,f=n*3;G.push([bi,P0[e],P0[e+1],P0[e+2],P0[f],P0[f+1],P0[f+2]]);}
  return {U:U.subarray(0,u),A:A.subarray(0,a9),G,yn};}
 /* kesit yüzü: birbirine değen kenarlar bir halka; halkanın ortasına yelpaze. Ortası parlak et ve kor, kenarı koyu */
 function kapak(G,ko){
  if(!G.length)return null;const f=new Map(),bul=k=>{let r=k;while(f.get(r)!==r)r=f.get(r);while(f.get(k)!==r){const n=f.get(k);f.set(k,r);k=n;}return r;},an=(b,x,y,z)=>b+'|'+Math.round(x*70)+','+Math.round(y*70)+','+Math.round(z*70),K=[];
  for(const g of G){const a=an(g[0],g[1],g[2],g[3]),b=an(g[0],g[4],g[5],g[6]);if(!f.has(a))f.set(a,a);if(!f.has(b))f.set(b,b);f.set(bul(a),bul(b));K.push(a);}
  const H=new Map();G.forEach((g,i)=>{const r=bul(K[i]);let h=H.get(r);if(!h)H.set(r,h={x:0,y:0,z:0,n:0,L:[]});h.x+=g[1]+g[4];h.y+=g[2]+g[5];h.z+=g[3]+g[6];h.n+=2;h.L.push(g);});
  const p=[],c=[];for(const h of H.values()){if(h.L.length<3)continue;const x=h.x/h.n,y=h.y/h.n,z=h.z/h.n;for(const g of h.L){p.push(x,y,z,g[1],g[2],g[3],g[4],g[5],g[6]);c.push(...ko[0],...ko[1],...ko[1]);}}
  return p.length?{p,c}:null;}
 const geo=(o,x,y,z)=>{const g=new THREE.BufferGeometry(),p=new Float32Array(o.p);for(let i=0;i<p.length;i+=3){p[i]-=x;p[i+1]-=y;p[i+2]-=z;}g.setAttribute('position',new THREE.BufferAttribute(p,3));if(o.n)g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(o.n),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(o.c),3));return g;};
 const orta=(P0,W)=>{let x=0,y=0,z=0,n=0,ym=99;for(let i=0;i<W.length;i++){const w=W[i]*3,q=P0[w+1];if(q<ym)ym=q;if(i%7===0){x+=P0[w];y+=q;z+=P0[w+2];n++;}}n=n||1;return [x/n,y/n,z/n,ym];};
 const RENK={flesh:[[2.1,.62,.18],[.75,.07,.03]],bone:[[1.2,.95,.6],[.5,.42,.32]],stone:[[1.6,.55,.12],[.35,.12,.05]],mist:[[.5,1,1.3],[.1,.3,.4]]};
 const tur=e=>{const r=e.d?.rig||e.rig?.kind||'';return r==='skel'?'bone':r==='golem'?'stone':r==='wraith'?'mist':'flesh';};
 /* ölüm karesi zaten en dolu karedir: duruş toplama bir sonraki kareye, kesme ondan sonrakine kalır; aynı anda ölenler sırayla kesilir (1014) */
 const KQ=[];
 function sirala(e,j){if(!e.rig?.root?.visible||e.gone)return false;e.gone=1;/* ceset kaydı bunun kesileceğini bilsin */j.dx=j.dx||e.x-P.x;j.dz=j.dz||e.z-P.z;KQ.push({e,j,z:Z,n:0,T1:null});return true;}
 function sira(){const q=KQ[0];const e=q.e,k=e.rig?.root;if(q.z!==Z||!k?.visible){KQ.shift();return;}if(q.n++===0)return;if(!q.T1){q.T1=topla(e.rig);return;}KQ.shift();e.gone=0;if(!bol(e,q.j,q.T1)){e.gone=1;k.visible=false;}}
 function bol(e,info,hazir){
  const r=e.rig,t0=performance.now();if(!r?.root?.visible||e.gone)return false;const T1=hazir||topla(r);if(T1.say<60||T1.say>110000)return false;
  /* kesim düzlemi: savuruşa dik değil, savuruşla aynı; insansıda bel ile göğüs arası, dört ayaklıda gövdenin ortasından dik */
  let y0=99,y1=-99;for(let i=1;i<T1.n*3;i+=3){const y=T1.P0[i];if(y<y0)y0=y;if(y>y1)y1=y;}
  const dx=info.dx||e.x-P.x,dz=info.dz||e.z-P.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l,yan=(S.n%2?1:-1),hay=r.kind==='beast',eg=hay?1.12:.28+Math.random()*.5;
  /* normal: yukarı ile yan yön karışımı; öne hafif yatık */
  let nx=-uz*yan*Math.sin(eg)+ux*.18,ny=Math.cos(eg),nz=ux*yan*Math.sin(eg)+uz*.18;{const q=Math.hypot(nx,ny,nz);nx/=q;ny/=q;nz/=q;}
  const cy=y0+(y1-y0)*(hay?.5:.52+Math.random()*.1),D=e.x*nx+cy*ny+e.z*nz,R1=kes(T1,nx,ny,nz,D);if(R1.U.length<9||R1.A.length<9)return false;
  const k=tur(e),kp=kapak(R1.G,RENK[k]),G=new THREE.Group(),yer=gY10(e.x,e.z)||0,o={G,t:0,e,nx,ny,nz,ux,uz,yer,h:[],k,fin:!!info.fin437,z:Z};G.name='kesik806';
  const oz=[T1.P0,T1.N0,T1.C0].map(a=>new THREE.BufferAttribute(a.subarray(0,R1.yn*3),3));
  for(const[W,ust]of[[R1.U,1],[R1.A,0]]){const c=orta(T1.P0,W),g=new THREE.Group();g.position.set(c[0],c[1],c[2]);const bg=new THREE.BufferGeometry();bg.setAttribute('position',oz[0]);bg.setAttribute('normal',oz[1]);bg.setAttribute('color',oz[2]);bg.setIndex(new THREE.BufferAttribute(W,1));const b=new THREE.Mesh(bg,mat());b.position.set(-c[0],-c[1],-c[2]);b.castShadow=true;b.receiveShadow=false;b.frustumCulled=false;g.add(b);let kb=null;
   if(kp){kb=new THREE.Mesh(geo(kp,c[0]+(ust?1:-1)*nx*.004,c[1]+(ust?1:-1)*ny*.004,c[2]+(ust?1:-1)*nz*.004),new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false}));kb.frustumCulled=false;g.add(kb);}
   G.add(g);o.h.push({g,ust,kb,c,vx:0,vy:0,vz:0,wx:0,wy:0,wz:0,yb:c[1]-c[3],r:Math.max(.12,(c[1]-c[3])*.42),d:0});}
  scene.add(G);S.L.push(o);S.n++;while(S.L.length>EN)at(0);
  r.root.visible=false;e.gone=1;
  /* ince ışık çizgisi: kesimin geçtiği kuşak */
  const sc=e.d?.sc||1;o.cz=cizgi(e.x,cy,e.z,nx,ny,nz,ux,uz,1.5*sc,k);
  try{SES(k);}catch(x){}
  S.ms=Math.max(S.ms,performance.now()-t0);return true;}
 let CG=null;
 function cizgi(x,y,z,nx,ny,nz,ux,uz,b,k){if(!CG)CG=new THREE.PlaneGeometry(1,1);const m=new THREE.Mesh(CG,new THREE.MeshBasicMaterial({color:k==='mist'?0xbff4ff:0xfff0d8,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false,side:THREE.DoubleSide,fog:false,toneMapped:false}));
  /* çizginin yönü: düzlemde, ekrana en yatay yön */
  const tx=-uz*ny,ty=uz*nx-ux*nz,tz=ux*ny;V.set(tx,ty,tz).normalize();E.set(camera.position.x-x,camera.position.y-y,camera.position.z-z).normalize();const w=new THREE.Vector3().crossVectors(E,V).normalize(),f=new THREE.Vector3().crossVectors(V,w);M4.makeBasis(V,w,f);m.quaternion.setFromRotationMatrix(M4);m.position.set(x,y,z).addScaledVector(E,.3);m.scale.set(b*1.7,.05,1);m.renderOrder=30;scene.add(m);return m;}
 function SES(k){const v=1;nz(.05,5200,.2*v,6,null,null);nz(.16,2600,.16*v,2,700);tone(1900,.12,'sine',.05,700);
  after(.13,()=>{if(k==='bone'){nz(.09,2400,.2,3,800);tone(260,.08,'square',.05,120);}else if(k==='stone')nz(.3,300,.3,.7,70,'lowpass');else if(k==='mist')nz(.5,1800,.1,.8,5000,'highpass');else{nz(.2,620,.24,.9,160,'lowpass');nz(.08,1700,.12,2,500);}});}
 const dus=o=>{const v=o.k;after(0,()=>{try{tone(62,.16,'sine',.2,34);nz(.12,300,.15,.8,80,'lowpass');}catch(e){}});};
 function at(i){const o=S.L[i];S.L.splice(i,1);scene.remove(o.G);if(o.cz){scene.remove(o.cz);o.cz.material.dispose();}for(const h of o.h)h.g.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.material!==MB)m.material.dispose();}});}
 const FXK={flesh:[.42,.02,.02],bone:[.62,.57,.48],stone:[.3,.28,.26],mist:[.4,.8,.9]};
 function fis(o,n){const c=FXK[o.k],e=o.e,y=o.h[1].c[1]+.3;for(let i=0;i<n;i++){const a=(Math.random()-.5)*2.4,s=1.5+Math.random()*4,X=o.ux*Math.cos(a)-o.uz*Math.sin(a),Z1=o.uz*Math.cos(a)+o.ux*Math.sin(a);PN.emit(e.x,y+Math.random()*.4,e.z,X*s,1+Math.random()*3.4,Z1*s,.45+Math.random()*.4,.05+Math.random()*.1,c,11,1,0);}
  for(let i=0;i<n*.6;i++){const a=Math.random()*6.28;PA.emit(e.x,y,e.z,Math.cos(a)*2,1+Math.random()*2.5,Math.sin(a)*2,.4+Math.random()*.4,.05,[1,.5,.16],3,1,0);}}
 const GEC=.13;
 /* ilk kesikte takılma olmasın: program kata girerken bir kez derlenir */
 let IS=null;function isit(){if(IS&&IS.parent)IS.parent.remove(IS);const g=geo({p:[0,0,0,.01,0,0,0,.01,0],n:[0,1,0,0,1,0,0,1,0],c:[0,0,0,0,0,0,0,0,0]},0,0,0);IS=new THREE.Group();const a=new THREE.Mesh(g,mat()),b=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false}));a.frustumCulled=b.frustumCulled=false;IS.add(a,b);IS.position.set(P.x,-3,P.z);scene.add(IS);after(1.2,()=>{if(IS){scene.remove(IS);g.dispose();IS=null;}});}
 XTICK.push(dt=>{if(KQ.length)try{sira();}catch(x){KQ.shift();if(!S.err){S.err=String(x&&x.stack||x);console.warn('806',x);}}
  if(S.zz!==Z&&P&&P.rig){S.zz=Z;if(on()&&Z&&Z.kind==='dungeon'&&!IS)isit();}
  for(let i=S.L.length-1;i>=0;i--){const o=S.L[i];if(o.z!==Z){at(i);continue;}o.t+=dt;const t=o.t;
   if(o.cz){const u=t/.24;if(u>=1){scene.remove(o.cz);o.cz.material.dispose();o.cz=null;}else{o.cz.scale.y=.11*(1-u)*(1-u)+.004;o.cz.material.opacity=1-u*u;}}
   if(t<GEC)continue;
   if(!o.ac){o.ac=1;const g=o.fin?1.7:1;fis(o,MOBILE?9:18);
    /* üst yarı düzlem boyunca kayar ve savruluş yönüne devrilir; alt yarı bir an ayakta kalır, sonra çöker */
    for(const h of o.h){if(h.ust){h.vx=o.ux*(1.5+Math.random())*g+o.nx*.7;h.vz=o.uz*(1.5+Math.random())*g+o.nz*.7;h.vy=1.5*g+Math.random()*.8;const a=(2.6+Math.random()*2.2)*g;h.wx=o.uz*a;h.wz=-o.ux*a;h.wy=(Math.random()-.5)*3;}
     else{h.bek=.30+Math.random()*.16;}}}
   let bit=1;
   for(const h of o.h){const g=h.g;
    if(h.bek!=null&&(h.bek-=dt)<=0){h.bek=null;h.vx=o.ux*.55;h.vz=o.uz*.55;h.vy=.2;const a=2.1;h.wx=o.uz*a;h.wz=-o.ux*a;}
    if(h.bek!=null){bit=0;continue;}
    if(!h.dur){bit=0;h.vy-=17*dt;let X=g.position.x+h.vx*dt,Y=g.position.z+h.vz*dt;if(blocked(X,Y,.18)){h.vx*=-.3;h.vz*=-.3;X=g.position.x;Y=g.position.z;}
     g.position.x=X;g.position.z=Y;g.position.y+=h.vy*dt;E.set(h.wx,h.wy,h.wz);const w=E.length();if(w>.001){Q.setFromAxisAngle(E.divideScalar(w),w*dt);g.quaternion.premultiply(Q);}
     /* taban: ayakta yarım boy, yattıkça gövde kalınlığı */
     V.set(0,1,0).applyQuaternion(g.quaternion);const ta=o.yer+h.r+(h.yb-h.r)*Math.max(0,V.y*V.y*(V.y>0?1:.6));
     if(g.position.y<ta){g.position.y=ta;if(h.vy<-2.2&&!h.s){h.s=1;dus(o);KG800.iz(g.position.x,g.position.z,1.5,1.2,Math.random()*6,4,.85);smoke(g.position.x,.15,g.position.z,MOBILE?2:4,null,.4,.7,SURFACE_HAZE276);}
      h.vy=h.vy<-3?-h.vy*.22:0;h.vx*=1-7*dt;h.vz*=1-7*dt;
      /* yatana kadar yana doğru devrilir, yatınca durur */
      const yat=1-Math.abs(V.y);if(yat<.72&&t<2.2){const a=(3.2+4*yat)*dt*4;h.wx+=o.uz*a;h.wz-=o.ux*a;}else{h.wx*=1-9*dt;h.wz*=1-9*dt;h.wy*=1-9*dt;}
      if(Math.hypot(h.wx,h.wz)<.25&&Math.hypot(h.vx,h.vz)<.15||t>2.6)h.dur=1;}}
    if(h.kb){const s=Math.max(.16,1.35-t*.62);h.kb.material.color.setScalar(s);}}
   /* küle karışma */
   if(t>3){const u=(t-3)/1.3;for(const h of o.h){h.g.position.y-=dt*.42;if(Math.random()<dt*(MOBILE?5:11)){PN.emit(h.g.position.x+(Math.random()-.5)*.6,o.yer+.1,h.g.position.z+(Math.random()-.5)*.6,(Math.random()-.5)*.3,.5+Math.random()*.7,(Math.random()-.5)*.3,1.1,.1,[.36,.34,.31],-.3,.6,.5,.7);if(Math.random()<.35)PA.emit(h.g.position.x,o.yer+.1,h.g.position.z,0,.9,0,.8,.05,[1,.45,.12],-.4,.3,0);}}if(u>=1)at(i);}
  }});
 /* ---- karar: ağır ölümlerin çoğu, olağan yakın vuruşların bir kısmı ---- */
 if(!off){const _k=killFX;killFX=function(e,info){
  try{const i=info||{};if(on()&&e&&e.rig&&!e.rig.gm&&!e.at836&&!(i.force===1.2&&i.over===.05)/* 836 onu uçuruma atıyor: gövde bütün kalsın */&&!e.boss&&!e.lord&&!e.gone&&e.pvp==null&&!e.ally&&!e.summon&&!(e.ail?.frozen>0)&&(!i.el||i.el==='phys')&&Math.hypot(e.x-P.x,e.z-P.z)<11){
   const fin=typeof ZINCIR436!=='undefined'&&ZINCIR436.near(e),ya=Math.hypot(e.x-P.x,e.z-P.z)<4.6,ag=fin||i.crit||i.big||(+i.over||0)>.3;
   if(ya&&T-S.son>.09&&Math.random()<(ag?.8:.3)*(e.rar>=2?1.25:1)){S.son=T;const j=Object.assign({},i);if(fin)j.fin437=1;if(sirala(e,j)){/* ceset yine sayılır: Kan Rahibi'nin becerileri aç kalmaz */Z.corpses.push({x:e.x,z:e.z,max:e.max,col:e.d.col,t:10,rig:null});if(ag&&!S.kam){S.kam=1;after(.4,()=>S.kam=0);shake(.16);}return;}}}
  }catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('806',x);}}
  return _k.apply(this,arguments);};}
 return {S,KQ,isit(){if(on())isit();},bol,on,topla,kes,mat,at,cizgi};
})();
