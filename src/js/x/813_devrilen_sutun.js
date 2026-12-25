/* 813 · Devrilen Sütun: mahzeni ayakta tutan taş da düşer. Serbest duran sütuna vur: ilk vuruşta toz döker, ikincide yan yatar, üçüncüde senden öteye devrilir,
 altında kalanı ezer ve serer, yerde üç parçaya kırılıp yuvarlanır. Patronun yer sarsan darbesi de sütunu çatlatır; devrilen taş patronu da sersemletir.
 Devrilen gövde sütunun kendi parçalarıdır (duvar, 834'ün demeti, 557'nin halkaları); kırık kaide yerinde kalır ve yolu eskisi gibi tutar, ızgara değişmez.
 Oyuncuya hasar vermez. Çizim: yalnız devrilirken 4–9, sonra küle karışır. Kapatma: ?c813=0 */
const SUTUN813=(()=>{
 const off=/[?&]c813=0\b/.test(location.search),S={z:null,L:[],D:[],n:0,ey:0},m4=new THREE.Matrix4(),mw=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),s=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),X=new THREE.Vector3(),c0=new THREE.Color(),SIF=new THREE.Matrix4().makeScale(0,0,0);
 const on=()=>!off&&!LOW&&!NET.on;const KB=.52;if(!PERSIST.includes('sut813'))PERSIST.push('sut813');
 /* serbest sütunlar: sekiz komşusu açık, süs değil sütun olarak işaretli taş hücre */
 function bul(z){const W=z.W,g=z.grid,O=[];for(let y=2;y<z.H-2;y++)for(let x=2;x<W-2;x++){const i=y*W+x;if(g[i]!==1||!z.pil||!z.pil.has(i))continue;let k=1;for(let a=-1;a<=1&&k;a++)for(let b=-1;b<=1;b++)if((a||b)&&g[i+a*W+b]!==0){k=0;break;}if(k)O.push([x+.5,y+.5]);}return O;}
 function kur(z){S.L.length=0;S.D.length=0;if(!on()||!z||z.kind!=='dungeon'||!KG800.mahzen(z)||!z.brk)return;
  for(const[x,y]of bul(z)){const b={x,z:y,r:.62,g:new THREE.Object3D(),kind:'sutun813',can:3,son:-9,P:null,eg:0,sal:0,ax:0,az:0};z.brk.push(b);S.L.push(b);}}
 /* sütunun örnekleri: yerdeki kiremit ve kırıntı hariç */
 function parca(b){if(b.P)return b.P;const L=[];Z.group.updateMatrixWorld(true);Z.group.traverse(o=>{if(!o.isInstancedMesh||!o.visible||o.userData.y813)return;const h=o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox);for(let i=0;i<o.count;i++){o.getMatrixAt(i,m4);const e=m4.elements;const x=o.matrixWorld.elements[12]+e[12],z=o.matrixWorld.elements[14]+e[14];if(Math.abs(x-b.x)>.3||Math.abs(z-b.z)>.3)continue;mw.multiplyMatrices(o.matrixWorld,m4);const u=mw.elements,top=u[13]+Math.abs(u[5])*h.max.y+Math.abs(u[1])*h.max.x+Math.abs(u[9])*h.max.z;if(top<.35||top>7)continue;
    if(o.instanceColor)o.getColorAt(i,c0);else c0.setRGB(1,1,1);L.push({o,i,m:m4.clone(),w:mw.clone(),c:c0.clone(),top,alt:u[13]+u[5]*h.min.y});}});return b.P=L;}
 const yaz=(k,m)=>{k.o.setMatrixAt(k.i,m);k.o.instanceMatrix.needsUpdate=true;};
 /* çatlayan sütun: eğilir, titrer */
 function eg(b,a){for(const k of parca(b)){X.set(b.az,0,-b.ax);q.setFromAxisAngle(X,a);mw.makeRotationFromQuaternion(q);m4.makeTranslation(b.x,0,b.z).multiply(mw).multiply(mw.makeTranslation(-b.x,0,-b.z));m4.multiply(k.w);mw.copy(k.o.matrixWorld).invert().multiply(m4);yaz(k,mw);}}
 const ses=(k)=>{try{const c=AU.ctx;if(!c||!SET.sound)return;if(k===0){nz(.12,900,.24,1.6,300);tone(88,.18,'triangle',.14,60);}
  else if(k===1){nz(.9,240,.22,2.4,120,'lowpass');for(let i=0;i<6;i++)nz(.04,1300+i*340,.09,5,null,null,.08+i*.11);tone(63,.9,'sawtooth',.05,41);}
  else{tone(44,1.1,'sine',.62,21);nz(.7,260,.62,.7,55,'lowpass');nz(.16,2100,.26,1.3,420);for(let i=0;i<7;i++)nz(.06,500+Math.random()*900,.13,3,null,null,.12+i*.09);}}catch(e){}};
 const toz=(x,y,z,n,v)=>{for(let i=0;i<n;i++)PN.emit(x+(Math.random()-.5)*.8,y+Math.random()*.3,z+(Math.random()-.5)*.8,(Math.random()-.5)*v,.3+Math.random()*.9,(Math.random()-.5)*v,.8+Math.random()*.9,.22+Math.random()*.34,[.35,.32,.29],.5,1.6,1.7,.5);};
 function vur(b,dx,dz,g){if(b.dead||T-b.son<.16)return;b.son=T;const l=Math.hypot(dx,dz)||1;b.ax=dx/l;b.az=dz/l;b.can-=g||1;const n=MOBILE?5:10;
  for(let i=0;i<n;i++)try{spawnDebris(b.x-b.ax*.45,.6+Math.random()*1.2,b.z-b.az*.45,-b.ax*2+(Math.random()-.5)*3,1.5+Math.random()*2.5,-b.az*2+(Math.random()-.5)*3,'chunk',0x5a524a);}catch(e){}
  toz(b.x,2.1,b.z,MOBILE?3:7,1);shake(.16);
  if(b.can>0){ses(0);b.sal=.38;b.hed=b.can===1?.085:.022;if(!P.sut813){P.sut813=1;msg(T16('Sütun çatladı. Vurmayı sürdür, düşmanın üstüne devrilsin.','The pillar cracked. Keep striking and it will fall on them.'));}return;}
  devir(b);}
 /* ---- devrilme ---- */
 function ort(k,geo,m){const im=new THREE.InstancedMesh(geo||k.o.geometry,k.o.material,1);im.userData.y813=1;im.userData.keep12=1;im.frustumCulled=false;im.castShadow=false;im.setMatrixAt(0,m||k.w);im.setColorAt(0,k.c);return im;}
 /* geometriyi yükseklik aralığına göre ayır: köşeler ortak, yalnız dizin ayrı */
 function dilim(k,y0,y1){const g=k.o.geometry,po=g.attributes.position,ix=g.index?g.index.array:null,n=ix?ix.length:po.count,O=[],e=k.w.elements;for(let i=0;i<n;i+=3){let y=0;for(let j=0;j<3;j++){const v=ix?ix[i+j]:i+j;y+=e[1]*po.getX(v)+e[5]*po.getY(v)+e[9]*po.getZ(v)+e[13];}y/=3;if(y>=y0&&y<y1)for(let j=0;j<3;j++)O.push(ix?ix[i+j]:i+j);}
  if(!O.length)return null;const h=new THREE.BufferGeometry();for(const a in g.attributes)h.setAttribute(a,g.attributes[a]);h.setIndex(O);h.userData.b813=1;return h;}
 function devir(b){const z=Z,L=parca(b);b.dead=1;const i9=z.brk.indexOf(b);if(i9>=0)z.brk.splice(i9,1);S.n++;ses(1);
  const G=new THREE.Group(),kai=new THREE.Group(),AR=[[KB,1.22],[1.22,1.92],[1.92,99]],TA=AR.map(()=>new THREE.Group());G.position.set(b.x+b.ax*.30,KB,b.z+b.az*.30);for(const t of TA)G.add(t);
  const yer=(o,t)=>{o.position.set(-G.position.x,-KB,-G.position.z);t.add(o);};
  for(const k of L){const kutu=k.o.geometry.type==='BoxGeometry'&&k.top-k.alt>1.2;yaz(k,SIF);
   if(kutu){k.w.decompose(p,q,s);const bol=(y0,y1,t,o)=>{const M=new THREE.Matrix4().compose(new THREE.Vector3(p.x,(y0+y1)/2,p.z),q,new THREE.Vector3(s.x*(o||1),y1-y0,s.z*(o||1)));const im=ort(k,null,M);if(t===kai)t.add(im);else yer(im,t);};bol(k.alt,KB-.06,kai);AR.forEach(([a,c],i)=>bol(a+.03,Math.min(c,k.top)-.02,TA[i],.98));}
   else if(k.top-k.alt>.7){const g0=dilim(k,-9,KB);if(g0)kai.add(ort(k,g0));AR.forEach(([a,c],i)=>{const h=dilim(k,a,c);if(h)yer(ort(k,h),TA[i]);});}
   else{const y=(k.top+k.alt)/2;if(y<KB)kai.add(ort(k));else yer(ort(k),TA[AR.findIndex(a=>y<a[1])]);}}
  z.group.add(G,kai);/* kırık ağız: kaidenin üstünde sivri taşlar */
  try{for(let i=0;i<3;i++){const r=KIR718.ob(z,KIR718.geo().tas,b.x+Math.sin(i*2.1)*.20,KB-.10,b.z+Math.cos(i*2.1)*.20);r.scale.setScalar(.55);r.rotation.y=i*2.4;}}catch(e){}
  S.D.push({z,b,G,TA,a:Math.max(.085,b.eg),v:.35,t:0,ev:0,son:0});tele({shape:'line',x:b.x,z:b.z,ang:Math.atan2(b.ax,b.az),len:3.6,w:1.7,delay:.72,own:'p',s:skillInst(P.load[0]),mult:0,col:0xc8c0b0});shake(.2);}
 function carp(o){const b=o.b,z=o.z;ses(2);shake(.85);rumble(.8,1,220);if(!NET.on&&typeof zpulse34==='function')zpulse34(.93,.3);
  const an=Math.atan2(b.ax,b.az);KG800.iz(b.x+b.ax*1.9,b.z+b.az*1.9,3.4,1.5,Math.atan2(-b.az,b.ax),3,1,.12);for(let i=1;i<=4;i++)toz(b.x+b.ax*i*.8,.15,b.z+b.az*i*.8,MOBILE?4:9,4.2);ringFx(b.x+b.ax*2,b.z+b.az*2,0xc8b8a0,.4,3.4,.35);
  for(let i=0;i<(MOBILE?8:18);i++)try{const k=.6+Math.random()*2.6,w=Math.random()<.5?1:-1;spawnDebris(b.x+b.ax*k,.3,b.z+b.az*k,b.az*w*(1+Math.random()*3)+b.ax,2+Math.random()*3.5,-b.ax*w*(1+Math.random()*3)+b.az,'chunk',0x5a524a);}catch(e){}
  let n=0;if(!guestNet()){const sk=skillInst(P.load[0]);for(const e of z.enemies.slice()){if(e.dead||e.ally||e.hidden)continue;const ex=e.x-b.x,ez=e.z-b.z,al=ex*b.ax+ez*b.az,pe=Math.abs(ex*b.az-ez*b.ax);if(al<-.2||al>3.6+(e.r||.4)||pe>.95+(e.r||.4))continue;n++;
    try{dealHit(e,sk,e.boss||e.lord?3.2:5.2,{fx:b.x,fz:b.z,kb:3.5,noLuck:1});}catch(x){}if(!e.dead)e.ail.stunned=Math.max(e.ail.stunned||0,e.boss||e.lord?.9:1.8);}}
  S.ez=n;if(n>=3)slowmo(.3);
  /* üç taş ayrılır */z.group.updateMatrixWorld(true);o.P=o.TA.map((t,i)=>{const w=new THREE.Group(),me=new THREE.Vector3(0,[.87,1.57,2.22][i]-KB,0).applyMatrix4(o.G.matrixWorld);w.position.copy(me);z.group.add(w);w.updateMatrixWorld(true);w.attach(t);return{w,vy:1.1+Math.random()*1.3,vx:b.ax*(.4+i*.75)+(Math.random()-.5)*1.1,vz:b.az*(.4+i*.75)+(Math.random()-.5)*1.1,rx:(Math.random()-.5)*1.6,ry:(Math.random()-.5)*2.6,y0:.36,d:0};});z.group.remove(o.G);}
 function sil(o){for(const k of o.P||[]){o.z.group.remove(k.w);k.w.traverse(m=>{if(m.isInstancedMesh){if(m.geometry.userData.b813){m.geometry.setIndex(null);m.geometry.attributes={};}m.dispose&&m.dispose();}});}}
 if(!off){
  {const _b=breakProp;breakProp=function(b){if(b&&b.kind==='sutun813'){if(!b.dead)vur(b,b.x-P.x,b.z-P.z,1);return;}return _b.apply(this,arguments);};}
  {const _r=ringFx;let ic=0;ringFx=function(x,z,c,r0,r1){const r=_r.apply(this,arguments);if(!ic&&r1>=2.6&&S.z===Z&&S.L.length&&x!=null){ic=1;try{for(const b of S.L)if(!b.dead){const d=Math.hypot(b.x-x,b.z-z);if(d>.2&&d<Math.min(2.4,r1*.55))vur(b,b.x-x,b.z-z,1);}}catch(e){}ic=0;}return r;};}
  XTICK.push(dt=>{if(S.z!==Z){S.z=Z;try{kur(Z);}catch(e){console.warn('813',e);}}if(!(dt>0)||!S.L.length)return;
   for(const b of S.L){if(b.dead||!(b.sal>0||b.hed&&b.eg<b.hed-.001))continue;b.sal-=dt;b.eg+=(b.hed-b.eg)*Math.min(1,dt*9);eg(b,b.eg+(b.sal>0?Math.sin(b.sal*62)*.022*b.sal/.38:0));}
   for(let i=S.D.length-1;i>=0;i--){const o=S.D[i];if(o.z!==Z){S.D.splice(i,1);continue;}o.t+=dt;
    if(!o.ev){o.v+=dt*(5.2*Math.sin(o.a)+.5);o.a+=o.v*dt;X.set(o.b.az,0,-o.b.ax);const son=1.5708+.10;if(o.a>=son){o.a=son;o.ev=1;}o.G.quaternion.setFromAxisAngle(X,o.a);if(Math.random()<dt*30)toz(o.b.x+o.b.ax*Math.sin(o.a)*1.6,KB+Math.cos(o.a)*1.6,o.b.z+o.b.az*Math.sin(o.a)*1.6,1,.6);if(o.ev){carp(o);o.t=0;}continue;}
    if(o.t<1.6)for(const k of o.P){k.vy-=dt*13;k.w.position.x+=k.vx*dt;k.w.position.z+=k.vz*dt;k.w.position.y+=k.vy*dt;k.w.rotateY(k.ry*dt);k.w.rotateX(k.rx*dt);if(k.w.position.y<k.y0){k.w.position.y=k.y0;if(k.vy<-1.4&&!k.d){k.d=1;toz(k.w.position.x,.1,k.w.position.z,3,1.6);}k.vy=k.vy<-1.6?-k.vy*.28:0;const f=Math.pow(.02,dt);k.vx*=f;k.vz*=f;k.rx*=f;k.ry*=f;}}
    else if(o.t>9){const k=(o.t-9)/2.2;for(const w of o.P)w.w.position.y=w.y0-k*k*.95;if(k>=1){sil(o);S.D.splice(i,1);}}}
  });}
 return {S,on,vur,devir,parca};
})();
