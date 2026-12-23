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
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){if(r()<.16){O.push(null);continue;}const w=q*(.36+r()*.42),h=q*(.32+r()*.4),X=i*q+(q-w)*r(),Y=j*q+(q-h)*r();O.push([X,Y,w,h,r()]);}
  const oda=(o)=>{const[X,Y,w,h,k]=o,v=70+k*46|0;W8(()=>{x.fillStyle=`rgb(0,${v},0)`;x.fillRect(X,Y,w,h);x.strokeStyle='rgb(0,120,0)';x.lineWidth=5;x.strokeRect(X+2,Y+2,w-4,h-4);
   x.strokeStyle='rgb(0,26,0)';x.lineWidth=1;for(let a=8;a<w-4;a+=9){x.beginPath();x.moveTo(X+a,Y+5);x.lineTo(X+a,Y+h-5);x.stroke();}for(let a=8;a<h-4;a+=9){x.beginPath();x.moveTo(X+5,Y+a);x.lineTo(X+w-5,Y+a);x.stroke();}});};
  const kopru=(a,b)=>{const ax=a[0]+a[2]/2,ay=a[1]+a[3]/2,bx=b[0]+b[2]/2,by=b[1]+b[3]/2;W8(()=>{x.strokeStyle='rgb(0,74,0)';x.lineWidth=9;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,ay);x.lineTo(bx,by);x.stroke();x.strokeStyle='rgb(0,44,0)';x.setLineDash([2,6]);x.lineWidth=13;x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,ay);x.lineTo(bx,by);x.stroke();x.setLineDash([]);});};
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const a=O[j*M+i];if(!a)continue;const b=O[j*M+(i+1)%M],d=O[((j+1)%M)*M+i];if(b&&i<M-1&&r()<.7)kopru(a,b);if(d&&j<M-1&&r()<.7)kopru(a,d);}
  for(const o of O)if(o)oda(o);
  /* fenerler */
  for(const o of O){if(!o||r()<.22)continue;const n=1+(r()*3|0);for(let k=0;k<n;k++){const X=o[0]+6+r()*(o[2]-12),Y=o[1]+6+r()*(o[3]-12),R=16+r()*30;W8(()=>{const g=x.createRadialGradient(X,Y,0,X,Y,R);g.addColorStop(0,'rgba(255,0,0,.95)');g.addColorStop(.25,'rgba(190,0,0,.55)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(X-R,Y-R,2*R,2*R);x.fillStyle='rgb(0,0,255)';x.beginPath();x.arc(X,Y,1.7,0,7);x.fill();});}}
  const I=x.getImageData(0,0,N,N).data,B=new Uint8Array(N*N*4);
  /* pus: döşenen değer gürültüsü */
  const T=[];for(const[p,a]of[[4,.5],[8,.28],[16,.14],[32,.08]]){const L=new Float32Array(p*p);for(let i=0;i<p*p;i++)L[i]=r();T.push([p,a,L]);}
  const no=(X,Y)=>{let s=0;for(const[p,a,L]of T){const u=X/N*p,v=Y/N*p,i=u|0,j=v|0;let f=u-i,g=v-j;f=f*f*(3-2*f);g=g*g*(3-2*g);const A=(m,n)=>L[(n%p)*p+m%p];s+=a*((A(i,j)*(1-f)+A(i+1,j)*f)*(1-g)+(A(i,j+1)*(1-f)+A(i+1,j+1)*f)*g);}return s;};
  for(let Y=0;Y<N;Y++)for(let X=0;X<N;X++){const o=(Y*N+X)*4;B[o]=I[o];B[o+1]=I[o+1];B[o+2]=I[o+2];B[o+3]=no(X,Y)*255;}
  const t=new THREE.DataTexture(B,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=2;t.needsUpdate=true;return TX=t;
 }
 /* pus rengi yukarıda, dipteki kor: her diyarın kendi çifti (kapak resminin dili: soğuk pus, sıcak dip) */
 const RK={mahzen:[[.030,.044,.047],[.62,.17,.035]],bahce:[[.030,.046,.032],[.30,.36,.06]],buz:[[.052,.070,.082],[.10,.26,.42]],kor:[[.066,.030,.018],[.95,.24,.03]],bosluk:[[.040,.030,.052],[.34,.08,.46]],kasaba:[[.04,.045,.045],[.5,.16,.04]]};
 const U={t:{value:0},nf:{value:0},pus:{value:new THREE.Vector3()},dip:{value:new THREE.Vector3()},mz:{value:new THREE.Vector4()},tx:{value:null},al:G671.al,ao:G671.ao,ac:{value:1},dv:{value:new THREE.Vector4()},dk:{value:new THREE.Vector4()},gz:{value:new THREE.Vector4()}};
 const ORT=`uniform float t,nf,ac;uniform vec3 pus,dip;uniform vec4 mz,ao,dv,dk,gz;uniform sampler2D tx,al;varying vec3 vW;
vec3 hava(float h){float k=smoothstep(-6.,-70.,h);return mix(pus,dip*.16,k*k)*(1.+.35*nf);}
`;
 let MT=null,EM=null;
 function kuyuMat(){return MT||(MT=new THREE.ShaderMaterial({uniforms:U,depthWrite:false,fog:false,
  vertexShader:`varying vec3 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;gl_Position.z=gl_Position.w*.99995;}`,
  fragmentShader:ORT+`
vec2 kes(vec3 o,vec3 d,float h){return o.xz+d.xz*((h-o.y)/d.y);}
void kat(inout vec3 c,inout float g,vec3 o,vec3 d,float h,float k,vec2 of,float ay,float il){
 vec2 p=kes(o,d,h),u=vec2(p.x*ay-p.y*k*.3,p.y*ay+p.x*k*.3)+of;vec4 s=texture2D(tx,u);
 float a=smoothstep(.06,.2,s.g),uz=length(p-o.xz);
 vec3 ta=pus*(2.1*s.g+.25)*il+dip*s.g*.05,is=vec3(1.,.42,.12)*(s.r*s.r*1.15+s.r*.12)*(.86+.14*sin(t*7.+s.a*60.))*il+vec3(1.,.62,.26)*s.b*1.3*il;
 float f=1.-exp(h*.026-uz*.006);c+=g*a*mix(ta+is*(1.+.3*nf),hava(h),clamp(f,0.,.94));g*=1.-a*.97;
 float m=texture2D(tx,p*.0065+vec2(t*.0032,-t*.0021)+of).a;m=smoothstep(.42,.72,m)*.5;c+=g*m*hava(h-6.)*1.5;g*=1.-m;}
void main(){vec3 o=cameraPosition,d=normalize(vW-o);d.y=min(d.y,-.08);vec3 c=vec3(0.);float g=1.;
 /* odaların ışığı hemen altındaki pusa taşar */
 vec2 p0=kes(o,d,-3.4);float od=ao.z>.5?texture2D(al,p0*ao.xy).r:0.,m0=texture2D(tx,p0*.012+vec2(-t*.004,t*.0026)).a;
 float mm=smoothstep(.4,.75,m0)*.42+od*.35;c+=g*mm*(pus*1.5+vec3(.05,.026,.012)*od);g*=1.-mm;
 kat(c,g,o,d,-12.,.022,vec2(.13,.41),.0235,1.);
 kat(c,g,o,d,-27.,.017,vec2(.57,.22),.0205,.72);
 /*DEV*/
 kat(c,g,o,d,-52.,.011,vec2(.31,.77),.0165,.5);
 vec2 p=kes(o,d,-88.);float r=length((p-mz.xy)*vec2(1.,1.1)),n=texture2D(tx,p*.004+vec2(t*.004,t*.003)).a,n2=texture2D(tx,p*.011-vec2(t*.006,-t*.004)).a;
 float q=exp(-r*r/2600.)*(.35+1.5*n*n2*2.2)*(1.+.55*nf);
 c+=g*(hava(-70.)+dip*q);
 c*=ac;gl_FragColor=vec4(c,1.);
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
 vec3 ta=vec3(.155,.142,.128)*(.5+.75*h)*mix(.3,1.,hr)*(.45+.9*lk);ta=mix(ta,vec3(.2,.185,.165)*(.7+.5*hs(vec2(floor(u*2.2),3.)))*(.6+.6*lk),ke*.8);
 float yan=vE.w>.5?.62:1.,is=exp(-d*.2);vec3 c=ta*(pus*7.+vec3(.55,.3,.14)*is*is*.9+dip*.10*smoothstep(2.,14.,d))*yan;
 /* kemer içi: karanlık ve bazı gözlerde uzak bir fener */
 float pn=hs(vec2(floor((u+vE.z*3.)/7.),vE.z)),yi=exp(-(x*x*.5+(d-ks-1.5)*(d-ks-1.5)*.22));c=mix(c,pus*.35+vec3(.75,.27,.07)*yi*step(.62,pn)*.5*(.88+.12*sin(t*6.+pn*40.)),ic);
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
  z.group.traverse(o=>{if(o.k801)return;let v=o.name==='bosluk671'||o.userData.vd34;if(!v&&o.isMesh&&!o.isInstancedMesh&&o.geometry.type==='PlaneGeometry'&&o.material&&o.material.isMeshBasicMaterial&&o.position.y<-.5&&Math.abs(o.rotation.x+Math.PI/2)<.02&&(o.position.y<-2||o.material===(M557&&M557.pit)))v=1;
   if(v){o.k801=1;if(o.visible){o.visible=false;S.giz.push(o);}}});
 }
 function gir(z){
  S.giz.length=0;if(S.g&&S.g.parent)S.g.parent.remove(S.g);S.g=null;if(!KG800.mahzen(z))return;
  U.tx.value=plan();const p=RK[Object.keys(CEHRE678.PR).find(k=>CEHRE678.PR[k]===(z.pr678||CEHRE678.profil(z)))]||RK.mahzen;U.pus.value.fromArray(p[0]);U.dip.value.fromArray(p[1]);
  const g=new THREE.Group(),B=Math.max(z.W,z.H)+130,pl=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),kuyuMat());pl.scale.set(B,1,B);pl.position.set(z.W/2,-1.2,z.H/2);pl.renderOrder=60;pl.frustumCulled=false;pl.name='kuyu801';pl.userData.keep12=1;
  g.name='k801';g.userData.keep12=1;g.add(pl);const e=etek(z);if(e){e.userData.keep12=1;g.add(e);}
  U.mz.value.set(z.W/2,z.H/2,z.floor||1,0);z.group.add(g);S.g=g;gizle(z);
 }
 XTICK.push(dt=>{
  if(!Z||!Z.group)return;const ac=on()&&MODE!=='menu';
  if(!ac){if(S.g&&S.g.visible){S.g.visible=false;for(const o of S.giz)o.visible=true;}return;}
  if(S.z!==Z){S.z=Z;S.t=0;S.k=0;try{gir(Z);}catch(e){S.g=null;S.err=String(e&&e.stack||e);console.warn('801',e);}}
  if(!S.g)return;if(!S.g.visible){S.g.visible=true;for(const o of S.giz)o.visible=false;}
  /* geç eklenen boşluk düzlemleri (34, 671) ilk saniyelerde gelir */
  if(S.k<6&&(S.t-=dt)<=0){S.t=.35;S.k++;gizle(Z);}
  U.t.value=KG800.S.t;U.nf.value=KG800.D[2];
 });
 /* duvar üstü ve üst taşlar: simsiyah kütle yerine aşınmış taş; fenere yakınken ılık, uzakta kuyunun soğuk ışığı */
 if(!off)KG800.ekle('son',`
 if(hy>.72&&dot(d678[1].xyz,N6)>.75&&fg<.05&&d800[8].x>0.){
  float a8=n678(w6.xz*1.7),b8=n678(w6.xz*6.3+4.);vec2 f8=abs(fract(w6.xz)-.5);float dr=smoothstep(.5,.455,max(f8.x,f8.y));
  vec3 t8=vec3(.060,.058,.055)*(.35+.9*a8)*(.6+.7*b8)*mix(.35,1.,dr);
  t8=t8*(.55+.35*(1.-smoothstep(3.,13.,hd)))+t8*mL*vec3(5.5,3.6,2.3);c6=max(c6,t8*d800[8].x);}
`);
 KG800.kare('801',()=>{KG800.D[32]=on()&&KG800.mahzen(Z)?1:0;});
 return {S,U,on,gir,plan,mat:kuyuMat};
})();
