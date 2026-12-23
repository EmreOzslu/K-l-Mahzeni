/* 802 · Canlı Gölge: fener ve ateşlerin önündeki her şey yere gölge düşürür. Sen yürüdükçe düşmanların gölgesi uzar, sütunlar ışığı böler,
 ateşin yanından geçerken kendi gölgen duvara doğru döner. Duvarın arkasındaki odaya artık fener ışığı sızmaz.
 Yöntem: gölge haritası çizilmez. Her ışık için 256 yönlü tek satır: ilk duvar uzaklığı, ilk beden uzaklığı, koyuluk, gölge boyu (izgara üstünde ışın yürütme).
 Zemin pikseli açısına bakıp tek okuma yapar. Işık sırası: 0 kahramanın feneri, 1..3 en yakın ateşler. Kare bütçesi aşılınca ateşler, sonra hepsi kapanır.
 Kapatma: ?c802=0 */
const GOLGE802=(()=>{
 const off=/[?&]c802=0\b/.test(location.search)||KG800.off,N=256,TAU=Math.PI*2,A=KG800.G.image.data,CX=new Float32Array(N),SX=new Float32Array(N);
 for(let i=0;i<N;i++){const a=(i+.5)/N*TAU;CX[i]=Math.cos(a);SX[i]=Math.sin(a);}
 const MX=13,S={y:[0,1,2,3].map(()=>({l:null,w:0,z:null,x:0,q:0,dw:new Uint8Array(N),dh:new Uint8Array(N)})),t:0,c:null};
 const on=()=>!off&&!LOW&&KG800.on()&&!(typeof SET!=='undefined'&&SET.c802===false);
 /* duvar satırı: ızgarada DDA. dw uzaklık (0..255 = 0..16), dh gölgenin bitişi (0..255 = 0..64) */
 function duvar(z,y,lx,lz,H,adim){
  const g=z.grid,W=z.W,HH=z.H,pil=z.pil;
  for(let i=0;i<N;i+=adim){
   const dx=CX[i],dz=SX[i];let cx=Math.floor(lx),cz=Math.floor(lz),n=MX;const sx=dx>0?1:-1,sz=dz>0?1:-1,ax=Math.abs(1/dx),az=Math.abs(1/dz);let tx=(dx>0?cx+1-lx:lx-cx)*ax,tz=(dz>0?cz+1-lz:lz-cz)*az,t=0,h=0;
   while(t<MX){if(tx<tz){t=tx;tx+=ax;cx+=sx;}else{t=tz;tz+=az;cz+=sz;}if(cx<0||cz<0||cx>=W||cz>=HH){n=MX;break;}const c=cz*W+cx;if(g[c]===1){n=t;h=pil&&pil.has&&pil.has(c)?2.6:1.35;break;}}
   const dw=h?Math.min(254,n*15.94|0):255,dh=h?Math.min(255,(h>=H-.12?64:Math.min(64,n*H/(H-h)+1.1))*3.98|0):0;
   for(let k=0;k<adim&&i+k<N;k++){y.dw[i+k]=dw;y.dh[i+k]=dh;}
  }}
 function beden(r,lx,lz,H,x,z,rad,h,k){
  const dx=x-lx,dz=z-lz,d=Math.hypot(dx,dz);if(d<rad*.75||d>MX)return;const a=Math.atan2(dz,dx)/TAU*N,w=Math.asin(Math.min(.95,rad/d))/TAU*N,y=w+1.4,bas=Math.max(.05,d-.06),son=h>=H-.15?d*7:d*H/(H-h)+rad;
  const nb=Math.min(254,bas*15.94|0),sb=Math.min(255,son*3.98|0);
  for(let i=Math.floor(a-y);i<=Math.ceil(a+y);i++){const q=Math.abs(i+.5-a),s=q<=w-.6?1:Math.max(0,1-(q-w+.6)/2);if(s<=0)continue;const o=(r*N+((i%N)+N)%N)*4,v=s*k*255|0;
   if(A[o+2]===0){A[o+1]=nb;A[o+2]=v;}else{if(nb<A[o+1])A[o+1]=nb;if(v>A[o+2])A[o+2]=v;}
   /* a kanalında duvar gölgesi varsa uzun olan kalır */if(sb>A[o+3])A[o+3]=sb;}}
 /* sabit eşya: çarpışması olan dekor (95'in daireleri) */
 function bolge(z){S.c=[];for(const c of z.col10||[])if(isFinite(c.x)&&isFinite(c.z)&&c.r<1.2)S.c.push(c);}
 function satir(z,r,lx,ly,lz,L){
  const y=S.y[r],o0=r*N*4,H=Math.max(1.75,ly);
  for(let i=0,o=o0;i<N;i++,o+=4){A[o]=y.dw[i];A[o+1]=255;A[o+2]=0;A[o+3]=y.dh[i];}
  for(const e of z.enemies){if(e.dead&&e.dead!==true&&e.dead>.6||e.gizli||!e.rig||!e.rig.root.visible)continue;if(Math.abs(e.x-lx)>MX||Math.abs(e.z-lz)>MX||e.dead)continue;const R=e.r||.4;beden(r,lx,lz,H,e.x,e.z,R*(e.boss?1.05:.92),Math.min(3.4,1.35+R*.9),.95);}
  if(r>0&&!P.dead)beden(r,lx,lz,H,P.x,P.z,.33,1.75,1);
  for(const c of S.c)if(Math.abs(c.x-lx)<9&&Math.abs(c.z-lz)<9)beden(r,lx,lz,H,c.x,c.z,c.r*.95,Math.min(1.5,.55+c.r),.8);
 }
 const E=[];
 KG800.kare('802',dt=>{
  const V=KG800.v4,z=Z,ac=on()&&KG800.mahzen(z);if(!ac){for(let i=4;i<8;i++)KG800.D[i*4+3]=0;return;}
  if(S.z!==z){S.z=z;S.t=0;for(const y of S.y){y.l=null;y.w=0;y.z=null;}}
  S.t-=dt;const lv=typeof FGOV!=='undefined'?FGOV.lv|0:0,top=lv>=3?0:lv>=2?1:MOBILE?3:4;
  if(S.t<=0){S.t=.3;bolge(z);
   /* 678'in açık tuttuğu fenerlerden en yakın üçü; yuva kalıcı */
   E.length=0;for(const q of CEHRE678.S.lit)if(q.l&&q.h&&q.w>.05){q.g8=(q.l.x-P.x)**2+(q.l.z-P.z)**2;if(q.g8<130)E.push(q);}E.sort((a,b)=>a.g8-b.g8);E.length=Math.min(E.length,Math.max(0,top-1));
   for(let r=1;r<4;r++){const y=S.y[r];y.h=y.l&&E.some(q=>q.l===y.l)?1:0;}
   for(const q of E){let v=0;for(let r=1;r<4;r++)if(S.y[r].l===q.l)v=1;if(v)continue;for(let r=1;r<4;r++){const y=S.y[r];if(!y.l||(!y.h&&y.w<.03)){y.l=q.l;y.w=0;y.h=1;y.z=null;break;}}}}
  /* kahramanın feneri: sol omuz üstünde, yürürken hafif sallanır */
  if(top>0){const T8=KG800.S.t,lx=P.x-.18+Math.sin(T8*2.1)*.05,lz=P.z+.3+Math.sin(T8*2.7+1)*.04;
   duvar(z,S.y[0],lx,lz,2.45,MOBILE?2:1);satir(z,0,lx,2.45,lz);V(4,lx,2.45,lz,.8);}else KG800.D[19]=0;
  for(let r=1;r<4;r++){const y=S.y[r],l=y.l;if(!l){KG800.D[(4+r)*4+3]=0;continue;}y.w+=((y.h&&r<top?1:0)-y.w)*Math.min(1,dt*4);if(!y.h&&y.w<.02){y.l=null;KG800.D[(4+r)*4+3]=0;continue;}
   const T8=KG800.S.t+l.x*3,lx=l.x+Math.sin(T8*9.1)*.028+Math.sin(T8*5.3)*.03,lz=l.z+Math.sin(T8*7.7+2)*.03,ly=Math.max(1.5,Math.min(3.2,l.y||1.7));
   if(y.z!==z||y.x!==l.x||y.q!==l.z){y.z=z;y.x=l.x;y.q=l.z;duvar(z,y,l.x,l.z,ly,1);}
   satir(z,r,lx,ly,lz);V(4+r,lx,ly,lz,y.w*Math.min(1.5,.6+(l.i||1)*.4));}
  KG800.G.needsUpdate=true;
 });
 if(!off)KG800.ekle('son',`
 /* zemin ve dik yüzlerin alt yarısı: ışık payı kadar koyulur, başka ışık varsa gölge yumuşar */
 if(hy<.62&&fg<.55&&d800[4].w>0.){
  float t8=.09,s8=0.;
  for(int i=0;i<4;i++){vec4 L=d800[4+i];if(L.w<=0.)continue;vec2 q=w6.xz-L.xz;float r=length(q);if(r>12.)continue;
   vec4 g=texture2D(g800,vec2(atan(q.y,q.x)*.15915494,(float(i)+.5)*.125));float e=L.w/(.7+r*r*(i==0?.10:.16)),n=g.r*16.,b=g.g*16.,u=g.a*64.;
   float w=g.r>.995?0.:smoothstep(n+.55,n+1.15,r)*(1.-smoothstep(u*.7,u+.4,r)),k=g.b*smoothstep(b-.05,b+.3,r)*(1.-smoothstep(max(b+.5,u*.45),max(b+1.4,u),r));
   t8+=e;s8+=e*max(w*.85,k);}
  c6*=1.-.88*(s8/t8)*(1.-smoothstep(.25,.62,hy));}
`);
 return {S,on,duvar,satir};
})();
