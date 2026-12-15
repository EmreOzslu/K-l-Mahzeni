/* 589 · Fırtına Cadısı. Mocap üstüne hazırlık ve karşı ağırlık.
   Hareketi salım karesinde klibe geri ver, gerçek mermi çıkışı sabit kalsın. */
const STORM589=(()=>{
 // gövde dönüşü, eğim, dış kol, salım sonrası geri tepme, element
 const forms=new Map();
 function form(id,y,x,arm,returnX,element){
  if(SKILLS[id])forms.set(SKILLS[id],{y,x,arm,returnX,element});
 }
 form('c_kivilcim',.32,-.10,.21,-.11,0);
 form('c_zincir',-.44,-.13,.47,-.17,0);
 form('c_yildirim',.18,-.35,.63,.30,0);
 form('c_tesla',-.28,.21,.39,.16,0);
 form('c_yorunge',.48,-.08,.49,-.10,0);
 form('c_atestopu',.51,-.22,.32,.32,1);
 form('c_goktasi',-.26,-.34,.58,.37,1);
 form('c_alevduvar',-.49,.22,.37,-.24,1);
 form('c_ejder',.19,-.28,.20,.33,1);
 form('c_atesyag',.33,-.24,.47,.24,1);
 form('c_buzhalka',-.16,.31,-.46,-.22,2);
 form('c_buzmizrak',.42,-.12,.14,.18,2);
 form('c_buzkalkan',-.23,.18,-.39,-.15,2);
 form('c_kar',.29,-.23,.48,.21,2);
 form('c_sifir',.12,.37,-.55,-.25,2);
 const colors=[[.46,.78,1],[1,.36,.07],[.54,.96,1]];
 const point=new THREE.Vector3(),axis=new THREE.Vector3(),rot=new THREE.Quaternion(),inverse=new THREE.Quaternion();
 function turn(b,x,y,z){
  const angle=Math.hypot(x,y,z);
  if(angle<.0001)return;
  b.parent.getWorldQuaternion(inverse).invert();
  axis.set(x,y,z).multiplyScalar(1/angle).applyQuaternion(inverse);
  b.quaternion.premultiply(rot.setFromAxisAngle(axis,angle));
 }
 function pulse(K,m,f,a){
  if(a<.21||a>=1||!FX13.on||fxLv110()===0||T<m.next||PN.sparkCount>PN.n*.032)return;
  m.next=T+.046;
  // Pre-existing particle pool. Both wrists trace a converging spiral,
  // rising ember or falling frost. No point light or floor overlay.
  for(let i=0;i<2;i++){
   const hand=K.grip?.[i?'L':'R']?.[4];
   if(!hand)continue;
   point.setFromMatrixPosition(hand.matrixWorld);
   const phi=a*10+Math.PI*i,r=.23*(1-a)+.04;
   const x=r*Math.cos(phi),z=r*Math.sin(phi),k=f.element;
   PN.emit(point.x+x,point.y,point.z+z,-x*6,k===1?.86:k===2?-.56:.16,-z*6,.14,k===1?.095:.066,colors[k],0,1,0,.84);
   PN.sparkCount=(PN.sparkCount||0)+1;
  }
 }
 const allowed=()=>MODE==='play'&&Z?.kind==='dungeon'&&!LOW&&!SET.nf12&&!KOR182.reduce.matches&&SET.storm589!==false;
 function pose(r,K,p){
  if(!p.act||!allowed()||!gate180(p,r)||p.hurt>0||r.gm||!K.s.visible||K!==r.kg170||
     p.act==='rollstrike'||CHG10.on||VK72.cur||VK72.preview||!(p.actDur>.14))return;
  const f=forms.get(p.actSk),knight=p.cls==='sovalye'&&p.actSk===SKILLS.s_yarma;
  if(!knight&&(!f||p.cls!=='cadi'))return;
  if(!K.storm589){
   const find=n=>K.bones.find(v=>v.n===n)?.b;
   K.storm589={spine:find('spine_01'),chest:find('spine_03'),head:find('head'),arm:find('upperarm_r'),next:0};
  }
  const m=K.storm589;
  if(!m.spine||!m.chest||!m.head||!m.arm)return;
  const at=p.actContactStamp07===p.actStamp&&p.actContact07>0?p.actContact07:p.actDur*.45;
  const t=TEMAS272.phase(p),a=t/at,b=(t-at)/Math.max(.04,p.actDur-at);
  const charge=ease180(a/.66)*(1-ease180((a-.64)/.36));
  const follow=ease180(b/.25)*(1-ease180((b-.27)/.73));
  const yaw=r.yaw.rotation.y,c=Math.cos(yaw),s=Math.sin(yaw);
  let twist,lean,spread=0;
  if(knight){
   // A different path back to guard on each cut, following the landing on C.
   const step=p.combo;
   const settle=step===2?ease180((b-.08)/.28)*(1-ease180((b-.38)/.62)):follow;
   twist=(step===1?-.18:step===2?.23:.14)*settle;
   lean=(step===2?.17:step===1?-.09:.065)*settle;
  }else{
   const snap=f.element===0?ease180(b/.10)*(1-ease180((b-.12)/.43)):follow;
   twist=f.y*(charge-.51*snap);
   lean=f.x*charge+f.returnX*snap;
   spread=f.arm*(charge-(f.element===2?1.15:.63)*snap);
  }
  // Rare endgame focus: a wider wind-up, never stretch the release clock.
  if(ASH594.active()&&ASH594.pinnacle()){
   twist*=1.23;lean*=1.15;spread*=1.22;
  }
  turn(m.spine,c*lean*.45,twist*.42,-s*lean*.45);
  turn(m.chest,c*lean*.55,twist*.58,-s*lean*.55);
  turn(m.head,-c*lean*.65,-twist*.75,s*lean*.65);
  if(!knight)turn(m.arm,s*spread,0,c*spread);
  m.spine.updateWorldMatrix(true,true);
  if(!knight)pulse(K,m,f,a);
 }
 // Bound the number of reactions during chain hits. Never alter AI, collision,
 // enemy position or a boss windup. Restore transforms even on a failed draw.
 const slots=Array.from({length:12},()=>({base:new THREE.Euler()}));
 let cursor=0,until=-1;
 // A chain has no cue262 on its individual links. Only the actual player
 // cast is eligible, never a secondary chain spawned by an item.
 const chains=new WeakSet(),start=TEMAS272.begin;
 TEMAS272.begin=function(skill){
  const result=start.apply(this,arguments);
  if(P?.cls==='cadi'&&skill.sk===SKILLS.c_zincir&&!skill.cosm&&P.actSk===skill.sk)chains.add(skill);
  return result;
 };
 ON.add('hit',(e,skill,dmg,crit,o)=>{
  if(!allowed()||!(dmg>0)||!P||P.dead||!e?.rig?.yaw||e.dead||e.boss||e.lord||e.ally||e.pvp!=null||
     skill?.cosm||skill?.call||o?.fin436||NET.cosm||NET.on||(!o?.cue262&&!chains.has(skill)))return;
  const f=forms.get(skill?.sk),cut=skill?.key==='s_yarma',heavy=skill?.key==='s_ezici'||cut&&skill.combo===2;
  if(!(f&&P.cls==='cadi'||(cut||heavy)&&P.cls==='sovalye'))return;
  let m;
  for(const item of slots)if(item.e===e){m=item;break;}
  if(!m)m=slots[cursor++%slots.length];
  m.e=e;m.zone=Z;m.t=T;m.kind=f?f.element:3;
  m.side=cut?(skill.combo===1?-1:1):0;
  m.angle=Math.atan2(e.x-P.x,e.z-P.z);
  m.power=(heavy?.32:f?.element===1?.245:.155)*(crit?1.14:1);
  m.life=heavy?.34:m.kind===0?.195:.27;
  m.fall=ASH594.active()&&heavy&&!e.act&&!e.charging&&e.rar<2&&(e.d.sc||1)<1.14;
  if(m.fall)m.life=.52;
  until=Math.max(until,T+m.life);
 },-21,'storm589');
 function before(){
  for(const m of slots){
   const e=m.e;if(!e)continue;
   const age=(T-m.t)/m.life;
   if(age<0||age>=1||m.zone!==Z||e.dead||e.gone||!e.rig?.yaw){m.e=m.zone=null;continue;}
   if(e.charging||e.act||e.ail?.frozen>0)continue;
   const node=e.rig.yaw,angle=m.angle-node.rotation.y;
   m.base.copy(node.rotation);m.node=node;
   const w=m.power*(1-ease180(age))*ease180(age/.12);
   const shock=m.kind===0?Math.sin(age*17)*.82:0;
   const fold=m.fall?(ASH594.rebounded(e)?.49:.85)*ease180(age/.36)*(1-ease180((age-.43)/.57)):0;
   node.rotateX(Math.cos(angle)*(w+fold));
   node.rotateZ(-Math.sin(angle)*(w+fold)+shock*w);
   node.rotateY((m.side*1.35+shock)*w);
  }
 }
 function restore(){
  for(const m of slots)if(m.node){m.node.rotation.copy(m.base);m.node=null;}
 }
 const draw=renderer.render;
 renderer.render=function(sc,cam){
  if(sc!==scene||until<0)return draw.apply(this,arguments);
  if(T>until||!allowed()){
   for(const m of slots)m.e=m.zone=null;
   until=-1;
   return draw.apply(this,arguments);
  }
  try{before();return draw.apply(this,arguments);}finally{restore();}
 };
 return {pose,before,restore};
})();
{
 const prev589=applyStance180;
 applyStance180=function(r,K,p=P){
  const out=prev589.apply(this,arguments);
  if(p===P&&p?.rig===r&&K?.bones){
   STORM589.pose(r,K,p);
   ASH594.dress(r,K,p);
  }
  return out;
 };
}
