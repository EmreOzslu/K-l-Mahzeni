/* İlk temas: Ezici Darbe'de kırılan demir, Ateş Topu'nda köz çatlağı. */
{
 const seen517=new WeakSet(), iron=[.69,.51,.37],edge=[.95,.81,.59],coal=[.99,.34,.11],gold=[1,.79,.38];
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||!e||!s||!o||o.cue262!==true||MODE!=='play'||!P||P.dead||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     !FX13.on||SET.nf12||KOR182.reduce.matches||seen517.has(s))return;
  const crush=P.cls==='sovalye'&&s.key==='s_ezici'&&o.kb===5&&o.local272===true&&typeof o.noLuck==='boolean';
  const ember=P.cls==='cadi'&&s.key==='c_atestopu'&&o.kb===3&&o.arrow281==='fireball'&&o.noLuck===false;
  if(!crush&&!ember)return;
  if(!Number.isFinite(e.x)||!Number.isFinite(e.z)||!Number.isFinite(o.fx)||!Number.isFinite(o.fz))return;
  // Treat the first contact as spent even under pressure; never move its accent to a later pierced target.
  seen517.add(s);
  const pool=crush?PN:PA,n=LOW?3:5;
  if(pool.alive+n>Math.floor(pool.n*.55))return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.34,Math.max(.12,(e.r||.45)*.42)),h=Math.min(1.05,.73*(e.d?.sc||1));
  const x=e.x-dx*r,z=e.z-dz*r;
  for(let i=0;i<n;i++){
   const v=2*i/(n-1)-1,a=Math.abs(v);
   if(crush){
    // Two broad falling shoulders and a tighter bright center: impact weight, not a floor ring.
    PN.emit(x+dz*v*.29+dx*(.16-.15*a),h+.31*a,z-dx*v*.29+dz*(.16-.15*a),dx*(.92-.2*a)+dz*v*1.65,-.68-.55*a,dz*(.92-.2*a)-dx*v*1.65,.21+.06*a,.15+.04*a,a<.5?edge:iron,2.1,2.4,-.36,.75);
   }else{
    // An upward, target-local split of warm embers, separate from the larger ground explosion.
    PA.emit(x+dz*v*.19,h+.24-a*.12,z-dx*v*.19,dx*(.18+.14*a)+dz*v*1.18,1.48-.55*a,dz*(.18+.14*a)-dx*v*1.18,.13+.06*a,.087+.024*(1-a),a<.5?gold:coal,0,2,-.46,.76);
   }
  }
 },-3,'temas517');
}
