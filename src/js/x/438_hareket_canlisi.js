/* 438 · Hareket canlılığı (Emre, 13 Ara, animasyon önerileri 6, 8 ve 10).
   • Kusursuz kaçış gölgesi: 17_gfx'teki KUSURSUZ KAÇIŞ anında oyuncunun bedeninden soluk mavi, geride kalan
     üç kopya parçacıkla çizilir; kısa bir hışırtı sesi çalar.
   • Kombo adımı: temel yakın dövüş kombosunun 2. ve 3. vuruşunda ayak altından toz kalkar; önde hedef yoksa
     yarım adım ileri kayar (hedef varsa 62_impact'in hedefe adımı zaten çalışır, ikisi üst üste binmez).
   • Sınıf bekleme efekti: oyuncu 2.5 sn kıpırdamadan durunca sınıfına göre küçük parçacıklar:
     cadı asasında kıvılcım, şövalye kor, avcı karanlık duman, rahip kan damlası, arbalet barut dumanı,
     dansçı parıltı, rahibe ruh ışığı, bekçi toz. LOW ayarında kapalı.
   Hasar, zamanlama ve oyun rastgeleliği değişmez; görsel parçacıklar kendi sayı üretecini kullanır. */
const HAREKET438=(()=>{
 let seed=0x438a17;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),rr=(a,b)=>a+(b-a)*rnd();
 const V=new THREE.Vector3();
 const S={pd:0,idle:0,it:0,lx:0,lz:0,parts:null,rig:null};
 const fxOk=()=>FX13.on&&!SET.nf12&&fxLv110()>0;
 /* oyuncu bedeninden örnek noktalar: GLB'de kemikler, prosedürel ayaklarda ana parçalar */
 function points(){
  const r=P?.rig;if(!r)return[];
  if(S.rig!==r){S.rig=r;S.parts=[];
   if(r.kg170?.bones?.length)S.parts=r.kg170.bones.map(b=>b.b).filter(Boolean).slice(0,16);
   else for(const k of['head','chest','body','hips','armL','armR','handL','handR','legL','legR','weapon'])if(r[k])S.parts.push(r[k]);
  }
  const out=[];for(const p of S.parts){if(!p.parent)continue;p.getWorldPosition(V);out.push([V.x,V.y,V.z]);}
  return out;
 }
 function ghost(){
  if(!fxOk())return;
  const pts=points();if(!pts.length)return;
  const n=LOW?1:3,dx=-Math.sin(P.face||0),dz=-Math.cos(P.face||0);
  for(let g=0;g<n;g++){
   const off=.35*(g+1),a=.55-g*.15;
   for(const p of pts)PA.emit(p[0]+dx*off,p[1],p[2]+dz*off,0,.15,0,.32+g*.08,.2-g*.03,[[.6,.85,1],[.85,.95,1]][g%2],0,1,-.3,a);
  }
  if(AU.ctx&&SET.sound&&AU.ctx.state==='running'){nz(.28,5200,.09,1,1400,'highpass');tone(1320,.16,'sine',.03,2200);}
 }
 function dust(x,z,k){if(!fxOk())return;smoke(x,.08,z,LOW?1:3,null,.32*k,.45,SURFACE_HAZE276*.8);}
 /* kombo adımı */
 ON.add('skill',idx=>{
  try{
   if(idx!==0||!P||!Z||Z.kind==='town'||DUEL279?.owns?.())return;
   const sk=SKILLS[P.load[0]];if(!sk||sk.a!=='arc'||!(P.combo>0))return;
   const fx=Math.sin(P.face||0),fz=Math.cos(P.face||0);
   dust(P.x-fx*.2,P.z-fz*.2,P.combo>=2?1.3:1);
   const t=aimTarget(4);if(t&&t.e)return;
   for(const e of Z.enemies){if(e.dead)continue;const ex=e.x-P.x,ez=e.z-P.z;if(ex*ex+ez*ez<1.44&&ex*fx+ez*fz>0)return;}
   moveEnt(P,fx*.22,fz*.22,.3);
  }catch(_){}
 },0,'hareket438');
 const IDLE={
  cadi(){const r=P.rig;let x=P.x,y=1.7,z=P.z;if(r?.weapon?.parent){r.weapon.getWorldPosition(V);x=V.x;y=V.y+.55;z=V.z;}
   PA.emit(x+rr(-.08,.08),y+rr(-.05,.1),z+rr(-.08,.08),rr(-.4,.4),rr(.2,.9),rr(-.4,.4),rr(.2,.45),rr(.04,.08),rnd()<.5?[.75,.55,1]:[.55,.8,1],-.2,1,0);},
  sovalye(){PA.emit(P.x+rr(-.35,.35),rr(.1,.9),P.z+rr(-.35,.35),rr(-.1,.1),rr(.4,.9),rr(-.1,.1),rr(.6,1),rr(.03,.06),pick(C_FIRE),-.4,.5,0);},
  avci(){PN.emit(P.x+rr(-.3,.3),rr(.1,.5),P.z+rr(-.3,.3),rr(-.2,.2),rr(.2,.5),rr(-.2,.2),1,rr(.12,.2),[.08,.08,.1],-.1,.6,.8,.35);},
  rahip(){const r=P.rig;let x=P.x,y=1,z=P.z;if(r?.handR?.parent){r.handR.getWorldPosition(V);x=V.x;y=V.y;z=V.z;}
   PN.emit(x,y,z,0,-.2,0,.6,.05,[.5,.02,.03],9,1,0);},
  arbalet(){PN.emit(P.x+rr(-.25,.25),rr(.9,1.3),P.z+rr(-.25,.25),rr(-.1,.1),rr(.3,.6),rr(-.1,.1),1.2,rr(.1,.16),[.32,.3,.28],-.1,.6,.9,.3);},
  dansci(){PA.emit(P.x+rr(-.5,.5),rr(.3,1.8),P.z+rr(-.5,.5),0,rr(.1,.3),0,rr(.25,.45),rr(.03,.06),[[1,.95,.75],[.9,.85,1]][rnd()<.5?0:1],0,1,0);},
  rahibe(){const a=rnd()*6.283;PA.emit(P.x+Math.cos(a)*.55,rr(.4,1.5),P.z+Math.sin(a)*.55,-Math.sin(a)*.4,rr(.1,.4),Math.cos(a)*.4,rr(.6,1),rr(.05,.09),[.7,.95,.9],-.1,1,0,.7);},
  bekci(){PN.emit(P.x+rr(-.4,.4),.05,P.z+rr(-.4,.4),rr(-.2,.2),rr(.1,.3),rr(-.2,.2),.9,rr(.1,.18),[.4,.36,.3],0,.6,.6,.3);}
 };
 XTICK.push(dt=>{
  if(!P||P.dead)return;
  /* kusursuz kaçış: P.pdBuff 2.5'e kurulduğu an */
  const pd=P.pdBuff||0;if(pd>S.pd+1)ghost();S.pd=pd;
  /* bekleme */
  if(LOW||!fxOk()){S.idle=0;return;}
  const still=!P.moving&&!P.act&&!(P.busy>0)&&!(P.roll>0)&&Math.abs(P.x-S.lx)<.01&&Math.abs(P.z-S.lz)<.01;
  S.lx=P.x;S.lz=P.z;
  S.idle=still?S.idle+dt:0;
  if(S.idle<2.5)return;
  S.it-=dt;if(S.it>0)return;S.it=MOBILE||MID?.22:.12;
  const f=IDLE[P.cls];if(f)try{f();}catch(_){}
 });
 return {S,ghost,points};
})();
