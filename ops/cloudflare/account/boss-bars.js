// Retain the original tenth-percent rounding and ghost movement. Cache raw numeric values, not target identity.
const ashBossBarPct=[{},{},{}];
function ashBossBarValue(i,value){
 const m=ashBossBarPct[i];
 if(!m.ready||!Object.is(m.raw,value)){
  const fixed=value.toFixed(1);
  m.raw=value;m.label=fixed+'%';m.ready=true;
  if(i===0)m.rounded=parseFloat(fixed);
 }
 return m;
}
function ashBossBars(h,target,dt,style){
 const v=ashBossBarValue(0,Math.max(0,target.hp/target.max)*100);
 style('#bbH','width',v.label);
 h.bbg=Math.max(v.rounded,(h.bbg||100)-dt*18);
 if(h.bbt!==target){h.bbt=target;h.bbg=v.rounded;}
 style('#bbG','width',ashBossBarValue(1,h.bbg).label);
 style('#bbS','width',ashBossBarValue(2,Math.min(1,target.ail.stunB)*100).label);
}
