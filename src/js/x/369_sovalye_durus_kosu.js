/* 369 · Armored knight, unarmed right side only. The default shield and its
   left-arm rig stay native. Reuse the captured 363 timing without importing the
   unarmored runner's close elbows or wrist roll into plate. Never retime legs. */
const KNIGHTTOWN369={
 gate(r,K,p){
  const armor=p.eq?.armor;
  return p.cls==='sovalye'&&K===r.kg170&&K.s.visible&&WALKMOCAP348.gate(r,K,p)&&
   !LOW&&!r.gm&&!r.ev215?.left&&!CHG10.on&&!(p.busy>0)&&!r.tool&&!r.holdStaff&&
   r.wm10==='sword'&&(!armor||(armor.il===1&&armor.rar===0))&&r.shield?.visible&&r.weapon?.visible&&r.weapon.parent===r.chest&&
   !r.book2?.visible&&!r.weaponL10?.visible&&SET.klip!==false&&
   klip125.r===r&&klip125.ok&&!klip125.ad&&klip125.G>.01;
 },
 apply(r,K,p,stamp){
  let s=K.knight369;
  if(!this.gate(r,K,p)){if(s)s.stamp=-1;return;}
  if(!s){
   const arm=['upperarm_r','lowerarm_r','upperarm_l'].map(n=>K.bones.find(e=>e.n===n));
   if(!arm.every(e=>e?.C&&e.Ci&&e.b&&e.g))return;
   s=K.knight369={arm,stamp:-1,idle:0,run:0,t0:stamp};
  }
  if(s.stamp!==stamp){
   if(s.stamp<0){s.t0=stamp;s.idle=s.run=0;}
   const dt=s.stamp<0?1/60:clamp((stamp-s.stamp)*.001,0,.05);
   s.stamp=stamp;
   const speed=p.moving||0,k=dt/.36;
   s.idle+=clamp(1-ease180((speed-.08)/.72)-s.idle,-k,k);
   s.run+=clamp(ease180((speed-2.7)/1.35)-s.run,-k,k);
  }
  const mass=s.idle+s.run;
  if(mass<.001)return;
  const c=TOWNARMS363,b=s.arm[0],el=s.arm[1],h=s.arm[2].b;
  b.b.updateWorldMatrix(true,false);h.updateWorldMatrix(true,false);
  c.right.setFromMatrixPosition(h.matrixWorld).sub(c.pos.setFromMatrixPosition(b.b.matrixWorld));
  c.base.setFromAxisAngle(c.up,Math.atan2(-c.right.z,c.right.x));
  const q=ease180(s.run/mass),f=(stamp-s.t0)/3650.1,u=klip125.u-.125;
  const id=c.table.idle,run=c.table.run;
  const pitch=(1-q)*c.sample(id,f,0)+q*(.06+.68*c.sample(run,u,0));
  const open=(1-q)*(.112+.36*c.sample(id,f,1))+q*(.104+.28*c.sample(run,u,1));
  const bend=(1-q)*(.24+.40*c.sample(id,f,2))+q*(.20+.52*c.sample(run,u,2));
  const twist=(1-q)*.12*c.sample(id,f,6)+q*.27*c.sample(run,u,6);
  c.target(b,el,pitch,-open,bend,twist,(.63+.08*q)*ease180(mass)*klip125.G);
 }
};
{const old369=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const active=old369.apply(this,arguments);
 if(active&&r&&K?.bones&&p&&p.cls==='sovalye')KNIGHTTOWN369.apply(r,K,p,stamp);
 else if(K?.knight369)K.knight369.stamp=-1;
 return active;
};}
