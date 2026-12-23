/* 801 · Dipsiz Kuyu: odaların dışındaki düz gri boşluk aşağı inen gerçek bir kuyuya döner.
 Aşağıda üç kat derinlikte başka mahzenlerin planları, köprüler, fenerli pencereler; en dipte kor ışığı. Kamera yürüdükçe katmanlar ayrı ayrı kayar.
 Oda kenarları havada bitmez: kemerli taş ayaklar karanlığa iner. Duvar üstleri artık simsiyah değil, fenere göre okunan taş.
 Yöntem: boşluk pikselinde ışın üç yatay düzlemi keser, tek 512'lik plan dokusunu okur (kod çizer, dosya yok). Uzak derinlikte çizilir, önü kapalı piksel hesaplanmaz.
 671'in ayakları ve 34'ün boşluk düzlemi gizlenir, silinmez. Kapatma: ?c801=0 */
const KUYU801=(()=>{
 const off=/[?&]c801=0\b/.test(location.search)||KG800.off,S={z:null,g:null,t:.2,giz:[],n:0};
 const on=()=>!off&&!LOW&&KG800.on();
 /* ---- aşağıdaki katların planı: r ılık ışık, g taş, b pencere, a pus ---- */
 let TX=null;
 function plan(){
  if(TX)return TX;const N=512,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d'),r=mulberry(80117),W8=(f)=>{for(const i of[-N,0,N])for(const j of[-N,0,N]){x.save();x.translate(i,j);f();x.restore();}};
  x.fillStyle='#000';x.fillRect(0,0,N,N);x.globalCompositeOperation='lighter';
  const M=6,q=N/M,O=[];
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){if(r()<.24){O.push(null);continue;}const w=q*(.36+r()*.42),h=q*(.32+r()*.4),X=i*q+(q-w)*r(),Y=j*q+(q-h)*r();O.push([X,Y,w,h,r(),r()]);}
  const kopru=(a,b)=>{const ax=a[0]+a[2]/2,ay=a[1]+a[3]/2,bx=b[0]+b[2]/2,by=b[1]+b[3]/2;W8(()=>{x.strokeStyle='rgb(0,50,0)';x.lineWidth=8;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,ay);x.lineTo(bx,by);x.stroke();});};
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const a=O[j*M+i];if(!a)continue;const b=O[j*M+(i+1)%M],d=O[((j+1)%M)*M+i];if(b&&i<M-1&&r()<.7)kopru(a,b);if(d&&j<M-1&&r()<.7)kopru(a,d);}
  /* oda: köşeli, yuvarlak kule, avlulu ya da yıkık; dış duvar açık, zemin karolu */
  const oda=o=>{const[X,Y,w,h,k,t]=o,v=96+k*40|0;W8(()=>{x.globalCompositeOperation='source-over';
   if(t<.2){const R=Math.min(w,h)/2,cx=X+w/2,cy=Y+h/2;x.fillStyle='rgb(0,205,0)';x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.fillStyle=`rgb(0,${v},0)`;x.beginPath();x.arc(cx,cy,R-5,0,7);x.fill();x.strokeStyle=`rgb(0,${v-26},0)`;x.lineWidth=1;for(let q=8;q<R-5;q+=8){x.beginPath();x.arc(cx,cy,q,0,7);x.stroke();}}
   else{x.fillStyle='rgb(0,205,0)';x.fillRect(X,Y,w,h);if(t<.42)x.fillRect(X+w*.55,Y-h*.22,w*.32,h*.4);x.fillStyle=`rgb(0,${v},0)`;x.fillRect(X+5,Y+5,w-10,h-10);
    x.fillStyle=`rgb(0,${v-24},0)`;for(let a=9;a<w-6;a+=9)x.fillRect(X+a,Y+5,1,h-10);for(let a=9;a<h-6;a+=9)x.fillRect(X+5,Y+a,w-10,1);
    if(t>.72&&w>30&&h>26){x.fillStyle='rgb(0,205,0)';x.fillRect(X+w*.3,Y+h*.3,w*.4,h*.4);x.fillStyle='#000';x.fillRect(X+w*.3+3,Y+h*.3+3,w*.4-6,h*.4-6);}
    if(t>.5&&t<.62){x.fillStyle='#000';x.beginPath();x.moveTo(X+w,Y+h);x.lineTo(X+w*.55,Y+h);x.lineTo(X+w*.7,Y+h*.78);x.lineTo(X+w*.82,Y+h*.7);x.lineTo(X+w*.86,Y+h*.5);x.lineTo(X+w,Y+h*.42);x.fill();}}
   x.globalCompositeOperation='lighter';});};
  for(const o of O)if(o)oda(o);
  /* fenerler */
  for(const o of O){if(!o||r()<.2)continue;const n=1+(r()*3|0);for(let k=0;k<n;k++){const X=o[0]+8+r()*(o[2]-16),Y=o[1]+8+r()*(o[3]-16),R=9+r()*17;W8(()=>{const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(242,0,0,1)');g.addColorStop(.25,'rgba(140,0,0,1)');g.addColorStop(1,'rgba(0,0,0,1)');x.fillStyle=g;x.beginPath();x.arc(X,Y,R,0,7);x.fill();x.fillStyle='rgb(0,0,255)';x.beginPath();x.arc(X,Y,1.7,0,7);x.fill();});}}
  const I=x.getImageData(0,0,N,N).data,B=new Uint8Array(N*N*4);
  /* pus: döşenen değer gürültüsü */
  const T=[];for(const[p,a]of[[4,.5],[8,.28],[16,.14],[32,.08]]){const L=new Float32Array(p*p);for(let i=0;i<p*p;i++)L[i]=r();T.push([p,a,L]);}
  const no=(X,Y)=>{let s=0;for(const[p,a,L]of T){const u=X/N*p,v=Y/N*p,i=u|0,j=v|0;let f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const A=(m,n)=>L[(n%p)*p+m%p];s+=a*((A(i,j)*(1-f)+A(i+1,j)*f)*(1-g)+(A(i,j+1)*(1-f)+A(i+1,j+1)*f)*g);}return s;};
  for(let Y=0;Y<N;Y++)for(let X=0;X<N;X++){const o=(Y*N+X)*4;B[o]=I[o];B[o+1]=I[o+1];B[o+2]=I[o+2];B[o+3]=no(X,Y)*255;}
  const t=new THREE.DataTexture(B,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return TX=t;
 }
 /* pus rengi yukarıda, dipteki kor: her diyarın kendi çifti (kapak resminin dili: soğuk pus, sıcak dip) */
 const RK={mahzen:[[.0165,.0265,.0295],[.62,.17,.035]],bahce:[[.0185,.0265,.0205],[.42,.30,.06]],buz:[[.034,.047,.056],[.10,.26,.42]],kor:[[.044,.021,.013],[.95,.24,.03]],bosluk:[[.027,.020,.036],[.34,.08,.46]],kasaba:[[.02,.026,.028],[.5,.16,.04]]};
 const U={t:{value:0},nf:{value:0},pus:{value:new THREE.Vector3()},dip:{value:new THREE.Vector3()},mz:{value:new THREE.Vector4()},tx:{value:null},al:G671.al,ao:G671.ao,ac:{value:1},dv:{value:new THREE.Vector4()},dk:{value:new THREE.Vector4()},gz:{value:new THREE.Vector4()}};
 const ORT=`uniform float t,nf,ac;uniform vec3 pus,dip;uniform vec4 mz,ao,dv,dk,gz;uniform sampler2D tx,al;varying vec3 vW;
vec3 hava(float h){return pus*(1.15-.55*smoothstep(8.,75.,-h))*(1.+.35*nf);}
`;
 let MT=null,EM=null;
 function kuyuMat(){return MT||(MT=new THREE.ShaderMaterial({uniforms:U,depthWrite:false,fog:false,
  vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z=gl_Position.w*.99995;}`,
  fragmentShader:'#define YAN801 '+(MOBILE?3:4)+'\n'+ORT+`
vec2 kes(vec3 o,vec3 d,float h){return o.xz+d.xz*((h-o.y)/d.y);}
vec4 pl(vec3 o,vec3 d,float h,float k,vec2 of,float ay,out vec2 p){p=kes(o,d,h);return texture2D(tx,vec2(p.x*ay-p.y*k*.3,p.y*ay+p.x*k*.3)+of);}
void kat(inout vec3 c,inout float g,vec3 o,vec3 d,float h,float k,vec2 of,float ay,float il,float yb){
 vec2 p,q;vec4 s=pl(o,d,h,k,of,ay,p);float a=smoothstep(.08,.17,s.g),f=clamp(1.-exp(h*.03-length(p-o.xz)*.007),0.,.95),y6=.88+.12*sin(t*6.+floor(p.x*.2)*2.1+floor(p.y*.2)*3.7);
 vec3 is=vec3(1.,.40,.11)*(s.r*s.r*.62+s.r*.05)+vec3(1.,.62,.26)*s.b*.9,ta=pus*(1.7*s.g*sqrt(s.g)+.12)*(.5+s.a);
 c+=g*a*mix((ta+is*y6*(1.+.4*nf))*il,hava(h),f);g*=1.-a;
 /* odaların yan duvarı: aynı plan biraz aşağıda bir daha okunur, taş kütle kalınlık kazanır */
 if(yb>0.)for(int i=1;i<=YAN801;i++){float e=float(i)*yb;s=pl(o,d,h-e,k,of,ay,q);a=smoothstep(.24,.32,s.g);c+=g*a*mix(pus*(.36-e*.03)+vec3(1.,.40,.11)*s.r*.1*il,hava(h),f*.85);g*=1.-a;}
 float m=smoothstep(.36,.68,texture2D(tx,p*.0075+vec2(t*.0032,-t*.0021)+of).a)*.7;c+=g*m*hava(h-6.)*1.35;g*=1.-m;}
/* 805 · dipteki: taçlı, çok kollu, sürünen bir gövde. dv yer ve yön, dk (evre, göz, boy, derinlik), gz.x varlık */
float sg(vec2 p,vec2 a,vec2 b,float r,float q){vec2 u=p-a,v=b-a;float h=clamp(dot(u,v)/dot(v,v),0.,1.);return length(u-v*h)-mix(r,q,h);}
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
void dev(inout vec3 c,inout float g,vec3 o,vec3 d){
 vec2 r=(kes(o,d,dk.w)-dv.xy)/dk.z,f=dv.zw,p=vec2(dot(r,vec2(-f.y,f.x)),dot(r,f));if(p.x*p.x+(p.y+8.)*(p.y+8.)>1900.)return;
 float ph=dk.x,ku=smoothstep(12.,-34.,p.y);p.x+=sin(p.y*.13+ph)*(.7+3.6*ku);float k=p.x<0.?-1.:1.;vec2 a=vec2(abs(p.x),p.y);
 float w=sg(p,vec2(0.,-36.),vec2(0.,-8.),.15,3.4);w=min(w,1e3);w=sm(w,sg(p,vec2(0.,-8.),vec2(0.,9.),3.4,5.4),2.);w=sm(w,sg(p,vec2(0.,9.),vec2(0.,17.),4.8,3.),3.);
 w=sm(w,length((p-vec2(0.,20.))*vec2(1.,.78))-3.3,1.5);
 w=min(w,sg(a,vec2(2.,21.),vec2(5.4,29.),1.,.08));w=min(w,sg(a,vec2(2.8,19.5),vec2(8.6,24.5),.85,.08));w=min(w,sg(a,vec2(.0,22.),vec2(1.3,27.5),.7,.06));
 for(int i=0;i<3;i++){float e=float(i),s=sin(ph*1.6+e*2.1+(k>0.?0.:3.14)),y=9.-8.5*e;vec2 A=vec2(2.6,y),B=vec2(13.-e*1.3,y+5.5+s*3.),H=vec2(19.-e*2.,y+14.+s*7.-e*3.5);
  w=sm(w,sg(a,A,B,2.2,1.35),1.6);w=sm(w,sg(a,B,H,1.35,.7),.8);w=min(w,sg(a,H,H+vec2(2.8,2.6),.6,.06));w=min(w,sg(a,H,H+vec2(.9,4.4),.65,.06));w=min(w,sg(a,H,H+vec2(-1.3,3.2),.55,.06));}
 float n=texture2D(tx,p*.021+dv.xy*.001).a,n2=texture2D(tx,p*.075).a,m=smoothstep(.35,-.35,w)*gz.x,hz=clamp(.08+(-dk.w-7.)*.05+smoothstep(-4.,-30.,p.y)*.55+(n-.5)*.7,0.,.93);
 /* kenar ışığı tek yandan: fenerlerden; alttan dipteki kor sızar. Sırtta omur ve kaburga */
 float ic=max(0.,-w),kr=exp(-ic*1.9),om=smoothstep(.5,.9,sin(p.y*1.35+abs(p.x)*.55))*smoothstep(4.6,.6,a.x)*smoothstep(-26.,-8.,p.y)*smoothstep(15.,10.,p.y),om2=smoothstep(.9,.2,a.x)*smoothstep(-30.,-10.,p.y)*smoothstep(16.,12.,p.y);
 vec3 q=pus*(.10+.35*n2*n2)+kr*(pus*(1.1+3.4*smoothstep(-.4,.9,-p.x*.08+.3))+dip*.055)+om*(pus*1.2+dip*.03)*(.4+n2)+om2*pus*1.3;
 vec2 E=vec2(a.x-1.25,p.y-20.4);E=vec2(E.x+E.y*.35,E.y-E.x*.35);float ey=exp(-(E.x*E.x*2.6+E.y*E.y*mix(60.,9.,dk.y)))*dk.y,hl=exp(-(a.x*a.x*.10+(p.y-20.4)*(p.y-20.4)*.13))*dk.y;
 vec3 ko=vec3(1.,.40,.09)*(ey*3.2+hl*.30)+vec3(1.,.8,.5)*ey*ey*2.;
 c+=g*m*(mix(q,hava(dk.w-14.)*1.1,hz)+ko);g*=1.-m;c+=g*ko*.35*gz.x;}
void main(){vec3 o=cameraPosition,d=normalize(vW-o);d.y=min(d.y,-.08);vec3 c=vec3(0.);float g=1.;
 /* odaların ışığı hemen altındaki pusa taşar */
 vec2 p0=kes(o,d,-3.4);float od=ao.z>.5?texture2D(al,p0*ao.xy).r:0.,m0=texture2D(tx,p0*.012+vec2(-t*.004,t*.0026)).a;
 float mm=smoothstep(.44,.78,m0)*.34+od*.3;c+=g*mm*(pus*1.25+vec3(.04,.02,.009)*od);g*=1.-mm;
 if(gz.x>.01)dev(c,g,o,d);
 kat(c,g,o,d,-13.,0.,vec2(.13,.41),.0205,.85,.9);
 if(g>.02)kat(c,g,o,d,-28.,.017,vec2(.57,.22),.0180,.62,0.);
 if(g>.02)kat(c,g,o,d,-52.,.011,vec2(.31,.77),.0145,.45,0.);
 /* en dip: kor ışığı kahramanın önünde, uzakta */
 if(g>.01){vec2 p=kes(o,d,-88.),r=p-mz.xy;float n=texture2D(tx,p*.004+vec2(t*.004,t*.003)).a,n2=texture2D(tx,p*.011-vec2(t*.006,-t*.004)).a;
 c+=g*(hava(-80.)*.8+dip*exp(-(r.x*r.x*.55+r.y*r.y)/2300.)*(.25+2.6*n*n2)*(1.+.7*nf));}
 gl_FragColor=vec4(c*ac,1.);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));}
 function etekMat(){return EM||(EM=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:true,fog:false,side:THREE.DoubleSide,
  vertexShader:`attribute vec4 e;varying vec3 vW;varying vec4 vE;void main(){vE=e;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
  fragmentShader:ORT+`varying vec4 vE;
float hs(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){float d=vE.y,u=vE.x;vec2 b=vec2(u/.92,d/.46);b.x+=mod(floor(b.y),2.)*.5;vec2 f=fract(b),i=floor(b);
 float h=hs(i+vE.z*7.),hr=smoothstep(0.,.05,f.x)*smoothstep(1.,.95,f.x)*smoothstep(0.,.1,f.y)*smoothstep(1.,.9,f.y),lk=texture2D(tx,vec2(u,d)*.07).a;
 float x=mod(u+vE.z*3.,7.)-3.5,ks=3.1+(1.-sqrt(max(0.,1.-x*x/5.3)))*2.3,ic=step(abs(x),2.3)*smoothstep(ks-.06,ks+.06,d),ke=step(abs(x),2.75)*smoothstep(ks-.52,ks-.46,d)*(1.-ic);
 vec3 ta=vec3(.125,.122,.116)*(.5+.6*h)*mix(.3,1.,hr)*(.45+.9*lk);ta=mix(ta,vec3(.17,.162,.15)*(.7+.5*hs(vec2(floor(u*2.2),3.)))*(.6+.6*lk),ke*.8);
 float yan=vE.w>.5?.62:1.,is=exp(-d*.2);vec3 c=ta*(pus*(6.5-2.*nf)+vec3(.20,.13,.07)*is*is*(1.-.45*nf)+dip*(.13+.42*nf)*smoothstep(3.-1.5*nf,15.,d))*yan;
 /* kemer içi: karanlık ve bazı gözlerde uzak bir fener */
 float pn=hs(vec2(floor((u+vE.z*3.)/7.),vE.z)),yi=exp(-(x*x*1.3+(d-5.2)*(d-5.2)*.8));c=mix(c,pus*.3+vec3(.62,.21,.05)*yi*step(.70,pn)*.16*(.88+.12*sin(t*6.+pn*40.)),ic);
 c=mix(c,hava(-d),1.-exp(-max(0.,d-1.2)*.085));float a=1.-smoothstep(9.,17.,d);
 gl_FragColor=vec4(c*ac,a);
#include <tonemapping_fragment>
#include <encodings_fragment>
}`}));}
 /* ---- oda kenarlarının taş ayakları: tek çizim ---- */
 function etek(z){
  const W=z.W,H=z.H,OUT=ACTS[z.act]&&ACTS[z.act].outdoor,K=new Uint8Array(W*H),G=(x,y)=>x>=0&&y>=0&&x<W&&y<H?z.grid[y*W+x]:1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=z.grid[y*W+x];if(c===0){K[y*W+x]=1;continue;}if(c!==1)continue;const R9=(z.tr9?z.tr9[y*W+x]:OUT)?2:1;for(let j=-R9;j<=R9&&!K[y*W+x];j++)for(let i=-R9;i<=R9;i++)if(G(x+i,y+j)===0){K[y*W+x]=1;break;}}
  const k=(x,y)=>x>=0&&y>=0&&x<W&&y<H?K[y*W+x]:0,Q=[],E=[],I=[],gy=typeof gY10==='function'?(a,b)=>gY10(a,b,z)||0:()=>0,DP=17;let n=0;
  const yuz=(x0,z0,x1,z1,u0,u1,s,cx,cz)=>{const y=Math.min(.12,gy(cx,cz)-.04);Q.push(x0,y,z0,x1,y,z1,x1,y-DP,z1,x0,y-DP,z0);const v=s===0?0:1;E.push(u0,0,s,v,u1,0,s,v,u1,DP,s,v,u0,DP,s,v);I.push(n,n+2,n+1,n,n+3,n+2);n+=4;};
  /* kameradan görünen üç yön: güney, doğu, batı; yan yana hücreler tek yüzde birleşir */
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(k(x,y)&&!k(x,y+1)){let a=x;while(x+1<W&&k(x+1,y)&&!k(x+1,y+1)&&x-a<11)x++;yuz(a,y+1,x+1,y+1,a,x+1,0,a+.5,y+.5);}
  for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(k(x,y)&&!k(x+1,y)){let a=y;while(y+1<H&&k(x,y+1)&&!k(x+1,y+1)&&y-a<11)y++;yuz(x+1,y+1,x+1,a,y+1,a,1,x+.5,a+.5);}}
  for(let x=0;x<W;x++)for(let y=0;y<H;y++){if(k(x,y)&&!k(x-1,y)){let a=y;while(y+1<H&&k(x,y+1)&&!k(x-1,y+1)&&y-a<11)y++;yuz(x,a,x,y+1,a,y+1,2,x+.5,a+.5);}}
  if(!n)return null;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(Q,3));g.setAttribute('e',new THREE.Float32BufferAttribute(E,4));g.setIndex(I);g.computeBoundingSphere();
  const o=new THREE.Mesh(g,etekMat());o.name='etek801';o.renderOrder=-5;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.matrixAutoUpdate=false;S.n=n/4;return o;
 }
 function gizle(z){ /* eski boşluk: 34'ün düzlemi, 671'in ayakları, uçurumlu katların düz tabanı */
  z.group.traverse(o=>{if(o.k801)return;let v=o.name==='bosluk671'||o.userData.vd34||o.userData.vm14;if(!v&&o.isMesh&&!o.isInstancedMesh&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.isMeshBasicMaterial&&o.position.y<-.5&&Math.abs(o.rotation.x+Math.PI/2)<.02&&(o.position.y<-2||o.material===(M557&&M557.pit)))v=1;
   if(v){o.k801=1;if(o.visible){o.visible=false;S.giz.push(o);}}});
 }
 function gir(z){
  S.giz.length=0;if(S.g&&S.g.parent)S.g.parent.remove(S.g);S.g=null;if(!KG800.mahzen(z))return;
  U.tx.value=plan();const p=(z.act|0)===0&&(z.floor||9)<=5?RK.mahzen:RK[Object.keys(CEHRE678.PR).find(k=>CEHRE678.PR[k]===(z.pr678||CEHRE678.profil(z)))]||RK.mahzen;U.pus.value.fromArray(p[0]);U.dip.value.fromArray(p[1]);
  const g=new THREE.Group(),B=Math.max(z.W,z.H)+130,pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),kuyuMat());pl.scale.set(B,1,B);pl.position.set(z.W/2,-1.2,z.H/2);pl.renderOrder=60;pl.frustumCulled=false;pl.name='kuyu801';pl.userData.keep12=1;
  g.name='k801';g.userData.keep12=1;g.add(pl);const e=etek(z);if(e){e.userData.keep12=1;g.add(e);}
  z.group.add(g);S.g=g;gizle(z);
 }
 XTICK.push(dt=>{
  if(!Z||!Z.group)return;const ac=on()&&MODE!=='menu';
  if(!ac){if(S.g&&S.g.visible){S.g.visible=false;for(const o of S.giz)o.visible=true;}return;}
  if(S.z!==Z){S.z=Z;S.t=0;S.k=0;try{gir(Z);}catch(e){S.g=null;S.err=String(e&&e.stack||e);console.warn('801',e);}}
  if(!S.g)return;if(!S.g.visible){S.g.visible=true;for(const o of S.giz)o.visible=false;}
  /* geç eklenen boşluk düzlemleri (34, 671) ilk saniyelerde gelir */
  if(S.k<6&&(S.t-=dt)<=0){S.t=.35;S.k++;gizle(Z);}
  U.t.value=KG800.S.t;U.mz.value.set(P.x*.8+Z.W*.1,camera.position.z*.8+Z.H*.1-104,Z.floor||1,0);U.nf.value=KG800.D[2];
 });
 /* duvar üstü ve üst taşlar: simsiyah kütle yerine aşınmış taş; fenere yakınken ılık, uzakta kuyunun soğuk ışığı */
 if(!off)KG800.ekle('son',`
 if(hy>.72&&dot(d678[1].xyz,N6)>.75&&fg<.05&&d800[8].x>0.){
  float a8=n678(w6.xz*1.7),b8=n678(w6.xz*6.3+4.),r8=h678(floor(w6.xz)+.5);vec2 f8=abs(fract(w6.xz)-.5);float dr=smoothstep(.5,.46,max(f8.x,f8.y)),kn=smoothstep(.40,.47,max(f8.x,f8.y))*dr;
  vec3 t8=vec3(.050,.052,.052)*(.45+.55*a8)*(.55+.8*b8)*(.7+.5*r8)*mix(.3,1.,dr)*(1.+.5*kn);
  t8=t8*(.5+.4*(1.-smoothstep(3.,13.,hd)))+t8*dot(mL,vec3(.4,.4,.2))*vec3(5.2,3.9,2.7);c6=max(c6*.55,t8*d800[8].x);}
 /* boşluğa bakan duvar yüzü ayaklarla aynı taş: kapkara şerit kalmaz */
 else if(hy>-.2&&hy<2.7&&fg<.05&&d800[8].x>0.&&abs(dot(d678[1].xyz,N6))<.3){
  vec2 b8=vec2((w6.x+w6.z)/.92,(hy+4.)/.46);b8.x+=mod(floor(b8.y),2.)*.5;vec2 f8=fract(b8);float h8=h678(floor(b8)),m8=smoothstep(0.,.06,f8.x)*smoothstep(1.,.94,f8.x)*smoothstep(0.,.12,f8.y)*smoothstep(1.,.88,f8.y);
  vec3 t8=vec3(.034,.034,.033)*(.4+.8*h8)*mix(.3,1.,m8);t8=t8*(.55+.3*(1.-smoothstep(3.,13.,hd)))+t8*dot(mL,vec3(.4,.4,.2))*vec3(6.,4.,2.5);c6=max(c6,t8*d800[8].x);}
`);
 KG800.kare('801',()=>{KG800.D[32]=on()&&KG800.mahzen(Z)?1:0;});
 return {S,U,on,gir,plan,mat:kuyuMat};
})();
