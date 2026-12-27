/* 1150 · Dövüş sahnesi (Emre, 26 Ara: "animasyonların kendini göstermesi lazım, daha belirgin, ne olduğu belli olsun").
   Teşhis (oyun kamerası, kare dizisi): karakter ekran boyunun altıda biri, zeminle aynı karanlıkta; gerilme anı 0,25 sn'de akıp gidiyor, silah izi soluk.
   Yeni hareket yok, var olan sahnelenir:
   1) Kadraj: dövüşte kamera yaklaşır, en uzak saldıran düşman kadrajda kalacak kadar. Dövüş bitince açılır. Ağır vuruşta kısa bir içeri vuruş.
   2) Zamanlama: silah gerilir, bekler, birden iner; temasta poz bir an asılı kalır. Temas anı ve kombo saati oyunun kendi saati (997'nin yalnız klip eğrisi).
   3) Işık: dövüşenlerin kenarı parlar, altlarındaki zemin hafif kararır; vurulan gövde artık düz beyaza dönmez.
   4) İz: silahın ve düşman elinin geçtiği yol gerçek konumdan çizilen şerittir. Oyuncu sıcak beyaz ya da element rengi, düşman kızıl.
   5) Poz: gövde burkulması ve düşman salınımı büyür (997 ve 1147c abartma payını buradan okur).
   6) Temas: vurulan yer daha sert savrulur, vuruş durması boyunca düşman titrer.
   Yalnız sunum: hasar, menzil, süre, yapay zekâ aynı. Kapatma: SET.sahne1150=false ya da ?c1150=0. Kamera payı ayrı: SET.kadraj1150=false */
const SAHNE1150=(()=>{
 const AK=acik710(1150),V3=THREE.Vector3,V4=THREE.Vector4,az=typeof LOW!=='undefined'&&LOW,mob=typeof MOBILE!=='undefined'&&MOBILE;
 const S={err:null,dl:1/* 1036: düz dolgu ışığı pus yapıyordu, kısar */,d:0,k:1,p:0,iz:0},on=()=>AK&&SET.sahne1150!==false,cl=(x,a,b)=>x<a?a:x>b?b:x,sm=x=>x<=0?0:x>=1?1:x*x*(3-2*x),sakin=()=>SET.shake===false||typeof KOR182!=='undefined'&&!!KOR182?.reduce?.matches;
 const dus=x=>{if(!S.err){S.err=String(x&&x.stack||x);console.warn('1150',x);}};
 /* ---- 2 · zamanlama: 997'nin klip saati ---- */
 /* u: oyunun hazırlık payı 0..1 → klip payı 0..1. Gerilme ilk %40'ta biter, %68'e dek asılı, sonra kırbaç gibi iner; 0 ve 1 aynı kalır */
 const egri=u=>{if(!on()||u<=0||u>=1)return u;if(u<.4){const x=1-u/.4;return .56*(1-x*x);}if(u<.68)return .56+.05*(u-.4)/.28;const x=(u-.68)/.32;return .61+.39*x*x;};
 const as={t:0,b:0};/* asılı kalma: temas pozunda biriken borç, sonra hızlı geri ödenir */
 function borc(dt){if(as.t>0){as.t-=dt;as.b=Math.min(.12,as.b+dt*.86);}else if(as.b>0)as.b=Math.max(0,as.b-dt*.55);return on()?as.b:0;}
 const abart=()=>on()?.34:0,abartE=()=>on()?1.26:1,savur=()=>on()?1.55:1;
 /* ---- 1 · kadraj ---- */
 let bek=0,sonV=-9,uzak=0,ox=0,oz=0;const yon=new V3(),hedef=new V3(),kol=new V3();
 function olc(dt){let y=0,u=0,patron=0,sx=0,sz=0;for(const e of Z.enemies){if(e.dead||e.gone||e.ally||e.dummy||!e.aggro)continue;const m=Math.hypot(e.x-P.x,e.z-P.z);if(m<8.5){y++;if(m>u)u=m;sx+=e.x-P.x;sz+=e.z-P.z;}if((e.boss||e.lord)&&m<16)patron=1;}
  if(y||T-sonV<1.2)bek=2.2;else if(bek>0)bek-=dt;
  /* kadraj, oyuncu ile saldıranların arasına azıcık kayar */{const h=1-Math.exp(-dt*2),l=Math.hypot(sx,sz)/(y||1),q=y?Math.min(.3,1.1/(l||1))/y:0;ox+=(sx*q-ox)*h;oz+=(sz*q-oz)*h;}
  uzak+=(u-uzak)*(1-Math.exp(-dt*2));const ac=bek>0&&SET.kadraj1150!==false;
  /* yakın dövüşte en dar, 8 metreye doğru açılır; patronda uyarı alanları görünsün */const dar=mob?.82:.58,k=ac?patron?(mob?.95:.86):dar+(1-dar)*.8*sm((uzak-3)/5.5):1;
  S.d+=((bek>0?1:0)-S.d)*(1-Math.exp(-dt*3));S.k+=(k-S.k)*(1-Math.exp(-dt*(k<S.k?2.6:1.3)));S.p*=Math.exp(-dt*9);if(S.p<.002)S.p=0;}
 const acikMi=()=>on()&&MODE==='play'&&!!P&&!P.dead&&!!Z&&Z.kind!=='town'&&!!gameView03();
 if(AK){const _u=updateCamera;updateCamera=function(dt,snap){const y=_u.apply(this,arguments);try{
   if(!acikMi()){S.k=1;S.d=0;S.p=0;zemin(0);return y;}
   if(snap){S.k=1;ox=oz=0;}else olc(Math.min(.05,dt||0));
   const k=S.k*(1-(sakin()?0:S.p));if(k<.999){camera.getWorldDirection(yon);if(yon.y<-.2){const m=camera.position.y/-yon.y;hedef.copy(camera.position).addScaledVector(yon,m);
     /* yaklaşırken bakış biraz alçalır ve göğse çıkar: hareket tepeden değil önden okunur */const a=(1-k)*.42,c=Math.cos(a),s=Math.sin(a);kol.copy(yon).multiplyScalar(-m*k);const h=kol.y,b=Math.hypot(kol.x,kol.z)||1,h2=h*c-b*s,b2=b*c+h*s;kol.set(kol.x*b2/b,h2,kol.z*b2/b);hedef.y+=.75*(1-k);const w=(1-S.k)*2;hedef.x+=ox*w;hedef.z+=oz*w;camera.position.copy(hedef).add(kol);camera.lookAt(hedef);}}
   titre();zemin(S.d);
  }catch(x){dus(x);}return y;};}
 /* ---- 6 · vuruş durması boyunca vurulan titrer (konumu düşman güncellemesi her karede yeniden yazar) ---- */
 let kur=null,kurT=0;function titre(){if(!kur||HS<=0||performance.now()-kurT>260||sakin()){return;}const r=kur.rig&&kur.rig.root;if(!r||kur.boss)return;const s=Math.sin(performance.now()*.11)>0?1:-1;r.position.x+=kur.k1150x*s*.055;r.position.z+=kur.k1150z*s*.055;}
 /* ---- 3 · zemin: dövüşenlerin altı kararır ---- */
 let ZM=null;function zemin(d){if(!ZM){if(d<.02)return;const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,toneMapped:false,uniforms:{g:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float g;varying vec2 q;void main(){float r=length(q);if(r>1.)discard;gl_FragColor=vec4(.012,.010,.016,g*(1.-smoothstep(.25,1.,r)));}'});ZM=new THREE.Mesh(new THREE.PlaneGeometry(2,2).rotateX(-Math.PI/2),m);ZM.name='zemin1150';ZM.renderOrder=0;ZM.userData.noOl=1;ZM.scale.setScalar(6.5);}
  if(d<.02){ZM.visible=false;return;}if(ZM.parent!==scene)scene.add(ZM);ZM.visible=true;ZM.position.set(P.x,(typeof gY10==='function'?gY10(P.x,P.z)||0:0)+.045,P.z);ZM.material.uniforms.g.value=.42*d;}
 /* ---- 3 · kenar ışığı ---- */
 /* kahraman: 708'in mürekkep çizgisi kalır, gövdeye yalnız yumuşak dolgu ışığı gelir */function kahraman(){S.kv=(S.kv||0)+((P.act?1.45:.95)*S.d-(S.kv||0))*.18;DOLGU170.value=S.kv*S.dl;}
 /* düşman: vurmaya hazırlanırken kızıl, vurulunca beyaz kenar. x,y,z kenar rengi, w parıltı tavanı */
 function dusman(e,m){const U=DARBE1149.durum(m),s=U.S1150||(U.S1150={value:new V4()});const q0=S.d*S.dl;let r=.17*q0,g=.20*q0,b=.25*q0;
  if(e.act&&e.actDur>0&&!e.hitDone){const h=cl(e.actT/(e.actDur*(e.hitAt>0&&e.hitAt<1?e.hitAt:.55)),0,1);r+=.25+1.5*h*h;g+=.05+.30*h*h;b+=.03+.05*h;}
  const f=cl(1-(performance.now()-(e.v1150||-1e9))/95,0,1)*(.25+.75*S.dl);r+=1.5*f;g+=1.25*f;b+=1*f;s.value.set(r,g,b,(e.flash||0)>0||f>0?1:0);}
 function kanca(s,m){const U=DARBE1149.durum(m);s.uniforms.uS1150=U.S1150||(U.S1150={value:new V4()});
  s.fragmentShader='uniform vec4 uS1150;\n'+s.fragmentShader.replace('vec3 totalEmissiveRadiance = emissive;','vec3 totalEmissiveRadiance = mix(emissive,min(emissive,vec3(.10)),uS1150.w);')
   .replace('#include <output_fragment>','{float k0=1.-clamp(abs(dot(normalize(normal),normalize(vViewPosition))),0.,1.);outgoingLight+=uS1150.rgb*(k0*k0*k0*.85+.02)+diffuseColor.rgb*(uS1150.g*1.15+.12*uS1150.w);}\n#include <output_fragment>');}
 /* ---- 4 · şerit: tek ağ, bütün izler ---- */
 const IZ=az?2:mob?3:5,NO=24,AR=3,NV=(NO-1)*AR+1,TR=[];let SM=null,sp,sa;const c0=new V3(),c1=new V3(),v0=new V3(),v1=new V3();
 for(let i=0;i<IZ;i++)TR.push({n:0,b:Array.from({length:NO},()=>new V3()),u:Array.from({length:NO},()=>new V3()),y:new Float32Array(NO),g:new Float32Array(NO),r:[1,1,1],e:null,x:new V3(),var:0});
 const OM=.21;function serKur(){const g=new THREE.BufferGeometry();sp=new Float32Array(IZ*NV*2*3);sa=new Float32Array(IZ*NV*2*4);g.setAttribute('position',new THREE.BufferAttribute(sp,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aR',new THREE.BufferAttribute(sa,4).setUsage(THREE.DynamicDrawUsage));
  const ix=[],yk=new Float32Array(IZ*NV*2);for(let t=0;t<IZ;t++)for(let i=0;i<NV;i++){const a=(t*NV+i)*2;yk[a+1]=1;if(i<NV-1)ix.push(a,a+1,a+2,a+1,a+3,a+2);}g.setAttribute('aY',new THREE.BufferAttribute(yk,1));g.setIndex(ix);
  SM=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,toneMapped:false,
   vertexShader:'attribute vec4 aR;attribute float aY;varying vec4 c;varying float y;void main(){c=aR;y=aY;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   /* uç kenarı keskin ve ak, kabzaya doğru söner; eskidikçe incelir */fragmentShader:'varying vec4 c;varying float y;void main(){float a=c.a,k=smoothstep(1.-a*.9-.1,1.,y),u=smoothstep(.80,.95,y)*(1.-smoothstep(.985,1.,y));float g=a*(k*k*.85+u*1.25);vec3 r=mix(c.rgb,vec3(1.),u*.6*a);gl_FragColor=vec4(r*g,g*.5);}'}));SM.frustumCulled=false;SM.renderOrder=7;SM.name='serit1150';SM.userData.noOl=1;}
 function ekle(t,a,b,g,dt){for(let i=0;i<t.n;i++)t.y[i]+=dt;/* en yeni başta */
  if(g>0||t.n&&t.g[0]>0){const lb=t.b.pop(),lu=t.u.pop();t.b.unshift(lb.copy(a));t.u.unshift(lu.copy(b));t.y.copyWithin(1,0,NO-1);t.g.copyWithin(1,0,NO-1);t.y[0]=0;t.g[0]=g;t.n=Math.min(NO,t.n+1);}
  while(t.n&&t.y[t.n-1]>OM)t.n--;}
 /* oyuncunun hızlı dönüşü karede 40°'yi aşar: ara noktalar gövde çevresinde yay olarak doldurulur, iz köşelenmez */
 const w0=new V3(),w1=new V3(),d0=new V3(),d1=new V3(),kut=(o,A,B,f)=>{const ax=A.x-P.x,az=A.z-P.z,bx=B.x-P.x,bz=B.z-P.z,ra=Math.hypot(ax,az),rb=Math.hypot(bx,bz),a=Math.atan2(ax,az);let d=Math.atan2(bx,bz)-a;if(d>Math.PI)d-=2*Math.PI;else if(d<-Math.PI)d+=2*Math.PI;const q=a+d*f,R=ra+(rb-ra)*f;return o.set(P.x+Math.sin(q)*R,A.y+(B.y-A.y)*f,P.z+Math.cos(q)*R);};
 function yay(t,a,b,g,dt){let n=1;if(g>0&&t.n&&t.g[0]>0){w0.copy(t.b[0]);w1.copy(t.u[0]);const x=(w1.x-P.x)*(b.x-P.x)+(w1.z-P.z)*(b.z-P.z),z=(w1.x-P.x)*(b.z-P.z)-(w1.z-P.z)*(b.x-P.x),u=Math.abs(Math.atan2(z,x));if(u<2.6&&Math.hypot(b.x-P.x,b.z-P.z)>.5)n=Math.max(1,Math.min(4,Math.ceil(u/.24)));}
  for(let i=1;i<n;i++)ekle(t,kut(d0,w0,a,i/n),kut(d1,w1,b,i/n),g,dt/n);ekle(t,a,b,g,dt/n);}
 const cr=(o,A,i,f,n)=>{const p0=A[Math.max(0,i-1)],p1=A[i],p2=A[Math.min(n-1,i+1)],p3=A[Math.min(n-1,i+2)],f2=f*f,f3=f2*f;const h=k=>.5*(2*p1[k]+(p2[k]-p0[k])*f+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*f2+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*f3);return o.set(h('x'),h('y'),h('z'));};
 function dok(){let var1=0;for(let q=0;q<IZ;q++){const t=TR[q],n=t.n;for(let i=0;i<NV;i++){const j=Math.floor(i/AR),f=(i%AR)/AR,o=(q*NV+i)*2;let g=0;
    if(n>1){const J=Math.min(j,n-1),F=j<n-1?f:0;cr(c0,t.b,J,F,n);cr(c1,t.u,J,F,n);const J1=Math.min(J+1,n-1),ys=t.y[J]+(t.y[J1]-t.y[J])*F;g=j<n-1?Math.min(t.g[J],1)*Math.max(0,1-ys/OM):0;var1=1;}
    c0.toArray(sp,o*3);c1.toArray(sp,o*3+3);for(let k=0;k<2;k++){const w=(o+k)*4;sa[w]=t.r[0];sa[w+1]=t.r[1];sa[w+2]=t.r[2];sa[w+3]=g;}}}
  SM.visible=!!var1;S.iz=var1;if(var1){SM.geometry.attributes.position.needsUpdate=true;SM.geometry.attributes.aR.needsUpdate=true;}}
 const ER={phys:[1,.84,.60],fire:[1,.42,.10],cold:[.45,.80,1],light:[.68,.62,1]},UZ={sword:1.12,great:1.5,axe:1.1,mace:.95,hammer:1.35,spear:1.85,blades:.76,flail:.95,athame:.45,staff:1.15,lstaff:1.4,scepter:.9,wand:.5,twand:.5};
 const uc=new V3(),ka=new V3();let sonZ=null;
 function izler(dt){if(!SM)serKur();if(SM.parent!==scene)scene.add(SM);if(sonZ!==Z){sonZ=Z;for(const t of TR){t.n=0;t.e=null;}}
  /* oyuncu */{const t=TR[0],W=P.rig&&P.rig.weapon,X=VURUS997.X;let g=0;if(W&&W.visible&&!(P.roll>0)){const L=UZ[P.rig.wm498]||UZ[P.rig.wm10]||1;const M=X.cur&&X.mk!==S.mk?X.M:X.cur?null:W.matrixWorld;S.mk=X.mk;
     if(S.cur!==X.cur){S.cur=X.cur;t.n=0;t.x.set(0,-99,0);}/* yeni hamle eski izi devralmaz */
     if(!M){ekle(t,ka,uc,0,dt);}else{uc.set(0,0,L).applyMatrix4(M);ka.set(0,0,L*.22).applyMatrix4(M);const h=uc.distanceTo(t.x)/dt;t.x.copy(uc);if(X.cur&&VURUS997.savrulur())g=cl((h-(X.son.startsWith('s_kasirga')?4:12))/9,0,1);
     if(!g)for(let i=0;i<t.n;i++)t.y[i]+=dt*.9;/* kılıç durunca iz hızla söner */
     const sk=P.actSk;t.r=ER[sk&&sk.el]||ER.phys;yay(t,ka,uc,h<260?g:0,dt);}}else t.n=0;}
  /* vuran düşmanlar: en yakın birkaçı, silahlı eli ya da pençesi */let q=1;const kul=new Set();for(let i=1;i<IZ;i++){const t=TR[i];if(t.e&&(t.e.gone||t.e.dead||!t.e.rig||!(t.n||t.e.act))){t.e=null;t.n=0;}if(t.e)kul.add(t.e);}
  for(const e of Z.enemies){if(!e.act||e.dead||!(e.actDur>0)||kul.has(e)||!e.rig||!e.rig.B760||e.ally||Math.hypot(e.x-P.x,e.z-P.z)>9)continue;while(q<IZ&&TR[q].e)q++;if(q>=IZ)break;const t=TR[q];t.e=e;t.n=0;t.x.set(0,-99,0);}
  for(let i=1;i<IZ;i++){const t=TR[i],e=t.e;if(!e)continue;const N=e.rig.B760.N,b=N.handR||N.handL||N.head||N.cene;if(!b){t.e=null;continue;}ka.setFromMatrixPosition(b.matrixWorld);const L=typeof MOB1147!=='undefined'&&MOB1147.uclar&&e.rig.y760?MOB1147.uclar(e.rig).find(x=>N[x[0]]===b):null,sc=(e.d&&e.d.sc||1);
   if(L)uc.copy(L[1]).multiplyScalar(.85).applyMatrix4(b.matrixWorld);else{c0.set(ka.x-e.x,0,ka.z-e.z);const l=c0.length()||1;uc.copy(ka).addScaledVector(c0,.3*sc/l);uc.y+=.06*sc;c0.set(0,0,0);ka.y-=.12*sc;}
   const h=uc.distanceTo(t.x)/dt;t.x.copy(uc);const k=e.act&&e.actDur>0?e.actT/e.actDur:1,hh=e.hitAt>0&&e.hitAt<1?e.hitAt:.55;ekle(t,ka,uc,e.act&&k>hh*.72&&k<hh+.3&&h<90?cl((h-2.5)/6,0,1):0,dt);t.r=[1,.20,.08];}
  dok();}
 /* ---- temas ---- */
 let sonS=null;if(AK)ON.add('hit',(e,s,dmg,crit,o)=>{if(!on()||!e||!s||s.cosm||!(dmg>0)||e.dummy)return;try{e.v1150=performance.now();const sk=s.sk||{},tg=sk.tags||[],yakin=tg.includes('melee');sonV=T;if(!s.key||tg.includes('dot')||sk.a==='rain'||sk.a==='orbit')return;const l=Math.hypot(e.x-P.x,e.z-P.z)||1;e.k1150x=(e.x-P.x)/l;e.k1150z=(e.z-P.z)/l;
   const ilk=sonS!==s||performance.now()-kurT>120;if(!ilk)return;sonS=s;kur=e;kurT=performance.now();const agir=crit||s.combo>=2||s.fin436||(sk.cost||0)>0;
   if(yakin&&VURUS997.X.cur&&as.b<.02)as.t=agir?.12:.075;S.p=Math.max(S.p,agir?.13:.05);if(agir&&typeof VURUS428!=='undefined'&&yakin)VURUS428.stop(.13);}catch(x){dus(x);}},-3,'sahne1150');
 if(AK)XTICK.push(dt=>{if(!on()||!Z||!Z.enemies||!P||Z.kind==='town'){if(SM)SM.visible=false;DOLGU170.value=0;return;}try{const d=Math.max(.001,Math.min(.05,dt));kahraman();for(const e of Z.enemies){const m=e.rig&&e.rig.y760&&e.rig.y760.material;if(m&&!Array.isArray(m)&&!e.dead)dusman(e,m);}if(dt>.0025)izler(d);}catch(x){dus(x);}});
 return{AK,S,on,egri,borc,abart,abartE,savur,kanca};
})();
