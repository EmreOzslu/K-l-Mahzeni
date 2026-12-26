/* 760 · Yontu: düşman ve patron gövdeleri bestiyar portresinden yontulur.
   Eski hal (635): birbirine değmeyen küreler, düz renk, 6–54 parça. Burada gövde tek deri: eklemden eklemi süren uzuvlar, kat kat yırtık kumaş,
   gerçek yüz/kafatası/el, kürk, boynuz, zırh. Doku portrelerin kendi fırçasından (assets/tex/portre760.webp, 4×4 karo), gölge köşeye pişirilir.
   Bir düşman = tek SkinnedMesh (tek çizim). Kemikler rig'in kendi mafsalları: saldırı, yürüyüş ve isabet kodu değişmez.
   Tarifler: 761 (insansı), 762 (hayvan/yaratık), 763 (patronlar). Kapatma: SET.portre760=false ya da ?p760=0 (635 geri gelir). */
const YONTU760=(()=>{
 const kapali=/[?&]p760=0\b/.test(location.search),TAR=new Map(),GEO=new Map(),PI=Math.PI,S={n:0,ms:0,hata:0,err:null};
 const ac=()=>!kapali&&!(typeof SET!=='undefined'&&SET.portre760===false);
 const cl=(x,a,b)=>x<a?a:x>b?b:x,mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x);},ga=x=>Math.exp(-x*x);
 const rnd=s=>{let h=(s*7919+13)|0;return()=>{h=Math.imul(h^(h>>>15),0x2c1b3c6d);h=Math.imul(h^(h>>>12),0x297a2d39);h^=h>>>15;return(h>>>0)/4294967296;};};
 const hs=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7+7.3)*43758.5453;return x-Math.floor(x);};
 /* karolar */const K={bez:0,kat:1,kemik:2,et:3,kurk:4,kabuk:5,tas:6,demir:7,sirma:8,deri:9,pul:10,tul:11,lav:12,sac:13,damar:14,cul:15};
 const LC=new Map(),lin=h=>{let c=LC.get(h);if(!c){const f=x=>(x/=255,x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4));LC.set(h,c=[f(h>>16&255),f(h>>8&255),f(h&255)]);}return c;};
 const karis=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
 /* ---------- kurucu ---------- */
 class Yontu{
  constructor(J,q,tohum){this.J=J;this.q=q;this.R=rnd(tohum);this.p=[];this.u=[];this.c=[];this.g=[];this.si=[];this.sw=[];this.ix=[];this.B=[];this.bx=new Map();this.k('chest');this.m('bez',0x8a7f6c);this.gl=0;this.al=1;}
  bi(n){let i=this.bx.get(n);if(i==null){if(!this.J[n])throw Error('kemik yok '+n);i=this.B.length;this.B.push(n);this.bx.set(n,i);}return i;}
  /* etkin kemik ve orijin */k(n,w){this.bn=n;this.o=this.J[n];this.w=w||null;return this;}
  /* etkin malzeme: karo, renk, ikinci renk (uç/kenar), ışıma g>0, metal g<0 */m(t,a,b,g){this.t=K[t];this.a=lin(a);this.b=b==null?this.a:lin(b);this.gl=g||0;return this;}
  sey(v){this.al=v;return this;}
  /* köşe: yerel xyz, karo uv, ton (0 a … 1 b), koyuluk çarpanı, ağırlıklar */
  v(x,y,z,U,V,t=0,s=1,W){const o=this.o,i=this.p.length/3;this.p.push(x+o[0],y+o[1],z+o[2]);const T=this.t,e=.012;U=Math.abs(((U%2)+2)%2);U=U>1?2-U:U;V=Math.abs(((V%2)+2)%2);V=V>1?2-V:V;
   this.u.push(((T&3)+e+U*(1-2*e))/4,1-((T>>2)+e+(1-V)*(1-2*e))/4);const a=this.a,b=this.b,k=s/.46;this.c.push(mix(a[0],b[0],t)*k,mix(a[1],b[1],t)*k,mix(a[2],b[2],t)*k,this.al);this.g.push(this.gl);
   W=W||(this.w&&this.w(x,y,z));if(!W){this.si.push(this.bi(this.bn),0,0,0);this.sw.push(1,0,0,0);}else{let n=0,tp=0;for(let k=0;k<W.length&&n<4;k+=2)if(W[k+1]>.004){this.si.push(this.bi(W[k]));this.sw.push(W[k+1]);tp+=W[k+1];n++;}for(let k=0;k<n;k++)this.sw[this.sw.length-n+k]/=tp;for(;n<4;n++){this.si.push(0);this.sw.push(0);}}
   return i;}
  f(a,b,c){this.ix.push(a,b,c);}
  /* satır×sütun yüzey; F(u,t)->[x,y,z,ton,koyu]; kapali: u sarar */
  yuz(nu,nt,F,{sar=0,uk=1,vk=1,W,ters=0}={}){const R=[];for(let j=0;j<=nt;j++){const r=[];for(let i=0;i<=nu;i++){if(sar&&i===nu){/* uv dikişi yok: karo aynalı */r.push(r[0]);continue;}const q=F(i/nu,j/nt,i,j);r.push(this.v(q[0],q[1],q[2],i/nu*uk*(sar?2:1),j/nt*vk,q[3]||0,q[4]==null?1:q[4],W?W(q,i/nu,j/nt):q[5]));}R.push(r);}
   for(let j=0;j<nt;j++)for(let i=0;i<nu;i++){const a=R[j][i],b=R[j][i+1],c=R[j+1][i],d=R[j+1][i+1];if(ters){this.f(a,b,c);this.f(b,d,c);}else{this.f(a,c,b);this.f(b,c,d);}}return R;}
  /* noktalar boyunca boru. r: sayı | dizi | t=>r|[rx,rz]; o.bk: nokta başına ağırlık listesi */
  boru(P,r,o={}){const n=Math.max(3,Math.round((o.n||6)*(this.q<1?(o.n||6)>5?.7:.8:1))),sg=Math.max(1,Math.round((o.s||(P.length-1)*2)*(this.q<1?.55:1))),L=P.length-1;
   const at=t=>{const f=cl(t,0,1)*L,i=Math.min(L-1,Math.floor(f)),k=f-i,p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(L,i+2)],h=a=>.5*(2*p1[a]+(p2[a]-p0[a])*k+(2*p0[a]-5*p1[a]+4*p2[a]-p3[a])*k*k+(3*p1[a]-p0[a]-3*p2[a]+p3[a])*k*k*k);return[h(0),h(1),h(2)];};
   const rr=t=>{let a;if(typeof r==='function')a=r(t);else if(Array.isArray(r)){const f=t*(r.length-1),i=Math.min(r.length-2,Math.floor(f));const A=r[i],B=r[i+1]??A;a=r.length<2?A:Array.isArray(A)?[mix(A[0],B[0],f-i),mix(A[1],B[1],f-i)]:mix(A,B,f-i);}else a=r;return Array.isArray(a)?a:[a,a];};
   let N=null,pr=null;const rows=[],nz=o.puruz||0,sd=o.sd||this.R()*50;
   for(let j=0;j<=sg;j++){const t=j/sg,c=at(t),c2=at(Math.min(1,t+.02)),c1=at(Math.max(0,t-.02));let T=[c2[0]-c1[0],c2[1]-c1[1],c2[2]-c1[2]],l=Math.hypot(...T)||1;T=T.map(x=>x/l);
    if(!N){N=o.on||(Math.abs(T[2])<.9?[0,0,1]:[0,1,0]);}let d=N[0]*T[0]+N[1]*T[1]+N[2]*T[2];N=[N[0]-T[0]*d,N[1]-T[1]*d,N[2]-T[2]*d];l=Math.hypot(...N)||1;N=N.map(x=>x/l);const B=[T[1]*N[2]-T[2]*N[1],T[2]*N[0]-T[0]*N[2],T[0]*N[1]-T[1]*N[0]];
    const[rx,rz]=rr(t);let W=null;if(o.bk){const f=t*L,i=Math.min(L-1,Math.floor(f)),k=f-i,A=o.bk[i],C=o.bk[i+1];if(k<.001||A===C)W=A;else{const M=new Map();for(let q=0;q<A.length;q+=2)M.set(A[q],(M.get(A[q])||0)+A[q+1]*(1-k));for(let q=0;q<C.length;q+=2)M.set(C[q],(M.get(C[q])||0)+C[q+1]*k);W=[];for(const[a,b]of M)W.push(a,b);}}
    const row=[];for(let i=0;i<n;i++){const a=i/n*PI*2+(o.don||0)*t,ca=Math.cos(a),sa=Math.sin(a);let m=1;if(nz)m+=nz*(Math.sin(a*2+sd+t*9)*.5+Math.sin(a*3-t*17+sd*2)*.5);if(o.dilim)m*=1-o.dilim*(.5+.5*Math.cos(t*PI*2*(o.dn||8)));
     const x=B[0]*sa*rx*m+N[0]*ca*rz*m,y=B[1]*sa*rx*m+N[1]*ca*rz*m,z=B[2]*sa*rx*m+N[2]*ca*rz*m;row.push(this.v(c[0]+x,c[1]+y,c[2]+z,i/n*2*(o.uk||1),t*(o.vk||1),o.ton?o.ton(t,a):t*(o.tk==null?1:o.tk),o.koyu?o.koyu(t,a):1,W));}
    rows.push(row);pr=c;if(j){const A=rows[j-1];for(let i=0;i<n;i++){const k=(i+1)%n;this.f(A[i],A[k],row[i]);this.f(A[k],row[k],row[i]);}}
    if((j===0&&o.bas!==0&&rx>.004)||(j===sg&&o.uc!==0&&rx>.004)){const e=j?1:-1,h=(j?o.ucb:o.basb)??.35,k=this.v(c[0]+T[0]*rx*h*e,c[1]+T[1]*rx*h*e,c[2]+T[2]*rx*h*e,.5,t,o.ton?o.ton(t,0):t*(o.tk==null?1:o.tk),1,W);for(let i=0;i<n;i++){const q=(i+1)%n;j?this.f(row[i],row[q],k):this.f(row[q],row[i],k);}}}
   return this;}
  /* halkalardan gövde: [y,rx,rz,cz,cx]; w: y'ye göre ağırlık */
  govde(R,o={}){const n=Math.round((o.n||12)*(this.q<1?.7:1)),s=o.s||2,m=(R.length-1)*(this.q<1?1:s),h=(i,k,a)=>{const p=j=>(R[cl(j,0,R.length-1)][a]||0),p0=p(i-1),p1=p(i),p2=p(i+1),p3=p(i+2);return .5*(2*p1+(p2-p0)*k+(2*p0-5*p1+4*p2-p3)*k*k+(3*p1-p0-3*p2+p3)*k*k*k);};
   const nz=o.puruz||0,sd=this.R()*30,X=[];this.yuz(n,m,(u,t)=>{const f=t*(R.length-1),i=Math.min(R.length-2,Math.floor(f)),k=f-i,a=u*PI*2,y=h(i,k,0),rx=h(i,k,1),rz=h(i,k,2),c=Math.cos(a),sn=Math.sin(a);let q=1+nz*(Math.sin(a*3+sd+y*21)*.5+Math.sin(a*5-y*33+sd)*.5);let T=0,D=1;if(o.sekil){const e=o.sekil(a,y,t);q*=e[0];T=e[1]||0;D=e[2]==null?1:e[2];}
    return[h(i,k,4)+sn*rx*q,y,h(i,k,3)+c*rz*q,T||(o.ton?o.ton(t,a):0),D];},{sar:1,uk:o.uk||1,vk:o.vk||1,W:o.w?q=>o.w(q[1],q[0],q[2]):null,ters:R[0][0]<R[R.length-1][0]?1:0});return this;}
  top(x,y,z,sx,sy,sz,o={}){const n=Math.max(4,Math.round((o.n||8)*(this.q<1?.75:1))),m=Math.max(3,Math.round((o.m||5)*(this.q<1?.8:1))),sd=o.sd||this.R()*40,z0=o.puruz||0,rx=o.rx||0,ry=o.ry||0,rz=o.rz||0,E=dn(rx,ry,rz);
   this.yuz(n,m,(u,t)=>{const a=u*PI*2,b=(t-.5)*PI,c=Math.cos(b);let X=Math.sin(a)*c,Y=-Math.sin(b),Z=Math.cos(a)*c;const q=1+z0*(Math.sin(X*4.1+sd)*Math.sin(Y*3.7+sd*2)+Math.sin(Z*5.3+sd+Y*3)*.6);X*=sx*q;Y*=sy*q;Z*=sz*q;const d=E(X,Y,Z);return[x+d[0],y+d[1],z+d[2],o.ton==null?0:o.ton,o.koyu==null?1:o.koyu];},{sar:1});return this;}
  /* köşeli kutu: 6 yüz, kenarı açık tonlu */
  kutu(x,y,z,sx,sy,sz,o={}){const E=dn(o.rx||0,o.ry||0,o.rz||0),A=[[0,1,2,1],[0,1,2,-1],[2,1,0,1],[2,1,0,-1],[0,2,1,1],[0,2,1,-1]],S=[sx,sy,sz],n=o.n||2;for(const[a,b,c,e]of A){if(o.yok&&o.yok.includes(c+''+e))continue;this.yuz(n,n,(u,t)=>{const p=[0,0,0];p[a]=(u-.5)*2*S[a]*(c===1&&e>0?o.ust||1:1);p[b]=(t-.5)*2*S[b]*(c===1&&e>0?o.ust||1:1);p[c]=e*S[c];if(o.ust&&c!==1&&p[1]>0){p[0]*=o.ust;p[2]*=o.ust;}const d=E(...p),k=u<.01||u>.99||t<.01||t>.99;return[x+d[0],y+d[1],z+d[2],k?.55:.1,(c===1?(e>0?1.12:.5):.9)*(k?1.1:.9)];},{uk:o.uk||1,vk:o.vk||1});}return this;}
  /* taş: köşeli kaya (düz yüzlü) */
  kaya(x,y,z,sx,sy,sz,o={}){const g=this.q<1||o.az?KAYA0:KAYA1,E=dn(o.rx||0,o.ry||0,o.rz||0),sd=o.sd||this.R()*60,P=g.p.map(([a,b,c])=>{const q=1+(o.puruz==null?.2:o.puruz)*(Math.sin(a*3.1+sd)+Math.sin(b*4.3+sd*1.7)*.8+Math.sin(c*3.7-sd))*.5;const k=o.kut||0,e=v=>Math.sign(v)*Math.pow(Math.abs(v),1-k*.55);return E(e(a)*sx*q,e(b)*sy*q,e(c)*sz*q);});
   for(const[a,b,c]of g.f){const A=P[a],B=P[b],C=P[c],nx=(B[1]-A[1])*(C[2]-A[2])-(B[2]-A[2])*(C[1]-A[1]),ny=(B[2]-A[2])*(C[0]-A[0])-(B[0]-A[0])*(C[2]-A[2]),nz=(B[0]-A[0])*(C[1]-A[1])-(B[1]-A[1])*(C[0]-A[0]),l=Math.hypot(nx,ny,nz)||1,up=.78+.3*ny/l+.16*hs(a*7+b,sd),U=hs(a+b*3,sd),V=hs(c+a*5,sd);
    const i=[A,B,C].map((p,j)=>this.v(x+p[0],y+p[1],z+p[2],U+[0,.24,.11][j],V+[0,.04,.23][j],o.ton||0,up*(o.koyu||1)));this.f(i[0],i[1],i[2]);}return this;}
  /* YIRTIK KUMAŞ: açı a0..a1 (0 ön, PI arka), üst halka → etek; püsküller sivri, kıvrım çukuru koyu, ucu soluk
     o: y,len,r0:[x,z],r1:[x,z],kiv(kıvrım sayısı),der(derinlik),yir(yırtık 0..1),n sütun,s satır,oz,arka(etek geriye),bos(ön açıklık),W(t,a) */
  kumas(o){const q=this.q<1?.62:1,a0=o.a0??0,a1=o.a1??PI*2,tam=a1-a0>6.2,n=Math.max(6,Math.round((o.n||36)*q/3)*3),s=Math.max(3,Math.round((o.s||6)*(this.q<1?.8:1))),kv=o.kiv||9,de=o.der??.05,yi=o.yir??.3,sd=o.sd||this.R()*99,r0=o.r0,r1=o.r1,us=o.us||.8,cz=o.oz||0,cx=o.ox||0,ar=o.arka||0;
   const uz=[],kay=[];for(let i=0;i<=n;i++){const j=tam&&i===n?0:i,m=j%3,h=hs(j,sd),H=hs(Math.floor(j/3),sd+3);uz.push(m===0?1-yi*(h<.52?.10+.30*h:.40+.55*h):1-yi*.34*h-(H<.24?yi*.7:0)+(H>.84?yi*.25:0));kay.push((m===1?1:m===2?-1:0)*(.04+.28*hs(Math.floor(j/3),sd+5)));}
   const dal=(a,t)=>{const p=a*kv+sd+Math.sin(a*2.3+sd)*1.1+t*.7;const w=Math.sin(p);return 1-2*Math.pow(1-Math.abs(Math.sin(p*.5)),.75)*.9+w*.12;};
   const F=(u,t,i)=>{const T=Math.pow(t,.92)*uz[i],uc=sm(.72,1,t),a=a0+(a1-a0)*(u+kay[i]*uc*.95/n),w=dal(a,t),k=Math.pow(T,us),d=de*(.18+.82*Math.min(1,T*1.4))*w;const rx=mix(r0[0],r1[0],k)+d,rz=mix(r0[1],r1[1],k)+d;const c=Math.cos(a),x=cx+Math.sin(a)*rx,z=cz+c*rz-ar*T*T*(c<0?1:.35),y=o.y-o.len*T-(o.omuz||0)*(1-c*c)*0+(o.dus?-o.dus(a)*(1-T):0)+Math.sin(a*5+sd)*.012*t;
     const kn=sm(.55,1,t);return[x,y,z,cl(kn*(.55+.45*hs(i,sd+9))+(w>.6?.22:0),0,1),(.50+.52*sm(-.9,.75,w))*(1-.18*(1-t))+kn*.16];};
   this.yuz(n,s,F,{uk:o.uk||2.5,vk:o.vk||1.4,sar:tam?1:0,W:o.W?(e,u,t)=>o.W(t,a0+(a1-a0)*u,e):null});return this;}
  /* asılı şerit/püskül: a noktasından aşağı; ince, burulan */
  serit(x,y,z,len,w,o={}){const s=Math.max(2,Math.round((o.s||4)*(this.q<1?.7:1))),sd=o.sd||this.R()*60,yx=Math.cos(o.yon||0),yz=-Math.sin(o.yon||0),dx=o.dx||0,dz=o.dz||0;
   this.yuz(o.kat||1,s,(u,t)=>{const e=(u-.5)*2*w*(1-Math.pow(t,o.siv||2.4)*.94),b=Math.sin(t*5+sd)*.05*len*t*(o.oyn??1);return[x+e*yx+dx*t+b*yx,y-len*t+(o.kalk?o.kalk*Math.sin(t*PI)*len:0),z+e*yz+dz*t*t+b*.6*yz,sm(.3,1,t),(.72+.35*hs(sd,Math.round(t*7)))*(u===.5?.8:1)];},{uk:.5,vk:1,W:o.W?(e,u,t)=>o.W(t):null});return this;}
  /* saç/kürk teli: kavisli, uca incelen iki yüzlü şerit. d: yön, dus: yerçekimi */
  tel(p,d,len,w,o={}){const s=this.q<1?2:o.s||3,g=o.dus??.6,sd=o.sd||this.R()*30,l=Math.hypot(...d)||1,D=[d[0]/l,d[1]/l,d[2]/l];let X=[D[2],0,-D[0]];const xl=Math.hypot(...X);X=xl<.05?[1,0,0]:X.map(v=>v/xl);const r=[];
   for(let j=0;j<=s;j++){const t=j/s,q=len*t,b=Math.sin(t*4+sd)*.12*len*t,c=[p[0]+D[0]*q*(1-.35*t*g)+X[0]*b,p[1]+D[1]*q*(1-.35*t*g)-g*len*t*t*.75,p[2]+D[2]*q*(1-.35*t*g)+X[2]*b],e=w*(j===s?.05:1-t*t*.6),W=o.W?o.W(t):null,k=(.55+.6*t)*(.85+.3*hs(sd,3));
    r.push([this.v(c[0]-X[0]*e,c[1]-X[1]*e,c[2]-X[2]*e,hs(sd),t*.8,t*(o.uc??.8),k,W),this.v(c[0]+X[0]*e,c[1]+X[1]*e+w*.25,c[2]+X[2]*e,hs(sd)+.16,t*.8,t*(o.uc??.8),k*1.1,W)]);
    if(j){const a=r[j-1],b2=r[j];this.f(a[0],b2[0],a[1]);this.f(a[1],b2[0],b2[1]);}}return this;}
  /* boynuz: halkalı */
  boynuz(P,r,o={}){return this.boru(P,t=>r*Math.pow(1-t,o.us||.75)+.002,Object.assign({n:6,s:(P.length-1)*4,dilim:o.hal??.12,dn:o.dn||9,uc:0,koyu:t=>.62+.5*t},o));}
  /* zırh lamesi: elipsoit dilimi, kalkık kenar */
  plaka(x,y,z,sx,sy,sz,o={}){const E=dn(o.rx||0,o.ry||0,o.rz||0),a=o.ac||1.15,b0=o.b0??-.1,b1=o.b1??1.25,n=this.q<1?4:o.n||7,m=this.q<1?2:o.m||3,sd=this.R()*40,yir=o.yir??.12;
   const G=(e,h)=>(u,t,i)=>{const A=(u-.5)*2*a,B=mix(b1,b0-(yir*(i%2?1:.1)*hs(i,sd)),t),c=Math.cos(B),k=1+(t>.99?.09:0)+h;const d=E(Math.sin(A)*c*sx*k,Math.sin(B)*sy*k,Math.cos(A)*c*sz*k);return[x+d[0],y+d[1],z+d[2],t>.8||u<.01||u>.99?1:.12*hs(i,sd),t>.8?1.2:.62+.32*(1-t)];};
   this.yuz(n,m,G(0,0),{uk:.8,vk:.8});if(o.per){const g=this.gl;for(let i=0;i<o.per;i++){const u=(i+.5)/o.per,q=G(0,.03)(u,.78,1);this.top(q[0],q[1],q[2],.012*(o.pb||1),.012*(o.pb||1),.012*(o.pb||1),{n:5,m:3,ton:1,koyu:1.25});}this.gl=g;}return this;}
  halka(x,y,z,r,k,o={}){const E=dn(o.rx||0,o.ry||0,o.rz||0),n=this.q<1?8:o.n||12,P=[];for(let i=0;i<=n;i++){const a=i/n*PI*2*(o.yay||1);const d=E(Math.sin(a)*r,Math.cos(a)*r*(o.ov||1),0);P.push([x+d[0],y+d[1],z+d[2]]);}return this.boru(P,k,{n:o.k||5,s:n,bas:0,uc:0,tk:0,koyu:o.koyu?()=>o.koyu:null});}
  zincir(P,r,o={}){const L=P.length-1,n=o.n||Math.round(L*3);for(let i=0;i<n;i++){const f=i/(n-1)*L,j=Math.min(L-1,Math.floor(f)),k=f-j,A=P[j],B=P[j+1];this.halka(mix(A[0],B[0],k),mix(A[1],B[1],k),mix(A[2],B[2],k),r,r*.3,{ov:1.5,n:7,k:4,ry:i%2?PI/2:.2,rz:o.rz||0});}return this;}
  ip(P,r,o={}){return this.boru(P,r,Object.assign({n:5,s:(P.length-1)*5,dilim:.32,dn:(P.length-1)*3.2,tk:0},o));}
  /* pençeli el: bilekten aşağı. sd yön (-1 sol), kiv kıvrım, uz parmak boyu, tut: silah kavrar */
  el(sd,o={}){const r=o.r||.045,L=o.uz||.13,kv=o.kiv??.35,ka=o.ka||.013,p=o.p||4,y0=o.y||0;const an=this.gl;
   this.boru([[0,y0+.03,0],[0,y0-.03,.006],[0,y0-.075,.012]],t=>[mix(r*.62,r*1.05,sm(0,.8,t)),mix(r*.6,r*.5,t)],{n:6,s:3,tk:.3,koyu:t=>.8+.2*t});
   for(let i=0;i<p;i++){const e=(i-(p-1)/2)/(p/2),x=e*r*.95,l=L*(1-.16*Math.abs(e+.1*sd)),k=o.tut?2.4:kv;const P=[[x,y0-.07,.012]];let a=o.tut?.5:.15*kv,yy=y0-.07,zz=.012;for(let j=0;j<3;j++){const q=l*[.42,.34,.3][j];a+=k*[.35,.55,.5][j];yy-=Math.cos(a)*q;zz+=Math.sin(a)*q;P.push([x*(1+.22*(j+1)*(o.tut?0:.8)),yy,zz]);}
    this.boru(P,t=>ka*(1.05-.35*t+(Math.abs(t-.36)<.06||Math.abs(t-.68)<.06?.22:0))*(t>.93&&o.tirnak?.35:1),{n:this.q<1?3:5,s:6,tk:1,koyu:t=>.72+.4*t,ucb:o.tirnak?2.6:.5});}
   this.boru([[-sd*r*.7,y0-.02,.012],[-sd*r*1.25,y0-.055,.035],[-sd*r*(o.tut?.6:1.2),y0-.095,.06]],[ka*1.2,ka*1.1,ka*.6],{n:5,s:4,tk:1});this.gl=an;return this;}
  /* BAŞ. tip: 'kurukafa' | 'insan' | 'kadin'. o: ag ağız açıklığı, zayif, goz ışıma rengi, ek ölçek, kaldir (başı geriye) */
  bas(o={}){const ku=o.tip==='kurukafa',ka=o.tip==='kadin',s=o.ol||1,ag=o.ag??(ku?.5:.2),za=o.zayif??.6,rx=-(o.kaldir||0),E=dn(rx,o.don||0,o.yat||0),oy=o.y||0,oz=o.z||0,cu=o.cukur||0x120c0a,A=this.a,Bc=this.b,cuk=lin(cu);
   const n=this.q<1?16:o.n||26,m=this.q<1?14:o.m||20;
   const G=(X,Y,Z)=>{const d=E(X*s,Y*s,Z*s);return[d[0],d[1]+oy,d[2]+oz];};
   this.yuz(n,m,(u,t)=>{const a=(u-.5)*PI*2-.62*Math.sin((u-.5)*PI*2),b=(t-.5)*PI-.24*Math.sin((t-.5)*PI*2),cs=Math.cos(b),h=-Math.sin(b);let x=Math.sin(a)*cs*.108,y=h*.15+.03,z=Math.cos(a)*cs*.125;const on=Math.pow(Math.max(0,Math.cos(a)),1.5)*Math.min(1,cs*1.6);
     /* çene daralır, elmacık çıkar, şakak çöker */const al=sm(.02,-.13,y);x*=1-(ka?.34:.36)*al+.05*ga((y-.0)/.04);z+=.012*al*on;x*=1-.10*ga((y-.055)/.03)*(ku||za>.4?1:.4)*Math.abs(Math.sin(a));
     const ax=Math.abs(x),gz=ga((ax-.038)/.02)*ga((y-.028)/(ku?.022:.014)),bu=ku?ga(x/.012)*ga((y+.012)/.02):0,br=ga((ax-.04)/.03)*ga((y-.058)/.012),el=ga((ax-.058)/.02)*ga((y+.004)/.018),ya=ga((ax-.05)/.016)*ga((y+.05)/.03)*(ku?1.3:za),bn=ku?0:ga(x/.012)*(ga((y-.012)/.03)*.6+ga((y+.008)/.012)),az=ga(x/(ku?.034:.026))*ga((y+.062)/(.008+.026*ag)),dd=ku?0:ga(x/.028)*(ga((y+.042)/.009)+ga((y+.083-.0)/.01));
     z+=on*(br*.014+el*.014-gz*(ku?.036:.019)-bu*.022-ya*.017+bn*.030-az*(.012+.030*ag)+dd*.006+ga(x/.026)*ga((y+.108)/.016)*.012);
     const D=1-cl(on*(gz*(ku?1:.72)+bu*.95+az*(.35+.7*ag)+ya*.38),0,.93),q=G(x,y,z);return[q[0],q[1],q[2],cl(br*.6+el*.7+bn*.6+(h>.4&&!o.sacli?.3:0),0,1),D*(.86+.2*h)*(o.sacli&&(h>.42||cs*Math.cos(a)<-.1)?.5:1)];},{sar:1,uk:.45,vk:.5});
   /* dişler */if(ku||ag>.45){const a=this.a,b=this.b;this.a=lin(o.dis||0xc9bd9c);this.b=this.a;const k=ku?7:5;for(let r=0;r<2;r++)for(let i=0;i<k;i++){const x=(i-(k-1)/2)*.0095,q=G(x,r?-.062-.024*ag-.004:-.046,.104-Math.abs(x)*.42),w=E(0,(r?1:-1)*.012*s,.002);this.boru([q,[q[0]+w[0],q[1]+w[1],q[2]+w[2]]],[.0045*s,.0025*s],{n:4,s:1});}this.a=a;this.b=b;}
   /* gözler */for(const e of[-1,1]){const q=G(e*.038,.027,ku?.074:.090);if(o.goz!=null){const a=this.a,b=this.b,g=this.gl;this.a=this.b=lin(o.goz);this.gl=o.gg??3.2;this.top(q[0],q[1],q[2],(o.gb||.0115)*s,(o.gb||.0115)*s*.85,.008*s,{n:6,m:4});this.a=a;this.b=b;this.gl=g;}}
   this.G=G;this.Eb=E;if(!ku&&!ka)for(const e of[-1,1]){const q=G(e*.105,.012,-.008);this.top(q[0],q[1],q[2],.012*s,.030*s,.02*s,{n:5,m:4,koyu:.8});}
   return this;}
  /* saç perdesi: kafatasının çevresinden n tel; uz boy; bos: yüz açıklığı (rad) */
  sac(n,uz,o={}){const s=o.ol||1,q=Math.round(n*(this.q<1?.55:1));if(!o.kel){const G=this.G||((x,y,z)=>[x*s,y*s,z*s]),bo=o.bos||.5;this.yuz(12,4,(u,t)=>{const a=u*PI*2,f=sm(bo+.35,bo-.1,Math.min(a,PI*2-a)),b=1.57-t*mix(1.75,.72,f),c=Math.cos(b),w=1.05+.03*Math.sin(a*9+t*5);const q=G(Math.sin(a)*c*.112*w,.032+Math.sin(b)*.152*w,Math.cos(a)*c*.128*w);return[q[0],q[1],q[2],.25+.3*hs(u*12|0,3),.62+.35*Math.abs(Math.sin(a*6+t*2))];},{sar:1,uk:2,vk:1.2});}for(let i=0;i<q;i++){const a=(o.bos||.5)+(PI*2-2*(o.bos||.5))*((i+.5)/q)+(this.R()-.5)*.2,h=this.R(),y=.075+.09*h*(o.tepe??1),c=Math.sqrt(Math.max(0,1-Math.pow((y-.03)/.158,2))),p=(this.G||((x,y,z)=>[x*s,y*s,z*s]))(Math.sin(a)*.112*c,y,Math.cos(a)*.128*c),sv=o.sav||0;
     this.tel(p,[Math.sin(a)*.8+(o.ruz||0),.25+h*.3,Math.cos(a)*.8+(o.ruzz||0)],uz*(.6+.6*this.R()),(o.w||.014)*(.7+.6*this.R()),{dus:o.dus??1.25,s:o.s||4,W:o.W});}return this;}
  sakal(n,uz,o={}){const q=Math.round(n*(this.q<1?.55:1));for(let i=0;i<q;i++){const e=(i/(q-1)-.5)*2,x=e*.062,y=-.045-.05*(1-e*e)*this.R(),p=this.G(x,y,.088*(1-.55*e*e));this.tel(p,[e*.35,-.7,.55],uz*(.55+.5*this.R())*(1-.4*e*e),(o.w||.013),{dus:.5,s:o.s||4,W:o.W});}return this;}
  /* kukuleta: önü açık, tepesi sivri, kenarı kalın */
  kukuleta(o={}){const s=o.ol||1,ac=(o.ac??.62)*1.32,si=o.siv??.05,E=dn(-(o.kaldir||0),0,0),dy=o.y||0,one=o.one??.03,n=this.q<1?12:18,m=this.q<1?6:9;const G=ic=>(u,t)=>{const a=ac*(1-.25*t)+(PI*2-2*ac*(1-.25*t))*u,b=mix(1.52,-.95,t),c=Math.cos(b),k=(ic?.9:1)*s,on=Math.max(0,Math.cos(a)),kn=ga((u<.5?u:1-u)/.07);let y=Math.sin(b)*.2+.035+si*Math.pow(Math.max(0,Math.sin(b)),6);const x=Math.sin(a)*c*(.158+.03*sm(.6,1,t)),z=Math.cos(a)*c*.168-.012-(t<.2?0:.02*sm(.2,1,t))+one*kn*Math.max(0,1-Math.abs(t-.38)*1.7)+on*.02;const w=Math.sin(a*7+t*4),q=E(x*k,y*k,z*k);return[q[0],q[1]+dy,q[2],kn*.9+(w>.7?.2:0),ic?.22:(.62+.36*sm(-1,.8,w)+kn*.25)];};
   this.yuz(n,m,G(0),{uk:1.6,vk:1});this.yuz(n,m,G(1),{uk:1,vk:1});if(o.karanlik){const a=this.a,b=this.b;this.a=this.b=lin(0x060405);const q=E(0,.01*s,.05*s);this.top(q[0],q[1]+dy,q[2],.105*s,.135*s,.062*s,{n:10,m:7});this.a=a;this.b=b;}return this;}
  bitir(o={}){const n=this.p.length/3,G=new THREE.BufferGeometry(),P=new Float32Array(this.p);G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setIndex(n>65535?new THREE.Uint32BufferAttribute(this.ix,1):new THREE.Uint16BufferAttribute(this.ix,1));G.computeVertexNormals();const N=G.attributes.normal.array;
   /* köşe kapanması: kaba hacim ızgarası; çukur koyu, sırt ve üst yüz açık */
   let a=[9,9,9],b=[-9,-9,-9];for(let i=0;i<n*3;i++){const k=i%3;if(P[i]<a[k])a[k]=P[i];if(P[i]>b[k])b[k]=P[i];}const h=Math.max(b[0]-a[0],b[1]-a[1],b[2]-a[2],.5)/26,X=Math.ceil((b[0]-a[0])/h)+5,Y=Math.ceil((b[1]-a[1])/h)+5,Zz=Math.ceil((b[2]-a[2])/h)+5,V=new Float32Array(X*Y*Zz),ix=this.ix,id=(x,y,z)=>{const i=((x-a[0])/h+2)|0,j=((y-a[1])/h+2)|0,k=((z-a[2])/h+2)|0;return i<0||j<0||k<0||i>=X||j>=Y||k>=Zz?-1:(k*Y+j)*X+i;};
   for(let t=0;t<ix.length;t+=3){const A=ix[t]*3,B=ix[t+1]*3,C=ix[t+2]*3,x=(P[A]+P[B]+P[C])/3,y=(P[A+1]+P[B+1]+P[C+1])/3,z=(P[A+2]+P[B+2]+P[C+2])/3,i=id(x,y,z);const ar=Math.hypot((P[B]-P[A])*(P[C+1]-P[A+1])-(P[B+1]-P[A+1])*(P[C]-P[A]),(P[B+1]-P[A+1])*(P[C+2]-P[A+2])-(P[B+2]-P[A+2])*(P[C+1]-P[A+1]),(P[B+2]-P[A+2])*(P[C]-P[A])-(P[B]-P[A])*(P[C+2]-P[A+2]));if(i>=0)V[i]=Math.min(1,V[i]+ar/(h*h)*.9);}
   const at=(x,y,z)=>{const i=id(x,y,z);return i<0?0:V[i];},H=b[1]-Math.min(a[1],0),C=this.c;
   for(let i=0;i<n;i++){if(this.g[i]>0)continue;const x=P[i*3],y=P[i*3+1],z=P[i*3+2],nx=N[i*3],ny=N[i*3+1],nz=N[i*3+2];let o1=0;for(const d of[1.6,2.8,4.4])o1+=(at(x+nx*h*d,y+ny*h*d+h*.5*d*.4,z+nz*h*d)+at(x+nx*h*d,y+ny*h*d+h*d*.9,z+nz*h*d))*(d<2?.17:.12);
    const k=cl(1.14-o1*1.05,.34,1.14)*(.86+.2*ny)*mix(o.ayak??.55,1,sm(0,.42,y/H));C[i*4]*=k;C[i*4+1]*=k;C[i*4+2]*=k*.985;}
   G.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));G.setAttribute('color',new THREE.Float32BufferAttribute(C,4));G.setAttribute('aG',new THREE.Float32BufferAttribute(this.g,1));G.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(this.si,4));G.setAttribute('skinWeight',new THREE.Float32BufferAttribute(this.sw,4));
   G.computeBoundingSphere();const s=G.boundingSphere;s.radius=s.radius*1.35+.35;G.computeBoundingBox();G.dispose=function(){};return{G,B:this.B.slice(),tri:ix.length/3};}
 }
 function dn(x,y,z){const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);return(X,Y,Z)=>{let t=X*e-Y*f;Y=X*f+Y*e;X=t;t=Y*a-Z*b;Z=Y*b+Z*a;Y=t;t=X*c+Z*d;Z=-X*d+Z*c;return[t,Y,Z];};}
 const ico=d=>{const g=new THREE.IcosahedronGeometry(1,d),A=g.attributes.position,m=new Map(),p=[],f=[];for(let i=0;i<A.count;i++){const v=[A.getX(i),A.getY(i),A.getZ(i)],k=v.map(x=>x.toFixed(3)).join();if(!m.has(k)){m.set(k,p.length);p.push(v);}if(i%3===0)f.push([]);f[f.length-1].push(m.get(k));}return{p,f};};
 const KAYA0=ico(0),KAYA1=ico(1);
 /* ---------- malzeme: tek program; aG>0 ışıma, aG<0 metal ---------- */
 let DOKU=null;function doku(){if(DOKU)return DOKU;const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle='#b6b6b6';x.fillRect(0,0,4,4);DOKU=new THREE.Texture(c);DOKU.encoding=THREE.sRGBEncoding;DOKU.anisotropy=2;DOKU.needsUpdate=true;
  const im=new Image();im.onload=()=>{/* r147/WebGL2 immutable storage: retire the 4px placeholder before replacing its dimensions. Keep the shared Texture identity for every material. */if(DOKU.image.width!==im.naturalWidth||DOKU.image.height!==im.naturalHeight)DOKU.dispose();DOKU.image=im;DOKU.needsUpdate=true;};im.src='assets/tex/portre760.webp';return DOKU;}
 /* ton: x ışık tavanı, y koyu bölge eğrisi, z doygunluk, w ışıma gücü. Portreler koyu ve karşıtlıklı; sis ve renk derecesi soldurur, burada geri alınır */
 const U760={value:new THREE.Vector4(.225,1.15,1.12,3)};
 const K0={value:new THREE.Vector4(0,0,0,0)},O0={value:new THREE.Vector3(0,1,1)},D0={value:0};/* uD85 (1090): dokunun fırça lekesi ne kadar yumuşasın; düşmanda 0 *//* 1079: patronun kendi kenar ışığı (rgb, güç); öbür gövdelerde sıfır, program aynı */
 function kanca760(s){s.uniforms.uT760=U760;s.uniforms.uK79=this&&this.k79||K0;s.uniforms.uO79=this&&this.o79||O0;s.uniforms.uD85=this&&this.d85||D0;s.vertexShader='attribute float aG;varying float vG760;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvG760=aG;');
  s.fragmentShader='uniform vec4 uT760,uK79;uniform vec3 uO79;uniform float uD85;varying float vG760;\n'+s.fragmentShader.replace('#include <map_fragment>',THREE.ShaderChunk.map_fragment.replace('diffuseColor *= sampledDiffuseColor;','sampledDiffuseColor.rgb=mix(sampledDiffuseColor.rgb,vec3(.40),uD85);diffuseColor *= sampledDiffuseColor;')).replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nfloat m760=clamp(-vG760,0.,1.);metalnessFactor=m760*.62;roughnessFactor=mix(roughnessFactor,.40,m760);').replace('#include <output_fragment>','{float L7=dot(outgoingLight,vec3(.3,.59,.11));if(dot(emissive,vec3(1.))<.05){float K7=L7<uT760.x?uT760.x*pow(max(L7,1e-4)/uT760.x,uT760.y):uT760.x+(L7-uT760.x)*.32;outgoingLight=max(vec3(0.),mix(vec3(L7),outgoingLight,uT760.z))*(K7/max(L7,1e-4));}else{vec3 E7=totalEmissiveRadiance;outgoingLight=(outgoingLight-E7)*1.5+E7/(1.+1.4*max(E7.r,max(E7.g,E7.b)));}if(vG760>.05)outgoingLight=max(outgoingLight,diffuseColor.rgb*uT760.w*min(1.15,.45+.28*vG760));}\n#include <output_fragment>');if(typeof kanca1149==='function')kanca1149(s,this);if(typeof SAHNE1150!=='undefined'&&SAHNE1150.AK)SAHNE1150.kanca(s,this);/* yara, yanık, kırağı: 1149 */}
 const ANA={};function malzeme(tul){const k=tul?1:0;if(!ANA[k]){const m=ANA[k]=new THREE.MeshStandardMaterial({color:0xffffff,map:doku(),vertexColors:true,roughness:.9,metalness:0,side:THREE.DoubleSide,transparent:!!tul,opacity:1,depthWrite:true,alphaTest:tul?.04:0});m.onBeforeCompile=kanca760;m.customProgramCacheKey=()=>'yontu760';}
  const m=ANA[k].clone();m.onBeforeCompile=kanca760;m.customProgramCacheKey=()=>'yontu760';m.emissiveIntensity=.24;m.clone=kopya760;return m;}
 /* başka modüller (lord, goblin, uyum) malzemeyi kopyalar: kanca kopyaya da geçsin */
 function kopya760(){const c=THREE.Material.prototype.clone.call(this);c.onBeforeCompile=kanca760;c.customProgramCacheKey=()=>'yontu760';c.clone=kopya760;if(this.k79){c.k79=this.k79;c.o79=this.o79;}if(this.d85)c.d85=this.d85;if(this.onBeforeCompile&&this.onBeforeCompile.kr628&&typeof kenar628==='function')kenar628(c);return c;}
 /* kopan uzuv: 393 ve 604 parçanın altındaki görünür ağları koparır. Her uzuv için görünmez katmanda (31) duran, aynı geometriden süzülmüş vekil ağ */
 const PAR={armL:['armL','elbL','handL'],armR:['armR','elbR','handR'],head:['head']};
 function vekil(K){const o={},G=K.G,ix=G.index.array,si=G.attributes.skinIndex.array,sw=G.attributes.skinWeight.array,P=G.attributes.position.array;for(const n in PAR){const S0=new Set(PAR[n].map(b=>K.B.indexOf(b)).filter(i=>i>=0)),m=new Map(),I=[],ve=[];const ic=v=>{let t=0;for(let k=0;k<4;k++)if(S0.has(si[v*4+k]))t+=sw[v*4+k];return t>.5;};for(let t=0;t<ix.length;t+=3){if(!ic(ix[t])||!ic(ix[t+1])||!ic(ix[t+2]))continue;for(let k=0;k<3;k++){const v=ix[t+k];if(!m.has(v)){m.set(v,ve.length);ve.push(v);}I.push(m.get(v));}}
   if(I.length<30)continue;const g=new THREE.BufferGeometry(),j=K.J[n];for(const[a,w]of[['position',3],['normal',3],['uv',2],['color',4],['aG',1]]){const A=G.attributes[a].array,B=new A.constructor(ve.length*w);for(let i=0;i<ve.length;i++)for(let c=0;c<w;c++)B[i*w+c]=A[ve[i]*w+c]-(a==='position'?j[c]:0);g.setAttribute(a,new THREE.BufferAttribute(B,w));}g.setIndex(I);g.dispose=function(){};o[n]=g;}return o;}
 /* ---------- takma ---------- */
 const V0=new THREE.Matrix4();
 /* örgü kademesi: oyun kamerasında düşman 40-60 piksel; sık örgü yalnız yüksek kalitede ve iri patronda */
 const KADEME=(e,t)=>S.q!=null?S.q:typeof HIGH!=='undefined'&&HIGH&&!(typeof MOBILE!=='undefined'&&MOBILE)?1:(e.boss||e.k557)&&!(typeof LOW!=='undefined'&&LOW)?1:0;
 /* tohumlu bölge üretimi bozulmasın: üç.js kimlikleri ve yontu ayrı rastgele akıştan yer (635 ile aynı kural) */
 function tak(e,t){const R0=Math.random;let h=0x6d2b79f5;for(let i=0;i<t.length;i++)h=Math.imul(h^t.charCodeAt(i),1664525);Math.random=()=>(h=(Math.imul(h,1664525)+1013904223)>>>0)/4294967296;try{return tak0(e,t);}finally{Math.random=R0;}}
 function tak0(e,t){const r=e&&e.rig,T=TAR.get(t);if(!T||!ac()||!r||!r.body||r.p760===t||r.gm||e.ally||e.dummy||e.pvp!=null||e.dead)return false;const t0=performance.now();
  const eski=[];let sm=null;try{
   const oldSk=r.y760?.skeleton;for(const k of['y760','yo760'])if(r[k]){if(r[k].parent)r[k].parent.remove(r[k]);r[k]=null;}if(oldSk?.boneTexture)freeSk12(new Set([oldSk]),[r.root]);r.mats=(r.mats||[]).filter(m=>!r.m760||m!==r.m760);
   if(T.isk==='dort'&&!r.q12&&r.kind==='beast'&&typeof apply12==='function'){apply12(r,{t:null,antlers:false,tusks:false,long:false,mane:null,hi:false});if(r.q12)r.e12=e;}/* 545 ayna yavrusunu ham iskeletle kurar */
   if(r.sk17&&typeof unsk17==='function')unsk17(r);const q=KADEME(e,t),B=T.iskelet(r,T);
   const key=t+'|'+q;let K=GEO.get(key);if(!K){const J={};for(const n in B.J)J[n]=B.J[n];const Y=new Yontu(J,q,T.no*31+7);T.yap(Y,T.id.startsWith('v_'));K=Y.bitir(T);K.J=J;K.dn=B.dn||{};if(T.isk!=='dort'&&!T.tul&&!T.vekilsiz)K.V=vekil(K);GEO.set(key,K);S.uret=(S.uret||0)+performance.now()-t0;}
   if(K.kem){/* 1135: ağ dosyadan, mafsal yerleri ve çerçeveleri iskeletten */K.J=B.J;K.dn=B.dn;}
   r.body.traverse(o=>{if(o.isMesh&&o.material!==blobMat){eski.push([o,o.visible]);}});for(const[o]of eski)o.visible=false;
   const M=T.mal?T.mal():malzeme(T.tul);if(T.kenar){M.k79={value:T.kenar.value.clone()};M.o79=T.oz||O0;}if(T.yumusak)M.d85={value:T.yumusak};sm=new THREE.SkinnedMesh(K.G,M);const bones=K.B.map(n=>B.N[n]),inv=K.B.map(n=>{const j=K.J[n],d=K.dn[n];V0.makeTranslation(j[0],j[1],j[2]);if(d)V0.multiply(d);return V0.clone().invert();});
   sm.userData.p760=1;sm.userData.ol=1;sm.name='yontu760';sm.castShadow=!!(typeof HIGH!=='undefined'&&HIGH)&&!T.tul;sm.receiveShadow=false;if(T.tul)sm.renderOrder=2;
   if(K.V&&!e.boss)for(const n in K.V){const v=new THREE.Mesh(K.V[n],M);v.layers.set(31);v.userData.noOl=1;v.name='vekil760';v.frustumCulled=false;v.castShadow=false;B.N[n].add(v);eski.push([v,false]);}
   r.root.add(sm);r.root.updateMatrixWorld(true);sm.bind(new THREE.Skeleton(bones,inv),V1);sm.updateMatrixWorld(true);
   r.mats=(r.mats||[]).filter(m=>m&&!m.p635);r.mats.push(M);r.m760=M;/* kenar ışığı doğuşta: sonradan eklenince gövde ikinci kez derleniyor, düşman birkaç kare başka görünüyordu */if(typeof kenar628==='function')kenar628(M);if(typeof G671!=='undefined')G671.seen.set(M,'760');r.p760=t;r.bestiary635=t;r.y760=sm;r.B760=B;r.T760=T;r.p674=9;if(r.kind==='skel')e.gmTry=1;if(r.ol!=null){const c=r.ol;r.ol=null;try{outline(r,c,.07);}catch(x){}}
   /* eski gövdenin gizli ağları ağaçtan çıkar: matris güncellemesi boşa dönmesin */for(const[o]of eski)if(o.parent&&!o.children.length&&o.name!=='vekil760')o.parent.remove(o);
   S.n++;S.ms+=performance.now()-t0;return true;
  }catch(x){S.hata++;S.err=t+' '+(x.stack||x);console.warn('760',t,x);if(sm&&sm.parent)sm.parent.remove(sm);for(const[o,v]of eski)o.visible=v;return false;}}
 const V1=new THREE.Matrix4();
 /* ---------- insansı iskelet: mafsal yerlerini tarif belirler ---------- */
 function insan(r,T){const s=Object.assign({hy:.9,ox:.2,oy:.54,oz:0,ua:.29,fa:.27,hx:0,hd:.74,hz:.02,lx:.1,th:.43},T.sk||{}),N={},J={},grp=(p,ad)=>{let g=r[ad];if(!g){g=new THREE.Group();p.add(g);r[ad]=g;}return g;};
  r.base.hipY=s.hy;r.hips.position.y=s.hy;if(s.chX!=null)r.base.chX=s.chX;r.chest.position.set(0,0,0);r.head.position.set(s.hx,s.hd,s.hz);r.head.scale.setScalar(1);if(r.pose==='hunch')r.pose=null;
  N.body=r.body;J.body=[0,0,0];N.hips=r.hips;J.hips=[0,s.hy,0];N.chest=r.chest;J.chest=[0,s.hy,0];N.head=r.head;J.head=[s.hx,s.hy+s.hd,s.hz];
  for(const[k,e]of[['L',-1],['R',1]]){const a=r['arm'+k];a.position.set(e*s.ox,s.oy,s.oz);const d=grp(a,'elbow'+k);if(d.parent!==a)a.add(d);d.position.set(0,-s.ua,0);const h=r['hand'+k];if(h.parent!==d)d.add(h);h.position.set(0,-s.fa,0);h.rotation.set(0,0,0);
   N['arm'+k]=a;J['arm'+k]=[e*s.ox,s.hy+s.oy,s.oz];N['elb'+k]=d;J['elb'+k]=[e*s.ox,s.hy+s.oy-s.ua,s.oz];N['hand'+k]=h;J['hand'+k]=[e*s.ox,s.hy+s.oy-s.ua-s.fa,s.oz];
   let l=r['leg'+k],yeni=0;if(!l){l=new THREE.Group();r.hips.add(l);(r.bac760||(r.bac760={}))[k]=l;yeni=1;}l.position.set(e*s.lx,0,0);const kn=r['knee'+k]&&r['knee'+k].parent===l?r['knee'+k]:(()=>{const g=new THREE.Group();l.add(g);if(!yeni)r['knee'+k]=g;return g;})();kn.position.set(0,-s.th,0);
   N['leg'+k]=l;J['leg'+k]=[e*s.lx,s.hy,0];N['kne'+k]=kn;J['kne'+k]=[e*s.lx,s.hy-s.th,0];}
  /* kumaş ve ek kemikler */const ek=(ad,par,x,y,z)=>{const g=new THREE.Group(),p=J[par];g.position.set(x,y,z);N[par].add(g);N[ad]=g;J[ad]=[p[0]+x,p[1]+y,p[2]+z];return g;};
  ek('pel1','chest',0,s.oy,-.06);ek('pel2','pel1',0,-.5,-.08);ek('etek','hips',0,0,0);for(const a of(T.ek||[]).concat(T.iskeletEk||[]))ek(...a);
  return{N,J,s};}
 /* köpekgil/toynak iskeleti (103_dort): dinlenme pozunu okur, bacak eklemlerini adlandırır */
 function dort(r,T){const N={},J={},dN={},Q=r.q12;if(!Q)throw Error('dort iskelet yok');const R0=r.q12rest,sv=[];const set=(o,x,y,z)=>{sv.push([o,o.rotation.x,o.rotation.y,o.rotation.z]);o.rotation.set(x||0,y||0,z||0);};
  r.root.updateMatrixWorld(true);const hp=r.hips.position.clone();r.hips.position.set(0,0,0);set(r.hips);set(r.che12);set(r.pel12);const hs0=r.head.position.clone();r.head.position.set(0,Q.hy,Q.hz);set(r.head);if(r.jaw12)set(r.jaw12);(r.tail12||[]).forEach((g,i)=>set(g,i?-.12:Q.ta+(Q.wolf?-.6:0)));
  const ad=['oL','oR','aL','aR'];r.legs4.forEach((l,i)=>{const j=l.userData.j12,f=l.userData.ft12;for(let k=0;k<3;k++)set(j[k],R0[i][k]);set(f,-(R0[i][0]+R0[i][1]+R0[i][2]));N[ad[i]+'0']=j[0];N[ad[i]+'1']=j[1];N[ad[i]+'2']=j[2];N[ad[i]+'p']=f;});
  N.body=r.body;N.on=r.che12;N.arka=r.pel12;N.head=r.head;if(r.jaw12)N.cene=r.jaw12;(r.tail12||[]).forEach((g,i)=>N['kuy'+i]=g);
  const eks={};for(const a of T.ek||[]){const g=new THREE.Group();g.position.set(a[2],a[3],a[4]);N[a[1]].add(g);N[a[0]]=g;}
  r.body.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(r.body.matrixWorld).invert(),M=new THREE.Matrix4();for(const n in N){M.multiplyMatrices(inv,N[n].matrixWorld);const e=M.elements;J[n]=[e[12],e[13],e[14]];const R=M.clone();R.elements[12]=R.elements[13]=R.elements[14]=0;dN[n]=R;}
  for(const[o,x,y,z]of sv.reverse())o.rotation.set(x,y,z);r.hips.position.copy(hp);r.head.position.copy(hs0);return{N,J,dn:dN,s:{}};}
 const ISK={insan,dort};let no=0;
 function tarif(ids,o){for(const id of[].concat(ids))TAR.set(id,Object.assign({no:++no,id},o,{iskelet:ISK[o.isk||'insan']},o.durusV&&id.startsWith('v_')?{durus:Object.assign({},o.durus,o.durusV)}:null));}
 /* ---------- ortak uzuvlar ---------- */
 const LIB={
  /* kol: omuz→dirsek→bilek tek deri. r:[omuz,pazu,dirsek,ön kol,bilek] */
  kol(Y,k,r,o={}){const s=Y.J,A=s['arm'+k],E=s['elb'+k],H=s['hand'+k],a='arm'+k,b='elb'+k,e=k==='L'?-1:1,ua=A[1]-E[1],fa=E[1]-H[1];r=[r[0]*.5,...r];Y.k(a);Y.boru([[-e*r[1]*.75,r[1]*.55,0],[-e*r[1]*.12,r[1]*.12,0],[e*.004,-ua*.36,0],[0,-ua*.72,-.004],[0,-ua,-.008],[0,-ua-fa*.35,.002],[0,-ua-fa*.75,.004],[0,-ua-fa,0]],t=>{const f=t*(r.length-1),i=Math.min(r.length-2,Math.floor(f));const q=mix(r[i],r[i+1],f-i);return[q,q*(o.yassi||1)];},{n:o.n||7,s:o.s||9,tk:.35,puruz:o.puruz,koyu:o.koyu,bk:[['chest',.8,a,.2],['chest',.2,a,.8],[a,1],[a,1],[a,.5,b,.5],[b,1],[b,1],[b,1]],basb:.75,uk:o.uk,vk:o.vk||1.6});return Y;},
  bacak(Y,k,r,o={}){const a='leg'+k,b='kne'+k,L=Y.J[a],K=Y.J[b],e=k==='L'?-1:1,th=L[1]-K[1],sh=K[1]-.05;Y.k(a);Y.boru([[-e*.02,.06,0],[e*.012,-th*.35,.01],[0,-th*.8,.006],[0,-th,.012],[0,-th-sh*.3,-.012],[0,-th-sh*.75,-.008],[0,-th-sh,0]],t=>{const f=t*(r.length-1),i=Math.min(r.length-2,Math.floor(f));return mix(r[i],r[i+1],f-i);},{n:o.n||7,s:o.s||8,tk:.35,puruz:o.puruz,koyu:o.koyu,bk:[['hips',.6,a,.4],[a,1],[a,1],[a,.5,b,.5],[b,1],[b,1],[b,1]],bas:0,vk:1.6});
   if(o.ayak!==0){Y.k(b);const y=-(K[1])+.03,w=o.aw||.045;Y.boru([[0,y+.03,-.05],[0,y+.03,.0],[0,y+.012,.075],[0,y,.14]],[w*.75,w*1.05,w*1.02,w*.5],{n:6,s:4,tk:.4});if(o.pence)for(let i=-1;i<2;i++)Y.boru([[i*w*.7,y+.012,.1],[i*w*.95,y+.012,.155],[i*w*1.02,y-.014,.19]],[.014,.012,.002],{n:4,s:3,tk:1});}return Y;},
  /* cübbe ağırlığı: üstte göğüs, aşağı indikçe etek; önde bacağı izler */
  wCubbe:(o={})=>(t,a)=>{const c=Math.cos(a),s=Math.sin(a),f=sm(.25,.85,t);if(t<.3)return['chest',1-f*.6,'etek',f*.6+.001];const on=Math.max(0,c)*.5*f,L=on*(s<0?.8:.2),R=on*(s<0?.2:.8);return['etek',1-L-R,'legL',L,'legR',R];},
  wPel:(t,a)=>{const k=sm(.1,.75,t);return['pel1',1-k,'pel2',k];},
  /* omuz mantosu */
  manto(Y,o={}){Y.k('chest');for(let i=(o.kat||2)-1;i>=0;i--){const f=i/(o.kat||2);Y.kumas(Object.assign({y:o.y??.60,len:(o.len||.34)*(1+.55*i),r0:o.r0||[.10,.10],r1:[(o.gen||.30)+.035*i,(o.der||.24)+.03*i],us:.55,kiv:o.kiv||11,der:o.kd||.022,yir:o.yir||.55,n:o.n||36,s:4,oz:o.oz||-.01,dus:o.dus,W:(t,a)=>{const s=Math.sin(a),k=sm(.35,.9,t)*Math.abs(s)*.42;return['chest',1-k,s<0?'armL':'armR',k+.0001];}},o.ek||{}));}return Y;},
  /* kol ağzı: ön koldan sarkan yırtık yen */
  yen(Y,k,o={}){Y.k('elb'+k);Y.kumas({y:o.y??.14,len:o.len||.42,r0:o.r0||[.062,.062],r1:o.r1||[.12,.14],kiv:o.kiv||5,der:.02,yir:o.yir||.5,n:o.n||18,s:o.s||5,us:1,arka:o.arka??.10,uk:1.5,W:t=>{const w=sm(0,.3,t);return['arm'+k,1-w,'elb'+k,w];}});return Y;},
  kaburga(Y,o={}){const n=o.n||6,y0=o.y0??.47,dy=o.dy||.058,w=o.w||.135,d=o.d||.12,z=o.z||0,r=o.r||.011;Y.k('chest');for(let i=0;i<n;i++){const y=y0-i*dy,q=w*(1-.045*i*i*.35)*(i===0?.8:1);for(const e of[-1,1])Y.boru([[e*.012,y+.05,z-d*.8],[e*q*.8,y+.045,z-d*.62],[e*q*1.05,y+.012,z+.0],[e*q*.72,y-.022,z+d*.85],[e*.018,y-(i<4?.0:-.012),z+d*(i<4?1.02:.8)]],t=>[r*(1.2-.35*Math.abs(t-.5)),r*(1.2-.35*Math.abs(t-.5))],{n:5,s:7,tk:.3,koyu:t=>.62+.5*sm(0,.7,t)});}
   if(o.gogus!==0)Y.boru([[0,y0+.03,z+d*.98],[0,y0-.09,z+d*1.08],[0,y0-.2,z+d*1.02]],[.02,.017,.009],{n:5,s:4});return Y;},
  omurga(Y,o={}){Y.k('chest');const n=o.n||9;for(let i=0;i<n;i++){const y=(o.y0??.55)-i*(o.dy||.062);Y.top(0,y,(o.z??-.1)+.02*Math.sin(i*.5),.026,.022,.026,{n:6,m:3,koyu:.9});if(o.diken)Y.boru([[0,y,(o.z??-.1)-.01],[0,y-.01,(o.z??-.1)-.045],[0,y-.03,(o.z??-.1)-.075*o.diken]],[.012,.008,.002],{n:4,s:2,tk:1});}return Y;},
  /* paramparça ek püsküller */
  puskul(Y,n,F){const q=Math.round(n*(Y.q<1?.5:1));for(let i=0;i<q;i++){const a=F(i,q,Y.R);Y.serit(...a);}return Y;},
  silah(Y,b,F){Y.k(b);F(Y);return Y;}};
 /* ---------- canlandırma: 04_rig zincirinin SONUNDA (ilk karede kurulur) ---------- */
 /* An already neutral native wrist does not need another quaternion
    calculation. Exact positive-zero / identity checks retain signed zero,
    external pose writes, custom callbacks and all non-default Euler orders. */
 const ZHAND760={code:Function.prototype.toString.call(scene.rotation._onChangeCallback),set:THREE.Euler.prototype.set};
 function cbHand760(n){const o=n.rotation,cb=o._onChangeCallback;
  return Object.getPrototypeOf(o)===THREE.Euler.prototype&&typeof cb==='function'&&Function.prototype.toString.call(cb)===ZHAND760.code?cb:null;}
 function zeroHand760(n,cb){const o=n.rotation,q=n.quaternion;
  if(cb&&cb===o._onChangeCallback&&o.set===ZHAND760.set&&o.order==='XYZ'&&q.setFromEuler===THREE.Quaternion.prototype.setFromEuler&&
    Object.is(o.x,0)&&Object.is(o.y,0)&&Object.is(o.z,0)&&Object.is(q.x,0)&&Object.is(q.y,0)&&Object.is(q.z,0)&&q.w===1)return;
  o.set(0,0,0);}
 const QA=new THREE.Quaternion(),KOP=['armL','armR','head'];
 const gun=(r,dt,s)=>{const B=r.B760,T=r.T760;if(!B||!s)return;const t=s.T||0,f=r.f760??(r.f760=(T.no*1.7+S.n*.37)%6.28),sp=Math.max(0,s.spd||0),a=Math.min(1,sp/2.2),k=dt?Math.min(1,dt*6):1;r.h760=(r.h760||0)+(a-(r.h760||0))*k;const N=B.N,h=r.h760;let ak=0;if(s.act){const u=cl(s.actT/(s.actDur||1),0,1);ak=Math.sin(u*PI);}
  if(T.isk!=='dort'){
   if(!r.foe10){const ph=r.ph||0,sw=Math.sin(ph),L=N.kneL,R=N.kneR,b1=-(T.dirsek??.28);if(L){L.rotation.x=.08+a*(.25+.55*Math.max(0,Math.cos(ph)));R.rotation.x=.08+a*(.25+.55*Math.max(0,-Math.cos(ph)));}N.elbL.rotation.set(b1-.25*a-ak*.45,0,0);N.elbR.rotation.set(b1-.25*a-ak*.45,0,0);}
   if(r.bac760){const ph=t*2.2+f,m=.06+.22*a;r.bac760.L.rotation.x=Math.sin((r.ph||0))*m;r.bac760.R.rotation.x=-Math.sin((r.ph||0))*m;}
   const D=T.durus;if(D){const hc=B.hc760||(B.hc760=[cbHand760(N.handL),cbHand760(N.handR)]);zeroHand760(N.handL,hc[0]);zeroHand760(N.handR,hc[1]);const hd=s.act?0:mix(1,T.yk??.4,sm(.15,1.6,sp))*(1-cl((s.hurt||0)*3,0,1));r.w760=(r.w760??1)+(hd-(r.w760??1))*(dt?Math.min(1,dt*(s.act?16:5)):1);const v=r.w760;if(v>.01){const br=Math.sin(t*1.6+f);for(const n in D){const o=N[n],d=D[n];if(!o)continue;const q=o.rotation;q.set(mix(q.x,d[0]+br*(d[3]||.015),v),mix(q.y,d[1]||0,v),mix(q.z,d[2]||0,v));}}}
   const hz=s.hurt||0,wv=Math.sin(t*1.9+f),w2=Math.sin(t*1.35+f*2);N.pel1.rotation.set(.05+.24*h+.025*wv+ak*.12-hz*.1,0,.025*w2);N.pel2.rotation.set(.04+.36*h+.05*Math.sin(t*2.3+f+1)+ak*.2,0,.05*wv);N.etek.rotation.set(.02*wv-.06*h+ak*.05,.03*w2,.018*w2);}
  if(T.anim)T.anim(r,N,{t,dt,s,f,a,h,ak});
  if(T.isk!=='dort')for(const n of KOP){const o=N[n],q=o.visible?1:.0001;if(o.scale.x!==q&&(q<1||o.scale.x<.01))o.scale.setScalar(q);}/* kopan uzuv */
  /* asılı parçalar (fener, çan, zincir, geniş yen): üst kemik ne yaparsa yapsın aşağı sarkar */
  if(T.asili)for(let i=0;i<T.asili.length;i++){const o=N[T.asili[i]];QA.identity();for(let p=o.parent;p&&p!==r.body;p=p.parent)QA.premultiply(p.quaternion);o.quaternion.copy(QA.invert());o.rotateZ(.07*Math.sin(t*1.5+f+i)+.3*ak*Math.sin(t*13));o.rotateX(.05*Math.sin(t*1.9+f+i)+.18*h);}};
 function kur(){if(S.kur)return;S.kur=1;const _a=animRig;animRig=function(r,dt,s){const o=_a.apply(this,arguments);if(r&&r.B760)try{gun(r,dt,s);}catch(e){if(!S.err){S.err='anim '+(e.stack||e);console.warn('760 anim',e);}}return o;};}
 /* dış hat: aynı deri, GPU'da normal boyunca itilir */
 {const _o=outline;outline=function(rig,col,th){if(!rig||!rig.y760)return _o.apply(this,arguments);if(rig.ol===col)return;rig.ol=col;if(rig.yo760&&rig.yo760.parent)rig.yo760.parent.remove(rig.yo760);if(rig.T760.tul)return;const sm=rig.y760,h=new THREE.SkinnedMesh(sm.geometry,olSk17(col,Math.min(.022,Math.max(.01,(th||.07)*.2))));h.userData.ol=1;h.userData.ol17=1;h.name='yontu760h';h.bind(sm.skeleton,V1);h.renderOrder=-1;rig.root.add(h);rig.yo760=h;};}
 // Private sculpted skeleton also outlives its material on death. The common
 // zone disposal path handles still-alive enemies when their dungeon is retired.
 {const _dr=disposeRig;disposeRig=function(r){const sk=r?.y760?.skeleton;const out=_dr.apply(this,arguments);
   if(sk?.boneTexture&&!r.root.parent)sk.dispose();
   return out;};}
 /* 716 soylarının portresi yok: en yakın portrenin gövdesini giyerler (yumurta kendi ağını korur) */
 const SOY={kulucka716:'bloat12',yavru716:'crawler',ayna716:'knight',cilaci716:'caster',kirik716:'archer',dikici716:'bloodweave12',yamali716:'bomber'};
 /* 635'in kapısından girer: aynı çağrı yerleri, aynı kimlik seçimi */
 {const _ap=BESTIARY635.apply;BESTIARY635.apply=function(e,t){let id=BESTIARY635.artId(e,t);if(SOY[id])id=SOY[id];if(ac()&&TAR.has(id)){if(e?.rig?.p760===id)return false;if(tak(e,id))return true;}return _ap.apply(this,arguments);};}
 if(!kapali)XTICK.push(kur);
 return{tarif,LIB,TAR,GEO,S,U:U760,malzeme,tak,kur,ac,Yontu,sm,mix,cl,hs,ga,PI};
})();
