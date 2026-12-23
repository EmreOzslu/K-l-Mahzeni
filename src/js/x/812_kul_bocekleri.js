/* 812 · Kül Böcekleri: karanlık boş değildir. Duvar diplerinde sırtı kor çizgili böcek sürüsü yaşar; ışığın yaklaşınca dalga dalga kaçışıp çatlaklara dolar.
 Ağır vuruş ve patlama onları savurur, üstüne basılan ezilir. Ölen bedenin çevresinde toplanır, sen yaklaşınca dağılırlar.
 Kuyu nefesini tuttuğunda (804) tersine döner: her yandan ışık dairenin kıyısına kadar sokulur, beklerler; ışık dönünce hepsi birden kaçar.
 Oynanışı değiştirmez, hasar vermez. Çizim: 1 (örnekli), bacaklar köşe gölgelendiricisinde yürür. Kapatma: ?c812=0 */
const BOCEK812=(()=>{
 const off=/[?&]c812=0\b/.test(location.search)||KG800.off,N=MOBILE?120:230,S={z:null,L:[],K:[],n:0,ses:0,ez:0,v:0,ku:0};
 const on=()=>!off&&!LOW&&KG800.on();
 let M=null,A=null,B=null;const U={p:{value:new THREE.Vector4()},t:{value:0},k:{value:1}};
 /* gövde: karın, göğüs, baş, iki anten, altı bacak. col.r taş tonu, col.g kor, col.b bacak sırası (0 gövde) */
 function geo(){const V=[],C=[],Nn=[];const tri=(a,b,c,r,g,l)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const m=Math.hypot(...n)||1;n=n.map(q=>q/m);for(const p of[a,b,c]){V.push(...p);Nn.push(...n);C.push(r,g,l);}};
  const kub=(z0,L,w,h,r,yar)=>{const R=6,H=4,P9=[];for(let i=0;i<=H;i++){const t=i/H,q=Math.sin(Math.PI*(.06+.88*t)),z=z0+(t-.5)*L;P9.push(Array.from({length:R+1},(_,j)=>{const a=j/R*Math.PI;return[Math.cos(a)*w*q,.05+Math.sin(a)*h*q,z];}));}
   for(let i=0;i<H;i++)for(let j=0;j<R;j++){const g=yar&&(j===2||j===3)?1:0;tri(P9[i][j],P9[i+1][j],P9[i+1][j+1],r,g,0);tri(P9[i][j],P9[i+1][j+1],P9[i][j+1],r,g,0);}};
  kub(-.20,.62,.24,.21,.55,1);kub(.17,.26,.18,.15,.75,0);kub(.36,.20,.12,.10,.45,0);
  for(const s of[-1,1]){tri([s*.04,.10,.44],[s*.07,.10,.44],[s*.20,.20,.74],.4,0,0);for(let i=0;i<3;i++){const z=.16-i*.20,y=(1-i)*.16,l=(i+1)+(s>0?3:0);tri([s*.14,.10,z],[s*.14,.10,z+.05],[s*.36,.20,z+y+.02],.35,0,l);tri([s*.36,.20,z+y+.04],[s*.36,.20,z+y],[s*.50,.0,z+y*1.7],.35,0,l);}}
  const g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(V,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(Nn,3));g.setAttribute('col',new THREE.Float32BufferAttribute(C,3));return g;}
 function kur(){const g=geo();A=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);B=new THREE.InstancedBufferAttribute(new Float32Array(N*4),4);A.setUsage(THREE.DynamicDrawUsage);B.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a1',A);g.setAttribute('a2',B);g.instanceCount=0;
  const m=new THREE.ShaderMaterial({uniforms:U,fog:false,side:THREE.DoubleSide,vertexShader:`attribute vec3 col;attribute vec4 a1,a2;uniform vec4 p;varying vec3 c;varying vec3 n;varying vec3 w;varying float g;varying float e;
 void main(){vec3 q=position;e=abs(position.x);if(col.z>.5){float l=col.z,f=a2.y*1.0+mod(l,2.)*3.1416+(l>3.5?3.1416:0.);float u=smoothstep(.14,.5,abs(q.x));q.z+=sin(f)*.11*u*a2.w;q.y+=max(0.,cos(f))*.09*u*a2.w;}
 q*=a2.x;float s=sin(a1.w),k=cos(a1.w);w=vec3(a1.x+q.x*k+q.z*s,a1.y+q.y,a1.z-q.x*s+q.z*k);n=vec3(normal.x*k+normal.z*s,normal.y,-normal.x*s+normal.z*k);c=col;g=a2.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
   fragmentShader:`uniform vec4 p;uniform float t,k;varying vec3 c,n,w;varying float g,e;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 L=vec3(p.x,p.y+2.1,p.z)-w;float d=length(L);L/=d;vec3 E=normalize(cameraPosition-w);float a=1./(1.+d*d*.055);
 vec3 r=vec3(.060,.046,.038)*c.x;vec3 o=r*(.35+vec3(3.2,2.3,1.5)*max(0.,dot(N,L))*a*k);o+=vec3(1.,.72,.42)*pow(max(0.,dot(N,normalize(L+E))),22.)*a*.55*k;o+=vec3(.16,.20,.26)*pow(1.-max(0.,dot(N,E)),3.)*.35;o+=vec3(1.,.30,.05)*c.y*g*(1.-smoothstep(.012,.050,e));gl_FragColor=vec4(o,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`});if(typeof SB830!=='undefined'&&SB830.boya)SB830.boya(m);M=new THREE.Mesh(g,m);M.name='bocek812';M.frustumCulled=false;M.userData.keep12=1;M.castShadow=false;M.renderOrder=2;}
 const ac=(x,z)=>{x|=0;z|=0;return x>=0&&z>=0&&x<Z.W&&z<Z.H&&Z.grid[z*Z.W+x]===0;};
 /* yuva: oyuncunun çevresinde, duvara değen açık hücre; küme küme */
 function yuva(q,r0,r1){for(let i=0;i<9;i++){const a=Math.random()*6.283,r=r0+Math.random()*(r1-r0),x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r*.8;if(!ac(x,z))continue;let dx=0,dz=0;if(!ac(x+1,z))dx=1;else if(!ac(x-1,z))dx=-1;if(!ac(x,z+1))dz=1;else if(!ac(x,z-1))dz=-1;if(!dx&&!dz)continue;
   q.x=(x|0)+.5+dx*(.18+Math.random()*.2)+(dx?0:(Math.random()-.5)*.9);q.z=(z|0)+.5+dz*(.18+Math.random()*.2)+(dz?0:(Math.random()-.5)*.9);q.hx=q.x+(dx||0)*.4;q.hz=q.z+(dz||0)*.4;q.b=0;q.st=0;q.w=Math.random()*3;q.a=Math.random()*6.283;q.v=0;q.lx=null;return true;}return false;}
 function doldur(){S.L.length=0;for(let i=0;i<N;i++){const q={x:0,z:0,a:0,v:0,b:0,s:.17+Math.pow(Math.random(),3)*.20,f:Math.random()*6,st:9,w:Math.random()*1.5,g:0,hx:0,hz:0,r:2.9+Math.random()*1.5};S.L.push(q);
   /* kümeler: her üçte iki böcek bir öncekinin yanına yerleşir */if(i%6&&S.L[i-1].st===0){const o=S.L[i-1],x=o.x+(Math.random()-.5)*.8,z=o.z+(Math.random()-.5)*.8;if(ac(x,z)){q.x=x;q.z=z;q.hx=o.hx;q.hz=o.hz;q.st=0;q.a=Math.random()*6.283;continue;}}yuva(q,3.5,13);}}
 /* savurma: patlama, ağır vuruş */
 function dal(x,z,r){for(const q of S.L){const dx=q.x-x,dz=q.z-z,d=Math.hypot(dx,dz);if(d<r&&q.st<8){q.st=1;q.a=Math.atan2(dx,dz)+(Math.random()-.5);q.v=5;q.w=1.2;}}}
 const citir=(n)=>{if(S.ses>0||!SET.sound||!AU.ctx)return;S.ses=.09+Math.random()*.08;try{nz(.035,3800+Math.random()*2600,Math.min(.075,.012+n*.004),5);}catch(e){}};
 KG800.kare('812',dt=>{
  if(!on()||!KG800.mahzen(Z)||typeof FGOV!=='undefined'&&FGOV.lv>=4){if(M)M.visible=false;S.z=null;return;}
  if(!M)kur();if(S.z!==Z){S.z=Z;doldur();S.ku=0;}if(M.parent!==scene)scene.add(M);M.visible=true;
  const h=KG800.D[3],kr=typeof NEFES804!=='undefined'&&NEFES804.S.ev===2||typeof NEFES804!=='undefined'&&NEFES804.S.ev===1&&NEFES804.S.e>1.6,a=A.array,b=B.array;U.p.value.set(P.x,h,P.z,0);U.t.value+=dt;U.k.value=typeof NEFES804!=='undefined'?Math.max(.25,Math.min(1.2,NEFES804.k())):1;S.ses-=dt;
  const rol=P.roll>0||P.dashS||P.leap;let n=0,kac=0;
  /* taze bedenler yem olur */
  if((S.v-=dt)<0){S.v=.7;S.K=(Z.corpses||[]).filter(c=>Math.abs(c.x-P.x)<13&&Math.abs(c.z-P.z)<13).slice(-5);}
  for(const q of S.L){
   if(q.st===9){q.w-=dt;if(q.w<0&&!yuva(q,kr?4.5:5.5,kr?8:13)){q.w=.4;}continue;}
   const dx=q.x-P.x,dz=q.z-P.z,d=Math.hypot(dx,dz);if(d>16){q.st=9;q.w=Math.random();continue;}
   let ta=q.a,tv=0;
   if(d<.42&&(rol||d<.24)&&!P.dead){/* ezildi */q.st=9;q.w=3+Math.random()*3;S.ez++;PA.emit(q.x,h+.1,q.z,(Math.random()-.5)*1.5,1.2,(Math.random()-.5)*1.5,.35,.05,[1,.45,.1],6,1,0);citir(12);continue;}
   if(kr){/* ışığın kıyısına sokul */const R=q.r,w=d-R;ta=Math.atan2(-dx,-dz)+(w<.5?(q.s>.24?1:-1)*1.25:0)+Math.sin(U.t.value*2.2+q.f)*.35;tv=w>.25?Math.min(3.4,1+w):w<-.2?-1:.35;q.st=2;}
   else if(q.st===2){q.st=1;q.w=1.6;q.a=Math.atan2(dx,dz)+(Math.random()-.5)*.8;q.v=4.4;}
   else if(d<3.1&&q.st!==1){q.st=1;q.w=.9+Math.random()*.8;q.a=Math.atan2(dx,dz)+(Math.random()-.5)*1.1;}
   if(q.st===1){kac++;ta=q.a+Math.sin(U.t.value*9+q.f)*.10;tv=3.2+q.f*.25;if(d<3.6){const w=Math.atan2(dx,dz);ta=q.a+Math.atan2(Math.sin(w-q.a),Math.cos(w-q.a))*Math.min(1,dt*6);}q.w-=dt;if(q.w<0){q.st=0;q.w=1+Math.random()*2;q.lx=null;}}
   else if(q.st===0){let y=null,yd=6;for(const c of S.K){const e=Math.hypot(c.x-q.x,c.z-q.z);if(e<yd&&Math.hypot(c.x-P.x,c.z-P.z)>3.6){yd=e;y=c;}}
    if(y){const e=Math.atan2(y.x-q.x,y.z-q.z);if(yd>.55+q.f*.05){ta=e+Math.sin(U.t.value*3+q.f)*.4;tv=1.5;}else{ta=e;tv=.05;}}
    else{q.w-=dt;if(q.w<0){q.w=.6+Math.random()*3;q.lx=Math.random()<.55?Math.random()*6.283:null;}if(q.lx!=null){ta=q.lx;tv=.7;}}}
   q.a=Math.abs(ta-q.a)>4?ta:q.a+(ta-q.a)*Math.min(1,dt*10);q.v+=(tv-q.v)*Math.min(1,dt*9);
   const nx=q.x+Math.sin(q.a)*q.v*dt,nz9=q.z+Math.cos(q.a)*q.v*dt;
   if(ac(nx,nz9)){q.x=nx;q.z=nz9;}else if(q.st===1){/* çatlağa girdi */q.kap=1;}else{q.a+=1.7+Math.random();q.lx=null;}
   if(q.kap){q.b-=dt*7;if(q.b<=0){q.kap=0;q.st=9;q.w=1.5+Math.random()*4;continue;}}else q.b=Math.min(1,q.b+dt*3);
   q.yu=(q.yu||0)+q.v*dt*11/(q.s*4.2);q.g+=((q.st===1?.85:q.st===2?1.7:.35)-q.g)*Math.min(1,dt*4);
   const o=n*4;a[o]=q.x;a[o+1]=h+.012;a[o+2]=q.z;a[o+3]=q.a;b[o]=q.s*q.b*1.3;b[o+1]=q.yu;b[o+2]=q.g*(.75+.25*Math.sin(U.t.value*4+q.f*3));b[o+3]=Math.min(1,Math.abs(q.v)*1.2);n++;}
  if(kac>5||kr&&n>10)citir(kr?10:kac);S.n=n;S.kac=kac;M.geometry.instanceCount=n;M.visible=n>0;A.needsUpdate=B.needsUpdate=true;
 });
 if(!off){const _r=ringFx;ringFx=function(x,z,c,r0,r1){try{if(S.z===Z&&r1>=3)dal(x,z,Math.min(7,r1*1.3));}catch(e){}return _r.apply(this,arguments);};}
 return {S,on,dal,isit(){if(on()&&!M)kur();}};
})();
