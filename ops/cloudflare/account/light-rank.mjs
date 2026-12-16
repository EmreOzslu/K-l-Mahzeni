export function patchLightRank33(source){
 const pairs=[
  ['const DL=[];let lightSort=0,lightCand=[],lightZone277=null;',
   'const DL=[],lightRankD33=[];let lightSort=0,lightCand=[],lightZone277=null;'],
  ['    const o=lightCand[i-1],dx=o.x-P.x,dz=o.z-P.z;\n    if(dx*dx+dz*dz<=d)break;',
   '    if(lightRankD33[i-1]<=d)break;'],
  ['   for(let j=Math.min(LP.length-1,lightCand.length);j>i;j--)lightCand[j]=lightCand[j-1];\n   lightCand[i]=l;',
   '   for(let j=Math.min(LP.length-1,lightCand.length);j>i;j--){lightCand[j]=lightCand[j-1];lightRankD33[j]=lightRankD33[j-1];}\n   lightCand[i]=l;lightRankD33[i]=d;']
 ];
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
    source.includes('lightRankD33')||!source.includes('function rankLights277(dt,T)'))
  throw Error('Native point-light structure changed');
 for(const [a,b] of pairs){
  if(source.split(a).length!==2)throw Error('Native point-light anchor changed');
  source=source.replace(a,()=>b);
 }
 return source;
}
