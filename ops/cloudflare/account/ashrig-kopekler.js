/* AshRig • Bestiyar köpekgil pati teması. Sadece mevcut görsel mafsallar; savaş verisi ve ölçek yazılmaz. */
{
 const before=animRig, ids=new Set(['wolf','v_wolf','hound','v_hound','gravedog','v_gravedog','shadowolf12','lavahound12']);
 let frameC=NaN,usedC=0;
 const clampC=(x,l,h)=>x<l?l:x>h?h:x, smoothC=x=>x*x*(3-2*x),tauC=Math.PI*2;
 function lockCanineC(r,s){
  const q=r.q12,e=r.e12;
  if(!q||q.pl!=='pati'||!ids.has(r.bestiary635)||!e||e.ally||e.dead||r.root.visible===false||r.off5||r.lodC5||r.lod99||
      (typeof LOW!=='undefined'&&LOW)||(typeof SET!=='undefined'&&(SET.ashCreatureRig===false||SET.nf12||SET.motion180===false))||
      !(s.spd>.35)||s.act||s.hurt>.001||q.lie||q.lw>.001||e.ail?.frozen>0||e.ail?.stunned>0)return;
  const legs=r.legs4,du=q.du,che=r.che12,pel=r.pel12;if(!(du>.30&&du<.75)||!che||!pel||legs?.length!==4)return;
  if(typeof P!=='undefined'&&P&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&((e.x-P.x)**2+(e.z-P.z)**2>110))return;
  if(frameC!==s.T){frameC=s.T;usedC=0;} // Aynı görsel karede en fazla 10 köpekgil.
  if(usedC>=10)return;usedC++;
  const phase=(r.ph||0)/tauC, intensity=smoothC(clampC((s.spd-.35)/.75,0,1));
  r.hips.updateWorldMatrix(true,false);che.updateWorldMatrix(false,false);pel.updateWorldMatrix(false,false);
  const ground=r.root.matrixWorld.elements[13], rootY=Math.abs(r.root.matrixWorld.elements[5]);
  for(let i=0;i<4;i++){
   const u=phase+q.off[i]-Math.floor(phase+q.off[i]);if(u>=du)continue;
   const l=legs[i],j=l.userData.j12,f=l.userData.ft12;if(!j||!f)continue;
   const p=(i<2?che:pel).matrixWorld.elements,mY=p[5];if(mY<.2)continue;
   const a=-j[1].position.y,b=-j[2].position.y,c=-f.position.y;
   if(!(a>0&&b>0&&c>0))continue;
   const x=j[0].rotation.x,y=j[1].rotation.x,h=j[2].rotation.x;
   const Y=-a*Math.cos(x)-b*Math.cos(x+y)-c*Math.cos(x+y+h);
   const Z=-a*Math.sin(x)-b*Math.sin(x+y)-c*Math.sin(x+y+h);
   const world=p[13]+p[1]*l.position.x+p[5]*(l.position.y+Y)+p[9]*(l.position.z+Z);
   const goal=ground+.022*rootY;
   let down=-(Y+clampC((goal-world)/mY,-.075,.075)),along=-Z;
   const reach=Math.sqrt(b*b+c*c+2*b*c*Math.cos(h)),bend=Math.atan2(c*Math.sin(h),b+c*Math.cos(h));
   const radius=Math.hypot(down,along),edge=clampC(radius,Math.abs(a-reach)+.0008,a+reach-.0008);
   if(!(radius>.001))continue;
   down*=edge/radius;along*=edge/radius;
   const flex=(y+bend<0?-1:1)*Math.acos(clampC((edge*edge-a*a-reach*reach)/(2*a*reach),-1,1));
   const ox=Math.atan2(along,down)-Math.atan2(reach*Math.sin(flex),a+reach*Math.cos(flex)),oy=flex-bend;
   const fade=smoothC(clampC(Math.min(u,du-u)/.075,0,1))*intensity;
   const dx=clampC(ox-x,-.3,.3)*fade,dy=clampC(oy-y,-.48,.48)*fade;
   j[0].rotation.x=x+dx;j[1].rotation.x=y+dy;f.rotation.x-=dx+dy;
  }
 }
 animRig=function(r,dt,s){const out=before.apply(this,arguments);if(dt>0&&s)lockCanineC(r,s);return out;};
}
