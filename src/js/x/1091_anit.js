/* 1091 · Kuyu anıt (sunum_1083, 6. madde). Dünyayı temsil eden tek nesne elle kurulur: well21 (kale21) taşlarını buradan alır.
   Blok blok yazılmış bir dizilim: hiçbir taş ötekinin aynısı değil, rastgelelik yok. Birleşik kale ağına girer, ek çizim çağrısı yok.
   İşlevler yukarı taşınan bildirimlerdir (kasaba bu modülden önce kurulur); modül seviyesinde sabit kullanma. Kapatma: ?c1091anit=0 */
function acik1091(){return !/[?&]c1091anit=0(?:&|$)/.test(location.search);}
/* yontma taş: köşeleri kırık, yüzü hafif şiş kutu. t: tohum, k: kırık payı, dik: uzun kenarı düşey */
function tas1091(t,k,dik){let g=new THREE.BoxGeometry(1,1,1,3,2,2);const p=g.attributes.position,h=(x,y,z)=>{const v=Math.sin(x*91.7+y*47.3+z*133.1+t*17.17)*43758.5;return v-Math.floor(v);};
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const X=Math.round(x*6),Y=Math.round(y*4),Z=Math.round(z*4),ku=(Math.abs(x)>.49)+(Math.abs(y)>.49)+(Math.abs(z)>.49);
  const c=ku===3?.1+.16*h(X,Y,Z):ku===2?.035+.05*h(X,Y,Z):0,w=(h(X+9,Y,Z)-.5)*.05;
  p.setXYZ(i,x*(1-c*k)+w*k,y*(1-c*k*.8)+(h(X,Y+9,Z)-.5)*.05*k,z*(1-c*k)+(h(X,Y,Z+9)-.5)*.06*k);}
 /* her yüz nw_stone_1 dokusundaki tek bir yontma taşı alır: blok yekpare görünür, derz çizgisi taşın kenarına düşer */
 const TS=[[.505,.965,.765,.98],[.5,.915,.225,.5],[.025,.31,.225,.505],[.02,.44,.775,.98],[.21,.74,.045,.18]];
 g=g.toNonIndexed();const uv=g.attributes.uv,n=g.attributes.normal;
 for(let i=0;i<uv.count;i++){const yz=Math.abs(n.getY(i))>.5?0:Math.abs(n.getX(i))>.5?1:2,r=TS[(t+yz*2+(n.getZ(i)<-.5?1:0))%(yz===1?3:5)];const a=dik&&yz?uv.getY(i):uv.getX(i),b=dik&&yz?uv.getX(i):uv.getY(i);uv.setXY(i,r[0]+(r[1]-r[0])*a,r[2]+(r[3]-r[2])*b);}
 g.userData.uv1091=1;return g;}
function anit1091(z,S,W,Mt,Gl){const cx=K21.cx,cz=K21.cz,T=[0,1,2,3,4,5,6].map(i=>tas1091(i,.62)),L=[0,1,2,3,4,5,6].map(i=>tas1091(i,.24)),V=[2,5,0].map(i=>tas1091(i,.62,1)),R=Math.PI/180;
 /* a: açı (0 güney, 90 doğu, 180 kuzey), r: yarıçap */
 const koy=(B,g,a,r,y,en,boy,der,renk,rx,dy,rz)=>{const q=a*R;E21.order='YXZ';B.add(g,cx+Math.sin(q)*r,y,cz+Math.cos(q)*r,en,boy,der,renk,rx||0,q+(dy||0)*R,rz||0);E21.order='XYZ';};
 /* 1) kaide: üç geniş, aşınmış basamak. Güneyde yüz yıllık inişin yediği çukur var */
 const B1=[[0,30],[29,27],[55,24],[81,29],[109,26],[134,23],[159,28],[188,29],[216,26],[242,25],[268,28],[296,27],[322,24],[345,17]];
 B1.forEach(([a,w],i)=>{const g=Math.min(a,360-a)<36?-.05:0;koy(S,L[i%7],a,5.72,.07+g,5.72*w*R*1.05,.2,1.36,[0x6c675f,0x625d56,0x746f66][i%3],0,(i%3-1)*.6);});
 const B2=[[12,31],[43,29],[72,28],[101,30],[131,29],[160,27],[189,30],[219,29],[248,28],[276,27],[304,28],[332,26]];
 B2.forEach(([a,w],i)=>{const g=Math.min(a,360-a)<34?-.07:0;koy(S,L[(i+3)%7],a,4.96,.24+g,4.96*w*R*1.05,.3,1.12,[0x7b756b,0x6f6a61,0x827c71,0x757066][i%4],0,(i%3-1)*.7);});
 /* 2) bilezik: on bir dev taş. [açı, yay, yükseklik, dışa yaslanma, renk]. 63–91 arası gedik */
 const D=[[-17,33,.98,.02,0x8e877b],[17,33,.92,-.01,0x857e73],[48,27,1.16,.05,0x7d776d],[108,31,1.34,.03,0x8a8378],[139,30,1.62,.06,0x7a746a],[171,33,1.86,.04,0x868075],[206,36,1.58,.08,0x77716a],[241,33,1.44,.03,0x8c8579],[273,30,1.2,.05,0x7f796f],[302,27,1.3,.02,0x888176],[327,21,1.06,.04,0x7b756c]];
 D.forEach(([a,w,h,l,c],i)=>koy(S,T[(i*2+1)%7],a,4.06,.34+h/2-.02,4.06*w*R*1.05,h,1.06+(i%3)*.08,c,l,(i%2?1:-1)*.9,(i%3-1)*.014));
 /* gedik: çökmüş taşın yerine lonca moloz örmüş, demir kenetle tutturmuş */
 [[66,.5,.62,.4],[73,.44,.7,.42],[80,.52,.6,.4],[87,.4,.66,.38],[69,.42,.5,.8],[76.5,.5,.48,.82],[84,.46,.52,.8],[72,.38,.36,1.12],[80,.44,.34,1.1]].forEach(([a,w,h,y],i)=>koy(S,T[i%7],a,4.04,.24+y,w*1.15,h*.62,.82,[0x9a9184,0x8f8576,0xa39a8c][i%3],0,(i%3-1)*5,(i%2?1:-1)*.05));
 for(const[a,y]of[[61.5,1.1],[91.5,1.16]]){koy(Mt,G21.box,a,4.66,y,.62,.09,.07,0x3a332c,0,0,.03);for(const s of[-1,1])koy(Mt,G21.box,a+s*4,4.62,y-.07,.09,.24,.1,0x3a332c);}
 /* 3) halat yivleri: kafeslerin indiği güney taşlarında üç derin oyuk, içlerinde parlamış demir pabuç */
 for(const a of[-21,-3,14]){koy(Mt,G21.box,a,4.02,1.245,.34,.05,1.12,0x8d8274);koy(Mt,G21.box,a-2.6,4.02,1.27,.05,.1,1.14,0x2c2722);koy(Mt,G21.box,a+2.6,4.02,1.27,.05,.1,1.14,0x2c2722);}
 /* 4) çıkrık taşı: kuzeybatıda ağza doğru yaslanmış tek parça dikit. Kuyudan önce de oradaydı */
 const A=216;koy(S,V[0],A,5.42,1.35,2.3,2.7,1.62,0x6d675e,-.07,4);koy(S,V[1],A,5.27,3.7,1.98,2.5,1.4,0x68625a,-.09,1,.02);koy(S,V[2],A,5.0,5.7,1.6,1.9,1.16,0x625c55,-.12,-3,.05);
 koy(S,T[4],A+10,5.95,.62,1.1,1.1,1.2,0x5f5a52,.1,18);koy(S,T[6],A-12,5.9,.5,1.3,.9,1,0x67615a,-.06,-14);
 for(const[y,e,d]of[[2.5,2.2,1.6],[4.72,1.98,1.4]]){koy(Mt,G21.box,A,y>3?5.17:5.36,y,e*1.03,.2,d*1.05,0x3b342d,-.09);koy(Mt,G21.box,A,(y>3?5.17:5.36)-d*.53,y,.3,.36,.12,0x5a4f43,-.09);}
 /* çift kol, kasnak ve ağza inen iki kat zincir */
 const q=A*R,ux=Math.sin(q),uz=Math.cos(q),dx=Math.cos(q),dz=-Math.sin(q),kol=(o)=>{const r=3.05;E21.order='YXZ';W.add(G21.box,cx+ux*r+dx*o,5.72,cz+uz*r+dz*o,.3,.36,5.4,0x4b3d30,.05,q,0);W.add(G21.box,cx+ux*3.72+dx*o,4.72,cz+uz*3.72+dz*o,.22,.24,2.5,0x44372b,.82,q,0);E21.order='XYZ';};
 kol(-.42);kol(.42);
 {const kx=cx+ux*.72,kz=cz+uz*.72;E21.order='YXZ';Mt.add(G21.tor,kx,5.62,kz,.56,.56,2.3,0x4c443b,0,q+Math.PI/2,0);Mt.add(G21.cyl,kx,5.62,kz,.2,1.1,.2,0x3a332c,0,q,Math.PI/2);for(let i=0;i<3;i++)Mt.add(G21.box,kx,5.62,kz,.07,1.08,.07,0x4c443b,i*Math.PI/3,q,0);E21.order='XYZ';
  for(let i=0;i<26;i++)Mt.add(G21.box,kx-ux*.55,5.5-i*.3,kz-uz*.55,i%2?.13:.05,.32,i%2?.05:.13,i<17?0x4a4239:0x6a4a33,0,q,0);
  /* gergi: kasnaktan dikitin dibindeki babaya */
  for(let i=0;i<9;i++){const k=(i+.5)/9,r=1.3+k*3.1;Mt.add(G21.box,cx+ux*r,5.95-k*k*3.3,cz+uz*r,i%2?.12:.05,.05,.42,0x4a4239,.5+k*.35,q,0);}}
 /* 5) dört mangal: yerleri aynı (ışıklar ve alevler onlara bağlı) ama her biri başka elden */
 [[0,.46,1.9,0],[90,.52,1.86,1],[180,.44,1.94,2],[270,.5,1.88,3]].forEach(([a,r,y,i])=>{const P=(B,g,ry,...k)=>koy(B,g,a,4.68,ry,...k);
  P(S,T[i+1],1.02,.92,1.5,.96,[0x6b655c,0x746e64,0x5f5a52,0x6f695f][i],0,i*7-9);
  P(Mt,G21.cyl6,y-.06,r*1.5,.18,r*1.5,0x2e2a26);P(Mt,G21.tor,y+.08,.38,.38,1,0x4a4037,Math.PI/2);for(let s=0;s<3;s++)koy(Mt,G21.box,a+(s-1)*4.2,4.68+(s===1?.34:-.16),y+.12,.06,.34,.06,0x38312a);
  P(Gl,G21.cyl6,y+.08,.54,.1,.54,0xff7426);P(Gl,G21.cone4,y+.34,.24,.46,.24,0xffb448);
  const q=a*R;z.emit.push({x:cx+Math.sin(q)*4.68,y:y+.2,z:cz+Math.cos(q)*4.68,k:'flame',c:[1,.48,.14],a:0,k21:1});});
 /* 6) sayım çentikleri: bileziğin güneydoğu yüzünde 37 çizik, sonuncusu yarım */
 for(let i=0;i<37;i++){const s=i/5|0,o=i%5,a=10.4+s*2.5+(o===4?.8:o*.42),y=.92-(s%2)*.03;koy(Mt,G21.box,a,4.66,y,.022,i===36?.09:.2,.03,0x2a2621,0,0,o===4?1.15:(i%3-1)*.06);}
}
/* Han: ilk kafesçileri getiren geminin ters çevrilmiş teknesi. Çatı yerine geçer; aynı saydamlaşma ağında, aynı yükseklikte.
   Kıç batıda (düz ayna, iki kamara penceresi, yukarı bakan dümen), burun doğuda. */
function tekne1091(B,X0,X1,Z0,Z1,y,rh){const cz=(Z0+Z1)/2,hf=(Z1-Z0)/2+.5,x0=X0-.45,x1=X1+1.5,L=x1-x0,N=14,M=9;
 const en=s=>hf*(s<.55?.9+.1*Math.sin(s/.55*Math.PI/2):1-.86*Math.pow((s-.55)/.45,2.3)),yk=s=>rh*1.12*(s<.7?1:1-.58*Math.pow((s-.7)/.3,2)),
  nk=(s,v,o)=>{const a=v*Math.PI/2;return[x0+s*L,y-.12+(yk(s)+o)*Math.pow(Math.cos(a),.82),cz+(en(s)+o)*Math.sin(a)];};
 const pos=[],uv=[],T=(a,b,c,ua,ub,uc)=>{pos.push(...a,...b,...c);uv.push(...ua,...ub,...uc);};
 for(const yn of[-1,1])for(let j=0;j<M;j++)for(let i=0;i<N;i++){const s0=i/N,s1=(i+1)/N,v0=j/M*yn,v1=Math.min(1,(j+1.12)/M)*yn,a=nk(s0,v0,0),b=nk(s1,v0,0),c=nk(s0,v1,.11),d=nk(s1,v1,.11),
   u0=s0*L*.22+j*.37,u1=s1*L*.22+j*.37,w0=(j%5)*.2,w1=w0+.19,A=[u0,w0],Bb=[u1,w0],C=[u0,w1],D=[u1,w1];
  if(yn>0){T(a,c,b,A,C,Bb);T(b,c,d,Bb,C,D);}else{T(a,b,c,A,Bb,C);T(b,d,c,Bb,D,C);}
  /* bindirme alnı: kaplama tahtasının alt kenarı */const e=nk(s0,v1,0),f=nk(s1,v1,0);if(yn>0){T(c,e,d,C,A,D);T(d,e,f,D,A,Bb);}else{T(c,d,e,C,D,A);T(d,f,e,D,Bb,A);}}
 /* kıç aynası */for(let j=0;j<M*2;j++){const v0=j/M-1,v1=(j+1)/M-1,a=nk(0,v0,0),b=nk(0,v1,0),c=[a[0],y-.12,a[2]],d=[b[0],y-.12,b[2]];T(a,c,b,[a[2]*.22,.9],[a[2]*.22,0],[b[2]*.22,.9]);T(b,c,d,[b[2]*.22,.9],[a[2]*.22,0],[b[2]*.22,0]);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(new Float32Array(pos.length),3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.userData.uv1091=1;
 B.add(g,0,0,0,1,1,1,0xfff0da);
 B.box((X0+X1)/2,y-.02,cz,X1-X0+.8,.2,Z1-Z0+.8,0x4a4238);
 /* omurga ve baş bodoslaması */for(let i=0;i<N;i++){const s=(i+.5)/N,a=nk(i/N,0,.1),b=nk((i+1)/N,0,.1),dx=b[0]-a[0],dy=b[1]-a[1];B.add(G21.box,(a[0]+b[0])/2,(a[1]+b[1])/2+.06,cz,Math.hypot(dx,dy)+.12,.34,.3,0x8a7660,0,0,Math.atan2(dy,dx));}
 B.add(G21.box,x1+.1,y+rh*.22,cz,.36,rh*.62,.34,0x8a7660,0,0,.12);
 /* dümen: tekne ters durduğu için yukarı bakar */B.add(G21.box,x0-.2,y+rh*1.12+.55,cz,.24,2.5,.2,0x7c6a54,0,0,.05);B.add(G21.box,x0-.72,y+rh*1.12+.95,cz,.95,1.5,.12,0xa08c72,0,0,.05);for(const k of[.1,.75,1.4])B.add(G21.box,x0-.45,y+rh*1.12+k,cz,1.1,.12,.18,0x2c2722,0,0,.05);
 /* kamara pencereleri */for(const s of[-1,1]){B.box(x0-.03,y+rh*.42,cz+s*1.5,.08,.9,1.1,0xffc070);for(const k of[-.55,0,.55])B.box(x0-.08,y+rh*.42,cz+s*1.5+k,.06,1,.07,0x3a3026);B.box(x0-.08,y+rh*.42,cz+s*1.5,.06,.07,1.15,0x3a3026);}
 /* yamalar: gövde delindiğinde çakılan sac ve tahta */for(const[s,v,w,h,c]of[[.24,.42,1.5,1.1,0x3f3932],[.52,.6,1.1,.9,0x7d6b55],[.68,.3,1.3,.8,0x3f3932],[.36,-.5,1.4,1,0x7d6b55]]){const a=nk(s,v,.2);B.add(G21.box,a[0],a[1],a[2],w,.07,h,c,v*1.25,0,(s-.4)*.12);}
 return rh;}
/* Demirhane ocağı: baca değil, kasabadan da eski bir fırın taşı kulesi. Dört yekpare taş, üç demir çember. Doğrudan ağa girer. */
function ocak1091(S,Mt,x,z,ust){const T=[1,2,3,4].map(i=>tas1091(i,.6,1)),q=ust/4;
 [[2.7,2.5,0,.03],[2.35,2.2,9,-.03],[2.05,1.95,-7,.035],[1.7,1.6,12,-.02]].forEach(([w,d,ry,rz],i)=>S.add(T[i],x-.1+i*.05,q*(i+.5),z+i*.04,w,q*1.06,d,[0x6f685f,0x645e56,0x59544d,0x47423d][i],0,ry*Math.PI/180,rz));
 [[1,2.45,2.3],[2.05,2.15,2.05],[3.1,1.85,1.75]].forEach(([k,w,d])=>Mt.box(x,q*k,z,w,.16,d,0x352e28));}
{/* kuyunun taş malzemesi: dokular 157'de yüklü */
 const AN1091={m:new WeakMap()};
 const malz=()=>LOW||typeof mats157!=='function'?mats21().stone:mats157().stone;
 const ekle=(z,S,Mt)=>{if(S.L.length)S.build(malz(),z.group);if(Mt.L.length)Mt.build(LOW||typeof mats157!=='function'?mats21().metal:mats157().metal,z.group);};
 const kasaba=z=>{if(!z||!z.k21||z.an1091||!acik1091())return;z.an1091=1;const b=KB21.find(o=>o.id==='demir'),S=new Bag21(),Mt=new Bag21();ocak1091(S,Mt,b.chim[0],b.chim[1],WALLH21+(b.rh||2.4)*1.9);ekle(z,S,Mt);};
 {const _b=build21;build21=function(z){const r=_b.apply(this,arguments);try{kasaba(z);}catch(e){console.warn('1091',e);}return r;};}
 try{if(typeof TOWN!=='undefined'&&TOWN)kasaba(TOWN);}catch(e){console.warn('1091',e);}
 /* mahzen: yalnız duvar hücresine taş konur; yürünen yer ve çarpışma değişmez */
 const dolu=(z,x,y)=>{const X=Math.floor(x),Y=Math.floor(y);return X<0||Y<0||X>=z.W||Y>=z.H||z.grid[Y*z.W+X]!==0;};
 const ilkOda=z=>{const S=new Bag21(),Mt=new Bag21(),T=[0,1,2,3,4,5,6].map(i=>tas1091(i,.6,1)),Y=[2,5].map(i=>tas1091(i,.5)),D=[0,1,2,3].map(i=>tas1091(i,.24)),R=Math.PI/180;
  const[sx,sz]=[z.start.x,z.start.z],t=(i,x,y,zz,w,h,d,c,ry,rz)=>{if(dolu(z,x,zz))S.add(w>h*2?Y[i%2]:T[i%7],x,y,zz,w,h,d,c,0,(ry||0)*R,rz||0);};
  /* kuzey kapısı: iki dikit, üstünde çatlak lento */t(1,31.9,2.1,73.5,1.7,4.2,1.35,0x7d766b,4,.04);t(4,38.1,2,73.45,1.6,4,1.4,0x746e64,-5,-.05);t(2,33.6,4.35,73.35,3.6,1.15,1.4,0x6a645b,2,.03);t(5,36.9,4.25,73.3,3,1.05,1.35,0x716b61,-2,-.05);
  /* batı duvarı: gün sayılan taş */[[75.6,3.4,2.6],[78.6,4.3,3.1],[81.6,3,2.7]].forEach(([zz,h,w],i)=>t(i+2,28.45,h/2,zz,1.3,h,w,[0x716a60,0x827b70,0x6a645b][i],(i-1)*3,.05));
  for(let i=0;i<65;i++){const k=i/5|0,o=i%5;Mt.add(G21.box,29.13,2.5-(k/5|0)*.55,77.6+(k%5)*.46+(o===4?.16:o*.085),.03,.3,.022,0x2a2621,o===4?.95:(i%3-1)*.05,0,0);}
  /* doğu duvarı: inerken düşmüş kapak parçası */[[76.2,3.6,2.8],[79.5,2.7,2.9],[82.2,3.9,2.2]].forEach(([zz,h,w],i)=>t(i,41.55,h/2,zz,1.3,h,w,[0x68625a,0x77716a,0x625d56][i],(1-i)*4,-.05));
  /* kafesin oturduğu tabla: basınca aşınmış sekiz taş ve dört demir pabuç */for(let i=0;i<8;i++){const a=(i*45+12)*R;S.add(D[i%4],sx+Math.sin(a)*2.15,.045,sz+Math.cos(a)*2.15,1.72,.12,1.15,[0x6c675f,0x625d56,0x756f66][i%3],0,a,0);}
  for(let i=0;i<4;i++){const a=(i*90+45)*R;Mt.add(G21.box,sx+Math.sin(a)*1.5,.13,sz+Math.cos(a)*1.5,.42,.12,.42,0x3a332c,0,a,0);}
  ekle(z,S,Mt);};
 const patron=(z,kapi)=>{const S=new Bag21(),Mt=new Bag21(),T=[0,1,2,3,4,5,6].map(i=>tas1091(i,.62,1)),R=Math.PI/180,A=z.arena;
  /* taht duvarı ve çevresinde ona doğru eğilmiş dikitler; güney yarısı alçak kalır, kamerayı kapatmaz */
  for(const[a,h,w,c]of kapi?[[164,6.1,2.2,0x736c62],[196,6.7,2.3,0x6d675e],[139,4.6,2.4,0x68625a],[221,5.1,2.2,0x7a7369],[115,4,2.1,0x625d56],[246,4.3,2.2,0x716a60],[92,3.3,2,0x68625a],[268,3.6,2.1,0x5f5a52],[62,1.5,2,0x6a645b],[297,1.7,2.1,0x625d56]]:[[180,7.2,4.4,0x736c62],[152,5.6,2.4,0x68625a],[208,6.1,2.6,0x6d675e],[124,4.8,2.2,0x7a7369],[236,4.4,2.3,0x625d56],[97,3.9,2.1,0x716a60],[263,4.1,2,0x68625a],[66,1.7,2,0x5f5a52],[294,1.5,2.2,0x6a645b],[36,1.1,1.8,0x625d56],[324,1.2,1.9,0x5f5a52]]){const q=a*R;let r=A.r+.2;while(r<A.r+6&&!dolu(z,A.x+Math.sin(q)*r,A.z+Math.cos(q)*r))r+=.4;if(r>=A.r+6)continue;r+=.35;
   E21.order='YXZ';S.add(T[(a/7|0)%7],A.x+Math.sin(q)*r,h/2-.1,A.z+Math.cos(q)*r,w,h,1.5,c,-.07,q,(a%3-1)*.03);
   if(h>3.5)for(const k of a===180?[.3,.62]:[.45])Mt.add(G21.box,A.x+Math.sin(q)*(r-.06),h*k,A.z+Math.cos(q)*(r-.06),w*1.04,.2,1.6,0x352e28,-.07,q,0);
   /* tacı taşa çakmışlar */if(a===180)for(let i=0;i<7;i++){const o=(i-3)*.42;Mt.add(G21.cone4,A.x+o,h*.8+.5-Math.abs(i-3)*.1,A.z-r+.95,.11,1-Math.abs(i-3)*.12,.08,0x7d6a48,.05,Math.PI/4,-o*.09);if(!i)Mt.box(A.x,h*.8,A.z-r+.95,2.9,.26,.16,0x7d6a48);}E21.order='XYZ';}
  ekle(z,S,Mt);};
 ON.add('floor',()=>{const z=Z;if(!acik1091()||!z||!z.group||AN1091.m.has(z))return;try{if(isHand557(z)&&z.floor===1&&Math.abs(z.start.x-35.5)<1){AN1091.m.set(z,1);ilkOda(z);if(z.arena)patron(z,1);}else if(z.boss&&z.act===0&&z.arena&&!z.lordArena){AN1091.m.set(z,1);patron(z);}}catch(e){console.warn('1091',e);}},0,'anit-1091');
}
