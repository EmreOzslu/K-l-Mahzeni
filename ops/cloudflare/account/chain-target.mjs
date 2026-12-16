export function ashChainValid005(e,hit){
 return !!(e&&!e.dead&&!e.gone&&!e.hidden&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null&&e.rig?.root?.visible!==false&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&!hit.has(e));
}
export function ashChainTie005(a,b){
 return !b||a.x<b.x||a.x===b.x&&(a.z<b.z||a.z===b.z&&(
  (a.t||'')<(b.t||'')||(a.t||'')===(b.t||'')&&(a.nid??Infinity)<(b.nid??Infinity)));
}
export function ashChainSight005(zone,ax,az,bx,bz){
 if(!zone?.grid||!Number.isFinite(ax)||!Number.isFinite(az)||!Number.isFinite(bx)||!Number.isFinite(bz))return false;
 let gx=Math.floor(ax),gz=Math.floor(az);
 const endX=Math.floor(bx),endZ=Math.floor(bz),dx=bx-ax,dz=bz-az;
 const sx=Math.sign(dx),sz=Math.sign(dz),udx=dx?Math.abs(1/dx):Infinity,udz=dz?Math.abs(1/dz):Infinity;
 let nx=dx?(dx>0?gx+1-ax:ax-gx)*udx:Infinity;
 let nz=dz?(dz>0?gz+1-az:az-gz)*udz:Infinity;
 const wall=(x,z)=>x<0||z<0||x>=zone.W||z>=zone.H||zone.grid[z*zone.W+x]===1;
 if(wall(gx,gz)||wall(endX,endZ))return false;
 for(let n=Math.abs(endX-gx)+Math.abs(endZ-gz)+1;n-->0;){
  if(gx===endX&&gz===endZ)return true;
  if(gx===endX)nx=Infinity;
  if(gz===endZ)nz=Infinity;
  if(nx===nz){if(wall(gx+sx,gz)||wall(gx,gz+sz))return false;gx+=sx;gz+=sz;nx+=udx;nz+=udz;}
  else if(nx<nz){gx+=sx;nx+=udx;}
  else{gz+=sz;nz+=udz;}
  if(wall(gx,gz))return false;
 }
 return false;
}
export function ashChainNext005(list,x,z,range,hit,see){
 let best=null,limit=range*range,bd=limit;
 for(const e of list){
  if(!ashChainValid005(e,hit))continue;
  const dx=e.x-x,dz=e.z-z,n=dx*dx+dz*dz;
  if(n>=limit||n>bd+1e-9||Math.abs(n-bd)<=1e-9&&!ashChainTie005(e,best)||!see(x,z,e.x,e.z))continue;
  best=e;bd=n;
 }
 return best;
}
export function patchChainTarget005(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P005 chain anchor '+a.slice(0,130));s=s.slice(0,i)+b+s.slice(i+a.length);}
 const k='function chainFrom(x,z,y,s,hit,proc,first){let cur=first||null;';
 once(k,[ashChainValid005,ashChainTie005,ashChainSight005,ashChainNext005].join('\n')+`
 function chainFrom(x,z,y,s,hit,proc,first){
 const clean005=s.key==='c_zincir'&&!s.call&&!s.cosm&&!proc&&P?.cls==='cadi'&&!NET.on&&!NET.cosm&&ashBasicEligible642(Z);
 const see005=clean005?(a,b,c,d)=>ashChainSight005(Z,a,b,c,d):null;
 let cur=first||null;
 if(clean005&&cur&&(!ashChainValid005(cur,hit)||!see005(x,z,cur.x,cur.z)))return;
 if(clean005&&!cur)cur=ashChainNext005(Z.enemies,x,z,6,hit,see005);
 `);
 once('if(!cur){let bd=6;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,x,z);if(d<bd){bd=d;cur=e;}}}if(!cur)return;',
 'if(!cur&&!clean005){let bd=6;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,x,z);if(d<bd){bd=d;cur=e;}}}if(!cur)return;');
 once('  let nx=null,bd=5.5;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,cur.x,cur.z);if(d<bd){bd=d;nx=e;}}cur=nx;}',
 `  if(clean005){cur=n>0?ashChainNext005(Z.enemies,cur.x,cur.z,5.5,hit,see005):null;continue;}
  let nx=null,bd=5.5;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,cur.x,cur.z);if(d<bd){bd=d;nx=e;}}cur=nx;}`);
 return s;
}
