/* 1157 · Patron kadrajı (Emre, 26 Ara: "bosslarla savaşırken dinamik kamera, zoom out yap, bossları görebilelim").
   Patronun başı, ayağı ve iki yanı ile kahraman hep çerçevede kalacak kadar geri çekilir; patron sokulunca yavaşça geri gelir, ölünce oyun kadrajına döner.
   Gereken uzaklık her karede kameranın kendi açısından hesaplanır (deneme yok). Bakış patrona doğru azıcık kayar, açı değişmez. Üst pay can çubuğu, alt pay düğmeler içindir.
   Patron 17 m'den uzaksa ya da seni henüz görmediyse çalışmaz. Kapatma: SET.patronkadraj=false ya da ?c1157=0 */
const KADRAJ1157=(()=>{
 const S={d:0,x:0,z:0,b:null,err:0,t:0},AK=acik710(1157),on=()=>AK&&SET.patronkadraj!==false,V=new THREE.Vector3(),Y=new THREE.Vector3(),I=new THREE.Matrix4();
 const buyuk=e=>!!((e.boss||e.lord||e.guard)&&!e.summon);
 function bul(){let b=null,m=17;for(const e of Z.enemies)if(!e.dead&&!e.gone&&!e.ally&&!e.dummy&&e.aggro&&e.rig&&e.rig.root&&buyuk(e)){const d=Math.hypot(e.x-P.x,e.z-P.z)-(e.boss||e.lord?4:0);if(d<m){m=d;b=e;}}return b;}
 function boy(e){if(e.b1157)return e.b1157;let h=2;try{const k=new THREE.Box3().setFromObject(e.rig.root);h=k.max.y-e.rig.root.position.y;}catch(x){}/* ölçü dinlenme duruşudur; kalkan silah ve taç için pay */return e.b1157=Math.max(1.8,Math.min(7,(h||2)*1.3));}
 if(AK){const _u=updateCamera;updateCamera=function(dt,snap){const r=_u.apply(this,arguments);try{
  if(S.err>3)return r;const ol=on()&&MODE==='play'&&P&&!P.dead&&Z&&Z.kind==='dungeon'&&!!gameView03();if(!ol||snap){S.d=S.x=S.z=0;S.b=null;return r;}
  dt=Math.min(.05,dt||.016);if((S.t-=dt)<=0){S.t=.2;S.b=bul();}const b=S.b&&!S.b.dead?S.b:null;let hd=0,hx=0,hz=0;
  if(b){const f=.30;hx=Math.max(-3.4,Math.min(3.4,(b.x-P.x)*f));hz=Math.max(-3.6,Math.min(2.4,(b.z-P.z)*f));}
  const y=1-Math.exp(-dt*2.2);S.x+=(hx-S.x)*y;S.z+=(hz-S.z)*y;
  if(b){camera.position.x+=S.x;camera.position.z+=S.z;camera.updateMatrixWorld();I.copy(camera.matrixWorld).invert();const ty=Math.tan(camera.fov*Math.PI/360)/(camera.zoom||1),tx=ty*camera.aspect,h=boy(b),en=Math.min(2.6,h*.42);camera.getWorldDirection(Y);const uz=camera.position.y/Math.max(.25,-Y.y);
   const o=(x,yy,z)=>{V.set(x,yy,z).applyMatrix4(I);const g=-V.z,q=Math.max(Math.abs(V.x)/(tx*.80),V.y>0?V.y/(ty*.60):-V.y/(ty*.62))-g;if(q>hd)hd=q;};
   const w=b.rig.root.position.y;o(b.x,w+h,b.z);o(b.x-en,w+h*.5,b.z);o(b.x+en,w+h*.5,b.z);o(b.x,w,b.z+.5);o(P.x,0,P.z+.4);o(P.x,2,P.z);
   /* en az pay: çerçeveye sığsa da patronun çevresi, yani uyarı alanları görünsün */const mob=document.body.classList.contains('hud-mob');hd=Math.min(uz*1.1,Math.max(hd,uz*(b.boss||b.lord?(mob?.28:.32):.1)));camera.position.x-=S.x;camera.position.z-=S.z;}
  S.d+=(hd-S.d)*(1-Math.exp(-dt*(hd>S.d?2.6:.9)));
  if(S.d>.01||Math.abs(S.x)+Math.abs(S.z)>.01){camera.getWorldDirection(Y);camera.position.x+=S.x-Y.x*S.d;camera.position.y-=Y.y*S.d;camera.position.z+=S.z-Y.z*S.d;}
 }catch(e){if(++S.err<3)console.warn('1157',e);}return r;};}
 return S;
})();
