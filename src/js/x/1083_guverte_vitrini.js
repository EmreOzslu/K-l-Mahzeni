/* 1083 · Güverte vitrini (Emre, 24 Ara: "şövalye ve cadı dediğin gibi olsun, yakında olacak olanların portresi kalsın").
   Karakter yaratmada oynanabilir iki sınıf boyalı portreyle değil, oyuna gireceğin modelle görünür: açılıştaki geminin güvertesinde,
   başlangıç zırhı ve silahıyla. Sınıf değişince yolcu değişir; ışık, kamera ve deniz aynı kalır. Sürükleyince yolcu döner.
   Yalnız yaratma ekranı açıkken çizer, ekran kapanınca sahneyi ve iskeletleri siler. Oyundaki P'ye dokunmaz: vitrin kendi kişisini
   yalnız kendi işi süresince P yerine koyar. Sahne kurulamazsa 174 eski portreyi gösterir. 
   25 Ara (Emre): seçim ekranı eski boyalı portrelere döndü; vitrin kapalı gelir, yalnız ?c1083=1 ile açılır. */
const VIT1083=(()=>{
 const off=!/[?&]c1083=1\b/.test(location.search),L=new Set(['sovalye','cadi']);
 const S={sahne:null,kisi:new Map(),sec:null,t:0,son:0,don:0,tut:null,hata:off,ac:0,ilk:0,kare:0,durus:0,y:0,l:1.9,foto:0,az:.85,bak:-.36};
 const kok=()=>document.getElementById('createO');
 const sinif=id=>!S.hata&&L.has(id)&&typeof shipScene175==='function'&&typeof KG170!=='undefined'&&!GFX69.lost;
 const acik=()=>{const k=kok();return !S.hata&&MODE==='create'&&k&&!k.classList.contains('hide')&&L.has(SELCLS);};
 /* vitrin kişisi yalnız f() süresince oyuncu sayılır */
 function yerine(p,f){const o=P,s=ST;P=p;try{return f();}finally{P=o;ST=s;}}
 function silah(p){const C=CLASSES[p.cls],w=makeGear(1,0,'weapon'),b=BASES.weapon.find(x=>x.n===C.start);if(!b)return;w.base=b.n;w.m=b.m;w.cls=b.cls;w.name=b.n;p.eq.weapon=w;p.eq.armor=makeGear(1,0,'armor');}
 function kisi(){const id=SELCLS+'|'+SELCLOAK;let k=S.kisi.get(id);if(k)return k;
  const p=newPlayer(SELCLS,'',SELCLOAK);k={p,r:null,c:SELCLS};S.kisi.set(id,k);for(const [i,x] of [...S.kisi])if(S.kisi.size>2&&x!==k)sil(i,x);/* en çok iki yolcu bellekte */
  yerine(p,()=>{silah(p);buildPlayerRig();k.r=p.rig;if(k.r)k.r.root.parent?.remove(k.r.root);});
  const r=k.r;if(!r)throw Error('iskelet yok');
  /* model sonradan inerse: o anda P başkasıdır, 170 kendisi takamaz */
  load170(k.c,()=>hazirla183(k.c,()=>{if(S.kisi.get(id)===k&&!r.kg170)yerine(p,()=>tak170(r,k.c));}));
  return k;}
 /* kamera omuz hizasından biraz aşağıda, yolcu panelin solunda kalan boşluğun ortasında */
 const BOY=.78,TABAN=.035;/* oyundaki kahraman ~2,3 birim, gemi insan ölçüsünde */
 const goz=new THREE.Vector3(),bak=new THREE.Vector3();
 function kadraj(o){const {skyPlane,feet,silhouettes,ship,world,cam,actors,ambient,key,rim,lamp,fill,sky,seaMood}=o,k=S.sec,r=k&&k.r,W=innerWidth,H=innerHeight,dik=H>W,kisa=H<500;
  /* yolcu güverteyle birlikte kalkar, iner */
  actors.position.y=ship.position.y+10*Math.sin(ship.rotation.x);actors.rotation.set(ship.rotation.x,0,ship.rotation.z);
  for(const x of S.kisi.values())if(x!==k&&x.r)x.r.root.visible=false;
  if(r){if(r.root.parent!==actors)actors.add(r.root);r.root.visible=true;r.root.scale.setScalar(BOY);r.root.position.set(.35,S.y,-4.1);}
  /* boş alan: sağdaki panel ve alttaki sınıf şeridi dışında kalan yer. Yolcu oraya tam boy sığar, ortalanır */
  const pan=document.querySelector('#createO .cr')?.getBoundingClientRect(),ser=document.querySelector('#createO .cl')?.getBoundingClientRect();
  const sag=!dik&&pan&&pan.width>80&&pan.left>W*.35?pan.left:W,ust=S.foto?H*.05:dik?46:kisa?6:16,alt=S.foto?H*1.02:(ser&&ser.top>H*.25?ser.top:H)-(dik?52:kisa?4:22);/* foto: araç kare çekerken arayüz yok (tools/guverte_foto.py) */
  const f=dik?40:36,boy=S.foto?1.12:dik?1.02:2.02,/* dik ekranda alan kısa: belden yukarısı */uz=Math.min(4.6,Math.max(1.3,boy*H/Math.max(120,alt-ust)/(2*Math.tan(f*Math.PI/360)))),nef=RM1083.matches?0:Math.sin(S.t*.42),dal=actors.position.y*.8;
  goz.set(.35+Math.sin(S.az)*uz+nef*.05,(dik?1.42:1.32)+nef*.02+dal,-4.1-Math.cos(S.az)*uz);bak.set(.35,(dik?S.foto?1.36:1.4:.95)+dal,-4.1);
  cam.position.copy(goz);cam.fov=f;cam.lookAt(bak);
  cam.setViewOffset(W,H,(W-sag)/2,H/2-(ust+alt)/2,W,H);cam.updateProjectionMatrix();
  skyPlane.scale.multiplyScalar(1.75);/* kaydırılmış görüntüde gök kenarı görünmesin */
  /* soğuk gök, tek sıcak kaynak: küpeştedeki fener. Işık yönleri kameraya göre: r sağ, i ileri */
  const co=Math.cos(S.az),si=Math.sin(S.az),yer=(l,r,i,y)=>l.position.set(.35-co*r-si*i,y,-4.1-si*r+co*i);
  ambient.intensity=.55;ambient.color.setHex(0x8fa6b8);key.color.setHex(0x9db8cc);key.intensity=.75;yer(key,-3,-3,4);key.target.position.set(.35,1,-4.1);
  rim.color.setHex(0xa9c4d6);rim.intensity=1.1;yer(rim,-1.8,2.4,3);
  lamp.color.setHex(0xffa863);yer(lamp,1.35,-.7,1.6);lamp.distance=9;
  /* temas gölgesi ve fenerin ters yönüne düşen gölge */
  feet[0].visible=silhouettes[0].visible=!!r;feet[0].position.set(.35,.012,-4.1);feet[0].scale.set(.95,.8,1);
  const gx=.35-lamp.position.x,gz=-4.1-lamp.position.z,ga=Math.atan2(gx,gz);silhouettes[0].rotation.z=ga;silhouettes[0].scale.set(.52,.8,1);silhouettes[0].position.set(.35+Math.sin(ga)*.8,.016,-4.1+Math.cos(ga)*.8);
  lamp.intensity=S.l*(1+(RM1083.matches?0:.05*Math.sin(S.t*6.1)+.04*Math.sin(S.t*17.4)));
  fill.color.setHex(0x6f8b9c);yer(fill,-1.6,-2,1.2);fill.intensity=.35;
  sky.color.setRGB(.5,.54,.58);seaMood.value=.6;world.fog.color.setHex(0x34434b);}
 /* en alçak ayak güverteye değsin: duruş değişince beden batmaz, havada kalmaz */
 const ay=new THREE.Vector3();
 function bas(r){const B=r.v1083||(r.v1083=['ball_l','ball_r'].map(n=>r.kg170.s.getObjectByName(n)).filter(Boolean));if(!B.length)return;let y=9;for(const b of B){b.getWorldPosition(ay);r.root.parent.worldToLocal(ay);y=Math.min(y,ay.y);}
  const d=TABAN-y;S.y+=d;r.root.position.y=S.y;r.root.updateWorldMatrix(false,true);}
 const RM1083=matchMedia('(prefers-reduced-motion: reduce)');
 function sil(id,k){S.kisi.delete(id);if(k.r)yerine(k.p,()=>{try{k.r.root.parent?.remove(k.r.root);disposeRig(k.r);}catch(e){}k.p.rig=null;});}
 function kapat(){if(S.sahne){try{S.sahne.dispose();}catch(e){}S.sahne=null;}for(const [id,k] of [...S.kisi])sil(id,k);S.sec=null;S.ac=0;document.body.classList.remove('vit1083','vit1083a');}
 function kare(now){
  if(!acik()||GFX69.lost){if(S.sahne||S.kisi.size||document.body.classList.contains('vit1083'))kapat();if(MODE!=='create'){S.don=0;setTimeout(()=>requestAnimationFrame(kare),250);return;}requestAnimationFrame(kare);return;}
  requestAnimationFrame(kare);
  /* telefon dikeyken oyun kapalı (87): yön kilidi beklenirken de sahne kurulmaz */
  if(document.hidden||MOBILE&&typeof LAND87!=='undefined'&&LAND87.media.matches){S.son=now;return;}
  const dt=Math.min(.05,Math.max(0,(now-S.son)/1000));S.son=now;S.t+=dt;
  try{
   document.body.classList.add('vit1083');renderer.domElement.classList.add('tuval1083');
   if(!S.sahne)S.sahne=shipScene175({renderer,oyuncusuz:true,reducedMotion:RM1083.matches});
   const k=kisi();if(S.sec!==k){S.sec=k;S.don=0;}
   const r=k.r,p=k.p;
   yerine(p,()=>{const g=typeof GRIP15!=='undefined'?GRIP15.force:0;if(typeof GRIP15!=='undefined')GRIP15.force=S.durus;
    try{if(!S.tut)S.don*=Math.exp(-dt*.9);r.yaw.rotation.y=Math.PI-S.az+S.bak+S.don;
     animRig(r,dt,{spd:0,act:null,actT:0,actDur:0,hurt:0,T:S.t});if(r.kgw)wait170(r);
     S.sahne.render({time:60+S.t,beat:'deck',shot:'hero',index:6,elapsed:S.t,phase:.5,vitrin:o=>{kadraj(o);if(r.kg170){r.root.updateWorldMatrix(true,true);rimm170();u170(r);bas(r);}}});
    }finally{const K=r.kg170;if(K&&K.drawBlade279){K.drawBlade279.quaternion.copy(K.original279);K.drawBlade279=null;}if(K&&K.gp0)for(const g of K.gp0)g[0].position.copy(g[1]);if(typeof GRIP15!=='undefined')GRIP15.force=g;}});
   S.kare++;if(r.kg170&&!S.ac){S.ac=1;document.body.classList.add('vit1083a');}
  }catch(e){console.warn('1083 vitrin',e);kapat();S.hata=true;S.err=String(e&&e.stack||e);dispatchEvent(new Event('vitrin1083yok'));}
 }
 if(!off){requestAnimationFrame(kare);
  /* #createO dokunuşu geçirir; panel ve düğme dışında bir yere basılıp sürüklenince yolcu döner */
   addEventListener('pointerdown',e=>{if(!acik()||e.target.closest?.('.cl,.cr,.kmNav210,.folioHead178,button,input,label,a'))return;S.tut={x:e.clientX,o:S.don,id:e.pointerId};},{passive:true});
   addEventListener('pointermove',e=>{if(S.tut&&e.pointerId===S.tut.id)S.don=S.tut.o+(e.clientX-S.tut.x)*.009;},{passive:true});
   for(const t of ['pointerup','pointercancel'])addEventListener(t,e=>{if(S.tut&&e.pointerId===S.tut.id)S.tut=null;},{passive:true});}
 return {S,off,sinif,acik};
})();
