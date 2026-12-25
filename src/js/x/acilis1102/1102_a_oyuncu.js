/* 1102 · Açılış oyuncuları: assets/kisi/*.glb (MakeHuman CC0 bedenler) + ACCAD yürüyüşleri (CC BY 3.0).
   Klip yalnız temeldir; üstüne her karede ayak kilidi, denge, nefes, bakış, el hedefi ve kavrama kurulur.
   Oyuncu kendi üst grubunun (gemi ya da kasaba) içinde yaşar; oy.x/z/yon o grubun ölçüsündedir. Karede nesne üretmez. */
/* telefon dik tutulurken (87_portrait) sahne durur, katmanlar gizlenir */
function dik1102(){return typeof landscapeBlock87==='function'&&landscapeBlock87();}
const OY1102=(()=>{
 const T=THREE,KISI=new Map(),H={p:null,k:null,kemik:null};
 const v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),v4=new T.Vector3(),v5=new T.Vector3(),v6=new T.Vector3(),v7=new T.Vector3(),
  q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),q5=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),X=new T.Vector3(1,0,0),Y=new T.Vector3(0,1,0),Zz=new T.Vector3(0,0,1);
 const sik=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=sik((x-a)/(b-a));return x*x*(3-2*x);},yak=(a,b,h,dt)=>a+(b-a)*(1-Math.exp(-h*dt)),aci=(a,b)=>{let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d;};
 const dalga=(t,s)=>(Math.sin(t*.61+s)+Math.sin(t*.37+s*2.3)*.8+Math.sin(t*.171+s*4.1)*.9)/2.7;
 const coz=s=>{const b=atob(s),a=new Int16Array(b.length/2);for(let i=0;i<a.length;i++)a[i]=b.charCodeAt(i*2)|(b.charCodeAt(i*2+1)<<8);return a;};
 function hareket(){return H.p||(H.p=fetch('assets/kisi/hareket.json').then(r=>{if(!r.ok)throw Error('hareket');return r.json();}).then(j=>{H.kemik=j.kemik;H.k={};for(const k in j.klip){const c=j.klip[k];H.k[k]={...c,q:coz(c.q),p:coz(c.p)};}return H.k;}).catch(e=>{H.p=null;throw e;}));}
 /* kumaş dokuması: yalnız pürüzlü (kumaş, deri) piksele biner; ten ve metal etkilenmez */
 let dok=null;function dokuma(m){if(!m||m.userData.d1102)return;m.userData.d1102=1;if(!dok){dok=GORSEL744.doku('assets/tex/rough_linen_diff.webp',t=>{t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;});}
  m.onBeforeCompile=s=>{s.uniforms.dok1102={value:dok};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D dok1102;float dk1102=0.;')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n#ifdef USE_UV\n{float km=smoothstep(.62,.76,roughnessFactor);float a=texture2D(dok1102,vUv*22.).g,b=texture2D(dok1102,vUv*5.3+.37).g;dk1102=(a-.62)*km;diffuseColor.rgb*=1.+km*((a-.62)*1.1+(b-.62)*.55);roughnessFactor=mix(roughnessFactor,.93-(a-.62)*.3,km);}\n#endif')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(dFdx(vViewPosition)*dFdx(dk1102)+dFdy(vViewPosition)*dFdy(dk1102))*-3.5/max(1e-6,dot(dFdx(vViewPosition),dFdx(vViewPosition)))*.004);');};m.customProgramCacheKey=()=>'kisi1102';}
 /* ortak indirme sırası (744): inmezse sırada yeniden denenir; bekleyen 45 sn'de bırakır, sonraki istek aynı sıraya bağlanır */
 function yukle(ad){if(!KISI.has(ad))KISI.set(ad,new Promise((ok,no)=>{const sure=setTimeout(()=>no(Error('GLB gecikti: '+ad)),45000);
  GORSEL744.iste('acilis1102:'+ad,(tm,no)=>{const L=glbLoader();if(!L)return no(0);L.load(GORSEL744.yol('assets/kisi/'+ad+'.glb'),tm,null,no);},g=>{clearTimeout(sure);if(!YAPI.has(ad))g.scene.traverse(n=>{if(n.isSkinnedMesh)dokuma(n.material);});ok(g);});}).catch(e=>{KISI.delete(ad);throw e;}));return KISI.get(ad);}
 const YAPI=new Set(['gemi','kasaba','saray']);
 const PARMAK=['thumb','index','middle','ring','pinky'],KOL={l:['upperarm_l','lowerarm_l','hand_l'],r:['upperarm_r','lowerarm_r','hand_r']},BAC={l:['thigh_l','calf_l','foot_l'],r:['thigh_r','calf_r','foot_r']};
 function klon(src){const c=src.clone(true),by={};c.traverse(o=>{if(o.isBone)by[o.name]=o;});const S=[],D=[];src.traverse(o=>{if(o.isSkinnedMesh)S.push(o);});c.traverse(o=>{if(o.isSkinnedMesh)D.push(o);});
  D.forEach((d,i)=>{const s=S[i];d.bind(new T.Skeleton(s.skeleton.bones.map(b=>by[b.name]),s.skeleton.boneInverses),s.bindMatrix.clone());if(s.morphTargetInfluences)d.morphTargetInfluences=s.morphTargetInfluences.map(()=>0);});return{c,by,D};}
 /* dünya dönüşü yaz: b.quaternion = ebeveyn⁻¹ · q */
 function dunyaYaz(b,q){b.parent.getWorldQuaternion(q5).invert();b.quaternion.copy(q5).multiply(q).normalize();}
 function ekle(b,eksen,a,w=1){if(!a)return;q4.setFromAxisAngle(eksen,a*w);b.getWorldQuaternion(q3);q3.premultiply(q4);dunyaYaz(b,q3);b.updateWorldMatrix(false,true);}
 /* iki kemikli IK; kutup: diz/dirsek yönü (dünya) */
 function ik(U,L,E,hedef,kutup,w){if(w<=.001)return;const a=v1.setFromMatrixPosition(U.matrixWorld),b=v2.setFromMatrixPosition(L.matrixWorld),c=v3.setFromMatrixPosition(E.matrixWorld);
  const l1=a.distanceTo(b),l2=b.distanceTo(c);v4.copy(hedef).lerp(c,1-w);let d=v5.subVectors(v4,a),D=d.length();const mx=(l1+l2)*.9985,mn=Math.abs(l1-l2)*1.05+.02;D=sik(D,mn,mx);d.normalize();
  const ca=sik((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1),sa=Math.sqrt(1-ca*ca);v6.copy(kutup).addScaledVector(d,-kutup.dot(d));if(v6.lengthSq()<1e-6)v6.subVectors(b,a).addScaledVector(d,-v6.dot(d));v6.normalize();
  /* w<1 iken dirseğin doğal düzlemiyle karıştır */if(w<.999){v7.subVectors(b,a);v7.addScaledVector(d,-v7.dot(d)).normalize();v6.lerp(v7,1-w).normalize();}
  const bx=v7.copy(a).addScaledVector(d,l1*ca).addScaledVector(v6,l1*sa);const son=v4.copy(a).addScaledVector(d,D);
  U.getWorldQuaternion(q1);q2.setFromUnitVectors(v5.subVectors(b,a).normalize(),v6.subVectors(bx,a).normalize());dunyaYaz(U,q3.copy(q2).multiply(q1));U.updateWorldMatrix(false,true);
  b.setFromMatrixPosition(L.matrixWorld);c.setFromMatrixPosition(E.matrixWorld);L.getWorldQuaternion(q1);q2.setFromUnitVectors(v5.subVectors(c,b).normalize(),v6.subVectors(son,b).normalize());dunyaYaz(L,q3.copy(q2).multiply(q1));L.updateWorldMatrix(false,true);}
 class Oyuncu{
  constructor(ad,g,o={}){const k=klon(g.scene);this.ad=ad;this.K=k.by;this.mesh=k.D[0];this.kok=new T.Group();this.kok.name='kisi1102 '+ad;this.kok.add(k.c);const B=this.K,s=this.tohum=o.tohum??[...ad].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)%97/9.7;
   for(const m of k.D){m.frustumCulled=false;m.castShadow=o.golge!==false;m.receiveShadow=true;}
   this.kok.updateMatrixWorld(true);this.dinlen={};for(const n in B)this.dinlen[n]=B[n].quaternion.clone();
   const wp=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld);
   this.kalca=wp('pelvis').y;this.boy=wp('head').y+.19;this.pelP=B.pelvis.position.clone();this.kO=this.kalca/.9895;
   /* el çerçevesi: parmak yönü ve avuç normali (el kemiğinin yerelinde), parmak kapanma eksenleri */
   this.el={};for(const y of ['l','r']){const h=wp('hand_'+y),md=wp('middle_01_'+y),ix=wp('index_01_'+y),pk=wp('pinky_01_'+y),f=md.clone().sub(h).normalize(),yan=ix.clone().sub(pk).normalize(),n=new T.Vector3().crossVectors(f,yan).normalize();if(y==='r')n.negate();
    const hq=B['hand_'+y].getWorldQuaternion(new T.Quaternion()).invert();const E=this.el[y]={f:f.clone().applyQuaternion(hq),n:n.clone().applyQuaternion(hq),av:md.clone().sub(h).multiplyScalar(.82).addScaledVector(n,.028).applyQuaternion(hq).divideScalar(1),par:[],w:0,hw:0,hedef:new T.Vector3(),yf:new T.Vector3(),yn:new T.Vector3(),yw:0,yon:0,kut:new T.Vector3(),kutV:0,sik:.22,sikH:.22,hizi:5,fn:null,pos:new T.Vector3(),ilk:1};
    const bq=new T.Quaternion().setFromUnitVectors(Y,Y);void bq;const bz=new T.Matrix4().makeBasis(new T.Vector3().crossVectors(E.f,E.n),E.f.clone(),new T.Vector3().crossVectors(new T.Vector3().crossVectors(E.f,E.n),E.f));E.cer=new T.Quaternion().setFromRotationMatrix(bz).invert();
    for(const p of PARMAK)for(let i=1;i<=3;i++){const b=B[p+'_0'+i+'_'+y];if(!b)continue;const son=B[p+'_0'+(i+1)+'_'+y],a=wp(b.name),c=son?wp(son.name):a.clone().add(a.clone().sub(wp(p+'_0'+(i-1)+'_'+y))),d=c.sub(a).normalize(),hd=p==='thumb'?n.clone().multiplyScalar(.6).add(md.clone().sub(a).normalize()):n;const ek=new T.Vector3().crossVectors(d,hd).normalize().applyQuaternion(b.getWorldQuaternion(new T.Quaternion()).invert());E.par.push({b,ek,r:b.quaternion.clone(),k:p==='thumb'?[0,.35,.55,.7][i]:[0,1.15,1.45,1.0][i],p});}}
   this.x=0;this.y=0;this.z=0;this.yon=0;this.hiz=0;this.hizH=0;this.faz=(s*.37)%1;this.t=s*3;this.yurW=0;this.yol=null;this.yi=0;this.vardi=true;this.yer=null;
   this.yur='yuru'+(1+Math.floor(s*7)%3);this.dur=s%2>1?'dur1':'dur2';this.klip=null;this.kw=0;this.kt=0;this.kh=1;
   this.ayak={};for(const y of ['l','r'])this.ayak[y]={p:new T.Vector3(),a:new T.Vector3(),h:new T.Vector3(),t:1,kur:0,yon:0,ya:0};this.adimda=null;this.kilit=0;
   this.bak={w:0,h:0,yaw:0,pitch:0,p:new T.Vector3(),fn:null,hiz:3.4};this.otur=0;this.oturH=0;this.oturY=.46;this.egil=0;this.egilH=0;this.comel=0;this.comelH=0;this.don=0;this.donH=0;this.yas=o.yas||0;this.gen=o.gen??1;
   this.sal=new T.Vector2();this.salV=new T.Vector2();this.yuz={agiz:0,kas:0,gulus:0,kasH:0,gulusH:0,goz:0,kirp:1+s%3};this.konus=0;this.yaw=new T.Quaternion();this.pel=new T.Vector3();
   const md=this.mesh.morphTargetDictionary||{};this.md=md;this.kok.traverse(o=>{o.matrixAutoUpdate=true;});}
  koy(x,z,yon=this.yon,y=0){if(this.ayak&&(Math.hypot(x-this.x,z-this.z)>.12||Math.abs(aci(this.yon,yon))>.5))this.ayak.l.kur=this.ayak.r.kur=0;this.x=x;this.y=y;this.z=z;this.yon=yon;this.donH=0;this.yol=null;this.vardi=true;this.hiz=this.hizH=0;this.kilit=0;this.yurW=0;this.hedefYon=yon;return this;}
  /* pts:[[x,z]…]; o.hiz m/sn; o.son bitiş yönü */
  git(pts,o={}){const L=[[this.x,this.z],...pts];const C=o.duz||L.length<3?L.map(p=>[p[0],p[1]]):(()=>{const c=new T.CatmullRomCurve3(L.map(p=>new T.Vector3(p[0],0,p[1])),false,'centripetal'),n=Math.max(8,Math.ceil(c.getLength()/.22));return c.getSpacedPoints(n).map(p=>[p.x,p.z]);})();
   let l=0;const U=[0];for(let i=1;i<C.length;i++)U.push(l+=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]));this.yol={C,U,l,s:0,hiz:o.hiz||null,son:o.son,yavas:o.yavas??.55};this.vardi=false;return this;}
  kalan(){return this.yol?this.yol.l-this.yol.s:0;}
  /* kesmeden sonra: duruş ve eller hedefte başlasın, eski çekimden geçiş görünmesin */
  oturt(){this.egil=this.egilH;this.comel=this.comelH;this.don=this.donHed||0;this.otur=this.oturH;for(const y of ['l','r']){const E=this.el[y];E.w=E.hw;if(!E.hw)E.fn=null;E.sik=E.sikH;}return this;}
  durdur(){this.yol=null;this.vardi=true;return this;}
  baksin(h,hiz){this.bak.fn=typeof h==='function'?h:h?(()=>h):null;if(hiz)this.bak.hiz=hiz;return this;}
  /* el hedefi: fn(oy,çıkış) dünya noktası yazar; o:{f,n} dünyada parmak/avuç yönü, o.k kutup (yerel), o.sik kavrama 0..1 */
  elle(y,fn,o={}){const E=this.el[y];E.fn=fn;E.hw=fn?1:0;E.o=o;if(o.sik!=null)E.sikH=o.sik;else if(!fn)E.sikH=.22;E.hizi=o.hizi||4.2;return this;}
  birak(){this.elle('l',null);this.elle('r',null);return this;}
  oynat(ad,o={}){const c=H.k[ad];if(!c)return this;this.klip=c;this.kt=o.bas||0;this.kh=o.hiz||1;this.kws=1;this.kson=o.son??c.sn;return this;}
  elYeri(y,out){return out.copy(this.el[y].av).applyMatrix4(this.K['hand_'+y].matrixWorld);}
  basYeri(out){return out.setFromMatrixPosition(this.K.head.matrixWorld);}
  tut(y,o,p=[0,0,0],r=[0,0,0]){const g=new T.Group();g.position.copy(this.el[y].av);g.quaternion.copy(this.el[y].cer).invert();g.add(o);o.position.fromArray(p);o.rotation.set(...r);this.K['hand_'+y].add(g);return g;}
  /* ---- kare ---- */
  yuru(dt){const Y_=this.yol,c=H.k[this.yur],doğal=(c?.hiz||1.15)*this.kO*this.gen;
   if(Y_){const kal=Y_.l-Y_.s;this.hizH=(Y_.hiz||doğal)*ss(-.05,Y_.yavas,kal);if(kal<.5)this.hizH=Math.max(this.hizH,.16);}else this.hizH=0;
   this.hiz=yak(this.hiz,this.hizH,this.hizH>this.hiz?3.2:6,dt);
   if(Y_){Y_.s=Math.min(Y_.l,Y_.s+this.hiz*dt);let i=this.yi=Math.min(this.yi,Y_.U.length-2);if(Y_.U[i]>Y_.s)i=0;while(i<Y_.U.length-2&&Y_.U[i+1]<Y_.s)i++;this.yi=i;const a=Y_.C[i],b=Y_.C[i+1],k=(Y_.s-Y_.U[i])/Math.max(1e-5,Y_.U[i+1]-Y_.U[i]);this.x=a[0]+(b[0]-a[0])*k;this.z=a[1]+(b[1]-a[1])*k;
    const kal=Y_.l-Y_.s;let hy=Math.atan2(b[0]-a[0],b[1]-a[1]);if(Y_.son!=null&&kal<.5)hy=Y_.son;this.hedefYon=hy;if(kal<.012){if(Y_.son!=null)this.hedefYon=Y_.son;this.yol=null;this.vardi=true;}}
   if(this.hedefYon!=null){const d=aci(this.yon,this.hedefYon),h=sik(d*(this.hiz>.3?5.5:3.2),-3.4,3.4);this.donH=yak(this.donH,h,9,dt);this.yon+=this.donH*dt;}
   const gy=this.yer?this.yer(this.x,this.z):0;this.y=yak(this.y,gy,11,dt);if(Math.abs(this.y-gy)>.6)this.y=gy;}
  don_(yon){this.hedefYon=yon;return this;}
  donBak(x,z){this.hedefYon=Math.atan2(x-this.x,z-this.z);return this;}
  ornek(c,t,w,ilk){const K=H.kemik,f=c.d?((t/c.sn)%1+1)%1*(c.n-1):sik(t/c.sn)*(c.n-1),i=Math.min(c.n-2,Math.floor(f)),z=f-i,B=this.K,n=K.length;
   for(let k=0;k<n;k++){const a=(i*n+k)*4,b=a+n*4,Q=c.q;q1.set(Q[a],Q[a+1],Q[a+2],Q[a+3]);q2.set(Q[b],Q[b+1],Q[b+2],Q[b+3]);q1.normalize().slerp(q2.normalize(),z);const o=B[K[k]];if(ilk)o.quaternion.copy(q1);else o.quaternion.slerp(q1,w);}
   const a=i*3,p=c.p;v1.set(p[a]+(p[a+3]-p[a])*z,p[a+1]+(p[a+4]-p[a+1])*z,p[a+2]+(p[a+5]-p[a+2])*z).multiplyScalar(this.kO/12000);if(ilk)this.pel.copy(v1);else this.pel.lerp(v1,w);}
  guncelle(dt,gemi){const B=this.K,k=this.kok;dt=Math.min(dt,.1);this.t+=dt;const t=this.t,s=this.tohum;this.yuru(dt);
   const yw=ss(.10,.62,this.hiz);this.yurW=yak(this.yurW,yw,yw>this.yurW?9:7,dt);const cy=H.k[this.yur],cd=H.k[this.dur];
   /* temel poz: duruş ↔ yürüyüş; adım evresi kat edilen yola bağlı */
   const adim=cy.hiz*cy.sn*this.kO;this.faz=(this.faz+Math.max(this.hiz,this.yurW>.02?.22:0)*dt/adim)%1;this.ornek(cd,0,1,true);if(this.yurW>.003)this.ornek(cy,this.faz*cy.sn,this.yurW);
   if(this.klip){this.kt+=dt*this.kh;if(this.kt>=this.kson-.35)this.kws=0;this.kw=yak(this.kw,this.kws,5,dt);if(this.kw>.003)this.ornek(this.klip,this.kt,this.kw);else if(!this.kws)this.klip=null;}
   k.position.set(this.x,this.y,this.z);k.rotation.y=this.yon;
   for(const [a,b,h] of [['otur','oturH',2.0],['egil','egilH',3],['comel','comelH',3.4],['don','donHed',2.6]])this[a]=yak(this[a],this[b]||0,h,dt);
   const du=1-this.yurW,ot=ss(0,1,this.otur),kalk=Math.sin(ot*Math.PI);
   /* kalça: ağırlık değişimi, nefes, çömelme, oturma */
   const ag=dalga(t*.9,s*3)*du*(1-ot),nf=Math.sin(t*1.55+s)*.5+.5,pz=this.pel;pz.x+=ag*.032;pz.z+=(-.004+nf*.003)*this.kO-Math.abs(ag)*.007-this.comel*.30-this.yas*.03;
   if(ot>.001){pz.z=pz.z*(1-ot)+(this.oturY+.105)*ot;pz.y+=.0*ot;}
   B.pelvis.position.set(pz.x,pz.y,pz.z);k.updateMatrixWorld(true);
   const yr=v7.set(Math.cos(this.yon),0,-Math.sin(this.yon)),sag=this._sag||(this._sag=new T.Vector3()),on=this._on||(this._on=new T.Vector3()),ust=this._ust||(this._ust=new T.Vector3());
   k.getWorldQuaternion(q1);sag.set(-1,0,0).applyQuaternion(q1);on.set(0,0,1).applyQuaternion(q1);ust.set(0,1,0).applyQuaternion(q1);void yr;
   /* yalpaya karşı denge: gövde dünyaya göre dik kalmak ister */
   if(gemi){const rx=Math.asin(sik(ust.dot(v1.copy(on).setY(0).normalize()),-1,1)),rz=Math.asin(sik(ust.dot(v2.copy(sag).setY(0).normalize()),-1,1));const f=9,z=.42;this.salV.x+=((rx-this.sal.x)*f-this.salV.x*2*z*3)*dt;this.salV.y+=((rz-this.sal.y)*f-this.salV.y*2*z*3)*dt;this.sal.x+=this.salV.x*dt;this.sal.y+=this.salV.y*dt;}
   else{this.sal.x*=1-3*dt;this.sal.y*=1-3*dt;}
   ekle(B.pelvis,on,ag*.045+this.sal.y*.35);const eg=this.egil*.9+kalk*.55+this.yas*.10+this.comel*.35+ot*.05-this.sal.x*.8;
   if(ot>.3)ekle(B.pelvis,sag,(ot-.3)*.10);
   /* gövde: eğilme + nefes + ağırlığın tersine omuz + dönüş */
   ekle(B.spine_01,sag,-eg*.45);ekle(B.spine_02,sag,-eg*.35-nf*.012);ekle(B.spine_03,sag,-eg*.25-nf*.016-this.yas*.10);
   ekle(B.spine_02,on,-ag*.06+this.sal.y*.5);ekle(B.spine_02,ust,this.don*.35);ekle(B.spine_03,ust,this.don*.45+dalga(t*.7,s+9)*.05*du);
   ekle(B.neck_01,sag,eg*.40+this.yas*.05);ekle(B.head,sag,eg*.35+this.yas*.08+dalga(t*1.1,s+4)*.035);
   this.bakis(dt,sag,ust);this.bacaklar(dt,ot);this.kollar(dt);this.yuzu(dt);}
  bakis(dt,sag,ust){const b=this.bak,B=this.K;let hy=dalga(this.t*.55,this.tohum+2)*.22,hp=dalga(this.t*.7,this.tohum+6)*.06;const h=b.fn&&b.fn(this);if(h){v1.setFromMatrixPosition(B.head.matrixWorld);v1.y+=.07;(h.isOyuncu?h.basYeri(v2):v2.copy(h.isVector3?h:v2.set(h[0],h[1],h[2]))).sub(v1);if(h.isOyuncu)v2.y+=.05;
    const yatay=Math.atan2(v2.x,v2.z);this.kok.getWorldQuaternion(q1);v3.set(0,0,1).applyQuaternion(q1);const y=aci(Math.atan2(v3.x,v3.z)+this.don*.8,yatay),p=Math.atan2(v2.y,Math.hypot(v2.x,v2.z));hy=sik(y,-1.25,1.25)*(Math.abs(y)>2.3?.35:1)+hy*.12;hp=sik(p,-.6,.55)+hp*.3;}
   b.vy=(b.vy||0);const hz=b.hiz;b.vy+=((hy-b.yaw)*hz*hz-b.vy*2*hz)*dt;b.yaw+=b.vy*dt;b.vp=(b.vp||0)+((hp-b.pitch)*hz*hz-(b.vp||0)*2*hz)*dt;b.pitch+=b.vp*dt;
   ekle(B.spine_03,ust,b.yaw*.16);ekle(B.neck_01,ust,b.yaw*.32);ekle(B.head,ust,b.yaw*.52);sag=v6.copy(sag).applyAxisAngle(ust,b.yaw);ekle(B.neck_01,sag,b.pitch*.35);ekle(B.head,sag,b.pitch*.6);}
  /* ayaklar: yürürken klip + zemin; dururken yere kilitli, kalça uzaklaşınca gerçek adım atar */
  bacaklar(dt,ot){const B=this.K,par=this.kok.parent,kil=1-ss(.02,.35,this.yurW),oS=ot>.02||this.oturH>0;
   for(const y of ['l','r']){const A=this.ayak[y],F=B['foot_'+y],yn=y==='l'?1:-1;v1.setFromMatrixPosition(F.matrixWorld);
    /* doğal durak: oturunca dizin önü, ayakta kalça altı (üst grup uzayı) */
    const gen=(.118+(this.tohum*7%1)*.025)*this.kO,dz=oS?.40*ot+.02:(y==='l'?.035:-.05)*(this.tohum%2>1?1:-1),cs=Math.cos(this.yon),sn=Math.sin(this.yon),hx=this.x+(yn*gen)*cs+dz*sn,hz=this.z-(yn*gen)*sn+dz*cs;
    v2.copy(v1);if(par)par.worldToLocal(v2);const ky=v2.y-this.y;const gz=this.yer?this.yer(v2.x,v2.z):0;
    if(kil<.02||!A.kur){if(!A.kur&&kil>.9){A.p.set(hx,0,hz);A.yon=this.yon;}else{A.p.set(v2.x,0,v2.z);A.yon=this.yon;}A.t=1;A.kur=1;}
    const u=Math.hypot(hx-A.p.x,hz-A.p.z),dy=Math.abs(aci(A.yon,this.yon)),digeri=this.ayak[y==='l'?'r':'l'];
    if(A.t>=1&&digeri.t>=1&&kil>.5&&(u>.11||dy>.42)){A.a.copy(A.p);A.ya=A.yon;A.t=0;}
    if(A.t<1){A.t=Math.min(1,A.t+dt/.36);const e=ss(0,1,A.t);A.p.set(A.a.x+(hx-A.a.x)*e,0,A.a.z+(hz-A.a.z)*e);A.yon=A.ya+aci(A.ya,this.yon)*e;}
    const kalk=A.t<1?Math.sin(A.t*Math.PI)*.075:0,px=v2.x+(A.p.x-v2.x)*kil,pz=v2.z+(A.p.z-v2.z)*kil,taban=.092*this.kO,yerY=this.yer?this.yer(px,pz):0;
    /* yürürken klipteki yükseklik (gerçek zemin farkıyla), dururken taban */
    const yy=Math.max(yerY+taban*.98,yerY+taban+kalk+(ky-taban)*(1-kil)*(ky>taban?1:.0));void gz;v3.set(px,yy,pz);if(par)par.localToWorld(v3);A.h.copy(v3);
    F.getWorldQuaternion(q1);A.q=(A.q||new T.Quaternion()).copy(q1);
    if(this.oturH&&ot>.4)v4.copy(this._on).addScaledVector(this._ust,.5);else v4.copy(this._on).multiplyScalar(1).addScaledVector(this._sag,-yn*.16);
    ik(B['thigh_'+y],B['calf_'+y],F,A.h,(this._kt||(this._kt=new T.Vector3())).copy(v4).normalize(),1);
    /* taban düz bassın: dururken üst grubun zeminine paralel, yürürken klipteki bilek */
    if(kil>.01){this.kok.getWorldQuaternion(q2);q3.setFromAxisAngle(Y,aci(this.yon,A.yon)+yn*.17);q2.multiply(q3).multiply(this.tabanQ(y));q1.copy(A.q).slerp(q2,kil);dunyaYaz(F,q1);}else dunyaYaz(F,A.q);F.updateWorldMatrix(false,true);}}
  tabanQ(y){const c=this._tq||(this._tq={});if(c[y])return c[y];const zin=[];let b=this.K['foot_'+y];while(b&&b!==this.kok){zin.push(b);b=b.parent;}const q=new T.Quaternion();for(const n of zin.reverse())q.multiply(this.dinlen[n.name]||n.quaternion);return c[y]=q;}
  kollar(dt){const B=this.K;for(const y of ['l','r']){const E=this.el[y],yn=y==='l'?1:-1;E.w=yak(E.w,E.hw,E.hizi,dt);if(E.hw&&E.w>.985)E.w=1;
    if(E.fn&&E.w>.002){E.fn(this,E.hedef);const O=E.o||{};
     v5.set(.55*yn,-.8,-.45);if(O.k)v5.fromArray(O.k);this.kok.getWorldQuaternion(q1);v5.applyQuaternion(q1).normalize();E.kut.copy(v5);
     /* hedef avuç içidir: bilek = hedef − el çerçevesi */
     const w=ss(0,1,E.w),Hb=B['hand_'+y];let dw=O.f||O.n?1:0;Hb.getWorldQuaternion(q2);if(dw){(typeof O.f==='function'?O.f(this,v1):v1.fromArray(O.f||[0,1,0]));if(O.yerel!==false&&typeof O.f!=='function')v1.applyQuaternion(q1);(typeof O.n==='function'?O.n(this,v2):v2.fromArray(O.n||[0,-1,0]));if(O.yerel!==false&&typeof O.n!=='function')v2.applyQuaternion(q1);v1.normalize();v2.addScaledVector(v1,-v2.dot(v1)).normalize();
       v3.crossVectors(v1,v2);v4.crossVectors(v3,v1);m1.makeBasis(v3,v1,v4);q3.setFromRotationMatrix(m1).multiply(E.cer);q2.slerp(q3,1);E.hq=(E.hq||new T.Quaternion()).copy(q3);}
     E.pos.copy(E.av).applyQuaternion(q2).negate().add(E.hedef);if(!E.son)E.son=new T.Vector3();
     ik(B['upperarm_'+y],B['lowerarm_'+y],Hb,E.pos,E.kut,w);if(dw){Hb.getWorldQuaternion(q2);q2.slerp(E.hq,w);dunyaYaz(Hb,q2);Hb.updateWorldMatrix(false,true);}}
    else if(!E.hw&&E.w<.002)E.fn=null;
    E.sik=yak(E.sik,E.sikH+(E.sikH<.4?dalga(this.t*.5,this.tohum+yn)*.05:0),7,dt);const g=E.sik;for(const p of E.par){q1.setFromAxisAngle(p.ek,p.k*(p.p==='index'?g*.96:p.p==='pinky'?Math.min(1,g*1.08):g));p.b.quaternion.copy(p.r).multiply(q1);}}
   B.spine_03.updateWorldMatrix(false,true);}
  yuzu(dt){const Q=this.yuz,I=this.mesh.morphTargetInfluences,d=this.md;if(!I)return;Q.agiz=yak(Q.agiz,this.konus,this.konus>Q.agiz?22:15,dt);Q.kas=yak(Q.kas,Q.kasH+(this.konus>.1?dalga(this.t*3,this.tohum)*.25:0),4,dt);Q.gulus=yak(Q.gulus,Q.gulusH,2.6,dt);
   Q.kirp-=dt;if(Q.kirp<-.17)Q.kirp=1.6+((Math.sin(this.t*12.9+this.tohum)*43758.5)%1+1)%1*3.6;Q.goz=Q.kirp<0?Math.sin(sik(-Q.kirp/.17)*Math.PI):0;
   if(d.agiz!=null)I[d.agiz]=sik(Q.agiz);if(d.goz!=null)I[d.goz]=Math.min(1,Q.goz*1.05+(this.uyku||0));if(d.kas!=null)I[d.kas]=sik(Q.kas,-.4,1);if(d.gulus!=null)I[d.gulus]=sik(Q.gulus);}
  at(){if(this.kok.parent)this.kok.parent.remove(this.kok);this.mesh.skeleton.dispose&&this.mesh.skeleton.dispose();}
 }
 Oyuncu.prototype.isOyuncu=true;
 async function kur(ad,o){await hareket();return new Oyuncu(ad,await yukle(ad),o);}
 return{kur,yukle,hareket,Oyuncu,ik,ss,yak,sik,aci,dalga,H};
})();
