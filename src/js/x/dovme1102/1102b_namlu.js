/* 1102b · Dövülen namlu: taslak, eşya, desen dokusu, eldeki model, çanta resmi.
   Çizdiğin biçim aynen elinde durur; katlama deseni, su hattı, menevişin rengi ve çatlak da üstünde kalır. Eşyada it.n1102 taslağın kendisidir.
   Işık yok, eldeki silah iki çizim (namlu, kabza). Kayıt P.k1102. Kapatma: ?c1102=0 */
PERSIST.push('k1102');
const DOVME1102=(()=>{
 const C=CELIK1102,AK=acik710(1102),T3=THREE,N=C.N,T2=(a,b)=>T16(a,b),S={n:0,err:0,ger:0};
 const sinir=()=>P&&P.cls==='cadi'?{L:[.3,.6],T:[.004,.014],W:.045}:{L:[.55,1.4],T:[.005,.034],W:.072};
 const ilk=()=>{const k=P&&P.cls==='cadi',s=k?.62:1;return{L:k?.42:.88,a:[.024,.023,.022,.021,.02,.019,.017,.013,.001].map(v=>v*s),b:[.024,.023,.022,.021,.02,.019,.017,.013,.001].map(v=>v*s),T:k?.007:.012,o:0,k:2,kor:0,ruh:0,f:1,q:0,x:0,s:0,m:0};};
 const rec=()=>{const r=P.k1102||(P.k1102={});if(!r.t||!Array.isArray(r.t.a)||r.t.a.length!==N+1){r.t=ilk();r.as=0;}if(!Array.isArray(r.df))r.df=[];r.as=r.as|0;r.n=r.n|0;return r;};
 const bas=d=>{const e=Object.assign({},d,{a:d.a.map(v=>Math.round(v*1e4)/1e4),b:d.b.map(v=>Math.round(v*1e4)/1e4)});for(const k of['L','T','m'])e[k]=Math.round(e[k]*1e4)/1e4;e.q=Math.round(e.q);e.x=Math.round(e.x||0);return e;};
 const bedel=d=>({demir:C.demir(d),gold:Math.round((250+P.lvl*20)*.6),kor:d.kor,ruh:d.ruh*2});
 const yeter=c=>{for(const k in c)if((k==='gold'?P.gold:(P.mats[k]||0))<c[k])return k;return'';};
 const ode=c=>{if(yeter(c))return 0;for(const k in c){if(k==='gold')P.gold-=c[k];else P.mats[k]=(P.mats[k]||0)-c[k];}return 1;};
 const TURAD={sword:['Dövme Kılıç','Forged Sword'],great:['Dövme İki Elli','Forged Greatsword'],axe:['Dövme Balta','Forged Axe'],mace:['Dövme Gürz','Forged Mace'],athame:['Dövme Hançer','Forged Dagger']};
 const temizAd=s=>String(s||'').replace(/[^\p{L}\p{N} '’-]/gu,'').replace(/\s+/g,' ').trim().slice(0,22);
 function esya(d,ad){d=bas(d);const il=Math.max(1,P.lvl),y=C.esya(d,P.cls,il),t=y.r.t,b=TURAD[t][0];const it={id:UID++,kind:'gear',slot:'weapon',base:b,m:t,cls:P.cls,rar:y.r.rar,il,q:0,imp:y.imp,mods:y.mods,unid:false,cor:false,asp:null,name:temizAd(ad)||T2(...TURAD[t]),bt:Math.min(4,Math.floor(il/10)),n1102:Object.assign({c:y.r.c.cat?1:0},d)};it.rname=it.name;return it;}
 /* ---------- renk: ısı (°C) ve meneviş ---------- */
 const ISI=[[560,[34,20,18]],[640,[92,22,14]],[740,[168,36,18]],[820,[214,62,24]],[900,[240,104,34]],[980,[250,150,58]],[1080,[255,204,116]],[1180,[255,238,196]]],MEN=[[0,[172,176,178]],[.2,[214,190,128]],[.4,[186,128,66]],[.58,[128,74,96]],[.76,[70,86,142]],[1,[122,140,146]]];
 const ara=(T,v)=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const k=(v-T[i-1][0])/(T[i][0]-T[i-1][0]);return T[i][1].map((c,j)=>c*k+T[i-1][1][j]*(1-k));}return T[T.length-1][1];};
 const isiRenk=q=>ara(ISI,q),menRenk=m=>ara(MEN,m);
 /* ---------- desen: katlama katmanları, curuf, su hattı, çatlak ---------- */
 const DOK=new Map(),W=512,H=64;
 function desen(d){const k=[d.f,d.k,d.kor,d.ruh,d.q?1:0,Math.round((d.m||0)*10),d.s,d.c||0,Math.round(d.L*20)].join();let cv=DOK.get(k);if(cv)return cv;cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d'),im=g.createImageData(W,H),R=YASA1100.rast((d.k*7+d.f*131+d.kor*17+d.ruh*29+Math.round(d.L*100))|0),P0=Array.from({length:6},()=>[R()*6.28,1.3+R()*5,.6+R()*1.4]);
  const f=d.f,bant=f?.8*Math.pow(1.31,Math.min(f,9)):0,kon=f?.42*Math.exp(-Math.max(0,f-5)*.32):.05,cel=C.celik(d),su=d.q?cel.mar:0,men=d.q&&d.m>0?menRenk(d.m):null,cu=[];for(let i=0;i<Math.max(0,16-f*4);i++)cu.push([R(),R(),.01+R()*.03]);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H;let w=0;for(const p of P0)w+=Math.sin(u*6.28*p[1]*d.L*2+p[0]+v*p[2]*3)*.16;let s=.5+.5*Math.sin((v*bant+w*(.7+bant*.1))*6.283);s=s*s*(3-2*s);let l=.64+(s-.5)*kon+((x*13+y*57)%7)*.006;
   for(const q of cu)if(Math.abs(u-q[0])<q[2]&&Math.abs(v-q[1]-Math.sin(u*90)*.02)<.03)l*=.55;
   if(su>.2){const hat=.7+.05*Math.sin(u*37)+.03*Math.sin(u*83+1),e=v>hat?1:v<1-hat&&!d.te?1:0;if(e)l+=.15*su;else if(Math.abs(v-hat)<.03)l+=.2*su;}
   let r=l*250,G=l*250,b=l*254;r-=d.k*3;G-=d.k*3;b-=d.k*2;if(d.kor){const z=s*d.kor*.075;r+=z*190;G+=z*46;b-=z*60;}if(d.ruh){const z=(1-s)*d.ruh*.075;r-=z*70;G+=z*50;b+=z*130;}
   if(men){const o=.42;r=r*(1-o)+men[0]*o*l*1.55;G=G*(1-o)+men[1]*o*l*1.55;b=b*(1-o)+men[2]*o*l*1.55;}const i=(y*W+x)*4;im.data[i]=r;im.data[i+1]=G;im.data[i+2]=b;im.data[i+3]=255;}
  g.putImageData(im,0,0);if(d.c){g.strokeStyle='rgba(14,10,9,.95)';g.lineWidth=2.4;g.beginPath();let X=W*.56;g.moveTo(X,0);for(let y=0;y<=H;y+=8){X+=(R()-.45)*20;g.lineTo(X,y);}g.stroke();g.lineWidth=1.2;g.beginPath();g.moveTo(X,H*.5);g.lineTo(X+46,H*.62);g.stroke();}
  if(DOK.size>40)DOK.delete(DOK.keys().next().value);DOK.set(k,cv);return cv;}
 /* istasyonlar arası yumuşak geçiş */
 const oku=(A,s)=>{const x=C.kl(s,0,1)*N,i=Math.min(N-1,Math.floor(x)),t=x-i,p=A[Math.max(0,i-1)],q=A[i],r=A[i+1],z=A[Math.min(N,i+2)];const v=.5*(2*q+(r-p)*t+(2*p-5*q+4*r-z)*t*t+(3*q-p-3*r+z)*t*t*t),lo=Math.min(q,r)-.006,hi=Math.max(q,r)+.006;return C.kl(v,lo,hi);};
 /* ---------- model: z boy, x genişlik (+x ağız), y kalınlık ---------- */
 function model(d){const V=[],U=[],I=[],n=30,K=10;for(let i=0;i<=n;i++){const s=i/n,a=oku(d.a,s),b=oku(d.b,s),w=Math.max(.0012,(a+b)/2),o=(b-a)/2,q=s*N,j=Math.min(N-1,q|0),t=(C.kalin(d,j)*(1-(q-j))+C.kalin(d,j+1)*(q-j))/2,z=.12+s*d.L,l=d.o&&s<.72&&w>.013?.4:.96;for(const p of[[1,0],[.55,.74],[.2,1],[0,l],[-.2,1],[-.55,.74],[-1,0],[-.55,-.74],[-.2,-1],[0,-l],[.2,-1],[.55,-.74]]){V.push(o+w*p[0],t*p[1],z);U.push(s,.5-p[0]*.49);}}
  const m=12;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const k=(j+1)%m,A=i*m+j,B=i*m+k,E=A+m,F=B+m;I.push(A,B,F,A,F,E);}
  const g0=new T3.BufferGeometry();g0.setAttribute('position',new T3.Float32BufferAttribute(V,3));g0.setAttribute('uv',new T3.Float32BufferAttribute(U,2));g0.setIndex(I);const ge=g0.toNonIndexed();ge.computeVertexNormals();g0.dispose();
  const tx=new T3.CanvasTexture(desen(d));tx.encoding=T3.sRGBEncoding;tx.wrapS=T3.ClampToEdgeWrapping;tx.anisotropy=4;tx.flipY=false;const mt=new T3.MeshStandardMaterial({map:tx,roughness:.36,metalness:.1,side:T3.DoubleSide,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.05});
  const G=new T3.Group(),ag=new T3.Mesh(ge,mt);ag.userData.ol=1;G.add(ag);
  /* kabza: balçağı namlunun dibi kadar açılır, topuzu ağırlığı kadar iri */
  const by=C.bicim(d),kg=Math.max(.05,Math.max(d.a[0],d.b[0])+.045),tp=.017+Math.min(.017,by.mb*.007),c=RG.cyl,b=RG.box,L=[[b,0,0,.1,kg*2,.026,.028,d.kor>1?0x8a5630:0x6b6258],[b,-kg,0,.108,.02,.032,.04,0x7d7468],[b,kg,0,.108,.02,.032,.04,0x7d7468],[RG.sph,0,0,-.135,tp*1.15,tp*1.15,tp*1.15,0x7d7468]];for(let i=0;i<9;i++)L.push([b,0,0,-.112+i*.0225,.034-(i%2)*.005,.03-(i%2)*.004,.0215,i%2?0x33211a:0x4a3022]);
  const kb=new T3.Mesh(birles(L),KBM());kb.userData.ol=1;G.add(kb);G.name='namlu1102';G.userData.at=()=>{ge.dispose();kb.geometry.dispose();tx.dispose();mt.dispose();};return G;}
 let km=null;const KBM=()=>km||(km=new T3.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.06}));
 function birles(L){const p=[],n=[],c=[],v=new T3.Vector3(),q=new T3.Color();for(const[g,x,y,z,sx,sy,sz,r]of L){const e=g.index?g.toNonIndexed():g,A=e.attributes.position,B=e.attributes.normal;q.set(r).convertSRGBToLinear();for(let i=0;i<A.count;i++){p.push(A.getX(i)*sx+x,A.getY(i)*sy+y,A.getZ(i)*sz+z);v.set(B.getX(i)/sx,B.getY(i)/sy,B.getZ(i)/sz).normalize();n.push(v.x,v.y,v.z);c.push(q.r,q.g,q.b);}if(e!==g)e.dispose();}const o=new T3.BufferGeometry();o.setAttribute('position',new T3.Float32BufferAttribute(p,3));o.setAttribute('normal',new T3.Float32BufferAttribute(n,3));o.setAttribute('color',new T3.Float32BufferAttribute(c,3));return o;}
 function tak(w,it){w.traverse(o=>{if(o!==w&&o.isMesh)o.layers.set(31);});const g=model(it.n1102);g.traverse(o=>o.userData.ol695=1);w.add(g);w.userData.ocak695=g;w.userData.d1102=g;S.n++;return g;}
 /* ---------- iki boyutlu çizim: pencere ve çanta resmi ---------- */
 function yol(g,d,X,Y,px){const n=40;g.beginPath();for(let i=0;i<=n;i++)g.lineTo(X+i/n*d.L*px,Y-oku(d.a,i/n)*px);for(let i=n;i>=0;i--)g.lineTo(X+i/n*d.L*px,Y+oku(d.b,i/n)*px);g.closePath();}
 function kabza(g,d,X,Y,px){const kg=Math.max(.05,Math.max(d.a[0],d.b[0])+.045)*px,tp=(.017+Math.min(.017,C.bicim(d).mb*.007))*px;g.fillStyle='#4a3022';g.fillRect(X-.225*px,Y-.017*px,.21*px,.034*px);g.fillStyle='#2f1e17';for(let i=0;i<5;i++)g.fillRect(X-(.21-i*.042)*px,Y-.0185*px,.019*px,.037*px);g.fillStyle='#857a6c';g.beginPath();g.arc(X-.245*px,Y,tp,0,6.3);g.fill();g.fillStyle='#74695c';g.fillRect(X-.03*px,Y-kg,.028*px,kg*2);g.fillStyle='#9a8d7a';g.fillRect(X-.03*px,Y-kg,.009*px,kg*2);}
 /* enine ışık: iki pah, sırt çizgisi; 0. sütunda oluk */
 let GL=null;const golge=()=>{if(GL)return GL;GL=document.createElement('canvas');GL.width=2;GL.height=64;const g=GL.getContext('2d');for(const x of[0,1]){const q=g.createLinearGradient(0,0,0,64);for(const[p,c]of x?[[0,'255,248,232,.5'],[.12,'255,248,232,.2'],[.47,'255,248,232,.06'],[.5,'0,0,0,.2'],[.86,'0,0,0,.34'],[.93,'255,248,232,.12'],[1,'255,248,232,.4']]:[[0,'255,248,232,.5'],[.12,'255,248,232,.2'],[.33,'255,248,232,.06'],[.36,'0,0,0,.62'],[.5,'0,0,0,.36'],[.62,'255,248,232,.3'],[.66,'0,0,0,.14'],[.88,'0,0,0,.32'],[1,'255,248,232,.4']])q.addColorStop(p,`rgba(${c})`);g.fillStyle=q;g.fillRect(x,0,1,64);}return GL;};
 function ciz(g,d,X,Y,px,o={}){kabza(g,d,X,Y,px);const sicak=o.isi>560,ug=Math.max(...d.a,...d.b.map(Math.abs))*px+2;g.save();if(sicak){const c=isiRenk(o.isi),k=C.kl((o.isi-640)/420,0,1);g.shadowColor=`rgba(${c.map(v=>v|0)},${(.35+.55*k).toFixed(2)})`;g.shadowBlur=10+26*k;yol(g,d,X,Y,px);g.fillStyle='#000';g.fill();g.shadowBlur=0;}
  yol(g,d,X,Y,px);g.clip();const D=sicak||o.ham?Object.assign({},d,{q:0,m:0,c:0}):d,ds=desen(D),n=64,gl=golge();/* desen dilim dilim ağza yaslanır */for(let i=0;i<n;i++){const s=(i+.5)/n,y0=Y-oku(d.a,s)*px-.6,hh=(oku(d.a,s)+oku(d.b,s))*px+1.2,x=Math.round(X+i/n*d.L*px),ww=Math.round(X+(i+1)/n*d.L*px)-x;if(ww<1)continue;g.drawImage(ds,i/n*W,0,W/n,H,x,y0,ww,hh);g.drawImage(gl,d.o&&s<.72?0:1,0,1,64,x,y0,ww,hh);}
  if(sicak){const c=isiRenk(o.isi).map(v=>v|0);g.globalAlpha=C.kl((o.isi-540)/130,0,.93);g.fillStyle=`rgb(${c})`;g.fillRect(X,Y-ug,d.L*px,ug*2);g.globalAlpha=1;}
  if(o.men!=null){g.globalAlpha=.62;g.fillStyle=`rgb(${menRenk(o.men).map(v=>v|0)})`;g.globalCompositeOperation='multiply';g.fillRect(X,Y-ug,d.L*px,ug*2);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  g.restore();yol(g,d,X,Y,px);g.strokeStyle=sicak?'rgba(255,214,150,.5)':'rgba(236,228,208,.55)';g.lineWidth=1;g.stroke();}
 const SIM=new Map();
 function simge(it){if(!AK||!it||!it.n1102)return'';let u=SIM.get(it.id);if(!u){try{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),d=it.n1102,px=150/(d.L+.3);g.translate(20,108);g.rotate(-Math.PI/4);ciz(g,d,.27*px-4,0,px);u=c.toDataURL('image/png');}catch(e){return'';}if(SIM.size>60)SIM.delete(SIM.keys().next().value);SIM.set(it.id,u);}
  return `<span class="g744" aria-hidden="true"><img class="d1102s" alt="" src="${u}"></span>`;}
 /* ---------- eşya kartı, söküm, elde ---------- */
 const kunye=d=>{const b=C.bicim(d),v=n=>n.toFixed(2).replace('.',T2(',','.'));return T2(`${v(b.m)} kg · denge ${Math.round(b.den*100)} cm · ${d.f} katlama${d.c?' · çatlak':''}`,`${v(b.m)} kg · balance ${Math.round(b.den*100)} cm · ${d.f} folds${d.c?' · cracked':''}`);};
 if(AK){
  {const _t=tipHTML;tipHTML=function(it){let h=_t.apply(this,arguments);try{if(it&&it.n1102)h+=`<div class="fl">${T2('Bu namluyu sen dövdün.','You forged this blade.')} ${kunye(it.n1102)}</div>`;}catch(e){}return h;};}
  /* kendi dövdüğün silah demire döner; ruh tozu ve kor özü çıkarmaz, satışı da büyülü eşya kadardır */
  {const _s=salvage;salvage=function(it){if(!it||!it.n1102)return _s.apply(this,arguments);const r=it.rar;it.rar=0;try{return _s.apply(this,arguments);}finally{it.rar=r;}};}
  {const _v=itemValue;itemValue=function(it){if(!it||!it.n1102||it.rar<2)return _v.apply(this,arguments);const r=it.rar;it.rar=1;try{return _v.apply(this,arguments);}finally{it.rar=r;}};}
  XTICK.push(()=>{if(S.err||!P||!P.rig)return;const w=P.rig.weapon,it=P.eq&&P.eq.weapon;if(S.g&&(!w||w.userData.d1102!==S.g)){S.g.userData.at();S.g=null;}
   if(!w||!it||!it.n1102)return;if(S.g&&S.no!==it.id){w.remove(S.g);S.g.userData.at();S.g=null;w.userData.d1102=null;}if(w.userData.d1102||!P.rig.kg170||!(w.userData.ocak695||w.userData.gec695||!SILAH695.on()))return;try{S.g=tak(w,it);S.no=it.id;}catch(e){S.err=1;console.warn('1102',e);}});}
 return{AK,S,sinir,ilk,rec,bas,bedel,yeter,ode,esya,TURAD,temizAd,isiRenk,menRenk,desen,oku,model,ciz,yol,simge,kunye};
})();
