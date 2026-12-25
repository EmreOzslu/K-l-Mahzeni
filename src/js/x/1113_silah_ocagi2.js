/* 1113 · Silah ocağı, ikinci tezgâh: 498'in getirdiği dokuz tür (savaş çekici, mızrak, çifte kılıç, zincirli topuz, uzun asa, çift değnek,
   büyü kitabı, hükümdar asası, kurban hançeri) kutu modellerden çıkar, 695'in yedi nadirlik basamağıyla dövülür.
   Yalnız örgü tarifi: boya, malzeme, önbellek ve takma 695'te. Kapatma 695 ile aynı (?c695=0). */
/* 695 kurulurken çağırır (dosya sırasında 1113, 695'ten önce gelir) */
function tezgah1113({kabza,topuz,agiz,balcak,ca,mx,yay,Or,BOY,DIP,TUR}){const PI=Math.PI;
 /* q'daki örgüyü o'ya taşı; f noktayı döndürür/kaydırır (sarım yönü korunmalı) */
 const kat=(o,q,f)=>{for(const[a,b]of[[q.p,o.p],[q.f,o.f]])for(let i=0;i<a.length;i+=3)b.push(...f(a[i],a[i+1],a[i+2]));for(const v of q.c)o.c.push(v);for(const v of q.q)o.q.push(v);};
 const bilezik=(o,z,r,C,x=0,y=0)=>o.to([[z-.014,r],[z,r*1.5],[z+.014,r]],9,C.k,x,y);
 const sap=(o,C,z0,z1,r,eg=.008)=>o.bo(yay(16,t=>[eg*Math.sin(t*PI*2),0,z0+(z1-z0)*t]),t=>r*(1+.07*Math.sin(t*27)),9,t=>ca(C.d,.85+.45*Math.abs(Math.sin(t*24))));
 const cember=(o,z,r,kal,c,L,k=1)=>o.bo(yay(26,t=>{const a=t*PI*2;return[Math.cos(a)*r,Math.sin(a)*r*k,z];}),kal,5,c,L);

 Object.assign(BOY,{hammer:1.12,spear:1.83,blades:.7,flail:.5,lstaff:1.62,twand:.6,tome:.27,scepter:.86,athame:.55});
 Object.assign(DIP,{lstaff:-.5,twand:-.1});

 TUR.hammer=(o,C,R,y,e)=>{const h=e,G=.15+R*.007,E=.24+R*.008;sap(o,C,-.24,h+.1,.021);kabza(o,-.22,.12,.0235,C,R>=2);topuz(o,-.24,.027,C,R);
  for(const z of [.17,h*.55,h-G-.05])bilezik(o,z,.023,C);
  /* kafa: eni boyunca torna, sekiz köşe; ağızlar parlak, bel ince */
  const q=new Or(),arka=R>=3;const P=arka?[[-E*1.35,.004],[-E*.98,G*.34],[-E*.62,G*.62],[-E*.5,G*.72],[-.07,G*.7],[0,G*.62],[.07,G*.7],[E*.55,G*.8],[E*.6,G*1.02],[E*.94,G*1.05],[E,G*.9]]
   :[[-E,G*.86],[-E*.94,G],[-E*.6,G*.98],[-E*.55,G*.78],[-.06,G*.68],[0,G*.6],[.06,G*.68],[E*.55,G*.78],[E*.6,G*.98],[E*.94,G],[E,G*.86]];
  q.to(P,8,(i,j)=>{const uc=i>=P.length-3||(!arka&&i<=2)||(arka&&i<=1);return ca(uc?C.m:mx(C.m,C.k,.22),(uc?1.05:.5)*(.7+.2*((j*3)%4)));});
  const cr=Math.cos(PI/8),sr=Math.sin(PI/8);kat(o,q,(a,b,c)=>[c,a*sr+b*cr,h-(a*cr-b*sr)]);
  for(const s of [1,-1]){o.le([[s*.03,h-G*.95],[s*.06,h-G*.5],[s*.06,h+G*.5],[s*.03,h+G*.95],[-s*.03,h+G*.95],[-s*.06,h+G*.5],[-s*.06,h-G*.5],[-s*.03,h-G*.95]].map(p=>[p[0]*.9,p[1]]),G*.78,.012,C.k,ca(C.k,1.35));break;}
  /* ağız çemberleri, perçinler, yan yüzde oyma */{const u=new Or();for(const[x,k]of arka?[[E*.6,1.03],[E*.9,1.09],[-E*.5,.76]]:[[E*.6,1.03],[E*.9,1.05],[-E*.6,1.03],[-E*.9,1.05]])u.bo(yay(8,t=>{const a=(t+.0625)*PI*2;return[Math.cos(a)*G*k,Math.sin(a)*G*k,x];}),.0085,5,ca(R>=1?C.k:C.m,.8));kat(o,u,(a,b,c)=>[c,b,h-a]);
   for(const s of [1,-1])for(const x of arka?[E*.76]:[E*.76,-E*.76]){const Y=s*G*.985;o.ta(x,Y,h,.013,.013,R>=2?C.t:C.k,R>=3?1:0);for(const[p,q]of[[-.03,-.045],[.03,-.045],[-.03,.045],[.03,.045]])o.ta(x+p*.9,Y,h+q*.8,.0065,.0065,ca(C.k,1.1));}}
  if(R>=1)o.to([[h+G*.6,.036],[h+G*.8,.045],[h+G*.95,.026],[h+G*1.15+R*.013,.001]],8,C.k);
  if(R>=2)for(const s of [1,-1])o.ta(0,s*G*.8,h,.024+R*.002,.034+R*.003,C.t,R>=3);
  if(R>=4)for(const s of [1,-1])for(let i=0;i<4;i++){const x=.075+i*.028;o.d([x,s*G*.8,h-.03],[x+.008,s*G*.8,h-.03],[x+.02,s*G*.83,h+.03],[x+.012,s*G*.83,h+.03],C.t,0,0,0,1);o.d([x+.012,s*G*.83,h+.03],[x+.02,s*G*.83,h+.03],[x+.008,s*G*.8,h-.03],[x,s*G*.8,h-.03],C.t,0,0,0,1);}
  if(R>=5)for(const s of [1,-1])o.bo(yay(9,t=>[s*(.03+.16*Math.sin(t*PI*.62)),0,h+G*.7+t*.15]),t=>.014*(1-t*.9),6,C.k);
  if(R>=6){const u=new Or();cember(u,E*.77,G*1.12,.0065,C.t,1);kat(o,u,(a,b,c)=>[c,b,h-a]);}};

 TUR.spear=(o,C,R,y,e)=>{const b=e-.44-R*.008;sap(o,C,-.4,b-.02,.0165,.006);o.to([[-.5-R*.01,.001],[-.44,.017],[-.4,.021],[-.37,.017]],7,C.k);
  kabza(o,-.14,.1,.0185,C,R>=2);kabza(o,.5,.72,.0185,C,R>=2);for(const z of [.12,.48,.74,b-.09])bilezik(o,z,.0175,C);
  o.to([[b-.07,.019],[b-.05,.03],[b,.025],[b+.05,.015]],8,ca(C.k,.95));
  const W=.052+R*.004;agiz(o,b+.01,e+R*.012,y>.5&&R>=1?t=>W*(t<.22?.35+3*t:1.01-.12*Math.sin(t*19))*(t>.62?Math.pow((1-t)/.38,.8):1):t=>W*(t<.25?.3+2.8*t:1)*(t>.45?Math.pow((1-t)/.55,.85):1),.0135+R*.0007,()=>0,C,R,y);
  if(R>=1)for(const s of [1,-1])/* kanat: gövdeye girmeyi durduran çıkıntı */o.bo(yay(8,t=>[s*(.018+.085*t+.006*R*t),0,b-.02+(R>=3?.1:.05)*t*t]),t=>.0105*(1-.75*t),6,ca(C.k,1.1));
  /* bağ altında püskül */for(let i=0;i<7;i++){const a=i/7*PI*2+y,l=.13+.035*((i*3)%4)/3;o.bo(yay(6,t=>[Math.cos(a)*(.022+.028*Math.sin(t*2.2)),Math.sin(a)*(.022+.028*Math.sin(t*2.2)),b-.085-l*t]),t=>.0075*(1-t*.65),4,t=>ca(R>=1?[.23,.028,.018]:C.d,.75+.6*t));}
  if(R>=3)for(const s of [1,-1])o.ta(0,s*.026,b-.03,.012,.02,C.t,1);
  if(R>=5)for(const s of [1,-1])o.le([[s*.03,b+.03],[s*(.12+R*.004),b+.12],[s*.085,b+.2],[s*.06,b+.12]],.008,.009,C.k,C.t);
  if(R>=6)o.bo(yay(34,t=>{const a=t*PI*8;return[Math.cos(a)*.022,Math.sin(a)*.022,.78+(b-.92)*t];}),.0032,4,C.t,1);};

 TUR.blades=(o,C,R,y,e)=>{const W=.034+R*.003,k=y>.5?.13:.085,eg=t=>k*t*t-.025*Math.sin(t*PI);kabza(o,-.1,.07,.0175,C,R>=2);topuz(o,-.1,.021,C,R);
  o.le([[-.05,.07],[0,.055],[.06,.075],[.05,.1],[0,.108],[-.04,.098]],.024,.012,C.k,ca(C.k,1.35));
  /* el koruması: kabzayı önden saran yay */o.bo(yay(12,t=>[.05+.028*Math.sin(t*PI),0,.085-.18*t]),t=>.0075*(1-.35*t),6,t=>ca(C.k,.85+.4*t));
  agiz(o,.09,e*(1+R*.02),t=>W*(1+.35*Math.sin(t*PI*.9))*(t>.72?Math.pow((1-t)/.28,.75):1),.0105+R*.0007,eg,C,R,y);
  if(R>=2)for(const s of [1,-1])o.ta(0,s*.026,.084,.012,.014,C.t,R>=3);
  if(R>=3)for(let i=0;i<(R>=5?4:3);i++){/* sırt dikenleri */const t=.28+i*.15,z=.09+(e-.09)*t,x=eg(t)-W*1.2;o.le([[x+.01,z-.02],[x-.03-R*.002,z+.028],[x+.008,z+.022]],.006,.006,C.k,ca(C.k,1.5));}
  if(R>=6)o.bo(yay(14,t=>[eg(.1+t*.75)-W*1.5,0,.09+(e-.09)*(.1+t*.75)]),t=>.0045*Math.sin(t*PI)+.0008,5,C.t,1);};

 TUR.flail=(o,C,R,y,e)=>{const T=[0,-.29,.78],r=.082+R*.004;sap(o,C,-.2,e-.05,.0195,0);kabza(o,-.18,.09,.0225,C,R>=2);topuz(o,-.2,.025,C,R);for(const z of [.12,.3])bilezik(o,z,.021,C);
  o.to([[e-.09,.021],[e-.07,.031],[e-.02,.03],[e,.016]],9,C.k);
  /* zincir: baklalar sırayla dik ve yatay */const yol=t=>[0,-.02-.29*t*t*.72-.03*t,e+.005+(T[2]-e-.07)*Math.sin(t*PI/2)],n=6;
  for(let i=0;i<n;i++){const A=yol(i/n),B=yol((i+1)/n),d=[0,B[1]-A[1],B[2]-A[2]],l=Math.hypot(...d),u=d.map(v=>v/l),s=i%2?[1,0,0]:[0,u[2],-u[1]],c=[0,(A[1]+B[1])/2,(A[2]+B[2])/2];o.bo(yay(12,t=>{const a=t*PI*2,p=Math.cos(a)*l*.68,q=Math.sin(a)*.0165;return c.map((v,j)=>v+u[j]*p+s[j]*q);}),.0052,5,ca(C.m,1.1));}
  const Q=[];for(let i=0;i<=8;i++){const a=-PI/2+i/8*PI;Q.push([T[2]+Math.sin(a)*r,Math.max(.002,Math.cos(a)*r)]);}o.to(Q,12,(i,j)=>i===4||i===3?ca(C.k,.95):ca(C.m,.62+.2*((i+j)%3)),T[0],T[1]);
  const N=R<1?8:R<4?12:16,L=.055+R*.006;for(let i=0;i<N;i++){const z=1-2*(i+.5)/N,a=i*2.39996+y*3,k=Math.sqrt(1-z*z),v=[Math.cos(a)*k,Math.sin(a)*k,z];o.bo([.86,1.02,1.03,1].map((m,j)=>v.map((q,x)=>T[x]+q*(j<3?r*m:r+L))),t=>t<.4?.021:t<.7?.017:.0012,6,t=>ca(R>=3?C.k:C.m,.8+.8*t));}
  if(R>=3)for(let i=0;i<6;i++){const a=i/6*PI*2+.5;o.ta(T[0]+Math.cos(a)*r*.98,T[1]+Math.sin(a)*r*.98,T[2]+(i%2?.02:-.02),.011,.02,C.t,1);}
  if(R>=6)o.bo(yay(26,t=>{const a=t*PI*2;return[T[0]+Math.cos(a)*r*1.35,T[1]+Math.sin(a)*r*1.35,T[2]];}),.004,5,C.t,1);};

 TUR.lstaff=(o,C,R,y,e,z0)=>{const G=.125+R*.007,h=e-.02,b=h-G-.05;sap(o,C,z0,b,.0185,.007);o.to([[z0-.07,.001],[z0-.02,.019],[z0+.03,.021],[z0+.05,.018]],7,C.k);
  kabza(o,-.1,.12,.021,C,R>=2);kabza(o,.46,.62,.0205,C,0);for(const z of [.14,.44,.64,b-.16])bilezik(o,z,.019,C);
  o.to([[b-.09,.019],[b-.05,.034],[b-.02,.03],[b+.02,.04],[b+.045,.018]],9,C.k);
  /* tepesi açık halka: iki boynuz kristali sarar, uçları içe kıvrılır */
  for(const s of [1,-1])o.bo(yay(20,t=>{const a=-PI/2+t*PI*(R>=2?.93:.78),q=G*(1+.16*t*(R>=4?1.4:1));return[s*Math.cos(a)*q,.012*Math.sin(t*5)*s,h+Math.sin(a)*q];}),t=>.017*(1-.78*t)+.0015,7,t=>ca(R<1?C.d:C.k,.75+.65*t));
  if(R<1){o.ta(0,0,h,.032,.062,C.t);return;}
  o.ta(0,0,h,.036+R*.003,.074+R*.006,C.t,1);for(const s of [1,-1])o.bo(yay(7,t=>[s*.014*(1-t),0,b+.03+(h-.07-b-.03)*t]),t=>.007*(1-t*.6),5,C.k);
  if(R>=2)for(const s of [1,-1])for(let i=0;i<(R>=4?3:2);i++){const a=-.35+i*.5,x=s*Math.cos(a)*G,z=h+Math.sin(a)*G;o.le([[x,z-.018],[x+s*(.06+R*.004),z+.035+i*.01],[x+s*.012,z+.022]],.007,.007,C.k,ca(C.k,1.5));}
  if(R>=3)for(const z of [.22,.3,.72,.82,.92])for(const s of [1,-1])o.ta(0,s*.019,z,.006,.02,C.t,1);
  if(R>=5)for(let i=0;i<5;i++){const a=i/5*PI*2+y;o.ta(Math.cos(a)*(G+.1),Math.sin(a)*.07,h+Math.sin(a)*(G+.05),.009,.026,C.t,1);}
  if(R>=6)cember(o,b+.03,.1,.004,C.t,1,.6);};

 TUR.twand=(o,C,R,y,e,z0)=>{const h=e-.13;kabza(o,z0,.08,.0135,C,R>=2);o.to([[z0-.03,.001],[z0-.012,.016],[z0+.006,.013]],7,C.k);bilezik(o,.095,.0145,C);
  sap(o,C,.1,h,.0105,.006);bilezik(o,h-.01,.013,C);
  /* çatal uç: iki diş arasında kıvılcım durur */for(const s of [1,-1])o.bo(yay(12,t=>[s*(.036+R*.003)*Math.sin(t*PI*.8),0,h+(e-h)*t]),t=>.0095*(1-t*.82),6,t=>ca(R<1?C.d:C.k,.8+.7*t));
  o.ta(0,0,h+.065,.013+R*.0018,.026+R*.003,C.t,R>=1);
  if(R>=2)o.bo(yay(24,t=>{const a=t*PI*5;return[Math.cos(a)*.0135,Math.sin(a)*.0135,.12+(h-.15)*t];}),.0025,4,C.k);
  if(R>=3)for(const s of [1,-1])o.ta(s*.02,0,e+.004,.005,.014,C.t,1);
  if(R>=4)for(const s of [1,-1])o.le([[s*.01,h-.03],[s*(.055+R*.003),h+.012],[s*.03,h+.03]],.005,.005,C.k,ca(C.k,1.5));
  if(R>=6)cember(o,h+.065,.062,.0028,C.t,1,.45);};

 TUR.tome=(o,C,R,y)=>{const X=.115,Z0=-.035,Z1=.275,cy=.05,K=.042,q=new Or(),kap=mx(C.d,R>=1?C.m:C.d,.45);
  const lev=(y0,c,ck)=>{const u=new Or();u.le([[-X,Z0],[X,Z0],[X+.006,Z0+.012],[X+.006,Z1-.012],[X,Z1],[-X,Z1]],.0075,.012,c,ck);kat(o,u,(a,b,d)=>[a,b+y0,d]);};
  lev(cy+K,ca(kap,1.05),ca(kap,.6));lev(cy-K,ca(kap,1.05),ca(kap,.6));
  /* yapraklar: üç kenarda sıra sıra */const S=[.62,.52,.37];for(let i=0;i<9;i++){const a=cy-K+.006+i*(2*K-.012)/9,b=a+(2*K-.012)/9,g=(i%2?.004:0)+.002*((i*5)%3),x=X-.012-g,z0=Z0+.01+g,z1=Z1-.01-g,k=ca(S,i%2?.72:1);
   o.d([x,a,z1],[x,a,z0],[x,b,z0],[x,b,z1],k);o.d([-X,a,z0],[-X,b,z0],[x,b,z0],[x,a,z0],k);o.d([x,a,z1],[x,b,z1],[-X,b,z1],[-X,a,z1],k);}
  /* sırt: yuvarlak, kirişli */o.bo([Z0,Z0+.1,Z0+.2,Z1].map(z=>[-X-.002,cy,z]),K*1.02,10,ca(kap,.85));for(let i=0;i<4;i++){const z=Z0+.045+i*.073;o.to([[z-.007,K*1.02],[z,K*1.09],[z+.007,K*1.02]],10,R>=1?C.k:ca(kap,1.3),-X-.002,cy);}
  /* köşebent, çerçeve, kilit */for(const s of [1,-1]){const Y=cy+s*(K+.0085);
   if(R>=1)for(const[a,b,c,d]of[[X,Z0,-1,1],[X,Z1,-1,-1],[-X+.02,Z0,1,1],[-X+.02,Z1,1,-1]]){const u=new Or();u.le([[a,b],[a+c*.05,b],[a+c*.018,b+d*.018],[a,b+d*.05]],.004,.005,C.k,ca(C.k,1.4));kat(o,u,(p,t,v)=>[p,t+Y,v]);}
   if(R>=2)for(const[a,b]of[[[-X+.035,Z0+.028],[X-.02,Z0+.028]],[[X-.02,Z0+.028],[X-.02,Z1-.028]],[[X-.02,Z1-.028],[-X+.035,Z1-.028]],[[-X+.035,Z1-.028],[-X+.035,Z0+.028]]])o.bo([[a[0],Y,a[1]],[(a[0]+b[0])/2,Y,(a[1]+b[1])/2],[b[0],Y,b[1]]],.003,4,C.k);
   const m=[.006,Y,(Z0+Z1)/2];o.bo(yay(18,t=>[m[0]+Math.cos(t*PI*2)*(.036+R*.002),Y,m[2]+Math.sin(t*PI*2)*(.036+R*.002)]),.0045,5,R>=1?C.k:ca(kap,1.5));
   {const u=new Or();u.ta(0,0,0,.02+R*.0015,.012+R*.001,C.t,R>=1);kat(o,u,(a,b,c)=>[m[0]+a,m[1]+c,m[2]-b]);}
   if(R>=3)for(let i=0;i<8;i++){const a=i/8*PI*2,c=Math.cos(a),d=Math.sin(a),z=.054+R*.002,w=.0035,A=[m[0]+c*z-d*w,Y+s*.003,m[2]+d*z+c*w],B=[m[0]+c*z+d*w,Y+s*.003,m[2]+d*z-c*w],D=[m[0]+c*(z+.02),Y+s*.003,m[2]+d*(z+.02)];o.uc(A,B,D,C.t,0,0,1);}}
  for(const z of [Z0+.08,Z1-.08])o.bo([[X-.03,cy+K+.01,z],[X+.004,cy+K+.01,z],[X+.012,cy+K*.5,z],[X+.012,cy-K*.5,z],[X+.004,cy-K-.01,z],[X-.03,cy-K-.01,z]],.0065,5,R>=1?C.k:ca(C.d,1.3));
  if(R>=4)for(let i=0;i<5;i++){/* sayfalardan taşan ışık */const z=Z0+.03+i*.055;o.d([X-.009,cy-.018,z],[X-.009,cy-.018,z+.03],[X-.009,cy+.018,z+.03],[X-.009,cy+.018,z],C.t,0,0,0,1);}
  if(R>=5)for(let i=0;i<4;i++){const a=i*1.57+y*6;o.ta(Math.cos(a)*.17,cy+.05+.05*Math.sin(i*2.2),.12+Math.sin(a)*.17,.007,.02,C.t,1);}
  if(R>=6){const u=new Or();cember(u,0,.185,.0036,C.t,1);kat(o,u,(a,b,c)=>[a,cy+c,.12-b]);}};

 TUR.scepter=(o,C,R,y,e)=>{const h=e-.02,r=.045+R*.0025;sap(o,R>=1?{...C,d:C.m}:C,-.1,h-.08,.0145,0);kabza(o,-.08,.1,.0175,C,R>=2);topuz(o,-.1,.021,C,R);for(const z of [.12,.36,.4,h-.16])bilezik(o,z,.0165,C);
  o.to([[h-.12,.016],[h-.095,.034],[h-.07,.03],[h-.05,.046+R*.002],[h-.035,.03]],10,C.k);
  /* taç: kaburgalar küreyi kafes gibi tutar */const Q=[];for(let i=0;i<=7;i++){const a=-PI/2+i/7*PI;Q.push([h+Math.sin(a)*r,Math.max(.001,Math.cos(a)*r)]);}o.to(Q,10,(i,j)=>ca(R>=1?C.t:C.m,.45+.4*((i*2+j)%3)/2),0,0,R>=2);
  const n=R<2?4:R<5?5:6;for(let i=0;i<n;i++){const a=i/n*PI*2+y,c=Math.cos(a),s=Math.sin(a);o.bo(yay(11,t=>{const q=-PI/2+t*PI*.97,k=r*1.28;return[c*Math.cos(q)*k,s*Math.cos(q)*k,h+Math.sin(q)*k*1.12];}),t=>.0075*(1+.3*Math.sin(t*PI)),5,t=>ca(C.k,.8+.6*t));
   if(R>=1)o.bo(yay(6,t=>[c*(r*1.2+(.03+R*.003)*t),s*(r*1.2+(.03+R*.003)*t),h-.012+.07*t*t]),t=>.0085*(1-t*.88),5,ca(C.k,1.2));}
  o.to([[h+r*1.25,.016],[h+r*1.25+.014,.021],[h+r*1.25+.028,.011],[h+r*1.25+.07+R*.008,.001]],8,C.k);
  if(R>=3)for(let i=0;i<4;i++){const a=i/4*PI*2;o.ta(Math.cos(a)*.036,Math.sin(a)*.036,h-.06,.009,.014,C.t,1);}
  if(R>=4)for(const z of [.2,.27,.5,.58])for(const s of [1,-1])o.ta(0,s*.0145,z,.006,.018,C.t,1);
  if(R>=6)cember(o,h+.01,r*2,.0036,C.t,1,.7);};

 TUR.athame=(o,C,R,y,e)=>{const W=.026+R*.0025,eg=t=>.012*Math.sin(t*PI*(R>=2?3.6:1))*(1-t*.5);kabza(o,-.085,.06,.0155,C,R>=2);topuz(o,-.085,.019,C,R);
  for(const s of [1,-1])o.bo(yay(9,t=>[s*(.012+(.062+R*.004)*t),0,.075+(y>.5?1:-1)*.03*t*t]),t=>.0095*(1-.6*t),6,t=>ca(C.k,.85+.5*t));
  o.le([[-.028,.065],[0,.055],[.028,.065],[.02,.092],[0,.105],[-.02,.092]],.02,.01,C.k,ca(C.k,1.4));
  agiz(o,.085,e*(1+R*.015),t=>W*(1.12-.35*t+(R>=2?.12*Math.sin(t*PI*5):0))*(t>.7?Math.pow((1-t)/.3,.8):1),.0095+R*.0006,eg,C,R,y);
  if(R>=1)for(const s of [1,-1])o.ta(0,s*.022,.078,.01,.012,C.t,R>=2);
  if(R>=4)for(const s of [1,-1])o.le([[s*W*.6,.11],[s*(W+.026),.15],[s*W*.7,.17]],.005,.005,C.k,ca(C.k,1.5));
  if(R>=6)for(const s of [1,-1])o.bo(yay(9,t=>[s*(W+.012)*Math.sin(t*PI*.9+.2),0,.13+t*.24]),t=>.0032*(1-t*.7),4,C.t,1);};
}
