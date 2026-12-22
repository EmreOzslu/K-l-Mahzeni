/* Beta-only first-floor Hask: a positional dodge earns .40s extra recovery. */
export function patchHaskFlank(s){
 const edit=(a,b)=>{
  if(s.split(a).length!==2)throw Error('Hask clean-dodge anchor mismatch');
  s=s.replace(a,()=>b);
 };
 edit('function haskOpen557(G,interrupted){','function haskOpen557(G,interrupted,cleanMove=false){');
 edit('H.mode=\'open\';H.left=interrupted ? .92 : HASK557[H.kind].open;H.countered=false;',
      'H.mode=\'open\';H.left=interrupted ? .92 : HASK557[H.kind].open+(cleanMove?.40:0);H.countered=false;');
 edit('if(!H.mark)H.mark=haskMarker557(e);\n H.mark.visible=true;',
      'if(!H.mark)H.mark=haskMarker557(e);\n H.mark.children[0].material.color.setHex(cleanMove?0xb8ead6:0xffe1a5);\n H.mark.visible=true;');
 const initial='H.mode=\'wind\';H.kind=kind;H.seen++;';
 edit(initial,`// Only phase II onward: remember a genuinely endangered starting spot.
 const dodgeOrigin=SET.haskFlank633!==false&&(G.ph>0||kind==='bell')&&
  teleHits(w,P.x,P.z)&&losClear(x,y,P.x,P.z)?[P.x,P.z]:null;
 `+initial);
 edit('haskOpen557(G,false);',`// Outside the real damage footprint, still in sight and inside the arena.
   // Standing on an iframe, already being safe, or being hit during the tell doesn't count.
   const cleanMove=!!dodgeOrigin&&P.lastHit>=D.wind*.85&&
    Math.hypot(P.x-dodgeOrigin[0],P.z-dodgeOrigin[1])>=.6&&
    Math.hypot(P.x-A.x,P.z-A.z)<A.r&&losClear(x,y,P.x,P.z)&&!teleHits(w,P.x,P.z,.4);
   haskOpen557(G,false,cleanMove);`);
 return s;
}
