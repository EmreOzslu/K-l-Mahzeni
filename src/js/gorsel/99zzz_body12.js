/* ================= Alfa 1.2+ · Karakter detayı: gerçek pelerin fiziği, doğal duruş (contrapposto + nefes + ağırlık aktarımı), anatomik yüz/boyun katmanı
   Pelerin: 9×14 düğümlü Verlet kumaş (yapı + bükülme kısıtları), sırtı saran kavisli yaka, dünya uzayında atalet (koşu, dönüş, zıplama),
   gövde elipsoidi + uyluk/baldır kapsülleriyle çarpışma (kumaş bacağın ya da gövdenin içinden geçmez); 16×36 görsel ağ ızgaradan çift doğrusal örneklenir.
   Duruş: beklerken ağırlık bir bacağa verilir (kalça yana kayar ve yatar, öbür diz kırılır, omuzlar ters yatar), göğüs nefes alır, ağırlık 5–8 sn'de bir el değiştirir;
   koşudan ani duruşta gövde öne frenlenir ve geri toparlanır; dönüşte kalça önce döner, gövde gecikmeli izler.
   Yüz: elmacık, kaş kemeri, dudaklar, çene ucu, göz kapağı gölgesi, ense; boyun + trapez + köprücük siluet katmanı. Düşük çokgen, kemik başına birleştirilmiş. ================= */
const BD12={tmp:new THREE.Vector3(),m:new THREE.Matrix4(),mi:new THREE.Matrix4(),v:new THREE.Vector3(),a:new THREE.Vector3(),b:new THREE.Vector3(),on:SET.body12!==false};
/* ---------- 1) pelerin kumaşı ---------- */
const CL12={C:9,R:14,W:.58,H:1.06,it:3};
function clothInit12(r){const cp=r.cape,C=CL12.C,R=CL12.R,n=C*R;const S={p:new Float32Array(n*3),o:new Float32Array(n*3),rest:new Float32Array(n*3),inv:new Float32Array(n),ok:false,lp:new THREE.Vector3()};
 for(let j=0;j<R;j++)for(let i=0;i<C;i++){const k=j*C+i,x=-CL12.W/2+i*CL12.W/(C-1),y=-j*CL12.H/(R-1),t=j/(R-1);
  /* yaka sırtı sarar: yanlar öne kıvrılır, aşağı indikçe kumaş açılır */const z=.62*x*x*(1-t*.75);S.rest[k*3]=x*(1+t*.12);S.rest[k*3+1]=y;S.rest[k*3+2]=z;S.inv[k]=j===0?0:1;}
 const L=[];const lk=(a,b,s)=>{const dx=S.rest[a*3]-S.rest[b*3],dy=S.rest[a*3+1]-S.rest[b*3+1],dz=S.rest[a*3+2]-S.rest[b*3+2];L.push(a,b,Math.hypot(dx,dy,dz),s);};
 for(let j=0;j<R;j++)for(let i=0;i<C;i++){const k=j*C+i;if(i<C-1)lk(k,k+1,1);if(j<R-1)lk(k,k+C,1);if(j<R-2)lk(k,k+2*C,.35);if(i<C-2)lk(k,k+2,.25);}
 S.L=Float32Array.from(L);r.cl12=S;cp.rotation.set(.05,0,0);return S;}
function capsPush12(px,py,pz,A,B,rad,out){const abx=B.x-A.x,aby=B.y-A.y,abz=B.z-A.z,l2=abx*abx+aby*aby+abz*abz||1;let t=((px-A.x)*abx+(py-A.y)*aby+(pz-A.z)*abz)/l2;t=t<0?0:t>1?1:t;
 const cx=A.x+abx*t,cy=A.y+aby*t,cz=A.z+abz*t,dx=px-cx,dy=py-cy,dz=pz-cz,d=Math.hypot(dx,dy,dz);if(d>=rad||d<1e-5)return false;const s=rad/d;out[0]=cx+dx*s;out[1]=cy+dy*s;out[2]=cz+dz*s;return true;}
const CLV12={A:[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],o:[0,0,0],chI:new THREE.Matrix4()};
function clothStep12(r,dt){const cp=r.cape;if(!cp||!cp.parent)return;const S=r.cl12||clothInit12(r);const C=CL12.C,R=CL12.R,n=C*R,p=S.p,o=S.o;
 cp.rotation.set(.05,0,0);r.root.updateMatrixWorld(true);
 /* Kaynak iskelet güncel kalır. Pelerin geri gelirse eski ataleti değil yeni pozu kullan. */
 if(hiddenCape23(r)){S.ok=false;return;}
 const M=cp.matrixWorld;const e=M.elements;
 const tw=(i,out)=>{const x=S.rest[i*3],y=S.rest[i*3+1],z=S.rest[i*3+2];out[0]=e[0]*x+e[4]*y+e[8]*z+e[12];out[1]=e[1]*x+e[5]*y+e[9]*z+e[13];out[2]=e[2]*x+e[6]*y+e[10]*z+e[14];};
 const w=[0,0,0];r.root.getWorldPosition(BD12.a);
 if(!S.ok||BD12.a.distanceTo(S.lp)>3){for(let k=0;k<n;k++){tw(k,w);p[k*3]=o[k*3]=w[0];p[k*3+1]=o[k*3+1]=w[1];p[k*3+2]=o[k*3+2]=w[2];}
  /* kısıt boyları dünya uzayında (kök ölçeği kumaşı büzmesin) */for(let q=0;q<S.L.length;q+=4){const a=S.L[q]*3,b=S.L[q+1]*3;S.L[q+2]=Math.hypot(p[a]-p[b],p[a+1]-p[b+1],p[a+2]-p[b+2]);}S.sc=BD12.tmp.setFromMatrixScale(M).y;S.ok=true;}
 S.lp.copy(BD12.a);dt=Math.min(dt,1/30);
 /* V7-25: taklada kök hızla döner/ilerler, atalet kumaşı yatay levha gibi geride bırakıyordu → takla + 0,35 sn boyunca biçim yayı sert, atalet düşük */
 const rl=r.roll10||(typeof P!=='undefined'&&P&&r===P.rig&&P.roll>0);r.rb12=rl?1:Math.max(0,(r.rb12||0)-dt/.35);const RB=r.rb12;
 const SC=S.sc||1,g=-9.8*dt*dt*1.15*SC,damp=.975-.12*RB,T=(r.heroT||0);
 /* uç kenarda hafif rüzgâr titremesi (yalnız alt yarı) */const wind=.0009*SC*(1+(r.capeV||0)*2);
 for(let k=C;k<n;k++){const j=Math.floor(k/C),t=j/(R-1);for(let a=0;a<3;a++){const i3=k*3+a,cur=p[i3];p[i3]+= (cur-o[i3])*damp+(a===1?g:0);o[i3]=cur;}
  p[k*3]+=Math.sin(T*3.1+k*.7)*wind*t;p[k*3+2]+=Math.cos(T*2.3+k*.5)*wind*t;}
 /* biçim yayı: kumaş dinlenme biçimine (gövdeye bağlı) hafifçe çekilir → genişliğini korur, koşuda şerit gibi yatay uçmaz */
 for(let k=C;k<n;k++){const t=Math.floor(k/C)/(R-1),ks=.055*(1-t*.55)*(1+RB*5);tw(k,w);p[k*3]+=(w[0]-p[k*3])*ks;p[k*3+1]+=(w[1]-p[k*3+1])*ks*.6;p[k*3+2]+=(w[2]-p[k*3+2])*ks;}
 for(let i=0;i<C;i++){tw(i,w);p[i*3]=o[i*3]=w[0];p[i*3+1]=o[i*3+1]=w[1];p[i*3+2]=o[i*3+2]=w[2];}
 /* çarpışma gövdeleri: göğüs elipsoidi (göğüs-yerel), uyluk ve baldır kapsülleri (dünya) */
 const A=CLV12.A;const leg=[[r.legL,r.kneeL],[r.legR,r.kneeR]];let nc=0;
 for(const[th,kn]of leg){if(!th||!kn)continue;th.getWorldPosition(A[nc]);kn.getWorldPosition(A[nc+1]);BD12.v.set(0,-.34,0);kn.localToWorld(BD12.v);A[nc+2].copy(BD12.v);nc+=3;}
 CLV12.chI.copy(r.chest.matrixWorld).invert();const ci=CLV12.chI.elements,ce=r.chest.matrixWorld.elements;const L=S.L,nl=L.length;
 for(let it=0;it<CL12.it;it++){
  for(let q=0;q<nl;q+=4){const a=L[q],b=L[q+1],rl=L[q+2],st=L[q+3];const ia=S.inv[a],ib=S.inv[b];if(!ia&&!ib)continue;const ax=a*3,bx=b*3;
   const dx=p[bx]-p[ax],dy=p[bx+1]-p[ax+1],dz=p[bx+2]-p[ax+2],d=Math.hypot(dx,dy,dz)||1e-6;const f=(d-rl)/d*st/(ia+ib);
   p[ax]+=dx*f*ia;p[ax+1]+=dy*f*ia;p[ax+2]+=dz*f*ia;p[bx]-=dx*f*ib;p[bx+1]-=dy*f*ib;p[bx+2]-=dz*f*ib;}
  for(let k=C;k<n;k++){const i3=k*3;let x=p[i3],y=p[i3+1],z=p[i3+2];
   /* göğüs-yerel elipsoid: merkez (0,.28,0), yarıçap (.27,.42,.215) */const lx=ci[0]*x+ci[4]*y+ci[8]*z+ci[12],ly=ci[1]*x+ci[5]*y+ci[9]*z+ci[13],lz=ci[2]*x+ci[6]*y+ci[10]*z+ci[14];
   const ex=lx/.27,ey=(ly-.28)/.42,ez=lz/.215,d2=ex*ex+ey*ey+ez*ez;if(d2<1){const s=1/Math.sqrt(d2||1e-6),nx=lx*s,ny=.28+(ly-.28)*s,nz=lz*s;
    x=ce[0]*nx+ce[4]*ny+ce[8]*nz+ce[12];y=ce[1]*nx+ce[5]*ny+ce[9]*nz+ce[13];z=ce[2]*nx+ce[6]*ny+ce[10]*nz+ce[14];}
   for(let c=0;c<nc;c+=3){if(capsPush12(x,y,z,A[c],A[c+1],.13*SC,CLV12.o)){x=CLV12.o[0];y=CLV12.o[1];z=CLV12.o[2];}if(capsPush12(x,y,z,A[c+1],A[c+2],.11*SC,CLV12.o)){x=CLV12.o[0];y=CLV12.o[1];z=CLV12.o[2];}}
   const gy=(typeof gY10==='function'?gY10(x,z):0)+.03;if(y<gy)y=gy;p[i3]=x;p[i3+1]=y;p[i3+2]=z;}}
 /* görsel ağı: ızgaradan çift doğrusal örnekle, cape-yerel uzaya çevir */
 BD12.mi.copy(M).invert();const mi=BD12.mi.elements;const G=cp.geometry,PA=G.attributes.position,arr=PA.array,pr=G.parameters||{widthSegments:16,heightSegments:36};const ws=pr.widthSegments,hs=pr.heightSegments;
 for(let iy=0;iy<=hs;iy++){const v=iy/hs*(R-1),j0=Math.min(R-2,Math.floor(v)),fv=v-j0;for(let ix=0;ix<=ws;ix++){const u=ix/ws*(C-1),i0=Math.min(C-2,Math.floor(u)),fu=u-i0;
  const k00=(j0*C+i0)*3,k10=k00+3,k01=k00+C*3,k11=k01+3,vi=(iy*(ws+1)+ix)*3;for(let a=0;a<3;a++)CLV12.o[a]=(p[k00+a]*(1-fu)+p[k10+a]*fu)*(1-fv)+(p[k01+a]*(1-fu)+p[k11+a]*fu)*fv;
  const X=CLV12.o[0],Y=CLV12.o[1],Z=CLV12.o[2];arr[vi]=mi[0]*X+mi[4]*Y+mi[8]*Z+mi[12];arr[vi+1]=mi[1]*X+mi[5]*Y+mi[9]*Z+mi[13];arr[vi+2]=mi[2]*X+mi[6]*Y+mi[10]*Z+mi[14];}}
 PA.needsUpdate=true;G.computeVertexNormals();if(G.boundingSphere)G.boundingSphere.radius=1.4;}
/* ---------- 2) doğal duruş ---------- */
/* ofset: animasyonun yazdığı taban + bizim ekimiz; animasyon yeniden yazmadıysa taban korunur. Durum nesnenin üzerinde (WeakMap araması ve
   'w'+k dize birleştirmesi yok: 30–60 düşmanda kare başına ~1000 çağrı, V6-10 ölçümü 5 µs → 1,5 µs/iskelet) */
function off12(o,k,v){let u=o.__o12;if(!u)u=o.__o12={wx:NaN,wy:NaN,wz:NaN,bx:0,by:0,bz:0};
 if(k==='x'){const c=o.x;if(c!==u.wx)u.bx=c;const y=u.bx+v;o.x=y;u.wx=y;}
 else if(k==='y'){const c=o.y;if(c!==u.wy)u.by=c;const y=u.by+v;o.y=y;u.wy=y;}
 else{const c=o.z;if(c!==u.wz)u.bz=c;const y=u.bz+v;o.z=y;u.wz=y;}}
function stance12(r,dt,s){const st=r.st12||(r.st12={side:1,t:6,w:0,brk:0,lsp:0,hy:0,br:Math.random()*6});const sp=s.spd||0,idle=sp<.15&&!s.act;st.t-=dt;
 if(idle&&st.t<=0){st.side=-st.side;st.t=5+Math.random()*3;}const tw=idle?st.side:0;st.w+=(tw-st.w)*(1-Math.exp(-dt*(idle?1.6:6)));
 /* ani duruş frenlemesi */if(st.lsp>1.4&&sp<.3)st.brk=Math.min(1,st.brk+.9);st.brk*=Math.exp(-dt*4.5);st.lsp=sp;
 st.br+=dt*(idle?1.55:2.6+sp*.8);const br=Math.sin(st.br),wv=st.w;
 /* dönüşte kalça önce, gövde gecikmeli */const yw=r.yaw?r.yaw.rotation.y:0;const dy=angDiff(yw,st.hy==null?yw:st.hy);st.hy=yw-dy*Math.exp(-dt*7);const lag=clamp(dy,-.35,.35);
 if(r.hips){off12(r.hips.rotation,'z',wv*.065,'hz');off12(r.hips.position,'x',wv*.028,'hx');}
 if(r.chest){off12(r.chest.rotation,'z',-wv*.055,'cz');off12(r.chest.rotation,'x',st.brk*.16+br*.012,'cx');off12(r.chest.rotation,'y',lag*.5,'cy');off12(r.chest.scale,'y',br*.012,'sy');off12(r.chest.scale,'x',br*.008,'sx');}
 if(r.head){off12(r.head.rotation,'z',wv*.04,'hz');off12(r.head.rotation,'x',-st.brk*.1,'hx');}
 /* yük bacağı düz, serbest bacağın dizi kırık ve hafif önde */if(r.kneeL&&r.kneeR&&idle){const fL=Math.max(0,wv),fR=Math.max(0,-wv);off12(r.kneeR.rotation,'x',fL*.2,'kr');off12(r.kneeL.rotation,'x',fR*.2,'kl');
  off12(r.legR.rotation,'x',-fL*.09,'lr');off12(r.legL.rotation,'x',-fR*.09,'ll');}
 if(r.armL&&r.armR){off12(r.armL.rotation,'z',br*.012+wv*.03,'az');off12(r.armR.rotation,'z',-br*.012+wv*.03,'az');}}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);if(!r||!r.hero||!BD12.on||!dt)return;try{
  const far=typeof P!=='undefined'&&P&&r!==P.rig&&(Math.abs(r.root.position.x-P.x)+Math.abs(r.root.position.z-P.z))>16;
  if(r.knee10)stance12(r,dt,s||{});if(r.cape&&(!LOW||r===(typeof P!=='undefined'&&P&&P.rig))){if(far){r.cf12=(r.cf12||0)+1;if(r.cf12%2)return;dt*=2;}clothStep12(r,dt);}}catch(e){if(!r.err12){r.err12=1;console.warn('body12',e);}}};}
/* ---------- 3) anatomik katman: yüz, boyun, trapez, köprücük ---------- */
const AG12={};function ag12(){if(AG12.ok)return AG12;AG12.ok=1;AG12.s=new THREE.SphereGeometry(1,14,10);AG12.c=new THREE.CylinderGeometry(1,1,1,14,1);AG12.ct=new THREE.CylinderGeometry(.85,1,1,14,2);return AG12;}
function anat12(r,o){if(!r.head||!r.chest||r.an12)return;r.an12=1;const G=ag12();const skin=hMat('skin',o.skin!=null?o.skin:0xc89a78),lip=hMat('skin',mixCol(o.skin!=null?o.skin:0xc89a78,0x6a2a24,.35)),shade=hMat('skin',mixCol(o.skin!=null?o.skin:0xc89a78,0x000000,.35));
 const F=[],L=[],D=[];
 [-1,1].forEach(sd=>{F.push(PT(G.s,sd*.072,-.02,.128,0,0,sd*.3,.035,.026,.03));/* elmacık */F.push(PT(G.s,sd*.05,.052,.142,0,0,sd*-.2,.045,.013,.02));/* kaş kemeri */
  D.push(PT(G.s,sd*.055,.035,.146,0,0,0,.028,.009,.012));/* göz kapağı gölgesi */F.push(PT(G.s,sd*.115,-.07,.05,0,0,sd*.4,.03,.05,.07));/* çene köşesi */});
 L.push(PT(G.s,0,-.06,.152,0,0,0,.038,.011,.016));L.push(PT(G.s,0,-.078,.148,0,0,0,.032,.012,.016));/* dudaklar */F.push(PT(G.s,0,-.115,.118,0,0,0,.034,.028,.03));/* çene ucu */
 F.push(PT(G.s,0,.03,-.06,0,0,0,.15,.16,.13));/* kafa arkası/ense */
 const mk=(par,parts,mat)=>{if(!parts.length)return;const ms=new THREE.Mesh(mergeParts(parts),mat);ms.castShadow=true;ms.userData.an12=1;par.add(ms);return ms;};
 mk(r.head,F,skin);mk(r.head,L,lip);mk(r.head,D,shade);
 /* boyun + trapez + köprücük: başın altından omuza inen eğim, kutu omuz siluetini kırar */
 const hp=r.head.position,N=[];N.push(PT(G.ct,0,hp.y-.17,0,0,0,0,.075,.16,.07));[-1,1].forEach(sd=>{N.push(PT(G.s,sd*.1,hp.y-.24,-.02,0,0,sd*.55,.11,.045,.09));/* trapez */N.push(PT(G.c,sd*.1,hp.y-.27,.085,0,0,Math.PI/2+sd*.18,.016,.16,.016));/* köprücük */
  N.push(PT(G.s,sd*.11,hp.y-.38,-.17,.2,0,0,.085,.1,.03));/* kürek kemiği */});
 mk(r.chest,N,skin);}
{const _br=buildRig;buildRig=function(o){const r=_br.apply(this,arguments);try{if(BD12.on&&r&&r.hero&&o&&o.hero&&o.rig==='hum')anat12(r,o);}catch(e){console.warn('anat12',e);}return r;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Karakter fiziği (pelerin, duruş, yüz) <button class="btn sm" data-bd12="1">${BD12.on?'Açık':'Kapalı'}</button></div><small style="opacity:.7">Yeniden açılışta tam uygulanır.</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-bd12]');if(!b)return;BD12.on=!BD12.on;SET.body12=BD12.on;saveSet();b.textContent=BD12.on?'Açık':'Kapalı';});
/* ---------- 4) Kül Kalesi halkı: kutu NPC yerine katmanlı kahraman gövdesi (sınıfsız sivil/muhafız stilleri), anatomik yüz ve doğal duruş ---------- */
Object.assign(HSTY,{
 civ12:{armor:'leather',torso:'leather2',tabard:'cloth',tabC:0x4a3a2a,pauld:0,cowl:0x4a4038,belt:1,straps:0,hair:0x3a2a1a},
 civR12:{armor:'leather',torso:'wool',tabard:'burlap',tabC:0x3a3228,pauld:0,cowl:0x3a3028,belt:1,straps:0,hair:0x2a1e14,robe:1},
 grd12:{armor:'rust',torso:'chain',tabard:'velvet',tabC:0x4a1a14,emb:'#b89050',pauld:2,cowl:0x3a3430,belt:2,straps:1,knee:1,hair:0x2a1a10}});
const NPCK12=new Set();let NPCB12=0;
{const _br=buildRig;buildRig=function(o){if(BD12.on&&!LOW&&o&&o.rig==='hum'&&!o.hero&&!o.cls&&NPCB12>0){o=Object.assign({},o,{hero:1,cls:o.helm?'grd12':(o.hood||o.cloak)?'civR12':'civ12'});}
 return _br.call(this,o);};}
{const _gt=genTown;genTown=function(){NPCB12++;try{return _gt.apply(this,arguments);}finally{NPCB12--;}};}
{const _bt=buildTown;buildTown=function(){NPCB12++;try{return _bt.apply(this,arguments);}finally{NPCB12--;}};}
if(typeof qgSpawn10==='function'){const _q=qgSpawn10;qgSpawn10=function(){NPCB12++;try{return _q.apply(this,arguments);}finally{NPCB12--;}};}
