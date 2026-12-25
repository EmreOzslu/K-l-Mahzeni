/* 1141b · Şehrin kendisi: ip sahanlığı, köprü, çarşı, sokak, iki çıkmaz, duvar meydanı. Bir kez kurulur, taş tek ağ, ışıklar tek ağ.
   Güneye bakan evler alçaktır (oyuncunun önünü kapatmaz), yanlar ve kuzey yüksektir. Her evin penceresi ayrı söner. */
const SEHIR1141=(()=>{
 const W=60,H=68,PI=Math.PI,h=(i,j)=>hash2(i|0,j|0,1141),kl=(v,a,b)=>v<a?a:v>b?b:v;
 const ALAN=[[24,57,12,7],[27,48,6,9],[17,35,26,13],[27,21,6,14],[14,25,13,4],[33,25,13,4],[16,7,28,14]];
 const TAS=[0x4a443d,0x433e39,0x514a41,0x3e3a37],CATI=[0x2b2a2e,0x262529,0x302d2f],AH=[0x3a2b1f,0x453324,0x2f2419];
 const FENER=[[24.4,38.6],[36,41],[27.4,29.4],[21.4,14.4],[38.6,14.4]];
 let G=null;
 /* pencere ve alev: dörtlü yüzler; ev başına renk aralığı tutulur */
 const isik=()=>{const p=[],c=[],R=[];return{p,c,R,
  yuz(x,y,z,w,u,ry,r,g,b){const s=Math.sin(ry)*w/2,k=Math.cos(ry)*w/2;const A=[x-k,y-u/2,z+s],B=[x+k,y-u/2,z-s],C=[x+k,y+u/2,z-s],D=[x-k,y+u/2,z+s];for(const q of[A,B,C,A,C,D]){p.push(...q);c.push(r,g,b);}},
  geo(){const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(p,3));q.setAttribute('color',new THREE.Float32BufferAttribute(c,3));q.computeBoundingSphere();return q;}};};
 /* ev: yüzü yon'a bakar (0 güney, 1 doğu, -1 batı). u gövde, r çatı yüksekliği */
 function ev(A,I,x,z,en,der,u,r,yon,no){const b=RG.box,ry=yon*PI/2,cs=Math.cos(ry),sn=Math.sin(ry),Y=(dx,dy,dz,sx,sy,sz,c,rx,rz)=>A.push([b,x+dx*cs+dz*sn,dy,z-dx*sn+dz*cs,sx,sy,sz,c,rx||0,rz||0,ry]),t=TAS[no%4],a=AH[no%3];
  Y(0,u/2-1.5,0,en,u+3,der,t);Y(0,.35,der/2+.05,en+.1,.7,.12,0x35312c);
  const eg=Math.atan2(r,en/2+.25),l=Math.hypot(r,en/2+.25);for(const s of[-1,1])Y(s*(en/4+.06),u+r/2,0,l+.1,.16,der+.5,CATI[no%3],0,-s*eg);
  /* alın üçgeni: daralan dört dilim, sırtta mahya */for(let i=0;i<4;i++){const k=(i+.5)/4;Y(0,u+r*k-.02,der/2-.06,en*(1-k),r/4+.02,.12,t);}Y(0,u+r+.06,0,.2,.16,der+.56,0x1f1e21);
  /* ahşap iskelet */for(const s of[-1,0,1])Y(s*(en/2-.12),u*.62,der/2+.04,.16,u*.76,.1,a);Y(0,u*.52,der/2+.05,en,.15,.1,a);Y(0,u-.06,der/2+.05,en+.1,.16,.12,a);if(u>4)Y(0,u*.76,der/2+.05,en,.12,.09,a);
  /* kapı: eşik, kanat, tokmak */const kx=(h(no,1)-.5)*en*.3;Y(kx,.95,der/2+.07,.96,1.9,.1,0x241a12);Y(kx,1.98,der/2+.1,1.2,.16,.18,a);Y(kx,.05,der/2+.3,1.1,.1,.5,0x57514a);Y(kx+.3,.95,der/2+.14,.07,.14,.05,0x8a7446);
  /* baca */if(no%2)Y(en*.26,u+r*.75,-der*.2,.44,r+.7,.44,0x37322d);
  const b0=I.c.length;const kat=u>4.4?2:1;for(let j=0;j<=kat;j++)for(let i=0;i<Math.max(1,Math.round(en/1.7));i++){const n=Math.max(1,Math.round(en/1.7)),dx=(i+.5)/n*en-en/2,y=j===kat&&kat>1?u*.88:j?u*.7:u*.36;if(!j&&Math.abs(dx-kx)<.85)continue;if(h(no*7+i,j+3)<.22)continue;const k=.62+.38*h(no+i,j+9),q=.05+der/2+.055;I.yuz(x+dx*cs+q*sn,y,z-dx*sn+q*cs,.5,.66,ry,k,k*.62,k*.24);Y(dx,y,der/2+.09,.05,.66,.05,0x1d1611);Y(dx,y-.02,der/2+.09,.5,.05,.05,0x1d1611);Y(dx,y-.39,der/2+.12,.66,.07,.14,a);}
  I.R.push({x:x+kx*cs+(der/2+.5)*sn,z:z-kx*sn+(der/2+.5)*cs,a:b0,n:I.c.length-b0,k:1,h:1});}
 function kur(){if(G)return G;const A=[],I=isik(),b=RG.box,c=RG.cyl,s=RG.sph,co=RG.cone||c;let no=0;
  /* çarşının kuzeyi: alçak iki sıra; ortada sokak ağzı */
  for(const[x,en]of[[19.2,4.2],[23.8,4.4],[36,4.4],[40.7,4.2]])ev(A,I,x,32.7,en,3.3,2.3,1.2,0,no++);
  /* çarşının batısı ve doğusu */
  for(const[z,en,u]of[[37.4,4.2,5],[41.8,4.3,6.4],[46,3.8,4.6]]){ev(A,I,14.7,z,en,4.2,u,2.2,1,no++);ev(A,I,45.3,z+.2,en,4.2,u+h(no,2)*1.4,2.3,-1,no++);}
  /* çıkmazlar */
  ev(A,I,11.6,27,4,4,5.2,2.2,1,no++);ev(A,I,48.4,27,4,4,4.8,2.4,-1,no++);for(const[x,en]of[[17.4,4.4],[22.4,4.6],[37.6,4.6],[42.6,4.4]])ev(A,I,x,23.1,en,3.3,2,1,0,no++);
  /* duvar meydanının yanları */
  for(const[z,en,u]of[[10,4.8,6.6],[15.2,4.6,5.4],[19.4,3,4.6]]){ev(A,I,13.5,z,en,4.4,u,2.5,1,no++);ev(A,I,46.5,z,en,4.4,u+.7,2.4,-1,no++);}
  /* kuzeyde katedral önü: iki kule, orta nef, gül pencere */
  A.push([b,30,3.4,2.2,13,12,4,0x3a3632],[b,30,9.6,2.6,9.5,3.4,3,0x35312e]);for(const q of[-1,1]){A.push([b,30+q*8.2,5,2.4,3.6,16,3.8,0x3f3b36],[co,30+q*8.2,16,2.4,2.3,6.4,2.3,0x26262b],[b,30+q*8.2,13,2.4,4.1,.5,4.3,0x2f2c29],[b,30+q*5.6,4,4.5,.7,9,.9,0x47423b],[b,30+q*2.4,4,4.5,.6,9,.8,0x47423b]);for(const k of[-1,1])A.push([co,30+q*8.2+k*1.75,14.4,4.2,.34,2.2,.34,0x2a292c]);}
  A.push([co,30,14.4,2.6,1.6,6.6,1.6,0x26262b],[c,30,8.4,4.3,2.1,.4,2.1,0x4d473f,PI/2]);
  {const n0=I.c.length;for(let i=0;i<10;i++){const w=i*PI/5;I.yuz(30+Math.sin(w)*1.15,8.4+Math.cos(w)*1.15,4.54,.5,.5,0,.62,.4,.2);}I.yuz(30,8.4,4.54,.8,.8,0,.8,.52,.24);for(const q of[-1,1])for(let j=0;j<3;j++)I.yuz(30+q*8.2,4+j*3.4,4.34,.6,1.7,0,.5,.34,.18);I.R.push({x:30,z:5,a:n0,n:I.c.length-n0,k:1,h:1,kt:1});}
  /* Duvar: iki sıra taş, üstünde kazılı satırlar, dipte mum sekisi */
  A.push([b,30,2.2,6.2,21,4.6,.9,0x57514a],[b,30,4.7,6.25,21.6,.45,1.2,0x3d3934],[b,30,.34,6.95,21.4,.68,.9,0x443f39]);for(const q of[-1,0,1])A.push([b,30+q*10.4,2.6,6.35,.9,5.6,1.2,0x3d3934]);
  for(let r=0;r<7;r++)for(let i=0;i<34;i++){if(Math.abs(i-16.5)<1)continue;const L=.2+h(i,r)*.26;A.push([b,20.4+i*.58,3.95-r*.44,6.67,L,.06,.03,0x2a2623]);}
  /* saymanın masası: yüksek kürsü, defter, hokka */
  A.push([b,30,.62,8.35,1.5,1.24,.6,0x3a2a1c],[b,30,1.27,8.35,1.7,.08,.78,0x4c3724],[b,29.86,1.35,8.35,.62,.07,.5,0xb8aa88,.0,.04],[b,30.3,1.35,8.35,.36,.06,.48,0xa99b79,0,-.05],[c,30.7,1.38,8.2,.05,.14,.05,0x191715]);
  /* köprü ve sahanlık: korkuluk, kemer ayakları, ip */
  for(const q of[-1,1]){A.push([b,30+q*3.2,.4,52.4,.4,.9,9.2,0x4a443d],[b,30+q*3.2,.9,52.4,.56,.14,9.3,0x57514a]);for(let i=0;i<4;i++)A.push([b,30+q*3.2,.7,48.8+i*2.4,.6,1.5,.5,0x3e3a37],[co,30+q*3.2,1.7,48.8+i*2.4,.3,.6,.3,0x2f2c29]);}
  for(let i=0;i<3;i++)A.push([b,30,-6,50+i*3,5.2,10,1,0x35312d]);A.push([b,30,-4,60.4,12.2,7.4,7.2,0x332f2b]);
  for(const[x,z,w,d]of[[24,60.4,.4,7],[36,60.4,.4,7],[30,63.9,12.3,.4],[25.4,57.1,2.8,.4],[34.6,57.1,2.8,.4]])A.push([b,x,.36,z,w,.8,d,0x4a443d],[b,x,.8,z,w+.14,.12,d+.14,0x57514a]);
  A.push([c,30,.12,61.4,.34,.1,.34,0x857450],[c,30,.2,61.4,.24,.1,.24,0x9a8860],[b,28.7,1.2,62.4,.18,2.4,.18,AH[0]],[b,28.7,2.3,62.4,1.3,.1,.14,AH[1]]);
  /* çarşının güney korkuluğu */for(const[x,w]of[[22,9.6],[38,9.6]])A.push([b,x,.36,48,w,.8,.36,0x4a443d],[b,x,.8,48,w+.1,.12,.5,0x57514a]);for(const[x,w]of[[21.4,11],[38.6,11]])A.push([b,x,.3,21,w,.7,.36,0x4a443d],[b,x,.68,21,w+.1,.12,.5,0x57514a]);
  /* çarşı: ekmek tezgâhı, çamaşır ipi, kum yığını, kuyu yerine sarnıç */
  {const x=19.6,z=43;A.push([b,x,.5,z,2.6,1,1.1,AH[1]],[b,x,1.03,z,2.8,.08,1.3,0x55402b]);for(const q of[-1,1])A.push([b,x+q*1.25,1.3,z+.5,.1,2.6,.1,AH[0]],[b,x+q*1.25,1.45,z-.5,.1,2.9,.1,AH[0]]);A.push([b,x,2.74,z,3,.07,1.7,0x5e3c2c,-.26]);for(let i=0;i<7;i++)A.push([s,x-1+i*.33,1.16,z+(i%2?.18:-.16),.17,.11,.13,[0xa9743c,0x96622f][i%2]]);}
  A.push([b,36.4,1.2,46.9,.12,2.4,.12,AH[0]],[b,41.6,1.2,46.9,.12,2.4,.12,AH[0]],[b,39,2.3,46.9,5.2,.03,.03,0x9a8860]);for(let i=0;i<5;i++)A.push([b,37.2+i*.92,1.72+h(i,4)*.12,46.9,.7,1.1-h(i,5)*.3,.04,[0x8c8474,0x6f6a62,0x7b5a48,0x867d6d,0x5b6266][i]]);
  for(let i=0;i<9;i++)A.push([s,39.4+h(i,6)*2,.2,36.4+h(i,7)*1.2,.7+h(i,8)*.5,.42,.6,[0x6d6250,0x776b57][i%2]]);for(let i=0;i<4;i++)A.push([s,37.6+i*.02,.22+i*.26,36.2,.42,.2,.28,0x7d705a]);
  A.push([c,30,.45,42.4,1.5,.9,1.5,0x4a443d],[c,30,.92,42.4,1.6,.14,1.6,0x57514a],[c,30,.94,42.4,1.24,.12,1.24,0x1c2f33]);
  /* fener direkleri */for(const[x,z]of FENER){A.push([c,x,1.3,z,.07,2.6,.07,0x2b2826],[c,x,.12,z,.2,.24,.2,0x35312d],[b,x,2.62,z,.44,.06,.44,0x2b2826],[co,x,3.22,z,.32,.3,.32,0x2b2826]);for(const q of[-1,1])for(const k of[-1,1])A.push([b,x+q*.17,2.85,z+k*.17,.03,.46,.03,0x2b2826]);const n0=I.c.length;for(let i=0;i<4;i++)I.yuz(x+Math.sin(i*PI/2)*.1,2.84,z+Math.cos(i*PI/2)*.1,.22,.36,i*PI/2,.34,.86,.78);I.R.push({x,z,a:n0,n:I.c.length-n0,k:1,h:1,f:1});}
  /* zemin: yalnız yürünen kare; kenarda aşağı inen taş yüz */
  const P0=[],C0=[],U0=[],var_=(x,y)=>ALAN.some(q=>x>=q[0]&&x<q[0]+q[2]&&y>=q[1]&&y<q[1]+q[3]),yz=(q,k,u)=>{for(const i of[0,1,2,0,2,3]){P0.push(...q[i]);C0.push(k*.96,k*.94,k*.9);U0.push(...u[i]);}};
  for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(var_(x,y)){const k=.5+.22*h(x,y)+(x>28&&x<32?.08:0);yz([[x,0,y],[x,0,y+1],[x+1,0,y+1],[x+1,0,y]],k,[[x/4,y/4],[x/4,(y+1)/4],[(x+1)/4,(y+1)/4],[(x+1)/4,y/4]]);if(!var_(x,y+1))yz([[x,0,y+1],[x,-5,y+1],[x+1,-5,y+1],[x+1,0,y+1]],.24,[[x/4,0],[x/4,1.2],[(x+1)/4,1.2],[(x+1)/4,0]]);if(!var_(x+1,y))yz([[x+1,0,y+1],[x+1,-5,y+1],[x+1,-5,y],[x+1,0,y]],.2,[[y/4,0],[y/4,1.2],[(y+1)/4,1.2],[(y+1)/4,0]]);if(!var_(x-1,y))yz([[x,0,y],[x,-5,y],[x,-5,y+1],[x,0,y+1]],.2,[[y/4,0],[y/4,1.2],[(y+1)/4,1.2],[(y+1)/4,0]]);}
  const Z0=new THREE.BufferGeometry();Z0.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));Z0.setAttribute('color',new THREE.Float32BufferAttribute(C0,3));Z0.setAttribute('uv',new THREE.Float32BufferAttribute(U0,2));Z0.computeVertexNormals();
  return G={tas:KIR718.paint(A),zemin:Z0,I};}
 /* sekideki mumlar: her on ölüye bir mum, en çok 240 */
 function mumG(top){const n=kl(Math.round(top/10),3,240),A=[],I=isik();for(let i=0;i<n;i++){const x=20.2+h(i,11)*19.6,z=6.68+h(i,12)*.55,u=.1+h(i,13)*.24;if(Math.abs(x-30)<.7)continue;A.push([RG.cyl,x,.68+u/2,z,.045,u,.045,[0xb5a884,0xa39671,0x8f8362][i%3]]);if(h(i,14)<.72){const y=.68+u+.07;I.yuz(x,y,z,.05,.13,0,1,.72,.3);I.yuz(x,y,z,.05,.13,PI/2,1,.72,.3);}}if(!A.length)A.push([RG.cyl,21,.75,6.9,.045,.14,.045,0xb5a884]);return{tas:KIR718.paint(A),I};}
 let ZM=null;const zm=()=>{if(!ZM){const f=actMats('town').floor[0];ZM=new THREE.MeshLambertMaterial({vertexColors:true,map:f&&f.map||null});}return ZM;};
 function yerles(z,top){const g=kur(),M=[];const ko=(q,m,ad)=>{const o=new THREE.Mesh(q,m);o.name=ad;o.userData.keep12=1;z.group.add(o);M.push(o);return o;};
  const t=ko(g.tas,KIR718.mt(),'sehir1141');t.receiveShadow=true;t.castShadow=!LOW;ko(g.zemin,zm(),'zemin1141').receiveShadow=true;
  const ig=g.I.geo(),im=ko(ig,GECE1103.yan(),'isik1141'),m=mumG(top);ko(m.tas,KIR718.mt(),'mum1141');if(m.I.p.length)ko(m.I.geo(),GECE1103.yan(),'alev1141');
  const ip=ko(KIR718.paint([[RG.cyl,30,12,61.4,.045,24,.045,0x9a8860]]),KIR718.mt(),'ip1141');ip.userData.dyn=1;
  const S={z,ig,ip,ilk:Float32Array.from(ig.attributes.color.array),R:g.I.R.map(q=>Object.assign({},q)),M,L:[]};
  for(const[x,y]of FENER){const l={x,y:3,z:y,c:0x86d8c4,i:1.5,r:10};z.lights.push(l);S.L.push(l);}z.lights.push({x:30,y:2.2,z:9,c:0xffa850,i:2.1,r:11,fl:1},{x:30,y:4,z:59,c:0x7f9ac0,i:1.1,r:11});
  return S;}
 /* pencereler: hedef parlaklığa yavaş gider; yalnız değişen ev yazılır */
 function isikTik(S,dt){/* ip kameranın önünden geçmesin */S.ip.visible=P.z>54;let y=0;const a=S.ig.attributes.color,c=a.array;let f=0;for(const r of S.R){if(Math.abs(r.k-r.h)>.004){r.k+=(r.h-r.k)*Math.min(1,dt*(r.h<r.k?5:1.2));if(Math.abs(r.k-r.h)<.01)r.k=r.h;for(let i=r.a;i<r.a+r.n;i++)c[i]=S.ilk[i]*r.k;y=1;}if(r.f){if(S.L[f])S.L[f].i=1.5*r.k;f++;}}if(y)a.needsUpdate=true;}
 return{W,H,ALAN,FENER,yerles,isikTik,kur,kl};
})();
