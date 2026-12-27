/* 904 · Işık havuzları ve kor (gece 3/10): her meşale, mangal ve mum (Z.lights) zemine titreyen sıcak bir ışık havuzu bırakır,
 alevden kor kıvılcımları yükselir. Gerçek ışık havuzu (LP) yalnız en yakın birkaç kaynağı yakıyordu; uzaktaki alevler sönük duruyordu.
 Hepsi iki çizim çağrısı: zemin havuzları tek InstancedMesh (eklemeli karışım), korlar tek Points; titreme ve yükselme köşe gölgelendiricide.
 Yeni dinamik ışık yok, kare başı new/DOM yok, LOW'da kapalı. Kapatma: ?c904=0.
 Havuz yalnız zemine düşer: duvara ya da boşluğa gelince kesilir (eskiden uçurumun üstünde havada duran ışık lekesi görünüyordu). Sınır kurulumda ızgaradan bir kez ölçülür. */
const HAVUZ904=(()=>{
 const off=/[?&]c904=0/.test(location.search),MAX=200,KOR=6;
 const S={z:null,n:-1,m:null,k:null,u:null,err:0,t:0,nt:{value:1}};
 const on=()=>!off&&SET.q!=='low'&&!(typeof renderSafe03!=='undefined'&&renderSafe03);
 function mk(){if(S.m)return;const U={T:{value:0},nt:S.nt};S.u=U;
  const g=new THREE.PlaneGeometry(2,2);g.rotateX(-Math.PI/2);const ph=new THREE.InstancedBufferAttribute(new Float32Array(MAX),1);g.setAttribute('ph',ph);g.setAttribute('sn',new THREE.InstancedBufferAttribute(new Float32Array(MAX*4),4));
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,
   vertexShader:`uniform float T;attribute float ph;attribute vec4 sn;varying vec4 vS;varying vec2 vU;varying vec3 vC;varying float vF;void main(){vU=position.xz;vS=sn;
#ifdef USE_INSTANCING_COLOR
vC=instanceColor;
#else
vC=vec3(1.,.55,.2);
#endif
vF=.82+.1*sin(T*8.7+ph*6.)+.08*sin(T*15.3+ph*11.);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float nt;varying vec4 vS;varying vec2 vU;varying vec3 vC;varying float vF;void main(){float r=length(vU);float a=pow(max(0.,1.-r),2.2)*vF*nt;vec4 q=vec4(vU.x-vS.x,vS.y-vU.x,vU.y-vS.z,vS.w-vU.y);a*=smoothstep(-.05,.06,min(min(q.x,q.y),min(q.z,q.w)));gl_FragColor=vec4(vC*a,1.);}`});
  S.m=new THREE.InstancedMesh(g,mat,MAX);S.m.count=0;S.m.frustumCulled=false;S.m.renderOrder=2;S.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  S.m.setColorAt(0,new THREE.Color(1,1,1));
  for(const a of [S.m.instanceMatrix,S.m.instanceColor,ph,g.attributes.sn])a.onUpload(PSys.uploaded);
  const kg=new THREE.BufferGeometry(),kp=new Float32Array(MAX*KOR*3),ks=new Float32Array(MAX*KOR),kc=new Float32Array(MAX*KOR*3);
  kg.setAttribute('position',new THREE.BufferAttribute(kp,3));kg.setAttribute('s',new THREE.BufferAttribute(ks,1));kg.setAttribute('cc',new THREE.BufferAttribute(kc,3));
  for(const a of [kg.attributes.position,kg.attributes.s,kg.attributes.cc])a.onUpload(PSys.uploaded);
  kg.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e5);kg.setDrawRange(0,0);
  S.k=new THREE.Points(kg,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,
   vertexShader:`uniform float T;attribute float s;attribute vec3 cc;varying float vA;varying vec3 vC;void main(){float t=fract(T*(.22+.18*s)+s*7.);
vec3 p=position+vec3(sin(t*6.+s*30.)*.25*t,t*2.4,cos(t*5.+s*21.)*.25*t);vA=sin(t*3.1416)*(.6+.4*s);vC=cc;vec4 mv=modelViewMatrix*vec4(p,1.);
gl_PointSize=(1.6+2.2*s)*(1.-t*.6)*90./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*smoothstep(.5,0.,r)*vA*1.6,1.);}`}));
  S.k.frustumCulled=false;S.k.renderOrder=3;scene.add(S.m);scene.add(S.k);}
 const M=new THREE.Matrix4(),Cc=new THREE.Color(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),SC=new THREE.Vector3();
 /* ışığın dört yönde kaç metre zemini var (yarıçap biriminde) */
 const SN=[-2,2,-2,2];
 function sinir(z,x,y,r){SN[0]=SN[2]=-2;SN[1]=SN[3]=2;const g=z.grid,W=z.W,H=z.H;if(z.kind!=='dungeon'||!g||!W)return SN;const ze=(i,j)=>i>=0&&j>=0&&i<W&&j<H&&g[j*W+i]===0;let i=Math.floor(x),j=Math.floor(y);
  if(!ze(i,j)){let b=9,a=i,c=j;for(let q=-1;q<2;q++)for(let k=-1;k<2;k++)if(ze(i+k,j+q)){const d=Math.hypot(i+k+.5-x,j+q+.5-y);if(d<b){b=d;a=i+k;c=j+q;}}if(b>8){SN.fill(0);return SN;}i=a;j=c;}/* yakınında zemin yoksa leke de yok */
  const n=Math.ceil(r)+1;let k=0;while(k<n&&ze(i-k-1,j))k++;SN[0]=(i-k-x)/r;k=0;while(k<n&&ze(i+k+1,j))k++;SN[1]=(i+k+1-x)/r;k=0;while(k<n&&ze(i,j-k-1))k++;SN[2]=(j-k-y)/r;k=0;while(k<n&&ze(i,j+k+1))k++;SN[3]=(j+k+1-y)/r;return SN;}
 function build(){const z=Z,sa=S.m.geometry.attributes.sn;S.z=z;const L=(z&&z.lights)||[];S.n=L.length;let n=0;const kp=S.k.geometry.attributes.position.array,ks=S.k.geometry.attributes.s.array,kc=S.k.geometry.attributes.cc.array,ph=S.m.geometry.attributes.ph.array;
  for(const l of L){if(n>=MAX)break;if(!l||!isFinite(l.x)||!isFinite(l.z)||l.kem||l.r>14)continue;const r=Math.max(1.6,Math.min(4.2,(l.r||6)*.55)),it=Math.min(1.4,(l.i||1)*.32);
   V.set(l.x,.035+n*.0004,l.z);SC.set(r,1,r);M.compose(V,Q,SC);S.m.setMatrixAt(n,M);Cc.set(l.c==null?0xff8a3a:l.c);Cc.multiplyScalar(it*(MOBILE?.8:1)*(z.kind==='town'&&!KAPALI1086?.6:1));if(typeof GORUNUM1035!=='undefined')GORUNUM1035.havuz(z,Cc);S.m.setColorAt(n,Cc);ph[n]=Math.random()*6.283;sa.array.set(sinir(z,l.x,l.z,r),n*4);
   Cc.set(l.c==null?0xff8a3a:l.c);for(let k=0;k<KOR;k++){const j=n*KOR+k;kp[j*3]=l.x+(Math.random()-.5)*.25;kp[j*3+1]=(l.y||.6)+.15;kp[j*3+2]=l.z+(Math.random()-.5)*.25;ks[j]=Math.random();kc[j*3]=Cc.r;kc[j*3+1]=Cc.g*.8;kc[j*3+2]=Cc.b*.6;}
   n++;}
  S.m.count=n;
  const g=S.k.geometry;
  // Upload only populated slots; keep pending ranges until the renderer consumes them.
  if(n){PSys.dirty(S.m.instanceMatrix,0,n*16);PSys.dirty(S.m.instanceColor,0,n*3);
   PSys.dirty(S.m.geometry.attributes.ph,0,n);PSys.dirty(sa,0,n*4);
   PSys.dirty(g.attributes.position,0,n*KOR*3);PSys.dirty(g.attributes.s,0,n*KOR);PSys.dirty(g.attributes.cc,0,n*KOR*3);}
  g.setDrawRange(0,n*KOR*((typeof FGOV!=='undefined'&&FGOV.lv>=3)||MOBILE?.5:1)|0);}
 if(!off)XTICK.push(dt=>{try{if(!on()||!Z){if(S.m)S.m.visible=S.k.visible=false;return;}mk();S.m.visible=S.k.visible=true;
  S.t-=dt;if(Z!==S.z||(S.t<=0&&(Z.lights||[]).length!==S.n)){S.t=1;build();}else if(S.t<=0)S.t=1;S.u.T.value=(S.u.T.value+dt)%1000;}catch(e){if(++S.err<3)console.warn('havuz904',e);}});
 return {S,on,build};
})();
