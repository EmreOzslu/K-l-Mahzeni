export const ASH_PLAYER_EDGE012=.3;
export const ASH_CONE_EDGE012=.1;
export function ashPlayerWarning012(o){
 // Player-center footprint includes native collision allowance. Player attacks
 // still use the actual radius of each enemy supplied to teleHits.
 const r=ASH_PLAYER_EDGE012;
 return {shape:o.shape,r:o.r+r,r2:Math.max(0,o.r2-r),arc:Math.min(Math.PI*2,o.arc+2*ASH_CONE_EDGE012),start:-r,len:o.len+r,w:o.w+2*r,sign264:o.warnKind264};
}
export function patchDangerFootprint012(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P012 footprint anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("const WARN_GROUND390={edge:.185,fill:.075};",`const ASH_PLAYER_EDGE012=${ASH_PLAYER_EDGE012},ASH_CONE_EDGE012=${ASH_CONE_EDGE012};\n`+ashPlayerWarning012.toString()+"\nconst WARN_GROUND390={edge:.185,fill:.075};");
 once("function teleHits(o,x,z,r){const dx=x-o.x,dz=z-o.z;r=r||.3;",
      "function teleHits(o,x,z,r){const dx=x-o.x,dz=z-o.z;r=r||ASH_PLAYER_EDGE012;");
 once("Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+.1;",
      "Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+ASH_CONE_EDGE012;");
 once("const limit={shape:o.shape,r:o.r+.3,r2:Math.max(0,o.r2-.3),arc:Math.min(tau,o.arc+.2),\n   start:-.3,len:o.len+.3,w:o.w+.6,sign264:o.warnKind264};",
      "const limit=ashPlayerWarning012(o);");
 // Keep the duration cue visible on all backgrounds without adding a second
 // translucent graphic. Render the thin outside edge after opaque ash decoration.
 once("w.edge.material.opacity=calm?WARN_GROUND390.edge:.165+.020*k;",
      "w.edge.material.opacity=WARN_GROUND390.edge;");
 return s;
}
