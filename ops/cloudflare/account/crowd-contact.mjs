export const crowdBefore="  if(d<14)for(const o of (SG6.on?sgNear6(e):L)){if(o===e||o.dead)continue;const ox=e.x-o.x,oz=e.z-o.z;if(Math.abs(ox)>1.5||Math.abs(oz)>1.5)continue;const od=Math.hypot(ox,oz),mn=e.r+o.r+.05;if(od<mn&&od>.001){const p=(mn-od)*.5;moveEnt(e,ox/od*p,oz/od*p,e.r);}}";
export const crowdAfter="  if(d<14)for(const o of (SG6.on?sgNear6(e):L)){\n   if(o===e||o.dead)continue;\n   const ox=e.x-o.x,oz=e.z-o.z,ax=Math.abs(ox),az=Math.abs(oz);\n   if(ax>1.5||az>1.5)continue;\n   const mn=e.r+o.r+.05,far=mn*1.125;\n   // Only reject points well outside contact; preserve hypot and the\n   // original mutation order for every boundary and actual push.\n   if(ax>far||az>far||(ax===0&&az===0))continue;\n   const od=Math.hypot(ox,oz);if(od<mn&&od>.001){const p=(mn-od)*.5;moveEnt(e,ox/od*p,oz/od*p,e.r);}\n  }";
export function patchCrowdContact(html){
 const i=html.indexOf(crowdBefore);
 if(i<0||html.indexOf(crowdBefore,i+crowdBefore.length)!==-1)throw new Error('Expected one crowd-contact calculation');
 return html.slice(0,i)+crowdAfter+html.slice(i+crowdBefore.length);
}
