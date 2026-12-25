/* 695 · Silah ocağı: şövalye ile cadının elindeki silah baştan dövülür. Yedi tür (kılıç, iki elli, balta, gürz, asa, değnek, küre) ×
   nadirliğin yedi basamağı. Normal: dövme demir, deri sargı. Yükseldikçe oluk, sırma, kıvrık balçak, taş, çatal ağız, rün, kor çekirdek.
   Aynı türün silahları birbirinden eşyanın kendi tohumuyla ayrılır (ağız eğrisi, balçak, boya ailesi).
   İki çizim: gövde (köşe renkli) + ışık. Eski model katmandan çıkar ama yerinde durur: 38, 279, 548 ölçü ve uç noktası olarak okuyor.
   Kapatma: SET.silah695=false ya da ?c695=0. */
const SILAH695=(()=>{
 const off=/[?&]c695=0\b/.test(location.search),S={w:null,L:null,err:0,t:0,n:0},GEO=new Map(),T=THREE,PI=Math.PI;
 const on=()=>!off&&SET.silah695!==false;
 const lin=h=>{const c=new T.Color(h).convertSRGBToLinear();return[c.r,c.g,c.b];};
 /* nadirlik boyası: m maden, k sırma, d sap, t taş/ışık · üç aile */
 const BOYA={
  sovalye:[{m:[0x74706a,0x7a6a5c,0x687073],k:[0x4e4a45,0x57483a,0x4a5054],d:0x3b2818,t:0x5a5048},{m:[0x8f9aa6,0x99938a,0x84959a],k:[0xa8916a,0x9aa3aa,0xa87f58],d:0x4a2f1b,t:0x7f9bd8},{m:[0xa9b0b6,0xb3a898,0x98a8ad],k:[0xc09448,0xc8a860,0xb07a3c],d:0x5a2018,t:0xffd05a},
   {m:[0x4b4a54,0x5a4540,0x40505c],k:[0xdca03c,0xdcb05c,0xd08c38],d:0x40160f,t:0xff7a24},{m:[0x6a1e20,0x2c446c,0x544a2c],k:[0xe6bc60,0xeacb7c,0xe0b450],d:0x24130c,t:0xffb040},{m:[0x26303a,0x2e2840,0x1c3a3c],k:[0xd2cab4,0xe0c890,0xb4d0ca],d:0x15100e,t:0x3affd4},{m:[0x2a1c14,0xb8b0a0,0x561410],k:[0xffcc60,0xffd26a,0xffdc88],d:0x2a120a,t:0xff5a1c}],
  cadi:[{m:[0x66676c,0x6c625c,0x5c686a],k:[0x55504a,0x5e5048,0x4e5856],d:0x4a3422,t:0x7a7f8a},{m:[0x8c98a8,0x988fa0,0x82999c],k:[0xa8b4c2,0xb4a8be,0x9cbab8],d:0x4c3526,t:0x9fb0ff},{m:[0xa0aebe,0xada2b8,0x90b0b4],k:[0xccd6dc,0xd4c090,0xbcd4d6],d:0x38281f,t:0x8fd0ff},
   {m:[0x34406a,0x4c3670,0x22525c],k:[0xd6dfe4,0xe0bc6c,0xaedcdc],d:0x2c1d1a,t:0x62ceff},{m:[0x2a4a72,0x603068,0x145e60],k:[0xecd694,0xe9ecf0,0xdeba64],d:0x221614,t:0xa0e8ff},{m:[0x222a48,0x2c1f4a,0x123438],k:[0xbff0ec,0xd4daf6,0xdccc94],d:0x120e10,t:0x46ffdc},{m:[0xb4c0ce,0x1c2034,0xa298be],k:[0xffe090,0xc8efff,0xfcd068],d:0x14101a,t:0x8edcff}]};
 /* ---------- örgü: z silahın boyu, x ağız genişliği, y kalınlık ---------- */
 class Or{constructor(){this.p=[];this.c=[];this.f=[];this.q=[];}
  uc(a,b,c,A,B,C,L){(L?this.f:this.p).push(...a,...b,...c);(L?this.q:this.c).push(...A,...(B||A),...(C||A));}
  d(a,b,c,d,A,B,C,D,L){this.uc(a,b,c,A,B,C,L);this.uc(a,c,d,A,C,D,L);}
  /* halka dizisini kabuğa çevir: R=[ [nokta..].. ], renk f(i,j) */
  ka(R,f,L,kap=1){const n=R[0].length;for(let i=0;i<R.length-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n;this.d(R[i][j],R[i][k],R[i+1][k],R[i+1][j],f(i,j),f(i,k),f(i+1,k),f(i+1,j),L);}
   if(kap)for(const [r,i,s] of [[R[0],0,1],[R[R.length-1],R.length-1,0]]){const o=[0,1,2].map(a=>r.reduce((x,q)=>x+q[a],0)/n);for(let j=0;j<n;j++){const k=(j+1)%n;s?this.uc(o,r[k],r[j],f(i,j),0,0,L):this.uc(o,r[j],r[k],f(i,j),0,0,L);}}}
  /* torna: profil [[z,r]..] */to(P,seg,f,x=0,y=0,L=0){this.ka(P.map(([z,r])=>Array.from({length:seg},(_,j)=>{const a=j/seg*PI*2;return[x+Math.cos(a)*r,y+Math.sin(a)*r,z];})),typeof f==='function'?f:()=>f,L);}
  /* boru: yol noktaları, yarıçap */bo(Y,r,seg,c,L=0){const R=[];let u=[0,1,0];for(let i=0;i<Y.length;i++){const a=Y[Math.max(0,i-1)],b=Y[Math.min(Y.length-1,i+1)],t=nr([b[0]-a[0],b[1]-a[1],b[2]-a[2]]);let s=vc(t,u);if(Math.hypot(...s)<.05)s=vc(t,[1,0,0]);s=nr(s);u=vc(s,t);const q=typeof r==='function'?r(i/(Y.length-1)):r;R.push(Array.from({length:seg},(_,j)=>{const g=j/seg*PI*2,C=Math.cos(g)*q,D=Math.sin(g)*q;return[Y[i][0]+s[0]*C+u[0]*D,Y[i][1]+s[1]*C+u[1]*D,Y[i][2]+s[2]*C+u[2]*D];}));}this.ka(R,typeof c==='function'?(i=>c(i/(Y.length-1))):()=>c,L);}
  /* taş: sekizyüzlü */ta(x,y,z,r,h,c,L=0){const n=6;for(let i=0;i<n;i++){const a=i/n*PI*2,b=(i+1)/n*PI*2,A=[x+Math.cos(a)*r,y+Math.sin(a)*r,z],B=[x+Math.cos(b)*r,y+Math.sin(b)*r,z],k=.65+.35*((i*5)%3)/2,e=c.map(v=>v*k),g=c.map(v=>Math.min(3,v*(k+.35)));this.uc(A,B,[x,y,z+h],e,e,g,L);this.uc(B,A,[x,y,z-h],e,e,g,L);}}
  /* pahlı levha: x-z düzleminde kontur (saat yönü fark etmez), kalınlık t, pah b içeri */
  le(O,t,b,c,ck){const n=O.length,o=[O.reduce((a,q)=>a+q[0],0)/n,O.reduce((a,q)=>a+q[1],0)/n],I=O.map(q=>{const d=Math.hypot(q[0]-o[0],q[1]-o[1])||1,k=Math.max(.25,1-b/d);return[o[0]+(q[0]-o[0])*k,o[1]+(q[1]-o[1])*k];});let al=0;for(let i=0;i<n;i++){const j=(i+1)%n;al+=O[i][0]*O[j][1]-O[j][0]*O[i][1];}
   for(const s of [1,-1])for(let i=0;i<n;i++){const j=(i+1)%n,a=[O[i][0],0,O[i][1]],e=[O[j][0],0,O[j][1]],u=[I[i][0],s*t,I[i][1]],v=[I[j][0],s*t,I[j][1]],m=[o[0],s*t,o[1]];if((s>0)===(al<0)){this.d(a,e,v,u,ck,ck,c,c);this.uc(u,v,m,c);}else{this.d(e,a,u,v,ck,ck,c,c);this.uc(v,u,m,c);}}}
  geo(L){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L?this.f:this.p,3));g.setAttribute('color',new T.Float32BufferAttribute(L?this.q:this.c,3));g.computeVertexNormals();return g;}}
 const vc=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nr=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l);},ca=(c,k)=>c.map(v=>Math.min(1.6,v*k)),mx=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const yay=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
 /* sargılı kabza: z0 → z1 */
 function kabza(o,z0,z1,r,C,tel){const n=22;o.ka(yay(n,t=>{const z=z0+(z1-z0)*t,k=1+.16*Math.abs(Math.sin(t*n*PI/2))-.18*Math.pow(t*2-1,2)*-1*.5;return yay(9,u=>[Math.cos(u*PI*1.8)*r*k*1.12,Math.sin(u*PI*1.8)*r*k*.9,z]);}),(i,j)=>ca(C.d,(i%2?.62:1.25)));
  if(tel)o.bo(yay(46,t=>[Math.cos(t*PI*12)*r*1.24,Math.sin(t*PI*12)*r*1.02,z0+(z1-z0)*t]),.0042,4,C.k);}
 function topuz(o,z,r,C,R){o.to([[z+.03,r*.55],[z+.012,r*.7],[z,r*1.05],[z-.02,r*1.3],[z-.045,r*1.12],[z-.062,r*.5]],10,C.k);if(R>=2){o.ta(0,r*1.18,z-.022,.013,.013,C.t,R>=3);o.ta(0,-r*1.18,z-.022,.013,.013,C.t,R>=3);}if(R>=4)o.to([[z-.06,r*.4],[z-.1,.001]],6,C.k);}
 /* kılıç ağzı: w(t) yarı genişlik, y(t) eğri; oluk ve parlak ağız kenarı */
 function agiz(o,z0,z1,w,th,eg,C,R,yr){const n=26,H=yay(n,t=>{const W=Math.max(.0015,w(t)),q=th*(1-t*.55)*Math.min(1,W/.02),x=eg(t),z=z0+(z1-z0)*t,l=R?.34:.8;return[[W,0],[W*.62,q*.72],[W*.24,q],[0,q*l],[-W*.24,q],[-W*.62,q*.72],[-W,0],[-W*.62,-q*.72],[-W*.24,-q],[0,-q*l],[W*.24,-q],[W*.62,-q*.72]].map(a=>[a[0]+x,a[1],z]);});
  const dv=j=>{const k=((j%6)+6)%6;return k===0?1.75:k===3?(R?.42:.9):k===1||k===5?1.12:.86;};
  o.ka(H,(i,j)=>{const t=i/n,b=ca(C.m,dv(j)*(.9+.18*Math.sin(i*2.7+j)));return R>=5&&(j%6===0)?mx(b,C.t,.3+.4*t):R<1?ca(b,.8+.3*Math.abs(Math.sin(i*7.3+j*3.1))):b;});
  if(R>=3)for(const s of [1,-1]){/* oluktaki rünler ya da kor damar */const zs=z0+(z1-z0)*.06,ze=z0+(z1-z0)*(R>=6?.93:.7),L=ze-zs;if(R>=5)for(let i=0;i<14;i++){const a=i/14,b=(i+1)/14,g=.0035+.0045*Math.sin(i*1.9+yr*9)**2,e=t=>{const T=(zs+L*t-z0)/(z1-z0);return[eg(T),s*(th*(1-T*.55)*.36+.0016),zs+L*t];},A=e(a),B=e(b);o.d([A[0]-g,A[1],A[2]],[A[0]+g,A[1],A[2]],[B[0]+g,B[1],B[2]],[B[0]-g,B[1],B[2]],C.t,0,0,0,1);}
   for(let i=0;i<(R>=5?6:5);i++){const t=(i+.5)/6*.86+.05,T=(zs+L*t-z0)/(z1-z0),x=eg(T),y=s*(th*(1-T*.55)*1.02+.0012),z=zs+L*t,k=.011;const c=(i*7+(yr*50|0))%3;o.d([x-k*.3,y,z-k*1.6],[x+k*.3,y,z-k*1.6],[x+k*.3,y,z+k*1.6],[x-k*.3,y,z+k*1.6],C.t,0,0,0,1);if(c!==1)o.d([x+k*.2,y,z+k*(c?1.4:.3)],[x+k*1.2,y,z+k*(c?.6:-.5)],[x+k*1.2,y,z+k*(c?.1:0)],[x+k*.2,y,z+k*(c?.9:.8)],C.t,0,0,0,1);if(c)o.d([x-k*1.2,y,z-k*.4],[x-k*.2,y,z-k*1.2],[x-k*.2,y,z-k*.7],[x-k*1.2,y,z+k*.1],C.t,0,0,0,1);}}}
 function balcak(o,z,G,C,R,yr,kl){/* R arttıkça kıvrık, kanatlı */const up=R<1?0:(yr<.5?.35:-.25)*(R>=2?1:.5),n=10,kiv=R>=3?1:0;
  for(const s of [1,-1])o.bo(yay(n,t=>[s*G*(t-(kiv?.22*t*t*t:0)),0,z+up*G*t*t+(kiv?Math.sin(t*PI*1.15)*-.03+t*t*.05:0)]),t=>(kl*(1.25-.55*t)*(t>.86?1.35:1))*(t>.99?.4:1),7,t=>ca(C.k,.8+.5*t));
  o.le([[-.055-R*.005,z-.02],[0,z-.045-R*.005],[.055+R*.005,z-.02],[.04,z+.03],[0,z+.055+R*.012],[-.04,z+.03]],.03+R*.002,.018,C.k,ca(C.k,1.4));
  if(R>=2)for(const s of [1,-1])o.ta(0,s*(.034+R*.002),z,.016+R*.0015,.02+R*.002,C.t,R>=3);
  if(R>=4)for(const s of [1,-1])for(let i=0;i<4;i++){/* tüylü kanat */const a=.35+i*.3,b=G*(.95-i*.13),x=s*.035,zz=z+.012;o.le([[x,zz-.012],[x+s*b*Math.cos(a)*.55,zz+b*Math.sin(a)*.42-.012],[x+s*b*Math.cos(a),zz+b*Math.sin(a)*.95],[x+s*b*Math.cos(a)*.5,zz+b*Math.sin(a)*.62]],.009,.008,ca(C.k,.85+.12*i),ca(C.k,1.5));}
 }
 const TUR={
  sword(o,C,R,y,e){const z1=e*(1+R*.025),W=.038+R*.0035,eg=y>.66?t=>.075*t*t*(R<3?.6:1):()=>0;kabza(o,-.13,.075,.0185,C,R>=2);topuz(o,-.13,.024,C,R);balcak(o,.095,.125+R*.014,C,R,y,.0125);
   const ya=t=>t>.84?Math.sqrt(Math.max(0,(1-t)/.16)):1;agiz(o,.12,z1,R<2?t=>W*(1-.25*t)*ya(t):y>.66?t=>W*(1+.5*t*t)*(t>.8?Math.pow((1-t)/.2,.75):1):R>=4?t=>W*(1.05-.42*Math.sin(t*PI)*.55+.12*Math.sin(t*34))*ya(t):t=>W*(1.12-.3*Math.sin(Math.min(1,t*1.5)*PI))*ya(t),.0115+R*.0008,eg,C,R,y);
   if(R>=3)for(const s of [1,-1])o.le([[s*W*.7,.13],[s*(W+.035),.165],[s*(W+.012),.2],[s*W*.7,.235]],.007,.008,C.k,ca(C.k,1.4));
   if(R>=6)for(const s of [1,-1])o.bo(yay(9,t=>[s*(W+.012+.02*Math.sin(t*PI)),0,.25+t*.42]),t=>.0055*(1-t*.8),5,C.t,1);},
  great(o,C,R,y,e){const z1=e*(1+R*.02),W=.058+R*.005,eg=()=>0;kabza(o,-.26,.1,.021,C,R>=2);topuz(o,-.26,.03,C,R);balcak(o,.125,.19+R*.018,C,R,y,.0155);agiz(o,.155,z1,t=>W*(t<.16?.62:R>=4?1.1+.13*Math.sin(t*27):y>.5?1.18-.22*t:1.02+.2*t)*(t>.86?Math.pow((1-t)/.14,.7):1),.016+R*.001,eg,C,R,y);
   for(const s of [1,-1])o.le([[s*.03,.27],[s*(.075+R*.007),.33+R*.004],[s*(.05+R*.003),.35],[s*.03,.35]],.009,.01,R>=2?C.k:C.m,ca(C.k,1.5));
   if(R>=5)for(const s of [1,-1])for(let i=0;i<3;i++){const z=.5+i*.2;o.le([[s*W*.95,z],[s*(W+.055-i*.01),z+.075],[s*W*.95,z+.05]],.007,.008,C.k,C.t);}},
  axe(o,C,R,y,e){const z1=e,h=z1-.17,cf=R>=3,B=.17+R*.014;o.bo(yay(12,t=>[.012*Math.sin(t*PI*2),0,-.24+(z1+.2)*t]),t=>.0165+.003*Math.sin(t*20),8,t=>ca(C.d,.8+.4*Math.abs(Math.sin(t*30))));kabza(o,-.2,.06,.019,C,R>=2);topuz(o,-.24,.022,C,R);
   o.to([[h-.1,.021],[h-.085,.034],[h+.085,.034],[h+.1,.021]],8,C.k);const bas=(s,k)=>{const G=B*k,O=[[s*.022,h-.055],[s*(.03+G*.45),h-.05-G*.16],[s*(.04+G*.86),h-.09-G*.62],[s*(.055+G*1.0),h-.03-G*.3],[s*(.055+G*1.06),h],[s*(.055+G*1.0),h+.03+G*.32],[s*(.04+G*.82),h+.1+G*.72],[s*(.03+G*.42),h+.04+G*.2],[s*.022,h+.055]];o.le(O,.016+R*.001,.045,ca(C.m,.9),ca(C.m,1.7));
     if(R>=2)for(const q of [1,-1])o.bo(yay(8,t=>[s*(.045+G*.62+.02*Math.sin(t*PI)),q*(.0165+R*.001),h-.05-G*.22+t*(.11+G*.5)]),.0038,4,C.k);
     if(R>=4)for(const q of [1,-1]){o.ta(s*(.04+G*.36),q*.018,h+.008,.017,.02,C.t,1);for(let i=0;i<4;i++){const zz=h-.06+i*.045;o.d([s*(.05+G*.8),q*.012,zz],[s*(.056+G*.8),q*.012,zz],[s*(.05+G*.55),q*.0175,zz+.014],[s*(.044+G*.55),q*.0175,zz+.014],C.t,0,0,0,1);}}
     if(R>=6)o.bo(yay(10,t=>{const a=(t-.5)*1.9;return[s*(.045+G*1.09*Math.cos(a*.62)),0,h+.01+G*.68*Math.sin(a)];}),t=>.0065*Math.sin(t*PI)+.0012,5,C.t,1);};
   bas(1,1);if(cf)bas(-1,.86);else o.le([[-.022,h-.035],[-.1-R*.014,h+.012],[-.022,h+.035]],.017,.02,C.m,ca(C.m,1.5));
   if(R>=1)o.to([[h+.1,.02],[h+.13,.013],[h+.2+R*.014,.001]],6,R>=3?C.k:C.m);if(R>=5)for(const s of [1,-1])o.bo(yay(8,t=>[s*(.02+.075*Math.sin(t*PI*.8)),0,h+.1+t*.16]),t=>.011*(1-t),6,C.k);},
  mace(o,C,R,y,e){const h=e-.13,F=R<1?5:R<3?6:8,G=.095+R*.0075;o.to([[-.24,.017],[h,.017]],8,ca(C.d,1.1));kabza(o,-.2,.05,.02,C,R>=2);topuz(o,-.23,.024,C,R);for(const z of [.07,h*.6,h-.13])o.to([[z-.014,.018],[z,.027],[z+.014,.018]],8,C.k);
   o.to([[h-.12,.02],[h-.08,.042],[h+.07,.046],[h+.11,.02]],10,ca(C.m,.75));for(let i=0;i<F;i++){const a=i/F*PI*2,ca1=Math.cos(a),sa=Math.sin(a),q=new Or();q.le([[.03,-.1],[G*.72,-.085],[G*1.12,-.01+(y>.5?.03:0)],[G*.82,.075],[.03,.1]],.009+R*.0006,.016,ca(C.m,.95),R>=3?ca(C.k,1.3):ca(C.m,1.7));for(let k=0;k<q.p.length;k+=3){const x=q.p[k],yy=q.p[k+1];o.p.push(x*ca1-yy*sa,x*sa+yy*ca1,q.p[k+2]+h);}o.c.push(...q.c);
    if(R>=4){const b=a+PI/F;o.ta(Math.cos(b)*.05,Math.sin(b)*.05,h,.011,.035,C.t,1);}}
   if(R>=2)o.to([[h+.1,.03],[h+.12,.034],[h+.135,.02],[h+.17+R*.012,.001]],8,C.k);if(R>=5)for(let i=0;i<4;i++){const a=i/4*PI*2+.4;o.bo(yay(7,t=>{const r=.03+.06*Math.sin(t*PI*.85);return[Math.cos(a)*r,Math.sin(a)*r,h+.1+t*.13];}),t=>.009*(1-t*.9),5,C.k);}if(R>=6)o.ta(0,0,h+.2,.03,.055,C.t,1);},
  staff(o,C,R,y,e,z0){const h=e-.12;/* burgulu gövde */const bk=t=>.012*Math.sin(t*9+y*6)*(R<2?1.6:.7);o.bo(yay(26,t=>[bk(t),.008*Math.sin(t*7),z0+(h-.1-z0)*t]),t=>(.0165-.003*t)*(1+.1*Math.sin(t*37)),8,t=>ca(C.d,.85+.5*Math.abs(Math.sin(t*23+y*9))));
   if(R>=1)for(const t of [.05,.3,.36,.7,.96])o.to([[-.012,.017],[0,.0245],[.012,.017]].map(q=>[z0+(h-.1-z0)*t+q[0],q[1]]),9,C.k,bk(t),.008*Math.sin(t*7));o.to([[z0-.05,.001],[z0,.016],[z0+.03,.018]],7,C.k);
   if(R>=3)o.bo(yay(40,t=>{const k=.28+t*.42,a=t*PI*7;return[bk(k)+Math.cos(a)*.019,Math.sin(a)*.019,z0+(h-.1-z0)*k];}),.0032,4,R>=5?C.t:C.k,R>=5?1:0);
   if(R<1){for(const [a,l] of [[.6,.15],[2.9,.12],[4.8,.17]])o.bo(yay(8,t=>[bk(1)+Math.cos(a)*l*.45*Math.sin(t*1.9),Math.sin(a)*l*.45*Math.sin(t*1.9),h-.11+l*1.35*t]),t=>.012*(1-t*.8),6,ca(C.d,1.2));o.ta(bk(1),0,h+.02,.022,.036,C.t);return;}
   const n=R<3?3:R<5?4:5,G=.062+R*.007,H=.17+R*.014;for(let i=0;i<n;i++){const a=i/n*PI*2+y;o.bo(yay(12,t=>{const r=.014+G*Math.sin(Math.pow(t,.8)*PI*.86);return[bk(1)+Math.cos(a+t*(R>=4?.9:0))*r,Math.sin(a+t*(R>=4?.9:0))*r,h-.11+H*t*1.25];}),t=>.0105*(1-t*.85)+.0012,6,t=>ca(C.k,.75+.6*t));}
   o.ta(bk(1),0,h+.015,.028+R*.0035,.052+R*.006,C.t,1);
   if(R>=2){/* hilal */for(const s of [1,-1])o.bo(yay(12,t=>{const a=-PI*.42+t*PI*.98;return[bk(1)+s*Math.cos(a)*(G+.05+R*.006),0,h+.02+Math.sin(a)*(G+.055+R*.006)];}),t=>.012*Math.sin(Math.min(1,t*1.25+.12)*PI*.8)+.0012,6,t=>ca(C.k,.8+.6*t));}
   if(R>=4)for(let i=0;i<6;i++){const a=i/6*PI*2;o.ta(bk(1)+Math.cos(a)*(G+.11),Math.sin(a)*(G+.11)*.35,h+.02+Math.sin(a)*.03,.008,.026,C.t,1);}
   if(R>=6){o.bo(yay(28,t=>{const a=t*PI*2;return[bk(1)+Math.cos(a)*(G+.135),Math.sin(a)*(G+.135)*.3,h+.03+Math.sin(a)*.05];}),.0036,4,C.t,1);for(const s of [1,-1])for(let i=0;i<3;i++)o.le([[bk(1)+s*(G+.07),h-.01+i*.035],[bk(1)+s*(G+.2-i*.03),h+.09+i*.05],[bk(1)+s*(G+.085),h+.035+i*.035]],.006,.007,C.k,C.t);}},
  wand(o,C,R,y,e,z0){kabza(o,z0,.09,.0135,C,R>=2);o.to([[z0-.03,.001],[z0-.012,.016],[z0+.008,.013]],7,C.k);if(R>=1)o.to([[.08,.014],[.1,.024],[.115,.013]],9,C.k);const h=e-.06;o.bo(yay(14,t=>[.009*Math.sin(t*6+y*5),.006*Math.sin(t*5),.1+(h-.13)*t]),t=>.0115*(1-.35*t),7,t=>ca(R>=3?C.m:C.d,1+.4*Math.sin(t*21)));
   if(R>=2)o.bo(yay(26,t=>{const a=t*PI*6;return[Math.cos(a)*.0135,Math.sin(a)*.0135,.13+(h-.18)*t];}),.0025,4,C.k);const n=R<2?2:R<5?3:4;for(let i=0;i<n;i++){const a=i/n*PI*2+y;o.bo(yay(9,t=>{const r=.008+(.03+R*.004)*Math.sin(t*PI*.85);return[Math.cos(a)*r,Math.sin(a)*r,h-.045+t*(.1+R*.008)];}),t=>.0065*(1-t*.8),5,C.k);}
   o.ta(0,0,h+.012,.016+R*.0025,.034+R*.005,C.t,1);if(R>=4)for(let i=0;i<5;i++){const a=i/5*PI*2;o.ta(Math.cos(a)*(.06+R*.004),Math.sin(a)*.03,h+.02+Math.sin(a)*.02,.0055,.017,C.t,1);}if(R>=6)o.bo(yay(24,t=>{const a=t*PI*2;return[Math.cos(a)*.085,Math.sin(a)*.035,h+.02+Math.sin(a)*.03];}),.0028,4,C.t,1);},
  orb(o,C,R,y,e,z0){const r=.075+R*.0045,z=.13,cx=0,cy=.05,Q=(rr,l,c,k)=>{const R0=[];for(let i=0;i<=7;i++){const a=-PI/2+i/7*PI;R0.push(Array.from({length:12},(_,j)=>{const b=j/12*PI*2;return[cx+Math.cos(b)*Math.cos(a)*rr,cy+Math.sin(b)*Math.cos(a)*rr,z+Math.sin(a)*rr];}));}o.ka(R0,(i,j)=>ca(c,k*(.7+.5*Math.abs(Math.sin(i*2.1+j*1.3+y*9)))),l);};
   Q(r,R>=2?1:0,mx(C.m,C.t,R>=2?.2+R*.05:.35),R>=2?.42:.75);const n=R<2?3:R<4?4:6;for(let i=0;i<n;i++){const a=i/n*PI*2+y*2;o.bo(yay(11,t=>{const b=-PI/2+t*PI*(R<2?.62:.78),k=r*1.1;return[cx+Math.cos(a)*Math.cos(b)*k,cy+Math.sin(a)*Math.cos(b)*k,z+Math.sin(b)*k];}),t=>.0095*(1-t*.8)+.001,6,t=>ca(C.k,.8+.6*t));}
   o.to([[z-r-.05,.008],[z-r-.03,.03],[z-r-.005,.034],[z-r+.015,.02]],9,C.k,cx,cy);if(R>=1)for(let i=0;i<9;i++){/* içte dönen yıldız tozu */const a=i*2.4,b=i*.7-2.6;o.ta(cx+Math.cos(a)*Math.cos(b)*r*1.0,cy+Math.sin(a)*Math.cos(b)*r*1.0,z+Math.sin(b)*r*1.0,.0065+R*.0008,.01,C.t,1);}
   if(R>=3)o.bo(yay(28,t=>{const a=t*PI*2;return[cx+Math.cos(a)*r*1.5,cy+Math.sin(a)*r*.5,z+Math.sin(a)*r*.9];}),.0042,5,C.k);if(R>=4)for(let i=0;i<5;i++){const a=i/5*PI*2;o.ta(cx+Math.cos(a)*r*1.52,cy+Math.sin(a)*r*.52,z+Math.sin(a)*r*.92,.011,.022,C.t,1);}if(R>=6)o.bo(yay(28,t=>{const a=t*PI*2;return[cx+Math.sin(a)*r*.5,cy+Math.cos(a)*r*1.6,z+Math.cos(a)*r*-.8];}),.0036,5,C.t,1);}};
 const BOY={sword:1.0,great:1.38,axe:.95,mace:.86,staff:1.24,wand:.62,orb:.25},DIP={staff:-.44,wand:-.1,orb:0};
 /* ikinci tezgâh: 498'in dokuz türü (1113) */if(typeof tezgah1113==='function')tezgah1113({kabza,topuz,agiz,balcak,ca,mx,yay,Or,BOY,DIP,TUR});
 let MG=null;const ML={};
 function malz(){return MG||(MG=new T.MeshStandardMaterial({vertexColors:true,roughness:.4,metalness:.08,flatShading:false}));}
 function yap(m,cls,rar,yr){if(!TUR[m]||!BOYA[cls])return null;rar=Math.max(0,Math.min(6,rar|0));const a=(yr*997|0)%3,vr=(yr*31|0)%6,k=[m,cls,rar,a,vr].join();let G=GEO.get(k);
  if(!G){const b=BOYA[cls][rar],o=new Or(),C={m:lin(b.m[a]),k:lin(b.k[a]),d:lin(b.d),t:lin(b.t)};TUR[m](o,C,rar,(vr+.5)/6,BOY[m],DIP[m]||0);G={g:o.geo(0),l:o.f.length?o.geo(1):null};GEO.set(k,G);}
  const g=new T.Group(),u=new T.Mesh(G.g,malz());u.name='govde695';u.userData.ol=1;g.add(u);if(G.l){const q=ML[rar]||(ML[rar]=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}));const l=new T.Mesh(G.l,q);l.name='isik695';l.userData.ol=1;l.userData.isik695=1;g.add(l);}g.name='silah695';return g;}
 const tohum=it=>{let h=2166136261;const s=String(it.base||it.name||'')+'|'+(it.id||0);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return(h>>>0)/4294967296;};
 function tak(w,m,cls,it){w.traverse(o=>{if(o!==w&&o.isMesh&&!o.userData.ol695)o.layers.set(31);});const g=yap(m,cls,it.unid?Math.min(2,it.rar|0):it.rar,tohum(it));if(!g){w.traverse(o=>{if(o.isMesh)o.layers.set(0);});return null;}g.traverse(o=>o.userData.ol695=1);w.add(g);w.userData.ocak695=g;S.n++;return g;}
 /* eldeki silah(lar) ocaktan geçer; panel açıkken XTICK durduğu için çanta portresi (688) de çağırır */
 function giy(){const r=P&&P.rig,w=r&&r.weapon,it=P&&P.eq&&P.eq.weapon;if(S.err||!w||!it||w.userData.ocak695||w.userData.gec695||!on())return;
  try{if(!r.kg170||!tak(w,it.m,P.cls,it))w.userData.gec695=r.kg170?1:0;else for(const l of [r.weaponL10,r.weaponL498])/* sol eldeki eş */if(l&&!l.userData.ocak695)tak(l,it.m,P.cls,it);}catch(e){S.err=1;console.warn('c695',e);w.traverse(o=>{if(o.isMesh)o.layers.set(0);});}}
 XTICK.push(dt=>{if(S.err||!P||!P.rig)return;S.t+=dt;
  for(const k in ML){const r=+k;ML[k].color.setScalar(r>=5?1.25+.45*Math.sin(S.t*3.1):r>=3?1.0+.2*Math.sin(S.t*2.2):.85);}
  giy();});
 return {S,yap,on,tohum,TUR,giy};
})();
