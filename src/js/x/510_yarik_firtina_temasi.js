/* İlk hedefe bağlı kısa isabet imzaları; yeni geometri, ses veya RNG yok. */
{
 const seen510=new WeakSet();
 const brass=[1,.69,.29],coal=[.94,.34,.13],ice=[.49,.76,1],core=[.84,.94,1];
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||!o||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||seen510.has(s)||
     !Number.isFinite(e.x)||!Number.isFinite(e.z)||!Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
  const fire=P.cls==='sovalye'&&s.key==='s_alev'&&o.cue262===true&&o.kb===3&&typeof o.noLuck==='boolean'&&o.arrow281==null;
  const bolt=P.cls==='cadi'&&s.key==='c_yildirim'&&o.kb===1&&typeof o.noLuck==='boolean'&&o.arrow281==null;
  if((!fire&&!bolt)||PA.alive>=PA.n*.55)return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.42,Math.max(.12,(e.r||.45)*.50)),h=Math.min(1.2,.66*(e.d?.sc||1));
  const x=e.x-dx*r,z=e.z-dz*r;
  seen510.add(s);
  for(let i=0,n=LOW?3:6;i<n;i++){
   const u=i/(n-1),v=2*u-1,k=1-Math.abs(v);
   if(fire){
    // Pull a short diagonal cut across the target, separate from the broad flame cone.
    PA.emit(x+dz*v*.31,h+v*.16,z-dx*v*.31,dx*.45+dz*v*2.1,.65+k*.4,dz*.45-dx*v*2.1,.14+k*.07,.095+k*.04,i%3?coal:brass,2.6,2.4,-.5,.76);
   }else{
    // Brief cyan crown across the upper silhouette, not another ground flash.
    const side=(i%2?1:-1)*(.07+u*.15);
    PA.emit(e.x+dz*side,h+.29+u*.38,e.z-dx*side,dz*side*4,1.5-u*.35,-dx*side*4,.12+.06*u,.085+.026*k,i%3?ice:core,.4,2.7,-.5,.74);
   }
  }
 },-3,'temas510');
}
