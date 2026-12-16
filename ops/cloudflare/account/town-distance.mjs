export function patchTownDistance28(s){
 const proof="if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');";
 const probes=[
 ["function tlStep10(o,dt){const k=o.kind;",`// #28a: keep exact native hysteresis, scheduling and movement.
function ashTownFar28(dx,dz,limit){
 const bound=Math.max(dx,dz);
 if(bound>limit)return true;
 if(bound<=limit*.5)return false;
 return Math.hypot(dx,dz)>limit;
}
function ashTownPlayerDistance28(k,dx,dz){
 return k==='rat'||k==='dog'||Math.max(Math.abs(dx),Math.abs(dz))<1.4?Math.hypot(dx,dz):Infinity;
}
function tlStep10(o,dt){const k=o.kind;`],
 [" let spd=0;const dP=Math.hypot(P.x-o.x,P.z-o.z);",
  " let spd=0;const dP=ashTownPlayerDistance28(k,P.x-o.x,P.z-o.z);"],
 ["const d=Math.abs(o.x-P.x)+Math.abs(o.z-P.z)*.8;const de=Math.hypot(o.x-P.x,o.z-P.z),far=o.kind!=='raven'&&(o.far10?de>25:de>28);",
  "const dx=Math.abs(o.x-P.x),dz=Math.abs(o.z-P.z),d=dx+dz*.8,far=o.kind!=='raven'&&ashTownFar28(dx,dz,o.far10?25:28);"]
 ];
 if(!s.includes(proof)||s.includes('function ashTownFar28('))throw Error('Protected town distance scope changed');
 for(const [a,b] of probes){if(s.split(a).length!==2)throw Error('Town distance anchor changed: '+a.slice(0,80));s=s.replace(a,()=>b);}
 return s;
}
