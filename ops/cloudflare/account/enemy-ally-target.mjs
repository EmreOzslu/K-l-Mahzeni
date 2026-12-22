export function patchAllyTarget1410(source){
 const anchor="function pickTarget(e,d){let t=P,td=d;for(const a of Z.allies){if(a.kind==='trap')continue;const ad=dist(a.x,a.z,e.x,e.z);if(ad<td-1.2&&ad<6){t=a;td=ad;}}return[t,td];}";
 const after=`function pickTarget(e,d){
 if(!Z.allies.length)return[P,d];
 let t=P,td=d,range=Math.min(6,td-1.2);
 if(range<=0)return[t,td];
 const x=e.x,z=e.z;
 for(const a of Z.allies){
  if(a.kind==='trap')continue;
  // A single axis beyond both legacy acceptance radii proves this ally cannot win.
  if(Math.abs(a.x-x)>range||Math.abs(a.z-z)>range)continue;
  const ad=dist(a.x,a.z,x,z);
  if(ad<td-1.2&&ad<6){t=a;td=ad;range=Math.min(6,td-1.2);if(range<=0)break;}
 }
 return[t,td];
}`;
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
  source.split(anchor).length!==2)throw Error('Native allied target anchor changed or already patched');
 return source.replace(anchor,()=>after);
}
