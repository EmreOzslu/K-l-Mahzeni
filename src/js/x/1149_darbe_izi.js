/* 1149 · Darbe gövdeye işler (Emre, 26 Ara: "kılıç vücudunda izler bırakmalı, büyü vücuduna etki etmeli, parçalar uçmalı, kopmalı").
   1) Yara: kılıç, silahın gerçek savrulma yönünde kesik açar; ezici silah çatlatır, ateş kömürleştirir, buz kırağılar, şimşek damar damar yakar. İz düşmanda kalır.
   2) Göçme: temas noktasında gövde içeri çöker, yaylanıp geri gelir.
   3) Savrulma: vurulan yer (baş, göğüs, kol, bacak) darbe yönüne tek başına savrulur.
   4) Büyü bedeni sarar: yanan düşman kararıp kor çatlar, donan buz tutar, çarpılan ışıldar.
   5) Parça: yaradan gövdenin kendi cinsinden kıymık uçar; ağır vuruşta canlı düşmanın boş kolu kopar.
   Yalnız sunum: hasar, menzil, yapay zekâ, ödül aynı. İzler 760 gövdesinin kendi gölgelendiricisinde çizilir (ek ağ ve doku yok); kıymıkların hepsi tek çizim.
   Parçalanma ayarı (SET.gore437) 0 iken kan, kesik ve kopma yok. Kapatma: SET.darbe1149=false ya da ?c1149=0 */
const DARBE1149=(()=>{
 const AK=acik710(1149),V3=THREE.Vector3,Q4=THREE.Quaternion,M4=THREE.Matrix4,V4=THREE.Vector4;
 const N=typeof LOW!=='undefined'&&LOW||typeof MOBILE!=='undefined'&&MOBILE?3:5,S={err:null,yara:0,kol:0,kiy:0},on=()=>AK&&SET.darbe1149!==false,rn=(a,b)=>a+(b-a)*Math.random(),cl=(x,a,b)=>x<a?a:x>b?b:x;
 const LV=()=>typeof GORE437!=='undefined'?GORE437.lv():2;
 /* cins: iç renk, kenar rengi, kendi ışığı, akar mı; kıymık renkleri */
 const CINS={et:{r:[.30,.012,.010],k:[.055,.002,.002],g:[0,0,0],a:1,c:[0x7d1210,0x4a0a08,0x8c2a20]},kemik:{r:[.50,.43,.30],k:[.035,.026,.018],g:[0,0,0],a:0,c:[0xd8caa4,0xb7a67c,0xe8dfc4]},tas:{r:[.16,.13,.11],k:[.03,.02,.015],g:[1.5,.42,.07],a:0,c:[0x5c544c,0x3f3934,0x77695a]},sis:{r:[.30,.55,.62],k:[.08,.2,.26],g:[.25,.75,.95],a:0,c:[0x8fd0e0,0x5f9fb0,0xbfeaf4]},cam:{r:[.75,.9,1],k:[.12,.2,.28],g:[.12,.2,.28],a:0,c:[0xd8f4ff,0xa8d8ee,0xffffff]}};
 const cins=e=>{const T=typeof MOB1147!=='undefined'&&(MOB1147.takim(e.t)||MOB1147.takim(e.rig&&e.rig.p760));if(T)return T.cins==='patlak'?'et':T.cins;const k=e.d&&e.d.rig||e.rig&&e.rig.kind;return k==='skel'?'kemik':k==='golem'?'tas':k==='wraith'?'sis':'et';};
 /* ---- malzeme başına durum ---- */
 const dizi=()=>({value:Array.from({length:N},()=>new V4())});
 const durum=m=>m.y1149||(m.y1149={A:dizi(),B:dizi(),C:dizi(),D:{value:new V4()},E:{value:new V4(0,0,0,0)},F:{value:new V4(0,0,1,30)},R:{value:new V4(.3,.01,.01,1)},K:{value:new V3()},G:{value:new V3()},no:0,yas:new Float32Array(N),t:9,gen:0});
 const GF=`
uniform vec4 uA1149[N1149],uB1149[N1149],uC1149[N1149],uD1149,uR1149;uniform vec3 uK1149,uG1149;varying vec3 vB1149;
float h1149(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n1149(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1149(i),h1149(i+vec3(1.,0.,0.)),f.x),mix(h1149(i+vec3(0.,1.,0.)),h1149(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(h1149(i+vec3(0.,0.,1.)),h1149(i+vec3(1.,0.,1.)),f.x),mix(h1149(i+vec3(0.,1.,1.)),h1149(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
`;
 const GG=`
vec3 g1149=vec3(0.);float w1149=0.,b1149=0.;
if(uD1149.w>0.){vec3 P9=vB1149;float q=n1149(P9*19.),q2=n1149(P9*47.+3.);vec3 c9=diffuseColor.rgb;
 for(int i=0;i<N1149;i++){vec4 A=uA1149[i];if(A.w<=0.)continue;vec4 B=uB1149[i],C=uC1149[i];vec3 d=P9-A.xyz;float kd=floor(C.w),fr=fract(C.w);
  if(kd<.5){/* kesik */vec3 t=cross(B.xyz,C.xyz);float dr=dot(d,C.xyz);if(dr>A.w*1.1)continue;float u=dot(d,t)/A.w,nn=dot(d,B.xyz)+(q-.5)*B.w*.55;
   if(abs(u)<1.){float s9=abs(nn)/(B.w*(1.02-u*u));float hale=(1.-smoothstep(.9,2.2+q2*1.6,s9))*.55*uR1149.w,ken=1.-smoothstep(.8,1.15,s9),ic=1.-smoothstep(.30,.50,s9);
    c9=mix(c9,uR1149.rgb*.75,hale);c9=mix(c9,uR1149.rgb*(1.1+q2*.7),ken);c9=mix(c9,uK1149,ic);g1149+=uG1149*ic*(.35+fr*1.6);w1149=max(w1149,ken*uR1149.w);}
   /* akan kan */if(uR1149.w>.5&&abs(u)<.9&&d.y<0.&&dr<A.w*.6){float su=n1149(vec3(P9.x*34.,2.,P9.z*34.)),boy=(1.-fr)*A.w*1.5*smoothstep(.5,.85,su);float ak=(1.-smoothstep(boy*.7,boy+.001,-d.y))*step(.5,su);c9=mix(c9,uR1149.rgb*.9,ak*.9);w1149=max(w1149,ak);}}
  else{float r=length(d)/A.w+(q-.5)*.55;if(r>1.)continue;float iç=1.-smoothstep(.45,1.,r);
   if(kd<1.5){/* ezik ve çatlak */float ct=1.-smoothstep(.0,.075,abs(n1149(P9*15.+q2*.5)-.5));c9=mix(c9,mix(c9*vec3(.42,.26,.30),uR1149.rgb*.6,uR1149.w*.55),iç*.85);c9=mix(c9,uK1149,ct*iç);g1149+=uG1149*ct*iç*(.4+fr*1.6);w1149=max(w1149,iç*uR1149.w*.6);}
   else if(kd<2.5){/* yanık */float ct=1.-smoothstep(0.,.10,abs(q-.5));c9=mix(c9,vec3(.014,.011,.010)*(1.+q2),iç*.95);g1149+=(vec3(1.9,.52,.08)*ct+vec3(.5,.09,.01))*iç*fr*fr*1.5;}
   else if(kd<3.5){/* kırağı */c9=mix(c9,mix(vec3(.36,.60,.80),vec3(.88,.96,1.),q2),iç*min(1.,fr*1.8));g1149+=vec3(.06,.12,.18)*iç*fr;w1149=max(w1149,iç*fr*.7);}
   else{/* şimşek damarı */float v=(1.-smoothstep(.006,.05,abs(n1149(d*17.+q*1.6)-.5)))*iç;c9*=1.-.72*v;g1149+=vec3(.75,.85,2.2)*v*fr*1.9;}}
 }
 float isik9=clamp(dot(diffuseColor.rgb,vec3(.33))*2.6,0.,1.);
 if(uD1149.x>.01){/* kömürleşme: doku altından görünür, ince çatlaklarda kor gezer */float y9=uD1149.x*(.45+.75*smoothstep(.25,.75,q));c9=mix(c9,vec3(.020,.015,.013)*(.5+isik9),clamp(y9,0.,.9));float ct=1.-smoothstep(.006,.05,abs(n1149(P9*15.+q2*.5)-.5));g1149+=vec3(2.0,.50,.06)*ct*smoothstep(.48,.72,n1149(P9*6.+11.))*uD1149.x*uD1149.x*2.4;}
 if(uD1149.y>.01){/* buz: önce ince kırağı, donunca parlak kabuk */float y9=uD1149.y*uD1149.y,f9=clamp(y9*(.55+.7*smoothstep(.2,.8,q)),0.,.86);vec3 bz=mix(vec3(.07,.20,.36),vec3(.62,.84,.98),clamp(isik9*.75+q2*q2*.55,0.,1.));c9=mix(c9,bz,f9);float ct=1.-smoothstep(0.,.035,abs(n1149(P9*9.+7.)-.5));g1149+=vec3(.10,.24,.36)*f9*(.25+ct*1.4);w1149=max(w1149,f9);b1149=f9;}
 if(uD1149.z>.01){float v=1.-smoothstep(.004,.034,abs(n1149(P9*9.+vec3(0.,uK1149.x*40.+floor(uD1149.z*5.)*3.7,0.)+q*.8)-.5));g1149+=vec3(.55,.75,2.3)*v*smoothstep(.42,.62,n1149(P9*5.+floor(uD1149.z*5.)*1.9))*uD1149.z*1.8;}
 diffuseColor.rgb=c9;}
`.replace(/iç/g,'ic9').replace(/\/\*[^]*?\*\//g,'');/* gölgelendiriciye yalnız ASCII gider */
 function kanca(s,m){const U=durum(m||{});for(const k of['A','B','C','D','E','F','R','K','G'])s.uniforms['u'+k+'1149']=U[k];
  s.vertexShader='uniform vec4 uE1149,uF1149;varying vec3 vB1149;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvB1149=position;if(uE1149.w!=0.){vec3 d9=position-uE1149.xyz;transformed+=uF1149.xyz*uE1149.w*exp(-dot(d9,d9)*uF1149.w);}');
  s.fragmentShader='#define N1149 '+N+GF+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>'+GG).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.24,w1149);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=1.-.92*clamp(uD1149.y*1.3-.25,0.,1.);').replace('#include <output_fragment>','outgoingLight+=g1149;\n#include <output_fragment>').replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb=mix(gl_FragColor.rgb,gl_FragColor.rgb*vec3(.55,.82,1.06)+vec3(.0,.04,.10),b1149);gl_FragColor.rgb+=min(g1149,vec3(1.8))*.42;');}
 /* ---- temas noktası: dünyadaki noktaya en yakın köşe, bağlama uzayında ---- */
 const MB=[],w=new V3(),v=new V3(),dn=new V3(),tn=new V3(),nn=new V3(),pb=new V3(),mi=new M4(),q1=new Q4(),q2=new Q4(),YUK=new V3(0,1,0);
 function bul(r,x,y,z){const sm=r.y760,G=(r.k1149?r.k1149.G:sm.geometry),Sk=r.k1149?r.k1149.S:sm.skeleton,B=Sk.bones,I=Sk.boneInverses,P0=G.attributes.position.array,X=G.attributes.skinIndex.array,W=G.attributes.skinWeight.array,n=P0.length/3,ad=Math.max(1,Math.floor(n/260));
  for(let i=0;i<B.length;i++)(MB[i]||(MB[i]=new M4())).multiplyMatrices(B[i].matrixWorld,I[i]);let en=1e9,b=-1,vi=0;
  for(let i=0;i<n;i+=ad){let k=0;for(let j=1;j<4;j++)if(W[i*4+j]>W[i*4+k])k=j;const bi=X[i*4+k];if(r.k1149&&r.k1149.O[bi])continue;v.fromArray(P0,i*3).applyMatrix4(MB[bi]);const d=(v.x-x)*(v.x-x)+(v.y-y)*(v.y-y)+(v.z-z)*(v.z-z);if(d<en){en=d;b=bi;vi=i;w.copy(v);}}
  if(b<0||!(en<9))return null;pb.fromArray(P0,vi*3);return{b,bone:B[b],p:pb,w,I:I[b]};}
 /* ---- silah ucu: savrulma yönü ---- */
 const UZ={sword:1.12,great:1.5,axe:1.1,mace:.95,hammer:1.35,spear:1.85,blades:.76,flail:.95,athame:.4,staff:1.1,lstaff:1.4},uc=new V3(),uc0=new V3(),hiz=new V3();
 function silahIzle(dt){const r=P&&P.rig,W=r&&r.weapon;if(!W||!(dt>0))return;uc0.copy(uc);uc.set(0,0,UZ[r.wm10]||UZ[r.wm498]||1).applyMatrix4(W.matrixWorld);hiz.copy(uc).sub(uc0).multiplyScalar(1/dt);}
 const EZ=/mace|hammer|flail/,CAN=new WeakMap(),CANLI=[];
 /* kind: 0 kesik, 1 ezik, 2 yanık, 3 kırağı, 4 şimşek */
 function yaz(e,o){const r=e.rig,m=r&&r.y760&&r.y760.material;if(!m||Array.isArray(m)||!r.B760)return null;const U=durum(m),H=bul(r,o.x,o.y,o.z);if(!H)return null;
  const Cn=CINS[o.cins]||CINS.et;U.R.value.set(Cn.r[0],Cn.r[1],Cn.r[2],Cn.a);U.K.value.fromArray(Cn.k);U.G.value.fromArray(Cn.g);
  mi.copy(MB[H.b]).invert();dn.set(o.dx,o.dy||0,o.dz).transformDirection(mi);const k=1/Math.max(.05,MB[H.b].getMaxScaleOnAxis());
  if(o.kind!==5){tn.set(o.tx,o.ty,o.tz).transformDirection(mi);nn.crossVectors(dn,tn);if(nn.lengthSq()<1e-4)nn.set(0,1,0);nn.normalize();
   let i=0;/* boş yuva, yoksa en eskisi; kesikler element izinden uzun yaşar */for(let j=1;j<N;j++)if(U.yas[j]<U.yas[i])i=j;U.yas[i]=++U.no;
   U.A.value[i].set(H.p.x,H.p.y,H.p.z,o.boy*k);U.B.value[i].set(nn.x,nn.y,nn.z,o.en*k);U.C.value[i].set(dn.x,dn.y,dn.z,o.kind+.98);U.taze=1;U.D.value.w=1;S.yara++;if(o.kind===4)U.D.value.z=1;}
  if(o.goc){U.E.value.set(H.p.x,H.p.y,H.p.z,0);U.F.value.set(dn.x,dn.y,dn.z,1/Math.pow(o.gen*k,2));U.guc=o.goc*k;U.t=0;}
  if(!CAN.has(e)){CAN.set(e,U);CANLI.push(e);}
  return H;}
 /* ---- vurulan yerin savrulması (1147c'nin eklem yazıcısıyla; bir sonraki karede kendiliğinden geri verilir) ---- */
 function savrul(r,dt,kay){const s=r.s1149;s.t+=dt;if(s.t>.62){r.s1149=null;return;}const g=s.b;if(!g||!g.parent)return;const a=s.a*(typeof SAHNE1150!=='undefined'?SAHNE1150.savur():1)*Math.exp(-6.5*s.t)*Math.sin(Math.min(1,s.t/.05)*1.5708)*Math.cos(17*s.t);
  const c=kay(r,g,'q');g.parent.getWorldQuaternion(q1);q2.setFromAxisAngle(s.e,a);g.quaternion.premultiply(q1).premultiply(q2).premultiply(q1.invert());c.y.copy(g.quaternion);c.d=2;}
 /* ---- kıymıklar: tek çizim ---- */
 const KN=typeof LOW!=='undefined'&&LOW?20:N===3?36:72,KY=[];let KM=null,KZ=null,kn=0;const m4=new M4(),sc=new V3(),ren=new THREE.Color();
 function kiyKur(){if(KM&&KZ===Z&&KM.parent)return;if(!KM){const g=new THREE.TetrahedronGeometry(1,0);g.scale(.55,.32,1.25);KM=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:0xffffff,flatShading:true}),KN);KM.frustumCulled=false;KM.name='kiymik1149';KM.userData.noOl=1;KM.count=0;KM.setColorAt(0,ren.set(0xffffff));for(let i=0;i<KN;i++)KY.push({l:0,p:new V3(),v:new V3(),q:new Q4(),w:new V3(),s:0,o:0});}
  if(KM.parent!==scene)scene.add(KM);KZ=Z;for(const k of KY)k.l=0;}
 function kiymik(x,y,z,dx,dz,ty,n,guc,renk){kiyKur();for(let i=0;i<n;i++){const no=kn++%KN,k=KY[no];k.l=k.o=rn(1.6,2.8);k.p.set(x+rn(-.08,.08),y+rn(-.08,.08),z+rn(-.08,.08));const g=guc*rn(.5,1.25);k.v.set(dx*g+rn(-1.6,1.6),rn(1.6,4.4)+ty,dz*g+rn(-1.6,1.6));k.q.set(rn(-1,1),rn(-1,1),rn(-1,1),rn(-1,1)).normalize();k.w.set(rn(-1,1),rn(-1,1),rn(-1,1)).multiplyScalar(14);k.s=rn(.035,.095);k.yer=0;KM.setColorAt(no,ren.set(renk[i%renk.length]));S.kiy++;}KM.instanceColor.needsUpdate=true;}
 function kiyAdim(dt){if(!KM||!KM.parent)return;let en=0;for(let i=0;i<KN;i++){const k=KY[i];if(k.l<=0){if(k.s){k.s=0;m4.makeScale(0,0,0);KM.setMatrixAt(i,m4);en=Math.max(en,i+1);}continue;}en=Math.max(en,i+1);k.l-=dt;
   if(!k.yer){k.v.y-=20*dt;const ox=k.p.x,oz=k.p.z;k.p.addScaledVector(k.v,dt);if(typeof projWall==='function'&&projWall(k.p.x,k.p.z)){k.p.x=ox;k.p.z=oz;k.v.x*=-.35;k.v.z*=-.35;}const y0=(typeof gY10==='function'?gY10(k.p.x,k.p.z)||0:0)+.03;if(k.p.y<y0){k.p.y=y0;if(k.v.y<-2){k.v.y*=-.3;k.v.x*=.5;k.v.z*=.5;k.w.multiplyScalar(.5);}else k.yer=1;}const a=k.w.length();if(a>.01){q1.setFromAxisAngle(v.copy(k.w).multiplyScalar(1/a),a*dt);k.q.premultiply(q1).normalize();}}
   const s=k.s*Math.min(1,k.l/.35);KM.setMatrixAt(i,m4.compose(k.p,k.q,sc.set(s,s,s)));}
  KM.count=en;if(en){KM.instanceMatrix.needsUpdate=true;}KM.visible=en>0;}
 /* ---- canlıyken kol kopması: silahsız kol. Yaycılar, seçkin üstü ve dört ayaklılar hariç ---- */
 const YAY=/archer|huntress|arbalist|helmskel|caster|twin/;let kolT=0;const AKAN=[];
 function kolKop(e,x,z,guc,cn){const r=e.rig;if(r.k1149||r.kop1147||r.T760&&r.T760.isk==='dort'||YAY.test(e.t||'')||YAY.test(r.p760||'')||typeof KOP1147==='undefined'||!KOP1147.AK)return false;
  const P1=new Set(KOP1147.parca(r,'uzuv'));if(!P1.has('kolL')||!P1.has('gov'))return false;const ol=r.yo760,kn=r.ol;
  if(!KOP1147.dagit(e,{mod:'uzuv',kop:['kolL'],cins:cn,x,z,guc,yukari:4.2,canli:1}))return false;
  if(r.armL)r.armL.visible=false;if(ol&&typeof outline==='function'){r.ol=null;try{outline(r,kn,.07);}catch(_){}}S.kol++;AKAN.push({e,b:r.B760.N.armL,t:2.6,k:0,c:cn});
  sfx(cn==='et'?'gib':'crit');return true;}
 const dunya=(b,o)=>o.setFromMatrixPosition(b.matrixWorld);
 /* ---- vuruş ---- */
 const el=s=>{let b='phys',t=0;for(const k in s.pk||{})if(s.pk[k]>t){t=s.pk[k];b=k;}return b;},SONT=new WeakMap();
 if(AK)ON.add('hit',(e,s,dmg,crit,o)=>{if(!on()||!e||!s||s.cosm||!(dmg>0)||!e.rig||!e.rig.y760||!e.rig.root.visible||e.dummy)return;const r=e.rig,now=performance.now(),son=SONT.get(e)||0;if(now-son<70)return;SONT.set(e,now);
  try{o=o||{};const sk=s.sk||{},tg=sk.tags||[],yakin=tg.includes('melee'),E=el(s),cn=cins(e),C=CINS[cn],L=LV(),b=(e.d&&e.d.sc||1),iri=e.boss||e.lord,oran=cl(dmg/(e.max||dmg),0,1),surekli=tg.includes('dot')||sk.a==='rain'||sk.a==='orbit'||sk.a==='whirl';
   let dx=e.x-(o.fx!=null?o.fx:P.x),dz=e.z-(o.fz!=null?o.fz:P.z),l=Math.hypot(dx,dz);if(l<.08){dx=e.x-P.x;dz=e.z-P.z;l=Math.hypot(dx,dz)||1;}dx/=l;dz/=l;
   const agir=crit||s.combo>=2||s.fin436||oran>.2,g=(agir?1:.62)*(surekli?.55:1),yy=r.root.position.y+(yakin?cl(uc.y,.35*b,1.45*b):rn(.7,1.35)*b);
   /* savrulma teğeti: silahın hızından, yoksa eğik */let tx,ty,tz;const hz=hiz.length();if(yakin&&hz>2){const d=hiz.x*dx+hiz.z*dz;tx=hiz.x-dx*d;ty=hiz.y;tz=hiz.z-dz*d;const q=Math.hypot(tx,ty,tz);if(q>.5){tx/=q;ty/=q;tz/=q;}else tx=null;}
   if(tx==null){const a=rn(.35,1.1)*(Math.random()<.5?1:-1);tx=-dz*Math.cos(a);tz=dx*Math.cos(a);ty=Math.sin(a);}
   const wm=P.rig&&(P.rig.wm10||P.rig.wm498)||'',ez=EZ.test(wm)||sk.anim==='slam',yan=rn(-.16,.16)*b,buzlu=e.ail&&e.ail.frozen>0;
   let kind=yakin?ez?1:0:E==='fire'?2:E==='cold'?3:E==='light'?4:1;if(!L&&kind<2)kind=5;
   const boy=(kind===0?(wm==='spear'?.15:.40+.18*(agir?1:0)):kind===1?.24+.12*g:.27+.2*g)*Math.min(1.7,b),en=(wm==='spear'?.075:.046+.024*g)*Math.min(1.7,b);
   /* iz, darbenin geldiği yan ile kameranın gördüğü yan arasına düşer: düşman oyuncunun önündeyken yara arkada saklı kalmasın */let kx=camera.position.x-e.x,kz=camera.position.z-e.z;const kl=Math.hypot(kx,kz)||1;kx=-dx*.62+kx/kl*.85;kz=-dz*.62+kz/kl*.85;const kq=Math.hypot(kx,kz)||1;kx/=kq;kz/=kq;
   const H=yaz(e,{x:e.x+kx*.42*b+kz*yan,y:yy,z:e.z+kz*.42*b-kx*yan,dx:-kx,dz:-kz,dy:0,tx,ty,tz,kind,boy,en,cins:cn,goc:(.07+.1*g)*(ez?1.35:1)*Math.min(1.5,b)*(cn==='tas'||cn==='cam'?.25:cn==='kemik'?.5:1),gen:.2*b});if(!H)return;
   const wx=H.w.x,wy=H.w.y,wz=H.w.z;S.te=e;S.tx=wx;S.ty=wy;S.tz=wz;/* 1036b isabet parıltısı buradan okur */
   /* ateşli ve buzlu silah: kesiğin üstüne element izi */if(yakin&&E!=='phys'&&Math.random()<.6)yaz(e,{x:wx,y:wy,z:wz,dx,dz,tx,ty,tz,kind:E==='fire'?2:E==='cold'?3:4,boy:.2*b,en:.03,cins:cn});
   /* vurulan yer savrulur */if(!e.dead&&r.B760&&!buzlu){let g0=H.bone;const Nn=r.B760.N;let ad=null;for(let q=g0;q&&q!==r.root&&!ad;q=q.parent)for(const n in Nn)if(Nn[n]===q&&/^(head|chest|arm|elb|leg|on|arka|kuy|b\d)/.test(n)){ad=n;g0=q;break;}
    if(ad){const as=/^(arm|elb|leg)/.test(ad)?-1:1;r.s1149={b:g0,t:0,a:as*(iri?.12:.34)*(ad==='head'?1.35:ad.startsWith('leg')?.45:1)*(.55+.6*g)*(surekli?.5:1),e:(r.s1149&&r.s1149.e||new V3()).crossVectors(YUK,v.set(dx,0,dz)).normalize()};}}
   /* yaradan çıkan: kan teğet yönünde fışkırır, kıymık arkaya uçar */const bud=N===3?.5:1;
   if(cn==='et'&&L&&(yakin||kind===1)&&!SET.nf12){const n=Math.round((agir?13:6)*bud);for(let i=0;i<n;i++){const h=rn(1.5,agir?6.5:4);PN.emit(wx,wy,wz,tx*h+dx*rn(0,2.6)+rn(-.6,.6),ty*h*.7+rn(.6,2.6),tz*h+dz*rn(0,2.6)+rn(-.6,.6),rn(.3,.6),rn(.045,.12),[rn(.34,.6),.015,.012],13,1,0);}}
   if((L||cn!=='et')&&(agir||Math.random()<.4)&&!surekli)kiymik(wx,wy,wz,dx,dz,ty*1.6,Math.max(1,Math.round((agir?6:2)*bud)),agir?5.2:3,buzlu?CINS.cam.c:C.c);
   if(buzlu)sparks(wx,wy,wz,[[.8,.94,1]],N===3?3:7,4,.35,.06,7);
   if(L&&yakin&&cn==='et'&&!e.dead){let a=AKAN.find(q=>q.e===e&&!q.c);if(!a&&AKAN.length<8)AKAN.push(a={e,b:H.bone,t:0,k:0,lp:new V3()});if(a){a.t=agir?1.9:1.1;a.b=H.bone;(a.lp||(a.lp=new V3())).copy(H.p).applyMatrix4(H.I);}}
   /* kol */if(L&&yakin&&!iri&&!e.dead&&(e.rar||0)<3&&(cn==='et'||cn==='kemik')&&agir&&e.hp<(e.max||1)*.5&&now-kolT>450&&Math.random()<(L>1?.45:.2)){if(kolKop(e,dx,dz,cl(.75+oran,.75,1.4),cn)){kolT=now;if(typeof VURUS428!=='undefined')VURUS428.stop(.07);}}
  }catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('1149',x);}}},-2,'darbe1149');
 /* ---- kare: göçme yayı, tazelik, beden kaplaması, damlama ---- */
 const yak=(a,b,k)=>a+(b-a)*k;let kz=null;
 function adim(dt){silahIzle(dt);if(!Z||!Z.enemies)return;if(kz!==Z){kz=Z;CANLI.length=0;AKAN.length=0;for(const k of KY)k.l=0;}
  for(const e of Z.enemies){const r=e.rig,m=r&&r.y760&&r.y760.material,A=e.ail;if(!m||!A||e.dead&&!CAN.has(e))continue;const y=A.ign>0||A.frozen>0||A.shock>0||A.frz>.25;if(y&&!CAN.has(e)){const U=durum(m);CAN.set(e,U);CANLI.push(e);}}
  for(let i=CANLI.length-1;i>=0;i--){const e=CANLI[i],r=e.rig,m=r&&r.y760&&r.y760.material;if(!m||!r.root.parent||e.dead>4){CANLI.splice(i,1);CAN.delete(e);continue;}const U=durum(m),D=U.D.value,A=e.ail||{};
   if(U.t<.6){U.t+=dt;const t=U.t;U.E.value.w=t<.6?U.guc*Math.exp(-6*t)*Math.cos(24*t)*Math.min(1,t/.02):0;}
   if(U.taze){let c=0;for(let j=0;j<N;j++){const q=U.C.value[j];if(U.A.value[j].w<=0)continue;const kd=Math.floor(q.w);let f=q.w-kd;if(f>.004){f=Math.max(.002,f-dt*(kd===2?.22:kd===3?.16:kd===4?.55:.45));q.w=kd+f;c=1;}/* kırağı erir */if(kd===3&&f<=.004)U.A.value[j].w=0;}U.taze=c;}
   const olu=e.dead>0;D.x=yak(D.x,A.ign>0?.86:e.ash?.92:Math.min(D.x,.24),1-Math.exp(-dt*(A.ign>0?1.4:.7)));D.y=yak(D.y,A.frozen>0?.95:olu?D.y:cl((A.frz||0)*.55,0,.5),1-Math.exp(-dt*(A.frozen>0?9:1.6)));D.z=A.shock>0&&!olu?((Math.random()<.07)?rn(.7,1):D.z<.06?0:D.z*.84):Math.max(0,D.z-dt*4);
   if(D.x+D.y+D.z>.02)D.w=1;}
  for(let i=AKAN.length-1;i>=0;i--){const a=AKAN[i];a.t-=dt;if(a.t<=0||!a.e.rig||!a.e.rig.root.parent||a.e.gone){AKAN.splice(i,1);continue;}a.k-=dt;if(a.k>0||a.c&&a.c!=='et')continue;a.k=a.c?.05:.16;if(a.lp)w.copy(a.lp).applyMatrix4(a.b.matrixWorld);else dunya(a.b,w);
   if(a.c){const f=.5+.5*Math.sin(a.t*16);PN.emit(w.x,w.y,w.z,rn(-1,1)-Math.cos(a.e.face||0)*1.6*f,rn(.6,2.4)*f+.4,rn(-1,1)+Math.sin(a.e.face||0)*1.6*f,rn(.35,.6),rn(.06,.12),[rn(.35,.58),.015,.012],13,1,0);}else PN.emit(w.x,w.y,w.z,rn(-.25,.25),rn(-.4,.2),rn(-.25,.25),.5,rn(.04,.075),[.42,.015,.012],12,1,0);
   a.n=(a.n||0)+1;if(a.n%(a.c?14:9)===0&&typeof decal13==='function'&&!SET.nf12)decal13('blood',w.x+rn(-.15,.15),w.z+rn(-.15,.15),rn(.22,.5),14);}
  kiyAdim(dt);}
 if(AK)XTICK.push(dt=>{if(!on())return;try{adim(Math.min(.05,dt));}catch(x){if(!S.err){S.err=String(x&&x.stack||x);console.warn('1149 kare',x);}}});
 return{AK,S,N,kanca,savrul,yaz,kolKop,durum,cins,CINS,on};
})();
function kanca1149(s,m){if(DARBE1149.AK)DARBE1149.kanca(s,m);}
function savrul1149(r,dt,kay){DARBE1149.savrul(r,dt,kay);}
