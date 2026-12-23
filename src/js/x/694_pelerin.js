/* 694 · Canlı pelerin: şövalye ile cadının sırtında gerçek kumaş (verlet) dalgalanır; koşunca savrulur, dönünce sarılır, takla atınca havalanır.
   Biçim giyilen zırhın nadirliğini izler: Normal kısa ve lime lime · Büyülü/Nadir uzun, armalı · Eşsiz üstü sırma kenarlı ·
   Kadim/İlahi uçları kor (cadıda ay ışığı) gibi yanar, köz döker. Zırhsız başlangıçta lime lime olanı.
   Mesh sahneye eklenir (hide170 rig içindeki düz ağları gizler). 9×12 parçacık, 3 tur gevşetme; kare başına `new` yok.
   Kapatma: SET.pelerin694=false ya da ?c694=0. */
const PELERIN694=(()=>{
 const off=/[?&]c694=0\b/.test(location.search),NX=9,NY=12,N=NX*NY,S={m:null,rig:null,rar:-1,cls:'',x:0,z:0,ac:0,err:0,sk:null,n:0,kz:0,ilk:1,yw:0,ol:1};
 const on=()=>!off&&SET.pelerin694!==false&&!(LOW);
 const X=new Float32Array(N*3),O=new Float32Array(N*3),B=[],TX=new Map(),v=new THREE.Vector3(),L=new THREE.Vector3(),R=new THREE.Vector3(),C3=new THREE.Vector3(),PV=new THREE.Vector3(),NK=new THREE.Vector3();
 /* nadirlik: kumaş, gölge kumaş, sırma, ışık · boy, en */
 const BO={sovalye:[['#4a3226','#2a1c15','#6b5540',0,.74,.9],['#5a2420','#30110f','#8d7a5c',0,.98,1],['#6e1c1a','#360b0b','#b08a48',0,1.08,1.05],['#5c1010','#26070a','#d79a3a',.35,1.16,1.12],['#2a1214','#100708','#e2b45a',.6,1.22,1.18],['#0f2c2c','#061414','#c9c2ae',1,1.26,1.22],['#74100c','#2a0506','#f5c860',1.3,1.3,1.28]],
  cadi:[['#39404a','#1f242b','#5f6672',0,.7,.8],['#2b3560','#141a33','#8f9ac0',0,.96,.94],['#1f3a78','#0d1838','#c7d0d6',0,1.06,1],['#1c2a6c','#0a1030','#cfd8de',.35,1.14,1.06],['#161d44','#080b1e','#e6cf8c',.6,1.2,1.12],['#0b3a48','#041a22','#b9e6e2',1,1.24,1.16],['#141d5e','#060a24','#f4d684',1.3,1.28,1.22]]};
 const ISIK={sovalye:[1,.36,.08],cadi:[.42,.72,1]};
 function doku(cls,r){const k=cls+r;let t=TX.get(k);if(t)return t;const W=256,H=384,b=BO[cls][r],rn=mulberry(((r+3)*7919+cls.length)|0),mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c;};
  const kes=x=>{/* etek ucu: düşükte yırtık, yüksekte sivri dilim */x.globalCompositeOperation='destination-in';x.beginPath();x.moveTo(0,0);x.lineTo(W,0);const n=r<1?17:r<3?9:cls==='cadi'?6:7,h=r<1?64:r<3?26:40,q=mulberry(r*31+cls.length);for(let i=n;i>=0;i--){const xx=i/n*W;if(r<1){x.lineTo(xx,H-q()*h);}else{x.lineTo(xx,H-h*(cls==='cadi'&&Math.abs(i-n/2)<1?1.9:1));if(i)x.lineTo(xx-W/n/2,H-(r<3?q()*10:2));}}x.lineTo(0,0);x.fill();
   if(r<1){x.globalCompositeOperation='destination-out';for(let i=0;i<7;i++){x.beginPath();x.ellipse(q()*W,H*(.45+q()*.5),2+q()*6,6+q()*16,q()*.7,0,6.3);x.fill();}}x.globalCompositeOperation='source-over';};
  const c=mk(),x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,b[1]);g.addColorStop(.18,b[0]);g.addColorStop(.7,b[0]);g.addColorStop(1,b[1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<11;i++){/* kat izleri */const X0=(i+.5)/11*W,l=x.createLinearGradient(X0-13,0,X0+13,0),a=.12+rn()*.16;l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(.5,`rgba(0,0,0,${a})`);l.addColorStop(.72,`rgba(255,235,210,${a*.35})`);l.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=l;x.beginPath();x.moveTo(X0-6,0);x.lineTo(X0+6,0);x.lineTo(X0+15,H);x.lineTo(X0-15,H);x.fill();}
  x.globalAlpha=.1;for(let y=0;y<H;y+=2){x.fillStyle=y&2?'#000':'#fff';x.fillRect(0,y,W,1);}for(let i=0;i<W;i+=3){x.fillStyle='#000';x.fillRect(i,0,1,H);}x.globalAlpha=1;
  for(let i=0;i<120;i++){x.fillStyle=`rgba(${rn()<.5?'0,0,0':'140,120,95'},${rn()*.12})`;x.beginPath();x.ellipse(rn()*W,H*(.3+rn()*.7),rn()*13,rn()*22,rn()*3,0,6.3);x.fill();}
  const e=mk(),y=e.getContext('2d'),cz=(q,f)=>{q.save();f(q);q.restore();};
  const arma=(q,col,w)=>{q.strokeStyle=q.fillStyle=col;q.lineWidth=w;q.lineJoin='round';q.translate(W/2,H*.4);
   if(cls==='sovalye'){/* alevli kılıç */q.beginPath();q.moveTo(0,74);q.lineTo(-7,-24);q.lineTo(0,-44);q.lineTo(7,-24);q.closePath();q.fill();q.fillRect(-25,-30,50,6);q.fillRect(-3,-58,6,26);q.beginPath();q.arc(0,-62,5.5,0,6.3);q.fill();for(const s of [-1,1]){q.beginPath();q.moveTo(s*15,66);q.bezierCurveTo(s*56,40,s*18,10,s*42,-20);q.bezierCurveTo(s*64,14,s*66,50,s*15,66);q.fill();}}
   else{/* hilal ve şimşek */q.beginPath();q.arc(0,0,50,.5,Math.PI*2-.5+Math.PI*0);q.arc(17,0,38,Math.PI*2-.72,.72,true);q.closePath();q.rotate(-Math.PI/2);q.fill();q.rotate(Math.PI/2);q.beginPath();q.moveTo(9,-34);q.lineTo(-15,8);q.lineTo(-1,8);q.lineTo(-10,44);q.lineTo(17,-4);q.lineTo(3,-4);q.closePath();q.fill();for(let i=0;i<5;i++){q.beginPath();q.arc(-38+i*19,66+Math.abs(i-2)*-5,2.4,0,6.3);q.fill();}}};
  const kenar=(q,col,w,s)=>{q.strokeStyle=col;q.lineWidth=w;q.strokeRect(s,-20,W-s*2,H+60);};
  if(r>=1)cz(x,q=>{q.globalAlpha=r<2?.5:.92;arma(q,b[2],3);});
  if(r>=2){kenar(x,b[2],r>=4?11:7,r>=4?6:4);kenar(x,b[1],2,r>=4?9:6);}
  if(r>=3){x.strokeStyle=b[2];x.lineWidth=2.2;for(let i=0;i<8;i++){const Y=H*.08+i*H*.115;for(const s of [0,1]){x.beginPath();const X0=s?W-23:23,d=s?-1:1;x.moveTo(X0,Y);x.bezierCurveTo(X0+d*17,Y+4,X0+d*17,Y+26,X0,Y+24);x.bezierCurveTo(X0+d*9,Y+21,X0+d*8,Y+11,X0+d*2,Y+12);x.stroke();}}}
  if(r>=2){/* alt bordür */x.fillStyle=b[2];const Y=H-(r<3?46:78);x.globalAlpha=.9;x.fillRect(0,Y,W,r>=4?6:3);for(let i=0;i<16&&r>=3;i++){x.save();x.translate((i+.5)*16,Y-10);x.rotate(Math.PI/4);x.fillRect(-4,-4,8,8);x.restore();}x.globalAlpha=1;}
  kes(x);
  if(b[3]){y.fillStyle='#000';y.fillRect(0,0,W,H);const w=ISIK[cls],col=`rgb(${w[0]*255|0},${w[1]*255|0},${w[2]*255|0})`;
   if(r>=4)cz(y,q=>{q.shadowColor=col;q.shadowBlur=16;arma(q,col,3);});const g2=y.createLinearGradient(0,H*.62,0,H);g2.addColorStop(0,'rgba(0,0,0,0)');g2.addColorStop(1,col);y.globalAlpha=Math.min(1,b[3]*.7);
   for(let i=0;i<46;i++){/* uçtan yukarı tırmanan yanık damarlar */let X0=rn()*W,Y=H;y.strokeStyle=g2;y.lineWidth=1+rn()*3;y.beginPath();y.moveTo(X0,Y);const h=H*(.1+rn()*.28);for(let k=0;k<7;k++){X0+=(rn()-.5)*24;Y-=h/7;y.lineTo(X0,Y);}y.stroke();}y.fillStyle=g2;y.globalAlpha*=.35;y.fillRect(0,H*.8,W,H*.2);y.globalAlpha=1;if(r>=5)kenar(y,col,2,14);}
  const T=q=>{const t=new THREE.CanvasTexture(q);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t;};t={m:T(c),e:b[3]?T(e):null};TX.set(k,t);return t;}
 function kur(){const g=new THREE.BufferGeometry(),uv=[],ix=[];for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)uv.push(i/(NX-1),1-j/(NY-1));for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){const a=j*NX+i;ix.push(a,a+NX,a+1,a+1,a+NX,a+NX+1);}
  S.pa=new THREE.BufferAttribute(X,3);S.na=new THREE.BufferAttribute(new Float32Array(N*3),3);S.pa.setUsage(THREE.DynamicDrawUsage);S.na.setUsage(THREE.DynamicDrawUsage);g.setAttribute('position',S.pa);g.setAttribute('normal',S.na);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ix);
  const o=S.m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({side:THREE.DoubleSide,alphaTest:.5,roughness:.86,metalness:.05}));o.frustumCulled=false;o.name='pelerin694';o.userData.keep12=1;o.castShadow=false;scene.add(o);}
 function bag(i,j,l,k){B.push(i,j,l,k);}
 function giy(cls,r){S.cls=cls;S.rar=r;const b=BO[cls][r],t=doku(cls,r),m=S.m.material;S.boy=b[4]*(cls==='cadi'?1.02:1.06);S.en=b[5];m.map=t.m;m.emissiveMap=t.e;m.emissive.setHex(t.e?0xffffff:0);m.emissiveIntensity=b[3]*.75;m.metalness=r>=3?.18:.04;m.needsUpdate=true;S.is=b[3];
  B.length=0;const h=S.boy/(NY-1),w=j=>.36*(1+j/(NY-1)*(S.en*1.35))/(NX-1);for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*NX+i;if(i<NX-1)bag(a,a+1,w(j),1);if(j<NY-1){bag(a,a+NX,h,1);if(i<NX-1)bag(a,a+NX+1,Math.hypot(h,w(j)),.35);if(i)bag(a,a+NX-1,Math.hypot(h,w(j)),.35);}if(j<NY-2)bag(a,a+2*NX,h*2,.12);}S.ilk=1;}
 function iskelet(){const sk=P.rig.kg170&&P.rig.kg170.parts&&P.rig.kg170.parts.kg_base&&P.rig.kg170.parts.kg_base.skeleton;if(!sk)return null;const f=n=>sk.bones.find(b=>b.name===n);const o={l:f('upperarm_l'),r:f('upperarm_r'),g:f('spine_03'),p:f('pelvis'),n:f('neck_01')};return o.l&&o.r&&o.g&&o.p?o:null;}
 const kn=(b,o)=>{b.updateWorldMatrix(true,false);o.setFromMatrixPosition(b.matrixWorld);};
 function pin(){const s=S.sk;kn(s.l,L);kn(s.r,R);kn(s.g,C3);kn(s.p,PV);
  /* sırt yönü: omuz çizgisine dik, yatay; öne bakan yüze göre işaretlenir */
  let bx=-(R.z-L.z),bz=R.x-L.x;const d=Math.hypot(bx,bz)||1;bx/=d;bz/=d;const a=P.rig.yaw.rotation.y;if(bx*Math.sin(a)+bz*Math.cos(a)>0){bx=-bx;bz=-bz;}S.bx=bx;S.bz=bz;
  const ex=(L.x+R.x)/2,ey=(L.y+R.y)/2,ez=(L.z+R.z)/2,kd=S.cls==='cadi';for(let i=0;i<NX;i++){const t=i/(NX-1)-.5,k=i*3,q=1-Math.pow(Math.abs(t)*2,2);const ge=kd?.98:1.02,ge2=(kd?.145:.1)+q*(kd?.06:.075);X[k]=ex+(R.x-L.x)*t*ge+bx*ge2;X[k+1]=ey+(R.y-L.y)*t+.045+q*.05;X[k+2]=ez+(R.z-L.z)*t*ge+bz*ge2;O[k]=X[k];O[k+1]=X[k+1];O[k+2]=X[k+2];}}
 /* beden dönünce kumaş gövdeye sarılmasın: dönüşün yarısından fazlasını birlikte yapar */
 function don(a){const c=Math.cos(a),s=Math.sin(a),x=C3.x,z=C3.z;for(const A of [X,O])for(let k=NX*3;k<N*3;k+=3){const u=A[k]-x,w=A[k+2]-z;A[k]=x+u*c+w*s;A[k+2]=z-u*s+w*c;}}
 function sifir(){for(let j=1;j<NY;j++)for(let i=0;i<NX;i++){const k=(j*NX+i)*3,q=i*3,s=j/(NY-1),t=i/(NX-1)-.5;X[k]=O[k]=X[q]+S.bx*s*.12+S.bz*t*-s*.35;X[k+1]=O[k+1]=X[q+1]-s*S.boy;X[k+2]=O[k+2]=X[q+2]+S.bz*s*.12+S.bx*t*s*.35;}}
 function adim(h,T,yer){const g=-9.2*h*h,hv=Z.kind==='town'?1.5:1,sr=.972;
  for(let k=NX*3;k<N*3;k+=3){const j=(k/3/NX)|0,i=(k/3)%NX,px=X[k],py=X[k+1],pz=X[k+2],w=Math.sin(T*1.7+px*.9+j*.42)+.6*Math.sin(T*3.9+i*.8-j*.7),u=(.55+.45*w)*hv*j/(NY-1);
   X[k]+=(px-O[k])*sr+(S.bx*1.5*u+.5*Math.cos(T*1.1+j*.3)*u)*h*h*1.6;X[k+1]+=(py-O[k+1])*sr+g+u*h*h*.8;X[k+2]+=(pz-O[k+2])*sr+(S.bz*1.5*u+.35*Math.sin(T*.9+i*.5)*u)*h*h*1.6;O[k]=px;O[k+1]=py;O[k+2]=pz;}
  const gx=C3.x,gz=C3.z,qx=PV.x,qz=PV.z,ty=C3.y+.1,by=PV.y;
  for(let n=0;n<3;n++){
   for(let b=0;b<B.length;b+=4){const i=B[b]*3,j=B[b+1]*3,dx=X[j]-X[i],dy=X[j+1]-X[i+1],dz=X[j+2]-X[i+2],d=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,fi=B[b]<NX,fj=B[b+1]<NX;if(fi&&fj)continue;const f=(d-B[b+2]*S.ol)/d*B[b+3],a=fi?0:fj?1:.5,c=1-a;X[i]+=dx*f*a;X[i+1]+=dy*f*a;X[i+2]+=dz*f*a;X[j]-=dx*f*c;X[j+1]-=dy*f*c;X[j+2]-=dz*f*c;}
   for(let k=NX*3;k<N*3;k+=3){/* gövde ve bacak silindiri: kumaş bedenin içine girmez, önüne de geçmez */
    const t=Math.max(0,Math.min(1,(X[k+1]-by)/(ty-by||1))),cx=qx+(gx-qx)*t,cz=qz+(gz-qz)*t,r=S.cls==='cadi'?(t>0?.27:.27+Math.min(.13,(by-X[k+1])*.2)):t>0?.225:.25;let dx=X[k]-cx,dz=X[k+2]-cz;const d=Math.sqrt(dx*dx+dz*dz);if(d<r&&d>1e-5){X[k]=cx+dx/d*r;X[k+2]=cz+dz/d*r;}
    const o=(X[k]-cx)*S.bx+(X[k+2]-cz)*S.bz;if(o<.02){X[k]+=S.bx*(.02-o)*.5;X[k+2]+=S.bz*(.02-o)*.5;}if(X[k+1]<yer){X[k+1]=yer;O[k]+=(X[k]-O[k])*.5;O[k+2]+=(X[k+2]-O[k+2])*.5;}}}}
 function normal(){const n=S.na.array;for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=(j*NX+Math.max(0,i-1))*3,b=(j*NX+Math.min(NX-1,i+1))*3,c=(Math.max(0,j-1)*NX+i)*3,d=(Math.min(NY-1,j+1)*NX+i)*3,ux=X[b]-X[a],uy=X[b+1]-X[a+1],uz=X[b+2]-X[a+2],vx=X[d]-X[c],vy=X[d+1]-X[c+1],vz=X[d+2]-X[c+2];let x=vy*uz-vz*uy,y=vz*ux-vx*uz,z=vx*uy-vy*ux;const l=Math.sqrt(x*x+y*y+z*z)||1,k=(j*NX+i)*3;n[k]=x/l;n[k+1]=y/l;n[k+2]=z/l;}S.na.needsUpdate=S.pa.needsUpdate=true;}
 let kare=0,son=-1,DT=0,TT=0;
 XTICK.push(dt=>{kare++;DT+=Math.min(.05,dt);TT+=dt;
  if(S.err||!on()||!P||!P.rig||!Z||MODE!=='play'){if(S.m)S.m.visible=false;return;}
  try{const K=P.rig.kg170,cls=P.cls==='cadi'?'cadi':P.cls==='sovalye'?'sovalye':'',a=P.eq&&P.eq.armor;if(!K||!cls||!P.rig.root.visible||K.kutsal1074&&K.kutsal1074.tam/* 1074: kutsal zırhın sırtı kendi modelinde */){if(S.m)S.m.visible=false;S.ilk=1;return;}
   if(!S.m)kur();if(S.rig!==P.rig||!S.sk){S.rig=P.rig;S.sk=iskelet();S.ilk=1;}if(!S.sk){S.m.visible=false;return;}
   const r=a?Math.max(0,Math.min(6,a.rar|0)):0;if(r!==S.rar||cls!==S.cls)giy(cls,r);S.m.visible=true;S.y=typeof gY10==='function'?gY10(P.x,P.z):0;
   if(S.is){S.m.material.emissiveIntensity=S.is*(.6+.2*Math.sin(TT*2.3)+.1*Math.sin(TT*7.1));if(S.rar>=5&&FGOV.lv<2&&typeof PN!=='undefined'){S.kz+=dt*7;while(S.kz>1){S.kz--;const k=((NY-1)*NX+(Math.random()*NX|0))*3,w=ISIK[cls];PN.emit(X[k],X[k+1]+.05,X[k+2],0,.35,0,.9,.055,w,-.3,.6,.3,.9);}}}
  }catch(e){S.err=1;console.warn('c694',e);if(S.m)S.m.visible=false;}});
 /* kumaş son pozdan sonra, çizim listesinden önce çözülür: omuzdan bir kare geride kalmaz (71 ve 678 ile aynı kanca) */
 const obr=scene.onBeforeRender;scene.onBeforeRender=function(){obr.apply(this,arguments);if(!S.m||!S.m.visible||son===kare||S.err)return;son=kare;
  try{pin();const j=Math.hypot(P.x-S.x,P.z-S.z);S.x=P.x;S.z=P.z;const yw=P.rig.yaw.rotation.y;let da=yw-S.yw;da-=Math.round(da/6.28318)*6.28318;S.yw=yw;if(S.ilk||j>1.6){sifir();S.ilk=0;}else if(Math.abs(da)>.002)don(da*.62);S.ac=Math.min(.05,S.ac+DT);DT=0;let n=0;while(S.ac>=1/90&&n++<4){S.ac-=1/90;adim(1/90,TT,S.y+.03);}normal();}catch(e){S.err=1;console.warn('c694',e);S.m.visible=false;}};
 return {S,on,doku,BO};
})();
