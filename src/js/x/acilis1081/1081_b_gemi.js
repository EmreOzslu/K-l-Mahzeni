/* 1081 · Gemi sahnesi: ambar → güverte → kıyı. Kendi THREE.Scene'i, ışıkları ve kaynakları vardır; bitince hepsi atılır.
   Gemi yereli: +x pruva, +z sancak, güverte y=1,5, kıç üstü y=3,62 (tools/blender/acilis/gemi.py ile aynı ölçüler). */
const GEMI1081={
 en:x=>x>0?3.25*Math.pow(Math.max(0,1-Math.pow(Math.abs(x/12.9),3)),.62):3.25*(1-.40*Math.pow(Math.abs(x/12),2.6)),
 ust:x=>x>0?2.66+1.25*Math.pow(x/12.6,2.4):2.66+.55*(x/12)*(x/12),G:1.5,K:3.62,
 /* güverte + sancak merdiveni */
 yer(x,z){if(x<-4.02&&x>-5.84&&z>1.9&&z<2.95)return 1.5+Math.min(9,Math.max(0,Math.floor((-4.02-x)/.191)+1))*.2355;return 1.5;},
 yerUst:()=>3.62};
/* gemi ağacı ve kasaba yapıları için ortak malzeme: tek dokuda ton (rgb), ortam gölgesi (a); ıslaklık yatay yüzeyde birikir */
const YAPIMAT1081=(()=>{const TL=new THREE.TextureLoader(),TX=new Map();
 function doku(ad,ek,o={}){const k=ad+ek+(o.k||1)+(o.don||'');if(TX.has(k))return TX.get(k);const t=TL.load('assets/tex/'+ad+'_'+ek+'.webp');t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.repeat.setScalar(o.k||1);if(o.don)t.rotation=o.don;if(ek==='diff')t.encoding=THREE.sRGBEncoding;TX.set(k,t);return t;}
 const lin=h=>new THREE.Color().setHex(h).convertSRGBToLinear();
 function mat(o){const m=new THREE.MeshStandardMaterial({color:lin(o.renk??0xffffff),roughness:o.puruz??1,metalness:o.metal||0,vertexColors:true,side:o.cift?THREE.DoubleSide:THREE.FrontSide});
  if(o.tex){m.map=doku(o.tex,'diff',o);if(o.nor!==0){m.normalMap=doku(o.tex,'nor',o);m.normalScale.setScalar(o.nor||1);}m.roughnessMap=doku(o.tex,'rough',o);}
  if(o.isi){m.emissive=lin(o.isi);m.emissiveIntensity=o.guc||1;}
  const is=o.islak??.8;m.onBeforeCompile=s=>{s.uniforms.uIslak1081={value:is};
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vD1081;varying vec3 vN1081;').replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 d1081=vec4(position,1.);vec3 n1081=normal;\n#ifdef USE_INSTANCING\nd1081=instanceMatrix*d1081;n1081=mat3(instanceMatrix)*n1081;\n#endif\nvD1081=(modelMatrix*d1081).xyz;vN1081=normalize(mat3(modelMatrix)*n1081);');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vD1081;varying vec3 vN1081;uniform float uIslak1081;float w1081=0.;')
    .replace('#include <color_fragment>','diffuseColor.rgb*=vColor.rgb;')
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n'+(o.tex?'{float n=texture2D(roughnessMap,vD1081.xz*.11).g*.6+texture2D(roughnessMap,vD1081.zx*.043+.3).g*.6;w1081=uIslak1081*smoothstep(.45,.95,vN1081.y)*smoothstep(.30,.75,n+.12)*smoothstep(.15,.6,vColor.a);roughnessFactor=mix(roughnessFactor*mix(1.,.72,uIslak1081),.09,w1081);diffuseColor.rgb*=mix(mix(1.,.80,uIslak1081),.52,w1081);}':'roughnessFactor*=mix(1.,.7,uIslak1081);'))
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(mix(normal,geometryNormal,w1081*.8));')
    .replace('#include <aomap_fragment>','reflectedLight.indirectDiffuse*=vColor.a;reflectedLight.indirectSpecular*=vColor.a*vColor.a;reflectedLight.directSpecular*=mix(.5,1.,vColor.a);');};
  m.customProgramCacheKey=()=>'y1081'+(o.tex?1:0);return m;}
 return{mat,doku,lin,hazir:()=>Promise.all([...TX.values()].map(t=>new Promise(r=>{const d=performance.now();(function b(){t.image&&(t.image.complete!==false)&&t.image.width||performance.now()-d>9000?r():setTimeout(b,60);})();})))};})();
/* gökyüzü bir kez çizilir: hem arka plan küresi hem ıslak yüzeylerin yansıması */
function gokyuzu1081(renderer,o={}){const T=THREE,g=o.gun||[.80,.115,.52],S=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const m=new T.ShaderMaterial({depthTest:false,uniforms:{g:{value:new T.Vector3(...g).normalize()}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`varying vec2 u;uniform vec3 g;float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float b(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;a*=.5;}return s;}
  void main(){float az=(u.x-.5)*6.2831853,el=(u.y-.5)*3.1415926;vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az));float y=max(d.y,0.),s=max(dot(d,g),0.),yk=max(dot(normalize(d.xz),normalize(g.xz)),0.);
  vec3 ust=vec3(.020,.052,.078),ufk=vec3(.115,.175,.195),sic=vec3(1.30,.52,.20);vec3 k=mix(ufk,ust,pow(min(1.,y*1.9),.55));
  k+=sic*pow(yk,5.)*exp(-y*15.)*.62;k+=sic*pow(s,42.)*.55;
  vec2 p=d.xz/(d.y+.16);float a=b(p*.62+vec2(1.7,4.)),e=b(p*1.55+a*1.7),B=smoothstep(.36,.74,a*.62+e*.5);vec3 bul=mix(vec3(.030,.052,.066),vec3(.090,.125,.140),e);bul+=sic*pow(yk,6.)*exp(-y*6.5)*(.30*smoothstep(.75,.3,e))+vec3(.03,.045,.05)*pow(e,3.);
  k=mix(k,bul,B*smoothstep(.015,.20,d.y));if(d.y<-.02)k=mix(ufk*.62+sic*pow(yk,6.)*.10,vec3(.018,.036,.044),clamp((-d.y-.02)*5.,0.,1.));gl_FragColor=vec4(k,1.);}`});
 const q=new T.Mesh(new T.PlaneGeometry(2,2),m);S.add(q);const rt=new T.WebGLRenderTarget(1536,768,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false});rt.texture.mapping=T.EquirectangularReflectionMapping;rt.texture.wrapS=T.RepeatWrapping;
 const e0=renderer.outputEncoding,t0=renderer.toneMapping,r0=renderer.getRenderTarget(),ac=renderer.autoClear;renderer.outputEncoding=T.LinearEncoding;renderer.toneMapping=T.NoToneMapping;renderer.autoClear=true;renderer.setRenderTarget(rt);renderer.render(S,c);
 const P=new T.PMREMGenerator(renderer),env=P.fromEquirectangular(rt.texture);P.dispose();renderer.setRenderTarget(r0);renderer.outputEncoding=e0;renderer.toneMapping=t0;renderer.autoClear=ac;m.dispose();q.geometry.dispose();
 const kure=new T.Mesh(new T.SphereGeometry(1000,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,depthTest:false,fog:false,uniforms:{gok:{value:rt.texture}},vertexShader:'varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',fragmentShader:'varying vec3 d;uniform sampler2D gok;void main(){vec3 q=normalize(d);gl_FragColor=vec4(textureLod(gok,vec2(atan(q.z,q.x)*.15915494+.5,asin(clamp(q.y,-1.,1.))*.31830989+.5),0.).rgb,1.);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));kure.frustumCulled=false;kure.renderOrder=-9;
 return{kure,doku:rt.texture,env:env.texture,gun:new T.Vector3(...g).normalize(),at(){rt.dispose();kure.geometry.dispose();kure.material.dispose();env.dispose();}};}
const DALGA1081=[[.21,.29,.17,.92],[.13,.46,-.21,1.31],[.075,.71,.52,1.9],[.05,-.5,1.05,2.3]];/* genlik, kx, kz, hız */
function dalgaY1081(x,z,t){let y=0;for(const d of DALGA1081)y+=d[0]*Math.sin(d[1]*x+d[2]*z+d[3]*t);return y;}
function deniz1081(gok,o={}){const T=THREE,G=new T.PlaneGeometry(1,1,o.n||150,o.n||150);G.rotateX(-Math.PI/2);{const p=G.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i)*2,z=p.getZ(i)*2,f=v=>Math.sign(v)*(Math.abs(v)*26+Math.pow(Math.abs(v),4)*820);p.setXYZ(i,f(x),0,f(z));}G.computeBoundingSphere();}
 const D=DALGA1081.map(d=>`w(vec4(${d.map(v=>v.toFixed(3)).join(',')}));`).join('');
 const m=new T.ShaderMaterial({uniforms:{t:{value:0},yol:{value:0},gok:{value:gok.doku},g:{value:gok.gun},gemi:{value:o.gemi?1:0},sis:{value:o.sis||.0085},inv:{value:new T.Matrix4()},fener:{value:new T.Vector4(0,0,0,0)}},
  vertexShader:`uniform float t,yol;varying vec3 P;varying vec3 N;varying float C;void main(){vec4 q=modelMatrix*vec4(position,1.);vec2 p=q.xz+vec2(yol,0.);float y=0.;vec2 n=vec2(0.);float s=1.-smoothstep(60.,260.,length(position.xz));
   #define w(d) {float a=dot(d.yz,p)+d.w*t;y+=d.x*sin(a);n+=d.x*d.yz*cos(a);q.xz+=d.yz/length(d.yz)*d.x*cos(a)*.55*s;}
   ${D} C=y;q.y+=y*s;N=vec3(-n.x,1.,-n.y);P=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
  fragmentShader:`uniform float t,yol,gemi,sis;uniform sampler2D gok;uniform vec3 g;uniform mat4 inv;uniform vec4 fener;varying vec3 P;varying vec3 N;varying float C;
  float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float f3(vec2 p){return n(p)*.55+n(p*2.1+t*.4)*.3+n(p*4.3-t*.5)*.15;}vec3 G(vec3 d){return texture2D(gok,vec2(atan(d.z,d.x)*.15915494+.5,asin(clamp(d.y,-1.,1.))*.31830989+.5)).rgb;}
  void main(){vec3 v=normalize(cameraPosition-P);float u=length(cameraPosition-P);vec2 p=P.xz+vec2(yol,0.);float a=f3(p*1.15+t*.25),b=f3(p*1.15+vec2(.09,0.)+t*.25),c=f3(p*1.15+vec2(0.,.09)+t*.25);float k=1.7*exp(-u*.028);vec3 N1=normalize(N+vec3((a-b)*k*3.,0.,(a-c)*k*3.));
  float F=.022+.978*pow(1.-max(dot(N1,v),0.),5.);vec3 r=reflect(-v,N1);r.y=abs(r.y)+.02;vec3 s=G(normalize(r));vec3 der=vec3(.006,.030,.034)+vec3(.012,.055,.050)*smoothstep(-.1,.5,C)*(.4+.6*max(dot(-v.xz,g.xz),0.));vec3 K=mix(der,s,F);
  vec3 H=normalize(v+g);K+=vec3(1.5,.72,.34)*pow(max(dot(N1,H),0.),220.)*1.6;
  float kp=smoothstep(.27,.44,C+.12*a)*smoothstep(.42,.75,f3(p*2.6)),kk=0.;
  if(gemi>.5){vec3 L=(inv*vec4(P,1.)).xyz;float e=L.x>0.?3.25*pow(max(0.,1.-pow(abs(L.x/12.9),3.)),.62):3.25*(1.-.40*pow(abs(L.x/12.),2.6));float d=abs(L.z)-e;float ic=step(-12.4,L.x)*smoothstep(13.0,11.4,L.x);float nn=f3(vec2(p.x*1.4,p.y*2.6));
   kk=ic*smoothstep(.95+.35*smoothstep(4.,12.,L.x),0.,d)*smoothstep(.30,.72,nn+.18);float iz=smoothstep(-11.,-13.,L.x)*exp((L.x+12.)*.045);kk=max(kk,iz*smoothstep(2.6-(L.x+12.)*.10,1.2,abs(L.z))*smoothstep(.40,.78,nn+.08));kk=max(kk,iz*.7*smoothstep(1.1,.0,abs(abs(L.z)-(2.2-(L.x+12.)*.22)))*smoothstep(.45,.8,nn));}
  float ko=clamp(kp*.55+kk,0.,1.);K=mix(K,vec3(.42,.50,.51)*(.55+.45*dot(N1,g)),ko*.85);if(fener.w>0.){vec3 q=fener.xyz-P;K+=vec3(1.,.5,.18)*fener.w*(pow(max(dot(N1,normalize(normalize(q)+v)),0.),60.)*2.2+.02)/(1.+dot(q,q)*.02);}
  vec3 ud=normalize(vec3(-v.x,.012,-v.z));float fg=1.-exp(-pow(u*sis,1.35));K=mix(K,G(ud),fg);gl_FragColor=vec4(K,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  }`});m.toneMapped=true;const o_=new T.Mesh(G,m);o_.frustumCulled=false;o_.renderOrder=-1;return o_;}
/* yağmur: kamerayla gezen kutu; tek çizim, bütün hareket köşe gölgelendiricisinde */
function yagmur1081(n=1100,o={}){const g=new THREE.BufferGeometry(),p=new Float32Array(n*6),s=new Float32Array(n*2);for(let i=0;i<n;i++){const a=Math.random(),b=Math.random(),c=Math.random();for(let k=0;k<2;k++){p[i*6+k*3]=a;p[i*6+k*3+1]=b;p[i*6+k*3+2]=c;s[i*2+k]=k;}}g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('s',new THREE.BufferAttribute(s,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},k:{value:new THREE.Vector3()},a:{value:o.a||.20},r:{value:o.r||new THREE.Vector2(1.6,.5)},cat:{value:o.cati||new THREE.Vector4(0,0,0,0)},catY:{value:-99},inv:{value:new THREE.Matrix4()}},
  vertexShader:`attribute float s;uniform float t;uniform vec3 k;uniform vec2 r;uniform mat4 inv;uniform vec4 cat;uniform float catY;varying float v;void main(){vec3 B=vec3(16.,11.,16.);vec3 h=vec3(r.x,-13.,r.y);vec3 p=position*B+h*(t+position.x*3.);p=mod(p-k+B*.5,B)+k-B*.5;p-=normalize(h)*s*.42;v=.35+.65*s;vec3 L=(inv*vec4(p,1.)).xyz;if(L.x>cat.x&&L.x<cat.y&&L.z>cat.z&&L.z<cat.w&&L.y<catY)v=0.;float d=length(p-cameraPosition);v*=smoothstep(.7,2.2,d)*smoothstep(9.5,6.,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
  fragmentShader:'uniform float a;varying float v;void main(){gl_FragColor=vec4(.66,.76,.80,a*v);}'});const L=new THREE.LineSegments(g,m);L.frustumCulled=false;L.renderOrder=9;return L;}
function hale1081(){if(hale1081.t)return hale1081.t;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,214,150,.85)');g.addColorStop(.12,'rgba(255,170,90,.42)');g.addColorStop(.4,'rgba(240,120,50,.12)');g.addColorStop(1,'rgba(220,90,30,0)');x.fillStyle=g;x.fillRect(0,0,128,128);return hale1081.t=new THREE.CanvasTexture(c);}
/* uzaktaki şehir: üç katman silüet; tepede Konsey, eteklerde sıcak pencereler */
function siluet1081(o={}){const W=2048,H=640,G=new THREE.Group();let s=71;const r=()=>(s=(s*16807)%2147483647)/2147483647;
 for(let k=0;k<3;k++){const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),R=['#1b2c33','#122026','#0a1418'][k],taban=H-6;x.fillStyle=R;x.strokeStyle=R;
  const tepe=u=>k===0?H*(.36+.42*Math.exp(-(((u-.53)/.17)**2))*.95+.10*Math.exp(-(((u-.24)/.11)**2)))*.86:k===1?H*(.17+.20*Math.exp(-(((u-.52)/.24)**2))):H*.085;
  x.beginPath();x.moveTo(0,H);for(let i=0;i<=256;i++){const u=i/256,ke=Math.min(1,Math.min(u,1-u)*7);x.lineTo(u*W,taban-tepe(u)*ke-(k<2?(r()-.5)*7:0));}x.lineTo(W,H);x.fill();
  const pen=(a,b,w,h,p)=>{if(r()<p){x.save();x.fillStyle=r()<.8?'#e9a552':'#ffd08a';x.globalAlpha=.35+.65*r();x.fillRect(a,b,w,h);x.restore();}};
  const ev=(cx,y,w,h,ca,p)=>{x.fillRect(cx-w/2,y-h,w,h+14);x.beginPath();x.moveTo(cx-w/2-3,y-h);x.lineTo(cx,y-h-ca);x.lineTo(cx+w/2+3,y-h);x.fill();if(r()<.6)x.fillRect(cx+w*.18,y-h-ca*.95,4,ca*.7);for(let a=-1;a<=1;a++)for(let b=0;b<Math.floor(h/13);b++)pen(cx+a*w*.27-2,y-h+6+b*13,3.4,5,p);};
  if(k===0){/* saray: teraslı kitle, kuleler */const cx=W*.53,y=taban-tepe(.53);const kule=(a,b,w,h,ko)=>{x.fillRect(cx+a-w/2,y+b-h,w,h+60);x.beginPath();x.moveTo(cx+a-w/2-4,y+b-h);x.lineTo(cx+a,y+b-h-ko);x.lineTo(cx+a+w/2+4,y+b-h);x.fill();for(let q=0;q<h/16;q++)for(let z=-1;z<=1;z+=2)pen(cx+a+z*w*.2-1.6,y+b-h+8+q*16,3,7,.55);};
   x.fillRect(cx-150,y-46,300,120);x.fillRect(cx-108,y-84,216,60);x.fillRect(cx-62,y-116,124,50);kule(0,-100,34,92,64);kule(-88,-58,26,64,44);kule(92,-58,26,74,46);kule(-148,-20,30,52,30);kule(150,-20,30,46,30);for(let i=0;i<22;i++)pen(cx-142+i*13,y-30,4,10,.75);for(let i=0;i<14;i++)pen(cx-92+i*13.5,y-70,4,10,.8);for(let i=0;i<8;i++)pen(cx-48+i*13,y-104,4,11,.9);
   for(let i=0;i<46;i++){const u=.08+r()*.84;ev(u*W,taban-tepe(u)*.94+r()*60+16,16+r()*14,14+r()*16,9+r()*10,.3);}}
  else if(k===1)for(let i=0;i<70;i++){const u=.05+r()*.9;ev(u*W,taban-tepe(u)*(.55+.5*r()),24+r()*22,24+r()*30,16+r()*16,.42);}
  else{for(let i=0;i<34;i++){const u=.10+r()*.8;ev(u*W,taban-tepe(u)*.9,36+r()*34,26+r()*34,20+r()*20,.5);}for(let i=0;i<9;i++){const X0=W*(.14+r()*.72),h=60+r()*90;x.lineWidth=2.4;x.beginPath();x.moveTo(X0,taban);x.lineTo(X0,taban-h);x.moveTo(X0-h*.18,taban-h*.72);x.lineTo(X0+h*.18,taban-h*.72);x.stroke();}
   const fx=W*.80;x.beginPath();x.moveTo(fx-17,taban);x.lineTo(fx-10,taban-150);x.lineTo(fx+10,taban-150);x.lineTo(fx+17,taban);x.fill();x.fillRect(fx-15,taban-156,30,7);x.fillRect(fx-9,taban-180,18,26);x.beginPath();x.moveTo(fx-13,taban-180);x.lineTo(fx,taban-198);x.lineTo(fx+13,taban-180);x.fill();x.fillRect(0,taban-6,W,14);}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;const m=new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:1});const w=[190,160,140][k],q=new THREE.Mesh(new THREE.PlaneGeometry(w,w*H/W),m);q.position.set([34,17,0][k],w*H/W/2-1.0,0);q.rotation.y=-Math.PI/2;q.renderOrder=-0.5+k*.1;q.userData.sis=[.80,.52,.26][k];G.add(q);}
 return G;}
