'use strict';

/* Phase zero: pure arithmetic from the CURRENT core, after argument-mutating
   wrappers have supplied a snapshot. Not the live wrapper chain, an item
   stat builder, network settlement, DPS telemetry, or player resource store. */
const ELS=Object.freeze(['phys','fire','cold','light']);
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
const read=(a,k,otherwise=0)=>{
  const v=a?.[k]??otherwise;
  if(typeof v!=='number'||!Number.isFinite(v))throw TypeError('Non-finite combat field: '+k);
  return v;
};
const enabled=(a,k)=>read(a,k)>0;
function rawOut(stats,skill,target,critical){
  const ail=target.ail,mult=read(skill,'mult',1)||1;
  let more=1,raw=0,top='phys',best=0;
  if(enabled(ail,'shock'))more*=1.2;
  if(enabled(ail,'curse'))more*=1.25;
  if(enabled(ail,'vuln'))more*=1.2*(1+read(stats,'vsVuln')/100);
  if(enabled(ail,'stunned'))more*=1.3*(1+read(stats,'vsStun')/100);
  if(enabled(ail,'frozen'))more*=1+read(stats,'vsFrozen')/100;
  if(enabled(ail,'ign'))more*=1+read(stats,'vsIgnited')/100;
  const byElement={phys:0,fire:0,cold:0,light:0};
  for(const el of ELS){
    const v0=read(skill.pk,el)*mult;
    if(!v0)continue;
    let v=v0*(1-clamp(read(target.res,el),-100,90)/100)*more;
    if(critical)v*=read(stats,'critM',1);
    raw+=v;byElement[el]=v;
    if(v>best){best=v;top=el;}
  }
  if(!Number.isFinite(raw)||Math.abs(raw)>Number.MAX_SAFE_INTEGER/16)throw RangeError('Raw hit outside safe range');
  return {raw,byElement,top};
}
function rounded(raw,jitter){return Math.max(1,Math.round(raw*jitter));}
function coin(v){
  if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>1)throw RangeError('Roll must be in [0,1]');
  return v;
}
function meanRounded(raw){
  const a=raw*.93,b=raw*1.07,lo=Math.min(a,b),hi=Math.max(a,b);
  const l=Math.max(1,Math.round(lo)),r=Math.max(1,Math.round(hi));
  if(l===r)return l;
  const integral=(l+.5-lo)*l+(r-l-1)*(l+r)*.5+(hi-r+.5)*r;
  return integral/(hi-lo);
}
function previewDamage(stats,skill,target,rolls){
  if(target.blocked||enabled(target,'shieldT')||target.dead)return {blocked:true,hit:0,expectedHit:0,min:0,max:0,dps:null};
  const p=stats.forceCrit?1:clamp(read(skill,'crit')/100,0,1);
  const normal=rawOut(stats,skill,target,false),critical=rawOut(stats,skill,target,true);
  const expectedHit=(1-p)*meanRounded(normal.raw)+p*meanRounded(critical.raw);
  const damageRange=(raw)=>[rounded(raw,.93),rounded(raw,1.07)];
  const bounds=(p<1?damageRange(normal.raw):[]).concat(p>0?damageRange(critical.raw):[]);
  const rate=read(skill,'hitsPerSecond');
  const result={blocked:false,critChance:p,expectedHit,min:Math.min(...bounds),max:Math.max(...bounds),dps:rate>0?rate*expectedHit:null};
  if(rolls!=null){
    const crit=coin(rolls.crit)<p||!!stats.forceCrit,noise=.93+coin(rolls.jitter)*(1.07-.93);
    const hit=crit?critical:normal;
    Object.assign(result,{crit,hit:rounded(hit.raw,noise),byElement:hit.byElement,top:hit.top});
  }
  return result;
}
function incomingAmount(stats,threat,x){
  const el=threat.element,dmg=read(threat,'rawDamage');
  if(!ELS.includes(el)||dmg<0)throw RangeError('Invalid threat');
  let a=dmg*(.9+coin(x)*(1.1-.9));
  if(stats.shocked)a*=1.15;
  if(el==='phys'){
    const fireAdd=read(threat,'fireAdd');
    if(fireAdd)a+=dmg*fireAdd*(1-read(stats.res,'fire')/100);
    const es=read(stats,'es'),maxEs=read(stats,'maxEs'),kemik=read(stats,'kemik');
    const armor=read(stats,'armor')*(kemik&&es>=maxEs-1&&maxEs>0?1+kemik/100:1);
    const red=Math.min(.85,armor/(armor+7*a+30));
    a*=(1-red)*(1-read(stats,'physRed'));
  }else a*=1-read(stats.res,el)/100;
  if(!Number.isFinite(a))throw RangeError('Incoming hit outside safe range');
  return Math.max(1,a);
}
function previewEhp(stats,threat,rolls){
  const hp=Math.max(0,read(stats,'hp')),es=Math.max(0,read(stats,'es')),shield=Math.max(0,read(stats,'shield'));
  const raw=read(threat,'rawDamage'),eva=read(stats,'eva'),alvl=read(threat,'level',1);
  const canEvade=threat.kind==='attack'||threat.kind==='proj';
  const evade=canEvade?clamp(eva/(eva+90+22*alvl+4*(read(stats,'lvl',1)||1)),0,.7):0;
  const total=hp+es+shield;
  if(stats.invulnerable||stats.protected||stats.dead)return {effectiveHp:null,expectedLoss:0,pool:total,evade,blocked:true};
  let sum=0;
  /* Bounded deterministic midpoint quadrature for the armour curve; not
     encounter time-to-die (it excludes cooldowns, heals and shield expiry). */
  for(let i=0;i<64;i++)sum+=incomingAmount(stats,threat,(i+.5)/64);
  const mean=(sum/64)*(1-evade);
  const result={effectiveHp:raw>0?total*raw/mean:null,expectedLoss:mean,pool:total,evade,blocked:false};
  if(rolls!=null){
    const evaded=canEvade&&coin(rolls.evade)<evade;
    const loss=evaded?0:incomingAmount(stats,threat,rolls.jitter);
    const fromShield=Math.min(shield,loss),fromEs=Math.min(es,loss-fromShield);
    Object.assign(result,{loss,evaded,fromShield,fromEs,fromHp:loss-fromShield-fromEs});
  }
  return result;
}
module.exports=Object.freeze({previewDamage,previewEhp});
