/* 1131 · Hacimli kül: zindanda yere çöken kül bir madde gibi davranır. Yürüyen, yuvarlanan, vurulan ve düşen her beden onu iter; yarılır, döner, yavaşça geri kapanır.
   Alan   64×64 hücre, oyuncunun çevresinde 27 metre, dünyaya sabit (halka adresli, kaydırırken kopyalanmaz). Her hücrede yoğunluk ve hız; saniyede en çok 30 adım.
   Işık   Meşaleler, fener ve oyuncunun ışığı aynı dokuya pişer (adım başına sekiz satır); yeni ışık yok.
   Çizim  Tek düzlem. Gölgelendirici diz boyu katmanın içinden bakış doğrultusunda 3 ya da 4 örnek alır, yani kalınlığı gerçektir. Öbür saydam şeylerden önce çizilir:
          vuruş işaretleri, ganimet ve efektler külün üstünde kalır.
   LOW'da yoktur; 1112'nin merdiveni ikinci kademesinde kapanır, birincisinde 3 örneğe düşer. Kapatma: ?c1131=0 */
const HACIM1131=(()=>{
 const AK=acik710(1131),N=64,Q=.42,L=N*Q,H=.92,S={m:null,U:null,z:null,ox:1e9,oz:1e9,st:0,acc:0,lvl:1,err:null,ms:0,dur:0,nef:0,n:0,yv:new Map()};
 const D=new Float32Array(N*N),D2=new Float32Array(N*N),B=new Float32Array(N*N),VX=new Float32Array(N*N),VZ=new Float32Array(N*N),PX=new Uint8Array(N*N*4),ix=(x,y)=>((y%N+N)%N)*N+((x%N+N)%N),kl=(v,a,b)=>v<a?a:v>b?b:v;
 const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s);},gn=(x,y)=>{const a=Math.floor(x),b=Math.floor(y),f=x-a,g=y-b,u=f*f*(3-2*f),w=g*g*(3-2*g);return(h2(a,b)*(1-u)+h2(a+1,b)*u)*(1-w)+(h2(a,b+1)*(1-u)+h2(a+1,b+1)*u)*w;};
 /* diyar: [renk, taban yoğunluk]; mahzende kül, katakombda soğuk buğu, ormanda çiy, dökümhanede is, katedralde tütsü */
 const TUR=[[[.34,.32,.30],.92],[[.22,.33,.35],.95],[[.27,.33,.27],.85],[[.30,.25,.22],.8],[[.32,.28,.38],.9]];
 const SU=new Set([55,60,70]);/* 1033: su basan katlar */
 const uygun=()=>AK&&!LOW&&typeof FGOV!=='undefined'&&!(FGOV.lv>=2)&&Z&&Z.kind==='dungeon'&&MODE==='play'&&!SU.has(Z.floor);
 function gurultu(){const n=64,d=new Uint8Array(n*n*4),v=(x,y,f)=>{const a=Math.floor(x),b=Math.floor(y),p=x-a,q=y-b,u=p*p*(3-2*p),w=q*q*(3-2*q),k=(i,j)=>h2((i%f+f)%f+f*3.1,(j%f+f)%f);return(k(a,b)*(1-u)+k(a+1,b)*u)*(1-w)+(k(a,b+1)*(1-u)+k(a+1,b+1)*u)*w;};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d[i]=255*(v(x/16,y/16,4)*.55+v(x/8,y/8,8)*.3+v(x/4,y/4,16)*.15);d[i+1]=255*(v(x/5.3333+3,y/5.3333,12)*.6+v(x/2.6667,y/2.6667+5,24)*.4);d[i+3]=255;}
  const t=new THREE.DataTexture(d,n,n,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true;return t;}
 function kur(){const t=S.t=new THREE.DataTexture(PX,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;
  const U=S.U={d:{value:t},n:{value:gurultu()},t:{value:0},o:{value:new THREE.Vector2()},c:{value:new THREE.Vector3(.3,.3,.3)},k:{value:0},s:{value:4}};
  const m=S.m=new THREE.Mesh(new THREE.PlaneGeometry(L-1,L-1),new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,fog:false,toneMapped:false,
   vertexShader:`varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
   fragmentShader:`uniform sampler2D d,n;uniform float t,k,s;uniform vec2 o;uniform vec3 c;varying vec3 w;
void main(){vec3 r=normalize(w-cameraPosition);float u=${H}/max(.28,-r.y),e=1.-smoothstep(${(L*.34).toFixed(2)},${(L*.485).toFixed(2)},distance(w.xz,o));if(e<=0.)discard;
 float z=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453),T=1.,g=u/s;vec3 R=vec3(0.);
 for(int i=0;i<4;i++){if(float(i)>=s)break;vec3 p=w+r*g*(float(i)+.3+.4*z);vec4 q=texture2D(d,p.xz/${L.toFixed(3)});
  vec2 a=texture2D(n,p.xz*.105+vec2(t*.012,-t*.008)+(q.a-.5)*.06).rg;float f=a.r*.66+a.g*.46,h=q.a*(.34+1.25*f*f)*${H},y=1.-smoothstep(h*.45,h+.05,p.y),A=1.-exp(-g*q.a*y*(1.5+3.4*f));
  R+=T*A*c*(q.rgb*2.6)*(.2+.62*p.y/${H}+.35*f+.75*q.a);T*=1.-A;}
 float A=(1.-T)*e*k;if(A<.004)discard;gl_FragColor=vec4(R/max(.001,1.-T),min(.72,A));}`}));m.rotation.x=-Math.PI/2;m.frustumCulled=false;m.renderOrder=-2;m.name='hacim1131';m.userData.ol=1;m.userData.keep12=1;m.matrixAutoUpdate=true;}
 /* ---------- taban: hücre zemin mi, külün ne kadarı buraya çökmüş ---------- */
 const taban=(x,y)=>{const wx=(x+.5)*Q,wz=(y+.5)*Q;if(cellAt(Z,Math.floor(wx),Math.floor(wz))!==0)return 0;const a=gn(wx*.11+S.sd,wz*.11),b=gn(wx*.34,wz*.34+S.sd);let k=0;for(const[p,q]of KOM)if(cellAt(Z,Math.floor(wx+p),Math.floor(wz+q))!==0)k++;/* duvar dibinde birikir */return kl(kl((a*.7+b*.3-.22)*1.75,.06,1)+k*.09,0,1)*S.lvl;};
 const KOM=[[.8,0],[-.8,0],[0,.8],[0,-.8]];
 function hucre(x,y){const i=ix(x,y);B[i]=D[i]=taban(x,y);VX[i]=VZ[i]=0;}
 function kaydir(){const x=Math.round(P.x/Q)-N/2,y=Math.round(P.z/Q)-N/2;if(x===S.ox&&y===S.oz)return;const dx=x-S.ox,dy=y-S.oz;if(Math.abs(dx)>=N/2||Math.abs(dy)>=N/2){for(let j=0;j<N;j++)for(let i=0;i<N;i++)hucre(x+i,y+j);S.ox=x;S.oz=y;for(let r=0;r<N;r++)isik(r);return;}
  if(dx)for(let i=0;i<Math.abs(dx);i++){const c=dx>0?S.ox+N+i:S.ox-1-i;for(let j=0;j<N;j++)hucre(c,y+j);}if(dy)for(let j=0;j<Math.abs(dy);j++){const c=dy>0?S.oz+N+j:S.oz-1-j;for(let i=0;i<N;i++)hucre(x+i,c);}S.ox=x;S.oz=y;}
 /* ---------- itme ---------- */
 function it(x,z,r,vx,vz,dis,oy){const n=Math.ceil(r/Q),cx=Math.round(x/Q-.5),cy=Math.round(z/Q-.5);for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const X=cx+i,Y=cy+j;if(X<S.ox||Y<S.oz||X>=S.ox+N||Y>=S.oz+N)continue;const ax=(X+.5)*Q-x,az=(Y+.5)*Q-z,d=Math.hypot(ax,az);if(d>r)continue;const f=1-d/r,k=ix(X,Y),q=dis*f/(d+.12);VX[k]+=vx*f+ax*q;VZ[k]+=vz*f+az*q;if(oy)D[k]*=1-oy*f;}}
 /* ---------- ışık ---------- */
 const IS=[],RC=new THREE.Color();
 function isiklar(){IS.length=0;const ek=(x,y,z,c,i,r)=>{if(i>.02&&r>0)IS.push([x,z,r*r,c.r*i,c.g*i,c.b*i,y]);};ek(torch.position.x,torch.position.y,torch.position.z,torch.color,torch.intensity*.3,(torch.distance||9)*.72);if(typeof LANT!=='undefined'&&LANT&&LANT.visible!==false&&LANT.parent)ek(P.x,1.4,P.z,LANT.color,LANT.intensity*.2,(LANT.distance||8)*.72);
  let n=0;for(const l of Z.lights||[]){if(n>11)break;const dx=l.x-P.x,dz=l.z-P.z;if(dx*dx+dz*dz>420)continue;RC.setHex(l.c||0xff8a3a);ek(l.x,l.y||1.5,l.z,RC,Math.min(2.4,(l.i||1)*.34),(l.r||7)*.8);n++;}}
 function isik(r){const y=S.oz+r,wz=(y+.5)*Q,E=S.am||(S.am=[.2,.2,.2]);for(let i=0;i<N;i++){const x=S.ox+i,k=ix(x,y)*4,wx=(x+.5)*Q;let a=E[0],b=E[1],c=E[2];for(let j=0;j<IS.length;j++){const l=IS[j],dx=l[0]-wx,dz=l[1]-wz,d=dx*dx+dz*dz;if(d<l[2]){let f=1-d/l[2];f*=f;a+=l[3]*f;b+=l[4]*f;c+=l[5]*f;}}/* parlaklık yumuşak doyar, renk bozulmaz */const g=200/(1+Math.max(a,b,c)*1.15);PX[k]=a*g;PX[k+1]=b*g;PX[k+2]=c*g;}}
 /* ---------- adım ---------- */
 function adim(dt){const sn=Math.exp(-dt*2.1),gd=1-Math.exp(-dt*.2);
  /* bedenler: yalnız yer değiştiren iter */const gez=(o,r,w)=>{const q=S.yv.get(o);if(!q){S.yv.set(o,[o.x,o.z,S.st]);return;}const vx=(o.x-q[0])/dt,vz=(o.z-q[1])/dt,v=Math.hypot(vx,vz);q[0]=o.x;q[1]=o.z;q[2]=S.st;if(v<.35||v>40)return;const k=Math.min(1,v/5)*w,s=Math.min(1,9/v);it(o.x,o.z,r+.45,vx*.34*k*s,vz*.34*k*s,4.2*k,.24*k);const nx=-vz/v,nz=vx/v,bx=o.x-vx/v*.5,bz=o.z-vz/v*.5,g=(S.st>>3)&1?1:-1;it(bx+nx*r*g,bz+nz*r*g,.5,nx*g*1.1*k,nz*g*1.1*k,0,0);};
  gez(P,P.r||.4,1);let n=0;for(const e of Z.enemies){if(e.dead||n>26)continue;if(Math.abs(e.x-P.x)<13&&Math.abs(e.z-P.z)<13){n++;gez(e,(e.r||.4)*1.1,e.boss?1.8:1);}}for(const a of Z.allies)if(a.rig)gez(a,.4,.8);if(!(S.st%90))for(const[k,q]of S.yv)if(S.st-q[2]>60)S.yv.delete(k);
  /* nefes: durunca yüzünün önündeki kül hafifçe açılır */const pv=S.pv||(S.pv=[P.x,P.z]);if(Math.hypot(P.x-pv[0],P.z-pv[1])>.02){S.nef=0;pv[0]=P.x;pv[1]=P.z;}else if((S.nef+=dt)>1.2&&S.nef%3.4<dt){const f=P.face||0;it(P.x+Math.sin(f)*.75,P.z+Math.cos(f)*.75,.7,Math.sin(f)*1.5,Math.cos(f)*1.5,.7,.12);}
  /* taşı, sönümle, tabana dön */const c=dt/Q;for(let y=S.oz;y<S.oz+N;y++)for(let x=S.ox;x<S.ox+N;x++){const i=ix(x,y);let vx=VX[i],vz=VZ[i],d=D[i];if(vx*vx+vz*vz>.0025){const sx=kl(x-vx*c,S.ox,S.ox+N-1.001),sy=kl(y-vz*c,S.oz,S.oz+N-1.001),ax=Math.floor(sx),ay=Math.floor(sy),u=sx-ax,w=sy-ay;d=(D[ix(ax,ay)]*(1-u)+D[ix(ax+1,ay)]*u)*(1-w)+(D[ix(ax,ay+1)]*(1-u)+D[ix(ax+1,ay+1)]*u)*w;
    const l=x>S.ox?ix(x-1,y):i,r=x<S.ox+N-1?ix(x+1,y):i,o=y>S.oz?ix(x,y-1):i,a=y<S.oz+N-1?ix(x,y+1):i;/* akış ıraksıyorsa kül seyrelir */d*=1-kl((VX[r]-VX[l]+VZ[a]-VZ[o])*c*.5,-.16,.2);VX[i]=(vx*.86+(VX[l]+VX[r]+VX[o]+VX[a])*.035)*sn;VZ[i]=(vz*.86+(VZ[l]+VZ[r]+VZ[o]+VZ[a])*.035)*sn;}else{VX[i]=VZ[i]=0;}
    if(B[i]<=0)d=0;D2[i]=kl(d+(B[i]-d)*gd,0,1.35);}
  D.set(D2);for(let i=0;i<N*N;i++)PX[i*4+3]=Math.min(255,D[i]*189);
  if(!(S.st%8))isiklar();for(let j=0;j<8;j++)isik((S.st*8+j)%N);S.st++;S.t.needsUpdate=true;}
 function gir(z){S.z=z;S.ox=S.oz=1e9;S.st=0;S.yv.clear();S.sd=(z.floor||1)*7.31%97;const a=kl(z.act|0,0,4),T=TUR[a],f=z.floor||1;S.lvl=T[1]*(z.boss?.55:.62+.38*h2(f,a+3));S.U.c.value.set(...T[0]);const h=hemi.color,i=Math.min(1.2,hemi.intensity);S.am=[.1+h.r*.2*i,.1+h.g*.2*i,.1+h.b*.2*i];S.U.k.value=0;isiklar();kaydir();for(let i=0;i<N*N;i++)PX[i*4+3]=D[i]*189;S.t.needsUpdate=true;}
 function tik(dt){const ok=uygun();if(!ok){if(S.m&&S.m.visible)S.m.visible=false;S.z=null;return;}if(!S.m)kur();if(S.m.parent!==scene)scene.add(S.m);if(S.z!==Z)gir(Z);const U=S.U;S.m.visible=true;U.k.value=Math.min(1,U.k.value+dt*.8);U.t.value=(U.t.value+dt)%9e3;U.s.value=FGOV.lv>=1||!HIGH?3:4;S.m.position.set(P.x,H,P.z);U.o.value.set(P.x,P.z);
  S.acc+=dt;if(S.acc<1/31)return;const t=performance.now(),d=Math.min(.05,S.acc);S.acc=0;kaydir();adim(d);S.ms=S.ms*.95+(performance.now()-t)*.05;}
 if(AK){XTICK.push(dt=>{if(S.err)return;try{tik(Math.min(.1,dt));}catch(e){S.err=String(e&&e.stack||e);if(S.m)S.m.visible=false;console.warn('1131',e);}});
  const v=()=>S.z&&S.z===Z&&!S.err;
  ON.add('hit',(e,s,r)=>{if(v()&&e&&!(S.vs>S.st)){S.vs=S.st+1;const a=Math.atan2(e.x-P.x,e.z-P.z);it(e.x,e.z,1.3,Math.sin(a)*3.4,Math.cos(a)*3.4,2.2,.12);}},-6,'hacim1131');
  ON.add('kill',e=>{if(v()&&e)it(e.x,e.z,e.boss?4.5:1.9,0,0,e.boss?13:6,.3);},-6,'hacim1131');
  ON.add('roll',()=>{if(v())it(P.x,P.z,1.7,0,0,5,.2);},-6,'hacim1131');
  ON.add('hurtSon',()=>{if(v())it(P.x,P.z,1.5,0,0,4,.15);},-6,'hacim1131');}
 return{S,it,tik,D,B,VX,VZ,uygun,Q,N,ix,AK};
})();
