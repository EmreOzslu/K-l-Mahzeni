/* 1147a · Mob kopması: ölen düşman kendi gövdesinden parçalanır (küp yok, eski kopya kol yok).
   760 derisi eklem yerlerinden bir kez kesilir, kesik ağzı kapatılır ve tür başına saklanır. Ölümde aynı ağın kemikleri ayrı ayrı uçar:
   düşman başına yine tek çizim, yeni malzeme yok. 'uzuv' kesimi omuz, kalça, boyun ve kuyruktan; 'tam' kesimi dirsek, diz ve belden de ayırır.
   Üst sınır: aynı anda 2 / 4 / 8 parçalanan gövde (LOW / mobil / masaüstü); fazlası yalnız düşer. Ayar: Parçalanma (SET.gore437). Kapatma: ?c1147=0 */
const KOP1147=(()=>{
 const AK=acik710(1147),V3=THREE.Vector3,Q4=THREE.Quaternion,M4=THREE.Matrix4,L=[],S={kes:0,n:0,err:null},GK=new WeakMap(),SIRA=[],GOR=new WeakSet();
 const ust=()=>LOW?2:MOBILE||MID?4:8,rn=(a,b)=>a+(b-a)*Math.random();
 const lin=h=>[16,8,0].map(k=>Math.pow((h>>k&255)/255,2.2)*2.17);
 const AGIZ={et:[lin(0x7a0c0a),lin(0x3a0505)],kemik:[lin(0xd8caa4),lin(0x6a5c44)],tas:[lin(0xc8551c),lin(0x2c2622)],sis:[lin(0x8fd0e0),lin(0x48707c)],cam:[lin(0xd8f4ff),lin(0x7fb4c8)]};
 /* kemik adı → parça; bilinmeyen ek kemik üstünün parçasına gider */
 const ANA={uzuv:[[/^head|^cene/,'bas'],[/^(arm|elb|hand)L/,'kolL'],[/^(arm|elb|hand)R/,'kolR'],[/^(leg|kne)L/,'bacL'],[/^(leg|kne)R/,'bacR'],[/^oL/,'onL'],[/^oR/,'onR'],[/^aL/,'arL'],[/^aR/,'arR'],[/^kuy/,'kuy'],[/^(chest|hips|body|on|arka|etek|pel\d)$/,'gov']],
  tam:[[/^head|^cene/,'bas'],[/^armL/,'kolL'],[/^armR/,'kolR'],[/^(elb|hand)L/,'onkL'],[/^(elb|hand)R/,'onkR'],[/^legL/,'bacL'],[/^legR/,'bacR'],[/^kneL/,'balL'],[/^kneR/,'balR'],[/^oL/,'onL'],[/^oR/,'onR'],[/^aL/,'arL'],[/^aR/,'arR'],[/^kuy/,'kuy'],[/^(hips|etek|arka)$/,'kal'],[/^(chest|body|on|pel\d)$/,'gov']]};
 function adlar(r){const N=r.B760.N,m=new Map();for(const n in N)if(!m.has(N[n]))m.set(N[n],n);return m;}
 function parca(r,mod){const ad=adlar(r),A=ANA[mod],B=r.y760.skeleton.bones;return B.map(b=>{for(let o=b;o&&o!==r.root;o=o.parent){const n=ad.get(o);if(n)for(const[k,p]of A)if(k.test(n))return p;}return'gov';});}
 /* ---- derinin kesilmesi: tür ve kesim başına bir kez ---- */
 function kes(r,mod,cins){const g=kesG(r,mod,cins);let x;do x=g.next();while(!x.done);return x.value;}
 /* parça parça yürür: boş karelerde kare başına ~0,4 ms; ölüm anında hazır değilse bir seferde biter */
 function*kesG(r,mod,cins){const G=r.y760.geometry;let H=GK.get(G);if(!H)GK.set(G,H={});if(H[mod])return H[mod];
  const PB=parca(r,mod),ix=G.index.array,A=G.attributes,P=A.position.array,si=A.skinIndex.array,sw=A.skinWeight.array,nT=ix.length/3,ad=[...new Set(PB)],no=new Map(ad.map((a,i)=>[a,i])),pb=PB.map(p=>no.get(p)),W=new Float32Array(ad.length),tp=new Uint8Array(nT);
  for(let t=0;t<nT;t++){if((t&127)===127)yield;W.fill(0);for(let k=0;k<3;k++){const v=ix[t*3+k]*4;for(let j=0;j<4;j++)if(sw[v+j]>0)W[pb[si[v+j]]]+=sw[v+j];}let b=0;for(let i=1;i<W.length;i++)if(W[i]>W[b])b=i;tp[t]=b;}
  /* köşe = (eski köşe, parça) */const yeni=new Map(),kay=[],I=[],nV=P.length/3;
  const al=(v,p)=>{const k=v*32+p;let i=yeni.get(k);if(i==null){i=kay.length;kay.push([v,p,0]);yeni.set(k,i);}return i;};
  /* kesik kenarları: aynı yerdeki köşeleri birleştir, iki yanı başka parçada kalan kenarı bul */
  const yer=new Map(),wl=new Int32Array(nV);for(let v=0;v<nV;v++){if((v&255)===255)yield;const k=Math.round(P[v*3]*2e3)+'_'+Math.round(P[v*3+1]*2e3)+'_'+Math.round(P[v*3+2]*2e3);let i=yer.get(k);if(i==null)yer.set(k,i=v);wl[v]=i;}
  const ken=new Map();for(let t=0;t<nT;t++){if((t&127)===127)yield;for(let k=0;k<3;k++){const a=wl[ix[t*3+k]],b=wl[ix[t*3+(k+1)%3]];if(a===b)continue;const q=a<b?a*nV+b:b*nV+a,o=ken.get(q);if(o)o.push(t);else ken.set(q,[t]);}}
  const ag=new Map();for(let t=0;t<nT;t++){if((t&127)===127)yield;const p=tp[t];for(let k=0;k<3;k++)I.push(al(ix[t*3+k],p));for(let k=0;k<3;k++){const v=ix[t*3+k],w=ix[t*3+(k+1)%3],a=wl[v],b=wl[w];if(a===b)continue;const o=ken.get(a<b?a*nV+b:b*nV+a);let d=-1;for(const u of o)if(tp[u]!==p){d=tp[u];break;}if(d<0)continue;const key=p*32+d;let g=ag.get(key);if(!g)ag.set(key,g={p,e:[]});g.e.push([v,w]);}}
  for(const g of ag.values()){if(g.e.length<3)continue;/* yelpaze kapak: orta köşe + koyu halka */const set=[...new Set(g.e.flat())],c=kay.length;kay.push([set[0],g.p,2,set]);const m=new Map();for(const v of set){m.set(v,kay.length);kay.push([v,g.p,1]);}for(const[a,b]of g.e)I.push(m.get(b),m.get(a),c);}
  const n=kay.length,Y=new THREE.BufferGeometry();
  for(const a in A){const s=A[a],w=s.itemSize,X=s.array,o=new X.constructor(n*w);yield;for(let i=0;i<n;i++){const v=kay[i][0];for(let c=0;c<w;c++)o[i*w+c]=X[v*w+c];}Y.setAttribute(a,new THREE.BufferAttribute(o,w,s.normalized));}
  const YP=Y.attributes.position.array,YC=Y.attributes.color,YN=Y.attributes.normal.array,YI=Y.attributes.skinIndex.array,YW=Y.attributes.skinWeight.array,YG=Y.attributes.aG,ren=AGIZ[cins]||AGIZ.et,kok=ad.map((a,p)=>pb.indexOf(p));
  for(let i=0;i<n;i++){if((i&511)===511)yield;const[v,p,kp,set]=kay[i];
   if(kp===2){let x=0,y=0,z=0;for(const q of set){x+=P[q*3];y+=P[q*3+1];z+=P[q*3+2];}YP[i*3]=x/set.length;YP[i*3+1]=y/set.length;YP[i*3+2]=z/set.length;}
   if(kp&&YC){const w=YC.itemSize,c=ren[kp===2?0:1];for(let q=0;q<3;q++)YC.array[i*w+q]=c[q];if(w>3)YC.array[i*w+3]=1;if(YG)YG.array[i]=cins==='tas'&&kp===2?.7:0;}
   /* ağırlık yalnız kendi parçasının kemiklerinde */let t=0;for(let k=0;k<4;k++){if(pb[YI[i*4+k]]!==p)YW[i*4+k]=0;t+=YW[i*4+k];}if(t>1e-4)for(let k=0;k<4;k++)YW[i*4+k]/=t;else{YI[i*4]=kok[p];YW[i*4]=1;for(let k=1;k<4;k++)YW[i*4+k]=0;}}
  Y.setIndex(n>65535?new THREE.BufferAttribute(new Uint32Array(I),1):new THREE.BufferAttribute(new Uint16Array(I),1));
  /* parça ölçüsü (bağlama uzayı): orta, uzun eksen, kalınlık */const D=ad.map(()=>({n:0,c:new V3(),lo:new V3(9,9,9),hi:new V3(-9,-9,-9)})),w=new V3();yield;for(let i=0;i<n;i++){const d=D[kay[i][1]];w.fromArray(YP,i*3);d.c.add(w);d.lo.min(w);d.hi.max(w);d.n++;}
  for(const d of D){d.c.multiplyScalar(1/Math.max(1,d.n));w.copy(d.hi).sub(d.lo);const s=[w.x,w.y,w.z].sort((a,b)=>a-b);d.kal=s[0]*.42;d.boy=s[2];d.ek=w.x===s[2]?new V3(1,0,0):w.y===s[2]?new V3(0,1,0):new V3(0,0,1);}
  /* tür verisi paylaşılır: tek düşmanın temizliği onu GPU'dan silmesin */Y.dispose=function(){};Y.userData.own6=1;S.kes++;return H[mod]||(H[mod]={Y,ad,pb,D});}
 const m=new M4(),m2=new M4(),v=new V3(),u=new V3(),q=new Q4(),q2=new Q4(),BIR=new V3(1,1,1);
 /* e'yi parçala. o: {mod, kop:[parça…]|null (hepsi), cins, x,z (yön, birim), guc, yukari, patla, sis} */
 function dagit(e,o){const r=e&&e.rig,sm=r&&r.y760;if(!AK||!sm||!sm.parent||!r.B760||r.kop1147||o.canli&&r.k1149||!r.root.visible)return false;if(L.length>=ust())return false;
  /* 1149: canlıyken kolu kopmuş düşman ölünce kalan gövdesi de parçalanır; yerdeki kol yerinde kalır */const onc=r.k1149;if(onc){const ara=sm.skeleton;sm.geometry=onc.G;sm.skeleton=onc.S;if(ara!==onc.S&&ara.boneTexture)ara.dispose();}const G0=sm.geometry,S0=sm.skeleton;
  const K=kes(r,o.mod||'tam',o.cins||'et');r.root.updateMatrixWorld(true);const B=sm.skeleton.bones,inv=sm.skeleton.boneInverses,sc=(e.d&&e.d.sc)||1,C=[],kume=o.kop?new Set(o.kop):null;
  K.ad.forEach((a,p)=>{if(kume&&!kume.has(a)||!K.D[p].n){C.push(null);return;}const i=K.pb.indexOf(p),d=K.D[p];m.multiplyMatrices(B[i].matrixWorld,inv[i]);const c={a,c0:d.c.clone().applyMatrix4(m),p:null,q:new Q4(),v:new V3(),w:new V3(),r:Math.max(.035,d.kal*sc),boy:d.boy*sc,ek:d.ek.clone().transformDirection(m),s:1,t:0,yer:0};c.p=c.c0.clone();C.push(c);});
  if(!C.some(Boolean))return false;
  const g=o.guc||1,mx=e.x,mz=e.z;for(const c of C){if(!c)continue;const k=c.a==='gov'||c.a==='kal'?.55:1;u.set(c.p.x-mx,0,c.p.z-mz);const l=u.length()||1;if(l<.05)u.set(rn(-1,1),0,rn(-1,1));else u.multiplyScalar(1/l);const pt=(o.patla||0)*rn(.6,1.3);
   c.v.set((o.x||0)*g*k*rn(1.6,4.2)+u.x*pt+rn(-.7,.7)*g,(o.yukari==null?2.6:o.yukari)*k*rn(.6,1.35)+pt*.55,(o.z||0)*g*k*rn(1.6,4.2)+u.z*pt+rn(-.7,.7)*g);c.w.set(rn(-1,1),rn(-.6,.6),rn(-1,1)).multiplyScalar((o.sis?1.6:7)*Math.min(1.6,.35+g*.6)*k);}
  const O=B.map((b,i)=>{if(onc&&onc.O[i])return onc.O[i];const c=C[K.pb[i]];if(!c)return b;return{matrixWorld:b.matrixWorld.clone(),w0:b.matrixWorld.clone(),c};});
  const eski=sm.skeleton;sm.geometry=K.Y;sm.skeleton=new THREE.Skeleton(O,inv);sm.frustumCulled=false;if(eski.boneTexture)eski.dispose();
  if(r.yo760){if(r.yo760.parent)r.yo760.parent.remove(r.yo760);r.yo760=null;}
  const R={e,r,C:C.filter(Boolean),O:O.filter(x=>x.c&&!(onc&&onc.O.includes(x))),canli:!!o.canli,sis:!!o.sis,t:0,z:Z,cins:o.cins||'et',yer:0,uyu:0,ses:0};if(o.canli)r.k1149={G:G0,S:S0,O:O.map(x=>x.c?x:null),R};else r.kop1147=R;L.push(R);S.n++;return true;}
 function adim(R,dt){const e=R.e;R.t+=dt;const bat=Math.max(0,(e.dead||0)-2.2)*.3;let en=0;
  if(!R.uyu)for(const c of R.C){
   if(R.sis){/* sis: yükselir, yavaşlar, erir */c.v.multiplyScalar(1-Math.min(1,dt*1.6));c.v.y+=dt*1.5;c.p.addScaledVector(c.v,dt);c.s=Math.max(.001,1-Math.max(0,R.t-.25)/1.15);}
   else{const y0=(typeof gY10==='function'?gY10(c.p.x,c.p.z)||0:0)+c.r;c.v.y-=19*dt;const ox=c.p.x,oz=c.p.z;c.p.addScaledVector(c.v,dt);
    if(c.v.x*c.v.x+c.v.z*c.v.z>.3&&typeof projWall==='function'&&projWall(c.p.x,c.p.z)){c.p.x=ox;c.p.z=oz;c.v.x*=-.35;c.v.z*=-.35;}
    if(c.p.y<y0){c.p.y=y0;if(c.v.y<-2.2){if(!R.ses||R.t-R.ses>.09){R.ses=R.t;tok(R,c,Math.min(1,-c.v.y/7));}c.v.y*=R.cins==='et'?-.22:-.36;}else c.v.y=0;c.v.x*=1-Math.min(.9,dt*9);c.v.z*=1-Math.min(.9,dt*9);c.w.multiplyScalar(1-Math.min(.9,dt*8));c.yer+=dt;
     /* yerdeki uzuv yan yatar */u.copy(c.ek).applyQuaternion(c.q);if(Math.abs(u.y)>.03&&c.boy>c.r*3){v.set(u.x,0,u.z);if(v.lengthSq()<1e-4)v.set(1,0,0);v.normalize();q2.setFromUnitVectors(u,v);q.identity().slerp(q2,Math.min(1,dt*11));c.q.premultiply(q);}}}
   const w=c.w.length();if(w>1e-3){q.setFromAxisAngle(v.copy(c.w).multiplyScalar(1/w),w*dt);c.q.premultiply(q).normalize();}
   en+=c.v.lengthSq()+w*w*.05;}
  if(!R.uyu&&R.t>.8&&en<.05)R.uyu=1;if(R.uyu&&!bat)return;
  for(const c of R.C){m.compose(v.set(c.p.x,c.p.y-bat,c.p.z),c.q,u.set(c.s,c.s,c.s));m2.makeTranslation(-c.c0.x,-c.c0.y,-c.c0.z);(c.m||(c.m=new M4())).multiplyMatrices(m,m2);}
  for(const o of R.O)o.matrixWorld.multiplyMatrices(o.c.m,o.w0);}
 /* yere çarpma: ses, toz, kan izi */
 function tok(R,c,g){const d=Math.hypot(c.p.x-P.x,c.p.z-P.z);if(d<16&&AU.ctx&&SET.sound&&AU.ctx.state==='running')try{const s=g*(1-d/20);if(R.cins==='kemik'){nz(.05,2600+rn(0,1400),.1*s,5,900);}else if(R.cins==='tas'){nz(.12,300,.2*s,.8,80,'lowpass');}else if(R.cins==='cam'){nz(.07,5200,.09*s,6);}else nz(.1,420,.15*s,.9,120,'lowpass');}catch(x){}
  if(R.cins==='et'&&R.iz!==3&&!SET.nf12){R.iz=(R.iz||0)+1;try{decal(pick(TEX.blood),c.p.x,c.p.z,rn(.35,.8),0xffffff,.8,18);}catch(x){}}else if(R.cins==='tas'&&g>.5&&!LOW)smoke(c.p.x,.1,c.p.z,1,[.2,.18,.15],.3,.5);}
 if(AK)XTICK.push(dt=>{
  for(let i=L.length-1;i>=0;i--){const R=L[i];if(R.z!==Z||!R.r.root.parent||R.e.dead>4.2||R.canli&&R.uyu){L.splice(i,1);continue;}try{adim(R,Math.min(.034,dt));}catch(x){S.err=String(x&&x.stack||x);L.splice(i,1);}}
  /* kesimi ölüm karesine bırakma: görülen her tür boş karede hazırlanır */
  if(SIRA.length){const q=SIRA[0],r=q[0];if(!r.y760||r.kop1147||r.k1149){SIRA.shift();return;}try{const t0=performance.now();q.g=q.g||kesG(...q);let x,n=0;do x=q.g.next();while(!x.done&&++n<40&&performance.now()-t0<.4);if(x.done)SIRA.shift();}catch(x){SIRA.shift();S.err=String(x&&x.stack||x);}}});
 const hazir=(r,cins)=>{const G=r.y760&&r.y760.geometry;if(!AK||!G||GOR.has(G))return;GOR.add(G);if(cins==='et')SIRA.push([r,'uzuv',cins]);SIRA.push([r,'tam',cins]);};
 return{AK,S,L,kes,dagit,hazir,parca,ust};
})();
