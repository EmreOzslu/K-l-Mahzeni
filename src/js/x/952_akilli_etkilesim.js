/* 952 · Yakın bağlarda oyuncunun baktığı ulaşılabilir eşyayı seç.
   HUD, F, A / × ve 612 vurgusu aynı native nearestInter sonucunu kullanır.
   Kafes, çıkış, kilit, riskli sunak, görev ve diğer özel öncelikler korunur. */
const SEC952=(()=>{
 const enabled=!/[?&]d952=0(?:&|$)/.test(location.search);
 const safe=it=>!!it&&!it.used&&!it.hidden&&(!it.g||it.g.visible!==false)&&typeof it.act==='function'&&!!it.label
   &&(/^(?:npc2?|chest|gchest)$/.test(it.kind||'')||it.kind==='npc3'&&/·\s*(?:konuş|talk)\s*$/i.test(it.label))
   &&!it.pactAltar13&&!it.cursed&&!it.locked&&!it.risk&&!it.well21;
 const d2=(x,z)=>x*x+z*z;
 function choose(native,z,p,clear){
  if(!native||!safe(native)||!z?.inter||!p||p.dead||!z.inter.includes(native))return native;
  const x=native.x-p.x,y=native.z-p.z,dd=Math.hypot(x,y);
  // Don't replace a clear, deliberate action or a native special out-of-range action.
  if(dd<.12||dd>=native.r)return native;
  const fx=Math.sin(p.face||0),fz=Math.cos(p.face||0),f0=(x*fx+y*fz)/dd;
  let best=null,score=-Infinity;
  for(const it of z.inter){
   if(it===native||!it||!Number.isFinite(it.r)||it.r<=0)continue;
   const dx=it.x-p.x,dz=it.z-p.z,lim=Math.min(it.r,dd+.48);
   if(Math.abs(dx)>=lim||Math.abs(dz)>=lim)continue;
   const q=d2(dx,dz);if(q>=lim*lim||q<.0144||!safe(it))continue;
   const d=Math.sqrt(q),f=(dx*fx+dz*fz)/d;
   // Clearly faced alternative only: never silently jump to a side/behind or distant target.
   if(f<.80||f-f0<.52)continue;
   const k=f-d*.24;if(k>score){score=k;best=it;}
  }
  if(!best)return native;
  // A target just ahead of a wall cannot steal a reachable native target.
  // Only the highest-scoring candidate needs a path check, keeping hot HUD queries bounded.
  if(!clear(p.x,p.z,best.x,best.z))return native;
  return best;
 }
 if(enabled){const previous=nearestInter;nearestInter=function(){
  const r=previous.apply(this,arguments);
  if(SET.akilli952===false||MODE!=='play'||PANEL||!P||!Z||Z===TOWN&&r===TOWN.back||typeof REH96!=='undefined'&&REH96.on||BOON_OPEN)return r;
  return choose(r,Z,P,(x,y,a,b)=>typeof walkLine==='function'?walkLine(x,y,a,b):losClear(x,y,a,b));
 };}
 return{choose,safe};
})();
