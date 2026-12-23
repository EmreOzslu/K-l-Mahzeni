/* 931 · Yücelme: kahraman güçlendikçe görünüşü yücelir. Beş kademe: 10, 25, 50, 75, 100. seviye.
   Sırtta sınıfın ışıktan arması büyür: şövalyede kırık güneş, cadıda fırtına çemberi, avcıda kuzgun kanadı, rahipte kemikli hilal, arbaletçide dişli.
   II. kademeden sonra adımlar sınıfın izini bırakır; III. kademeden sonra pelerin eteğine rün işlenir. Kademe atlanınca arma yere açılır.
   cls17 zerrelerine, yol 18 halkasına ve 694 kumaşına dokunmaz. En çok iki çizim, ışık yok, oynanış ve kayıt değişmez. Kapatma: ?c931=0 */
const YUCE931=(()=>{
 const AK=acik710(931),T3=THREE,E9=[10,25,50,75,100],S={k:0,g:0,cls:'',P:null,m:null,yer:null,x:0,z:0,y:1,i:0,n:0,t:0,yat:0,err:0,pel:null};
 const yavas=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 const TUR={sovalye:0,bekci:0,cadi:1,avci:2,dansci:2,rahip:3,rahibe:3,arbalet:4},A=[[1,.24,.04],[.14,.44,1],[.16,.62,.30],[.72,.03,.10],[1,.50,.08]],B=[[1,.80,.40],[.80,.95,1],[.82,1,.74],[1,.62,.50],[1,.90,.58]];
 const kademe=l=>{let k=0;for(const e of E9)if(l>=e)k++;return k;},acik=()=>AK&&!SET.nf12&&FX13.on;
 /* arma: p birim daire, k sınıf, d kademe (1..5, ara değer geçiş) */
 const ARMA=`float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
 float cz(float d,float w){return 1.-smoothstep(w*.3,w,abs(d));}float ac(float d,float e){return clamp(d-e+1.,0.,1.);}
 float arma(vec2 p,float k,float d,float t){float r=length(p),a=atan(p.x,p.y),P=6.28318,f=a/P+.5,o=0.;
  if(k<.5){/* kırık güneş: üstte açık halka, uzayan kılıç ışınlar */
   float kr=step(.06,abs(fract(f*3.+.17)-.5))*step(.10+.0*d,n(vec2(a*5.,2.))),q=floor(f*16.),s=abs(fract(f*16.)-.5)*2.,L=mix(.60,.98,mod(q,2.)<.5?1.:.45)*(.80+.20*sin(t*1.6+q*2.1));
   o+=cz(r-.46,.045)*kr*ac(d,1.)+cz(r-.38,.014)*ac(d,2.);o+=smoothstep(1.,.35,s+(r-.5)*1.25)*step(.52,r)*smoothstep(L,L-.10,r)*ac(d,2.)*(mod(q,2.)<.5?1.:ac(d,3.));
   o+=cz(r-.24,.02)*ac(d,3.)+smoothstep(.9,.2,abs(fract(f*8.)-.5)*2.+(.36-r)*3.)*step(.25,r)*step(r,.36)*ac(d,4.);o+=(cz(r-.66,.012)*step(.35,fract(f*24.+t*.02)))*ac(d,5.);}
  else if(k<1.5){/* fırtına çemberi: dönen rünler, altıgen, çakan damar */
   float ru=step(.42,h(floor(vec2((f+t*.012)*30.,(r-.60)*22.))))*step(.60,r)*step(r,.735);
   o+=cz(r-.56,.020)*ac(d,1.)+cz(r-.77,.016)*ac(d,2.)+ru*.75*ac(d,2.);
   for(int j=0;j<2;j++){float z=t*(j==0?.22:-.16)+float(j)*.52,q=P/3.,b=mod(a+z,q)-q*.5;o+=cz(r*cos(b)-.27,.018)*step(r,.56)*ac(d,3.);}
   float w=(n(vec2(r*8.,floor(t*8.)))-.5)*.26,c=mod(a,P/5.)-P/10.;o+=cz(c*r-w*r,.026)*step(.56,r)*step(r,1.)*step(.45,h(vec2(floor(a/(P/5.)),floor(t*8.))))*ac(d,4.)*1.3;o+=cz(r-.90,.012)*step(.5,fract(f*12.-t*.05))*ac(d,5.);}
  else if(k<2.5){/* kuzgun kanadı: iki yana açılan tüyler */
   vec2 q=vec2(abs(p.x)-.05,p.y+.22);float R=length(q),z=atan(q.y,q.x),nf=4.+d,u=(z+.50)/2.05*nf,i=floor(u),s=abs(fract(u)-.5)*2.,L=(.50+.55*sin(clamp((i+1.)/nf,0.,1.)*2.5))*(.92+.05*sin(t*1.8+i*.7));
   float iz=step(0.,u)*step(u,nf);o+=iz*smoothstep(.98,.55,s+pow(R/L,5.)*.9)*step(.13,R)*(.32+.68*smoothstep(.25,1.,R/L))*ac(d,1.);o+=iz*cz(s*.5*R,.012)*step(R,L*.95)*step(.16,R)*ac(d,2.);
   o+=iz*smoothstep(.98,.6,s+pow(R/(L*.52),5.)*.9)*step(.1,R)*.5*ac(d,3.);o+=cz(length(p-vec2(0.,.16))-.12,.02)*ac(d,4.)+cz(r-.93,.012)*step(.55,fract(f*16.+t*.03))*ac(d,5.);}
  else if(k<3.5){/* kemikli hilal */
   float c1=length(p)-.62,c2=length(p-vec2(0.,.26))-.56,hl=smoothstep(.02,-.02,c1)*smoothstep(-.02,.02,c2);
   o+=hl*(.50+.5*n(p*7.+vec2(0.,t*.3)))*ac(d,1.)+cz(c1,.02)*step(0.,c2)*ac(d,1.);
   float q=floor(f*18.),s=abs(fract(f*18.)-.5)*2.,L=.66+.28*(.5+.5*cos(a+3.14159));o+=smoothstep(1.,.45,s+(r-.62)*2.1)*step(.64,r)*step(r,L)*ac(d,2.);
   float g=length((p-vec2(0.,.20))*vec2(1.,1.6))-.17;o+=(cz(g,.022)+smoothstep(.07,.03,length(p-vec2(0.,.20))))*ac(d,3.);float dm=fract(p.y*1.4+t*.35+h(vec2(floor(p.x*12.),1.)));o+=smoothstep(.75,1.,dm)*step(abs(fract(p.x*12.)-.5),.12)*step(p.y,-.45)*step(-.98,p.y)*step(abs(p.x),.5)*ac(d,4.);o+=cz(r-.95,.012)*step(.4,fract(f*9.-t*.03))*ac(d,5.);}
  else{/* dişli */
   float z=f+t*.018,s=smoothstep(.12,.20,abs(fract(z*12.)-.5)),R=mix(.70,.58,s);o+=smoothstep(R,R-.02,r)*step(.44,r)*.55*ac(d,1.)+cz(r-R,.022)*ac(d,1.)+cz(r-.44,.02)*ac(d,2.);
   float b=abs(fract((f-t*.03)*6.)-.5)*r;o+=smoothstep(.055,.03,b)*step(.14,r)*step(r,.44)*ac(d,3.)*.8;float z2=f-t*.03;o+=cz(r-mix(.20,.15,smoothstep(.12,.2,abs(fract(z2*8.)-.5))),.02)*ac(d,3.);o+=smoothstep(.10,.05,abs(fract(f*4.+.125)-.5)*r)*step(.74,r)*step(r,.95)*ac(d,4.)+cz(r-.92,.014)*step(.3,fract(f*8.))*ac(d,5.);}
  return o;}`,SON=`\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}`;
 const PRE={transparent:true,depthWrite:false,fog:false,side:T3.DoubleSide,blending:T3.CustomBlending,blendSrc:T3.OneFactor,blendDst:T3.OneMinusSrcAlphaFactor};
 const U={t:{value:0},k:{value:0},d:{value:0},gu:{value:0},ca:{value:new T3.Vector3()},cb:{value:new T3.Vector3()},tr:{value:0}};
 const Q=new T3.Matrix4(),M9=new T3.Matrix4(),e9=new T3.Euler(),s9=new T3.Vector3(),p9=new T3.Vector3(),q9=new T3.Quaternion();
 function kur(){const m=new T3.ShaderMaterial({...PRE,uniforms:U,vertexShader:`varying vec2 p;void main(){p=position.xy*1.08;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`uniform float t,k,d,gu;uniform vec3 ca,cb;varying vec2 p;${ARMA}
   void main(){float r=length(p);if(r>1.07)discard;float m=arma(p,k,d,t),sis=(.5+.5*n(p*4.+vec2(t*.3,-t*.5)))*smoothstep(1.,.15,r);float al=smoothstep(-1.05,-.35,p.y);/* alt yarı sönük: bacakları örtmesin */
   float g=min(1.5,m)*(.78+.22*sin(t*1.9+r*4.))*mix(.35,1.,al)*gu;vec3 c=mix(ca,cb,clamp(m*.42-.16,0.,.62))*g*.86+ca*sis*.10*gu*al;gl_FragColor=vec4(c,clamp(g*.55+sis*.16*al*gu,0.,.72));${SON}`});
  const o=S.m=new T3.Mesh(new T3.PlaneGeometry(2,2),m);o.name='arma931';o.frustumCulled=false;o.matrixAutoUpdate=false;o.renderOrder=6;o.userData.keep12=1;o.visible=false;
  o.onBeforeRender=()=>{const y=P&&P.rig&&P.rig.yaw;if(!y)return;const s=S.boy||.6,f=y.matrixWorld.elements,c=camera.matrixWorld.elements;/* sırtın arkasında durur; yüzü hep yukarıdan bakan kameraya yatar */let b=f[8]*c[8]+f[10]*c[10];b/=(Math.hypot(f[8],f[10])*Math.hypot(c[8],c[10]))||1;S.yat+=(-.72*b-S.yat)*.18;o.matrixWorld.multiplyMatrices(y.matrixWorld,M9.compose(p9.set(0,1.30+s*.30,-.30-s*.10),q9.setFromEuler(e9.set(S.yat,0,0)),s9.set(s,s,s)));};scene.add(o);}
 /* ---------- ayak izi ve tören: yerde örnekli mühür ---------- */
 const N9=MOBILE?16:26;let a1,a2;
 function kurYer(){const g=new T3.InstancedBufferGeometry(),q=new T3.PlaneGeometry(2,2);g.index=q.index;g.setAttribute('position',q.attributes.position);a1=new T3.InstancedBufferAttribute(new Float32Array(N9*4),4);a2=new T3.InstancedBufferAttribute(new Float32Array(N9*4).fill(-99),4);g.setAttribute('a1',a1);g.setAttribute('a2',a2);g.instanceCount=N9;
  const m=new T3.ShaderMaterial({...PRE,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,uniforms:U,
   vertexShader:`attribute vec4 a1,a2;uniform float t;varying vec2 p;varying float y,b,d9;void main(){b=a2.y;d9=a2.z;y=(t-a2.x)/(b>.5?3.2:1.9);p=position.xy*1.08;float s=sin(a2.w),c=cos(a2.w);vec2 w=vec2(p.x*c+p.y*s,-p.x*s+p.y*c)*a1.w;gl_Position=y<0.||y>1.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(a1.x+w.x,a1.y+.045,a1.z+w.y,1.);}`,
   fragmentShader:`uniform float t,k;uniform vec3 ca,cb;varying vec2 p;varying float y,b,d9;${ARMA}
   float iz(vec2 p,float k){float r=length(p),a=atan(p.x,p.y);if(k<.5){float v=n(p*5.+9.);return cz(v-.5,.07)*smoothstep(.95,.25,r)+smoothstep(.45,.0,length(p*vec2(1.7,1.)))*.55;}
    if(k<1.5){float q=1.0472,g=abs(mod(a+q*.5,q)-q*.5);vec2 e=r*vec2(cos(g),sin(g));return (cz(e.y,.07)+cz((e.x-.40)*.6-e.y*.9,.06)*step(e.y,.28))*step(e.x,.88);}
    if(k<2.5){vec2 q=vec2(abs(p.x),p.y);return smoothstep(.10,.03,abs(q.x-.42*(p.y+.15)*step(-.15,p.y)))*step(abs(p.y),.8)+smoothstep(.08,.03,q.x)*step(-.8,p.y)*step(p.y,.85);}
    if(k<3.5){float f=.45+.28*n(vec2(a*2.+7.,3.))+.2*pow(n(vec2(a*5.+7.,8.)),3.);return smoothstep(f,f-.1,r)*(.5+.5*n(p*6.));}
    return cz(r-mix(.72,.55,smoothstep(.1,.2,abs(fract(a/6.28318*8.)-.5))),.07)+smoothstep(.25,.15,r)*.7;}
   void main(){float r=length(p);if(r>1.07)discard;float s=1.-y;if(b>.5){float ac=smoothstep(0.,.22,y),g=smoothstep(ac*1.15,ac*1.15-.2,r),m=arma(p,k,d9,t)*g,dl=exp(-11.*abs(r-ac*1.1))*max(0.,1.-y*3.2);float o=(m*(1.+2.*exp(-y*9.))+dl*1.6)*s*s;gl_FragColor=vec4(mix(ca,cb,clamp(m*.5+dl,0.,1.))*o,clamp(g*.45*s*smoothstep(1.05,.4,r),0.,1.));}
    else{float m=iz(p,k)*s*s;gl_FragColor=vec4(mix(ca,cb,s*s*.6)*m*(.35+.09*d9),clamp(m*.35,0.,.5));}${SON}`});
  const o=S.yer=new T3.Mesh(g,m);o.name='adim931';o.frustumCulled=false;o.renderOrder=3;o.userData.keep12=1;scene.add(o);}
 function bas(x,z,r,b,d,yon){if(!S.yer)kurYer();if(S.yer.parent!==scene)scene.add(S.yer);const i=S.i;S.i=(i+1)%N9;S.n++;a1.setXYZW(i,x,gY10(x,z)||0,z,r);a2.setXYZW(i,U.t.value,b,d,yon);a1.needsUpdate=a2.needsUpdate=true;}
 const AD=['','Uyanış','Kor','Yemin','Taç','Yüceliş'],EN=['','Awakening','Ember','Oath','Crown','Ascension'];
 function toren(k){S.son=k;bas(P.x,P.z,1.7+k*.42,1,k,P.face||0);const c=B[U.k.value|0],n=LOW?8:MOBILE?20:40;for(let i=0;i<n;i++){const a=i/n*12.566,s=.5+Math.random()*1.3;PA.emit(P.x+Math.cos(a)*s,.1,P.z+Math.sin(a)*s,-Math.sin(a)*1.3,2+Math.random()*3.6,Math.cos(a)*1.3,.7+Math.random()*.8,.05+Math.random()*.06,c,2,1,0);}
  msg(T16('Yücelme '+'I II III IV V'.split(' ')[k-1]+' · '+AD[k]+': sırtındaki arma büyüdü.','Ascent '+'I II III IV V'.split(' ')[k-1]+' · '+EN[k]+': the sigil on your back has grown.'));}
 /* pelerin eteği: 694'ün kendi malzemesine kademeyle açılan rün sırası (tek ek, bir kez) */
 function pelerin(){const m=typeof PELERIN694!=='undefined'&&PELERIN694.S.m&&PELERIN694.S.m.material;if(!m||S.pel===m)return;S.pel=m;const eski=m.onBeforeCompile,key=m.customProgramCacheKey;
  m.onBeforeCompile=function(s,r){eski&&eski.call(this,s,r);Object.assign(s.uniforms,{t931:U.t,g931:U.tr,c931:U.cb,d931:U.ca});if(!s.fragmentShader.includes('#include <emissivemap_fragment>')||!s.vertexShader.includes('#include <uv_vertex>'))return;
   s.vertexShader='varying vec2 v931;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\n v931=uv;');
   s.fragmentShader='varying vec2 v931;uniform float t931,g931;uniform vec3 c931,d931;\n'+s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   if(g931>.01){float e9=v931.y;vec2 q9=vec2(v931.x*12.,e9*24.-2.6),i9=floor(q9),f9=fract(q9)-.5;float s9=fract(sin(dot(i9,vec2(12.99,78.23)))*43758.5);
    float b9=step(1.,q9.y)*step(q9.y,4.)*step(.40,s9)*step(max(abs(f9.x),abs(f9.y)),.36),k9=smoothstep(.05,.01,abs(q9.y-.55)*.2)+smoothstep(.05,.01,abs(q9.y-4.5)*.2)*.6;
    totalEmissiveRadiance+=mix(d931,c931,.35)*(b9*1.7+k9*1.1)*g931*(.7+.3*sin(t931*2.+v931.x*9.));}`);};
  m.customProgramCacheKey=function(){return(key?key.call(this):'')+'|931';};m.needsUpdate=true;}
 if(AK)XTICK.push(dt=>{if(!P||!Z||S.err)return;try{U.t.value=(U.t.value+dt*(yavas?.35:1));const r=P.rig;if(!r||!r.root)return;
  const k=kademe(P.lvl||1);if(S.P!==P||S.cls!==P.cls){S.P=P;S.cls=P.cls;S.k=k;U.d.value=k;const t=TUR[P.cls]??0;U.k.value=t;U.ca.value.set(...A[t]);U.cb.value.set(...B[t]);}
  const ok=acik()&&MODE==='play'&&!P.dead&&!r.kgw&&r.root.visible;
  if(k>S.k&&ok){S.k=k;toren(k);}else if(k<S.k)S.k=k;
  U.d.value+=(k-U.d.value)*Math.min(1,dt*1.6);if(U.d.value>k-.004)U.d.value=k;
  const vur=!!P.act&&P.actDur>0;U.gu.value+=((k&&ok&&!P.riding&&!P.roll?(vur?.95:.55)+.05*k:0)-U.gu.value)*Math.min(1,dt*(vur?9:3));S.boy=.52+.11*U.d.value;
  if(k&&!S.m)kur();if(S.m){if(S.m.parent!==scene)scene.add(S.m);S.m.visible=ok&&k>0&&U.gu.value>.02;}
  U.tr.value=ok&&k>=3?.35+.3*(k-3)+(vur?.25:0):0;if(k>=3)pelerin();
  if(S.yer)S.yer.visible=acik()&&MODE==='play';
  if(k>=2&&ok&&!LOW&&!P.riding){const dx=P.x-S.x,dz=P.z-S.z,d=dx*dx+dz*dz;if(d>.55){if(d<9&&!P.roll){const a=Math.atan2(dx,dz);S.y*=-1;bas(P.x+Math.cos(a)*.15*S.y,P.z-Math.sin(a)*.15*S.y,.21+.02*k,0,k,a);}S.x=P.x;S.z=P.z;}}
 }catch(e){S.err=1;if(S.m)S.m.visible=false;console.warn('931',e);}});
 return{S,U,kademe,toren,bas,E9};
})();
