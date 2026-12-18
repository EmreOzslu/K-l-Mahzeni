export function patchAncestralAnvil30(s){
 if(!s.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw Error('Ancestral anvil is for protected web beta');
 const entry='})();\n</script>',at=s.lastIndexOf(entry);
 if(at<0||!s.includes("const QC8={")||!s.includes("['anvil',7.5,7.2]"))throw Error('Ancestral forge anchors missing');
 return s.slice(0,at)+`
/* #30 · Garrod's inherited spare, separate from the working forge. Read only QC8. */
{
 const keep=new WeakMap();
 function state30(p){
  const q=p?.qc8?.smith;
  if(!q||q.s===0)return 'cracked';
  // Native first repair is the only smith-chain writer of this exact bonus.
  // In an older/ambiguous record we display an empty stand, never a "sold" caption.
  return Number.isInteger(q.s)&&q.s>=1&&q.s<=3&&q.perk?.armP===4?'repaired':'empty';
 }
 function makeAnvil30(z){
  const room=KB21.find(b=>b.id==='demir');if(!room||!z.group||!z.k21)return null;
  const at=[[4.82,9.42],[6.27,9.45],[4.46,7.35]].find(([x,d])=>
   ![-.42,0,.42].some(a=>[-.38,0,.38].some(b=>cellAt(z,Math.floor(x+a),Math.floor(d+b))!==0))&&
   !z.inter.some(i=>Math.hypot(i.x-x,i.z-d)<1.25));
  if(!at)return null;
  return seeded(0x5a1d30,()=>{
   const [x,d]=at,g=new THREE.Group();g.name='ash-ancestral-anvil30';
   g.position.set(x,0,d);g.rotation.y=-.27;g.userData.k21=1;
   const native=propMats(),metal=mkMat(0x706e67,{m:.54,r:.62}),rust=mkMat(0x473429,{m:.31,r:.84});
   const brace=mesh(RG.box,native.woodD,g,0,.22,0,.79,.43,.64);brace.rotation.y=.06;
   mesh(RG.box,native.metal,g,0,.42,0,.86,.064,.68);
   const forms=(a,b)=>{const path=new THREE.Shape();a.forEach(([p,q],i)=>i===0?path.moveTo(p,q):path.lineTo(p,q));path.closePath();
    const geo=new THREE.ExtrudeGeometry(path,{depth:b,steps:1,bevelEnabled:true,bevelSegments:1,bevelThickness:.023,bevelSize:.025,curveSegments:1});
    geo.translate(0,.465,-b*.5);return geo;};
   const whole=[[-.43,0],[.37,0],[.37,.07],[.22,.12],[.20,.27],[.51,.32],[.73,.44],
    [.62,.47],[-.52,.47],[-.53,.35],[-.24,.27],[-.20,.12],[-.43,.075]];
   const intact=new THREE.Mesh(forms(whole,.37),metal);g.add(intact);
   const broken=new THREE.Group();
   const part1=[[-.43,0],[.01,0],[.01,.27],[-.045,.35],[.035,.43],[-.008,.47],[-.52,.47],[-.53,.35],[-.24,.27],[-.20,.12],[-.43,.075]];
   const part2=[[.065,.01],[.37,0],[.37,.07],[.22,.12],[.20,.27],[.51,.32],[.73,.44],[.62,.47],[.069,.45],[.114,.40],[.036,.35],[.079,.27]];
   const l=new THREE.Mesh(forms(part1,.37),rust),r=new THREE.Mesh(forms(part2,.37),rust);r.rotation.z=-.045;
   broken.add(l,r);g.add(broken);z.group.add(g);
   return {g,intact,broken,state:null};
  });
 }
 XTICK.push(()=>{
  if(MODE!=='play'||!P||Z!==TOWN||!Z.k21)return;
  let a=keep.get(Z);if(a===undefined){a=makeAnvil30(Z);keep.set(Z,a);}
  if(!a)return;
  const next=state30(P);if(a.state===next)return;
  a.state=next;a.g.userData.ashState30=next;
  a.intact.visible=next==='repaired';a.broken.visible=next==='cracked';
 });
}
`+s.slice(at);
}
