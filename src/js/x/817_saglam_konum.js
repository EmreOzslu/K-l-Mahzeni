/* 817 · Sağlam konum: tek bir geçersiz sayı (0/0) oyuncunun ya da bir düşmanın konumuna girerse kamera ona kilitlenip bütün sahneyi boş bırakıyordu
   (altın kaçağın tam üstüne basmak gibi). Geçersiz adım yutulur, konum son sağlam yerine döner. Görüntü ve oynanış değişmez. Kapatma: ?c817=0 */
const KONUM817=(()=>{const off=/[?&]c817=0/.test(location.search),S={n:0,z:null,x:0,y:0,f:0,ne:''},iyi=Number.isFinite;
 const say=ne=>{S.n++;S.ne=ne;if(S.n<4)console.warn('817 geçersiz konum: '+ne);};
 function onar(){if(!P||!Z)return;
  if(iyi(P.x)&&iyi(P.z)){S.z=Z;S.x=P.x;S.y=P.z;}else if(S.z===Z){say('oyuncu');P.x=S.x;P.z=S.y;P.act=null;P.busy=0;}else if(Z.start){say('oyuncu');P.x=Z.start.x??Z.start[0];P.z=Z.start.z??Z.start[1];}
  if(iyi(P.face))S.f=P.face;else{say('yön');P.face=S.f;}
  for(const e of Z.enemies){if(iyi(e.x)&&iyi(e.z)){if(!iyi(e.face))e.face=0;continue;}say('düşman '+(e.type||(e.gob?'kaçak':'')));const q=freeSpot(Z,P.x+3,P.z);e.x=q.x;e.z=q.z;e.face=0;if(e.kb)e.kb[0]=e.kb[1]=0;}
  const c=camera.position;if(!iyi(c.x+c.y+c.z)){say('kamera');c.set(P.x,13,P.z+14);camera.lookAt(P.x,0,P.z);}
  for(const k in cam)if(typeof cam[k]==='number'&&cam[k]!==cam[k]){say('cam.'+k);cam[k]=k==='x'?P.x:k==='z'||k==='y'?P.z:k==='zoom'||k==='zoomT'?1:0;}}
 if(!off){{const _m=moveEnt;moveEnt=function(o,dx,dz,r){if(!iyi(dx)||!iyi(dz)){say('adım');return false;}return _m.apply(this,arguments);};}
  {const _c=updateCamera;updateCamera=function(){try{if(MODE==='play')onar();}catch(e){}return _c.apply(this,arguments);};}}
 return {S,onar};})();
