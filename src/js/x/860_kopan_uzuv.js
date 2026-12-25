/* 860 · Kopan Uzuv: patronun kolunu koparırsın, o kolun saldırısı dövüşten çıkar, kol birkaç vuruşluk silahın olur (silah yarısı 861).
   Nasıl kopar · Patronda tek işaret var: 17'nin Zayıf Nokta parıltısı artık patronun koparılabilir uzvunun üstünde durur, halkasının üç dilimi üç çatlaktır.
     Parlayan uzva vuruş bir çatlak, sersemken vuruş hızlı, olağan vuruş yavaş işler. İki çatlakta uzuv sarkar, üçüncüde kopar.
   Ne biter · TAB'daki `pat` listesi patronun hamle havuzundan çıkar (e.d kopyalanır, BOSS tablosu değişmez). Hask ve Gisli'nin elle yazılmış hamleleri aşağıda ayrı bağlanır.
   Gövde · 760'ın tek derisi: uzvun üçgenleri dizinden çıkar, aynı üçgenler düz duruşa pişirilip silah ağı olur. Köşe verisi paylaşılır, patron yine tek çizim.
   Işık yok, oyun kaydı yok. Kapatma: Ayarlar'daki Kopan uzuv satırı (SET.uzuv860) ya da ?c860=0. 760 kapalıysa (eski gövde) çalışmaz. */
const UZUV860=(()=>{
 const AK=acik710(860),PI=Math.PI,H2=PI/2,on=()=>AK&&SET.uzuv860!==false,T6=(a,b)=>T16(a,b);
 const sakin=()=>!!(SET.nf12||KOR182.reduce.matches),fx=()=>FX13.on&&!SET.nf12&&fxLv110()>0,az=()=>!!(LOW||MOBILE||MID);
 const S={n:0,cat:0,L:[],Y:[],err:null,ip:0};
 /* k: kök kemik · kem: birlikte kopan kemikler · kes: pazunun ne kadarı gövdede kalır · don: [dirsek, bilek] silah duruşu · ka: güdük yarıçapı (kemik birimi) · boy: eldeki uzunluk (m)
    pat: biten hamleler · el/r/arc/m: silahın öğesi, erimi, açısı, gücü · kor: kopuk yüzün rengi */
 const kol=(y,ek)=>['arm'+y,'elb'+y,'hand'+y,...(ek||[])],HZ=H2+.18;
 const TAB={
  king:[{k:'armR',ad:['Kılıç kolu','Sword arm'],bit:['Kılıç savuruşu ve kılıç dalgası bitti.','No more sword cleave or sword wave.'],pat:['cleave','wave'],kem:kol('R'),kes:.42,don:[-.18,HZ],ka:.088,boy:2.35,el:'phys',r:3.7,arc:2.5,m:1,kor:0xff8a3a,tip:'kilic'},
        {k:'armL',ad:['Sol kolu','Left arm'],bit:['Kül yağmuru ve asker çağrısı bitti.','No more ash rain or summons.'],pat:['rain','summon'],kem:kol('L'),kes:.38,don:[-.30,-.1],ka:.085,boy:1.25,el:'phys',r:3.0,arc:2.2,m:.92,kor:0xff8a3a,tip:'kol'}],
  nun:[{k:'armR',ad:['Buhurdan kolu','Censer arm'],bit:['Sarmal ve zehirli su bitti.','No more spirals or pools.'],pat:['spiral','pools'],kem:kol('R'),kes:.38,don:[-.1,0],ka:.058,boy:1.95,el:'cold',r:3.4,arc:2.4,m:1,kor:0x7fe8d8,tip:'asa'},
       {k:'armL',ad:['Sol kolu','Left arm'],bit:['Boğulmuşları çağıramaz, halka atamaz.','No more drowned or rings.'],pat:['summon','ring'],kem:kol('L'),kes:.38,don:[-.35,-.1],ka:.058,boy:1.2,el:'cold',r:2.9,arc:2.2,m:.9,kor:0x7fe8d8,tip:'kol'}],
  kok:[{k:'armR',ad:['Kök kolu','Root arm'],bit:['Yere vuruşu ve kök yarığı bitti.','No more slam or root lines.'],pat:['slam','line'],kem:kol('R'),kes:.36,don:[-.2,0],ka:.15,boy:1.85,el:'phys',r:3.5,arc:2.4,m:1.05,kor:0xb8e060,tip:'agir'},
       {k:'head',tac:1,yan:'L',ad:['Dal boynuzu','Branch antler'],bit:['Kök yağmuru ve kurt çağrısı bitti.','No more root rain or wolves.'],pat:['rain','summon'],kem:['head'],ka:.075,boy:1.6,el:'phys',r:3.3,arc:2.6,m:1,kor:0xb8e060,tip:'kol'}],
  smith:[{k:'armR',ad:['Çekiç kolu','Hammer arm'],bit:['Çekiç darbesi, lav yarığı ve sıçrama bitti.','No more hammer slam, lava lines or leap.'],pat:['slam','line','leap'],kem:kol('R'),kes:.40,don:[-.18,HZ],ka:.10,boy:1.95,el:'fire',r:3.4,arc:2.3,m:1.1,kor:0xff7a20,tip:'agir'},
         {k:'armL',ad:['Sol kolu','Left arm'],bit:['Hücumu ve lav gölleri bitti.','No more charge or lava pools.'],pat:['charge','pools'],kem:kol('L'),kes:.38,don:[-.30,-.1],ka:.10,boy:1.25,el:'fire',r:2.9,arc:2.2,m:.92,kor:0xff7a20,tip:'kol'}],
  bishop:[{k:'armR',ad:['Asa kolu','Staff arm'],bit:['Işık halkası, patlama ve dalga bitti.','No more rings, nova or wave.'],pat:['ring','nova','wave'],kem:kol('R'),kes:.38,don:[-.1,PI],ka:.062,boy:1.95,el:'light',r:3.6,arc:2.4,m:1,kor:0xd8a0ff,tip:'asa'},
          {k:'armL',ad:['Kutsayan kolu','Blessing arm'],bit:['Hayalet çağrısı ve ışık gölleri bitti.','No more wraiths or pools of light.'],pat:['summon','pools'],kem:kol('L',['yenA']),kes:.38,don:[-.3,-.1],ka:.062,boy:1.2,el:'light',r:2.9,arc:2.2,m:.9,kor:0xd8a0ff,tip:'kol'}],
  ash_hask:[{k:'armR',ad:['Topuz kolu','Mace arm'],bit:['Topuz savuruşu bitti.','No more mace sweep.'],pat:['sweep'],kem:kol('R'),kes:.36,don:[-.18,HZ],ka:.135,boy:1.8,el:'phys',r:3.3,arc:2.3,m:1.05,kor:0xff8a3a,tip:'agir'},
            {k:'armL',ad:['Fener kolu','Lantern arm'],bit:['Kül yağmuru bitti.','No more falling ash.'],pat:['ash'],kem:kol('L',['fener']),kes:.36,don:[-.2,-.1],ka:.135,boy:1.35,el:'fire',r:2.9,arc:2.3,m:.95,kor:0xff8a3a,tip:'kol'}],
  ash_gisli:[{k:'armR',ad:['Zincir kolu','Chain arm'],bit:['Zincir savuruşu bitti.','No more chain sweep.'],pat:['zincir'],kem:kol('R'),kes:.38,don:[-.3,-.1],ka:.075,boy:1.25,el:'phys',r:2.9,arc:2.2,m:.95,kor:0xff8a3a,tip:'kol'},
             {k:'agir',yan:'L',ad:['Kuyu ağırlığı','Well weight'],bit:['Üstüne ağırlık düşüremez.','No more falling weights.'],pat:['agirlik'],kem:['agir'],ka:.05,boy:1.75,el:'phys',r:3.5,arc:6.4,m:1.1,kor:0xffc070,tip:'gulle'}]};
 const aday=e=>!!(e&&!e.dead&&(e.boss||e.lord||e.k557)&&!e.ally&&!e.summon&&e.pvp==null&&e.rig&&e.rig.y760);

 /* ---------- gövde: uzvun üçgenleri ---------- */
 const KES=new Map(),GT=new Map();
 const kay=g=>{for(const K of YONTU760.GEO.values())if(K.G===g)return K;return null;};
 /* her uzuv için 1 işaretli üçgen listesi. Kol: ağırlığın yarısı uzuvda ve kesim çizgisinin altında. Boynuz: başa bağlı, tepeyi aşan parçalar */
 function secim(K,d){const id=K.G.uuid+d.k;if(KES.has(id))return KES.get(id);
  if(K.kem){/* 1135: kesik modelde hazır, üçgenler parçaya göre sıralı */const T=new Uint8Array(K.G.index.count/3),M=K.D.M,p=M.par.findIndex(q=>q[0]===d.k);let say=0;if(p>0)for(const i of KEM1135.alt(M,p)){const[o,s]=K.par[i];T.fill(1,o/3,(o+s)/3);say+=s/3;}const o={T,say,K,d};KES.set(id,o);return o;}
  const G=K.G,ix=G.index.array,n=G.attributes.position.count,P0=G.attributes.position.array,si=G.attributes.skinIndex.array,sw=G.attributes.skinWeight.array,S0=new Set(d.kem.map(b=>K.B.indexOf(b)).filter(i=>i>=0)),J=K.J,iy=new Uint8Array(n),ust=K.B.indexOf(d.k),T=new Uint8Array(ix.length/3);
  for(let v=0;v<n;v++){let t=0,a=0;for(let k=0;k<4;k++)if(S0.has(si[v*4+k])){t+=sw[v*4+k];if(si[v*4+k]!==ust)a+=sw[v*4+k];}iy[v]=a>.5?2:t>.5?1:0;}/* 2: dirsekten aşağısı ya da eldeki; asanın kesim çizgisini aşan ucu da kolla gider */
  if(d.tac){/* bağlı parçalar: tepe noktası yüksek olan boynuzdur, saç ve yüz kalır */
   const f=new Int32Array(n);for(let i=0;i<n;i++)f[i]=i;const bul=a=>{while(f[a]!==a){f[a]=f[f[a]];a=f[a];}return a;};for(let t=0;t<ix.length;t+=3){const a=bul(ix[t]);f[bul(ix[t+1])]=a;f[bul(ix[t+2])]=a;}
   const y=new Float32Array(n).fill(-9),x=new Float32Array(n),yj=J.head[1],xj=J.head[0];for(let v=0;v<n;v++){const r=bul(v),Y=P0[v*3+1]-yj;if(!iy[v])y[r]=-99;else if(y[r]>-50&&Y>y[r]){y[r]=Y;x[r]=P0[v*3]-xj;}}
   for(let t=0;t<ix.length;t+=3){const r=bul(ix[t]);if(y[r]>.31)T[t/3]=x[r]<0?1:2;}}
  else{const A=J[d.k],E=J['elb'+d.k.slice(3)],al=d.kes!=null&&E?A[1]-(A[1]-E[1])*d.kes:1e9;for(let t=0;t<ix.length;t+=3){let k=0;for(let q=0;q<3;q++){const v=ix[t+q];if(iy[v]>1||iy[v]&&P0[v*3+1]<al)k++;}if(k===3)T[t/3]=1;}}
  let say=0;for(const q of T)if(q)say++;const o={T,say,K,d};KES.set(id,o);return o;}
 /* patronda kalan gövde: aynı köşeler, uzuvsuz dizin. Aynı kopuş kümesi bir kez kurulur */
 function kalan(K,L,X){const id=K.G.uuid+L.map(d=>d.k).sort().join()+(X&&X.length?'+'+X.map(x=>x.p.id).sort().join():'');let g=GT.get(id);if(g)return g;const ix=K.G.index.array,A=L.map(d=>secim(K,d).T),kb=X&&X.length?PARCA704.kabuk(K).kok:null,I=[];for(let t=0;t<ix.length;t+=3){const q=t/3;let v=0;if(kb)for(const x of X)if(x.q.kok.has(kb[ix[t]])){v=1;break;}if(!v)for(const T of A)if(T[q]){v=1;break;}if(!v)I.push(ix[t],ix[t+1],ix[t+2]);}
  g=new THREE.BufferGeometry();for(const a in K.G.attributes)g.setAttribute(a,K.G.attributes[a]);g.setIndex(new THREE.BufferAttribute(new K.G.index.array.constructor(I),1));g.boundingSphere=K.G.boundingSphere;g.boundingBox=K.G.boundingBox;g.dispose=function(){};GT.set(id,g);return g;}
 /* 704 (parça kır) ile ortak gövde: uzvun içinde kalan parça (kılıç, çekiç, asa, fener) ayrıca kırılmaz, uzuvla birlikte kopar ve nişanı uzuvdan gelir.
    Uzuv dışı parçalar (taç, duvak, hale) 704'te kalır; iki taraftan çıkanlar tek dizinde birleşir */
 const ORT=new Map(),kirik=e=>e.p704?e.p704.L.filter(x=>x.kirik):[];
 function ortak(K,x,d){const id=K.G.uuid+d.k+x.p.id;if(ORT.has(id))return ORT.get(id);const ix=K.G.index.array,kb=PARCA704.kabuk(K).kok,T=secim(K,d).T;let n=0,m=0;for(let t=0;t<ix.length;t+=3)if(x.q.kok.has(kb[ix[t]])){n++;if(T[t/3])m++;}const v=n>0&&m/n>.6;ORT.set(id,v);return v;}
 function parcalar(e,U){if(typeof PARCA704==='undefined'||!PARCA704.on())return;const R=PARCA704.kur(e);if(!R||R.K!==U.K)return;R.L=R.L.filter(x=>{if(x.kirik)return true;const u=U.L.find(q=>ortak(U.K,x,q.d));if(!u)return true;(u.nis=u.nis||[]).push(x.p.id);if(x.ov){e.rig.root.remove(x.ov);x.ov.material.dispose();x.ov=null;}return false;});}
 function ort(e){const U=e.uz860,r=e.rig,X=kirik(e);U.kn=X.length;if(!U.n)return;const g=kalan(U.K,U.L.filter(x=>x.kop).map(x=>x.d),X);r.y760.geometry=g;if(r.yo760)r.yo760.geometry=g;}
 /* patron hamlesiz kalmaz: her şeyi kopmuşsa uzuv istemeyen bir hamle bulur */
 function havuz(e){if(!e.d.pat||!e.bit860)return;let L=e.d.pat.filter(p=>!e.bit860.includes(p));if(!L.length)L=[['slam','rain','nova','blink'].find(p=>!e.bit860.includes(p))||'slam'];if(L.length!==e.d.pat.length||L[0]!==e.d.pat[0])e.d=Object.assign({},e.d,{pat:L});}
 /* silah ağı: uzuv düz duruşa pişer, tutulan yer başlangıçta, ucu +z'de */
 const M1=new THREE.Matrix4(),M2=new THREE.Matrix4(),V=new THREE.Vector3(),V2=new THREE.Vector3();
 const don=(j,a)=>new THREE.Matrix4().makeTranslation(j[0],j[1],j[2]).multiply(M1.makeRotationX(a)).multiply(M2.makeTranslation(-j[0],-j[1],-j[2]));
 function silah(K,d){const q=secim(K,d);if(q.G)return q;const G=K.G,J=K.J,A=J[d.k],ix=G.index.array,at=G.attributes,si=at.skinIndex.array,sw=at.skinWeight.array,MB=K.B.map(()=>new THREE.Matrix4());let F;
  if(d.tac){F=new THREE.Matrix4().makeRotationX(H2).multiply(new THREE.Matrix4().makeRotationZ(-.82)).multiply(new THREE.Matrix4().makeTranslation(-A[0]+.07,-A[1]-.20,-A[2]+.07));}
  else if(d.k==='agir')F=new THREE.Matrix4().makeRotationX(-H2).multiply(new THREE.Matrix4().makeTranslation(-A[0],-A[1]+.10,-A[2]-.14));
  else if(K.kem){/* 1135: kol modelde bükük durur; önce kendi çerçevesine alınır (aşağı sarkan kol), dirsek ve bilek silah duruşuna döner */const y=d.k.slice(3),L=n=>new THREE.Matrix4().multiplyMatrices(new THREE.Matrix4().makeTranslation(...J[n]),K.dn[n]).invert(),bo=(a,b)=>Math.hypot(J[a][0]-J[b][0],J[a][1]-J[b][1],J[a][2]-J[b][2]),ua=bo(d.k,'elb'+y),fa=bo('elb'+y,'hand'+y),tr=(l,a)=>new THREE.Matrix4().makeTranslation(0,-l,0).multiply(M1.makeRotationX(a)),e0=tr(ua,d.don[0]),h0=e0.clone().multiply(tr(fa,d.don[1])),a1=L(d.k),e1=e0.multiply(L('elb'+y)),h1=h0.multiply(L('hand'+y));
   K.B.forEach((b,i)=>{b=b.replace(/\++$/,'');MB[i].copy(b===d.k?a1:b==='elb'+y?e1:h1);});F=new THREE.Matrix4().makeRotationX(-H2).multiply(new THREE.Matrix4().makeTranslation(0,ua*d.kes+.10,0));}
  else{const y=d.k.slice(3),E=J['elb'+y],H=J['hand'+y],e1=don(E,d.don[0]),h1=e1.clone().multiply(don(H,d.don[1])),kes=(A[1]-E[1])*d.kes;
   K.B.forEach((b,i)=>{if(b==='elb'+y||b==='yenA'||b==='fener')MB[i].copy(e1);else if(b==='hand'+y||b==='buh')MB[i].copy(h1);});F=new THREE.Matrix4().makeRotationX(-H2).multiply(new THREE.Matrix4().makeTranslation(-A[0],-A[1]+kes+.10,-A[2]));}
  const MF=MB.map(m=>new THREE.Matrix4().multiplyMatrices(F,m).elements),m=new Map(),ve=[],I=[],al=d.tac?1:0;for(let t=0;t<q.T.length;t++){if(!q.T[t]||al&&q.T[t]!==1)continue;for(let k=0;k<3;k++){const v=ix[t*3+k];if(!m.has(v)){m.set(v,ve.length);ve.push(v);}I.push(m.get(v));}}
  const g=new THREE.BufferGeometry(),n=ve.length,P1=new Float32Array(n*3),N1=new Float32Array(n*3);let uz=0;
  for(let i=0;i<n;i++){const v=ve[i],x=at.position.array[v*3],y=at.position.array[v*3+1],z=at.position.array[v*3+2],a=at.normal.array[v*3],b=at.normal.array[v*3+1],c=at.normal.array[v*3+2];
   for(let k=0;k<4;k++){const w=sw[v*4+k];if(!w)continue;const e=MF[si[v*4+k]];for(let r=0;r<3;r++){P1[i*3+r]+=w*(e[r]*x+e[4+r]*y+e[8+r]*z+e[12+r]);N1[i*3+r]+=w*(e[r]*a+e[4+r]*b+e[8+r]*c);}}uz=Math.max(uz,P1[i*3+2]);}
  g.setAttribute('position',new THREE.BufferAttribute(P1,3));g.setAttribute('normal',new THREE.BufferAttribute(N1,3));for(const[a,w]of[['uv',2],['color',4],['aG',1],['aM',1]]){if(!at[a])continue;const A0=at[a].array,B=new Float32Array(n*w);for(let i=0;i<n;i++)for(let c=0;c<w;c++)B[i*w+c]=A0[ve[i]*w+c];g.setAttribute(a,new THREE.BufferAttribute(B,w));}
  g.setIndex(I);g.computeBoundingSphere();g.dispose=function(){};q.G=g;q.uz=Math.max(.2,uz);q.tri=I.length/3;return q;}

 /* ---------- kopuk yüz ve çatlak bandı: ortak iki geometri, birim yarıçap, -y yönü dışarı ---------- */
 let GK=null,GB=null,MK=null;const hs=(a,b)=>{const x=Math.sin(a*127.1+b*311.7+3.3)*43758.5453;return x-Math.floor(x);};
 const geo=(p,c)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.dispose=function(){};return g;};
 function kopukGeo(){if(GK)return GK;const p=[],c=[],n=11,R=i=>{const a=i/n*PI*2;return[Math.sin(a)*(1.02+.12*hs(i%n,1)),.16*hs(i%n,2),Math.cos(a)*(1.02+.12*hs(i%n,1))];},O=[1,.86,.55],K1=[.42,.10,.05],S1=[.05,.022,.018];
  for(let i=0;i<n;i++){const a=R(i),b=R(i+1),m=[(a[0]+b[0])*.29,-.10-.1*hs(i,4),(a[2]+b[2])*.29];p.push(...a,...b,...m);c.push(...S1,...S1,...K1);p.push(...m,0,-.22,0,...a);c.push(...K1,...O,...S1);p.push(...m,...b,0,-.22,0);c.push(...K1,...S1,...O);
   if(i%2===0){const u=.5+.8*hs(i,5);p.push(...a,...b,(a[0]+b[0])*.62,-u,(a[2]+b[2])*.62);c.push(...S1,...S1,...K1);}}
  for(let i=0;i<6;i++){const a=i/6*PI*2,b=(i+1)/6*PI*2,r=.27;p.push(Math.sin(a)*r,-.05,Math.cos(a)*r,Math.sin(b)*r,-.05,Math.cos(b)*r,.09,-1.05,.04);c.push(.55,.46,.34,.55,.46,.34,1,.93,.76);}return GK=geo(p,c);}
 function bantGeo(){if(GB)return GB;const p=[],c=[],n=22,q=i=>{const a=i%n/n*PI*2,y=(i%2?.30:-.26)*(.55+.9*hs(i%n,7)),r=1.06;return[[Math.sin(a)*r,y+.13+.1*hs(i%n,8),Math.cos(a)*r],[Math.sin(a)*r,y-.13,Math.cos(a)*r]];};for(let i=0;i<n;i++){const[a,b]=q(i),[d,e]=q(i+1);p.push(...a,...b,...d,...b,...e,...d);const x=[1,.9,.62],y=[.9,.42,.16];c.push(...x,...y,...x,...y,...y,...x);}return GB=geo(p,c);}
 const kor=(g,col,k)=>{const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,toneMapped:false,color:new THREE.Color(col).lerp(new THREE.Color(0xffffff),.35).multiplyScalar(k||1.5)}));m.userData.ol=1;m.userData.noOl=1;m.userData.sock=1;m.castShadow=false;m.frustumCulled=false;return m;};

 /* ---------- patronun uzuv defteri ---------- */
 function kur(e){if(e.uz860!==undefined)return e.uz860;const r=e.rig,L=TAB[r.p760],K=L&&kay(r.y760.geometry);if(!K)return null;
  const Q=L.filter(d=>K.J[d.k]&&secim(K,d).say>30).map((d,i)=>({d,p:0,st:0,kop:0}));const U=e.uz860=Q.length?{K,L:Q,a:null,n:0,di:0,kn:0}:null;if(U)try{parcalar(e,U);U.kn=kirik(e).length;}catch(x){S.err=String(x&&x.stack||x);console.warn('860 parça',x);}return U;}
 const yan=d=>d.yan||d.k.slice(3);
 /* tek etkin uzuv: başlanan biter. İlk seçim oyuncunun durduğu yana göre */
 function etkin(e){const U=e.uz860;if(!U)return null;if(U.a&&!U.a.kop)return U.a;const L=U.L.filter(u=>!u.kop);if(!L.length)return U.a=null;const w=e.rig.yaw?e.rig.yaw.rotation.y:e.face||0,x=(P.x-e.x)*Math.cos(w)-(P.z-e.z)*Math.sin(w);return U.a=L.find(u=>yan(u.d)===(x<0?'L':'R'))||L[0];}
 const N=(e,n)=>e.rig.B760&&e.rig.B760.N[n];
 /* uzvun dünyadaki yeri: işaret, patlama ve damlama burayı kullanır. k: 0 kopma yeri, 1 uzvun ortası */
 const ust=(K,d)=>{const a=K.J[d.k],b=K.J['elb'+d.k.slice(3)];return K.kem?Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]):a[1]-b[1];};
 function yer(e,d,k,out){const o=N(e,d.k);if(!o)return out.set(e.x,1.4*(e.d.sc||1),e.z);const K=e.uz860.K;if(d.tac)out.set(-.05-.25*k,.24+.20*k,-.08);else if(d.k==='agir')out.set(0,-.12-.75*k,.14);else if(k)return N(e,'elb'+d.k.slice(3)).getWorldPosition(out);else out.set(0,-ust(K,d)*d.kes,0);return o.localToWorld(out);}
 function bant(e,u){const o=N(e,u.d.k);if(!o)return;if(!u.b){u.b=kor(bantGeo(),u.d.kor,1.8);const K=e.uz860.K,d=u.d;if(d.tac)u.b.position.set(0,.205,-.06);else if(d.k==='agir')u.b.position.set(0,-.10,.14);else u.b.position.set(0,-(K.J[d.k][1]-K.J['elb'+d.k.slice(3)][1])*d.kes,0);o.add(u.b);}const q=u.d.tac?.165:u.d.ka*1.18;u.b.scale.set(q,(u.st>1?.13:.075)*(u.d.ka>.1?1.4:1),q);}
 const KIP=()=>{S.ip++;msg(`<b style="color:#ffd9a0">${T6('Parlayan uzva vur.','Strike the glowing limb.')}</b> ${T6('Üç çatlakta kopar, o saldırısı biter, uzvu eline alırsın.','Three cracks tear it off: that attack ends and the limb is yours.')}`);};

 /* ---------- hasar uzva işler ---------- */
 ON.add('preHit',(e)=>{if(e.uz860)e.uzw860=e.wp>0?1:0;},-998,'uz860p');
 ON.add('hit',(e,s,dmg)=>{const U=e&&e.uz860;if(!U||e.dead||e.bag971||e.diz971||!on()||s.cosm||s.call||guestNet())return;if(U.n&&e.p704&&kirik(e).length!==U.kn){ort(e);havuz(e);}const u=etkin(e);if(!u)return;const x=dmg/Math.max(1,e.max),nk=e.uzw860&&!(e.wp>0);e.uzw860=0;
  u.p+=(nk?34:0)+(e.stun>0?Math.min(16,x*420):Math.min(12,x*200));const es=U.n?1.25:1,st=Math.min(3,Math.floor(u.p/es/33.4));
  if(st>=3&&(nk||e.stun>0||u.p>es*104))return kopar(e,u);const s2=Math.min(2,st);if(s2>u.st){u.st=s2;catla(e,u);}},-40,'uz860h');
 function catla(e,u){S.cat++;bant(e,u);yer(e,u.d,0,V);const c=hexArr(u.d.kor);bigMsg(T6(u.d.ad[0]+(u.st>1?' SARKIYOR':' ÇATLADI'),u.d.ad[1]+(u.st>1?' HANGS LOOSE':' CRACKED')),'#ffd9a0');if(u.st>1&&!e.rig.uz860)e.rig.uz860=u;
  CMB750.sars(.16);if(fx()){sparks(V.x,V.y,V.z,[c,[1,.9,.6]],az()?8:16,5,.45,.09,4);for(let i=0;i<(az()?3:7);i++)CMB750.kirik(V.x,V.y,V.z,CMB750.rr(-3,3),CMB750.rr(1,4),CMB750.rr(-3,3),i%2?0x6a5a48:0x3a2a22);}
  try{nz(.05,2300,.26,3,700);nz(.12,900,.2,1.4,240,'bandpass',.02);tone(150,.14,'triangle',.12,70);}catch(x){}}

 /* ---------- kopuş ---------- */
 const temizle=e=>{if(!Z||!Z.tele)return;/* uyarı döngüsünün içinden çağrılabilir: liste kare dışında kısalır (971 ile aynı) */const z=Z,L=z.tele.filter(o=>o.src===e&&o.own==='e'&&o.delay<1e9);if(L.length)after(0,()=>{z.tele=z.tele.filter(o=>!L.includes(o));});for(const o of L){o.delay=1e9;if(o.g){if(o.g.parent)o.g.parent.remove(o.g);o.g.traverse(m=>{if(m.material&&m.material.dispose)m.material.dispose();if(m.userData.own&&m.geometry)m.geometry.dispose();});}}};
 function kopar(e,u){const U=e.uz860,r=e.rig,d=u.d;if(u.kop)return;u.kop=1;u.p=100;U.n++;U.a=null;S.n++;r.uz860=null;
  let q;try{q=silah(U.K,d);yer(e,d,0,V);
   ort(e);
  }catch(x){S.err=String(x&&x.stack||x);console.warn('860 kopar',x);return;}
  if(u.b){if(u.b.parent)u.b.parent.remove(u.b);u.b=null;}
  /* güdük */const o=N(e,d.k),K=U.K;const gd=(x,y,z,rx,ry,rz,b)=>{const m=kor(kopukGeo(),d.kor);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.scale.setScalar(b);m.name='guduk860';o.add(m);};
  if(d.tac)for(const s of[-1,1])gd(s*.075,.20,-.06,PI,0,s*.35,d.ka);else if(d.k!=='agir')gd(0,-ust(K,d)*d.kes+.01,0,0,0,0,d.ka);
  /* o hamle havuzdan çıkar; tablo ortak olduğu için kopya */
  e.bit860=(e.bit860||[]).concat(d.pat);havuz(e);
  temizle(e);e.act=null;e.onAct=null;e.hitAt=null;e.charging=0;e.cd=Math.max(e.cd||0,1);if(e.rig.root.position.y>0)e.rig.root.position.y=0;e.ail.stunned=Math.max(e.ail.stunned||0,1.9);if(e.tm)e.tm.pat=1.1;e.wpT=R(7,10);
  const mt=r.y760.material.clone();if(mt.emissive)mt.emissive.setHex(0);if(mt.color)mt.color.setHex(0xffffff);mt.opacity=1;
  firlat(e,d,q,mt);S.L[S.L.length-1].nis=u.nis;sahne(e,d,V);
  const px=e.max*.05;e.hp=Math.max(1,e.hp-px);dmgNum(e.x,e.z,Math.round(px),d.el,true,2);
  after(.35,()=>bigMsg(T6(d.k==='agir'?'AĞIRLIK KOPTU':d.tac?'BOYNUZ KOPTU':'KOL KOPTU',d.k==='agir'?'THE WEIGHT TEARS FREE':d.tac?'ANTLER TORN OFF':'LIMB TORN OFF'),'#ffcf8a'));msg(`<b style="color:#ffcf8a">${T6(d.ad[0]+' koptu.',d.ad[1]+' torn off.')}</b> ${T6(d.bit[0],d.bit[1])}`);
  try{BK602.L.uzuv860=BK602.L.uzuv860||[['Onu… geri ver!','Give… that back!'],['Bir parçam eksildi. Öfkem değil.','A piece of me is gone. Not my wrath.'],['Al. Taşıyabilirsen taşı.','Take it. Carry it, if you can.']];after(.9,()=>{if(!e.dead)BK602.show(e,'uzuv860',true);});}catch(x){}
 }
 function sahne(e,d,v){const x=v.x,y=v.y,z=v.z,c=hexArr(d.kor),sc=e.d.sc||1;const dx=e.x-P.x,dz=e.z-P.z,l=Math.hypot(dx,dz)||1,ux=dx/l,uz=dz/l;
  hitstop(NET.on?.05:.16);CMB750.agir(.55);CMB750.yakin(.8,.65);CMB750.sars(.6);CMB750.dalga(x,z,12,1.2);rumble(.9,1,320);flashFx(x,y,z,d.kor,2.1,.28);
  if(!sakin()){const m=KESIK806.cizgi(x,y,z,-uz*.7,.7,ux*.7,ux,uz,1.5*sc,'flesh');S.Y.push({m,t:0});}
  if(fx()){const n=az()?16:34;for(let i=0;i<n;i++){const a=i*2.4,q=1.5+4.5*CMB750.rnd();PA.emit(x,y,z,Math.cos(a)*q,1+4*CMB750.rnd(),Math.sin(a)*q,.5+.6*CMB750.rnd(),.07+.07*CMB750.rnd(),i%3?c:[1,.9,.6],7,.8,0);if(i%2)PN.emit(x,y,z,Math.cos(a)*q*.7,.6+2.4*CMB750.rnd(),Math.sin(a)*q*.7,.8+.5*CMB750.rnd(),.16+.2*CMB750.rnd(),[.22,.17,.15],3,1.6,.8,.55);}
   for(let i=0;i<(az()?5:11);i++)CMB750.kirik(x,y,z,CMB750.rr(-5,5),CMB750.rr(2,6),CMB750.rr(-5,5),i%2?0x54443a:0x2a1c18);ringFx(e.x,e.z,d.kor,.4,2.5,.5);KG800.iz&&KG800.iz(x,z,2.6,1.4,CMB750.rnd()*6,4,.9);}
  try{/* kopma: lif lif yırtılma, kemik kırılması, derin düşüş, zincir gibi uzayan inilti */for(let i=0;i<5;i++)nz(.05,1500+i*520,.16,4,500,'bandpass',i*.035);nz(.10,2600,.34,2.4,420,'bandpass',.17);tone(210,.10,'square',.10,64,.17);tone(74,.7,'sine',.34,30,.19);nz(.5,300,.26,.8,70,'lowpass',.19);tone(196,1.1,'sawtooth',.045,88,.26);tone(147,1.2,'triangle',.07,61,.3);}catch(x0){}
  sfx('roar');}

 /* ---------- uçuş ve yerde bekleyiş ---------- */
 function inis(e){const A=Z.arena,ic=(x,z)=>!blocked(x,z,.45)&&(!A||dist(e.x,e.z,A.x,A.z)>A.r+1||dist(x,z,A.x,A.z)<A.r-1.7)&&!(typeof PRD715!=='undefined'&&(PRD715.bad(x,z)||PRD715.soon(x,z)));const a0=Math.atan2(P.x-e.x,P.z-e.z),d=dist(P.x,P.z,e.x,e.z);
  for(const[da,q]of[[.55,Math.max(2.6,Math.min(4.6,d+.4))],[-.55,Math.max(2.6,Math.min(4.6,d+.4))],[.95,3.4],[-.95,3.4],[0,Math.max(2.2,d*.55)],[1.6,3],[-1.6,3],[2.5,3],[3.14,3]]){const x=e.x+Math.sin(a0+da)*q,z=e.z+Math.cos(a0+da)*q;if(ic(x,z)&&losClear(e.x,e.z,x,z))return[x,z];}return[P.x,P.z];}
 function ag(d,q,mt,b){const g=new THREE.Group(),m=new THREE.Mesh(q.G,mt);m.userData.ol=1;m.userData.noOl=1;m.castShadow=!LOW;m.receiveShadow=false;m.frustumCulled=false;m.name='uzuv860';g.add(m);
  if(d.k!=='agir'){const k=kor(kopukGeo(),d.kor);k.position.z=-.10;k.rotation.x=H2;k.scale.setScalar(d.ka);g.add(k);}g.scale.setScalar(b);g.name='uzuvG860';return g;}
 let GH=null;
 function firlat(e,d,q,mt){const b=d.boy/q.uz,B=Math.min(b*1.9,(e.rig.y760.getWorldScale(V2).y||1)*1.0),g=ag(d,q,mt,B),[x1,z1]=inis(e);g.position.copy(V);scene.add(g);
  S.L.push({g,d,q,mt,e,z:Z,b,B,x0:V.x,y0:V.y,z0:V.z,x1,z1,t:0,yer:0,ad:e.name||'',a:CMB750.rnd()*6,h:null,l:null});}
 function kondu(o){o.yer=1;o.t=0;const y=gY10(o.x1,o.z1)||0;o.yy=y;o.g.position.set(o.x1,y+.16*Math.min(1.6,o.b),o.z1);o.g.rotation.set(.10,o.a,.5);o.g.scale.setScalar(o.b*1.12);
  if(!GH){const p=[],n=40;for(let i=0;i<n;i++){if(i%10>7)continue;const a=i/n*PI*2,b=(i+1)/n*PI*2,k=(r,t)=>[Math.sin(t)*r,0,Math.cos(t)*r];p.push(...k(.93,a),...k(1,a),...k(1,b),...k(.93,a),...k(1,b),...k(.93,b));}GH=new THREE.BufferGeometry();GH.setAttribute('position',new THREE.Float32BufferAttribute(p,3));GH.dispose=function(){};}
  /* turkuaz: oyuncunun olan (842'nin dili) */o.h=new THREE.Mesh(GH,new THREE.MeshBasicMaterial({color:0xd8cdb4,transparent:true,opacity:.9,depthWrite:false,side:THREE.DoubleSide,fog:false,toneMapped:false}));o.h.position.set(o.x1,y+.06,o.z1);o.h.renderOrder=904;o.h.frustumCulled=false;o.h.name='halka860';scene.add(o.h);
  o.l={x:o.x1,y:y+1.15,z:o.z1,t:T6(o.d.ad[0],o.d.ad[1]),sub:T6('Üstüne yürü, silahın olsun','Walk over it to wield it')};if(o.z.labels)o.z.labels.push(o.l);
  CMB750.sars(.22);sfx('slam');if(fx()){smoke(o.x1,.15,o.z1,az()?4:8,null,.7,.8,SURFACE_HAZE276);sparks(o.x1,.3,o.z1,[hexArr(o.d.kor)],az()?6:12,4,.4,.08,3);impactDecal(TEX.crack,o.x1,o.z1,2,0xffffff,.7,14);}}
 function kaldir(o){if(o.nis){const L=o.nis;o.nis=null;if(typeof NISAN705!=='undefined')for(const id of L)NISAN705.al(id);}scene.remove(o.g);if(o.h){scene.remove(o.h);o.h.material.dispose();o.h=null;}if(o.l){if(o.l.el){o.l.el.remove();o.l.el=null;}const i=o.z.labels?o.z.labels.indexOf(o.l):-1;if(i>=0)o.z.labels.splice(i,1);o.l=null;}const j=S.L.indexOf(o);if(j>=0)S.L.splice(j,1);}
 function kule(o,p){const q=p||o.g.position;if(fx())for(let i=0;i<(az()?10:22);i++)PN.emit(q.x+CMB750.rr(-.5,.5),q.y+CMB750.rr(0,.3),q.z+CMB750.rr(-.5,.5),CMB750.rr(-.4,.4),CMB750.rr(.4,1.3),CMB750.rr(-.4,.4),CMB750.rr(.7,1.3),CMB750.rr(.1,.22),[.36,.33,.3],-.3,.8,.6,.6);}

 /* ---------- işaretin dokusu: üç dilimli halka, dolan dilim çatlaktır ---------- */
 const DK=[];function isaret(n){if(DK[n])return DK[n];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.translate(64,64);x.lineCap='butt';
  const g=x.createRadialGradient(0,0,0,0,0,40);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.22,'rgba(255,232,170,.85)');g.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=g;x.fillRect(-64,-64,128,128);
  for(let i=0;i<3;i++){const a=-H2+i*PI*2/3+.13,b=-H2+(i+1)*PI*2/3-.13;x.lineWidth=15;x.strokeStyle='rgba(20,10,4,.55)';x.beginPath();x.arc(0,0,49,a-.04,b+.04);x.stroke();x.lineWidth=9;x.strokeStyle=i<n?'#ffffff':'rgba(255,205,120,.38)';x.beginPath();x.arc(0,0,49,a,b);x.stroke();}
  const t=new THREE.CanvasTexture(c);t.dispose=function(){};return DK[n]=t;}

 /* ---------- kare ---------- */
 let tara=0,dam=0;
 function isle(e,dt){const U=e.uz860;if(!U)return;const s=e.wpS,u=etkin(e);
  if(s&&u){if(s.u860!==u.st){s.u860=u.st;s.material.map=isaret(u.st);s.material.color.setHex(0xffffff);s.material.blending=THREE.NormalBlending;s.material.needsUpdate=true;s.renderOrder=907;if(S.ip<3&&!u.st&&!U.ip){U.ip=1;KIP();}}
   yer(e,u.d,.8,V);e.rig.root.worldToLocal(V);s.position.copy(V);const k=(1.28+(sakin()?0:.14*Math.sin(T*9)))/Math.max(.2,e.rig.root.scale.x);s.scale.setScalar(k);}
  if(U.n&&(U.dt=(U.dt||0)-dt)<=0){U.dt=az()?.22:.11;if(fx())for(const q of U.L)if(q.kop&&q.d.k!=='agir'){yer(e,q.d,0,V);PA.emit(V.x,V.y,V.z,CMB750.rr(-.5,.5),CMB750.rr(-.2,.6),CMB750.rr(-.5,.5),.55,.07,hexArr(q.d.kor),5,.6,0);}}
  if(u&&u.b)u.b.material.color.set(u.d.kor).multiplyScalar(1.5+(u.st>1?.7:.3)*Math.sin(T*(u.st>1?11:6)));}
 if(AK)XTICK.push(dt=>{
  for(let i=S.Y.length-1;i>=0;i--){const q=S.Y[i],u=(q.t+=Math.max(dt,.008))/.26;if(u>=1){scene.remove(q.m);q.m.material.dispose();S.Y.splice(i,1);}else{q.m.scale.y=.16*(1-u)*(1-u)+.005;q.m.material.opacity=1-u*u;}}
  if(!on()||!Z||!inDungeon()){while(S.L.length)kaldir(S.L[0]);return;}
  if((tara-=dt)<=0){tara=.4;if(!guestNet())for(const e of Z.enemies)if(e.uz860===undefined&&e.aggro&&aday(e))try{kur(e);}catch(x){e.uz860=null;S.err=String(x&&x.stack||x);console.warn('860',x);}}
  for(const e of Z.enemies)if(e.uz860&&!e.dead)isle(e,dt);
  for(let i=S.L.length-1;i>=0;i--){const o=S.L[i];if(o.z!==Z){kaldir(o);continue;}o.t+=dt;
   if(!o.yer){const u=Math.min(1,o.t/.95),k=u*u*(3-2*u);o.g.position.set(o.x0+(o.x1-o.x0)*k,o.y0*(1-u)+.2*u+Math.sin(u*PI)*2.6,o.z0+(o.z1-o.z0)*k);o.g.rotation.set(u*9.4,o.a,u*4);o.g.scale.setScalar(o.B+(o.b*1.12-o.B)*k);if(fx()&&CMB750.rnd()<dt*40)PA.emit(o.g.position.x,o.g.position.y,o.g.position.z,CMB750.rr(-1,1),0,CMB750.rr(-1,1),.5,.08,hexArr(o.d.kor),6,.6,0);if(u>=1)kondu(o);continue;}
   const son=o.t>26;o.h.scale.setScalar(1.05+(sakin()?0:.07*Math.sin(T*4.5)));o.h.rotation.y+=dt*.7;o.h.material.opacity=son?.3+.5*Math.abs(Math.sin(T*6)):.9;
   if(o.t>32){kule(o);kaldir(o);continue;}
   if(o.t>.3&&!P.dead&&typeof UZSIL861!=='undefined'&&!UZSIL861.H&&!UZSIL861.mesgul()&&dist(P.x,P.z,o.x1,o.z1)<1.35){const v=o;kaldir(o);UZSIL861.al(v);}}});
 /* sarkan uzuv: 760'ın duruşundan sonra */
 if(AK){let k0=0;XTICK.push(()=>{if(k0)return;k0=1;const _a=animRig;animRig=function(r,dt,s){const o=_a.apply(this,arguments);const u=r&&r.uz860;if(u&&dt&&r.B760&&u.d.k.startsWith('arm')){const a=r.B760.N[u.d.k];a.rotation.x*=.45;a.rotation.z*=.4;a.rotation.x+=.10*Math.sin(T*3.3);a.rotation.z+=.07*Math.sin(T*4.7);}return o;};});}

 /* ---------- hamle kapıları ---------- */
 const yok=(e,p)=>!!(e&&e.bit860&&e.bit860.includes(p));
 /* son evrenin zorunlu çağrısı havuzdan sormaz */{const _p=doPattern;doPattern=function(e,p){if(yok(e,p))return false;return _p.apply(this,arguments);};}
 {const _h=haskChoose557;haskChoose557=function(G,d){let k=_h.apply(this,arguments);if(k==='ash'&&yok(G.e,'ash')){if(G.ph===1)G.ph=2;k=G.hask557.seen%2?'sweep':'rift';}if(k==='sweep'&&yok(G.e,'sweep'))k='rift';return k;};}
 {const _d=drop557;drop557=function(z,G){if(yok(G.e,'agirlik'))return;return _d.apply(this,arguments);};}
 {const _g=gisli557;gisli557=function(z,G,e,f,dt){if(yok(e,'zincir')&&G.cd-dt<=0&&dist(e.x,e.z,P.x,P.z)<5.5){G.cd=1.4+dt;mvAway(e,P.x-e.x,P.z-e.z,Math.max(.1,dist(e.x,e.z,P.x,P.z)),.02);}return _g.apply(this,arguments);};}

 ON.add('kill',e=>{const U=e&&e.uz860;if(!U)return;for(const u of U.L)if(u.b&&u.b.parent)u.b.parent.remove(u.b);},40,'uz860k');
 ON.add('floor',()=>{while(S.L.length)kaldir(S.L[0]);},-90,'uz860f');
 {const _sh=setHTML;setHTML=function(){const v=SET.uzuv860!==false,b=(x,t,o)=>`<button class="btn sm${o?' pri':''}" data-uzv860="${x}">${t}</button>`;return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Kopan uzuv','Torn limbs')} ${b(1,T16('açık','on'),v)}${b(0,T16('kapalı','off'),!v)}</div></div>`;};}
 document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-uzv860]');if(!t)return;SET.uzuv860=t.dataset.uzv860==='1';saveSet();renderPanel();});
 return{TAB,S,on,kur,secim,silah,kalan,kopar,etkin,yer,ag,kule,kor,kopukGeo,yok,fx,az,sakin};
})();
