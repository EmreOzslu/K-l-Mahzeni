export function patchHitLabelWrites1440(source){
 const a=source.indexOf('function updateDN(dt){');
 const b=source.indexOf('/* ---------- HUD ---------- */',a);
 if(a<0||b<0||source.split('function updateDN(dt){').length!==2||
    !source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw Error('Native hit-label scope changed');
 let s=source.slice(a,b);
 const edits=[
  ["quiet=DNmotion.matches||SET.nf12===true;","quiet=DNmotion.matches||SET.nf12===true,laneDy=tiny?27:34;"],
  ["   for(let j=-1;j<DNlanes.length/2;j++){","   const laneDx=Math.max(42,w*2+17);\n   for(let j=-1;j<DNlanes.length/2;j++){"],
  ["DNlanes[lane*2]*Math.max(42,w*2+17)","DNlanes[lane*2]*laneDx"],
  ["DNlanes[lane*2+1]*(tiny?27:34)","DNlanes[lane*2+1]*laneDy"],
  ['   n.el.style.visibility=n.visible?\'visible\':\'hidden\';\n   if(n.visible){n.el.style.transform=`translate(${n.sx|0}px,${n.sy|0}px) translate(-50%,-50%) scale(${sc})`;n.el.style.opacity=n.alpha;}',
   '   const st=n.el.style,vision=n.visible?\'visible\':\'hidden\';\n   if(st.visibility!==vision)st.visibility=vision;\n   if(n.visible){\n    const tf=`translate(${n.sx|0}px, ${n.sy|0}px) translate(-50%, -50%) scale(${sc})`;\n    if(st.transform!==tf)st.transform=tf;\n    if(st.opacity===\'\'||+st.opacity!==n.alpha)st.opacity=n.alpha;\n   }']
 ];
 for(const [old,next] of edits){
  if(s.split(old).length!==2)throw Error('Native hit-label anchor changed/already patched');
  s=s.replace(old,()=>next);
 }
 return source.slice(0,a)+s+source.slice(b);
}
