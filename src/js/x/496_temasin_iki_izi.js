/* İki küçük temas imzası. Yalnız gerçek isabette, eldeki parçacık havuzunda.
   Hareket, hasar, uyarı, ses, rastgele sayı ve ganimet akışı değişmez. */
{
 const seen496=new WeakSet();
 const iron496=[1,.56,.19],edge496=[1,.86,.53],ice496=[.34,.69,1],glass496=[.78,.94,1];
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
     (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||seen496.has(s)||
     !Number.isFinite(e.x)||!Number.isFinite(e.z)||PA.alive>=PA.n*.62)return;
  const charge=P.cls==='sovalye'&&s.key==='s_kalkan'&&P.dashS?.s===s&&o?.kb===4;
  const lance=P.cls==='cadi'&&s.key==='c_buzmizrak'&&o?.cue262&&o.arrow281==='ice';
  if(!charge&&!lance)return;
  let dx=charge?P.dashS.dx:e.x-o.fx,dz=charge?P.dashS.dz:e.z-o.fz;
  let len=Math.hypot(dx,dz);
  if(!Number.isFinite(len)||len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  // Keep the burst close to the front of the model, off the ground. At most
  // seven points, no new draw call. Read at combat camera, not a bright floor ring.
  const r=Math.min(.42,Math.max(.12,(e.r||.44)*.55));
  const x=e.x-dx*r,z=e.z-dz*r;
  const y=Math.min(1.55,.75*(e.d?.sc||1));
  seen496.add(s);
  const n=LOW?4:charge?6:7;
  for(let i=0;i<n;i++){
   const u=2*i/(n-1)-1,a=Math.abs(u),sign=i%2?1:-1;
   if(charge){
    // Copper fan: weighted sideways and then down, as if scraped off the shield rim.
    PA.emit(x+dz*u*.16,y+.07*(1-a),z-dx*u*.16,
     dx*(.75+a*.66)+dz*u*3.7,.95+2.05*(1-a),dz*(.75+a*.66)-dx*u*3.7,
     .20+.09*(1-a),.072+.035*(1-a),i%3?iron496:edge496,9.5,1.6,-.32,.68);
   }else{
    // Ice peels past the target in two opposing, white-centred blue streaks.
    PA.emit(x+dz*sign*.09,y+u*.13,z-dx*sign*.09,
     dx*(2.05+1.12*(1-a))+dz*sign*(.50+a*1.6),.6+u*2.3,dz*(2.05+1.12*(1-a))-dx*sign*(.50+a*1.6),
     .22+.065*a,.090+.024*(1-a),i%3?ice496:glass496,2.6,1.3,-.45,.67);
   }
  }
 },-3,'temas496');
}
