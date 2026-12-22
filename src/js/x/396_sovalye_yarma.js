/* 396 · Kül Şövalyesi, Yarma'nın doğrulanmış son vuruşundan geri dönüş.
   Atölye 355 / dovus_s_yarma_agir'in light_c + yazılmış gövde pozu;
   hareket yakalama değil. İki avuç ve taşınan parça 214'te, iz 271'de. */
const YARMA396=(()=>{
 const deg=.86*Math.PI/180; // Atölyedeki Şövalye genliği.
 // faz, light_c, gövde XYZ, sağ / sol omuz, bakış. İlk iki anahtar ve
 // kol-dirsek vurguları alınmaz: bunlar sıçrama ve çift avuç sahibinde.
 const keys=[
  [.44,.48,-8,13,4, 13,-14,7, 12,8,-7, 5,-7,-1],
  [.67,.68,11,20,8, -4,-8,-4, -7,5,3, -5,-11,-3],
  [.88,.90,3,-5,2, -6,0,0, -6,0,0, 0,0,0],
  [1,1,0,0,0, 0,0,0, 0,0,0, 0,0,0]
 ];
 const joints=[['spine_01',2,.19,.16,.18],['spine_02',2,.27,.23,.29],['spine_03',2,.54,.61,.53],
  ['clavicle_r',5,.11,.12,.16],['clavicle_l',8,.11,.12,.16],['neck_01',11,.36,.36,.39],['head',11,.64,.64,.61]];
 const q=new THREE.Quaternion(),tmp=new THREE.Quaternion(),rot=new THREE.Quaternion(),angles=new THREE.Euler();
 const goal=new THREE.Vector3(),toe=new THREE.Vector3(),pole=new THREE.Vector3();
 function prepare(K){
  const body=joints.map(j=>K.bones.find(e=>e.n===j[0]));
  if(body.some(e=>!e?.qa)||K.sole?.length!==2)return null;
  const legs=K.sole.map(o=>leg180(K,o.f.name==='foot_l'?'l':'r'));
  if(legs.some((L,i)=>!L||L.f!==K.sole[i].f))return null;
  return {body,legs,pin:new THREE.Vector3(),foot:-1,stamp:-1,active:false,w:0};
 }
 function pose(e,j,c,a,b,t,s,w){
  const u=lerp(a[1],b[1],t)*(c.n-1),i=Math.min(c.n-2,Math.floor(u)),track=c.by[e.n];
  if(track){quat173(q,track.a,4*i);q.slerp(quat173(tmp,track.a,4*i+4),u-i);}
  else q.copy(e.rest);
  const k=j[1];
  rot.setFromEuler(angles.set(lerp(a[k],b[k],s)*j[2]*deg,lerp(a[k+1],b[k+1],s)*j[3]*deg,
   lerp(a[k+2],b[k+2],s)*j[4]*deg,'YXZ'));
  rot.premultiply(tmp.copy(e.qa).invert()).multiply(e.qa);
  e.b.quaternion.slerp(q.multiply(rot),w);
 }
 function support(K,m,p,t,w){
  const F=K.sole;
  if(m.stamp!==p.actStamp){
   m.stamp=p.actStamp;m.foot=-1;
   if(t>.13)return;
   let y=Infinity;
   for(let i=0;i<2;i++){
    toe.copy(F[i].fl).applyMatrix4(F[i].f.matrixWorld);
    if(toe.y<y){y=toe.y;m.foot=i;m.pin.copy(toe);}
   }
  }
  if(m.foot<0||!w)return;
  const o=F[m.foot],L=m.legs[m.foot];
  toe.copy(o.fl).applyMatrix4(o.f.matrixWorld).sub(m.pin);
  const d=toe.length(),gain=w*(1-ease180((d-.123)/.14));
  if(!(gain>0)||d<.002)return;
  goal.setFromMatrixPosition(o.f.matrixWorld).sub(toe);
  pole.setFromMatrixPosition(L.l.matrixWorld).sub(toe.setFromMatrixPosition(L.u.matrixWorld));
  solveLeg180(L,goal,gain,.129,pole);
 }
 // Mevcut Kül Kılıcı'nın, kombo bittiği ilk gerçek karedeki uyluk ve
 // diz dönüşleri. Sonunda ayaklar birbirini geçip bir karede ayrılmasın.
 const exit=[
  new THREE.Quaternion(.943334,.092192,-.256411,-.189405).normalize(),
  new THREE.Quaternion(.962894,-.024249,.264675,.046851).normalize(),
  new THREE.Quaternion(.215420,.247397,-.050689,.943302).normalize(),
  new THREE.Quaternion(.276902,-.241939,.070443,.927270).normalize()
 ];
 function floor(K){
  let y=Infinity;
  for(const f of K.sole)y=Math.min(y,toe.copy(f.fl).applyMatrix4(f.f.matrixWorld).y);
  return y;
 }
 function returnFeet(K,m,w){
  if(!(w>0))return;
  const h=floor(K);
  for(let i=0;i<2;i++){
   const L=m.legs[i],s=L.f.name==='foot_l'?0:1;
   L.u.quaternion.slerp(exit[s],w);L.l.quaternion.slerp(exit[s+2],w);
   L.u.updateWorldMatrix(false,true);
  }
  const up=K.s.parent.matrixWorld.elements[5];
  if(up>.4){K.s.position.y+=clamp((h-floor(K))/up,-.105,.105);K.s.updateWorldMatrix(false,true);}
 }
 function step(r,K,p){
  let m=K.yarma396;if(m){m.w=0;m.active=false;}
  if(p!==P||p.rig!==r||!p.act||p.combo!==2||p.actSk!==SKILLS.s_yarma||
    r.m215?.stamp!==p.actStamp||r.m215.view?.act!=='c17_267_sword_2'||!DUEL279.owns()||
    !gate180(p,r)||SET.nf12||KOR182.reduce.matches||r.gm||p.hurt>0||CHG10.on||
    Z.kind!=='dungeon'||!CLS17.on||p.actContactStamp07!==p.actStamp||r.whiff324?.on||
    r.vA&&!BASIC3.includes(r.vA.n)||r.wm10!=='sword'||p.eq?.weapon?.base!=='Kül Kılıcı'||
    !r.weapon?.visible||r.weapon.parent!==r.handR||r.shield?.visible||r.book2?.visible||r.weaponL10?.visible||
    !K.s?.visible||K!==r.kg170||VK72.cur||VK72.preview)return;
  const hit=currentCast271;
  if(!hit?.confirmed||!hit.fin||hit.stamp!==p.actStamp||hit.r!==r||hit.z!==Z||hit.w!==r.weapon||
   hit.cast?.sk!==p.actSk||hit.cast.combo!==2||!TRACE271.will(hit.cast))return;
  const c=K.bank173?.data?.klip.light_c,at=p.actContact07,span=p.actDur-at,t=(p.actT-at)/span;
  if(!c||!(at>0&&span>.19&&t>=0&&t<1))return;
  if(m===undefined)m=K.yarma396=prepare(K);
  if(!m)return;
  const v=T>hit.impact?1-ease180(((p.moving||0)-.35)/1.1):0;
  const w=.92*v*ease180((t-.019)/.215)*(1-ease180((t-.60)/.37));
  support(K,m,p,t,v*ease180((t-.032)/.17)*(1-ease180((t-.32)/.30)));
  returnFeet(K,m,v*ease180((t-.50)/.44));
  if(!(w>0))return;
  const u=.44+.56*unit180((TEMAS272.phase(p)-at)/span);
  const i=u<.67?0:u<.88?1:2,a=keys[i],b=keys[i+1],f=(u-a[0])/(b[0]-a[0]),s=ease180(f);
  for(let j=0;j<joints.length;j++)pose(m.body[j],joints[j],c,a,b,f,s,w);
  m.body[0].b.updateWorldMatrix(false,true);
  m.active=true;m.w=w;
 }
 return {step};
})();
{const before396=applyStance180;applyStance180=function(r,K,p=P){
 const out=before396.apply(this,arguments);
 if(p?.cls==='sovalye'&&K?.bones&&r&&(p.actSk===SKILLS.s_yarma||K.yarma396))YARMA396.step(r,K,p);
 return out;
};}
