/* 466 · Fırtına Cadısı: büyüyü taşıyan bacaklar.
   Var olan cüppe ağırlıkları iki diz ve baldırın gerçek hareketini izler.
   Yalnız görsel GLB; oyuncunun konumu, vuruşu ve beceri zamanları değişmez.
   468: nişan çevrilirken eski ayak dayanağı yumuşak bırakılır; gövde akışı bir anda kesilmez. */
{
 const art466=[
  /* destek (GLB sol/sağ), yanal yük, salımda ileri, düşüş, dönüş, diğer ayağın adımı */
  [1,.074,.075,.045,.101,.046], // Kıvılcım: kısa itiş
  [0,.116,.145,.087,-.122,.077], // Ateş: yükle, omuz ve kalçayla hedefe ilerle
  [1,.056,.032,.158,.063,.097], // Buz: geniş taban ve çömelme
  [0,.089,.038,.077,-.157,.052] // Zincir: kısa asimetrik burulma
 ];
 const symbol466=p=>p.actSk===SKILLS.c_kivilcim?0:p.actSk===SKILLS.c_atestopu?1:p.actSk===SKILLS.c_buzhalka?2:p.actSk===SKILLS.c_zincir?3:-1;
 const point466=new THREE.Vector3(),target466=new THREE.Vector3(),
       knee466=new THREE.Vector3(),hip466=new THREE.Vector3(),axis466=new THREE.Vector3();
 const envelope466=(t,a,b,c,d)=>ease180((t-a)/(b-a))*(1-ease180((t-c)/(d-c)));
 function plant466(s,i,w,splay,yaw,sub){
  const l=s.legs[i];if(!l||w<.004)return;
  point466.setFromMatrixPosition(l.f.matrixWorld);
  target466.copy(s.feet[i]);
  if(splay){
   const side=i===0?1:-1;
   target466.x+=Math.cos(yaw)*splay*side+Math.sin(yaw)*sub;
   target466.z-=Math.sin(yaw)*splay*side-Math.cos(yaw)*sub;
  }
  hip466.setFromMatrixPosition(l.u.matrixWorld);
  axis466.copy(point466).sub(hip466).normalize();
  knee466.setFromMatrixPosition(l.l.matrixWorld).sub(hip466);
  knee466.addScaledVector(axis466,-knee466.dot(axis466));
  if(knee466.lengthSq()<.0001)return;
  solveLeg180(l,target466,w,.235,knee466);
 }
 function sole466(K){
  let y=Infinity;
  for(const o of K.sole||[]){point466.copy(o.fl).applyMatrix4(o.f.matrixWorld);y=Math.min(y,point466.y);}
  return y;
 }
 function body466(r,K,p){
  let s=K.agirlik466;
  if(p!==P||p?.cls!=='cadi'||!p.act||p.act==='rollstrike'||Z?.kind!=='dungeon'||
     r.gm||!gate180(p,r)||SET.nf12||SET.cadi466===false||KOR182.reduce.matches||CHG10.on||
     p.hurt>0||!(p.actDur>.09)){
   if(s){s.active=false;s.plant=s.body=0;}
   return;
  }
  const skill=symbol466(p);if(skill<0){if(s){s.active=false;s.plant=s.body=0;}return;}
  const u=unit180(TEMAS272.phase(p)/p.actDur);
  if(!s){
   const hips=K.bones.find(e=>e.n==='pelvis')?.b;
   const legs=[leg180(K,'l'),leg180(K,'r')];
   if(!hips||!legs[0]||!legs[1])return;
   s=K.agirlik466={hips,legs,feet:[new THREE.Vector3(),new THREE.Vector3()]};
  }
  if(s.zone!==Z||s.stamp!==p.actStamp){
   s.zone=Z;s.stamp=p.actStamp;s.x=p.x;s.z=p.z;s.yaw=r.yaw.rotation.y;s.active=u<.34;s.first=u;s.detached=false;
   for(let i=0;i<2;i++)s.feet[i].setFromMatrixPosition(s.legs[i].f.matrixWorld);
  }
  const turn=Math.abs(Math.atan2(Math.sin(r.yaw.rotation.y-s.yaw),Math.cos(r.yaw.rotation.y-s.yaw)));
  const wander=Math.hypot(p.x-s.x,p.z-s.z);
  s.plant=s.body=0;
  const pivot=SET.cadiPivot468!==false;
  if(!Number.isFinite(wander+turn)||wander>(pivot?.52:.22)||(!pivot&&turn>.46)){s.active=false;return;}
  if(!s.active)return;
  const at=impact180(p),speed=1-ease180(((p.moving||0)-.24)/.78);
  const pin=(1-ease180((wander-.035)/.17))*(1-ease180((turn-.08)/.38));
  const body=pivot?(1-ease180((wander-.035)/.42))*(1-.68*ease180((turn-.08)/.74)):pin;
  const timing=ease180((u-s.first)/.12)*(1-ease180((u-.73)/.25))*speed;
  const blend=timing*body;
  // An old planted foot never reattaches after a committed turn.
  if(turn>.46||wander>.22)s.detached=true;
  const plant=timing*(pivot&&s.detached?0:pin);
  s.plant=plant;s.body=blend;
  if(blend<.002)return;
  const [support,side,forward,dip,twist,step]=art466[skill],sign=support===0?1:-1;
  const load=envelope466(u,0,Math.max(.08,at*.67),at,Math.min(.68,at+.25));
  const release=envelope466(u,Math.max(.025,at*.50),Math.min(.48,at+.075),Math.min(.60,at+.19),.84);
  const weight=skill===2?Math.max(load,.95*release):.62*load+.65*release;
  const ground=sole466(K);
  K.s.position.x+=sign*side*weight*blend;
  K.s.position.y-=dip*Math.min(1,weight*1.20)*blend;
  K.s.position.z+=forward*(release-.37*load)*blend;
  s.hips.rotateY(twist*(release-.52*load)*blend);
  s.hips.rotateZ(sign*.050*weight*blend);
  K.s.updateMatrixWorld(true);
  // The load-bearing ankle stays where the cast started. The free leg is
  // permitted a soft outward step; the same calf weights articulate the hem.
  plant466(s,support,plant*.93,0,s.yaw,0);
  plant466(s,1-support,plant*.82,step*weight,s.yaw,-step*.37*release);
  // Keep the baseline sole clearance if an existing near-straight knee
  // rejects its correction (equipment and character scales may differ).
  const correction=Math.max(-.016,ground-.024)-sole466(K);
  const up=K.s.parent?.matrixWorld.elements[5]||1;
  if(Number.isFinite(correction)&&correction>.001&&up>.1){
   K.s.position.y+=Math.min(.165,correction)/up;
   K.s.updateMatrixWorld(true);
  }
 }
 const stance466=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=stance466.apply(this,arguments);
  if(r&&K?.bones&&p?.cls==='cadi')body466(r,K,p);
  return out;
 };
}
