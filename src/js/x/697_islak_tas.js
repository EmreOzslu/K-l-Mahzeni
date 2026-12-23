/* 697 · Islak taş ve yaşayan Kül Kuyusu.
    yansıma  her fener, ocak ve pencere ıslak taşta kameraya uzanan gerçek bir ışık yolu bırakır: kare başına yansıma ışını hesaplanır, su birikintisi
             ve taş arası kırar, yağmurda halkalar titretir. Tek örnekli çizim (en çok 40 fener). Zemin olmayan yere (uçurum, duvar) düşmez.
    kuyu     kasabanın ortasındaki kuyunun iç duvarı düz soluk bir silindirdi; artık aşağı inen taş halkalar, sarmal merdiven, oyuk kandiller
             ve dipte dönen kor girdabı var; ağzından ince bir ışık ve kül yükselir.
   Işık kaynağı eklenmez. LOW'da ve FGOV ≥3'te yansıma kapanır. Kapatma: SET.islak697=false ya da ?c697=0. */
const ISLAK697=(()=>{
 const T3=THREE,off=/[?&]c697=0\b/.test(location.search),MAX=40,S={m:null,z:null,t:0,n:0,err:0,px:1e9,pz:0,ky:null,L:[]},U={t:{value:0},iz:{value:null},wh:{value:new T3.Vector2(1,1)},gu:{value:1},yg:{value:0}};
 const on=()=>!off&&SET.islak697!==false,yn=()=>on()&&!LOW&&FGOV.lv<3;
 const GL=`uniform float t;float h1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`;
 function kur(){const g=new T3.InstancedBufferGeometry(),q=new T3.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;S.a=new T3.InstancedBufferAttribute(new Float32Array(MAX*4),4);S.b=new T3.InstancedBufferAttribute(new Float32Array(MAX*4),4);for(const a of [S.a,S.b])a.setUsage(T3.DynamicDrawUsage);g.setAttribute('ga',S.a);g.setAttribute('gb',S.b);
  const m=new T3.ShaderMaterial({transparent:true,depthWrite:false,side:T3.DoubleSide,blending:T3.AdditiveBlending,uniforms:U,
   /* ga: fener x,y,z ve zemin yüksekliği · gb: renk (güçle çarpılmış), titreme evresi */
   vertexShader:`attribute vec4 ga,gb;varying vec3 w,l;varying vec4 c;void main(){l=ga.xyz;c=gb;w=vec3(ga.x+position.x*4.4,ga.w+.03,ga.z+3.1+position.y*8.6);vec4 q=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*q;q.xyz*=1.-.35/length(q.xyz);vec4 o=projectionMatrix*q;gl_Position.z=o.z/o.w*gl_Position.w;}`,
   fragmentShader:GL+`uniform sampler2D iz;uniform vec2 wh;uniform float gu,yg;varying vec3 w,l;varying vec4 c;void main(){if(texture2D(iz,w.xz/wh).r<.5)discard;vec2 p=w.xz;
    float a=n1(p*3.1),b=n1(p*8.7+4.),gl=smoothstep(.42,.72,n1(p*.55+9.)*.65+a*.35);/* birikinti */
    vec2 e=(vec2(n1(p*6.+t*.25),n1(p*6.+17.-t*.22))-.5)*mix(.17,.035,gl)+(vec2(b,n1(p*8.7+31.))-.5)*mix(.13,.0,gl);
    if(yg>.0){vec2 g=p*1.5,i=floor(g),f=fract(g)-.5-(vec2(h1(i),h1(i+7.))-.5)*.4;float r=length(f),k=fract(t*1.15+h1(i+3.)*9.);e+=f/max(r,.02)*sin((r-k*.5)*42.)*exp(-pow((r-k*.5)*13.,2.))*(1.-k)*.13*yg*step(.35,h1(i+floor(t*1.15+h1(i+3.)*9.)));}
    vec3 V=normalize(cameraPosition-w),N=normalize(vec3(e.x,1.,e.y)),R=reflect(-V,N),d=l-w;float u=max(0.,dot(d,R));vec3 q=w+R*u-l;float f=.22+.78*pow(1.-max(0.,dot(N,V)),2.);
    float s=exp(-q.x*q.x/mix(.16,.05,gl)-q.y*q.y/mix(2.1,.5,gl)-q.z*q.z*.35)*mix(.5,1.25,gl)+.16*exp(-q.x*q.x*1.1-q.y*q.y*.25);
    s*=f*(.82+.18*sin(t*6.3+c.w*7.))*smoothstep(-1.2,.2,w.z-l.z)*smoothstep(2.2,1.2,abs(w.x-l.x))*smoothstep(7.4,4.5,w.z-l.z);if(s<.004)discard;gl_FragColor=vec4(c.rgb*s*gu,1.);}`});
  const o=S.m=new T3.Mesh(g,m);o.frustumCulled=false;o.renderOrder=1;o.name='islak697';o.userData.keep12=1;g.instanceCount=0;scene.add(o);}
 function izKur(z){const W=z.W,H=z.H,d=new Uint8Array(W*H*4);for(let i=0;i<W*H;i++)d[i*4]=z.grid[i]===0?255:0;if(U.iz.value)U.iz.value.dispose();const x=U.iz.value=new T3.DataTexture(d,W,H);x.needsUpdate=true;U.wh.value.set(W,H);}
 const C=new T3.Color(),yak=(a,b)=>a.q697-b.q697;
 function sec(){S.px=P.x;S.pz=P.z;const L=S.L;L.length=0;for(const l of Z.lights||[]){if(!isFinite(l.x)||!isFinite(l.z)||!(l.i>0))continue;const q=(l.x-P.x)**2+(l.z-P.z)**2;if(q>620)continue;l.q697=q;L.push(l);}L.sort(yak);const n=Math.min(MAX,L.length),A=S.a.array,B=S.b.array;
  for(let i=0;i<n;i++){const l=L[i],k=i*4,y=typeof gY10==='function'?gY10(l.x,l.z+1):0;A[k]=l.x;A[k+1]=y+Math.max(.7,l.y||1.6);A[k+2]=l.z;A[k+3]=y;C.setHex(l.c||0xffb060).convertSRGBToLinear();const g=Math.min(1.5,.35+(l.i||1)*.42);B[k]=C.r*g;B[k+1]=C.g*g;B[k+2]=C.b*g;B[k+3]=(l.x*7+l.z*3)%6.28;}
  S.n=n;S.m.geometry.instanceCount=n;S.a.needsUpdate=S.b.needsUpdate=true;}
 /* ---------- kuyu ---------- */
 function kuyu(){let t=null,halka=[];TOWN.group.traverse(o=>{if(!o.isMesh||!o.geometry||!o.geometry.parameters)return;const p=o.geometry.parameters;if(p.radiusTop===3.55&&p.height===12.5)t=o;else if(p.radius===3.48||p.innerRadius===2.2&&p.outerRadius===3.4)halka.push(o);});if(!t)return S.ky=0;
  const x=t.position.x||K21.cx,z=t.position.z||K21.cz,g=S.ky=new T3.Group();g.name='kuyu697';for(const o of halka)o.layers.set(31);
  t.material=new T3.ShaderMaterial({side:T3.BackSide,uniforms:U,vertexShader:`varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:GL+`varying vec3 p;void main(){float A=atan(p.z,p.x)/6.28318+.5,D=6.25-p.y;/* taş sıraları */float r=D*2.1,ro=floor(r);vec2 b=vec2(A*30.+mod(ro,2.)*.5,r),i=floor(b),f=abs(fract(b)-.5);float dz=smoothstep(.5,.4,max(f.x,f.y)),ta=.55+.45*h1(i)+.35*(n1(vec2(A*160.,D*7.))-.5);
    vec3 c=vec3(.026,.0145,.0075)*ta*mix(.3,1.,dz);/* sarmal merdiven: basamak gölgesi ve üstünde ışık */float s=fract(A*1.-D*.19),st=smoothstep(.0,.02,s)*smoothstep(.16,.12,s);c=mix(c,vec3(.005,.003,.002),st*.9);c+=vec3(.16,.07,.022)*smoothstep(.2,.17,s)*smoothstep(.155,.165,s);
    /* oyuk kandiller, merdiven boyunca */float q=(A-D*.19)*1.,k=A*9.,j=floor(k);vec2 e=vec2((fract(k)-.5)*2.4,(fract(A-D*.19+.0)-.42)*5.2);float an=.75+.25*sin(t*(5.+h1(vec2(j,1.))*4.)+j*3.),ka=exp(-dot(e,e)*9.);c+=vec3(2.3,.95,.26)*ka*an*.75+vec3(.5,.19,.05)*exp(-dot(e,e)*1.6)*an*.4*ta;
    /* dipten vuran kor ve yüzeyde titreşen ışık */float de=smoothstep(1.2,10.5,D);c+=vec3(1.7,.40,.055)*de*de*(.55+.45*n1(vec2(A*22.,D*1.6+t*1.4)))*ta*.75;gl_FragColor=vec4(c,1.);}`});
  const ek=(geo,o)=>{const m=new T3.Mesh(geo,new T3.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T3.DoubleSide,...o}));m.frustumCulled=false;m.userData.keep12=1;g.add(m);return m;};
  const d=ek(new T3.CircleGeometry(3.5,40),{transparent:false,depthWrite:true,vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:GL+`varying vec2 v;void main(){float r=length(v)/3.5,A=atan(v.y,v.x);vec2 q=vec2(A*2.+3.2/(r+.25)-t*.5,r*4.-t*.35);float c1=cos(q.x),s1=sin(q.x);vec2 u=vec2(c1,s1)*(r*3.+.6);float n=n1(u*1.4+t*.1)*.6+n1(u*3.7-t*.2)*.4,y=smoothstep(.44,.72,n);vec3 c=mix(vec3(.05,.014,.005),vec3(2.2,.62,.10),y*y)+vec3(2.6,1.1,.3)*exp(-r*r*9.)*(.7+.3*sin(t*1.7));c+=vec3(3.,1.5,.5)*step(.985,h1(floor(u*9.+floor(t*3.))))*y;gl_FragColor=vec4(c*smoothstep(1.02,.6,r+.0)+vec3(.12,.034,.007),1.);}`});d.rotation.x=-Math.PI/2;d.position.y=-9.6;
  const h=ek(new T3.CylinderGeometry(4.1,3.1,6.4,36,1,true),{blending:T3.AdditiveBlending,vertexShader:`varying vec2 v;varying float k;void main(){v=uv;vec3 n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);k=abs(dot(n,normalize(-q.xyz)));gl_Position=projectionMatrix*q;}`,fragmentShader:GL+`varying vec2 v;varying float k;void main(){float n=n1(vec2(v.x*22.+t*.07,v.y*1.1-t*.22))*.6+n1(vec2(v.x*51.-t*.1,v.y*2.4-t*.4))*.4;gl_FragColor=vec4(vec3(.55,.17,.03)*pow(1.-v.y,2.4)*smoothstep(0.,.06,v.y)*smoothstep(.0,.65,k)*(.25+n)*.42,1.);}`});h.position.y=2.6;h.renderOrder=6;
  {const N=70,p=[],q=[];for(let i=0;i<N;i++){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*2.9;p.push(Math.cos(a)*r,0,Math.sin(a)*r);q.push(Math.random(),.4+Math.random()*.8,Math.random()*6.28,Math.random());}const b=new T3.BufferGeometry();b.setAttribute('position',new T3.Float32BufferAttribute(p,3));b.setAttribute('q',new T3.Float32BufferAttribute(q,4));
   const o=new T3.Points(b,new T3.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,blending:T3.AdditiveBlending,vertexShader:`attribute vec4 q;uniform float t;varying float k;varying float s;void main(){float f=fract(q.x+t*.075*q.y);vec3 p=position;p.y=-8.+f*14.;float a=t*.35*q.y+q.z;p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz*(1.-.3*f)+vec2(sin(t+q.z),cos(t*.8+q.z))*.3*f;k=smoothstep(0.,.1,f)*smoothstep(1.,.6,f)*(.6+.4*sin(t*6.*q.y+q.z*4.));s=q.w;vec4 e=modelViewMatrix*vec4(p,1.);gl_PointSize=clamp(70.*(.6+q.w)/-e.z,1.5,9.);gl_Position=projectionMatrix*e;}`,fragmentShader:`varying float k,s;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(mix(vec3(2.2,.75,.16),vec3(1.4,1.,.6),s)*smoothstep(.5,.1,r)*k,1.);}`}));o.frustumCulled=false;o.renderOrder=6;o.userData.keep12=1;g.add(o);}
  g.position.set(x,0,z);g.userData.terFixed285=1;TOWN.group.add(g);S.kx=x;S.kz=z;}
 XTICK.push(dt=>{if(S.err||!Z||!P||MODE!=='play'){if(S.m)S.m.visible=false;return;}
  try{const a=yn();U.t.value+=dt;if(U.t.value>2000)U.t.value=0;
   if(Z===TOWN&&S.ky===null&&on()&&!(typeof KUY837!=='undefined'&&SB830.acik(837)&&SB830.on())&&typeof K21!=='undefined'&&K21.on)kuyu();
   if(S.ky)S.ky.visible=Math.abs(P.x-S.kx)<30&&Math.abs(P.z-S.kz)<30;
   if(!a||!Z.grid){if(S.m)S.m.visible=false;return;}if(!S.m)kur();S.t-=dt;
   if(S.z!==Z){S.z=Z;izKur(Z);S.t=0;const hv=typeof HAVUZ904!=='undefined'?.62:1;U.gu.value=(Z.kind==='town'?1.15:.8)*hv;U.yg.value=Z.kind==='town'?1:0;}
   if(S.t<=0||Math.abs(P.x-S.px)+Math.abs(P.z-S.pz)>4){S.t=1;sec();}S.m.visible=S.n>0;
  }catch(e){S.err=1;console.warn('c697',e);if(S.m)S.m.visible=false;}});
 return {S,U,on};
})();
