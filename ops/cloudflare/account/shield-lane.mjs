export function ashChargeAdvance006(x,z,dx,dz,r,occupied){
 const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12));
 let nx=x,nz=z;for(let i=1;i<=count;i++){
  const a=x+dx*i/count,b=z+dz*i/count;
  if(occupied(a,b,r))return {x:nx,z:nz,stop:true};
  nx=a;nz=b;
 }
 return {x:nx,z:nz,stop:false};
}
export function ashChargeEntry006(ax,az,bx,bz,x,z,r,seen){
 const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz;
 if(l2<1e-9||!(r>0))return null;
 const l=Math.sqrt(l2),along=((x-ax)*dx+(z-az)*dz)/l;
 if(along<-.12)return null;
 const side=((x-ax)*dz-(z-az)*dx)/l,reach2=r*r-side*side;
 if(reach2<=0)return null;
 const reach=Math.sqrt(reach2),entry=Math.max(0,along-reach);
 if(entry>=l||along+reach<=0)return null;
 const t=Math.max(0,Math.min(1,along/l));
 return seen(ax+t*dx,az+t*dz,x,z)?entry:null;
}
export function patchShieldLane006(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P006 charge anchor '+a.slice(0,120));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once('function moveEnt(o,dx,dz,r){',[ashChargeAdvance006,ashChargeEntry006].join('\n')+'\nfunction moveEnt(o,dx,dz,r){');
 once(' else if(P.dashS){const d=P.dashS;d.t-=dt;const st=d.spd*dt;moveEnt(P,d.dx*st,d.dz*st,.3);if(!d.back)P.face=Math.atan2(d.dx,d.dz);',
 ` else if(P.dashS){const d=P.dashS;
  const lane006=d.s.key==='s_kalkan'&&!NET.on&&!NET.cosm&&!d.back&&ashBasicEligible642(Z);
  const px006=P.x,pz006=P.z,st=d.spd*(lane006?Math.min(dt,Math.max(0,d.t)):dt);d.t-=dt;
  if(lane006){const q=ashChargeAdvance006(px006,pz006,d.dx*st,d.dz*st,.3,blocked);P.x=q.x;P.z=q.z;if(q.stop)d.t=0;}
  else moveEnt(P,d.dx*st,d.dz*st,.3);
  if(!d.back)P.face=Math.atan2(d.dx,d.dz);`);
 once('  else for(const e of Z.enemies){if(e.dead||d.hit.has(e))continue;if(dist(e.x,e.z,P.x,P.z)<d.w/2+e.r+.3){d.hit.add(e);dealHit(e,d.s,1,{fx:P.x-d.dx,fz:P.z-d.dz,kb:4});}}',
 `  else if(lane006){
   const see006=(a,b,c,f)=>ashChainSight005(Z,a,b,c,f),contacts=d.contacts006??=[];
   d.contacts006=contacts;contacts.length=0;
   for(const e of Z.enemies){
    if(e.dead||d.hit.has(e))continue;
    const radius=d.w/2+e.r+.3;
    if(e.x<Math.min(px006,P.x)-radius||e.x>Math.max(px006,P.x)+radius||e.z<Math.min(pz006,P.z)-radius||e.z>Math.max(pz006,P.z)+radius)continue;
    const at=ashChargeEntry006(px006,pz006,P.x,P.z,e.x,e.z,radius,see006);
    if(at!==null)contacts.push({e,at});
   }
   contacts.sort((a,b)=>a.at-b.at||a.e.x-b.e.x||a.e.z-b.e.z||(a.e.nid??0)-(b.e.nid??0));
   for(const {e} of contacts)if(!e.dead){d.hit.add(e);dealHit(e,d.s,1,{fx:P.x-d.dx,fz:P.z-d.dz,kb:4});}
  }else for(const e of Z.enemies){if(e.dead||d.hit.has(e))continue;if(dist(e.x,e.z,P.x,P.z)<d.w/2+e.r+.3){d.hit.add(e);dealHit(e,d.s,1,{fx:P.x-d.dx,fz:P.z-d.dz,kb:4});}}`);
 return s;
}
