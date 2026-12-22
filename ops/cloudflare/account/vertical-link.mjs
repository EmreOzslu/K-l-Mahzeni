export function ashMapPoint024(x,y,r=81){
 const dx=x-100,dy=y-100;
 return x>=0&&x<=200&&y>=0&&y<=200&&dx*dx+dy*dy<=r*r;
}
export function patchVerticalLink024(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P024 vertical link anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("const mmc=$('#mm').getContext('2d');",ashMapPoint024.toString()+`
const linkHint024={z:null,p:null,to:null,x:0,y:0,until:0,pts:null};
function ashSealAt024(){
 return Z?.floor===4&&!NET.on?Z.waveSeal024:null;
}
function ashWithinRoom024(r,x,z){
 return x>=r.x+.45&&x<=r.x+r.w-.45&&z>=r.y+.45&&z<=r.y+r.h-.45;
}
function ashClampLeap024(){
 const r=ashSealAt024();if(!r)return;
 P.x=Math.min(r.x+r.w-.45,Math.max(r.x+.45,P.x));
 P.z=Math.min(r.y+r.h-.45,Math.max(r.y+.45,P.z));
}
function ashFloorFour024(){
 return P&&!P.dead&&Z?.floor===4&&realFloor(Z)&&!Z.boss&&!NET.on&&ashBasicEligible642(Z);
}
function ashCanLand024(x,z){
 // The authored blink can still skip a rock when both positions are on
 // the same open route. It cannot cross a fully closed progression barrier.
 const r=ashSealAt024();if(r&&!ashWithinRoom024(r,x,z))return false;
 return !ashFloorFour024()||walkLine(P.x,P.z,x,z)||ashRouteBypass022(Z.grid,Z.W,Z.H,{x:P.x,z:P.z},{x,z},null);
}
function ashFourLink024(ctx,ox,oy,s){
 if(!ashFloorFour024())return;
 const z=Z,camp=z.safe268,exit=navGoal11(z);
 if(exit&&Number.isFinite(exit.x)&&Number.isFinite(exit.z)){
  const ex=ox+exit.x*s-100,ey=oy+exit.z*s-100,d=Math.hypot(ex,ey);
  if(d>=84){ctx.save();markCanvas16(ctx,exit.marker||'down',100+ex/d*73,100+ey/d*73,11,'#3fe0cc');ctx.restore();}
 }
 if(!camp||!Number.isFinite(camp.x)||!Number.isFinite(camp.y))return;
 const x=camp.x,y=camp.y,i=Math.floor(y)*z.W+Math.floor(x),px=ox+x*s,py=oy+y*s;
 if(!z.seen[i]||z.grid[i]!==0||!ashMapPoint024(px,py))return;
 if(exit&&(exit.x-x)**2+(exit.z-y)**2<4)return;
 const a=linkHint024,cx=Math.floor(P.x),cy=Math.floor(P.z),now=performance.now();
 if(a.z!==z||a.p!==P||a.to!==camp||now>=a.until){
  // Limit navigation proof to a nearby discovered connector, not a path
  // carved through unrevealed terrain or a new marker outside the map.
  const d=(x-P.x)**2+(y-P.z)**2;
  a.z=z;a.p=P;a.to=camp;a.x=cx;a.y=cy;a.until=now+600;
  a.pts=d<=225?astar(P.x,P.z,x,y):null;
 }
 ctx.save();
 ctx.strokeStyle='#ecc87d';ctx.fillStyle='#241811';ctx.lineWidth=1.4;
 if(a.pts?.length&&a.pts.length<=12&&a.x===cx&&a.y===cy){
  ctx.beginPath();ctx.moveTo(100,100);
  for(const u of a.pts){
   const k=Math.floor(u.z)*z.W+Math.floor(u.x),sx=ox+u.x*s,sy=oy+u.z*s;
   if(!z.seen[k]||z.grid[k]!==0||!ashMapPoint024(sx,sy))break;
   ctx.lineTo(sx,sy);
  }
  ctx.globalAlpha=.62;ctx.stroke();ctx.globalAlpha=1;
 }
 // Fire-shaped refuge pin; the existing exit marker remains the arrow.
 ctx.beginPath();ctx.moveTo(px,py-6);ctx.lineTo(px+4,py+1);ctx.lineTo(px+2,py+5);
 ctx.lineTo(px-2,py+5);ctx.lineTo(px-4,py+1);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.restore();
}
const mmc=$('#mm').getContext('2d');`);
 once("function moveEnt(o,dx,dz,r){const n=", "function moveEnt(o,dx,dz,r){const seal024=o===P?ashSealAt024():null;if(seal024&&ashWithinRoom024(seal024,o.x,o.z)){dx=Math.min(seal024.x+seal024.w-.45,Math.max(seal024.x+.45,o.x+dx))-o.x;dz=Math.min(seal024.y+seal024.h-.45,Math.max(seal024.y+.45,o.z+dz))-o.z;}const n=");
 once("P.x=lerp(l.x0,l.x1,k);P.z=lerp(l.z0,l.z1,k);P.rig.root.position.y=", "P.x=lerp(l.x0,l.x1,k);P.z=lerp(l.z0,l.z1,k);ashClampLeap024();P.rig.root.position.y=");
 once("function setSeal(o,on,risk){if(!Z)return;if(S.seal", "function setSeal(o,on,risk){if(!Z)return;if(Z.floor===4)Z.waveSeal024=null;if(S.seal");
 once("S.seal={o,g,t:0,inside:inR(o.r,P.x,P.z,.2)};sfx", "S.seal={o,g,t:0,inside:inR(o.r,P.x,P.z,.2)};if(Z.floor===4&&S.seal.inside)Z.waveSeal024=o.r;sfx");
 once("ON.add('floor',()=>{const z=Z;S.wv=null;S.seal=null;S.dark=0;", "ON.add('floor',()=>{const z=Z;if(z?.floor===4)z.waveSeal024=null;S.wv=null;S.seal=null;S.dark=0;");
 once(" try{mmParty(ox,oy,s);}catch(e){}try{mmX(ox,oy,s);}catch(e){}",
      " try{mmParty(ox,oy,s);}catch(e){}try{mmX(ox,oy,s);}catch(e){}try{ashFourLink024(mmc,ox,oy,s);}catch(e){}");
 once("if(blocked(x1,z1,.3)){x1=x0;z1=z0;}P.leap=", "if(blocked(x1,z1,.3)||!ashCanLand024(x1,z1)){x1=x0;z1=z0;}P.leap=");
 once("if(blocked(x,z,.3))return;\n   const x0=P.x,z0=P.z;\n   sparks(x0,1,z0,C_ICE,20,4,.5,.12,0);","if(blocked(x,z,.3)||!ashCanLand024(x,z))return;\n   const x0=P.x,z0=P.z;\n   sparks(x0,1,z0,C_ICE,20,4,.5,.12,0);");
 once("if(blocked(x,z,.3))return;\n   const x0=P.x,z0=P.z;sparks(x0,1,z0,C_ICE,qn(12)", "if(blocked(x,z,.3)||!ashCanLand024(x,z))return;\n   const x0=P.x,z0=P.z;sparks(x0,1,z0,C_ICE,qn(12)");
 return s;
}
