/* 1135c · Kopma ve ceset. Ölen gövde kukla gibi düşmez, dağılır: her kemik kendi kütlesiyle bir katı cisimdir, eklemler nokta bağıdır, dönmeleri sınırlıdır.
   Kesik yerleri modelde hazırdır (kapağı kapalı). Bağı kopan kemik aynı ağın içinde ayrı uçar: ek çizim yok. Yaşarken kopan uzuv için gövdenin dizini değişir, kopan parça ikinci bir küçük deridir.
   Aynı anda en çok beş ceset oynar (LOW 2), öbürleri uyur. Donan ve buzla ölen düşman eski yolundan gider. */
(()=>{const K=KEM1135,V3=THREE.Vector3,Q=THREE.Quaternion,M4=THREE.Matrix4,L=[],S=K.S;S.ceset=0;S.kop=0;S.it=[2.1,.7,1.1];
 const SERT=/^(baca|org|cati|sapka|pota|tabut|boynuz|bilezik|gogus|sagri|head2|tac|zirh|hale|kilic|kitap|balta|tekne|usturlap|yelpaze|gul)/,ana=a=>a.replace(/\++$/,'');
 const LIM=a=>/^(kne|elb)/.test(a)?1.25:/^(arm|leg)/.test(a)?1.15:/^head/.test(a)?.75:/^chest/.test(a)?.45:/^(kuyruk|dokunac|zincir|dil|fener|kok|etek|pelerin|duvak|boyun)/.test(a)?.62:/^(hand|foot)/.test(a)?.6:.35;
 const v=new V3(),w=new V3(),u=new V3(),q=new Q(),q2=new Q(),m=new M4(),m2=new M4(),BIR=new V3(1,1,1),SIF=new M4().makeScale(0,0,0);
 const rn=(a,b)=>a+(b-a)*Math.random();
 /* kopuk kümesi: 1 tabanlı parça numaraları; gitti: daha önce kopup giden parçalar */
 function kur(e,ag,kes,gitti,yal,F){const r=e.rig,T=r.T760,M=T.D.M,k=T.k,B=ag.skeleton.bones,inv=ag.skeleton.boneInverses,sc=ag.getWorldScale(v).y||1,yer=r.yer35??0,C=[],bi=[],n=M.kem.length,S0=[];
  for(let i=0;i<n;i++)S0.push(new M4().multiplyMatrices(B[i].matrixWorld,inv[i]));
  const uc=(i,p)=>new V3(p[0]*k,p[1]*k,p[2]*k).applyMatrix4(S0[i]);
  for(let i=0;i<n;i++){const b=M.kem[i],us=b[1],p=b[4];if(gitti.has(p)||yal&&!yal.has(p)){bi.push(-1);continue;}const bag=us>=0&&bi[us]>=0&&!(p!==M.kem[us][4]&&kes.has(p)),A=uc(i,b[2]),E=uc(i,b[3]),mk=Math.max(.4,b[6]);
   if(bag&&(b[0].endsWith('+')||SERT.test(b[0]))){const c=C[bi[us]];bi.push(bi[us]);c.u.push([A,b[5]*k*sc],[E,b[5]*k*sc]);const t=mk/(c.m+mk);c.x.lerp(w.copy(A).lerp(E,.5),t);c.m+=mk;continue;}
   const c={x:A.clone().lerp(E,.5),q:new Q().setFromRotationMatrix(m.extractRotation(S0[i])),v:new V3(),w:new V3(),m:mk,u:[[A,b[5]*k*sc],[E,b[5]*k*sc]],p,ad:ana(b[0]),us:bag?bi[us]:-1,an:bag?A:null,yer:0,kop:us>=0&&bi[us]>=0&&!bag,A:A.clone()};bi.push(C.length);C.push(c);}
  for(const c of C){let I=0;const qi=c.q.clone().invert();c.u=c.u.map(([p,y])=>{const l=p.clone().sub(c.x);I=Math.max(I,l.length()+y*.7);return{l:l.applyQuaternion(qi),r:Math.max(.02,y*.85)};});c.I=Math.max(.0008,c.m*I*I*.42);c.im=1/c.m;c.iI=1/c.I;c.px=c.x.clone();c.pq=c.q.clone();if(c.an){const o=C[c.us];c.jc=c.an.clone().sub(c.x).applyQuaternion(qi);c.jp=c.an.clone().sub(o.x).applyQuaternion(o.q.clone().invert());c.lim=LIM(c.ad);}}
  /* kemik → cisim çerçevesi */const O=[];for(let i=0;i<n;i++){const g={matrixWorld:new M4()};if(bi[i]<0){g.matrixWorld.copy(SIF);g.c=null;}else{const c=C[bi[i]];g.c=c;g.o=m.compose(c.x,c.q,BIR).clone().invert().multiply(B[i].matrixWorld);g.matrixWorld.copy(B[i].matrixWorld);}O.push(g);}
  const sk=new THREE.Skeleton(O,inv);
  /* ilk hız */const boy=M.boy*k*sc,agr=Math.min(1,2.2/Math.max(1,boy)),fx=F.x*agr,fz=F.z*agr,mrk=w.copy(ag.getWorldPosition(v)).clone();
  for(const c of C){const y=Math.min(1.2,(c.x.y-yer)/Math.max(.5,boy)),k1=.45+.9*y;c.v.set(fx*k1+rn(-.4,.4),F.y*agr*(.5+.6*y),fz*k1+rn(-.4,.4));c.w.set(fz*.55*k1+rn(-1,1),rn(-1.2,1.2),-fx*.55*k1+rn(-1,1));if(c.kop){u.copy(c.x).sub(mrk);u.y=0;const l=u.length()||1;c.v.x+=u.x/l*rn(1,2.8)+fx*.35;c.v.z+=u.z/l*rn(1,2.8)+fz*.35;c.v.y+=rn(1.6,4)*agr;c.w.set(rn(-9,9),rn(-6,6),rn(-9,9));}}
  /* kopan parçanın altındakiler onunla gitsin */for(const c of C)if(!c.kop&&c.us>=0){let o=c;while(o.us>=0)o=C[o.us];if(o.kop){c.v.copy(o.v);c.w.copy(o.w).multiplyScalar(.4);}}
  return{C,O,sk,yer,t:0,uyu:0,e,boy,ses:0};}
 /* ---- çözücü: cisim başına yalnız çarpma toplama ---- */
 const r1=new V3(),r2=new V3(),nn=new V3(),cx=new V3(),dq=new Q();
 const cevir=(c,ax,ay,az)=>{dq.set(ax*.5,ay*.5,az*.5,0).multiply(c.q);c.q.x+=dq.x;c.q.y+=dq.y;c.q.z+=dq.z;c.q.w+=dq.w;c.q.normalize();};
 function it(a,ra,b,rb,d,yum){/* a'yı d kadar b'ye çek */const l=d.length();if(l<1e-6)return;nn.copy(d).multiplyScalar(1/l);cx.crossVectors(ra,nn);const wa=a.im+cx.lengthSq()*a.iI;let wb=0;if(b){cx.crossVectors(rb,nn);wb=b.im+cx.lengthSq()*b.iI;}const p=l/(wa+wb)*(yum||1);
  a.x.addScaledVector(nn,p*a.im);cx.crossVectors(ra,nn).multiplyScalar(p*a.iI);cevir(a,cx.x,cx.y,cx.z);if(b){b.x.addScaledVector(nn,-p*b.im);cx.crossVectors(rb,nn).multiplyScalar(-p*b.iI);cevir(b,cx.x,cx.y,cx.z);}}
 function adim(R,h){const{C,yer}=R;for(const c of C){c.px.copy(c.x);c.pq.copy(c.q);c.v.y-=16*h;c.x.addScaledVector(c.v,h);cevir(c,c.w.x*h,c.w.y*h,c.w.z*h);c.yer=0;}
  for(let i=C.length-1;i>=0;i--){const c=C[i];if(c.us<0)continue;const o=C[c.us];
   /* dönme sınırı */q.copy(o.q).invert();q2.multiplyQuaternions(c.q,q);if(q2.w<0){q2.x*=-1;q2.y*=-1;q2.z*=-1;q2.w*=-1;}const s=Math.hypot(q2.x,q2.y,q2.z),ac=2*Math.atan2(s,q2.w);if(ac>c.lim&&s>1e-5){const f=(ac-c.lim)/s*.6,t=c.iI/(c.iI+o.iI);cevir(c,-q2.x*f*t,-q2.y*f*t,-q2.z*f*t);const g=1-t;cevir(o,q2.x*f*g,q2.y*f*g,q2.z*f*g);}
   r1.copy(c.jc).applyQuaternion(c.q);r2.copy(c.jp).applyQuaternion(o.q);u.copy(o.x).add(r2).sub(c.x).sub(r1);it(c,r1,o,r2,u);}
  for(const c of C)for(const p of c.u){r1.copy(p.l).applyQuaternion(c.q);const y=yer+p.r-(c.x.y+r1.y);if(y<=0)continue;c.yer=1;u.set(0,y,0);it(c,r1,null,null,u);
    /* sürtünme: dokunan nokta kaymasın */r2.copy(p.l).applyQuaternion(c.pq).add(c.px);r1.copy(p.l).applyQuaternion(c.q);u.set(r2.x-c.x.x-r1.x,0,r2.z-c.x.z-r1.z);const l=u.length(),k=Math.min(l,y*2.4+.003);if(l>1e-5){u.multiplyScalar(k/l);it(c,r1,null,null,u);}}
  for(const c of C){c.v.copy(c.x).sub(c.px).multiplyScalar(1/h);q.copy(c.pq).invert();q2.multiplyQuaternions(c.q,q);const g=(q2.w<0?-2:2)/h;c.w.set(q2.x*g,q2.y*g,q2.z*g);const s=c.yer?.93:.997;c.v.x*=s;c.v.z*=s;c.w.multiplyScalar(c.yer?.93:.992);const l=c.w.length();if(l>22)c.w.multiplyScalar(22/l);if(c.v.y>7)c.v.y=7;}}
 function yaz(R,dus){for(const g of R.O)if(g.c){m.compose(g.c.x,g.c.q,BIR);g.matrixWorld.multiplyMatrices(m,g.o);g.matrixWorld.elements[13]-=dus;}R.sk.frame=-1;}
 const kan=(e,p,c)=>{const t=e.d.rig;if(!(typeof fxLv110==='function'&&FX13.on&&!SET.nf12&&fxLv110()>0))return;const n=LOW?3:7,kr=K.TARIF.get(e.t)?.kan||(t==='golem'?[.5,.42,.34]:t==='skel'?[.7,.64,.52]:[.42,.02,.02]);for(let i=0;i<n;i++){const a=Math.random()*6.283,s=rn(.6,2.6);PN.emit(p.x,p.y,p.z,Math.cos(a)*s,rn(1.2,4),Math.sin(a)*s,rn(.35,.65),rn(.06,.13),kr,11,1,0);}};
 function sus(){let n=0;const mx=LOW?2:MOBILE?3:5;for(let i=L.length-1;i>=0;i--)if(!L[i].uyu&&++n>mx)L[i].uyu=1;}
 /* ---------- ölüm ---------- */
 const kopuk=e=>{const r=e.rig,s=new Set(r.kop35||[]),M=r.T760.D.M;if(e.uz860)for(const x of e.uz860.L)if(x.kop)for(let i=1;i<M.par.length;i++)if(M.par[i][0]===x.d.k)for(const j of K.alt(M,i))s.add(j);return s;};
 function ceset(e,info){const r=e.rig,T=r.T760,M=T.D.M,ag=r.y760;if(r.ceset35||!ag||!ag.parent)return false;r.root.updateMatrixWorld(true);r.yer35=r.root.position.y;const gor=SET.gore437===false?0:+(SET.gore437??2),fin=typeof ZINCIR436!=='undefined'&&ZINCIR436.near(e),ov=+info.over||0,bm=fin||ov>1.05||info.big&&ov>.6,ag1=bm||info.crit||info.big||ov>.3||e.boss;
  const git=kopuk(e),ad=[];for(let i=1;i<M.par.length;i++)if(!git.has(i))ad.push(i);const kes=new Set();
  if(gor){const n=bm&&gor>1?Math.ceil(ad.length*(e.boss?.45:.7)):ag1?Math.min(gor>1?3:1,1+(Math.random()*2.4|0)):Math.random()<.30?1:0;for(let i=0;i<n&&ad.length;i++)kes.add(ad.splice(Math.random()*ad.length|0,1)[0]);}
  const dx=info.dx||0,dz=info.dz||0,l=Math.hypot(dx,dz)||1,f=(info.force||1)*(bm?1.7:ag1?1.25:.85),F={x:dx/l*S.it[0]*f,z:dz/l*S.it[0]*f,y:S.it[1]+S.it[2]*f};
  const R=kur(e,ag,kes,git,null,F);r.ceset35=R;if(git.size||kes.size){const y=K.ayir(T.D,ag.geometry,[...git,...kes],ag);ag.geometry=y;if(r.yo760)r.yo760.geometry=y;}const es=ag.skeleton;ag.skeleton=R.sk;if(r.yo760)r.yo760.skeleton=R.sk;if(es.boneTexture)es.dispose();ag.frustumCulled=false;if(r.yo760)r.yo760.frustumCulled=false;R.ag=ag;R.kes=kes.size;for(const c of R.C)if(c.kop)kan(e,c.A);L.push(R);S.ceset++;sus();
  if(kes.size&&!e.ash){try{sfx('gib');}catch(x){}}return true;}
 /* ---------- yaşarken kopan uzuv ---------- */
 function kopar(e,p,dx,dz){const r=e.rig,T=r.T760,M=T.D.M,G=YONTU760.GEO.get(e.t+'|'+(r.q35??(r.q35=r.y760.geometry.index.count===T.D.M.f1?0:1)));if(!G||r.ceset35)return false;const git=kopuk(e);if(git.has(p))return false;const X=K.alt(M,p).filter(i=>!git.has(i));r.root.updateMatrixWorld(true);r.yer35=r.root.position.y;
  const R=kur(e,r.y760,new Set([p]),git,new Set(X),{x:dx*2.6,z:dz*2.6,y:2.6}),mt=K.malzeme(T.D);for(const c of R.C)if(c.us<0){c.v.y+=rn(1,2.4);c.w.set(rn(-9,9),rn(-5,5),rn(-9,9));}
  const g=new THREE.SkinnedMesh(K.kume(G,X,false),mt);g.geometry=K.ayir(T.D,g.geometry,[p,...git],g);g.name='kopuk1135';g.userData.ol=g.userData.noOl=1;g.frustumCulled=false;g.bind(R.sk,new M4());g.updateMatrixWorld=()=>{};Z.group.add(g);R.ag=g;R.tek=1;R.z=Z;L.push(R);
  r.kop35=(r.kop35||new Set());for(const i of X)r.kop35.add(i);const y=K.ayir(T.D,K.kume(G,[...git,...X],true),[...git,...X],r.y760);r.y760.geometry=y;if(r.yo760)r.yo760.geometry=y;kan(e,R.C[0].A);S.kop++;sus();return true;}
 const at=(R,i)=>{L.splice(i,1);if(R.tek&&R.ag.parent)R.ag.parent.remove(R.ag);if(R.tek){R.ag.material.dispose();}R.sk.dispose();};
 if(K.AK){
  const _k=killFX;killFX=function(e,info){const r=e&&e.rig;if(!r||!r.y760||!r.T760||!r.T760.D||r.ceset35)return _k.apply(this,arguments);const i=info||{};if(e.ail&&e.ail.frozen>0||i.el==='cold'&&!e.boss)return _k.apply(this,arguments);
   /* 437 kol kopyalar, 806 gövdeyi ikiye böler, 07b başı söker: bu gövdenin kendi yolu var */const g=SET.gore437,a=e.at836,o=e.rig.kind;SET.gore437=false;if(!e.boss)e.at836=1;let y;try{y=_k.call(this,e,Object.assign({},i,{over:Math.min(.3,+i.over||0),crit:false,big:false,part393:null}));}finally{SET.gore437=g;e.at836=a;}
   try{if(!e.gone&&r.root.visible)ceset(e,i);}catch(x){S.err=String(x&&x.stack||x);console.warn('1135 ceset',x);}return y;};
  /* isabet: gövde vuruş yönünde yaylanır; ağır vuruş canı azalmış yaratığın uzvunu koparır */
  ON.add('hit',(e,s,d,cr)=>{const r=e&&e.rig;if(!r||!r.T760||!r.T760.D||!(d>0)||r.ceset35)return;const x=e.x-P.x,z=e.z-P.z,l=Math.hypot(x,z)||1,ux=x/l,uz=z/l,or=Math.min(1,d/Math.max(1,e.max)*(e.boss?14:3.2)),yw=r.yaw?r.yaw.rotation.y:e.face||0,c=Math.cos(yw),n=Math.sin(yw),lx=ux*c-uz*n,lz=ux*n+uz*c,Y=r.yay35||(r.yay35={x:0,z:0,vx:0,vz:0}),g=(1.6+5*or+(cr?1.6:0))*(e.boss?.5:1);Y.vx+=lz*g;Y.vz-=lx*g;
   if(!e.boss&&!e.dead&&e.hp>0&&e.hp<e.max*.55&&(cr||s&&s.big||d>e.max*.28)&&SET.gore437!==false&&+(SET.gore437??2)>1&&(r.kop35?r.kop35.size:0)<4&&Math.random()<.34){const M=r.T760.D.M,A=[];for(let i=1;i<M.par.length;i++)if(/^(arm|elb|hand|kanat|boynuz|dokunac|kok|org|kefe|zincir|bilezik|kuyruk)/.test(M.par[i][0])&&!(r.kop35&&r.kop35.has(i)))A.push(i);if(A.length)try{if(kopar(e,A[Math.random()*A.length|0],ux,uz))sfx('gib');}catch(x2){S.err=String(x2&&x2.stack||x2);console.warn('1135 kopar',x2);}}},-35,'kem1135');
  XTICK.push(dt=>{if(!L.length)return;const h0=Math.min(.034,dt);for(let i=L.length-1;i>=0;i--){const R=L[i],e=R.e;R.t+=dt;if(R.tek?(R.z!==Z||R.t>7):!e.rig.root.parent){at(R,i);continue;}
    const bat=R.tek?Math.max(0,R.t-5.2)*.3:Math.max(0,(e.dead||0)-2.2)*.32*Math.max(1,R.boy*.55);if(R.uyu&&!bat)continue;
    if(!R.uyu&&h0>0){const n=LOW?3:5,h=h0/n;for(let j=0;j<n;j++)adim(R,h);let en=0,dk=0;for(const c of R.C){en=Math.max(en,c.v.lengthSq()+c.w.lengthSq()*.04);if(c.yer)dk++;}
     /* duvar: iri parçalar geri döner */for(let j=0;j<R.C.length&&j<8;j++){const c=R.C[(j+(R.f=(R.f||0)+1))%R.C.length];if((Math.abs(c.v.x)+Math.abs(c.v.z))>.4&&blocked(c.x.x,c.x.z,.1)&&!blocked(c.px.x,c.px.z,.02)){c.x.x=c.px.x-c.v.x*.004;c.x.z=c.px.z-c.v.z*.004;c.v.x*=-.25;c.v.z*=-.25;}}
     if(!R.ses&&dk>1&&R.t>.12){R.ses=1;if(R.boy>1.5&&Math.hypot(R.C[0].x.x-P.x,R.C[0].x.z-P.z)<14){try{nz(.13,320,.12,.8,80,'lowpass');tone(R.boy>3?52:72,.2,'sine',.18,36);smoke(R.C[0].x.x,.15,R.C[0].x.z,LOW?2:4,null,.35,.6,SURFACE_HAZE276);}catch(x){}}}
     if(en<.05&&R.t>.5||R.t>3.4)R.uyu=1;}
    yaz(R,bat);}});
 }
 K.ceset=ceset;K.kopar=kopar;K.L=L;})();
