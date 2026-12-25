/* 1087 · Kamera yönetmen (sunum_1083, 7. madde · Emre 24 Ara: "lan hepsini yap bitir"). Kural: kamera nedensiz kıpırdamaz, her çekim tek bilgi verir.
   • İlk bakış: gemiden inen yeni karakter kuyuyu ilk kez başında bekleyenlerin arasından görür. Üç çekim, ~15 sn, müzik susar:
     sıranın sırtı → omuzların üstünden kuyunun ağzı → kahramanın kuyudan aydınlanan yüzü → oyun. Bir kez oynar; Esc, "Geç" ya da Tamam geçer.
     Bekleyenler kasabanın kendi insanlarıdır: çekim boyunca kuyunun başında durur, sonra işlerine döner. Yeni model, ışık, ses yok.
   • Dövüş: sıradan vuruş ekranı oynatmaz (küçük sarsıntı ve itiş silinir). Büyük vuruş tek ve net bir tepki verir; ardından gelen
     eşit ya da küçük sarsıntı 0,4 sn beklemede kalır. Duraklama, kıvılcım, ses ve hasar aynıdır.
   Kapatma: ?c1087=0 */
const KAM1087=(()=>{
 const AK=!/[?&]c1087=0/.test(location.search),K={kucuk:.22,ara:400,itis:.16},S={bek:false,t:0,son:-1e9,sonA:0,kes:0,n:0,akt:null};
 if(!AK)return{AK,K,S,basla(){return false;}};
 /* ---- dövüş kamerası ---- */
 {const _s=shake;shake=function(a){
   if(MODE==='play'&&!IN27.on&&a>0){const now=performance.now();
    if(a<K.kucuk){S.kes++;return;}
    if(now-S.son<K.ara&&a<=S.sonA*1.3){S.kes++;return;}
    S.son=now;S.sonA=a;S.n++;}
   return _s.apply(this,arguments);};}
 XTICK.push(()=>{/* itiş: yalnız büyük tepkinin penceresinde kalır */
  if(MODE!=='play'||IN27.on||!(cam.px||cam.pz)||performance.now()-S.son<K.ara)return;
  const l=Math.hypot(cam.px,cam.pz);if(l>K.itis){cam.px*=K.itis/l;cam.pz*=K.itis/l;}});
 /* ---- ilk bakış ---- */
 const YER=[[9,6.1],[19,5.7],[31,6.2],[43,5.6]];/* açı (güneyden), merkezden uzaklık */
 const der=a=>a*Math.PI/180;
 function insanlar(){/* gerçek kasabalılar: insan rig'i olan en yakınlar */
  const L=TL10.act.filter(o=>(o.kind==='work'||o.kind==='ref')&&(o.h29&&!o.hid||o.rig&&o.rig.armR));
  L.sort((a,b)=>(b.h29||0)-(a.h29||0)||Math.hypot(a.x-K21.cx,a.z-K21.cz)-Math.hypot(b.x-K21.cx,b.z-K21.cz));const A=[];for(const o of L){if(A.length===YER.length)break;try{if(!o.rig&&o.h29)rig29(o);}catch(e){}if(o.rig&&o.rig.yaw)A.push(o);}return A;}
 function diz(){S.akt=insanlar().map((o,i)=>{const e={o,x:o.x,z:o.z,st:o.st,t:o.t,k:o.talk,q:YER[i]};if(o.h29)o.talk=true;tut(e);return e;});}
 function tut(e){const o=e.o,a=der(e.q[0]);o.x=K21.cx+Math.sin(a)*e.q[1];o.z=K21.cz+Math.cos(a)*e.q[1];o.tx=o.x;o.tz=o.z;if(!o.h29)o.st='bek1087';o.root.visible=true;
  o.root.position.set(o.x,0,o.z);o.rig.yaw.rotation.y=Math.atan2(K21.cx-o.x,K21.cz-o.z);}
 function birak(){for(const e of S.akt||[]){const o=e.o;o.x=e.x;o.z=e.z;o.st=o.h29?e.st:'idle';o.talk=e.k;if(!o.h29)o.t=1+Math.random()*3;o.root.position.set(e.x,0,e.z);}S.akt=null;}
 const sus=()=>{try{if(BGMG&&AU.ctx)BGMG.gain.setTargetAtTime(.0001,AU.ctx.currentTime,.35);}catch(e){}};
 const pol=(a,r,y)=>[K21.cx+Math.sin(der(a))*r,y,K21.cz+Math.cos(der(a))*r];
 const kis=n=>S.akt&&S.akt[n]?S.akt[n].q:YER[n];
 const cek=(f,d)=>{cut27(f,d);IN27.lift=IN27.liftT=0;};/* kuyunun üstü açık: engel denetimi kamerayı tepeye kaldırmasın */
 const CEKIM=[
  /* 1 · sıranın arkası: kamera insan boyunda, kuyunun ışığı omuzların önünde kalır. Kasabalının yüz modeli yok; sırtı ve gölgesi konuşur */
  {go(){sus();IN27.alt=[-2,2.2,-6];cek(dolly27([...pol(20,10.3,1.75),...pol(21,3,1.95)],[...pol(23,9.5,1.85),...pol(21,3,1.9)],[37,35],0),5.2);
    say27({who:dil1084('Sıradaki','Next in line'),tr:'Dün inen dönmedi. Sıra bizde.',en:'Yesterday’s one didn’t come back. We’re next.',hold:1.2});},until(){return IN27.bt>5;},max:9},
  /* 2 · omuzların üstünden kuyunun ağzı: ilk kez görünür */
  {go(){stopLine27(1);IN27.alt=null;cek(dolly27([...pol(24,10.4,2.9),...pol(20,2.6,1.3)],[...pol(21,8.6,6.6),...pol(16,.7,-1.4)],[33,42],1),5.8);},until(){return IN27.bt>5.8;},max:7},
  /* 3 · kahramanın yüzü, kuyudan gelen ışıkta: ilk yarım saatin tek yakın yüz çekimi */
  {go(){birak();yer(22,4.95);IN27.alt=[-1.6,-4,-4];cek(dolly27([...pol(38,3.1,1.62),...pol(22,4.95,2.12)],[...pol(31,3.2,1.72),...pol(22,4.95,2.16)],[30,26],0),4.4);},tick(){yer(22,4.95);},until(){return IN27.bt>4.4;},max:6}];
 function yer(a,r){const c=pol(a,r,0);P.x=c[0];P.z=c[2];P.face=Math.atan2(K21.cx-P.x,K21.cz-P.z);IN27.look=[K21.cx,K21.cz];CLK.kind=null;}
 function basla(){if(IN27.on||!P||Z!==TOWN||typeof TL10==='undefined'||!TL10.act.length)return false;
  IN27.on=true;IN27.list=CEKIM;IN27.bitti=son;IN27.done=null;IN27.b=0;IN27.bt=0;IN27.bgo=0;IN27.path=null;IN27.onShip=false;IN27.follow=false;IN27.zoom=cam.zoomT||1;IN27.sk60=0;
  S.ox=P.x;S.oz=P.z;S.of=P.face;try{closePanel();}catch(e){}diz();yer(-20,13);
  hideHud27(true);ui27();fade27(1,.01);setTimeout(()=>fade27(0,.9),60);return true;}
 function son(){birak();yer(10,6.9);}
 XTICK.push(()=>{if(S.akt&&IN27.on)for(const e of S.akt)tut(e);
  if(!S.bek)return;
  if(performance.now()-S.t>60000){S.bek=false;return;}
  if(MODE!=='play'||Z!==TOWN||HAZIR297.is())return;S.bek=false;basla();});
 /* gemi bittiğinde startGame zinciri w4Intro'ya SHIP176.pass ile gelir */
 {const _w=w4Intro;w4Intro=function(){const r=_w.apply(this,arguments);if(SHIP176.pass&&!(typeof NET!=='undefined'&&NET.on)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){S.bek=true;S.t=performance.now();}return r;};}
 return{AK,K,S,basla,CEKIM};})();
