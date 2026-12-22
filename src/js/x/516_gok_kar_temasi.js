/* Gök Gürültüsü / Kar Fırtınası: ilk canlı temasta kısa hedef imzası. */
{
 const seen516=new WeakSet();
 const hot=[1,.72,.39],white=[1,.94,.73],frost=[.46,.72,.81],snow=[.80,.90,.94];
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||!o||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||seen516.has(s)||
     typeof o.noLuck!=='boolean'||!Number.isFinite(e.x)||!Number.isFinite(e.z)||!Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
  const thunder=P.cls==='sovalye'&&s.key==='s_gok'&&o.kb===2&&o.cue262===true;
  const snowstorm=P.cls==='cadi'&&s.key==='c_kar'&&s.p?.vis==='ice'&&o.kb===1;
  if(!thunder&&!snowstorm)return;
  const pool=thunder?PA:PN;if(pool.alive>=pool.n*.55)return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.4,Math.max(.12,(e.r||.45)*.45)),h=Math.min(1.10,.69*(e.d?.sc||1)),x=e.x-dx*r,z=e.z-dz*r;
  seen516.add(s);
  for(let i=0,n=LOW?3:6;i<n;i++){
   const u=i/(n-1),v=u*2-1,a=Math.abs(v);
   if(thunder){
    // Brief outward fork centered on the target; no ground arc or added light.
    PA.emit(x+dz*v*.17+dx*a*.18,h+.23*a,z-dx*v*.17+dz*a*.18,dx*(.74+a*.65)+dz*v*1.6,1.38+a*.69,dz*(.74+a*.65)-dx*v*1.6,.12+.08*a,.105+.018*a,i%3?hot:white,3.1,2.8,-.4,.75);
   }else{
    // Fine matte ice shed off the target's flank, never below chest height.
    PN.emit(x+dz*v*.23,h+.18+.36*u,z-dx*v*.23,dz*(.75+u*.35)-dx*u*.3,-.42-.50*u,-dx*(.75+u*.35)-dz*u*.3,.19+.07*u,.108+.025*(1-a),i%3?frost:snow,1.5,3,-.3,.76);
   }
  }
 },-3,'temas516');
}
