/* 363 · Natural, unladen town arms — 100STYLE / Ian Mason, Sebastian Starke,
   Taku Komura; CC BY 4.0 https://creativecommons.org/licenses/by/4.0/
   https://doi.org/10.5281/zenodo.8127870  Neutral_ID + Neutral_FR excerpts.
   Shoulder-relative angles, three strides averaged, mirrored onto KG170.
   No locomotion clock, legs, spine, wrist, attachment or simulation edits. */
const TOWNARMS363={
 table:/*CAPTURE_START*/{"idle":[-67,82,56,-77,30,80,-399,477,-68,90,38,-76,30,82,-269,529,-60,91,50,-79,34,74,-174,547,-58,82,64,-89,44,55,-350,425,-64,77,64,-99,46,47,-531,398,-68,77,58,-99,38,55,-500,501,-68,82,50,-90,32,64,-320,524,-68,84,50,-85,31,70,-291,529,-67,78,58,-84,31,74,-460,606,-65,74,59,-83,31,76,-502,649,-65,73,56,-82,35,75,-434,534,-64,73,59,-79,43,72,-472,354,-64,73,66,-78,46,71,-586,279,-63,72,71,-77,46,72,-648,275,-63,72,72,-76,46,73,-658,272,-62,71,74,-75,42,77,-577,373,-62,71,76,-76,34,84,-405,579,-61,70,78,-79,30,84,-335,706,-61,70,74,-86,31,77,-396,689,-60,70,68,-89,31,72,-476,577,-58,70,65,-88,31,70,-515,518,-58,70,67,-87,29,68,-525,558,-57,69,68,-81,22,75,-534,602,-56,69,69,-75,14,89,-545,606,-56,69,70,-72,11,96,-554,596,-56,71,70,-71,11,97,-525,593,-56,76,71,-70,11,98,-414,592,-57,81,73,-72,12,93,-312,650,-60,82,69,-75,16,86,-341,670,-63,81,67,-69,22,91,-378,531,-59,81,79,-67,27,92,-308,436,-59,80,80,-74,29,84,-327,458],"run":[515,230,1785,236,402,1702,474,-620,530,234,1785,238,411,1710,469,-638,538,236,1784,239,419,1714,463,-652,535,233,1782,236,427,1710,455,-663,524,228,1778,232,433,1702,446,-670,507,224,1774,232,435,1689,436,-667,481,222,1767,241,432,1673,431,-651,441,221,1752,260,425,1655,431,-623,393,218,1735,288,417,1637,434,-590,348,208,1727,321,408,1625,434,-555,310,194,1731,360,398,1622,431,-523,281,178,1746,397,392,1624,430,-500,260,164,1772,429,391,1627,437,-489,243,156,1802,457,392,1630,453,-483,228,155,1830,484,394,1636,476,-477,215,163,1847,509,397,1646,502,-470,204,178,1854,526,401,1654,526,-465,195,195,1856,528,407,1654,547,-464,189,210,1853,520,413,1645,561,-468,185,225,1845,506,417,1635,568,-471,183,240,1834,491,421,1627,571,-472,188,252,1821,469,426,1622,567,-474,204,258,1804,438,430,1617,555,-481,230,255,1785,400,434,1613,536,-490,262,247,1772,363,432,1610,514,-499,301,237,1769,329,425,1611,495,-507,342,231,1772,298,413,1616,483,-515,382,228,1777,272,401,1627,475,-524,417,228,1783,253,391,1641,473,-537,446,230,1786,242,385,1659,477,-555,472,232,1788,236,385,1675,480,-575,495,231,1787,235,393,1690,478,-598]}/*CAPTURE_END*/,
 heroes:['dansci','avci','arbalet'],
 q:new THREE.Quaternion(),base:new THREE.Quaternion(),parent:new THREE.Quaternion(),twist:new THREE.Quaternion(),
 up:new THREE.Vector3(0,1,0),down:new THREE.Vector3(0,-1,0),xAxis:new THREE.Vector3(1,0,0),
 arm:new THREE.Vector3(),right:new THREE.Vector3(),scale:new THREE.Vector3(),pos:new THREE.Vector3(),
 sample(data,phase,i){
  const x=(phase-Math.floor(phase))*32,k=Math.floor(x),a=data[8*k+i];
  return .001*(a+(data[8*((k+1)&31)+i]-a)*(x-k));
 },
 gate(r,K,p){
  return this.heroes.includes(p.cls)&&K===r.kg170&&K.s.visible&&WALKMOCAP348.gate(r,K,p)&&
   !LOW&&!r.gm&&!r.ev215?.left&&!CHG10.on&&!(p.busy>0)&&!r.tool&&!r.holdStaff&&
   !r.shield?.visible&&!r.book2?.visible&&(!r.weapon?.visible||r.weapon.parent===r.chest)&&
   (!r.weaponL10?.visible||r.weaponL10.parent===r.chest)&&SET.klip!==false&&
   klip125.r===r&&klip125.ok&&!klip125.ad&&klip125.G>.01;
 },
 // Neutral shoulder frame, not the tilted torso: the recording already carries
 // the runner's lean. Only the four GLB arm bones are slerped into this pose.
 target(b,el,pitch,open,bend,twist,w){
  b.b.parent.matrixWorld.decompose(this.pos,this.parent,this.scale);
  this.arm.set(Math.tan(open),-1,-Math.tan(pitch)).normalize();
  this.q.setFromUnitVectors(this.down,this.arm).multiply(this.twist.setFromAxisAngle(this.up,twist))
   .multiply(b.C).premultiply(this.base).premultiply(this.parent.invert()).normalize();
  b.b.quaternion.slerp(this.q,w);
  this.q.setFromAxisAngle(this.xAxis,-bend).premultiply(b.Ci).multiply(el.C).normalize();
  el.b.quaternion.slerp(this.q,w);
 },
 apply(r,K,p,stamp){
  let s=K.arms363;
  if(!this.gate(r,K,p)){
   if(s)s.stamp=-1;
   return;
  }
  if(!s){
   const arm=['upperarm_r','lowerarm_r','upperarm_l','lowerarm_l'].map(n=>K.bones.find(e=>e.n===n));
   if(!arm.every(e=>e?.C&&e.Ci&&e.b&&e.g))return;
   s=K.arms363={arm,stamp:-1,idle:0,run:0,t0:stamp};
  }
  if(s.stamp!==stamp){
   if(s.stamp<0){s.t0=stamp;s.idle=s.run=0;}
   const dt=s.stamp<0?1/60:Math.max(0,Math.min(.05,(stamp-s.stamp)*.001));
   s.stamp=stamp;
   const speed=p.moving||0,k=dt/.36;
   // Bound the release, not gameplay velocity. Reversing mid-transition is continuous.
   s.idle+=clamp(1-ease180((speed-.08)/.72)-s.idle,-k,k);
   s.run+=clamp(ease180((speed-2.7)/1.35)-s.run,-k,k);
  }
  // Walk keeps the existing city clip; do not retime its gait to fit a recording.
  const mass=s.idle+s.run;
  if(mass<.001)return;
  // The native q_run phase starts at peak thigh rotation. The rendered knee
  // separation peaks 1/8 stride later; the captured loop starts at that peak.
  const q=ease180(s.run/mass),f=(stamp-s.t0)/3650.1,u=klip125.u-.125;
  const w=(.88+.06*q)*ease180(mass)*klip125.G;
  const l=s.arm[0].b,h=s.arm[2].b;
  l.updateWorldMatrix(true,false);h.updateWorldMatrix(true,false);
  this.right.setFromMatrixPosition(h.matrixWorld).sub(this.pos.setFromMatrixPosition(l.matrixWorld));
  this.base.setFromAxisAngle(this.up,Math.atan2(-this.right.z,this.right.x));
  for(let i=0;i<2;i++){
   const off=i*3,b=s.arm[2*i],el=s.arm[2*i+1],id=this.table.idle,run=this.table.run;
   const x=(1-q)*this.sample(id,f,off)+q*this.sample(run,u,off);
   const z=(1-q)*(.068+.8*this.sample(id,f,off+1))+q*this.sample(run,u,off+1);
   const bend=(1-q)*this.sample(id,f,off+2)+q*this.sample(run,u,off+2);
   // Nearly extended idle elbows have poorly constrained twist; damp that channel only.
   const twist=(1-q)*.25*this.sample(id,f,6+i)+q*this.sample(run,u,6+i);
   this.target(b,el,x,(i?1:-1)*z,bend,twist,w);
  }
 }
};
{const body363=applyBody180;applyBody180=function(r,K,p=P,stamp=last){
 const active=body363.apply(this,arguments);
 if(active&&r&&K?.bones&&p)TOWNARMS363.apply(r,K,p,stamp);
 else if(K?.arms363)K.arms363.stamp=-1;
 return active;
};}
