/* 434 · Atölyedeki "Akrobatik Dövüş" provaları oyunda (editor/akrobatik361.js, elle işlenmiş özgün vurgular).
   Kül Şövalyesi: takla → "Yuvarlanış · geniş gardla çıkış", hamle sıçrayışı → "Ağır iniş · omuzlar yere oturur".
   Fırtına Cadısı: takla → "Işınlanma çıkışı · alçak kayış", hamle → "Fırtına adımı · havayı söndür".
   Alt gövde ve kök oyunun kendi takla/hamle hareketinden gelir; burada yalnız omurga, köprücük, kol, boyun ve baş
   atölyedeki actStudy ölçekleriyle bükülür. Hasar, yön, dokunulmazlık ve hız değişmez. Yeni ışık yok, kare başına ayırma yok.
   Kapatma: SET.akro434=false · LOW kalitede kapalı. */
const ACRO434={
 // [u, gövde[3], sağ kol[4], sol kol[4], baş[3]] derece; atölyedeki satırların aynısı
 rows:{
  sovalye_roll:[[.16,[17,8,4],[-13,12,1,32],[-23,-7,-17,39],[-11,-4,-2]],[.43,[10,15,-10],[2,-12,11,30],[-12,11,-10,40],[-7,-11,6]],[.77,[-10,-13,8],[14,12,19,7],[-5,-7,-16,18],[9,11,-4]]],
  sovalye_dash:[[.21,[-16,4,4],[-20,11,14,23],[-18,-8,-14,20],[12,-4,-2]],[.52,[24,-7,5],[23,-7,17,33],[21,7,-14,31],[-15,6,-2]],[.78,[12,-3,-3],[9,2,9,20],[6,-6,-9,22],[-6,3,3]]],
  cadi_roll:[[.23,[12,-8,13],[-12,12,13,28],[-23,-7,-26,18],[-5,9,-8]],[.50,[-9,21,-15],[18,-15,24,14],[-17,10,-18,30],[7,-17,10]],[.78,[15,-6,-3],[6,8,4,28],[15,-7,-15,20],[-9,6,3]]],
  cadi_dash:[[.18,[-11,-13,-8],[-26,11,28,17],[-12,-10,-19,25],[10,13,6]],[.49,[9,19,8],[11,-14,19,29],[21,17,-25,12],[-4,-19,-6]],[.75,[5,-10,5],[-12,8,15,16],[-4,-12,-14,23],[-3,11,-3]]]
 },
 gain:{sovalye:.86,cadi:.97},
 // kemik: [grup, eksen ölçekleri] · grup 0 gövde, 1 sağ kol, 2 sol kol, 3 baş · poz.js actStudy
 map:[['spine_01',0,.19,.16,.18],['spine_02',0,.27,.23,.29],['spine_03',0,.54,.61,.53],
  ['clavicle_r',1,.11,.12,.16],['clavicle_l',2,.11,.12,.16],['upperarm_r',1,.85,.9,.89],['upperarm_l',2,.85,.9,.89],
  ['lowerarm_r',1,-1,0,.08],['lowerarm_l',2,-1,0,.08],['neck_01',3,.36,.36,.39],['head',3,.64,.64,.61]],
 v:[new Float64Array(3),new Float64Array(4),new Float64Array(4),new Float64Array(3)],
 q:new THREE.Quaternion(),b:new THREE.Quaternion(),e:new THREE.Euler(0,0,0,'YXZ'),m:new THREE.Matrix4(),
 on(){return SET.akro434!==false&&!LOW&&MODE==='play';},
 // Hangi prova ve hangi evre: takla .34 sn, hamle .24 sn
 pick(p){
  if(p.roll>0)return [p.cls+'_roll',1-p.roll/.34];
  const d=p.dashS;if(d&&!d.back)return [p.cls+'_dash',1-d.t/.24];
  return null;
 },
 sample(row,u,g){
  const v=this.v;for(const a of v)a.fill(0);
  if(!(u>0&&u<1))return false;
  let a=null,b=null;for(const k of row){if(k[0]>=u){b=k;break;}a=k;}
  const ua=a?a[0]:0,ub=b?b[0]:1,t=Math.max(0,Math.min(1,(u-ua)/(ub-ua))),s=t*t*(3-2*t);
  for(let i=0;i<4;i++){const A=a?a[1+i]:null,B=b?b[1+i]:null,n=v[i].length;for(let j=0;j<n;j++){const x=A?A[j]||0:0,y=B?B[j]||0:0;v[i][j]=(x+(y-x)*s)*g;}}
  return true;
 },
 // Kemiklerin bağlama anındaki dünya yönelimi (atölyenin freezeBasis karşılığı), rig başına bir kez
 basis(K){
  if(K.acro434)return K.acro434;
  let sk=null;K.s.traverse(o=>{if(!sk&&o.isSkinnedMesh)sk=o.skeleton;});
  const out=[];
  if(sk)for(const [n,grp,x,y,z]of this.map){const i=sk.bones.findIndex(b=>b.name===n);if(i<0)continue;
   const q=new THREE.Quaternion();this.m.copy(sk.boneInverses[i]).invert().decompose(new THREE.Vector3(),q,new THREE.Vector3());
   out.push({b:sk.bones[i],grp,x,y,z,q,qi:q.clone().invert()});}
  return K.acro434=out;
 },
 draw(K){
  const R=Math.PI/180,v=this.v;
  for(const o of this.basis(K)){
   const a=v[o.grp];let p,yw,rl;
   if(o.x<0){p=a[3];yw=0;rl=a[2]*o.z;}else{p=a[0]*o.x;yw=a[1]*o.y;rl=a[2]*o.z;}
   if(!(p||yw||rl))continue;
   this.q.setFromEuler(this.e.set(p*R,yw*R,rl*R,'YXZ'));
   this.b.copy(o.qi).multiply(this.q).multiply(o.q);
   o.b.quaternion.multiply(this.b);
  }
  K.s.updateMatrixWorld(true);
 }
};
{const before434=applyStance180;applyStance180=function(r,K,p=P){
 const out=before434.apply(this,arguments);
 try{
  if(r&&K?.s&&p===P&&r===P.rig&&ACRO434.on()&&(p.cls==='sovalye'||p.cls==='cadi')){
   const k=ACRO434.pick(p),row=k&&ACRO434.rows[k[0]];
   if(row&&ACRO434.sample(row,k[1],ACRO434.gain[p.cls]))ACRO434.draw(K);
  }
 }catch(e){}
 return out;};}

/* 561 · Dash · sR/Shift kaçışı. 434 omuz ve kollarını korur; tek adımın
   alt gövdesini GLB'de kurar. Zaman, yön, gerçek kök ve girdilere yazmaz. */
const ADIM561=(()=>{
 // Evre, kalça yüksekliği ve öne kayışı, göğüs eğimi (derece),
 // arka/ön bileğin ilerisi, taban açıklığı (yükseklik), yarı genişlik, yanal yük.
 const knight=[
  [0,1.35,-.02,-3,-.21,.18,0,0,.18,0],
  [.15,1.135,-.055,12,-.39,.07,0,.09,.23,.038],
  [.32,1.245,.035,21,-.66,.29,.16,.28,.195,.015],
  [.49,1.38,.08,19,-.73,.49,.46,.34,.17,-.01],
  [.64,1.30,.09,14,-.64,.64,.375,.205,.19,-.035],
  [.79,1.145,.04,10,-.54,.55,.17,.02,.21,-.06],
  [.93,1.09,.085,16,-.41,.145,.044,0,.245,-.05],
  [1,1.135,.052,14,-.34,-.018,0,0,.235,-.035],
  [1.38,1.34,.02,-2,-.16,.13,0,0,.19,0]
 ];
 const storm=[
  [0,1.31,.02,-2,.11,-.09,0,0,.15,0],
  [.14,1.165,-.045,8,-.18,.125,0,.07,.175,-.02],
  [.31,1.36,.03,12,-.46,.26,.26,.28,.148,.005],
  [.52,1.535,.09,7,-.59,.37,.595,.405,.14,.035],
  [.66,1.415,.07,4,-.48,.485,.45,.25,.16,.045],
  [.82,1.195,.035,7,-.39,.475,.19,.01,.175,.04],
  [.94,1.135,.075,13,-.275,.13,.05,0,.20,.024],
  [1,1.18,.06,9,-.21,-.045,.025,0,.175,.022],
  [1.38,1.31,.02,-2,.125,-.11,0,0,.17,0]
 ];
 const H=new THREE.Vector3(),J=new THREE.Vector3(),F=new THREE.Vector3(),axis=new THREE.Vector3(),side=new THREE.Vector3(),goal=new THREE.Vector3(),pole=new THREE.Vector3(),a=new THREE.Vector3();
 const down=new THREE.Vector3(0,-1,0),up=new THREE.Vector3(0,1,0);
 const iq=new THREE.Quaternion(),rot=new THREE.Quaternion(),yaw=new THREE.Quaternion(),thigh=new THREE.Quaternion(),shin=new THREE.Quaternion(),foot=new THREE.Quaternion();
 const curve=new Float64Array(10),inv=new THREE.Matrix4();
 function sample(rows,t){
  let i=0;while(i+2<rows.length&&t>rows[i+1][0])i++;
  const l=rows[i],r=rows[i+1],pre=rows[i-1]||l,post=rows[i+2]||r;
  const h=r[0]-l[0],u=unit180((t-l[0])/h),v=1-u;
  for(let k=1;k<curve.length;k++){
   const d=(r[k]-l[k])/h,dl=(l[k]-pre[k])/(l[0]-pre[0]||1),dr=(post[k]-r[k])/(post[0]-r[0]||1);
   const m=d*dl>0?2*d*dl/(d+dl):0,n=d*dr>0?2*d*dr/(d+dr):0;
   curve[k]=l[k]+(r[k]-l[k])*u*u*(1+2*v)+u*v*h*(v*m-u*n);
  }
 }
 function cache(K){
  const bone=n=>K.bones.find(e=>e.n===n)?.b,rest=o=>K.bones.find(e=>e.b===o)?.qa;
  const hip=bone('pelvis'),back=bone('spine_01'),chest=bone('spine_03'),legs=[leg180(K,'l'),leg180(K,'r')];
  if(!hip||!back?.parent||!chest||legs.some(l=>!l?.direct||!rest(l.u)||!rest(l.l)||!rest(l.f)))return null;
  const neutral=(o,c)=>rest(o).clone().premultiply(rot.setFromUnitVectors(axis.copy(c.position).normalize().applyQuaternion(rest(o)),down));
  for(const l of legs){
   const s=K.sole?.find(f=>f.f===l.f);if(!s)return null;
   l.U=neutral(l.u,l.l);l.L=neutral(l.l,l.f);l.F=rest(l.f);l.fl=s.fl.length();
  }
  return {hip,back,chest,legs,w:0};
 }
 function draw(r,K,p){
  let s=K.step561;if(s)s.w=0;
  if(!p||p!==P||p.rig!==r||K!==r.kg170||!K.s?.visible||!r.knee10||r.gm||
     (p.cls!=='sovalye'&&p.cls!=='cadi')||!ACRO434.on()||SET.motion180===false||SET.nf12||
     KOR182.reduce.matches||p.act||p.dashS||p.leap||p.whirl||p.riding||p.jump||p.dead||p.hurt>0||p.ail?.frozen>0){
   if(s)s.open=false;return;
  }
  const heavy=p.cls==='sovalye',roll=p.roll>0;
  if(!roll&&!(s?.open&&s.z===Z&&r.ev215?.left>0&&r.ev215.zone===Z)){if(s)s.open=false;return;}
  if(s===undefined)s=K.step561=cache(K);if(!s)return;
  if(roll){s.open=true;s.z=Z;}
  const t=roll?unit180(1-p.roll/.34):1+.38*unit180(1-r.ev215.left/(heavy?.17:.16));
  const w=s.w=ease180(t/.19)*(1-ease180((t-1)/.36));if(w<.001)return;
  sample(heavy?knight:storm,t);
  // Keep the toe clear during the short blend back to the native ankle
  // pitch; the inset is zero at either endpoint.
  const pad=(1-w)*(heavy?.152:.058);
  const y=r.yaw.rotation.y,sn=Math.sin(y),cs=Math.cos(y);
  // Translate only the skinned child. Parent transform can include tilt and scale.
  H.setFromMatrixPosition(s.hip.matrixWorld);inv.copy(K.s.parent.matrixWorld).invert();
  goal.set(p.x+cs*curve[9]+sn*curve[2],curve[1]+pad,p.z-sn*curve[9]+cs*curve[2]);
  goal.applyMatrix4(inv).sub(H.applyMatrix4(inv));K.s.position.addScaledVector(goal,w);
  side.set(cs,0,-sn);
  H.setFromMatrixPosition(s.hip.matrixWorld);J.setFromMatrixPosition(s.chest.matrixWorld).sub(H);
  const lean=Math.atan2(J.x*sn+J.z*cs,J.y);
  s.back.parent.getWorldQuaternion(iq).invert();
  s.back.quaternion.premultiply(rot.setFromAxisAngle(axis.copy(side).applyQuaternion(iq),clamp(curve[3]*Math.PI/180-lean,-.4,.48)*w));
  K.s.updateMatrixWorld(true);
  for(let i=0;i<2;i++){
   const l=s.legs[i],sign=i?-1:1,front=heavy?i:1-i,span=curve[4+front],lift=curve[6+front];
   H.setFromMatrixPosition(l.u.matrixWorld);J.setFromMatrixPosition(l.l.matrixWorld);F.setFromMatrixPosition(l.f.matrixWorld);
   const A=H.distanceTo(J),B=J.distanceTo(F),reach=(A+B)*.989,scale=A/l.l.position.length();
   if(!(A>.2&&B>.2&&scale>.25&&scale<3))continue;
   goal.set(p.x+cs*curve[8]*sign+sn*span,l.fl*scale+.024+lift+pad,p.z-sn*curve[8]*sign+cs*span);
   const planar=(goal.x-H.x)**2+(goal.z-H.z)**2;
   goal.y=Math.max(goal.y,H.y-Math.sqrt(Math.max(.001,reach*reach-planar)));
   axis.subVectors(goal,H);const d=axis.length();if(!(d>.2&&d<reach+.001))continue;
   axis.multiplyScalar(1/d);
   const along=(A*A-B*B+d*d)/(2*d),r0=Math.sqrt(Math.max(0,A*A-along*along));
   yaw.setFromAxisAngle(up,y+sign*(front?.13:.24));
   pole.set(0,0,1).applyQuaternion(yaw);pole.addScaledVector(axis,-pole.dot(axis)).normalize();
   J.copy(H).addScaledVector(axis,along).addScaledVector(pole,r0);
   thigh.setFromUnitVectors(down,a.subVectors(J,H).normalize()).multiply(yaw).multiply(l.U);
   shin.setFromUnitVectors(down,a.subVectors(goal,J).normalize()).multiply(yaw).multiply(l.L);
   foot.copy(yaw).multiply(l.F).premultiply(rot.setFromAxisAngle(side,(front?-.09:.57)*ease180(lift/.27)));
   l.u.parent.getWorldQuaternion(iq).invert();
   l.u.quaternion.slerp(iq.multiply(thigh),w);
   l.l.quaternion.slerp(thigh.invert().multiply(shin),w);
   l.f.quaternion.slerp(shin.invert().multiply(foot),w);l.u.updateWorldMatrix(false,true);
  }
 }
 return {draw};
})();
{const before561=applyStance180;applyStance180=function(r,K,p=P){
 const out=before561.apply(this,arguments);
 if(K?.bones&&r&&p===P&&p?.rig===r&&(p.roll>0||K.step561?.open))ADIM561.draw(r,K,p);
 return out;
};}
