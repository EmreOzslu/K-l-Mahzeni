/* V7-33 · NPC dönüşü: konuşma/etkileşimde anlık yaw atamak yerine hedefe yumuşak dön (açı sarması angDiff ile ±π doğru). Kare başına tahsis yok. */
const FY144=[];
function npcFace144(rig,dx,dz){if(!rig||!rig.yaw)return;rig.fy144=Math.atan2(dx,dz);if(FY144.indexOf(rig)<0)FY144.push(rig);}
XTICK.push(dt=>{for(let i=FY144.length-1;i>=0;i--){const r=FY144[i],y=r.yaw;if(!y||!r.root||!r.root.parent){FY144.splice(i,1);continue;}const d=angDiff(r.fy144,y.rotation.y);y.rotation.y+=d*Math.min(1,dt*8);if(Math.abs(d)<.01){y.rotation.y=r.fy144;FY144.splice(i,1);}}});
