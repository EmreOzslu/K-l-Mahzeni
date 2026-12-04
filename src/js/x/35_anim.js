/* ================= V1-04/05/07 · Animasyon paketi (prosedürel, hazır klip yok) =================
 V1-04 · Silah türüne göre temel saldırı kombosu: ağır iki el (büyük kılıç, gürz, çekiç, tırpan) balyoz/savuruş/yarma;
   mızrak üç saplama + atılma; hançer/çift bıçak hızlı çapraz-saplama; asa/değnek/küre fırlatma-dokuma. Diğerleri eski 3'lü.
 V1-05 · Yönlü darbe tepkisi: vuruş geldiği yönden gövde ve baş geri/yana savrulur (kritikte daha sert), canavarda kalça.
 V1-07 · Türe göre ölüm (oyuncudan UZAĞA düşer):
   insansı/cübbeli: üç varyant: dizleri çözülerek geriye devrilme · önce dize çöküp yüzüstü · dönerek yana yıkılma;
   iskelet: kemik yığınına çöker, kafatası yuvarlanır, kollar/bacaklar dağılır; canavar: yan yatar, bacaklar tekmeleyip söner;
   hayalet: dönerek yükselir ve küçülerek söner; golem: öne eğilip ufalanır, toz çıkar.
 Doğuş: oyuncunun yakınında beliren iskelet ve çürümüşler topraktan çıkar (toprak parçacığı); bölge kurulumundakiler değil.
 Tümü düşman güncellemesinden SONRA uygulanan katman (animRig'in mutlak pozunun üstüne); kare başına new yok.
 Kapatma: SET.an35=false. Model (gm) kullanan ve patron rig'lerine dokunmaz. */
const AN35={z:null,zt:0,B0:null,WC:{heavy:['v_savurus','v_balyoz','v_yaryar'],spear:['v_saplama','v_saplama','v_atilma'],dagger:['v_capraz','v_saplama','v_capraz'],cast:['v_firlat','v_dokuma','v_firlat']}};
function an35on(){return !(typeof SET!=='undefined'&&SET.an35===false);}
/* ---------- V1-04 silah kombosu ---------- */
{const _us=useSkill;useSkill=function(i){try{if(i===0&&P&&P.rig&&typeof BASIC3!=='undefined'){if(!AN35.B0)AN35.B0=BASIC3.slice();const w=an35on()?(P.rig.wm10||''):'';const W=AN35.WC;
  const set=/great|hammer|mace|scythe/.test(w)?W.heavy:/spear|lance|pike/.test(w)?W.spear:/dagger|blades/.test(w)?W.dagger:/staff|wand|orb/.test(w)?W.cast:AN35.B0;for(let k=0;k<3;k++)BASIC3[k]=set[k];}}catch(e){}
 return _us.apply(this,arguments);};}
/* ---------- V1-05 yönlü darbe ---------- */
ON.add('hit',(e,s,res,crit)=>{try{if(!e||e.dead||e.boss||!e.rig||e.rig.gm||!an35on())return;const sx=(s&&s.x!=null)?s.x:P.x,sz=(s&&s.z!=null)?s.z:P.z;
 e.fla35=Math.atan2(e.x-sx,e.z-sz);e.fl35=crit?.32:.22;e.flk35=crit?1:Math.min(1,.45+res/Math.max(1,e.max||e.hp||1)*3);}catch(_){}},0,'an35');
/* ---------- V1-07 ölüm ---------- */
function dInit35(e,r){const a=typeof P!=='undefined'?Math.atan2(e.x-P.x,e.z-P.z):0;const k=r.kind||'hum';let v='back';
 if(k==='skel')v='pile';else if(k==='beast')v='side';else if(k==='wraith')v='fade';else if(k==='golem')v='crumble';else{const q=Math.random();v=q<.4?'back':q<.75?'knees':'twist';}
 e.dd35={v,s:Math.random()<.5?-1:1,y0:r.yaw.rotation.y,yt:v==='knees'?a:a+Math.PI,sc:r.body.scale.x,hx:r.head?r.head.position.x:0,hy:r.head?r.head.position.y:0,em:0};}
function ease35(x){x=x<0?0:x>1?1:x;return 1-(1-x)*(1-x)*(1-x);}
function dPose35(e,r,dt){const D=e.dd35,t=e.dead,b=r.body;let dy=D.yt-r.yaw.rotation.y;dy=Math.atan2(Math.sin(dy),Math.cos(dy));if(t<.3)r.yaw.rotation.y+=dy*Math.min(1,dt*14);
 switch(D.v){
 case'back':{const k=ease35(t/.55);b.rotation.set(-k*1.5,0,D.s*.12*k);if(r.legL){r.legL.rotation.x=.35*k;r.legR.rotation.x=.7*k;}if(r.armL){const f=Math.sin(Math.min(1,t/.7)*Math.PI);r.armL.rotation.x=-1.8*f-.2*k;r.armR.rotation.x=-1.4*f-.4*k;r.armL.rotation.z=.6*k;r.armR.rotation.z=-.6*k;}if(r.head)r.head.rotation.x=-.5*k;break;}
 case'knees':{const k1=ease35(t/.28),k2=ease35((t-.3)/.45);b.position.y=-.3*k1+.12*k2;b.rotation.set(1.42*k2,0,0);if(r.legL){r.legL.rotation.x=-1.25*k1;r.legR.rotation.x=-1.05*k1;}if(r.chest)r.chest.rotation.x=.35*k1+.2*k2;if(r.armL){r.armL.rotation.x=-.4*k1-1.1*k2;r.armR.rotation.x=-.3*k1-1.3*k2;}if(r.head)r.head.rotation.x=.5*k1;break;}
 case'twist':{const k=ease35(t/.6);b.rotation.set(-.25*k,D.s*.9*k,D.s*1.45*k);if(r.legL){r.legL.rotation.x=.5*k;r.legR.rotation.x=-.3*k;}if(r.armL){r.armL.rotation.z=1.2*k;r.armR.rotation.z=-1.2*k;}break;}
 case'pile':{const k=ease35(t/.45);b.position.y=-.4*k;b.rotation.set(-.2*k,0,D.s*.15*k);if(r.chest)r.chest.rotation.set(.7*k,0,D.s*.3*k);
  if(r.legL){r.legL.rotation.set(-1.3*k,0,-.7*k);r.legR.rotation.set(-1.1*k,0,.8*k);}if(r.armL){r.armL.rotation.set(-.3*k,0,1.5*k);r.armR.rotation.set(-.5*k,0,-1.4*k);}
  if(r.head){const h=ease35((t-.15)/.6);r.head.position.x=D.hx+D.s*.32*h;r.head.position.y=D.hy-.55*h;r.head.rotation.set(.4*h,0,D.s*2.4*h);}break;}
 case'side':{const k=ease35(t/.5);b.rotation.set(0,0,D.s*1.5*k);const kk=Math.max(0,1-t/1.1);if(r.legs4)r.legs4.forEach((l,i)=>{l.rotation.x=Math.sin(t*22+i*1.7)*.6*kk+(i<2?-.3:.3)*k;});if(r.head)r.head.rotation.x=.3*k;if(r.tail)r.tail.rotation.y=Math.sin(t*16)*.6*kk;break;}
 case'fade':{const k=Math.min(1,t/1.2);b.position.y=.22+t*.7;b.rotation.y+=dt*(6+t*10);b.scale.setScalar(Math.max(.02,D.sc*(1-k*k)));break;}
 case'crumble':{const k=ease35(t/.7);b.rotation.set(.45*k,0,D.s*.1*k);b.position.y=-.55*k;if(r.chest)r.chest.scale.set(1,1-.35*k,1);
  if(typeof PA!=='undefined'&&t<.8&&(D.em+=dt)>.05){D.em=0;try{PA.emit(e.x+R(-.5,.5),.3+Math.random()*.6,e.z+R(-.5,.5),R(-.5,.5),R(.3,1.2),R(-.5,.5),.9,.16,0x4a4038,-.6,0,0);}catch(_){}}break;}}}
/* ---------- doğuş: topraktan çıkma ---------- */
{const _se=spawnEnemy;spawnEnemy=function(z,t){const e=_se.apply(this,arguments);try{if(e&&e.rig&&!e.boss&&an35on()&&typeof MODE!=='undefined'&&MODE==='play'&&z===Z&&Z.kind!=='town'&&performance.now()-AN35.zt>2500){
  const d=ENEMY[t];if(d&&(d.rig==='skel'||/^(zombie|drowned|ghoul|bomber)$/.test(t))&&Math.hypot(e.x-P.x,e.z-P.z)<15){e.rise35=.85;e.rig.root.position.y=-1.3;}}}catch(_){}return e;};}
{const _ue=updateEnemies;updateEnemies=function(dt){_ue.apply(this,arguments);try{if(!Z||!dt||!an35on())return;if(AN35.z!==Z){AN35.z=Z;AN35.zt=performance.now();}
 for(const e of Z.enemies){const r=e.rig;if(!r||r.gm||e.boss||!r.body)continue;
  if(e.dead){if(e.ash)continue;if(!e.dd35)dInit35(e,r);dPose35(e,r,dt);continue;}
  if(e.rise35>0){e.rise35-=dt;const k=Math.max(0,e.rise35/.85);r.root.position.y=-1.3*k*k;if(r.chest)r.chest.rotation.x+=.5*k;if(r.armL){r.armL.rotation.x=-2.4*k;r.armR.rotation.x=-2.1*k;}
   if(typeof PA!=='undefined'&&Math.random()<.5)try{PA.emit(e.x+R(-.4,.4),.05,e.z+R(-.4,.4),R(-.6,.6),R(1,2.4),R(-.6,.6),.7,.09,0x3a2c20,-4,0,0);}catch(_){}
   if(e.rise35<=0)r.root.position.y=0;}
  if(e.fl35>0){e.fl35-=dt;const k=Math.sin(Math.max(0,e.fl35)/.3*Math.PI)*e.flk35,rel=e.fla35-r.yaw.rotation.y,f=Math.cos(rel),sd=Math.sin(rel);
   if(r.kind==='beast'){if(r.hips){r.hips.rotation.x=f*.25*k;r.hips.rotation.z=-sd*.3*k;}}
   else{if(r.chest){r.chest.rotation.x+=f*.5*k;r.chest.rotation.z+=-sd*.4*k;}if(r.head)r.head.rotation.x+=f*.35*k;if(r.armL){r.armL.rotation.z+=.4*k;r.armR.rotation.z-=.4*k;}}}}
}catch(err){}};}
