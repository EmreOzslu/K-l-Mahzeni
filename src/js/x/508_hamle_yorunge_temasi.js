/* Kül Hamlesi ile Yörünge Küreleri'nin birbirinden farklı ilk isabetleri.
   Yeni mesh, zemin izi, ışık, ses, zamanlama veya rastgele sayı kullanmaz. */
{
 const seen508=new WeakSet();
 const ash=[.91,.72,.49],powder=[.67,.56,.44],violet=[.56,.40,1],white=[.86,.79,1];
 function landing508(x,y,z,dx,dz){
  // A wide, low, quickly sinking fork of opaque ash chips.
  for(let i=0,n=LOW?4:7;i<n;i++){
   const u=2*i/(n-1)-1,a=Math.abs(u),glint=i%3?powder:ash;
   PN.emit(x+dz*u*.13,y+.055*(1-a),z-dx*u*.13,
    dx*(1.0+.30*(1-a))+dz*u*3.35,1.8-.93*a,dz*(1.0+.30*(1-a))-dx*u*3.35,
    .19+.075*(1-a),.103+.058*(1-a),glint,8.9,2.1,-.3,.71);
  }
 }
 function orb508(x,y,z,dx,dz){
  // Paired charge nodes step up and then out at right angles to the orbit.
  for(let i=0,n=LOW?4:7;i<n;i++){
   const k=i/(n-1),a=k<.5?k*2:1,b=Math.max(0,2*k-1);
   PA.emit(x+dz*b*.33-dx*k*.075,y+a*.25,z-dx*b*.33-dz*k*.075,
    dx*.28+dz*b*1.4,.48+a*.31,dz*.28-dx*b*1.4,
    .16+.08*k,.10+.024*(1-k),i===0||i===n-1?white:violet,.19,2.3,-.5,.74);
  }
 }
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||seen508.has(s)||
     !Number.isFinite(e.x)||!Number.isFinite(e.z))return;
  const land=P.cls==='sovalye'&&s.key==='s_hamle'&&o?.landing272&&o.local272&&o.cue262&&o.kb===5;
  const orbit=P.cls==='cadi'&&s.key==='c_yorunge'&&o?.kb===1.5&&typeof o.noLuck==='boolean';
  if(!land&&!orbit)return;
  const pool=land?PN:PA;if(pool.alive>=pool.n*.58)return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(!Number.isFinite(len)||len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.40,Math.max(.13,(e.r||.45)*.55)),x=e.x-dx*r,z=e.z-dz*r;
  seen508.add(s);
  if(land)landing508(x,.36,z,dx,dz);else orb508(x,Math.min(1.52,.80*(e.d?.sc||1)),z,dx,dz);
 },-3,'temas508');
}
