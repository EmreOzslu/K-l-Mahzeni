export function ashFireImpact003(isDirect,d,r){
 if(isDirect)return 1.12;
 if(!(r>0&&Number.isFinite(d)))return 1;
 const t=Math.max(0,Math.min(1,(d/r-.34)/.56));
 return 1.03-.21*t*t*(3-2*t);
}
export function ashImpactOrigin003(x,z,vx,vz,isWall){
 if(!isWall(x,z))return [x,z];
 const mag=Math.hypot(vx,vz);
 if(!(mag>0))return null;
 const dx=vx/mag,dz=vz/mag;
 for(let k=1;k<=4;k++){
  const a=x-dx*k*.2,b=z-dz*k*.2;
  if(!isWall(a,b))return [a,b];
 }
 return null;
}
export function patchFireballCenter003(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P003 fireball anchor '+a.slice(0,130));s=s.slice(0,i)+b+s.slice(i+a.length);}
 const key='function explode(p,direct){';
 once(key,[ashFireImpact003,ashImpactOrigin003].join('\n')+'\n'+key);
 once(` for(const e of Z.enemies.slice())if(!e.dead&&dist(e.x,e.z,p.x,p.z)<r+e.r){dealHit(e,p.s,(p.mult||1)*(p.kind==='ember'?.4:1),{fx:p.x,fz:p.z,kb:3,noLuck:e!==direct,cue262:e===direct,arrow281:e===direct?p.kind:null});if(Z!==zone)return;}`,
 ` const liveFire003=p.kind==='fireball'&&p.own==='p'&&p.s?.key==='c_atestopu'&&!p.s.call&&!NET.on&&!NET.cosm&&P?.cls==='cadi'&&ashBasicEligible642(Z);
 const seen003=liveFire003?(p.ashSplash003??=new Set()):null;
 const origin003=liveFire003?ashImpactOrigin003(p.x,p.z,p.vx,p.vz,projWall):null;
 for(const e of Z.enemies.slice()){
  if(e.dead)continue;
  const distance=dist(e.x,e.z,p.x,p.z);
  if(distance>=r+e.r)continue;
  if(seen003){
   if(seen003.has(e)||e!==direct&&(!origin003||!losClear(origin003[0],origin003[1],e.x,e.z)))continue;
   seen003.add(e);
  }
  const hit003=seen003?ashFireImpact003(e===direct,distance,r):1;
  dealHit(e,p.s,(p.mult||1)*(p.kind==='ember'?.4:1)*hit003,{fx:p.x,fz:p.z,kb:3,noLuck:e!==direct,cue262:e===direct,arrow281:e===direct?p.kind:null});
  if(Z!==zone)return;
 }`);
 return s;
}
