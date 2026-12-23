/* 904 · Işık havuzları ve kor (gece 3/10): her meşale, mangal ve mum (Z.lights) zemine titreyen sıcak bir ışık havuzu bırakır,
 alevden kor kıvılcımları yükselir. Gerçek ışık havuzu (LP) yalnız en yakın birkaç kaynağı yakıyordu; uzaktaki alevler sönük duruyordu.
 Hepsi iki çizim çağrısı: zemin havuzları tek InstancedMesh (eklemeli karışım), korlar tek Points; titreme ve yükselme köşe gölgelendiricide.
 Yeni dinamik ışık yok, kare başı new/DOM yok, LOW'da kapalı. Kapatma: ?c904=0. */
const HAVUZ904=(()=>{
 const off=/[?&]c904=0/.test(location.search),MAX=200,KOR=6;
 const S={z:null,n:-1,m:null,k:null,u:null,err:0,t:0,nt:{value:1}};
 const on=()=>!off&&SET.q!=='low'&&!(typeof renderSafe03!=='undefined'&&renderSafe03);
 function mk(){if(S.m)return;const U={T:{value:0},nt:S.nt};S.u=U;
  const g=new THREE.PlaneGeometry(2,2);g.rotateX(-Math.PI/2);const ph=new THREE.InstancedBufferAttribute(new Float32Array(MAX),1);g.setAttribute('ph',ph);
  const mat=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,
   vertexShader:`uniform float T;attribute float ph;varying vec2 vU;varying vec3 vC;varying float vF;void main(){vU=uv*2.-1.;
#ifdef USE_INSTANCING_COLOR
vC=instanceColor;
#else
vC=vec3(1.,.55,.2);
#endif
vF=.82+.1*sin(T*8.7+ph*6.)+.08*sin(T*15.3+ph*11.);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float nt;varying vec2 vU;varying vec3 vC;varying float vF;void main(){float r=length(vU);float a=pow(max(0.,1.-r),2.2)*vF*nt;gl_FragColor=vec4(vC*a,1.);}`});
  S.m=new THREE.InstancedMesh(g,mat,MAX);S.m.count=0;S.m.frustumCulled=false;S.m.renderOrder=2;S.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  S.m.setColorAt(0,new THREE.Color(1,1,1));
  const kg=new THREE.BufferGeometry(),kp=new Float32Array(MAX*KOR*3),ks=new Float32Array(MAX*KOR),kc=new Float32Array(MAX*KOR*3);
  kg.setAttribute('position',new THREE.BufferAttribute(kp,3));kg.setAttribute('s',new THREE.BufferAttribute(ks,1));kg.setAttribute('cc',new THREE.BufferAttribute(kc,3));
  kg.boundingSphere=new THREE.Sphere(new THREE.Vector3(),1e5);kg.setDrawRange(0,0);
  S.k=new THREE.Points(kg,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,toneMapped:false,
   vertexShader:`uniform float T;attribute float s;attribute vec3 cc;varying float vA;varying vec3 vC;void main(){float t=fract(T*(.22+.18*s)+s*7.);
vec3 p=position+vec3(sin(t*6.+s*30.)*.25*t,t*2.4,cos(t*5.+s*21.)*.25*t);vA=sin(t*3.1416)*(.6+.4*s);vC=cc;vec4 mv=modelViewMatrix*vec4(p,1.);
gl_PointSize=(1.6+2.2*s)*(1.-t*.6)*90./max(1.,-mv.z);gl_Position=projectionMatrix*mv;}`,
   fragmentShader:`varying float vA;varying vec3 vC;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(vC*smoothstep(.5,0.,r)*vA*1.6,1.);}`}));
  S.k.frustumCulled=false;S.k.renderOrder=3;scene.add(S.m);scene.add(S.k);}
 const M=new THREE.Matrix4(),Cc=new THREE.Color(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),SC=new THREE.Vector3();
 function build(){const z=Z;S.z=z;const L=(z&&z.lights)||[];S.n=L.length;let n=0;const kp=S.k.geometry.attributes.position.array,ks=S.k.geometry.attributes.s.array,kc=S.k.geometry.attributes.cc.array,ph=S.m.geometry.attributes.ph.array;
  for(const l of L){if(n>=MAX)break;if(!l||!isFinite(l.x)||l.kem||l.r>14)continue;const r=Math.max(1.6,Math.min(4.2,(l.r||6)*.55)),it=Math.min(1.4,(l.i||1)*.32);
   V.set(l.x,.035+n*.0004,l.z);SC.set(r,1,r);M.compose(V,Q,SC);S.m.setMatrixAt(n,M);Cc.set(l.c==null?0xff8a3a:l.c);Cc.multiplyScalar(it*(MOBILE?.8:1));S.m.setColorAt(n,Cc);ph[n]=Math.random()*6.283;
   Cc.set(l.c==null?0xff8a3a:l.c);for(let k=0;k<KOR;k++){const j=n*KOR+k;kp[j*3]=l.x+(Math.random()-.5)*.25;kp[j*3+1]=(l.y||.6)+.15;kp[j*3+2]=l.z+(Math.random()-.5)*.25;ks[j]=Math.random();kc[j*3]=Cc.r;kc[j*3+1]=Cc.g*.8;kc[j*3+2]=Cc.b*.6;}
   n++;}
  S.m.count=n;S.m.instanceMatrix.needsUpdate=true;if(S.m.instanceColor)S.m.instanceColor.needsUpdate=true;S.m.geometry.attributes.ph.needsUpdate=true;
  const g=S.k.geometry;g.attributes.position.needsUpdate=g.attributes.s.needsUpdate=g.attributes.cc.needsUpdate=true;g.setDrawRange(0,n*KOR*((typeof FGOV!=='undefined'&&FGOV.lv>=3)||MOBILE?.5:1)|0);}
 if(!off)XTICK.push(dt=>{try{if(!on()||!Z){if(S.m)S.m.visible=S.k.visible=false;return;}mk();S.m.visible=S.k.visible=true;
  S.t-=dt;if(Z!==S.z||(S.t<=0&&(Z.lights||[]).length!==S.n)){S.t=1;build();}else if(S.t<=0)S.t=1;S.u.T.value=(S.u.T.value+dt)%1000;}catch(e){if(++S.err<3)console.warn('havuz904',e);}});
 return {S,on,build};
})();
