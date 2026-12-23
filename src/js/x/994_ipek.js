/* 994 · Idle HUD and effect hierarchy. Never write combat, telegraph or save state.
   The same module runs in the restricted demo. */
const IPEK994=(()=>{
 const body=document.body,off=/[?&]c994=0\b/.test(location.search);
 const edge={value:0},state={rest:false,full:false,danger:false,pressure:0,trimmed:0};
 let zone,owner,until=0,hp=0,mp=0,scan=0,enabled=false,high=false;
 const stationary=()=>KONFOR932.has('fixedHud')||SET.cbt67===false;
 function display(rest,full,danger){
  if(rest!==state.rest){body.classList.toggle('rest994',rest);state.rest=rest;}
  if(full!==state.full){body.classList.toggle('full994',full);state.full=full;}
  if(danger!==state.danger){body.classList.toggle('risk994',danger);state.danger=danger;}
 }
 function wake(){
  until=performance.now()+3400;
  if(state.rest)display(false,false,state.danger);
 }
 function clear(){
  display(false,false,false);edge.value=state.pressure=0;
  zone=owner=null;enabled=high=false;scan=0;
 }
 function tick(){
  if(MODE!=='play'||!P||P.dead||!Z||PANEL||BOON_OPEN||document.hidden||
    (typeof MAP114!=='undefined'&&MAP114.on)||(typeof SHIP176!=='undefined'&&SHIP176.active)){
   if(zone)clear();return;
  }
  const now=performance.now();
  if(zone!==Z||owner!==P){
   clear();zone=Z;owner=P;hp=P.hp;mp=P.mp;until=now+4200;
  }
  const hit=hp>P.hp||mp>P.mp;hp=P.hp;mp=P.mp;
  if(hit||P.act||P.whirl||P.leap||P.dashS||P.roll>0)wake();
  if(now<scan&&!hit&&!(state.rest&&Z.tele?.length))return;
  scan=now+100;
  let danger=false,near=0;
  if(Z.kind==='dungeon'){
   for(const o of Z.tele||[]){
    if(o.own!=='e'||o.cancelOnDeath&&o.src?.dead)continue;
    const dx=o.x-P.x,dz=o.z-P.z,reach=(o.len||o.r||0)+6;
    if(dx*dx+dz*dz<reach*reach||teleHits(o,P.x,P.z)){danger=true;break;}
   }
   if(!danger&&Z.hazards?.length)for(const h of Z.hazards){
    if(h.own!=='e')continue;
    const dx=h.x-P.x,dz=h.z-P.z;
    if(dx*dx+dz*dz<(h.r+2)**2){danger=true;break;}
   }
   for(const e of Z.enemies){
    if(e.dead||e.gone||e.ally||e.hidden||!e.aggro)continue;
    const dx=e.x-P.x,dz=e.z-P.z;
    if(dx*dx+dz*dz<121&&++near>=7)break;
   }
  }
  const combat=near||danger||body.classList.contains('cbt67')||body.classList.contains('savas950')||
    (typeof DVS770!=='undefined'&&DVS770.acik&&DVS770.dovuste());
  enabled=Z.kind==='dungeon'&&!KONFOR932.has('richFx');
  high=enabled&&(danger||near>=5||PA.alive>PA.n*.34);
  const pressure=enabled?(danger?1:high?.78:near>=3?.5:.18):0;
  state.pressure=pressure;edge.value=pressure;
  if(combat||P.hp<ST.maxHp*.999||stationary()||body.classList.contains('cin27')||
     body.classList.contains('km-landscape-blocked')||body.classList.contains('pan14'))until=now+2400;
  const rest=now>=until;
  display(rest,rest&&P.hp>=ST.maxHp&&P.mp>=ST.maxMp&&!KONFOR932.has('type')&&!KONFOR932.has('ink'),enabled&&danger);
 }
 // Only thin secondary sparks. Sampling still happens inside sparks, so the RNG
 // stream, skill shape, lightning path, projectile and enemy wind-up are untouched.
 const original=sparks,emit=PA.emit,mist=smoke;
 let inside=false,used=0,serial=0,stamp=-1;
 function burst(x,y,z,col,n){
  if(!enabled||zone!==Z||PANEL)return original.apply(this,arguments);
  if(stamp!==T){stamp=T;used=serial=0;}
  const prev=inside;inside=true;
  try{return original.apply(this,arguments)}finally{inside=prev}
 }
 function particle(x,y,z,vx,vy,vz,life,size,col,g,d,gr,alpha=1,marked){
  if(!inside)return emit.apply(this,arguments);
  const limit=high?(MOBILE?14:24):(MOBILE?36:60);
  if(++used>limit){
   if(++serial%(high?4:2)!==0){state.trimmed++;return;}
  }
  const k=used>limit?1:state.pressure;
  return emit.call(this,x,y,z,vx,vy,vz,life*(1-.34*k),size*(1-.18*k),col,g,d,gr,alpha*(1-.32*k),marked);
 }
 function haze(x,y,z,n,col,size,life,opacity=1){
  if(!enabled||zone!==Z||PANEL)return mist.apply(this,arguments);
  const k=state.pressure;
  return mist.call(this,x,y,z,n,col,size*(1-.13*k),life*(1-.32*k),opacity*(1-.63*k));
 }
 // Only secondary fireball tails and flare mist. The core, wall, frost outline,
 // hostile casts, lightning paths and their timing stay in the original renderer.
 function spellLayer(spell){
  const trail=spell.trail;
  spell.trail=function(p){
   const prev=p?.fire282,r=trail.apply(this,arguments);
   if(enabled&&zone===Z&&p?.own==='p'&&p.fire282&&p.fire282!==prev){
    const k=state.pressure,tail=p.fire282;
    tail.scale.x*=1-.32*k;tail.scale.y*=1-.21*k;
    const u=tail.material?.uniforms;
    if(u?.gain)u.gain.value*=1-.34*k;
   }
   return r;
  };
 }
 if(!off){
  if(typeof SPELL282!=='undefined'&&typeof SPELL282.trail==='function')spellLayer(SPELL282);
  body.classList.add('ipek994');
  sparks=burst;PA.emit=particle;smoke=haze;
  XTICK.push(tick);
  addEventListener('pagehide',clear);
  document.addEventListener('visibilitychange',clear);
  document.addEventListener('pointerdown',e=>{
   if(e.target.closest?.('#hud,#lootlog,#drwb10,#joyb,#reh96'))wake();
  },{capture:true,passive:true});
  document.addEventListener('focusin',wake);
  document.addEventListener('pointerover',e=>{
   if(e.pointerType==='mouse'&&e.target.closest?.('#plate,#mmw,#slots,#hgm,#oM,#oH,#xqt'))wake();
  },{passive:true});
  document.addEventListener('keydown',e=>{if(!e.repeat)wake()},true);
 }
 return {edge,state,wake,tick};
})();
