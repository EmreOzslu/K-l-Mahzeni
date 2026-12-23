export function patchCorridorFinisher13(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Exact corridor finisher anchor changed: '+a);s=s.replace(a,()=>b);};
 const a='const ARCH={\n arc(s){const p=s.p,';
 edit(a,`// Third one-handed Yarma can send its one ordinary target straight down a stone lane.
function corridorShove13(s,fx,fz,r,arc,pool){
 if(P.cls!=='sovalye'||s.sk!==SKILLS.s_yarma||s.wt498!=='sword'||s.wk498!==2||s.combo!==2||
  s.cosm||s.call||s.fin436||s.echo||s.p.hits>1||P.dead||P.riding||P.roll>0||P.dashS||P.leap||
  P.actSk!==s.sk||P.rig?.wm10!=='sword'||NET.on||NET.cosm||NET.tg||!realFloor(Z)||Z.boss||Z.mid)return null;
 const x=Math.abs(fx)>.96?Math.sign(fx):0,z=Math.abs(fz)>.96?Math.sign(fz):0;
 if(!x&&!z)return null;
 let e=null;
 for(const a of pool){
  if(a.dead)continue;
  const dx=a.x-P.x,dz=a.z-P.z,lim=r+a.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);
  if(!(d<lim&&Math.acos(clamp((dx*fx+dz*fz)/(d||1),-1,1))<arc/2+.2))continue;
  if(e)return null;e=a;
 }
 if(!e||e===Z.g557?.e||e.rar!==0||e.guard||e.elite||e.boss||e.lord||e.shieldT>0||e.pvp!=null||e.ally||e.rise||e.gone||e.rig?.root?.visible===false||
  isPuppet(e)||DUEL586.current(e)?.count===2||!Number.isFinite(e.r)||e.r<=0||e.r>.72||
  (e.x-P.x)*x+(e.z-P.z)*z<.45||!losClear(P.x,P.z,e.x,e.z)||blocked(e.x,e.z,e.r))return null;
 const width=1.76+e.r;
 // The same footprint used by native moveEnt; a pit or temporary obstacle is not a stone lane.
 for(const d of [0,.5])for(const side of [-1,1]){
  const qx=e.x+x*d-z*width*side,qz=e.z+z*d+x*width*side;
  if(cellAt(Z,Math.floor(qx),Math.floor(qz))!==1||!blocked(qx,qz,e.r))return null;
 }
 for(const d of [.25,.50,.75,.82])if(blocked(e.x+x*d,e.z+z*d,e.r))return null;
 return {e,v:[x,z]};
}
const ARCH={
 arc(s){const castOwner=P,castZone=Z,castStamp=P.actStamp,p=s.p,`);
 const loop="   for(const e of Z.enemies.slice()){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,lim=r+e.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);if(d<lim&&Math.acos(clamp((dx*fx+dz*fz)/(d||1),-1,1))<p.arc/2+.2)dealHit(e,s,1,{fx:P.x,fz:P.z,kb:big?7:3.5,noLuck:n++>2,local272:true,cue262:h===0});}";
 edit(loop,`   const pool=Z.enemies.slice(),lane=big&&!h&&castOwner===P&&castZone===Z&&castStamp===P.actStamp?corridorShove13(s,fx,fz,r,p.arc,pool):null;
   for(const e of pool){if(e.dead)continue;const dx=e.x-P.x,dz=e.z-P.z,lim=r+e.r;if(Math.abs(dx)>lim||Math.abs(dz)>lim)continue;const d=Math.hypot(dx,dz);if(d<lim&&Math.acos(clamp((dx*fx+dz*fz)/(d||1),-1,1))<p.arc/2+.2){
    const o={fx:P.x,fz:P.z,kb:big?7:3.5,noLuck:n++>2,local272:true,cue262:h===0};
    if(lane?.e===e)o.corridor13=lane.v;
    dealHit(e,s,1,o);
   }}`);
 const end=s.lastIndexOf('})();\n</script>');if(end<0)throw Error('Missing game closure');
 const after=`
 {
  const base6013=dealHit;
  dealHit=function(e,s,m,o){
   const v=o?.corridor13;
   if(!v||!e?.kb)return base6013.apply(this,arguments);
   const x=e.kb[0],z=e.kb[1],ret=base6013.apply(this,arguments);
   if(ret>0&&!e.dead&&!e.gone&&e.kb){
    const dx=e.kb[0]-x,dz=e.kb[1]-z,len=Math.hypot(dx,dz);
    if(Number.isFinite(len)&&len>0){
     e.kb[0]=x+v[0]*len;e.kb[1]=z+v[1]*len;
    }
   }
   return ret;
  };
 }
 `;
 return s.slice(0,end)+after+s.slice(end);
}
