/* 803 · Kül Örtüsü: mahzenin zemini külle kaplı ve her şeyi hatırlar. Sen ve düşmanlar ayak izi bırakır, savuruş külü yay yay süpürür, ağır darbe halka açar,
 atılma ince bir çizgi çeker, ateş vurduğu yerde soğuyan kor yarası bırakır, ölen düşmanın gövdesi külde kalır. Kül yavaş yavaş geri çöker.
 Buz diyarında örtü kardır, bahçede spor tozu, kor diyarında külün altı kızıl.
 Yöntem: kahramanın çevresini kaplayan tek hedef doku (r süpürülmüş, g kor, b kabaran kenar). İzler tek örnekli çizim; doku başa sarar, uzaklaşınca o şerit silinir.
 Zemin pikseline en çok iki okuma ekler. Kapatma: ?c803=0 */
const KUL803=(()=>{
 const off=/[?&]c803=0\b/.test(location.search)||KG800.off,PX=MOBILE?640:896,W=MOBILE?34:44,MX=96;
 const S={z:null,rt:null,n:0,cx:0,cz:0,fd:0,fr:0,q:[],ge:[],t:0,say:0};
 const on=()=>!off&&!LOW&&KG800.on()&&!(typeof SET!=='undefined'&&SET.c803===false);
 let RT=null,SC=null,CM=null,IM=null,A1=null,A2=null,SL=null,SG=null,SA=null;
 function kur(){
  RT=new THREE.WebGLRenderTarget(PX,PX,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,format:THREE.RGBAFormat,type:THREE.UnsignedByteType,depthBuffer:false,stencilBuffer:false,generateMipmaps:false});RT.texture.wrapS=RT.texture.wrapT=THREE.RepeatWrapping;KG800.bag(RT.texture);
  SC=new THREE.Scene();SC.autoUpdate=false;CM=new THREE.OrthographicCamera(0,1,1,0,-1,1);
  const g=new THREE.InstancedBufferGeometry(),q=new THREE.PlaneGeometry(1,1);g.index=q.index;g.attributes.position=q.attributes.position;
  A1=new THREE.InstancedBufferAttribute(new Float32Array(MX*4),4);A2=new THREE.InstancedBufferAttribute(new Float32Array(MX*4),4);A1.setUsage(THREE.DynamicDrawUsage);A2.setUsage(THREE.DynamicDrawUsage);g.setAttribute('a1',A1);g.setAttribute('a2',A2);g.instanceCount=0;
  /* a1: merkez uv, boy (birim), en (birim) · a2: açı, tür, güç, kor */
  const m=new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor,toneMapped:false,fog:false,
   vertexShader:`attribute vec4 a1,a2;varying vec2 v;varying vec3 k;varying float o;void main(){v=position.xy*2.;k=a2.yzw;o=a1.w/max(.001,a1.z);vec2 q=position.xy*a1.zw;float c=cos(a2.x),s=sin(a2.x);
 vec2 p=a1.xy+vec2(q.x*c-q.y*s,q.x*s+q.y*c)/${W.toFixed(1)};gl_Position=vec4(p*2.-1.,0.,1.);}`,
   fragmentShader:`varying vec2 v;varying vec3 k;varying float o;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){float r=length(v),a=0.,e=0.,b=0.;
 if(k.x<.5){/* ayak: taban ve topuk */float t=length((v-vec2(.28,0.))/vec2(.62,.8)),u=length((v+vec2(.55,0.))/vec2(.36,.62));a=max(1.-smoothstep(.72,.95,t),(1.-smoothstep(.7,.98,u))*.95);b=(1.-smoothstep(.0,.3,abs(min(t,u)-1.12)))*.5;}
 else if(k.x<1.5){/* yay: savuruşun süpürdüğü kuşak, uçları incelir */float g=atan(v.y,v.x),q=smoothstep(1.35,.55,abs(g)),z=n(vec2(g*9.,r*3.))*.22;a=smoothstep(.34,.62,r+z*.6)*(1.-smoothstep(.86,.95,r+z))*q;b=(1.-smoothstep(0.,.09,abs(r-.95+z*.7)))*q*.9;}
 else if(k.x<2.5){/* darbe: ışın ışın açılan halka */float g=atan(v.y,v.x),z=n(vec2(g*7.+k.y*9.,3.))*.34+n(vec2(g*23.,1.))*.12;a=(1.-smoothstep(.52,.72,r+z))*(.72+.28*n(v*9.));b=(1.-smoothstep(0.,.14,abs(r-.74+z)))*.85;}
 else if(k.x<3.5){/* çizgi: atılma, sürüklenme */float z=n(vec2(v.x*4.,v.y*3.))*.4;a=(1.-smoothstep(.4,.8,abs(v.y)+z*.5))*smoothstep(1.,.8,abs(v.x));b=(1.-smoothstep(0.,.2,abs(abs(v.y)-.84)))*.6*smoothstep(1.,.7,abs(v.x));}
 else if(k.x<4.5){/* gövde */float z=n(v*2.6+k.y*7.)*.5;a=1.-smoothstep(.42,.7,r+z*.55);b=(1.-smoothstep(0.,.16,abs(r+z*.55-.74)))*.6;}
 else{/* kor yarası: ince, ucu sivri çatlak */float z=(n(vec2(v.x*5.,k.y*11.))-.5)*.7,c=abs(v.y+z*.6)*(1.6+1.8*abs(v.x));a=1.-smoothstep(.25,.6,c);e=1.;a*=smoothstep(1.,.82,abs(v.x));}
 e=e>0.?a*k.z:k.z*a*(.45+.55*n(v*7.));gl_FragColor=vec4(a*k.y,e,b*k.y,0.);}`});
  IM=new THREE.Mesh(g,m);IM.frustumCulled=false;IM.matrixAutoUpdate=false;IM.renderOrder=2;SC.add(IM);
  /* silme: tam pencere yavaş çöküş + yeni açılan şeritler */
  SG=new THREE.InstancedBufferGeometry();SG.index=q.index;SG.attributes.position=q.attributes.position;SA=new THREE.InstancedBufferAttribute(new Float32Array(12*4),4);const SB=new THREE.InstancedBufferAttribute(new Float32Array(12*4),4);SA.setUsage(THREE.DynamicDrawUsage);SB.setUsage(THREE.DynamicDrawUsage);SG.setAttribute('a1',SA);SG.setAttribute('a2',SB);SG.instanceCount=0;SA.k=SB;
  SL=new THREE.Mesh(SG,new THREE.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,blending:THREE.CustomBlending,blendEquation:THREE.ReverseSubtractEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor,toneMapped:false,fog:false,
   vertexShader:`attribute vec4 a1,a2;varying vec4 c;void main(){c=a2;gl_Position=vec4((a1.xy+(position.xy+.5)*a1.zw)*2.-1.,0.,1.);}`,fragmentShader:`varying vec4 c;void main(){gl_FragColor=c;}`}));SL.frustumCulled=false;SL.renderOrder=1;SC.add(SL);
  S.rt=RT;KG800.kul(RT.texture);
 }
 const mod=(a,m)=>((a%m)+m)%m;
 /* tür: 0 ayak 1 yay 2 darbe 3 çizgi 4 gövde 5 kor yarası */
 function iz(x,z,boy,en,aci,tur,guc,kor){if(!S.on||S.q.length>200)return;if(Math.abs(x-P.x)>W/2-1||Math.abs(z-P.z)>W/2-1)return;S.q.push([x,z,boy,en,-aci,tur,guc,kor||0]);}
 function bas(){
  const a=A1.array,b=A2.array;let n=0,i=0;
  for(;i<S.q.length&&n<MX-4;i++){const q=S.q[i],u=mod(q[0],W)/W,v=mod(q[1],W)/W,r=Math.max(q[2],q[3])/2/W;
   for(const U of u<r?[0,1]:u>1-r?[0,-1]:[0])for(const V of v<r?[0,1]:v>1-r?[0,-1]:[0]){const o=n*4;a[o]=u+U;a[o+1]=v+V;a[o+2]=q[2];a[o+3]=q[3];b[o]=q[4];b[o+1]=q[5];b[o+2]=q[6];b[o+3]=q[7];n++;}}
  S.q.splice(0,i);IM.geometry.instanceCount=n;IM.visible=n>0;if(n){A1.needsUpdate=true;A2.needsUpdate=true;}return n;}
 function sil(L){const a=SA.array,b=SA.k.array;let n=0;for(const q of L){if(n>=12)break;a.set(q.slice(0,4),n*4);b.set(q.slice(4,8),n*4);n++;}SG.instanceCount=n;SL.visible=n>0;if(n){SA.needsUpdate=true;SA.k.needsUpdate=true;}return n;}
 function ciz(L){
  const n=sil(L)+bas();if(!n)return;const r=renderer,o=r.getRenderTarget(),ac=r.autoClear,xr=r.shadowMap.autoUpdate;r.autoClear=false;r.shadowMap.autoUpdate=false;
  try{r.setRenderTarget(RT);if(S.tem){S.tem=0;const c=r.getClearColor(TC),al=r.getClearAlpha();r.setClearColor(0,0);r.clear(true,false,false);r.setClearColor(c,al);}r.render(SC,CM);}finally{r.setRenderTarget(o);r.autoClear=ac;r.shadowMap.autoUpdate=xr;}}
 const TC=new THREE.Color();
 /* ayak izleri: yol biriktikçe sağ sol sırayla */
 const SUR=/crawl|dog|rat|spider|hound|worm|snake|slime/;
 function yuru(o,x,z,boy,adim,ara,guc){const k=o.k803||(o.k803={x,z,d:0,s:1});const dx=x-k.x,dz=z-k.z,d=Math.hypot(dx,dz);if(d<.012)return;if(d>1.6){k.x=x;k.z=z;k.d=0;return;}k.d+=d;k.x=x;k.z=z;
  if(k.d>=adim){k.d=0;k.s=-k.s;const a=Math.atan2(dz,dx),nx=-dz/d*ara*k.s,nz=dx/d*ara*k.s;iz(x+nx,z+nz,boy,boy*.46,-a,0,guc);}}
 const sicak=c=>{TC.set(c);return TC.r>.5&&TC.r>TC.b*1.7&&TC.g<TC.r*.75;};
 if(!off){
  /* savuruş yayı */
  const _a=arcFx;arcFx=function(x,z,face,r,col){const q=_a.apply(this,arguments);try{if(S.on&&r>.7)iz(x,z,r*2.1,r*2.1,-(Math.PI/2-face),1,.62,sicak(col)?.3:0);}catch(e){}return q;};
  const _r=ringFx;let rz=0;ringFx=function(x,z,col,r0,r1){const q=_r.apply(this,arguments);try{if(S.on&&r1>=1.6&&T-rz>.05){rz=T;const r=Math.min(6,r1);iz(x,z,r*1.9,r*1.9,Math.random()*6,2,.75,sicak(col)?.42:0);}}catch(e){}return q;};
  ON.add('hit',(e,s,d,cr)=>{if(!S.on||!cr&&Math.random()>.25)return;const a=Math.atan2(e.z-P.z,e.x-P.x)+(Math.random()-.5)*1.4,el=s&&s.sk&&s.sk.el;iz(e.x+Math.cos(a)*.5,e.z+Math.sin(a)*.5,cr?1.9:1.1,cr?.34:.22,-a,5,.9,el==='cold'||el==='light'?.25:cr?1:.6);},0,'kul803h');
  ON.add('kill',e=>{if(!S.on||!e||e.summon)return;const x=e.x,z=e.z,r=(e.r||.4)*(e.boss?3.4:2.7),k=Z;after(.45,()=>{if(Z===k)iz(x,z,r*2,r*1.7,Math.random()*6,4,.85);});},0,'kul803k');
 }
 /* gölgelendirici eki, ilk bölgenin malzemeleri derlenmeden takılsın */
 if(!off&&!LOW)try{kur();}catch(e){console.warn('803',e);}
 let ox=0,oz=0,yk=null;
 KG800.kare('803',dt=>{
  const D=KG800.D,z=Z,ac=on()&&KG800.mahzen(z);S.on=ac;if(!ac){D[15]=0;return;}
  if(!RT)kur();
  if(S.z!==z){S.z=z;S.q.length=0;S.tem=1;S.cx=Math.floor(P.x);S.cz=Math.floor(P.z);ox=P.x;oz=P.z;S.k803=null;S.inis=.01;
   const pr=z.pr678||CEHRE678.profil(z),R=CEHRE678.PR,c=pr===R.buz?[.60,.66,.72,1]:pr===R.kor?[.30,.27,.25,1]:pr===R.bahce?[.34,.35,.25,.8]:pr===R.bosluk?[.34,.31,.37,.95]:[.385,.385,.38,1];KG800.v4(3,...c);S.mik=c[3];D[36]=pr===R.kor?1:0;}
  {const ag=typeof FGOV!=='undefined'&&(FGOV.lv|0)>=3?0:S.mik;D[15]+=(ag-D[15])*Math.min(1,dt*2);}KG800.v4(2,P.x,P.z,1/W,W/2-1.2);
  /* pencere kaydı: yeni görünen şerit silinir */
  const L=[],nx=Math.floor(P.x),nz=Math.floor(P.z),h=W/2;
  if(Math.abs(nx-S.cx)>W/2||Math.abs(nz-S.cz)>W/2){S.tem=1;S.cx=nx;S.cz=nz;}
  const ser=(c,yon,ek)=>{const e=mod(yon>0?c+h-1:c-h,W)/W;L.push(ek?[0,e,1,1/W,1,1,1,1]:[e,0,1/W,1,1,1,1,1]);};
  let g8=0;while(S.cx!==nx&&g8++<5){const y=nx>S.cx?1:-1;S.cx+=y;ser(S.cx,y,0);}while(S.cz!==nz&&g8++<9){const y=nz>S.cz?1:-1;S.cz+=y;ser(S.cz,y,1);}
  /* çöküş: kor üç saniyede söner, kül bir dakikada geri gelir */
  S.fd+=dt;if(S.fd>=.1){S.fr++;S.fd=0;L.unshift([0,0,1,1,S.fr%3?0:1/255,9/255,S.fr%2?1/255:0,0]);}
  /* iniş: kafes yere değince kül halka halka açılır */
  if(S.inis){const y=document.getElementById('kmWellLoad297');if(!(y&&y.getClientRects().length)&&(S.inis+=dt)>.35){S.inis=0;iz(P.x,P.z,9,9,Math.random()*6,2,1);}}
  const sp=Math.hypot(P.x-ox,P.z-oz)/Math.max(.008,dt);
  if(!P.dead){if(sp>9&&sp<70){const a=Math.atan2(P.z-oz,P.x-ox),l=sp*dt;iz((P.x+ox)/2,(P.z+oz)/2,l*1.25+.35,.95,-a,3,.5);if(P.k803){P.k803.x=P.x;P.k803.z=P.z;}}else yuru(P,P.x,P.z,.46,.5,.15,1);}
  ox=P.x;oz=P.z;
  /* yakındaki düşmanlar: sırayla, kare başına en çok 16 */
  const E=z.enemies;let c=0;for(let i=0;i<E.length&&c<16;i++){const e=E[(S.say+i)%E.length];if(e.dead||Math.abs(e.x-P.x)>15||Math.abs(e.z-P.z)>12)continue;c++;const r=e.r||.4;if(SUR.test(e.t||''))yuru(e,e.x,e.z,.2,.24,r*.42,.8);else yuru(e,e.x,e.z,.36+r*(e.boss?.8:.34),.46+r*.35,.09+r*.24,.95);}S.say+=5;
  /* yere yakın mermi külü yarar */
  for(let i=0;i<PROJ.length&&i<10;i++){const p=PROJ[i],m=p.m&&p.m.position;if(!m||m.y>1.7)continue;const q=p.k803;if(q){const dx=m.x-q[0],dz=m.z-q[1],d=Math.hypot(dx,dz);if(d>.5){if(d<3)iz((m.x+q[0])/2,(m.z+q[1])/2,d*1.3,.42,-Math.atan2(dz,dx),3,.42,p.el==='fire'?.34:0);q[0]=m.x;q[1]=m.z;}}else p.k803=[m.x,m.z];}
  if(L.length||S.q.length||S.tem)ciz(L);
 });
 if(!off){
 KG800.ekle('ust','float ko8=0.,ka8=0.,kr8=0.,kb8=0.;');
 KG800.ekle('renk',`#ifdef KUL803
if(y8>.6&&b678<.5&&d800[3].w>0.){vec2 p=w8.xz,q=abs(p-d800[2].xy);float n8=n678(p*.31+3.),m8=n678(p*1.55),f8=n678(p*8.),a8=smoothstep(.30,.66,n8*.62+m8*.38),dk=0.;vec4 k=vec4(0.);
 if(h8<.55&&max(q.x,q.y)<d800[2].w){vec2 u=p*d800[2].z;k=texture2D(k800,u);vec2 l=normalize(d800[1].xy-p+vec2(.01,-1.2));dk=texture2D(k800,u+l*.055*d800[2].z).r-k.r;}
 a8=clamp(a8*.72+.28+k.b*.5,0.,1.)*(1.-k.r*.96);
 vec3 c8=d800[3].xyz*(.70+.42*f8)*(1.+clamp(dk*1.9,-.62,1.15)+k.b*.55);
 diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.62*k.r),c8,a8*.90*d800[3].w);ka8=a8;kr8=k.r;kb8=k.b*.9+clamp(dk*1.6,-.5,1.);ko8=k.g+d800[9].x*k.r*smoothstep(.45,.62,n678(p*2.3+9.))*.5;}
#endif`);
 /* 678 zemini fener rengine boyadıktan sonra: kül soluk ve açık, süpürülmüş taş koyu, kabaran kenar ışık alır */
 KG800.ekle('son',`if(ka8+kr8>.01){float q8=dot(c6,vec3(.2126,.7152,.0722));c6=mix(c6,q8*vec3(1.09,1.,.90)*1.26,ka8*.62*d800[3].w);c6*=mix(1.,.40,smoothstep(.05,.8,kr8))*(1.+kb8*.75);}
 if(ko8>.01)c6+=vec3(1.,.24,.035)*ko8*ko8*1.5+vec3(1.,.62,.22)*ko8*ko8*ko8*ko8*1.1;`);
 }
 return {S,on,iz,W,rt:()=>RT,/* programlar kart altındayken derlensin */isit(){if(!RT||!on())return;S.tem=1;const q=S.q.splice(0);S.q.push([P.x,P.z,.1,.1,0,0,.01,0]);ciz([[0,0,1,1,0,0,0,0]]);S.q.push(...q);}};
})();
