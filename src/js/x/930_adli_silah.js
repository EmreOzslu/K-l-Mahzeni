/* 930 · Adlı Silahlar: efsanevi ve üstü her silahın içinde bir ruh yaşar. Kor, Ayaz, Yıldırım, Kan, Gölge, Yıldız, Fısıltı, Güneş:
   ruh eşyanın adından, özünden ve en yüksek elementinden seçilir, kayda yazılmaz. Ağızda kendi ışığı yanar, savuruşu kendi dokusunda iz bırakır.
   Yere düşen efsanevi parça taşa ruhunun mührünü açar; silahsa ucu üstünde yere saplanır ve alınana kadar orada bekler.
   695 modeli, 258 izi ve 34 ışığı yerinde durur; burası yalnız kimliği ekler. En çok üç çizim, ışık yok, oynanış değişmez. Kapatma: ?c930=0 */
const RUH930=(()=>{
 const AK=acik710(930),T3=THREE,S={t:0,w:null,id:null,R:null,punch:0,n:0,m:null,iz:null,yer:null,top:0,bek:0,g:0,act:0,Z:null,err:0},yavas=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 /* a: ana renk, b: kor/ışık rengi (doğrusal) */
 const RUH=[{k:'kor',a:[1,.26,.04],b:[1,.76,.34]},{k:'ayaz',a:[.16,.52,1],b:[.80,.96,1]},{k:'simsek',a:[.36,.30,1],b:[.86,.88,1]},{k:'kan',a:[.80,.02,.05],b:[1,.36,.28]},
  {k:'golge',a:[.20,.05,.34],b:[.62,.34,1]},{k:'yildiz',a:[.20,.22,.80],b:[1,.94,.80]},{k:'fisilti',a:[.06,.62,.34],b:[.66,1,.78]},{k:'gunes',a:[1,.56,.10],b:[1,.93,.66]}];
 const UID={hasat:3,agiz:6},OZ={kivilcim:0,alevizi:0,buzul:1,cig:1,firtina:2,yildirim:2,vampir:3,kanayin:3,golge:4,avci:4,kemik:6,ezici:7};
 function ruh(it){if(!it||it.kind!=='gear'||!(it.rar>=3))return null;if(UID[it.uid]!=null)return RUH[UID[it.uid]];if(it.asp&&OZ[it.asp.k]!=null)return RUH[OZ[it.asp.k]];
  let b=-1,v=0;for(const m of it.mods||[]){const k=m.k||'',i=/^(fire|ignite)/.test(k)?0:/^(cold|freeze|chill)/.test(k)?1:/^(light|shock|luckyChain|chains)/.test(k)?2:/^leech/.test(k)?3:-1;if(i>=0&&Math.abs(+m.v||0)>v){v=Math.abs(+m.v||0);b=i;}}
  if(b>=0)return RUH[b];let h=7;const s=String(it.name||it.base||'')+(it.id||0);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;h=Math.imul(h^h>>>15,2246822519)>>>0;return RUH[4+(h>>>13)%4];}
 const acik=()=>AK&&!SET.nf12&&FX13.on;
 /* ortak doku: her ruhun kendi deseni. u: boy 0..1, v: genişlik −1..1 */
 const DESEN=`float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
 float desen(float k,float u,float v,float t){float a=abs(v),s=1.-a;
  if(k<.5){float z=n(vec2(u*7.-t*2.6,v*2.6+t*.5))*.65+n(vec2(u*17.-t*4.8,v*6.))*.35;return smoothstep(a*.95,a*.95+.35,z+.12)*s*1.5;}
  if(k<1.5){vec2 q=vec2(u*9.,v*2.2),i=floor(q),f=fract(q);float d=9.,e=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h(i+g),h(i+g+7.3));float m=length(g+o-f);if(m<d){e=d;d=m;}else if(m<e)e=m;}return ((1.-smoothstep(.0,.10,e-d))*.85+.22*smoothstep(.55,.0,d))*s*(.8+.35*sin(t*1.7+i.x*2.));}
  if(k<2.5){float q=floor(t*13.),o=0.;for(int j=0;j<2;j++){float c=float(j)*5.+q,y=(n(vec2(u*8.,c))-.5)*1.5+(n(vec2(u*23.,c*1.7))-.5)*.45;o+=.040/(abs(v-y)+.030);}return min(1.9,o*.62)*smoothstep(1.,.7,a)*step(.24,h(vec2(q,3.)));}
  if(k<3.5){float c=floor(v*7.),l=fract(u*1.3-t*(.45+.5*h(vec2(c,1.)))+h(vec2(c,2.))),w=1.-abs(fract(v*7.)-.5)*2.;return (smoothstep(.55,1.,l)*step(l,.985)*w*1.25+.32*n(vec2(u*5.-t,v*3.)))*s;}
  if(k<4.5){float z=n(vec2(u*4.-t*.9,v*2.+t*.3))*.6+n(vec2(u*9.+t*.6,v*5.))*.4;return smoothstep(.30,.72,z)*s*1.25;}
  if(k<5.5){vec2 q=vec2(u*11.-t*.18,v*3.2),i=floor(q),f=fract(q)-.5-(vec2(h(i),h(i+3.1))-.5)*.6;float w=pow(.5+.5*sin(t*3.+h(i+9.)*40.),3.);return (.011/(dot(f,f)+.007)*w*step(.42,h(i+5.))+.20*n(vec2(u*3.+t*.2,v*2.)))*s;}
  if(k<6.5){float o=0.;for(int j=0;j<3;j++){float c=float(j);o+=.055/(abs(v-.62*sin(u*(6.+c*1.7)-t*(2.1+c*.4)+c*2.1)*(.35+.65*u))+.05);}return min(1.5,o*.50)*s;}
  float r=.5+.5*sin(u*34.-t*5.);return (pow(s,2.2)*.72+pow(r,8.)*pow(s,.7)*.85);}`;
 const SON=`\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}`;
 const PRE={transparent:true,depthWrite:false,fog:false,side:T3.DoubleSide,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor};
 const U={t:{value:0},k:{value:0},ca:{value:new T3.Vector3()},cb:{value:new T3.Vector3()},p0:{value:new T3.Vector3()},p1:{value:new T3.Vector3()},en:{value:.1},pu:{value:0},gu:{value:0}};
 const N9=26,UC=new T3.Vector3(),DP=new T3.Vector3();
 /* ağız ışığı: kameraya dönen tek şerit + ağızdan kopan zerreler, tek örgü */
 function kur(){
  const p=[],q=[],ix=[],M=MOBILE?10:22;for(let i=0;i<=10;i++)for(const s of[-1,1]){p.push(i/10,s,0);q.push(0,0,0);}for(let i=0;i<10;i++){const a=i*2;ix.push(a,a+1,a+3,a,a+3,a+2);}
  for(let i=0;i<M;i++){const o=p.length/3,r=(i*.618+.13)%1,f=(i*.377+.4)%1;for(const[x,y]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,1);q.push(r,f,.6+.8*((i*.71)%1));}ix.push(o,o+1,o+2,o,o+2,o+3);}
  const g=new T3.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new T3.Float32BufferAttribute(p,3));g.setAttribute('q',new T3.Float32BufferAttribute(q,3));
  const m=new T3.ShaderMaterial({...PRE,uniforms:U,vertexShader:`attribute vec3 q;uniform vec3 p0,p1;uniform float t,k,en,pu;varying vec3 V;varying float S;void main(){S=position.z;
   if(position.z<.5){vec4 a=modelViewMatrix*vec4(p0,1.),b=modelViewMatrix*vec4(p1,1.);vec2 d=b.xy-a.xy;float l=length(d);d=l>.02?d/l:vec2(0.,1.);float u=position.x;vec4 c=mix(a,b,u*1.10-.02);c.xy+=vec2(-d.y,d.x)*position.y*en*(1.+.7*pu)*(k<.5?.75+.7*u:1.);c.z+=.03;V=vec3(u,position.y,0.);gl_Position=projectionMatrix*c;}
   else{float y=fract(t*(k>.5&&k<1.5?.32:.55)*q.z+q.y),sg=k>2.5&&k<3.5?-1.:1.;vec4 w=modelMatrix*vec4(mix(p0,p1,.12+.88*q.x),1.);w.y+=sg*y*y*(k>.5&&k<1.5?.12:.62);w.x+=sin(q.x*40.+t*1.9)*.14*y;w.z+=cos(q.x*31.+t*1.6)*.14*y;vec4 c=viewMatrix*w;float z=(.018+.022*q.z)*(1.-y)*(1.+pu);c.xy+=position.xy*vec2(1.,k>2.5&&k<3.5?1.8:1.)*z;V=vec3(position.xy,smoothstep(0.,.12,y)*(1.-y));gl_Position=projectionMatrix*c;}}`,
   fragmentShader:`uniform float t,k,pu,gu;uniform vec3 ca,cb;varying vec3 V;varying float S;${DESEN}
   void main(){if(S>.5){float d=length(V.xy);if(k>.5&&k<1.5||k>4.5&&k<5.5)d=min(d,abs(V.x)+abs(V.y));float a=smoothstep(1.,.1,d)*V.z*gu;gl_FragColor=vec4(mix(ca,cb,a)*a*1.3,a*(k>3.5&&k<4.5?.55:.10));}
   else{float u=V.x,e=smoothstep(0.,.10,u)*smoothstep(1.,.86,u),d=desen(k,u,V.y,t)*e*gu,ic=pow(max(0.,1.-abs(V.y)),3.)*e*gu;vec3 c=mix(ca,cb,clamp(d*.75+ic*.4,0.,1.))*(d*(.66+.75*pu)+ic*(.14+.32*pu));gl_FragColor=vec4(c,clamp(d,0.,1.)*(k>3.5&&k<4.5?.62:.12));}${SON}`});
  const o=S.m=new T3.Mesh(g,m);o.name='ruh930';o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=8;o.userData.keep12=1;o.visible=false;
  /* silahın son hâli ancak çizim anında bellidir (tutuş ve IK sonrası): dünya matrisi oradan alınır, gecikme olmaz */
  o.onBeforeRender=()=>{if(!S.w)return;o.matrixWorld.copy(S.w.matrixWorld);if(S.iz&&S.ornek){S.ornek=0;ornekle();}};scene.add(o);
  /* savuruş izi: son 26 örnek, halka yerine kaydırma (küçük) */
  const ig=new T3.BufferGeometry(),A=new T3.BufferAttribute(new Float32Array(N9*6),3).setUsage(T3.DynamicDrawUsage),B=new T3.BufferAttribute(new Float32Array(N9*6),3).setUsage(T3.DynamicDrawUsage),I=[];for(let i=0;i<N9-1;i++){const a=i*2;I.push(a,a+1,a+3,a,a+3,a+2);}
  ig.setIndex(I);ig.setAttribute('position',A);ig.setAttribute('q',B);
  const im=new T3.ShaderMaterial({...PRE,uniforms:U,vertexShader:`attribute vec3 q;uniform float t;varying vec3 V;void main(){V=vec3(q.x,q.y,(t-q.z)/.46);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float t,k,gu;uniform vec3 ca,cb;varying vec3 V;${DESEN}
   void main(){float y=V.z;if(y>1.||y<0.)discard;float s=1.-y,v=V.y*2.-1.,d=desen(k,V.x*.55,v*.92,t)*1.15+.22*pow(V.y,3.),uc=smoothstep(.80,.97,V.y)*smoothstep(1.,.985,V.y);float a=(d*smoothstep(0.,.35,V.y)*s*s+uc*s*s*s*1.3)*gu;
   gl_FragColor=vec4(mix(ca,cb,clamp(uc*s*.8+d*.30,0.,1.))*a*.95,clamp(a,0.,1.)*(k>3.5&&k<4.5?.7:.10));${SON}`});
  const z=S.iz=new T3.Mesh(ig,im);z.name='ruhiz930';z.frustumCulled=false;z.renderOrder=7;z.userData.keep12=1;z.visible=false;S.A=A;S.B=B;S.say=0;S.yol=0;scene.add(z);}
 function ornekle(){const A=S.A.array,B=S.B.array,m=S.m.matrixWorld;UC.copy(U.p1.value).applyMatrix4(m);DP.copy(U.p0.value).lerp(U.p1.value,.30).applyMatrix4(m);
  const n=S.say;if(n){const j=(n-1)*6,d=Math.hypot(A[j+3]-UC.x,A[j+4]-UC.y,A[j+5]-UC.z);if(d<.035)return;if(d>1.3||U.t.value-B[j+2]>.1){/* kare atladı: kopuk parça yerine baştan başla */S.say=0;S.yol=0;ornekle();return;}S.yol+=d;}
  if(n===N9){A.copyWithin(0,6);B.copyWithin(0,6);}else S.say++;const i=(S.say-1)*6,t=U.t.value;
  A[i]=DP.x;A[i+1]=DP.y;A[i+2]=DP.z;A[i+3]=UC.x;A[i+4]=UC.y;A[i+5]=UC.z;B[i]=S.yol;B[i+1]=0;B[i+2]=t;B[i+3]=S.yol;B[i+4]=1;B[i+5]=t;S.A.needsUpdate=S.B.needsUpdate=true;S.iz.geometry.setDrawRange(0,Math.max(0,S.say-1)*6);}
 /* silahın uzun ekseni: görünen örgüden bir kez okunur */
 const inv=new T3.Matrix4(),mm=new T3.Matrix4(),v9=new T3.Vector3();
 function olc(w){w.updateWorldMatrix(true,true);inv.copy(w.matrixWorld).invert();const a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];let n=0;
  w.traverse(o=>{if(!o.isMesh||!o.visible||!(o.layers.mask&1)||!o.geometry||!o.geometry.attributes.position||o.material&&o.material.transparent&&o.material.opacity<.6)return;const p=o.geometry.attributes.position,s=Math.max(1,p.count/240|0);mm.multiplyMatrices(inv,o.matrixWorld);for(let i=0;i<p.count;i+=s){v9.fromBufferAttribute(p,i).applyMatrix4(mm);n++;for(let k=0;k<3;k++){const c=v9.getComponent(k);if(c<a[k])a[k]=c;if(c>b[k])b[k]=c;}}});
  if(n<4)return 0;let k=2;for(let i=0;i<3;i++)if(b[i]-a[i]>(b[k]-a[k])*1.15)k=i;const p=U.p0.value,q=U.p1.value,L=b[k]-a[k];if(!(L>.05&&L<4))return 0;
  for(let i=0;i<3;i++){const c=(a[i]+b[i])/2;p.setComponent(i,i===k?a[i]:c);q.setComponent(i,i===k?b[i]:c);}
  /* yakın dövüşte kabza ışımaz; asada yalnız üst yarı */if(k===2&&a[2]<.02&&b[2]>.3)p.z=/staff|wand|scythe|spear|axe|mace|hammer|flail/.test(S.tur)?b[2]*.55:Math.min(.16,b[2]*.3);
  let g=0;for(let i=0;i<3;i++)if(i!==k)g=Math.max(g,b[i]-a[i]);U.en.value=Math.max(.085,Math.min(.24,g*.5+.055));S.boy=p.distanceTo(q);return 1;}
 /* ---------- yer mührü ---------- */
 const Y9=10;let ya,yb;
 function kurYer(){const g=new T3.InstancedBufferGeometry(),q=new T3.PlaneGeometry(2,2);g.index=q.index;g.setAttribute('position',q.attributes.position);ya=new T3.InstancedBufferAttribute(new Float32Array(Y9*4),4);yb=new T3.InstancedBufferAttribute(new Float32Array(Y9*4).fill(-99),4);g.setAttribute('a1',ya);g.setAttribute('a2',yb);g.instanceCount=Y9;
  const m=new T3.ShaderMaterial({...PRE,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6,uniforms:{t:U.t,A:{value:RUH.map(r=>new T3.Vector3(...r.a))},B:{value:RUH.map(r=>new T3.Vector3(...r.b))}},
   vertexShader:`attribute vec4 a1,a2;uniform float t;uniform vec3 A[8],B[8];varying vec2 p;varying float k,y,z;varying vec3 ca,cb;void main(){k=a2.x;y=t-a2.y;z=a2.z>0.?t-a2.z:-1.;int i=int(k+.5);ca=A[i];cb=B[i];p=position.xy*1.15;gl_Position=y<0.||y>900.||z>.6?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(a1.x+p.x*a1.w,a1.y+.05,a1.z-p.y*a1.w,1.);}`,
   fragmentShader:`uniform float t;varying vec2 p;varying float k,y,z;varying vec3 ca,cb;${DESEN}
   float cz(float d,float w){return 1.-smoothstep(w*.35,w,abs(d));}
   float im(float k,vec2 p,float r,float a){float P=6.28318;
    if(k<.5){float s=abs(fract(a/P*5.)-.5)*2.;float f=.30+.42*pow(s,1.6)+.05*sin(t*3.+a*3.);return cz(r-f,.045)+.35*smoothstep(f,f-.22,r)*smoothstep(.12,.3,r);}
    if(k<1.5){float q=P/6.,b=abs(mod(a+q*.5,q)-q*.5);vec2 g=r*vec2(cos(b),sin(b));float o=cz(g.y,.028)*step(g.x,.76);for(int j=1;j<4;j++){float x=float(j)*.19;o+=cz((g.x-x)*.5-g.y*.86,.024)*step(g.y,.20-float(j)*.035)*step(x,g.x);}return o;}
    if(k<2.5){float q=P/7.,i=floor(a/q),b=(mod(a,q)-q*.5)*r,w=(n(vec2(r*9.,i*7.+floor(t*7.)))-.5)*.20;return cz(b-w,.032)*step(.10,r)*step(r,.55+.25*h(vec2(i,2.)));}
    if(k<3.5){float f=.40+.20*n(vec2(a*2.2+9.,1.))+.13*pow(n(vec2(a*6.+20.,4.)),3.);return smoothstep(f,f-.05,r)*(.45+.4*n(p*7.))+cz(r-f,.030);}
    if(k<4.5){float s=fract((a+log(r+.02)*2.6-t*.25)/P*4.);return smoothstep(.0,.25,s)*smoothstep(.75,.35,s)*smoothstep(.80,.45,r)*smoothstep(.05,.18,r);}
    if(k<5.5){float s=cos(a*4.);float f=.26+.44*pow(max(0.,s),10.)+.10*pow(max(0.,-s),8.);vec2 q=p*9.,i=floor(q),e=fract(q)-.5;return cz(r-f,.035)+.4*smoothstep(f,0.,r)+.014/(dot(e,e)+.012)*step(.90,h(i))*step(r,.8);}
    if(k<6.5){vec2 q=vec2(p.x,p.y);float g=abs(q.y)-(.30*(1.-pow(abs(q.x)/.62,2.)));return cz(g,.030)*step(abs(q.x),.62)+cz(r-.15,.03)+smoothstep(.08,.05,length(q*vec2(2.2,1.)))+cz(r-.72,.02)*step(.35,fract(a/P*9.+t*.05));}
    float s=abs(fract(a/P*12.)-.5)*2.;return cz(r-.25,.03)+.35*smoothstep(.25,.0,r)+smoothstep(.55,.95,s)*smoothstep(.72-.16*step(.5,fract(a/P*6.)),.32,r)*step(.32,r);}
   void main(){float r=length(p),a=atan(p.x,p.y);if(r>1.12)discard;float ac=smoothstep(0.,.55,y),so=z>0.?max(0.,1.-z/.45):1.;float gir=smoothstep(ac*1.1,ac*1.1-.18,r);
    float m=im(k,p,r,a+3.14159)*gir,h1=cz(r-.90,.022)*gir+cz(r-.83,.010)*gir*step(.3,fract(a*6.366+t*.04)),dl=exp(-9.*abs(r-ac*1.12))*max(0.,1.-y*1.25),nb=.72+.28*sin(t*2.2);
    float is=smoothstep(1.05,.35,r)*.50*gir;float g=(m*.95+h1*.75)*nb*(1.+2.2*exp(-y*2.6))+dl*1.5;vec3 c=mix(ca,cb,clamp(m*.5+dl,0.,1.))*g+ca*is*.22;gl_FragColor=vec4(c*so,clamp(is+m*.25,0.,.8)*so);${SON}`});
  const o=S.yer=new T3.Mesh(g,m);o.name='muhur930';o.frustumCulled=false;o.renderOrder=3;o.userData.keep12=1;scene.add(o);}
 function yaz(i,x,y,z,r,k,t0,t1){ya.setXYZW(i,x,y,z,r);yb.setXYZW(i,k,t0,t1,0);ya.needsUpdate=yb.needsUpdate=true;}
 const YER=new Array(Y9).fill(null);
 function sapla(o,R){/* silah ucu üstünde taşa saplanır */const it=o.it,m=it.m||(baseOf(it.base)||{}).m;if(!m||it.slot!=='weapon')return;
  let g=null;try{g=typeof SILAH695!=='undefined'&&SILAH695.on()?SILAH695.yap(m,it.cls||P.cls,it.unid?2:it.rar,SILAH695.tohum(it)):null;if(!g){g=weaponMesh(m,RCOL[Math.min(5,it.rar)]);S.ozel=1;}}catch(e){return;}if(!g)return;
  const w=new T3.Group();w.add(g);g.updateMatrixWorld(true);const b=new T3.Box3().setFromObject(g),L=b.max.z-b.min.z;if(!(L>.05&&L<4)){return;}
  const yay=b.max.y-b.min.y>L||b.max.x-b.min.x>L;if(yay){g.position.y=.5;}else{/* z ucu aşağı */g.rotation.x=Math.PI/2;g.position.y=b.max.z-Math.min(.24,L*.2);}
  w.rotation.set(.16,(it.id||0)*1.7%6.28,.12);w.scale.setScalar(1.35);w.traverse(q=>{if(q.isMesh){q.castShadow=false;q.userData.own930=1;}});const kap=o.g.children[0];if(kap)kap.visible=false;/* eski ışık sütunu silahı örtmesin: ince bir huzmeye iner */for(const c of o.g.children)if(c!==kap&&c.isMesh&&c.geometry&&c.geometry.type==='CylinderGeometry'){c.scale.x*=.22;c.scale.z*=.22;}o.g.add(w);o.s930.w=w;}
 function indi(o){const R=ruh(o.it);if(!R)return;const k=RUH.indexOf(R);let i=YER.findIndex(v=>!v);if(i<0){i=0;for(let j=1;j<Y9;j++)if(YER[j].s930.t<YER[i].s930.t)i=j;YER[i].s930.i=-1;}
  o.s930={i,k,t:U.t.value,w:null};YER[i]=o;S.n++;const y=gY10(o.x,o.z)||0;if(!S.yer)kurYer();if(S.yer.parent!==scene)scene.add(S.yer);yaz(i,o.x,y,o.z,o.it.rar>=5?2.1:o.it.rar===4?1.75:1.4,k,U.t.value,0);sapla(o,R);
  const n=LOW?6:MOBILE?14:26;for(let j=0;j<n;j++){const a=j/n*6.283,s=2.2+Math.random()*2.6;PA.emit(o.x+Math.cos(a)*.2,y+.1,o.z+Math.sin(a)*.2,Math.cos(a)*s,.6+Math.random()*2.6,Math.sin(a)*s,.45+Math.random()*.5,.05+Math.random()*.05,R.b,4,1.6,0);}
  if(o.it.slot==='weapon'){if(o.it.rar>=4)shake(.18);if(o.it.rar<5)sfx('slam');}}
 function yerTik(){for(let i=0;i<Y9;i++){const o=YER[i];if(o&&(!o.g.parent||S.Z!==Z||!Z.ground.includes(o))){yb.setZ(i,U.t.value||.001);yb.needsUpdate=true;YER[i]=null;}}
  const L=Z.ground;if(!L)return;for(let i=0;i<L.length;i++){const o=L[i];if(o.s930||o.kind!=='item'||!o.it||o.it.kind!=='gear'||!(o.it.rar>=3)||o.vy!=null||o.sx!=null)continue;o.s930={i:-1,t:0};indi(o);}}
 /* ---------- akış ---------- */
 if(AK)XTICK.push(dt=>{if(!P||!Z||S.err)return;try{S.t+=dt;U.t.value=(U.t.value+dt*(yavas?.35:1));const ok=acik()&&MODE==='play';
  if((S.bek-=dt)<=0){S.bek=.12;if(ok){if(S.yer||Z.ground&&Z.ground.length)yerTik();}S.Z=Z;}
  if(S.yer)S.yer.visible=ok;
  const r=P.rig,it=P.eq&&P.eq.weapon,w=r&&r.weapon;
  if(w!==S.w||(it&&it.id)!==S.id||!!(it&&it.unid)!==S.un||w&&w.userData.ocak695!==S.oc){S.w=w;S.id=it&&it.id;S.un=!!(it&&it.unid);S.oc=w&&w.userData.ocak695;S.say=0;S.R=w&&it&&!it.unid?ruh(it):null;S.ol=S.R?.25:0;S.hazir=0;S.tur=it&&(it.m||(baseOf(it.base)||{}).m)||'';
   if(S.R){U.k.value=RUH.indexOf(S.R);U.ca.value.set(...S.R.a);U.cb.value.set(...S.R.b);S.punch=1;}}
  if(S.R&&!S.hazir&&(S.ol-=dt)<=0){S.hazir=olc(w)?1:2;}
  const gor=ok&&S.R&&S.hazir===1&&!P.dead&&!r.kgw&&w.visible&&w.parent&&r.root.visible;
  if(gor&&!S.m)kur();if(!S.m)return;if(S.m.parent!==scene){scene.add(S.m);scene.add(S.iz);}
  S.m.visible=!!gor;if(!gor){S.iz.visible=false;S.say=0;return;}
  const vur=!!P.act&&P.actDur>0;if(vur&&P.actStamp!==S.act){S.act=P.actStamp;S.punch=Math.max(S.punch,.8);S.say=0;S.yol=0;}S.punch=Math.max(0,S.punch-dt*2.4);
  U.pu.value=S.punch;U.gu.value+=((it.rar>=5?1.15:it.rar===4?1:.85)*(vur||S.punch>.05?1:.8)-U.gu.value)*Math.min(1,dt*5);
  S.ornek=vur&&!LOW&&!P.roll?1:0;S.iz.visible=S.say>1&&U.t.value-S.B.array[(S.say-1)*6+2]<.5;
 }catch(e){S.err=1;if(S.m)S.m.visible=S.iz.visible=false;console.warn('930',e);}});
 return{S,RUH,ruh,U,YER,indi,DESEN};
})();
