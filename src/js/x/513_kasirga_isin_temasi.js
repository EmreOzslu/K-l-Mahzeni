/* İlk canlı temas: dönerek sürtünen metal ve soğuk varışın kısa, ayrı izleri. */
{
 const seen513=new WeakSet();
 const steel=[.82,.81,.72],warm=[.99,.69,.37],ice=[.48,.79,.93],pale=[.86,.96,1];
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||!o||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||seen513.has(s)||
     !Number.isFinite(e.x)||!Number.isFinite(e.z)||!Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
  const spin=P.cls==='sovalye'&&s.key==='s_kasirga'&&P.whirl?.s===s&&o.kb===1.5;
  const blink=P.cls==='cadi'&&s.key==='c_isin'&&s.p?.blink&&o.kb===2&&o.fx===P.x&&o.fz===P.z;
  if((!spin&&!blink)||typeof o.noLuck!=='boolean'||PA.alive>=PA.n*.55)return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.39,Math.max(.12,(e.r||.45)*.48)),h=Math.min(1.15,.67*(e.d?.sc||1)),x=e.x-dx*r,z=e.z-dz*r;
  seen513.add(s);
  for(let i=0,n=LOW?3:5;i<n;i++){
   const u=i/(n-1);
   if(spin){
    // A short one-sided tangent, not another spin ring.
    PA.emit(x+dz*u*.34-dx*u*u*.10,h+.08*u,z-dx*u*.34-dz*u*u*.10,dz*(1.8+1.2*u),.55+.27*u,-dx*(1.8+1.2*u),.105+.075*u,.091+.026*u,i===0?warm:steel,3.1,2,-.4,.74);
   }else{
    // Icy shards rebound toward the caster from two different heights.
    const v=2*u-1;
    PA.emit(x+dz*v*.17,h+.26*Math.abs(v),z-dx*v*.17,-dx*(1.04+u*.45)+dz*v*.65,.57+u*.45,-dz*(1.04+u*.45)-dx*v*.65,.15+.04*u,.096+.024*u,i===0||i===n-1?pale:ice,1.5,2.7,-.4,.72);
   }
  }
 },-3,'temas513');
}
