/* 751 · Cümbüş 21 · ölüm ve kalabalık
   4 taşma vuruşunda uçan ve duvara çarpan beden · 5 elemente göre ölüm (ateş: kül olup savrulur, şimşek: kömürleşip kaskatı devrilir; buz 07b'de kırılır)
   6 kül imzası: her ölüm yere kül bırakır, kül birikir, içinden geçince savrulur (tek InstancedMesh, tek çizim)
   7 katliam: 10/25/50 öldürmede ekran kenarı kızarır, boru öter, kısa hız bonusu · 21 element birleşimleri.
   Hasar yalnız 21'de var; çok oyunculuda misafir hasar vermez. Kapatma: ?c751=0 ya da SET.cumbus750=0 */
const OLM751=(()=>{
 const C=CMB750,AK=acik710(751),{rr,rnd,vb,mob}=C,on=()=>AK&&C.lv()>0,S={z:null,uc:[],ol:[],n:0,duvar:0,kat:0,katT:0,bir:{},birT:0,birN:0,savur:0,scan:0,isin:0};
 const GRI=[[.46,.435,.4],[.33,.31,.285],[.6,.57,.53]];

 /* ---------- 6 · kül yığınları ---------- */
 const N=LOW?24:mob()?48:90,px=new Float32Array(N),pz=new Float32Array(N),ps=new Float32Array(N),pt=new Float32Array(N),pr=new Float32Array(N),ph=new Float32Array(N);
 let im=null,im4=new THREE.Matrix4(),q4=new THREE.Quaternion(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),UP=new THREE.Vector3(0,1,0),sira=0,canli=0;
 function doku(){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  /* önce is lekesi (her zeminde kenarı okunur), üstüne ışığı sol üstten alan kül tepeciği, en son kömür ve kemik kırıntısı */
  for(let i=0;i<150;i++){const a=rnd()*6.283,r=Math.sqrt(rnd())*50;x.globalAlpha=(1-r/58)*.2;x.fillStyle='#1d1916';x.beginPath();x.arc(64+Math.cos(a)*r,64+Math.sin(a)*r,3+rnd()*9,0,7);x.fill();}
  for(let i=0;i<430;i++){const a=rnd()*6.283,r=Math.pow(rnd(),.7)*39,X=Math.cos(a)*r,Y=Math.sin(a)*r,g=Math.max(70,Math.min(214,146-(X*.6+Y)*1.15+rnd()*44-22))|0;x.globalAlpha=(1-r/46)*.5+.05;x.fillStyle=`rgb(${g},${g-7},${g-17})`;x.beginPath();x.arc(64+X,64+Y,1.5+rnd()*5.5*(1-r/50),0,7);x.fill();}
  for(let i=0;i<54;i++){const a=rnd()*6.283,r=rnd()*47,g=rnd()<.65?26:226;x.globalAlpha=.75;x.fillStyle=`rgb(${g},${g-4},${g-12})`;x.fillRect(64+Math.cos(a)*r,64+Math.sin(a)*r,1.4+rnd()*1.6,1.4+rnd()*1.2);}
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
 function kur(){if(im)return;vb(()=>{
  const g=new THREE.PlaneGeometry(1,1,6,6).rotateX(-Math.PI/2),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),r=Math.hypot(x,z)*2;p.setY(i,Math.max(0,1-r*r)*.16*(.75+.5*rnd()));}g.computeVertexNormals();
  /* normaller yukarı yaslanır: yığın tek yandan kararmaz, zeminle aynı ışığı alır */
  {const q=g.attributes.normal;for(let i=0;i<q.count;i++){v1.set(q.getX(i)*.35,1,q.getZ(i)*.35).normalize();q.setXYZ(i,v1.x,v1.y,v1.z);}}
  im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({map:doku(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}),N);});
  im.name='kul751';im.frustumCulled=false;im.renderOrder=1;im.count=0;im.userData.keep12=1;im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(im);}
 function yaz(i){const s=ps[i];if(s<=.02)im4.makeScale(0,0,0);else im4.compose(v1.set(px[i],.02+(i%12)*.0012,pz[i]),q4.setFromAxisAngle(UP,pr[i]),v2.set(s,ph[i]*Math.min(1,s),s));im.setMatrixAt(i,im4);im.instanceMatrix.needsUpdate=true;}
 function ekle(x,z,b){kur();
  for(let i=0;i<canli;i++)if(pt[i]>.3&&(px[i]-x)**2+(pz[i]-z)**2<1.2){pt[i]=Math.min(2.3,pt[i]+b*.32);ph[i]=Math.min(2.2,ph[i]+.28);return i;}
  const i=canli<N?canli++:(sira=(sira+1)%N);px[i]=x;pz[i]=z;ps[i]=.05;pt[i]=b;pr[i]=rnd()*6.283;ph[i]=.8+rnd()*.5;im.count=canli;yaz(i);S.n++;return i;}
 function savur(i,dx,dz,g){const s=ps[i],n=Math.round((LOW?4:mob()?7:13)*Math.min(1.6,s)*g);S.savur++;
  if(C.fxOk())for(let k=0;k<n;k++){const a=rnd()*6.283,r=rnd()*s*.42,yan=rr(-1.3,1.3);PN.emit(px[i]+Math.cos(a)*r,rr(.05,.3),pz[i]+Math.sin(a)*r,dx*rr(.8,2.6)-dz*yan,rr(.5,1.9),dz*rr(.8,2.6)+dx*yan,rr(.7,1.5),rr(.07,.17),GRI[k%3],.5,1.5,1.4,.6);}
  pt[i]=s*.42<.42?0:s*.42;ph[i]*=.7;if(typeof SES753!=='undefined')SES753.puf();}
 function temizle(){for(let i=0;i<canli;i++)pt[i]=ps[i]=0;canli=0;sira=0;if(im)im.count=0;S.uc.length=S.ol.length=0;S.kat=0;S.katT=0;}

 /* ---------- 4 · taşma vuruşu ---------- */
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!on()||!e||!e.dead||!s||s.cosm||e.uc751||e.gone||e.boss||e.lord||e.ash||e.shock277||!e.rig||C.calm()||e.pvp!=null)return;
  const over=(dmg-(e.h750||dmg))/Math.max(1,e.max);if(!(over>.5))return;e.uc751=1;
  const fx=o&&o.fx!=null?o.fx:P.x,fz=o&&o.fz!=null?o.fz:P.z;let dx=e.x-fx,dz=e.z-fz,l=Math.hypot(dx,dz);if(l<.05){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);l=1;}
  const k=Math.min(1.6,over),f=(14+11*k)*(e.rar>=2?.75:1);e.fling=1;e.dvx=dx/l*f;e.dvz=dz/l*f;e.fy=e.fy||0;e.fvy=Math.max(e.fvy||0,3.6+2.1*k);e.fspin=e.fspin||(rnd()<.5?-1:1)*2.4;e.bounces277=0;
  if(S.uc.length<(LOW?3:8))S.uc.push(e);
  if(C.fxOk())for(let i=0;i<(mob()?5:10);i++)PN.emit(e.x,rr(.3,1.1),e.z,dx/l*rr(1,5),rr(.2,1),dz/l*rr(1,5),rr(.35,.7),rr(.12,.24),GRI[i%3],0,2,2,.4);
 },-30,'olm751u');
 function carpti(e,sp){
  S.duvar++;const nx=e.dvx/sp,nz=e.dvz/sp,x=e.x+nx*(e.r+.2),z=e.z+nz*(e.r+.2);e.dvx*=-.2;e.dvz*=-.2;e.fvy=2;C.sars(.2);C.dalga(x,z,4.5,.7);rumble(.5,.6,90);
  if(typeof SES753!=='undefined')SES753.duvar();
  if(!C.fxOk())return;
  smoke(x,.8,z,mob()?5:10,[.3,.27,.23],.75,1.1,.7);
  const n=LOW?3:mob()?5:9;for(let i=0;i<n;i++)vb(()=>spawnDebris(x,rr(.5,1.7),z,-nx*rr(1,4)+rr(-2,2),rr(1.5,5),-nz*rr(1,4)+rr(-2,2),'chunk',i%2?0x6f675c:0x4d473f));
  vb(()=>impactDecal(TEX.crack,x-nx*.3,z-nz*.3,2.1,0xffffff,.9,18));
 }

 /* ---------- ölüm kaydı: kül, köz ve kömür buradan yürür ---------- */
 ON.add('kill',e=>{
  if(!on()||!e||e.ally||!Z||Z.kind!=='dungeon')return;
  if(S.ol.length<(LOW?24:60))S.ol.push({e,t:0,a:0,x:e.x,z:e.z});
  katliam();
 },-40,'olm751k');
 function komur(e){/* 5 · şimşek: kömürleşme */
  e.km751=1;const M=e.rig.mats;if(M)for(const m of M){if(m.color)m.color.setHex(0x0c0b0c);if(m.emissive){m.emissive.setHex(0x2c3f7a);}}
  if(C.fxOk()){for(let i=0;i<3;i++){const a=i*2.1+rnd();boltFx([[e.x,rr(.4,1.5),e.z],[e.x+Math.cos(a)*rr(.8,1.5),.05,e.z+Math.sin(a)*rr(.8,1.5)]],0xbfd0ff);}}
 }
 ON.add('enemies',dt=>{
  if(!Z)return;if(S.z!==Z){S.z=Z;temizle();}
  if(!on())return;
  /* uçan bedenler */
  for(let i=S.uc.length-1;i>=0;i--){const e=S.uc[i],sp=Math.hypot(e.dvx||0,e.dvz||0);
   if(!e.dead||e.gone||e.dead>1.2||sp<2.2){S.uc.splice(i,1);continue;}
   if(blocked(e.x+e.dvx/sp*(e.r+.3),e.z+e.dvz/sp*(e.r+.3),.05)){S.uc.splice(i,1);carpti(e,sp);}}
  const fx=C.fxOk();
  for(let i=S.ol.length-1;i>=0;i--){const o=S.ol[i],e=o.e,r=e.rig;o.t+=dt;if(!e.gone){o.x=e.x;o.z=e.z;}
   const gor=r&&r.root&&r.root.visible&&!e.gone,sc=e.d?.sc||1;
   if(gor&&e.shock277&&!e.boss){
    if(!e.km751)komur(e);
    if(!r.gm&&r.body){const d=e.dead,k=Math.max(0,Math.min(1,(d-.4)/.46));r.body.rotation.x=d<.4?Math.sin(d*70)*.05:-1.5*k*k;if(k>=1&&!e.kd751){e.kd751=1;if(fx)smoke(e.x,.12,e.z,mob()?3:6,[.05,.05,.055],.6,1,.6);if(typeof SES753!=='undefined')SES753.devril();}}
    if(o.t>.5&&!o.em&&r.mats){o.em=1;for(const m of r.mats)if(m.emissive)m.emissive.setHex(0x000000);}
    if(fx&&rnd()<dt*(mob()?6:12))PN.emit(e.x+rr(-.3,.3),rr(.3,1)*sc,e.z+rr(-.3,.3),0,rr(.5,1.1),0,1.1,.16,[.05,.05,.055],-.2,.5,1.8,.5);
   }else if(gor&&e.ash&&!e.boss&&o.t>.3){/* 5 · ateş: beden kül pulları hâlinde savrulur */
    o.a+=fx?dt*(LOW?10:mob()?20:38):0;const y=Math.max(.25,(r.body?.scale?.y||1)*1.2)*sc;
    while(o.a>1){o.a--;PN.emit(e.x+rr(-.35,.35)*sc,rr(.1,y),e.z+rr(-.35,.35)*sc,.9+rr(-.4,.6),rr(.5,1.5),-.5+rr(-.4,.4),rr(.8,1.6),rr(.05,.12),GRI[rnd()*3|0],-.25,.5,.6,.8);
     if(rnd()<.22)PA.emit(e.x+rr(-.3,.3)*sc,rr(.1,y),e.z+rr(-.3,.3)*sc,.8,rr(.7,1.6),-.4,rr(.5,1),.055,[1,.5,.14],-.3,.4,0);}
    if(o.t>1.5){e.gone=1;o.t=9;if(fx)smoke(e.x,.25,e.z,mob()?3:6,[.42,.4,.37],.6,1.1,.5);}/* beden bitti: kalan külü yığın devralır (görünürlüğü 32 her kare yazar) */
   }
   if(o.t>=(e.gone?.45:e.ash?1.55:1.75)){S.ol.splice(i,1);
    if(e.boss||e.lord){for(let k=0;k<5;k++)ekle(o.x+Math.cos(k*1.26)*.9*(k?1:0),o.z+Math.sin(k*1.26)*.9*(k?1:0),1.9);}
    else ekle(o.x,o.z,(e.ash?1.45:1.12)*Math.min(1.5,.75+.25*sc)*(e.rar>=2?1.35:1));}
  }
  /* yığınlar: büyüme, içinden geçince savrulma, dalgada kalkma */
  if(!canli)return;S.scan-=dt;const bak=S.scan<=0;if(bak)S.scan=.07;
  const ox=S.ox==null?P.x:S.ox,oz=S.oz==null?P.z:S.oz;let mx=0,mz=0,hiz=0;
  if(bak){mx=P.x-ox;mz=P.z-oz;hiz=Math.hypot(mx,mz);S.ox=P.x;S.oz=P.z;}
  const D=C.S.dalga,now=performance.now()/1000;
  for(let i=0;i<canli;i++){
   if(Math.abs(ps[i]-pt[i])>.012){ps[i]+=(pt[i]-ps[i])*Math.min(1,dt*(pt[i]<ps[i]?9:2.2));yaz(i);}
   else if(!pt[i]&&ps[i]){ps[i]=0;yaz(i);}
   if(!bak||ps[i]<.4||pt[i]<ps[i]*.7)continue;
   if(hiz>.09&&hiz<3&&(px[i]-P.x)**2+(pz[i]-P.z)**2<(ps[i]*.36+.28)**2){savur(i,mx/hiz,mz/hiz,1);continue;}
   for(const w of D){if(w.g<.8||now-w.t>.12)continue;const dx=px[i]-w.x,dz=pz[i]-w.z,d=Math.hypot(dx,dz)||1;if(d<w.r*.42){savur(i,dx/d*1.4,dz/d*1.4,.7);break;}}
  }
 },-20,'olm751e');

 /* ---------- 7 · katliam sayacı ---------- */
 const KH=[0,.06,.1,.14];let el=null;
 function katliam(){const s=P.streak|0,k=s===10?1:s===25?2:s===50||s>50&&s%50===0?3:0;if(!k||S.sonS===s){if(!k)S.sonS=0;return;}S.sonS=s;
  S.kat=k;S.katT=4+k;
  if(!el){el=document.createElement('div');el.id='kat750';el.setAttribute('aria-hidden','true');document.body.appendChild(el);}
  el.className='k'+k+(C.calm()?' sakin':'');requestAnimationFrame(()=>el.classList.add('on'));
  const b=document.querySelector('#streakB span');if(b)b.textContent+=T16(` · +%${KH[k]*100|0} hız`,` · +${KH[k]*100|0}% speed`);
  if(typeof SES753!=='undefined')SES753.boru(k);C.yakin(.9,.25);
  if(C.fxOk()){ringFx(P.x,P.z,0xff4a20,.4,3+k,.5);for(let i=0;i<(mob()?8:16)*k;i++){const a=rnd()*6.283;PA.emit(P.x+Math.cos(a)*.7,.1,P.z+Math.sin(a)*.7,Math.cos(a)*1.4,rr(2,4.5),Math.sin(a)*1.4,rr(.5,.9),rr(.06,.12),[1,rr(.25,.55),.1],1,1,0);}}}
 XTICK.push(dt=>{if(!(S.katT>0))return;S.katT-=dt;if(S.katT<=0||!P||P.dead||MODE!=='play'){S.katT=0;S.kat=0;if(el)el.classList.remove('on');}});
 {const _m=mSpeed;mSpeed=function(){const v=_m.apply(this,arguments);return S.katT>0?v*(1+KH[S.kat]):v;};}

 /* ---------- 21 · element birleşimleri ---------- */
 const AD={parca:['PARAMPARÇA','SHATTERED','cold'],buhar:['BUHAR','STEAM BURST','stun'],yuk:['AŞIRI YÜK','OVERLOAD','fire'],plazma:['PLAZMA','PLASMA ARC','light']};
 const ust=s=>{let b=s.sk.el||'phys',m=-1;for(const el of ELS){const v=s.pk[el]||0;if(v>m){m=v;b=el;}}return b;};
 ON.add('preHit',e=>{const A=e.ail;e.st751=A?(A.frozen>0?1:0)|(A.ign>0?2:0)|(A.shock>0?4:0):0;},-40,'olm751p');
 ON.add('hit',(e,s,dmg,crit,o)=>{
  const st=e.st751;if(!st||!on()||!s||s.call||s.cosm||!s.sk||!s.pk||o&&(o.dot||o.echo)||NET.cosm||T-(e.bt751||-9)<1.4)return;
  const el=ust(s);let k=null;
  if(st&1&&el==='light')k='parca';else if(st&2&&el==='cold')k='buhar';else if(st&4&&el==='fire')k='yuk';else if(st&2&&el==='light')k='plazma';
  if(!k)return;const now=performance.now();if(now-S.birT>500){S.birT=now;S.birN=0;}if(S.birN>=(LOW?2:4))return;S.birN++;e.bt751=T;
  S.bir[k]=(S.bir[k]||0)+1;birles(k,e,s);
 },-60,'olm751b');
 function birles(k,e,s){
  const x=e.x,z=e.z,A=e.ail,vur=!guestNet(),R0=k==='parca'?2.9:k==='buhar'?2.6:k==='yuk'?2.8:5.2,m=k==='parca'?1.35:k==='buhar'?.45:k==='yuk'?.95:.65;
  if(k==='parca'){A.frozen=0;A.frz=0;}else if(k==='buhar')A.ign=0;else if(k==='yuk')A.shock=0;
  if(vur){const s2=Object.assign({},s,{call:1});let n=0;
   for(const q of Z.enemies.slice()){if(q.dead||q.ally||q===e&&k==='plazma')continue;const d=dist(q.x,q.z,x,z);if(d>R0+(q.r||.3))continue;
    if(k==='plazma'){if(n>=3)break;if(C.fxOk())boltFx([[x,1.1,z],[q.x,1,q.z]],0xffc9a0);}
    n++;dealHit(q,s2,m*(q.boss?.6:1),{fx:x,fz:z,kb:k==='yuk'?6:3,noLuck:1});if(k==='buhar'&&!q.dead&&!q.boss&&q.ail)q.ail.stunned=Math.max(q.ail.stunned||0,.9);}}
  dmgNum(x,z,T16(AD[k][0],AD[k][1]),AD[k][2],false,2);C.dalga(x,z,5,.9);C.sars(.2);
  if(typeof SES753!=='undefined')SES753.birlesim(k);
  if(!C.fxOk())return;const n=LOW?5:mob()?9:16;
  if(k==='parca'){for(let i=0;i<n;i++){const a=i*2.4;vb(()=>spawnDebris(x,rr(.4,1.5),z,Math.cos(a)*rr(3,8),rr(2,7),Math.sin(a)*rr(3,8),'ice'));}sparks(x,1,z,C_LIT,n,7,.45,.1,4);flashFx(x,1.1,z,0xbfe4ff,1.8,.22);ringFx(x,z,0xaee2ff,.4,R0,.4);for(let i=0;i<3;i++){const a=i*2.1+rnd()*2;boltFx([[x,1.2,z],[x+Math.cos(a)*R0*.8,.1,z+Math.sin(a)*R0*.8]],0xd0e4ff);}}
  else if(k==='buhar'){for(let i=0;i<n+4;i++){const a=rnd()*6.283,v=rr(.8,3);PN.emit(x,rr(.2,1),z,Math.cos(a)*v,rr(.6,2),Math.sin(a)*v,rr(.8,1.5),rr(.35,.6),[.82,.86,.88],-.4,1.6,2.4,.3);}ringFx(x,z,0xe8f4ff,.3,R0,.45);}
  else if(k==='yuk'){vb(()=>fireBurst(x,.7,z,1.6));sparks(x,1,z,C_LIT,n,8,.4,.1,3);flashFx(x,1.1,z,0xffb060,2,.24);ringFx(x,z,0xffa040,.4,R0,.4);}
  else{flashFx(x,1.1,z,0xffc0a0,1.3,.18);sparks(x,1.1,z,[[1,.7,.5],[.85,.85,1]],n,6,.4,.09,2);}
 }
 return{S,ekle,temizle,savur,birles,katliam,kur,sayi:()=>{let n=0;for(let i=0;i<canli;i++)if(ps[i]>.2)n++;return n;},yigin:i=>[px[i],pz[i],ps[i],pt[i]],mesh:()=>im};
})();
ON.add('floor',()=>{try{OLM751.kur();}catch(e){}},-90,'olm751f');/* gölgelendirici ilk ölümde değil kat yüklenirken derlenir */
