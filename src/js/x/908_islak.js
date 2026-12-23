/* 908 · Islak ve karlı dünya (gece 5/10): 902'nin havasına zemin karşılığı.
 Yağmurda: zemine düşen damlaların halka dalgaları (CPU'suz: konum her döngüde köşe gölgelendiricide yeniden çekilir) ve gökyüzünü
 yansıtan parlak su birikintileri, içlerinde dalga halkaları. Karda ve yağmurda: oyuncunun ardında kalan ve yavaşça silinen ayak izleri.
 Hepsi en çok 3 çizim, yalnız hava varken; kare başı new/DOM yok, LOW'da kapalı. Kapatma: ?c908=0. */
const ISLAK908=(()=>{
 const off=/[?&]c908=0/.test(location.search),NR=90,NB=36,NF=72;
 const S={rip:null,pud:null,ft:null,U:{T:{value:0},C:{value:new THREE.Vector3()},wet:{value:0},snow:{value:0}},k:'',z:null,cx:1e9,cz:1e9,fi:0,lx:0,lz:0,side:0,err:0};
 const on=()=>!off&&SET.q!=='low'&&typeof GOK902!=='undefined'&&GOK902.on();
 function inst(geo,mat,n,ro){const m=new THREE.InstancedMesh(geo,mat,n);m.frustumCulled=false;m.renderOrder=ro;m.visible=false;m.instanceMatrix.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);scene.add(m);return m;}
 function mk(){if(S.rip)return;const U=S.U;
  const q=new THREE.PlaneGeometry(1,1);q.rotateX(-Math.PI/2);
  const ph=new Float32Array(NR);for(let i=0;i<NR;i++)ph[i]=Math.random();const rq=q.clone();rq.setAttribute('ph',new THREE.InstancedBufferAttribute(ph,1));
  S.rip=inst(rq,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false,fog:false,
   vertexShader:`uniform float T,wet;uniform vec3 C;attribute float ph;varying vec2 vU;varying float vT;
float h(float n){return fract(sin(n)*43758.5453);}
void main(){float c=T*1.7+ph*13.;float cyc=floor(c);vT=fract(c);float s=ph*91.+cyc*7.13;vec2 o=vec2(h(s),h(s+3.7))*2.-1.;
vec3 p=vec3(C.x+o.x*11.,.045,C.z+o.y*8.);float sc=(.3+.7*vT)*(.35+.4*h(s+1.1))*.55*step(.01,wet);vU=uv*2.-1.;
gl_Position=projectionMatrix*viewMatrix*vec4(p+position*sc,1.);}`,
   fragmentShader:`uniform float wet;varying vec2 vU;varying float vT;void main(){float r=length(vU);float ring=smoothstep(.12,0.,abs(r-.82))+smoothstep(.1,0.,abs(r-.5))*.45*(1.-vT);
float a=ring*(1.-vT)*wet*.32*step(r,1.);gl_FragColor=vec4(vec3(.62,.7,.8)*a,1.);}`}),NR,4);
  const bq=q.clone();const bp=new Float32Array(NB);for(let i=0;i<NB;i++)bp[i]=Math.random();bq.setAttribute('ph',new THREE.InstancedBufferAttribute(bp,1));
  S.pud=inst(bq,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,toneMapped:false,fog:false,
   vertexShader:`attribute float ph;varying vec2 vU;varying float vP;varying vec3 vW;void main(){vU=uv*2.-1.;vP=ph;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`uniform float T,wet;varying vec2 vU;varying float vP;varying vec3 vW;
float n2(vec2 p){return sin(p.x*3.1+vP*20.)*sin(p.y*2.7+vP*11.)*.5+.5;}
void main(){vec2 u=vU;float r=length(u*vec2(1.,1.25))+ (n2(u*2.)-.5)*.35;if(r>1.)discard;float edge=smoothstep(1.,.75,r);
float g=fract(T*.9+vP*5.);vec2 c=vec2(sin(vP*40.),cos(vP*31.))*.35;float rr=length(u-c);float ring=smoothstep(.06,0.,abs(rr-g*.6))*(1.-g);
float sky=.5+.5*sin(vW.x*.15+vW.z*.11+T*.2);vec3 col=mix(vec3(.015,.018,.025),vec3(.11,.13,.17),sky*.7)+vec3(.45,.5,.6)*ring*.45+vec3(.5,.55,.65)*pow(max(0.,sky-.75)*4.,3.)*.25*edge;
gl_FragColor=vec4(col,edge*.5*wet);}`}),NB,3);
  const fb=new Float32Array(NF).fill(-99);const fq=q.clone();fq.setAttribute('bt',new THREE.InstancedBufferAttribute(fb,1));fq.attributes.bt.setUsage(THREE.DynamicDrawUsage).onUpload(PSys.uploaded);
  S.ft=inst(fq,new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,toneMapped:false,fog:false,
   vertexShader:`uniform float T;attribute float bt;varying vec2 vU;varying float vA;void main(){vU=uv*2.-1.;vA=clamp(1.-(T-bt)/18.,0.,1.);gl_Position=projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float snow,wet;varying vec2 vU;varying float vA;void main(){vec2 u=vU*vec2(1.7,1.);float a=smoothstep(1.,.6,length(u-vec2(0.,.25)))+smoothstep(.75,.4,length(u*vec2(1.,1.6)+vec2(0.,.55)));
a=min(a,1.)*vA;vec3 c=mix(vec3(.05,.05,.06),vec3(.55,.6,.7),snow);gl_FragColor=vec4(c,a*(snow*.5+wet*.35));}`}),NF,3);
  for(let i=0;i<NR;i++)S.rip.setMatrixAt(i,new THREE.Matrix4());S.rip.count=NR;S.ft.count=NF;for(let i=0;i<NF;i++)S.ft.setMatrixAt(i,new THREE.Matrix4().makeScale(0,0,0));}
 const M=new THREE.Matrix4(),Q=new THREE.Quaternion(),V=new THREE.Vector3(),SC=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
 function freeAt(x,z){try{return typeof blocked!=='function'||!blocked(x,z,.6);}catch(e){return true;}}
 function puddles(){let n=0;S.cx=P.x;S.cz=P.z;for(let t=0;t<NB*3&&n<NB;t++){const x=P.x+(Math.random()*2-1)*16,z=P.z+(Math.random()*2-1)*12;if(!freeAt(x,z))continue;
  const s=.8+Math.random()*1.6;V.set(x,.032+n*.0003,z);Q.setFromAxisAngle(Y,Math.random()*6.28);SC.set(s*(1+Math.random()*.6),1,s);M.compose(V,Q,SC);S.pud.setMatrixAt(n++,M);}
  S.pud.count=n;if(n)PSys.dirty(S.pud.instanceMatrix,0,n*16);}
 function step(){const d=Math.hypot(P.x-S.lx,P.z-S.lz);if(d<.55)return;const a=Math.atan2(P.x-S.lx,P.z-S.lz);S.lx=P.x;S.lz=P.z;S.side^=1;
  const sx=Math.cos(a)*(S.side?.13:-.13),sz=-Math.sin(a)*(S.side?.13:-.13);V.set(P.x+sx,.036,P.z+sz);Q.setFromAxisAngle(Y,a);SC.set(.2,1,.32);M.compose(V,Q,SC);
  const i=S.fi=(S.fi+1)%NF;S.ft.setMatrixAt(i,M);PSys.dirty(S.ft.instanceMatrix,16*i,16*(i+1));const bt=S.ft.geometry.attributes.bt;bt.array[i]=S.U.T.value;PSys.dirty(bt,i,i+1);}
 if(!off)XTICK.push(dt=>{try{const k=on()&&GOK902.S.k||'';if(!k&&!S.rip)return;mk();const U=S.U;const rain=k==='yagmur'||k==='firtina',snow=k==='kar';
  U.wet.value+=((rain?1:0)-U.wet.value)*Math.min(1,dt*.5);U.snow.value+=((snow?1:0)-U.snow.value)*Math.min(1,dt*.5);
  const vis=U.wet.value>.02||U.snow.value>.02;S.rip.visible=U.wet.value>.02;S.pud.visible=U.wet.value>.02&&!(typeof ISLAK697!=='undefined'&&ISLAK697.on());S.ft.visible=vis&&!P.dead;if(!vis)return;
  U.T.value=(U.T.value+dt)%5000;U.C.value.set(P.x,0,P.z);if(Z!==S.z||Math.hypot(P.x-S.cx,P.z-S.cz)>12){S.z=Z;puddles();}
  if(k&&!P.dead)step();}catch(e){if(++S.err<3)console.warn('islak908',e);}});
 return {S,on};
})();
