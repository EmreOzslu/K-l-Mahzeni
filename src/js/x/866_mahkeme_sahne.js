/* 866 · Kemik Mahkemesi'nin sahnesi (kuralları: 865)
   Kürsü, kaburga kemeri, jüri sıraları ve omurgadan terazi tek kemik ağıdır; yerden sırayla, kemik kemik çıkar ve hükümden sonra geri çöker.
   Jüri kafatasları: her iki ölüye bir tane (en çok 36), gözleri söz sırasında yanar. Yargıç ve tanıklar oyunun kendi düşman gövdeleridir, yüzeyleri küle dönmüş ruh:
   bel altı dağılır, gövdede onu öldüren öğenin damarı kalır. Terazi her tanıkta suç kefesine eğilir.
   Çizim: yapı 1, kafatasları 1, terazi 3, tokmak 1, gövde başına 1-2. Yeni ışık yok (fener, gölgelendiricide oyuncunun yerinden hesaplanır). Pencere açıkken oyun durur, sahne kendi saatiyle yaşar. */
const SAH866=(()=>{
 const S={J:null,g:null,L:[],k:0,c:-1,t:0,hl:-1,ta:0,tb:0,vu:9,raf:0,son:0,kuy:[],G:null,hv:null},PI=Math.PI,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>{x=cl(x,0,1);return x*x*(3-2*x);};
 const ELR={phys:[.86,.80,.66],fire:[1.6,.46,.08],cold:[.30,.95,1.35],light:[1.15,.95,1.55]};
 /* ---- gölgelendirici: kemik (gh=0) ve ruh (gh=1) aynı kaynaktan ---- */
 const U={t:{value:0},lp:{value:new THREE.Vector3()}};
 function mat(gh,o){const u={t866:U.t,lp:U.lp,k:{value:0},c:{value:0},hl:{value:0},el:{value:new THREE.Vector3(...ELR.phys)},y0:{value:0},boy:{value:2},ju:{value:0}};
  const m=new THREE.ShaderMaterial(Object.assign({uniforms:u,defines:gh?{RUH:1}:{},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
varying vec3 vP,vN,vE;varying vec4 vK;uniform float k,c,t866;
#ifndef RUH
attribute float dl,isi;attribute vec3 color;
#else
attribute vec4 color;attribute float aG;
#endif
void main(){
#include <beginnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <skinning_vertex>
#ifdef USE_INSTANCING
 float ds=instanceMatrix[3][0]*.37+instanceMatrix[3][2]*.71;ds=fract(sin(ds*91.7)*4375.5);vec4 w=instanceMatrix*vec4(transformed,1.);vec3 n=mat3(instanceMatrix)*objectNormal;
#else
 vec4 w=vec4(transformed,1.);vec3 n=objectNormal;
 #ifndef RUH
 float ds=dl;
 #else
 float ds=0.;
 #endif
#endif
#ifndef RUH
 float a=clamp(k*1.9-ds*.9,0.,1.);a=a*a*(3.-2.*a);float b=1.+.10*sin(a*9.4)*(1.-a);w.y-=(1.-a*b)*3.1;
 float d=clamp(c*2.-ds,0.,1.);w.y-=d*d*3.2;w.x+=sin(ds*40.)*d*.35;w.z+=cos(ds*57.)*d*.25;
 vK=vec4(color,isi+ds*.0001);
#else
 float lu=dot(color.rgb,vec3(.333));vK=vec4(vec3(lu>0.?clamp(.42+lu*1.7,.35,1.35):1.),aG);
#endif
 w=modelMatrix*w;vP=w.xyz;vN=normalize(mat3(modelMatrix)*n);vE=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:`
varying vec3 vP,vN,vE;varying vec4 vK;uniform vec3 lp,el;uniform float k,c,t866,hl,y0,boy,ju;
float h1(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 n=vec4(0.,57.,113.,170.)+dot(i,vec3(1.,57.,113.));vec4 a=fract(sin(n)*43758.5453),b=fract(sin(n+1.)*43758.5453);vec4 x=mix(a,b,f.x);vec2 y=mix(x.xz,x.yw,f.y);return mix(y.x,y.y,f.z);}
void main(){vec3 N=normalize(vN),E=normalize(vE);if(!gl_FrontFacing)N=-N;vec3 L=lp-vP;float d=length(L);L/=d;
 float lam=max(0.,dot(N,L)*.85+.15)/(1.+.045*d*d),ust=.5+.5*N.y,fr=pow(1.-max(0.,dot(N,E)),3.);float n=h1(vP*9.),n2=h1(vP*31.);vec3 r;
#ifdef RUH
 float hy=(vP.y-y0)/boy,g=h1(vP*6.5+vec3(0.,-t866*.5,0.)),a=k*1.7-hy*.9-g*.45,b=1.25-c*2.-hy*.4+g*.5,q=min(a,b);/* bel altı: kül */float et=hy*2.6+g*1.5-.75;q=min(q,et);if(q<0.)discard;
 float ke=1.-smoothstep(0.,.16,q),da=(1.-smoothstep(0.,.05,abs(h1(vP*4.2+7.)-.5)))*smoothstep(.35,.7,h1(vP*2.1));
 vec3 ba=mix(vec3(.13,.145,.15),vec3(.44,.46,.44),n*.6+n2*.4);
 r=ba*(vec3(.16,.21,.23)*ust+vec3(1.1,.80,.50)*lam*1.5);r+=vec3(.16,.34,.35)*fr*(1.1+1.7*hl)+el*(da*(.30+.65*hl)*(.8+.2*sin(t866*3.+vP.y*4.))+ke*.55);r=r*vK.r*(.85+.45*hl)+el*max(vK.a,0.)*(1.1+hl);
#else
 float no=smoothstep(.0,1.,vP.y*.55+.35);float ki=smoothstep(.38,.72,h1(vP*2.6+3.)),ca=1.-.55*(1.-smoothstep(.0,.055,abs(h1(vP*5.5)-.5)));vec3 ba=vK.rgb*(.50+.70*n)*(.80+.34*n2)*mix(.30,1.,no)*mix(vec3(1.),vec3(.60,.54,.47),ki)*ca;/* kir, çatlak */
 r=ba*(vec3(.15,.17,.19)*ust+vec3(1.25,.88,.52)*lam*1.55)+vec3(.09,.16,.17)*fr*.55;
 float gz=floor(vK.a+.5)>.5?1.:0.;if(gz>.5){float p=.5+.5*sin(t866*2.2+fract(vK.a*9999.)*6.28);r=mix(vec3(.012,.010,.009),mix(vec3(.35,.75,.72),vec3(1.7,.62,.16),ju),(.18+.82*hl)*(.55+.45*p)*k);}
 if(c>0.&&h1(vP*7.)<c*1.3-.35)discard;
#endif
 gl_FragColor=vec4(r,1.);
#include <encodings_fragment>
}`},o||{}));m.toneMapped=false;return m;}
 /* ---- kemik ağı kurucusu ---- */
 const M4=THREE.Matrix4,mt=(x,y,z,rx,ry,rz,sx,sy,sz)=>new M4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx||0,ry||0,rz||0)),new THREE.Vector3(sx==null?1:sx,sy==null?(sx==null?1:sx):sy,sz==null?(sx==null?1:sx):sz));
 class Ag{constructor(){this.p=[];this.n=[];this.c=[];this.d=[];this.s=[];this.i=[];}
  ek(g,m,col,dl){const b=this.p.length/3,P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,I=g.attributes.isi,v=new THREE.Vector3(),nm=new THREE.Matrix3().getNormalMatrix(m);
   for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);this.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.n.push(v.x,v.y,v.z);const k=C?[C.getX(i),C.getY(i),C.getZ(i)]:[1,1,1];this.c.push(k[0]*col[0],k[1]*col[1],k[2]*col[2]);this.d.push(dl||0);this.s.push(I?I.getX(i):0);}
   if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(b+g.index.getX(i));else for(let i=0;i<P.count;i++)this.i.push(b+i);return this;}
  geo(){const g=new THREE.BufferGeometry(),f=(a,n)=>new THREE.Float32BufferAttribute(a,n);g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('dl',f(this.d,1));g.setAttribute('isi',f(this.s,1));g.setIndex(this.i);return g;}}
 const KE=[.60,.51,.375],KO=[.40,.325,.225],SI=[.235,.19,.14];
 /* boru: noktalar boyunca, kalınlık t'ye bağlı */
 function boru(P,r,n,s){const cv=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),g=new THREE.TubeGeometry(cv,s,1,n,false),A=g.attributes.position,c=new THREE.Vector3(),v=new THREE.Vector3();for(let j=0;j<=s;j++){cv.getPointAt(j/s,c);const q=r(j/s);for(let i=0;i<=n;i++){const k=j*(n+1)+i;v.fromBufferAttribute(A,k).sub(c).multiplyScalar(q).add(c);A.setXYZ(k,v.x,v.y,v.z);}}g.computeVertexNormals();return g;}
 const uyluk=()=>{const P=[],N=MOBILE?8:12;for(let i=0;i<=N;i++){const t=i/N,u=Math.abs(t-.5)*2;P.push(new THREE.Vector2(i===0||i===N?0:.054+.036*Math.pow(u,6)+(u>.84?.008:0),t-.5));}return new THREE.LatheGeometry(P,MOBILE?5:7);};
 function kafatasi(){const g=new THREE.SphereGeometry(1,MOBILE?14:20,MOBILE?11:15),A=g.attributes.position,C=[],I=[],v=new THREE.Vector3(),ga=(x,y,a,b,w)=>Math.exp(-((x-a)*(x-a)+(y-b)*(y-b))/(w*w));
  for(let i=0;i<A.count;i++){v.fromBufferAttribute(A,i).normalize();const f=v.z>0?1:0,x=v.x,y=v.y;let r=1,s=1,gz=0;const go=f*Math.max(ga(x,y,-.36,-.06,.21),ga(x,y,.36,-.06,.21)),bu=f*ga(x,y,0,-.40,.13);r-=go*.34+bu*.20;s=1-.93*sm((go-.30)*2.4)-.8*sm((bu-.35)*2);if(go>.62)gz=1;
   r+=f*.07*(ga(x,y,-.62,-.32,.2)+ga(x,y,.62,-.32,.2))+f*.05*ga(x,y,0,.16,.4);let X=x*r,Y=y*r,Q=v.z*r;const a=sm((-y-.18)/.5);X*=1-.34*a;Q*=v.z>0?1-.06*a:1-.55*a;Q-=v.z<0?.18*(1-a)*-v.z:0;if(y<-.78){Y=-.92-.10*(-y-.78);}
   if(f&&y<-.52&&y>-.86&&Math.abs(x)<.42)s*=.62+.5*Math.abs(Math.sin(x*26));A.setXYZ(i,X*.82,Y*.92,Q*.94);C.push(s,s*.985,s*.95);I.push(gz);}
  g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('isi',new THREE.Float32BufferAttribute(I,1));g.computeVertexNormals();return g;}
 function geo(){if(S.G)return S.G;const rn=(()=>{let s=9176;return()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296;};})(),R=(a,b)=>a+(b-a)*rn(),U1=uyluk(),KF=kafatasi(),Y=new Ag(),kut=RG.box,top=new THREE.SphereGeometry(1,8,6);
  /* kürsü: istifli uyluk kemikleri, üstünde kapak, önünde üç kafatası */
  for(let j=0;j<7;j++)for(let i=0;i<9;i++){const x=(i-4)*.245+(j%2?.07:-.05);Y.ek(U1,mt(x,.10+j*.17,-2.35+R(-.03,.03),PI/2,0,R(-.05,.05),1,.62,1),rn()<.3?KO:KE,.18+j*.05+R(0,.06));}
  for(const e of[-1,1])for(let j=0;j<3;j++)Y.ek(U1,mt(e*1.18,.42+j*.02,-2.18-.24*j,0,0,e*.04,1.5,1.06,1.5),KO,.25+j*.05);
  for(let i=0;i<4;i++)Y.ek(U1,mt(0,1.30,-2.12-.17*i,0,0,PI/2,1.25,2.75,1.25),i?KO:KE,.55+i*.03);
  for(const[x,s]of[[-.62,.17],[0,.22],[.62,.17]])Y.ek(KF,mt(x,.74,-1.98,.06,0,0,s),KE,.5);
  /* jüri sıraları: iki kanat, üç basamak */
  for(const e of[-1,1])for(let j=0;j<3;j++)for(let i=0;i<3;i++)Y.ek(U1,mt(e*(1.95+i*.72),.10+j*.27,-2.22-j*.40+i*.20,0,e*.27,PI/2,1.5,.80,1.5),i%2?KO:KE,.30+j*.1+i*.04);
  for(const e of[-1,1])for(let j=1;j<3;j++)for(let i=0;i<4;i++)Y.ek(U1,mt(e*(1.68+i*.66),.12*j,-2.24-j*.40+i*.19,0,0,R(-.1,.1),1.2,.26*j+.04,1.2),SI,.28+j*.08);
  /* kaburga kemeri: devin göğsü, kürsünün arkasından öne kapanır */
  for(const e of[-1,1])for(let i=0;i<4;i++){const b=1.35+i*.68,h=3.25-i*.42;Y.ek(boru([[e*b,-.3,-3.25+i*.12],[e*(b+.42),h*.45,-3.35+i*.16],[e*(b+.22),h*.86,-3.0+i*.24],[e*(b-.55),h,-2.35+i*.30]],t=>.125*(1-.78*t*t)*(1+.25*Math.sin(t*PI)),MOBILE?6:7,MOBILE?9:12),mt(0,0,0),i%2?KO:KE,.05+i*.13);}
  /* terazi direği: omurga */
  for(let i=0;i<10;i++){const y=.12+i*.155,q=1.25-i*.05;Y.ek(top,mt(0,y,-1.15,0,0,0,.085*q,.062,.085*q),KE,.42+i*.03);for(const e of[-1,1])Y.ek(top,mt(e*.12*q,y+.02,-1.18,0,0,e*.5,.085,.026,.030),KO,.42+i*.03);Y.ek(top,mt(0,y-.01,-1.27,.5,0,0,.026,.030,.085),KO,.42+i*.03);}
  for(let i=0;i<5;i++){const a=i/5*6.283;Y.ek(U1,mt(Math.sin(a)*.24,.05,-1.15+Math.cos(a)*.24,PI/2,0,-a,.8,.42,.8),SI,.4);}
  /* sanık halkası: parmak kemikleri ve dişler */
  for(let i=0;i<26;i++){const a=i/26*6.283,r=.92;Y.ek(U1,mt(Math.sin(a)*r,.03,1.35+Math.cos(a)*r,PI/2,0,-a+PI/2+R(-.12,.12),.55,.21,.55),i%3?KE:KO,.02+.3*(i/26));if(i%2)Y.ek(RG.cone,mt(Math.sin(a)*(r+.17),.05,1.35+Math.cos(a)*(r+.17),R(-.3,.3),0,R(-.3,.3),.03,.11,.03),KE,.1+.3*(i/26));}
  /* yere saçılmış kırıntı */
  for(let i=0;i<30;i++){const a=R(0,6.28),r=R(1.4,3.6);Y.ek(U1,mt(Math.sin(a)*r*.95,.025,-.9+Math.cos(a)*r*.7,PI/2,0,R(0,6),.55,R(.12,.34),.55),rn()<.5?SI:KO,R(.1,.7));}
  /* kol ve kefeler */
  const K=new Ag();K.ek(U1,mt(0,0,0,0,0,PI/2,1.15,1.75,1.15),KE,.7);K.ek(KF,mt(0,.10,.02,.05,0,0,.13),KE,.7);
  const Q=new Ag();for(let i=0;i<3;i++){const a=i/3*6.283+.5;Q.ek(boru([[0,0,0],[Math.sin(a)*.10,-.25,Math.cos(a)*.10],[Math.sin(a)*.23,-.52,Math.cos(a)*.23]],()=>.011,4,4),mt(0,0,0),SI,.75);}
  {const c=new THREE.SphereGeometry(.27,14,5,0,6.283,PI*.56,PI*.44);Q.ek(c,mt(0,-.44,0,0,0,0,1,.75,1),KE,.75);const c2=c.clone();{const ix=c2.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t;}c2.computeVertexNormals();}Q.ek(c2,mt(0,-.435,0,0,0,0,.97,.72,.97),KO,.75);}
  /* tokmak: uyluk sap, kafatası baş */
  const TK=new Ag();TK.ek(U1,mt(0,.26,0,0,0,0,.85,.56,.85),KO,.8);TK.ek(KF,mt(0,.55,0,0,0,PI/2,.15,.19,.15),KE,.8);
  const kf=new Ag();kf.ek(KF,mt(0,0,0),KE,0);
  return S.G={yapi:Y.geo(),kol:K.geo(),kefe:Q.geo(),tok:TK.geo(),kafa:kf.geo()};}
 /* ---- yer: oyuncunun hemen kuzeyi, iki ölçekten sığanı; kaburgalar ve arka sıra duvara girebilir ---- */
 /* katın kendi eşyası (şölen masası, sunak, anıt): merkezi yakında ve boyu diz üstü olan her şey */
 const BX=new THREE.Box3();function esya(z){const L=[];for(const o of z.group.children){if(o.isInstancedMesh||!o.visible||o.userData.vm14||Math.abs(o.position.x-P.x)>13||Math.abs(o.position.z-P.z)>13||z.enemies.some(e=>e.rig&&e.rig.root===o))continue;try{BX.setFromObject(o);}catch(e){continue;}const w=BX.max.x-BX.min.x,d=BX.max.z-BX.min.z;if(!(BX.max.y>.3)||BX.min.y>2.6||w>9||d>9||w*d<.02)continue;L.push([BX.min.x,BX.max.x,BX.min.z,BX.max.z]);}return L;}
 function yer(z){const ES=esya(z),cx=Math.floor(P.x),cy=Math.floor(P.z),dolu=[],d7=z.ds767&&z.ds767.o,K7=d7&&d7.kalp,K7r=K7?(d7.kr||2.4)+5.5:0;/* katın anıtına yanaşmaz */for(const b of z.brk||[])if(!b.dead)dolu.push([b.x,b.z,b.br?.2:.45]);for(const i of z.inter||[])if(!i.used&&!i.hidden)dolu.push([i.x,i.z,.9]);
  for(const o of[1,.86]){const w=2.9*o,k=2.85*o,g=2.25*o;let en=null,ep=99;for(let v=-8;v<=5;v++)for(let u=-6;u<=6;u++){const x=cx+u+.5,y=cy+v+.5,p=Math.hypot(x-P.x,y+1.9-P.z);if(p>=ep||p>7||K7&&Math.hypot(x-K7[0],y-K7[1])<K7r)continue;let ok=1;for(let j=Math.floor(y-k);j<=Math.floor(y+g)&&ok;j++)for(let i=Math.floor(x-w);i<=Math.floor(x+w);i++)if(cellAt(z,i,j)!==0){ok=0;break;}
    if(!ok)continue;const h=gY10(x,y)||0;for(const[a,b]of[[-w,0],[w,0],[0,-k],[0,g]])if(Math.abs((gY10(x+a,y+b)||0)-h)>.14){ok=0;break;}if(!ok)continue;for(const q of dolu)if(Math.abs(q[0]-x)<w+q[2]*.3&&q[1]>y-k-q[2]*.3&&q[1]<y+g){ok=0;break;}if(ok)for(const q of ES)if(q[1]>x-w&&q[0]<x+w&&q[3]>y-k&&q[2]<y+g){ok=0;break;}if(!ok||!losClear(P.x,P.z,x,y+1.3))continue;ep=p;en={x,y,o};}
   if(en)return en;}
  return null;}
 /* ---- ruh gövdesi: oyunun kendi düşmanı, sayımdan hemen çıkar ---- */
 function beden(t,x,z,sc,el,yon){let e=null;const Lz=Z.lights&&Z.lights.length;try{e=spawnEnemy(Z,t,x,z,0,{summon:1,xpm:0});}catch(q){console.warn('866',q);}if(!e)return null;
  if(typeof FPS17!=='undefined'&&FPS17.rigs){const q=FPS17.rigs.indexOf(e.rig);if(q>=0)FPS17.rigs.splice(q,1);}const i=Z.enemies.indexOf(e);if(i>=0)Z.enemies.splice(i,1);e.dead=9;const r=e.rig,m=mat(1);if(Lz!=null&&Z.lights.length>Lz)Z.lights.length=Lz;
  if(r.root.parent)r.root.parent.remove(r.root);const at=[];r.root.traverse(q=>{if(q.isSprite||q.isLine||q.isPoints||q.isLight){at.push(q);return;}if(!q.isMesh)return;const mm=Array.isArray(q.material)?q.material[0]:q.material;if(q===e.bar||mm===blobMat||q.userData.ol&&!q.userData.sk17&&!q.userData.p760||q.userData.ol17||mm.side===THREE.BackSide||q.geometry===FXG.ring||q.geometry===FXG.plane||mm.transparent&&mm.depthWrite===false||mm.visible===false){at.push(q);return;}q.material=m;q.userData.dyn17=q.userData.own=1;q.castShadow=q.receiveShadow=false;q.frustumCulled=false;});
  for(const q of at)if(q.parent)q.parent.remove(q);const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yon;g.scale.setScalar(sc);r.root.position.set(0,0,0);r.yaw.rotation.y=0;g.add(r.root);r.root.userData.keep12=1;
  m.uniforms.el.value.set(...(ELR[el]||ELR.phys));let bo=1.9;try{const b=new THREE.Box3().setFromObject(r.root);bo=cl(b.max.y-b.min.y,.7,3.2);}catch(q){}
  return{e,r,m,g,x,z,bo,k:0,c:0,f:Math.random()*9,an:0};}
 const YER=[[-2.55,-.55,.95],[2.55,-.55,-.95],[-2.35,1.15,1.75]];
 function kur(J){sil();const G=geo(),o=J.ol,h=gY10(J.x,J.zz)||0,g=S.g=new THREE.Group();S.J=J;S.h=h;S.k=0;S.c=-1;S.hl=-1;S.ta=S.tb=0;S.vu=9;S.L=[];S.ag=0;S.t0=0;g.position.set(J.x,h,J.zz);g.scale.setScalar(o);
  const mk=S.m=mat(0),ek=(ge,x,y,z)=>{const q=new THREE.Mesh(ge,mk);q.position.set(x||0,y||0,z||0);q.frustumCulled=false;g.add(q);return q;};
  ek(G.yapi);S.kol=ek(G.kol,0,1.72,-1.12);S.ke=[ek(G.kefe),ek(G.kefe)];S.tok=ek(G.tok,.72,1.36,-2.0);
  /* jüri: iki ölüye bir kafatası */
  const n=Math.min(LOW?24:36,Math.max(12,Math.round(J.n/2))),I=S.ju=new THREE.InstancedMesh(G.kafa,mat(0),n);I.material.uniforms.hl.value=.15;I.frustumCulled=false;const D=new THREE.Object3D();let i=0;
  for(let q=0;i<n&&q<36;q++){const e=q%2?1:-1,j=Math.floor(q/2)%3,s=Math.floor(q/6),v=s,x=e*(1.72+v*.38+(j%2)*.17),z=-2.22-j*.40+(v*.38-.1)*.30;D.position.set(x,.33+j*.27+.03*Math.sin(q*7),z);D.rotation.set(.16+.10*Math.sin(q*3),Math.atan2(-x,1.6-z)*.9+.22*Math.sin(q*5),.10*Math.sin(q*11));D.scale.setScalar(.195+.026*Math.sin(q*13));D.updateMatrix();I.setMatrixAt(i++,D.matrix);}
  I.count=i;g.add(I);g.userData.keep12=g.userData.dyn=g.userData.dyn17=1;g.traverse(q=>{q.userData.keep12=q.userData.dyn=q.userData.dyn17=1;});scene.add(g);try{S.de=decal(TEX.scorch,J.x,J.zz-.6*o,7.4*o,0xffffff,.55,1e9,false,Z);}catch(e){}
  /* gövdeler teker teker doğar: kare başına bir */
  S.kuy=[()=>S.yg=koy(J.j.t,0,-2.72,1.18,J.j.e,0,3)];J.W.forEach((w,q)=>S.kuy.push(()=>koy(w.t,YER[q][0],YER[q][1],.94,w.el,YER[q][2],q)));S.bk=.55;ses('yuksel');shake(.22);}
 function koy(t,x,z,sc,el,yon,no){const o=S.J.ol,f=beden(t,x,z,1,el,yon);if(!f)return null;const hd=no===3?1.7:1.62,q=cl(hd/f.bo,.62,1.3)*sc;f.g.scale.setScalar(q);f.g.position.y=no===3?.92:0;f.no=no;f.boy=f.bo*q*o;f.m.uniforms.boy.value=f.boy;f.m.uniforms.y0.value=S.h+(no===3?.92*o-.15*f.boy:0);S.g.add(f.g);S.L.push(f);return f;}
 function sil(){if(S.g&&S.g.parent)S.g.parent.remove(S.g);if(S.de){try{S.de.material&&(S.de.material.opacity=0);S.de.visible=false;}catch(e){}}S.de=null;S.g=null;S.L=[];S.kuy=[];S.J=null;}
 /* ---- her kare: oyun akarken XTICK, pencere açıkken kendi saatinden ---- */
 function kare(dt){const J=S.J;if(!J||!S.g)return;if(Z!==J.z){sil();return;}S.t+=dt;U.t.value=S.t;U.lp.value.set(P.x,S.h+2.3,P.z+.4);
  S.k=Math.min(1,S.k+dt/1.9);if(!J.haz&&S.k>=1&&!S.kuy.length)J.haz=1;if(S.kuy.length&&(S.bk-=dt)<=0){S.bk=.16;S.kuy.shift()();}
  S.tik=(S.tik||0)-dt;if(S.k<1&&S.tik<=0){S.tik=.07+Math.random()*.08;ses('tik');const a=Math.random()*6.28;if(!LOW)smoke(J.x+Math.sin(a)*2.4,.1,J.zz-1+Math.cos(a)*1.8,1,[.30,.27,.24],.5,.8);}
  if(S.c>=0){S.c+=dt/1.7;if(S.c>=1){sil();return;}}const c=Math.max(0,S.c),ko=S.hl===3||S.hl<0?0:1;
  for(const m of[S.m,S.ju.material]){m.uniforms.k.value=S.k;m.uniforms.c.value=c;}
  const ju=S.ju.material.uniforms;ju.hl.value+=((S.hl>=0?.95:.35)-ju.hl.value)*Math.min(1,dt*4);ju.ju.value+=((S.hu?1:0)-ju.ju.value)*Math.min(1,dt*3);
  S.ta+=(S.tb-S.ta)*Math.min(1,dt*2.6);const sa=S.ta*.42+.03*Math.sin(S.t*1.7)*(1-S.ta*.5),cy=1.72,R=.78;S.kol.rotation.z=sa;for(const e of[0,1]){const s=e?1:-1;S.ke[e].position.set(s*Math.cos(sa)*R,cy+s*Math.sin(sa)*R-.03,-1.12);S.ke[e].rotation.z=.07*Math.sin(S.t*2.1+e*2);}
  S.vu+=dt;{const v=S.vu,q=v<.16?v/.16:v<.22?1:v<.5?1-(v-.22)/.28:0,w=v>.42&&v<.9?Math.sin((v-.42)/.48*PI):0;S.tok.rotation.x=v<9?-.5+1.95*Math.max(q,w*.98):0;}
  S.ka=((S.ka||0)+1)%Math.max(1,S.L.length);
  S.L.forEach((f,i)=>{const u=f.m.uniforms;f.k=Math.min(1,f.k+dt/1.5);u.k.value=f.k;if(f.dg!=null){f.dg+=dt/1.5;u.c.value=Math.min(1,f.dg);if(f.dg>=1)f.g.visible=false;}else u.c.value=c;const h=S.hl===f.no?1:0;u.hl.value+=(h-u.hl.value)*Math.min(1,dt*5);f.an+=dt;
   if(i===S.ka){const a=Math.min(.15,f.an);f.an=0;try{animRig(f.r,a,{spd:0,act:h?'cast':null,actT:(S.t*.6)%1.2,actDur:2.6,hurt:0,T:S.t+f.f});}catch(e){}f.r.root.position.set(0,0,0);}
   f.r.root.visible=f.r.yaw.visible=true;if(f.r.body)f.r.body.visible=true;});
 }
 function dongu(){if(!S.raf)return;const n=performance.now(),d=Math.min(.05,(n-S.son)/1e3);S.son=n;try{CAM7.zone=Z;CAM7.z+=(-1.5-CAM7.z)*Math.min(1,d*3);kare(d);}catch(e){console.warn('866',e);}requestAnimationFrame(dongu);}
 XTICK.push(dt=>{if(S.J&&!S.raf)kare(dt);const J=S.J;if(J&&S.c<0&&S.k>.3){/* kürsü ve terazi katıdır */const o=J.ol,x=(P.x-J.x)/o,z=(P.z-J.zz)/o;if(z<-1.75&&z>-3.4&&Math.abs(x)<3.3&&!blocked(P.x,J.zz-1.7*o,.3))P.z=J.zz-1.75*o;}});
 const V=new THREE.Vector3();
 function tanik(i){const f=S.L.find(q=>q.no===i);if(!f)return{x:P.x,z:P.z};f.g.getWorldPosition(V);return{x:V.x,z:V.z};}
 /* ---- ses: hepsi sentez, web demoda da duyulur ---- */
 function ses(k){try{if(!AU.ctx||!SET.sound)return;
  if(k==='tik'){const f=900+Math.random()*1900;nz(.028,f,.10,7,f*.6);tone(f*.32,.05,'triangle',.035,f*.2);}
  else if(k==='yuksel'){tone(41,2.1,'sine',.30,62);nz(1.9,140,.22,.7,420,'lowpass');for(let i=0;i<5;i++)nz(.05,700+i*160,.10,5,400,null,.25+i*.31);}
  else if(k==='tokmak'||k==='hukum'){const n=k==='hukum'?2:1;for(let i=0;i<n;i++){const d=.16+i*.42;tone(118,.20,'triangle',.42,54,d);tone(47,.55,'sine',.36,34,d);nz(.045,2300,.22,2.2,700,null,d);nz(.30,260,.20,1,90,'lowpass',d+.01);}}
  else if(k==='fisilti'){nz(.55,620,.055,3.2,1500);nz(.35,1900,.030,5,900,null,.12);tone(98+Math.random()*30,.6,'sine',.030,82);}
  else if(k==='red'){tone(150,.10,'triangle',.16,95);nz(.05,1300,.12,4,600);}
  else if(k==='kir'){for(let i=0;i<4;i++)nz(.05,1500+i*400,.15,4,500,null,i*.055);tone(196,.7,'triangle',.10,392,.05);tone(294,.8,'sine',.07,440,.16);}
 }catch(e){}}
 function konus(i){S.hl=i;if(i>=0&&i<3)ses('fisilti');}
 return{S,yer,kur,kare,ses,konus,tanik,sil,tart(v){S.tb=cl(v,0,1);},vur(){S.vu=0;S.hu=1;setTimeout(()=>shake(.18),170);setTimeout(()=>shake(.22),560);},dagit(i){const f=S.L.find(q=>q.no===i);if(f)f.dg=0;},
  durdu(a){if(a&&!S.raf){S.raf=1;S.son=performance.now();requestAnimationFrame(dongu);}else if(!a)S.raf=0;},
  coz(b){S.raf=0;S.hl=-1;S.hu=0;const J=S.J;if(!J)return;after(b||.01,()=>{if(S.J===J&&S.c<0){S.c=0;ses('yuksel');}});}};
})();
