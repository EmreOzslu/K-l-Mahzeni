/* Kılıcın çapraz sıçraması, Ejder Nefesi'nin yükselen közü.
   Yalnız ilk gerçek temas; ışık halkası, yeni çizim çağrısı ve oyun RNG'si yok. */
{
 const shown502=new WeakSet();
 const iron=[.94,.82,.68],blade=[1,.57,.21],coal=[.97,.19,.048],heart=[1,.66,.22];
 function crossed502(x,y,z,dx,dz){
  // Two offset rungs form the spinning blade's metallic X, not a radial pop.
  for(let i=0,n=LOW?4:8;i<n;i++){
   const a=i&1?1:-1,j=(i>>1)&1?1:-1,v=i<4?1.0:.54,side=.12*v*a;
   PA.emit(x+dz*side,y+.12*v*j*a,z-dx*side,
    dx*.64+dz*(a*v*3.9),j*a*v*2.75+.5,dz*.64-dx*(a*v*3.9),
    .245+.03*v,.081+.034*v,i<4?blade:iron,1.9,1.65,-.4,.71);
  }
 }
 function crown502(x,y,z,dx,dz){
  // A compact centre and two upward offshoots leave the attack direction clear.
  for(let i=0,n=LOW?4:7;i<n;i++){
   const u=2*i/(n-1)-1,a=Math.abs(u),side=u*.17;
   PA.emit(x+dz*side,y+.15*(1-a),z-dx*side,
    dx*(1.25+.82*a)+dz*u*1.9,2.35+2.52*(1-a),dz*(1.25+.82*a)-dx*u*1.9,
    .265+.09*(1-a),.103+.054*(1-a),a<.55?heart:coal,7.2,1.7,-.48,.63);
  }
 }
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0)||MODE!=='play'||!P||P.dead||!e||!s||e.dummy10||e.pvp!=null||s.cosm||s.call||NET.cosm||
    (Z?.kind!=='dungeon'&&Z?.kind!=='map')||!FX13.on||SET.nf12||KOR182.reduce.matches||shown502.has(s)||
    !Number.isFinite(e.x)||!Number.isFinite(e.z)||PA.alive>=PA.n*.60||!o?.cue262)return;
  const sword=P.cls==='sovalye'&&s.key==='s_kilic'&&o.arrow281==='sword'&&o.kb===3;
  const breath=P.cls==='cadi'&&s.key==='c_ejder'&&o.kb===3&&typeof o.noLuck==='boolean'&&o.arrow281==null;
  if(!sword&&!breath)return;
  let dx=e.x-o.fx,dz=e.z-o.fz,len=Math.hypot(dx,dz);
  if(!Number.isFinite(len)||len<.001){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);len=1;}
  dx/=len;dz/=len;
  const r=Math.min(.40,Math.max(.13,(e.r||.45)*.58));
  const x=e.x-dx*r,z=e.z-dz*r,y=Math.max(.50,Math.min(1.58,(sword?.875:.67)*(e.d?.sc||1)));
  shown502.add(s);
  if(sword)crossed502(x,y,z,dx,dz);else crown502(x,y,z,dx,dz);
 },-3,'temas502');
}
