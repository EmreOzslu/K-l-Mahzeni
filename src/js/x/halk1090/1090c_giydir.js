/* 1090c · Giydirme ve duruş. 29'un sakini aynı kalır (program, yol, konuşma, etkileşim); yalnız bedeni 1090a/b'den gelir ve bütün hareketler dirseği, bileği, eşyasıyla yeniden pozlanır.
   Poz pose29 zincirinin sonunda yazılır: her hareketin hedef açısı vardır, beden oraya yumuşak geçer (eskiden bir karede atlardı). Göz kırpma ve konuşurken çene: aynı derinin kemikleri.
   Kapatma: ?c1090=0 */
const HALK1090=(()=>{
 const AK=acik710(1090),{cl,mix,sm}=TERZI1090,S={n:0,hata:0,err:null},PI=Math.PI,TAR=YONTU760.TAR;
 const ol=(o,v)=>{const q=v<.02?.0001:v;if(o.scale.x!==q)o.scale.setScalar(q);};
 function giy(o){const r=o.rig;if(!AK||!YONTU760.ac()||!r||r.p760)return;const id='halk1090:'+o.n;
  if(!TAR.has(id)){const T=KADRO1090.dik(o);T.kenar={value:new THREE.Vector4(1,.74,.46,1e-4)};/* aura yok; 0 olursa gölge kaldırma da kapanır */T.oz={value:new THREE.Vector3(.09,1.12,2.2)};if(o.sabit)T.anim=(r,N,q)=>{const h=r.h1090;if(h&&h.o)ESNAF1090.adim(h.o,r,q.dt,q.s);};YONTU760.tarif(id,T);}
  /* 76 may have cached the old mesh outline before the streamed body arrived.
     Remove only its generated children (their geometry/material are shared),
     so 760 can retire the old mesh and 1090d can bind the new material. */
  const vurgular=[],z0=typeof TOWN!=='undefined'&&TOWN,z1=typeof Z!=='undefined'&&Z;
  for(const z of z0===z1?[z0]:[z0,z1])if(z&&z.inter)for(const it of z.inter){
   if(!it||it.g!==r.root||it._g76===undefined)continue;const H=it._g76,on=!!(H&&H.some(h=>h.visible));
   if(H)for(const h of H){h.visible=false;if(h.userData?.h76&&h.parent)h.parent.remove(h);}
   delete it._g76;vurgular.push([it,z,on]);
  }
  const giydi=YONTU760.tak({rig:r,d:{},h29:1},id);
  for(const[it,z,on]of vurgular){const H=glObj76(it,z);if(H)glSet76(H,on);}
  if(!giydi){S.hata++;S.err=YONTU760.S.err;return;}
  const N=r.B760.N;r.h1090={o,N,T:TAR.get(id),q:null,kp:1+Math.random()*4,k:-1,cn:0,ara:0,sol:0,bar:0};
  /* 29 kucaktakini o.box ile açar ve boyunu verir: o.box artık bedenin kendi kemiği. Eski kutu ve silindir gövdeyle birlikte kalktı */if(o.box){o.box=N.kutu;N.kutu.visible=false;}N.kutu.scale.setScalar(.0001);o.tool=null;for(const n of['dik','ara','sol','bar','kapak'])N[n].scale.setScalar(.0001);
  r.eyes99=null;r.fp99=0;S.n++;}
 if(AK){const _r=rig29;rig29=function(o){const y=!o.rig,v=_r.apply(this,arguments);if(y&&o.rig)try{giy(o);}catch(e){S.hata++;S.err=String(e.stack||e);console.warn('1090',e);}return v;};}
 /* ---------- pozlar: [solKol xyz, solDirsek xz, sağKol xyz, sağDirsek xz, gövde x y, baş x z] ---------- */
 const D0=new Float32Array(14);
 const yaz=(a,...v)=>{for(let i=0;i<14;i++)a[i]=v[i]||0;return a;};
 const simet=(a,x,z,ex,ez,cx,hx)=>yaz(a,x,0,-z,ex,ez,x,0,z,ex,-ez,cx||0,0,hx||0,0);
 const BOS={/* boş dururken */
  rahat:(a,t)=>simet(a,.03+.02*Math.sin(t*.9),.10,-.24,.06),
  bel:(a,t)=>simet(a,.18,.66,-.42,1.18+.02*Math.sin(t*.8)),
  kemer:(a,t)=>simet(a,.10,.40,-.92,.62),
  kavus:(a,t)=>simet(a,-.22,.06,-.98+.02*Math.sin(t*.9),.52),
  kol:(a,t)=>yaz(a,-.46,0,-.10,-1.30,1.02,-.36,0,.10,-1.42,-1.02,-.02,0,.02,0),
  mizrak:(a,t)=>yaz(a,.12,0,-.40,-.42,.92,-.08,0,.17,-1.02,0,0,-.08,0,0),
  okur:(a,t)=>yaz(a,-.42,0,-.08,-1.12,.34,-.40,0,.08,-1.25+.05*Math.sin(t*3),-.46,.06,0,.26,0),
  baston:(a,t)=>yaz(a,.26,0,-.16,-.40,.55,-.42,0,.12,-.42,0,0,0,-.06,0),
  supur:(a,t)=>yaz(a,-.62,0,.18,-1.15,.40,-.42,0,.10,-.95,-.10,0,0,.04,0),
  fener:(a,t)=>yaz(a,.05,0,-.12,-.30,.08,-.38,0,.20,-1.00,0,0,0,0,0),
  canta:(a,t)=>yaz(a,-.20,0,-.06,-1.05,.55,.04,0,.12,-.22,0,0,0,0,0),
  kitap:(a,t)=>yaz(a,-.34,0,-.08,-1.35,.62,-.20,0,.06,-1.18,-.62,0,0,.05,0),
  sarin:(a,t)=>yaz(a,-.40,0,.06,-1.55,.72,-.34,0,-.06,-1.62,-.72,.03,0,.10,0),
  oyun:(a,t)=>yaz(a,-.30,0,.04,-1.25,.50,-.34,0,-.02,-1.30,-.50,0,0,.12,.10)};
 const IS={
  drink:(a,t,o)=>{const q=(t*.16+o.k*.37)%1,y=sm(0,.05,q)*sm(.20,.13,q);yaz(a,.02,0,-.14,-.55,.30,mix(-.42,-.92,y),0,mix(.12,-.02,y),mix(-1.20,-1.98,y),mix(-.10,-.42,y),-.05*y,0,-.24*y,0);return a;},
  eat:(a,t)=>{const y=.5+.5*Math.sin(t*1.5);return yaz(a,-.46,0,-.02,-1.10,.42,mix(-.45,-.86,y),0,0,mix(-1.10,-2.0,y),-.44,.05,0,.10,0);},
  sweep:(a,t)=>{const s=Math.sin(t*2.4);return yaz(a,-.86+.10*s,0,.26+.10*s,-.92,.32,-.50+.08*s,0,.10+.16*s,-.80,-.16,.24,.26*s,.14,0);},
  fish:(a,t)=>{const c=t%7<.30?1:0;return yaz(a,-.52,0,.04,-1.10,.42,-.46-.42*c,0,.04,-.92-.30*c,-.10,.04-.10*c,0,.14,0);},
  scrub:(a,t)=>{const s=Math.sin(t*5);return yaz(a,-.62+.12*s,0,.06,-.88,.34,-.62-.12*s,0,-.06,-.88,-.34,.42,.05*s,.05,0);},
  crank:(a,t)=>{const s=Math.sin(t*2),c=Math.cos(t*2);return yaz(a,-.92+.34*s,0,.10,-.72-.30*c,.22,-.92+.34*s,0,-.10,-.72-.30*c,-.22,.18+.12*s,.05*c,0,0);},
  preach:(a,t)=>yaz(a,-.95+.30*Math.sin(t*.9),0,-.42,-.70,.0,-.38,0,.28,-1.02,0,-.06,.12*Math.sin(t*.5),-.10,0),
  pray:(a,t)=>simet(a,-.62,.03,-1.52,.42,.14,.40),
  hammer:(a,t)=>{const q=(t*1.15)%1,k=q<.52?sm(0,.52,q):1-sm(.52,.64,q);return yaz(a,-.62,0,.04,-.72,.22,mix(-.52,-1.95,k),0,.12,mix(-.38,-1.30,k),0,mix(.26,.02,k),mix(-.10,.18,k),.16,0);},
  spar:(a,t)=>{const q=(t*.8)%1,k=q<.45?sm(0,.45,q):1-sm(.45,.58,q);return yaz(a,-.55,0,-.12,-1.30,.40,mix(-.70,-2.10,k),0,mix(.05,.40,k),mix(-.30,-1.10,k),0,mix(.16,-.08,k),mix(-.42,.40,k),0,0);},
  stir:(a,t)=>yaz(a,.14,0,-.55,-.50,1.05,-.66+.12*Math.sin(t*2.2),0,.10+.16*Math.cos(t*2.2),-.95,-.18,.16,0,.20,0),
  groom:(a,t)=>yaz(a,-.62,0,-.10,-.52,.12,-1.05+.26*Math.sin(t*2),0,.18,-.55,-.10,.10,.06*Math.sin(t*2),.08,0),
  wipe:(a,t)=>yaz(a,-.40,0,-.16,-.70,.10,-.78,0,.10+.28*Math.sin(t*3.1),-.66,0,.24,.08*Math.sin(t*3.1),.12,0),
  work:(a,t)=>{const s=Math.sin(t*3.4),c=Math.sin(t*3.4+1.2);return yaz(a,-.56+.10*c,0,.04,-1.02,.34,-.62+.16*s,0,.02,-.98+.14*c,-.30,.18,.05*s,.22,0);},
  count:(a,t)=>yaz(a,-.44,0,-.04,-1.18,.46,-.56+.10*Math.abs(Math.sin(t*2.6)),0,.04,-1.20,-.34,.06,0,.22,0),
  read:(a,t,o)=>BOS.okur(a,t,o),
  talk:(a,t)=>{const e=Math.max(0,Math.sin(t*1.7)),g=Math.max(0,Math.sin(t*1.05+2));return yaz(a,-.12-.22*g,0,-.14,-.50-.60*g,.20,-.22-.38*e,0,.14,-.70-.55*e,-.12,.02,.04*Math.sin(t*.8),.03*Math.sin(t*2.1),.05*Math.sin(t*.9));},
  listen:(a,t)=>simet(a,-.16,.06,-.95,.48,.04,-.10),
  tasi:(a,t)=>simet(a,-.62,.02,-.98,.10,-.06,0)};
 /* yürürken elinde bir şey taşıyanın kolu eşyayı tutar, öbür kol salınır */
 const YURU={mizrak:1,fener:1,baston:1,asa:1,canta:1,supurge:1};
 const Q=new THREE.Quaternion();
 function poz(o,r,dt){const H=r.h1090,N=H.N,T=H.T,yur=(o.m==='walk'&&!o.sz28&&!o.talk||o.st==='go'&&o.m28),t=(o.tp||0)+o.ph;let a=o.talk||o.sz28&&(o.a==='idle'||o.a==='work')?'talk':o.a;if(a==='dwell'||a==='sit'||a==='sitg'||a==='rim'||a==='beg'||!IS[a])a='idle';if(o.carry&&o.box&&o.box.visible)a='tasi';
  const D=D0,ar=T.aracAd||(T.arb?'cocuk':null);let w=1,ws=1;
  if(a==='tasi')IS.tasi(D,t,o);else if(yur){(BOS[ar&&YURU[ar]?(ar==='mizrak'||ar==='asa'?'mizrak':ar==='baston'?'baston':ar==='supurge'?'supur':ar==='canta'?'canta':'fener'):'rahat'])(D,t,o);w=0;ws=ar&&YURU[ar]?.92:0;}else if(a==='idle')(BOS[T.dur]||BOS.rahat)(D,t,o);else IS[a](D,t,o);
  const E=[N.armL,N.elbL,N.armR,N.elbR],k=H.q?1-Math.exp(-(dt||0)*9):1;let q=H.q;if(!q){q=H.q=new Float32Array(16);q.set(D);q[14]=w;q[15]=ws;}else{for(let i=0;i<14;i++)q[i]+=(D[i]-q[i])*k;q[14]+=(w-q[14])*k;q[15]+=(ws-q[15])*k;}
  /* yürüyüşte dirsek salınımla bükülür */const g=(x,i,v)=>x+(q[i]-x)*v,wl=q[14],wr=q[15],sl=N.armL.rotation.x,sr=N.armR.rotation.x;
  N.armL.rotation.set(g(sl*.85,0,wl),g(0,1,wl),g(-.09,2,wl));N.elbL.rotation.set(g(-.28-.45*Math.max(0,-sl),3,wl),0,g(.05,4,wl));N.armR.rotation.set(g(sr*.85,5,wr),g(0,6,wr),g(.09,7,wr));N.elbR.rotation.set(g(-.28-.45*Math.max(0,-sr),8,wr),0,g(-.05,9,wr));N.handL.rotation.set(0,0,0);N.handR.rotation.set(0,0,0);
  const c=r.chest.rotation,h=r.head.rotation,br=.012*Math.sin(t*1.5),eg=T.egik;c.x=(yur?c.x*.7:0)+q[10]+eg+br;if(!yur)c.y=c.y*.4+q[11];h.x=q[12]-eg*.72-br;h.z=q[13]+(yur?0:.035*Math.sin(t*.31+o.k));
  /* diz: dua ederken gerçekten çöker */if(a==='pray'&&!yur){r.legL.rotation.x=r.legR.rotation.x=-.10;N.kneL.rotation.x=N.kneR.rotation.x=1.66;r.body.position.y=-.415;}
  /* yaşlı ve hamal dizini tam açmaz; ağırlık bir bacakta */else if(!yur){const b=o.k%2?1:-1,y=T.kisi.yas>.8?.10:0;r.legL.rotation.x=-.02-y-(b>0?.10:0);r.legR.rotation.x=-.02-y-(b<0?.10:0);N.kneL.rotation.x=.04+y*2+(b>0?.24:0);N.kneR.rotation.x=.04+y*2+(b<0?.24:0);r.legL.rotation.z=-.045;r.legR.rotation.z=.045;}
  /* eşya */const u=yur?'yuru':a,v=(n,on)=>{H[n]+=((on?1:0)-H[n])*(dt?Math.min(1,dt*10):1);return H[n];},ic=a==='drink'&&!yur&&!T.kisi.coc,go=!ic&&T.arac&&(T.arac.includes(u)||a==='talk'&&/mizrak|asa|baston|fener|canta|cocuk/.test(ar))&&!(yur&&o.carry),A=T.arb&&N[T.arb];if(A)ol(A,v('ara',go));ol(N.bar,v('bar',ic));if(T.sol)ol(N.sol,v('sol',!ic&&a!=='eat'&&a!=='tasi'));if(!N.kutu.visible)ol(N.kutu,0);
  /* dik tutulan eşya kol ne yaparsa yapsın bedene göre dik kalır */for(const n of['dik','sol','bar']){const x=N[n];if(x.scale.x<.01)continue;Q.identity();for(let p=x.parent;p&&p!==r.body;p=p.parent)Q.premultiply(p.quaternion);x.quaternion.copy(Q.invert());if(n==='bar'&&q[12]<-.05)x.rotateX(q[12]*4.2);else if(n==='sol')x.rotateX(.42);else if(T.aracAd==='fener'||T.aracAd==='canta'||T.aracAd==='terazi')x.rotateX(.10*Math.sin(t*2.1)*(yur?1.6:.5));}
  /* göz kırpma ve konuşma */if((H.kp-=dt||0)<=0){H.k=0;H.kp=Math.random()<.18?.32:2.4+Math.random()*3.6;}if(H.k>=0){H.k+=dt||0;const s=H.k/.15;if(s>=1){H.k=-1;ol(N.kapak,0);}else{N.kapak.scale.set(1,Math.max(.02,Math.sin(s*PI)),1);}}
  const ko=(o.talk||o.sz28)?.10+.10*Math.sin(t*9.7)*Math.sin(t*3.1+o.k):a==='eat'?.05+.05*Math.sin(t*7):0;H.cn+=(Math.max(0,ko)-H.cn)*(dt?Math.min(1,dt*18):1);N.cene.rotation.x=H.cn;}
 if(AK){const _p=pose29;pose29=function(o,dt){const v=_p.apply(this,arguments);const r=o&&o.rig;if(r&&r.h1090&&o.vis&&r.B760)try{poz(o,r,dt);}catch(e){if(!S.err){S.err='poz '+(e.stack||e);console.warn('1090 poz',e);}}return v;};}
 return{AK,S,giy,poz,BOS,IS};
})();
