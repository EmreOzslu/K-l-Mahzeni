/* 1136b · Sahne: kuru tarla, delik, üç ayaklı kule, altı kollu çark, ateş, karakol, değirmen. Bir kez boyanır; yalnız çark ve ip döner.
   Çark: kola yaslanınca kahraman kolun ucuna bağlanır, yürüdükçe çark döner, uç iner. Altıncı kol hep doludur; yaklaşırsan bırakıp karanlığa yürür. */
const SAHNE1136=(()=>{
 const K=SONDAJ1136,T2=K.T2,C=23.5,PI=Math.PI,RK=3.3,S={z:null,el:null,wip:0,kar:0,err:null},kl=(v,a,b)=>v<a?a:v>b?b:v,uz=(a,x,y)=>Math.hypot(a.x-x,a.z-y);
 const ATES=[9.2,6.4],IPY=[-6.8,2.2],VINC=[4.9,-3.6],TEKNE=[-8.6,-6.2],yer=i=>{const a=.25+i*1.047;return[ATES[0]+Math.sin(a)*2.35,ATES[1]+Math.cos(a)*2.35];};
 /* ---------- ağlar ---------- */
 const G={};
 function cevreG(){const A=[],b=RG.box,c=RG.cyl,s=RG.sph,h=(i,j)=>hash2(i,j,1135),AH=[0x4a3826,0x553f2a,0x3e2e20];
  /* kule: üç ayak, basamak, tepe makarası */for(let i=0;i<3;i++){const w=i*2.094+.52,n=9;for(let k=0;k<n;k++){const t=(k+.5)/n,r=5.7*(1-t)+.55*t;A.push([b,Math.sin(w)*r,t*8.6,Math.cos(w)*r,.24,1.02,.24,AH[i%3],-Math.cos(w)*.54,Math.sin(w)*.54]);}}
  for(const y of[5.4,7.2]){const r=5.7*(1-y/8.6)+.55*y/8.6;for(let i=0;i<3;i++){const w=i*2.094+.52+1.047,q=r*.5;A.push([b,Math.sin(w)*q,y,Math.cos(w)*q,r*1.74,.13,.13,0x33261a,0,0,w]);}}
  A.push([b,0,8.7,0,1.5,.3,1.5,0x33261a],[c,0,8.2,0,.52,.16,.52,0x54504a,PI/2],[c,0,8.2,0,.14,.3,.14,0x77706a,PI/2]);
  /* zincir vinci: Tor'un yeri */{const[x,y]=VINC;A.push([b,x-.55,.6,y,.14,1.2,.5,AH[0]],[b,x+.55,.6,y,.14,1.2,.5,AH[0]],[c,x,.95,y,.26,1,.26,0x4e4a45,0,PI/2],[b,x+.75,.95,y,.06,.6,.06,0x6a645c],[b,x,.08,y,1.6,.16,.9,0x33261a]);}
  /* ip kazığı: Hollis'in yeri */{const[x,y]=IPY;A.push([c,x,.55,y,.13,1.1,.13,AH[1]],[b,x,.06,y,1,.12,1,0x33261a]);for(let i=0;i<6;i++)A.push([c,x,.25+i*.11,y,.24-(i%2)*.02,.09,.24,[0x9a8860,0x857450][i%2]]);}
  /* ateş yeri: taş çember, altı kütük, kazan */{const[x,y]=ATES;for(let i=0;i<11;i++){const w=i*.571;A.push([s,x+Math.sin(w)*.72,.08,y+Math.cos(w)*.72,.17,.13,.15,[0x5e574e,0x4c463e][i%2]]);}for(let i=0;i<4;i++)A.push([c,x,.12,y,.07,.9,.07,0x2a1c12,PI/2,0,i*.8]);
   for(let i=0;i<6;i++){const[p,q]=yer(i);A.push([c,p,.2,q,.25,.4,.25,AH[i%3]],[c,p,.405,q,.23,.02,.23,0x8a6e4a]);}A.push([c,x-1.9,.42,y+3.1,.42,.62,.42,0x2c2926],[c,x-1.9,.72,y+3.1,.45,.07,.45,0x46413c],[c,x-1.9,.71,y+3.1,.36,.06,.36,0x8a6a38]);}
  /* iki çadır, su teknesi, çamur yığını, kovalar */for(const[x,y,r]of[[-9.6,8.6,.5],[-5.4,11.8,.1]]){const cs=Math.cos(r),sn=Math.sin(r);for(const q of[-1,1])A.push([b,x+q*.72*cs,.85,y-q*.72*sn,.07,2.15,2.9,q>0?0x7a6d56:0x6a5e4a,0,q*.72,r]);A.push([c,x,1.66,y,.05,3.1,.05,AH[0],PI/2,0,r]);}
  {const[x,y]=TEKNE;A.push([b,x,.34,y,2.6,.5,.95,0x43321f],[b,x,.56,y,2.36,.1,.72,0x4f6468]);}for(let i=0;i<7;i++)A.push([s,6.6+h(i,1)*1.6,.1,-6.4-h(i,2)*1.5,.6+h(i,3)*.4,.34,.55,[0x5a4f40,0x665a49][i%2]]);for(let i=0;i<3;i++)A.push([c,5.4+i*.5,.2,-5.6+(i%2)*.4,.19,.38,.19,0x54402a]);
  /* karakol: kuzeyde kazık duvar, kapı, bir kule */for(let i=-17;i<=17;i++){if(Math.abs(i)<2)continue;const u=3+h(i+20,4)*.5;A.push([c,i*.92,u/2,-17.2+Math.abs(i)*.06,.42,u,.42,AH[(i+17)%3]]);}for(const q of[-1,1])A.push([b,q*1.6,2.1,-17.1,.5,4.2,.5,0x33261a],[b,q*8,4.6,-18.6,2.4,.3,2.4,0x33261a],[b,q*8,2.4,-18.6,2,4.6,2,0x3c2e20]);A.push([b,0,4.1,-17.1,3.8,.34,.4,0x33261a]);
  /* değirmen ve üç ev: karaltı */A.push([c,-20,3.4,-9,2.6,6.8,2.6,0x322b25],[RG.cone||c,-20,7.8,-9,3,2.4,3,0x241e1a]);for(let i=0;i<4;i++)A.push([b,-17.2+0,6.4+Math.cos(i*PI/2+.35)*2.3,-9+Math.sin(i*PI/2+.35)*2.3,.08,4.4,.8,0x4a4034,i*PI/2+.35]);
  for(const[x,y,w,u]of[[-19,4,4.4,3],[-16,14.6,4.6,2.8],[19,-8,4,3.1]])A.push([b,x,u/2,y,w,u,3.6,0x2c2621],[RG.cone||c,x,u+.8,y,w*.8,1.8,3,0x1f1a17,0,0,PI/4]);
  /* kuru ot ve taşlar */for(let i=0;i<120;i++){const w=h(i,5)*2*PI,r=6.4+h(i,6)*10.6,x=Math.sin(w)*r,y=Math.cos(w)*r;if(Math.hypot(x-ATES[0],y-ATES[1])<3.4)continue;if(i%3)for(let k=0;k<3;k++)A.push([b,x+k*.07,.13,y+(k%2)*.08,.02,.3+h(i,k)*.16,.02,[0x8a7848,0x74653c][k%2],(h(i,k+7)-.5)*.7,(h(i,k+9)-.5)*.7]);else A.push([s,x,.04,y,.12+h(i,8)*.14,.1,.13,0x6a6256]);}
  return KIR718.paint(A);}
 const carkG=()=>{const A=[],b=RG.box,c=RG.cyl;A.push([c,0,.72,0,.42,1.4,.42,0x4a3826],[c,0,1.22,0,.5,.14,.5,0x57534e],[c,0,.3,0,.5,.14,.5,0x57534e],[c,0,4.6,0,.055,6.8,.055,0x6e6862]);for(let i=0;i<6;i++){const w=i*PI/3,sx=Math.sin(w),sz=Math.cos(w);A.push([b,sx*2,1.08,sz*2,.14,.14,3.5,[0x634a30,0x57412a][i%2],0,0,w],[c,sx*3.55,1.08,sz*3.55,.095,.5,.095,0x8a6a44,PI/2,0,w]);}return KIR718.paint(A);};
 const pencereG=()=>{const A=[],b=RG.box;for(const[x,y,z]of[[-19,1.4,5.84],[-15.2,1.3,12.76],[19,1.4,-6.16],[-18.6,2.2,-6.8]])A.push([b,x,y,z,.42,.5,.06,0x9a5a24]);return KIR718.paint(A);};
 function zeminG(){const g=new THREE.RingGeometry(.62,34,60,14),p=g.attributes.position,n=p.count,c=new Float32Array(n*3),u=new Float32Array(n*2);for(let i=0;i<n;i++){const x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),iz=r>2.7&&r<4.1?.72:1,k=(.62+.3*hash2(x*2|0,y*2|0,35))*kl(1.3-r/25,.2,1)*iz*(r<1.2?.45:1);c[i*3]=k;c[i*3+1]=k*.86;c[i*3+2]=k*.68;u[i*2]=x*.19;u[i*2+1]=y*.19;p.setZ(i,r>5?(hash2(x*3|0,y*3|0,9)-.5)*.07:0);}g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));g.computeVertexNormals();return g;}
 /* çatlak kuru toprak: 48 tohumlu hücre, kenarı karanlık; döşenir */
 function toprak(){const n=256,cv=document.createElement('canvas');cv.width=cv.height=n;const c=cv.getContext('2d'),im=c.createImageData(n,n),d=im.data,T=[];for(let i=0;i<48;i++)T.push([hash2(i,1,77)*n,hash2(i,2,77)*n,hash2(i,3,77)]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const ex=x+5*Math.sin(y*.11)+3*Math.sin(x*.23+y*.07),ey=y+5*Math.sin(x*.13);let a=1e9,b=1e9,t=0;for(const q of T){let u=Math.abs(ex-q[0])%n,v=Math.abs(ey-q[1])%n;if(u>n/2)u=n-u;if(v>n/2)v=n-v;const k=Math.sqrt(u*u+v*v);if(k<a){b=a;a=k;t=q[2];}else if(k<b)b=k;}const e=kl((b-a)/(1.4+2.6*hash2(x>>4,y>>4,8)),0,1),g=(.80+.14*t+.12*(hash2(x,y,5)-.5)+.08*(hash2(x>>2,y>>2,6)-.5))*(.62+.38*e*e*(3-2*e)),o=(y*n+x)*4;d[o]=228*g;d[o+1]=208*g;d[o+2]=180*g;d[o+3]=255;}
  c.putImageData(im,0,0);const t=new THREE.CanvasTexture(cv);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;t.encoding=THREE.sRGBEncoding;return t;}
 let ZM=null;const zeminM=()=>ZM||(ZM=new THREE.MeshLambertMaterial({vertexColors:true,map:toprak()}));
 /* deliğin içi: aşağı doğru kararan boru; dördüncü bölümde dibi kızarır (ikinci ağ) */
 function boruG(sic){const P0=[],Cc=[],Ix=[],n=22;for(let j=0;j<=5;j++)for(let i=0;i<=n;i++){const a=i/n*2*PI,r=.66;P0.push(Math.sin(a)*r,-j*.6-.01,Math.cos(a)*r);const q=j/5,g=.15*(1-q);Cc.push(g+(sic?q*q*.75:0),g*.85+(sic?q*q*.24:0),g*.7+(sic?q*q*.05:0));if(j<5&&i<n){const k=j*(n+1)+i;Ix.push(k,k+1,k+n+1,k+1,k+n+2,k+n+1);}}const o=P0.length/3;P0.push(0,-3,0);Cc.push(...(sic?[1.1,.42,.1]:[0,0,0]));for(let i=0;i<n;i++)Ix.push(5*(n+1)+i,o,5*(n+1)+i+1,5*(n+1)+i+1,o,5*(n+1)+i);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(Cc,3));g.setIndex(Ix);g.computeBoundingSphere();return g;}
 const tasG=dolu=>KIR718.paint([[RG.cyl,0,.07,0,.15,.13,.15,0x7a5a38],[RG.cyl,0,.135,0,.165,.03,.165,0x94724a],[RG.cyl,0,.142,0,.135,.03,.135,dolu?0xb08a48:0x2e2218]]),
  kovaG=()=>KIR718.paint([[RG.cyl,0,.2,0,.2,.38,.2,0x5c462e],[RG.cyl,0,.1,0,.21,.04,.21,0x57534e],[RG.cyl,0,.31,0,.22,.04,.22,0x57534e],[RG.cyl,0,.385,0,.18,.02,.18,0x7a9498]]),
  fenerG=()=>KIR718.paint([[RG.box,0,.05,0,.24,.07,.24,0x4a4640],[RG.box,0,.42,0,.24,.07,.24,0x4a4640],[RG.cyl,0,.235,0,.085,.3,.085,0xffc060],[RG.box,.1,.235,.1,.03,.32,.03,0x4a4640],[RG.box,-.1,.235,.1,.03,.32,.03,0x4a4640],[RG.box,.1,.235,-.1,.03,.32,.03,0x4a4640],[RG.box,-.1,.235,-.1,.03,.32,.03,0x4a4640]]),
  dugumG=()=>KIR718.paint([[RG.sph,0,.12,0,.15,.12,.12,0x9a8860],[RG.sph,.13,.16,.03,.11,.13,.07,0x857450],[RG.sph,-.13,.16,-.03,.11,.13,.07,0x857450],[RG.cyl,0,.06,.16,.03,.3,.03,0x9a8860,PI/2]]),
  koniG=()=>{const p=[],c=[],n=12;for(let i=0;i<n;i++){const a=-.55+1.1*i/n,b=-.55+1.1*(i+1)/n;p.push(0,0,.3,Math.sin(a)*6,0,Math.cos(a)*6,Math.sin(b)*6,0,Math.cos(b)*6);c.push(.95,.66,.30,0,0,0,0,0,0);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g;};
 const U={cevre:cevreG,cark:carkG,pencere:pencereG,zemin:zeminG,boru:()=>boruG(0),boru2:()=>boruG(1),tasD:()=>tasG(1),tasB:()=>tasG(0),kova:kovaG,fener:fenerG,dugum:dugumG,koni:koniG,ip:()=>new THREE.CylinderGeometry(.032,.032,1,5,1).translate(0,.5,0)};
 const ag=k=>G[k]||(G[k]=U[k]());let KM=null,IM=null;const koniM=()=>KM||(KM=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false})),ipM=()=>IM||(IM=new THREE.MeshLambertMaterial({color:0x9a8860}));
 const mesh=(z,k,x,y,m)=>{const o=new THREE.Mesh(ag(k),m||KIR718.mt());o.position.set(C+x,0,C+y);o.name=k+'1136';o.userData.keep12=1;z.group.add(o);return o;};
 /* ---------- söz ---------- */
 const soyle=(kim,tr,en,s)=>{const a=S.z&&S.z.an;if(a)a.L.push([T2(tr,en),s||Math.max(2.3,T2(tr,en).length*.055),kim||'']);};
 function sozTik(a,dt){if(a.so>0){a.so-=dt;if(a.so<=0&&S.el)S.el.classList.remove('on');return;}if(!a.L.length)return;const[t,s,k]=a.L.shift();if(!S.el){S.el=document.createElement('div');S.el.id='sd1136';S.el.setAttribute('role','status');S.el.innerHTML='<b></b><p></p>';document.body.appendChild(S.el);}S.el.children[0].textContent=k;S.el.children[1].textContent=t;S.el.classList.toggle('ic',!k);S.el.classList.add('on');a.so=s;}
 const sus=a=>!a.L.length&&a.so<=0;
 let OR=null,OV=-1;function ortu(v){if(!OR){if(!v)return;OR=document.createElement('div');OR.id='or1136';document.body.appendChild(OR);}v=Math.max(v,S.kar||0);v=Math.round(kl(v,0,1)*40)/40;if(v!==OV){OV=v;OR.style.opacity=v;}}
 /* ---------- kişiler ---------- */
 const ad=k=>k==='yad'||k==='ben'?'':k==='Ak'?'Tor':k==='Kom'?T2('Komutan','Commander'):/^As/.test(k)?T2('Asker','Soldier'):k;
 function kisi(z,k,x,y,yon){const a=z.an,q=GECE1103.kisi(z,C+x,C+y,{ad:K.KISI[k][0],is:K.KISI[k][1],g:K.KISI[k][2],k:3+Object.keys(K.KISI).indexOf(k)*2,yon:yon||0});q.k=k;q.kol=-1;a.E[k]=q;if(K.soz(k,a.b)){q.si=0;q.it=nokta(z,x,y,ad(k),()=>{const L=K.soz(k,a.b),l=L[q.si%L.length];q.si++;q.bakT=4;soyle(ad(k),l[0],l[1]);},1.5);}return q;}
 const nokta=(z,x,y,l,fn,r,g)=>ARA940.is(z,C+x,C+y,l,fn,r,g),kaldir=(z,it)=>{const i=z.inter.indexOf(it);if(i>=0)z.inter.splice(i,1);if(it.g&&it.g.parent&&!it.g.userData.kal)it.g.parent.remove(it.g);};
 const git=(q,x,y,v,son)=>GECE1103.git(q,C+x,C+y,v,son);
 function adim(q,a,dt){if(q.kol>=0){const w=a.w+q.kol*PI/3,x=C+Math.sin(w)*RK,y=C+Math.cos(w)*RK;q.x=x-Math.cos(w)*.42;q.z=y+Math.sin(w)*.42;q.r.yaw.rotation.y=w+PI/2;const h=q.h;h.x=q.x;h.z=q.z;h.carry=1;h.box=KUTU;h.m=a.hz>.05?'walk':'act';h.mv=a.hz*RK/1.6;h.a='idle';pose29(h,dt);}
  else{if(q.h.carry&&!q.yuk){q.h.carry=0;q.h.box=null;}if(q.bakT>0){q.bakT-=dt;q.bak=P;}else if(q.bak===P&&!q.hepB)q.bak=q.bak0||null;if(q.k==='yad')yad(q,a,dt);GECE1103.yuru(q,dt);}
  q.g.position.set(q.x,q.dy||0,q.z);if(q.it){q.it.x=q.x;q.it.z=q.z;}}
 const KUTU={visible:true};
 /* altıncı: yüzünü göstermez. Yanına varılırsa karanlığa yürür, uzaklaşılınca döner */
 function yad(q,a,dt){const d=uz(P,q.x,q.z),r=Math.hypot(q.x-C,q.z-C);if(q.serb)return;if(q.kac){if(!q.yol||r>16.4){q.g.visible=false;q.kac=0;q.yol=null;q.gz=6;}return;}if(!q.g.visible){q.gz-=dt;return;}
  if(d<5.4){q.kac=1;const w=Math.atan2(q.x-P.x,q.z-P.z);q.bak=null;GECE1103.git(q,C+(q.x-C)*.3+Math.sin(w)*15.5,C+(q.z-C)*.3+Math.cos(w)*15.5,2.1);}else if(!q.yol){const w=Math.atan2(q.x-P.x,q.z-P.z);q.r.yaw.rotation.y+=angDiff(w,q.r.yaw.rotation.y)*Math.min(1,dt*3);}}
 const kola=(a,k,i)=>{const q=a.E[k];if(!q)return;q.kol=i;q.g.visible=true;q.yol=null;q.kac=0;},birak=(a,k,x,y,v)=>{const q=a.E[k];if(!q||q.kol<0)return;q.kol=-1;if(x!=null)git(q,x,y,v||1.4);};
 /* ---------- kahraman yerine ip çocuğu ---------- */
 function benTik(z,a,dt){const q=a.ben,h=q.h,sp=a.kol?a.hz*RK:Math.hypot(P.x-a.px,P.z-a.pz)/Math.max(dt,.001);q.x=P.x;q.z=P.z;h.x=P.x;h.z=P.z;if(a.kol)q.r.yaw.rotation.y=a.w+PI/2;else if(sp>.4)q.r.yaw.rotation.y+=angDiff(Math.atan2(P.x-a.px,P.z-a.pz),q.r.yaw.rotation.y)*Math.min(1,dt*12);h.carry=a.kol||a.yuk?1:0;h.box=h.carry?KUTU:null;h.m=sp>.25?'walk':'act';h.mv=Math.min(2.2,sp/1.6);h.a='idle';pose29(h,dt);q.g.position.set(P.x,0,P.z);if(P.rig)P.rig.root.visible=false;}
 function yuk(a,k){if(a.yukM){a.yukM.parent&&a.yukM.parent.remove(a.yukM);a.yukM=null;}a.yuk=k||null;if(!k)return;const m=a.yukM=new THREE.Mesh(ag(k),KIR718.mt());m.position.set(0,k==='kova'?.55:.92,.36);a.ben.r.yaw.add(m);}
 /* ---------- çark ---------- */
 function yaslan(a,b){a.kol=b?1:0;a.kolIt.label=b?T2('Kolu bırak','Let go'):T2('Kola yaslan','Lean in');}
 const kisiS=a=>{let n=a.kol?1:0;for(const q of a.K)if(q.kol>=0)n++;return n;};
 /* C: {hiz, kul: tur başına kulaç, zin: zincir bağırsın mı, tek: tek başına}. Dönen: bu karede inen kulaç */
 function cark(z,a,dt,o){let it=0;if(a.kol){const d=Math.hypot(P.x-a.kx,P.z-a.kz)/Math.max(dt,.001);it=d>.45||a.zorla?1:0;}
  if(o.zin){if(a.zs>0){a.zs-=dt;if(a.zs<=0){a.zn=8+Math.random()*6;a.du=0;soyle('Tor','Yürü.','Walk.',1.1);}else if(it&&a.zs<o.sab){if(!a.du){a.du=1;a.hs=(a.hs||0)+1;shake(.45);sfx('clang');sparks(C,1.4,C,[[1,.7,.3]],16,5,.5,.12);a.kul=Math.max(a.k0||0,a.kul-1.5);soyle('Tor',a.hs>1?'Elim. Dur dedim sana.':'Dur dedim! Zincir atladı.',a.hs>1?'My hand. I told you to stop.':'I said stop! The chain jumped.',2.2);}it=0;}}
   else if(it&&(a.zn-=dt)<=0){a.zs=o.sus||2.8;sfx('chain');shake(.12);soyle('Tor','Dur!','Stop!',1);}}
  const h=it?(o.hiz||.36)*(o.tek?.72:1):0;a.hz+=(h-a.hz)*Math.min(1,dt*(h>a.hz?2.2:5));if(a.hz<.004)a.hz=0;const d=a.hz*dt;a.w+=d;if(a.kol){P.x=a.kx=C+Math.sin(a.w)*RK-Math.cos(a.w)*.42;P.z=a.kz=C+Math.cos(a.w)*RK+Math.sin(a.w)*.42;}
  a.gic=(a.gic||0)+d;if(a.gic>PI/6){a.gic=0;sfx('step');if((a.gn=(a.gn|0)+1)%4===0)sfx('chain');}return d/(2*PI)*(o.kul||4.6);}
 /* ---------- ip: delikten eline ---------- */
 const _u=new THREE.Vector3(0,1,0),_d=new THREE.Vector3();function ipCiz(a,x,y,z){const m=a.ip;if(x==null){m.visible=false;return;}m.visible=true;_d.set(x-C,y+.1,z-C);const l=_d.length();m.position.set(C,-.1,C);m.scale.set(1,l,1);m.quaternion.setFromUnitVectors(_u,_d.multiplyScalar(1/l));}
 /* ---------- bölge ---------- */
 function kur(b){const oz=DZ,z=newZone('dungeon',{act:0,alvl:Math.max(1,P.lvl),floor:0});z.ara940='sondaj1136';z.act940=0;z.seed=1135;z.ff=1;z.depth=1;z.git940=()=>{};z.don940={z:oz,x:P.ret?P.ret.x:0,z0:P.ret?P.ret.z:0};z.t940=0;z.don1136={x:P.x,z:P.z};
  Object.assign(z,{w1:1,ev7:1,k499:{on:0},noVar:1,noScale9:1,noW46:1,p2:1,w5:1,dc152:1,lt154:1,w2p:1,pop25:1,p268:1,p623:1,clrDone:1,layout:'rooms',reg9:null,dip767:1});
  const g=ARA940.izgara(z,47,47);g.disk(C,C,16.4,0);const r=ARA940.oda(8,8,31,31);z.rooms=[r];z.exitRoom=r;z.start={x:C+4.5,z:C+9.5};z.dipsiz940=z.yok692=1;
  const a=z.an={b,t:0,ad:-1,st:0,L:[],so:0,K:[],E:{},w:.3,hz:0,kol:0,kx:0,kz:0,kul:0,zn:7,zs:0,px:z.start.x,pz:z.start.z,s:{}};S.z=z;
  mesh(z,'cevre',0,0).receiveShadow=true;const y=mesh(z,'zemin',0,0,zeminM());y.rotation.x=-PI/2;y.receiveShadow=true;const bm=GECE1103.yan();mesh(z,'pencere',0,0,bm);a.boru=mesh(z,b>=3?'boru2':'boru',0,0,bm);
  a.cm=mesh(z,'cark',0,0);a.cm.userData.dyn=1;a.ip=mesh(z,'ip',0,0,ipM());a.ip.userData.dyn=1;a.ip.frustumCulled=false;a.ip.visible=false;
  a.al=new THREE.Mesh(GECE1103.alevG(),bm);a.al.position.set(C+ATES[0],.14,C+ATES[1]);a.al.userData.dyn=1;a.al.userData.keep12=1;z.group.add(a.al);
  a.fe=mesh(z,'fener',1.7,6.1);a.fe.position.y=0;
  a.isA={x:C+ATES[0],y:1.7,z:C+ATES[1],c:0xff9a48,i:2.6,r:11,fl:1};a.isF={x:C+1.7,y:2.4,z:C+5.4,c:0xffb060,i:1.5,r:10};a.isK={x:C,y:1.1,z:C,c:0x3a86ff,i:0,r:12};a.isG={x:C-2,y:4.5,z:C-12,c:0x7088b0,i:.8,r:14};z.lights.push(a.isA,a.isF,a.isK,a.isG);
  z.seen=new Uint8Array(z.W*z.H).fill(1);z.netReady=1;z.name=T2('Yıl 0','Year 0');a.cik=nokta(z,4.5,14.6,T2('Yeter','Enough'),()=>cik(z,0),1.5);
  P.ret=null;switchZone(z,z.start);if(P.cam)P.cam=0;S.z=z;/* önceki bölümün kapanışı 940 üzerinden burayı sıfırlar */a.ben=kisi(z,'ben',4.5,9.5,PI);a.K.splice(a.K.indexOf(a.ben),1);
  a.kolIt=nokta(z,0,RK,T2('Kola yaslan','Lean in'),()=>{if(!a.kolAc){msg(T2('Şimdi değil.','Not now.'));return;}yaslan(a,!a.kol);if(a.kol){a.kx=P.x;a.kz=P.z;}},1.9);a.kolIt.used=true;
  a.adim=BOLUM1136.kur(z,a,b);ilerle(z,a);banner(T2(...K.AD[b]),T2(...K.ALT[b]));return z;}
 function ilerle(z,a){a.ad++;a.st=0;const q=a.adim[a.ad];if(!q){a.bit=a.bit||.01;return;}S.kar=a.kar||0;ortu(S.kar);if(q.k)q.k(a);}
 function sil(){S.kar=0;ortu(0);if(S.el)S.el.classList.remove('on');if(P&&P.rig)P.rig.root.visible=true;S.z=null;}
 function cik(z,tam){if(z.cik1136)return;z.cik1136=1;const a=z.an,b=a.b,d=z.don1136;ARA940.hud('');bossWipe(()=>{if(Z!==z)return;sil();if(tam)K.bitti(b,a.s);P.ret=z.don940.z?{x:z.don940.x,z:z.don940.z0}:null;
   if(tam&&b<4){try{kur(b+1);return;}catch(e){S.err=String(e&&e.stack||e);console.warn('1136',e);sil();}}
   switchZone(TOWN,{x:d.x,z:d.z});save();const o=HK29.by&&HK29.by.Hollis;if(tam&&o)after(.8,()=>{try{bark29(o,T2('Bunu kimseye anlatmadım. Sen de anlatma.','I have told this to no one. Do not tell it either.'));}catch(e){}});
   else if(!tam&&K.rec().b)after(.8,()=>msg(T2('Hollis kaldığı yerden anlatır.','Hollis will go on from where he stopped.')));});}
 function tik(z,dt){const a=z.an;if(!a||!a.ben)return;while(z.tele.length){const o=z.tele.pop();if(o.g&&o.g.parent)o.g.parent.remove(o.g);}if(z.enemies.length)z.enemies.length=0;if(a.t<12)for(const o of z.group.children)if(o.visible&&/^(is990|duman990|bosluk671|ucurum692)$/.test(o.name))o.visible=false;
  a.t+=dt;a.st+=dt;P.hp=ST.maxHp;P.ifr=Math.max(P.ifr||0,.5);sozTik(a,dt);const q=a.adim[a.ad];
  if(q&&!a.bit){if(q.t(a,dt))ilerle(z,a);else if((a.hd=(a.hd||0)-dt)<=0){a.hd=.12;const h=q.h?q.h(a):null;ARA940.hud(h?h[0]:'',h&&h[1]!=null?h[1]:null);}}else if(a.bit){if(a.bit===.01)ARA940.hud('');a.bit+=dt;if(sus(a)&&a.bit>1.2)cik(z,1);}
  benTik(z,a,dt);for(const k of a.K)if(k.g.visible||k.gz>0)adim(k,a,dt);a.px=P.x;a.pz=P.z;
  a.cm.rotation.y=a.w;a.kolIt.x=C+Math.sin(a.w)*RK;a.kolIt.z=C+Math.cos(a.w)*RK;a.kolIt.used=!a.kolAc&&!a.kol;const s=a.isA.i>.3?.62+a.isA.i*.16:.001;a.al.scale.set(s,s*(1+.16*Math.sin(a.t*11)),s);a.al.rotation.y=a.t*1.2;
  /* kimse deliğe basmaz */const d=uz(P,C,C);if(d<1.05&&!a.kol){const e=d||1;P.x=C+(P.x-C)/e*1.06;P.z=C+(P.z-C)/e*1.06;if(!d)P.z=C+1.06;}}
 if(K.AK){ARA940.ekle('sondaj1136',{ad:['Yıl 0','Year 0'],alt:['Sondaj','The drilling'],kur(){},tik(z,dt){try{tik(z,dt);}catch(e){S.err=String(e&&e.stack||e);throw e;}},sil},1136);ON.add('bolge',(z,o)=>{if(o&&o.ara940==='sondaj1136'&&z!==o&&!(z&&z.ara940==='sondaj1136'))sil();},1,'sondaj1136');}
 function gir(b){if(!K.on()||S.wip||Z!==TOWN||P.dead)return false;S.wip=1;const p=P;bossWipe(()=>{S.wip=0;if(Z!==TOWN||P!==p||P.dead)return;try{kur(b==null?K.rec().b:b);}catch(e){S.err=String(e&&e.stack||e);console.warn('1136',e);sil();if(Z!==TOWN)switchZone(TOWN,{x:30,z:32.8});}});return true;}
 return{S,C,RK,ATES,IPY,VINC,TEKNE,yer,ag,mesh,soyle,sus,ortu,kisi,nokta,kaldir,git,kola,birak,yaslan,kisiS,cark,ipCiz,yuk,koniM,gir,kur,cik,tik,uz};
})();
