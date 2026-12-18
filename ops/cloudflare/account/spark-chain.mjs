/* Protected solo first-floor Witch: a fully charged native Spark Bolt can arc once.
 * No new input, wait, cost, cooldown, save, or networking rules. */
export function patchSparkChain(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Spark chain anchor mismatch');s=s.replace(a,()=>b);};
 const start="function spawnProj(o){netEmitFX('proj',o);";
 const runtime=`
const ashSparkChain=(()=>{
 const ready=new WeakMap(), shots=new WeakMap();
 const key='c_kivilcim',range2=4.1*4.1;
 let cue=null,badge=null,cueJob=0;
 const scope=()=>SET.sparkChain633!==false&&MODE==='play'&&P?.cls==='cadi'&&!P.dead&&
  !NET.on&&!NET.cosm&&Z?.floor===1&&!Z.boss&&!Z.prolog10&&realFloor(Z);
 const foe=e=>e&&!e.gone&&!e.hidden&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null;
 function arm(s,slot){
  if(s?.key!==key||s.call||s.cosm||!scope()||AIM311.staffShotStage(key)<1)return;
  ready.set(s,{p:P,z:Z,slot});
 }
 function cueLaunch(slot){
  // The staff already glows as it charges. This little fixed glyph confirms
  // the charged release even at low graphics quality or reduced motion.
  const b=document.getElementById('s'+slot);if(!b)return;
  if(cue&&cue!==b)cue.removeAttribute('data-spark-full');
  if(!badge){
   badge=document.createElement('span');badge.className='ashSparkFull633';badge.textContent='ϟ';badge.setAttribute('aria-hidden','true');
  }
  cue=b;b.setAttribute('data-spark-full','');if(badge.parentNode!==b)b.appendChild(badge);
  clearTimeout(cueJob);cueJob=setTimeout(()=>{b.removeAttribute('data-spark-full');if(cue===b){badge.remove();cue=null;}},430);
 }
 function launch(o){
  if(o.kind!=='bolt'||o.own!=='p')return;
  const token=ready.get(o.s);if(!token)return;ready.delete(o.s);
  // An item's existing explosions or bouncing bolt remain the only secondary mechanic.
  if(!o.expl&&!(o.bounce>0)){shots.set(o,{...token,x:o.x,z0:o.z});cueLaunch(token.slot);}
 }
 function impact(p,first,dmg){
  const token=shots.get(p);if(!token)return;
  shots.delete(p); // Even a blocked first contact consumes this projectile's opportunity.
  if(!(dmg>0)||!scope()||P!==token.p||Z!==token.z||!foe(first)||
    !losClear(token.x,token.z0,first.x,first.z))return;
  const s=p.s,light=s.pk?.light||0;if(!(light>0))return;
  let picked=null,best=range2;
  for(const e of Z.enemies){
   if(e===first||p.hit.has(e)||!foe(e)||e.dead||!(e.hp>0)||e.shieldT>0||
     e.boss||e.guard||e.lord||e.rig?.root?.visible===false)continue;
   const dx=e.x-first.x,dz=e.z-first.z,len=dx*dx+dz*dz;
   if(len>=best||len<.05||!losClear(first.x,first.z,e.x,e.z))continue;
   if(p.pierce>0&&Math.abs(dx*p.vz-dz*p.vx)<((e.r||.32)+p.r+.22)*Math.hypot(p.vx,p.vz))continue;
   picked=e;best=len;
  }
  if(!picked)return;
  const hp=picked.hp;
  const echo={...s,key:'',call:true,pk:{light},crit:0,shk:-1,ign:0,frz:0,stun:0,vuln:0,leech:0};
  const n=dealHit(picked,echo,.42*(p.mult||1),{fx:first.x,fz:first.z,kb:.7,noLuck:true});
  if(!(n>0)||picked.hp>=hp)return;
  sfx('zap');
  if(FX13.on&&!SET.nf12&&!KOR182.reduce.matches&&fxl.length<(LOW?24:42)){
   const a=Math.min(1.42,.86*(first.d?.sc||1)),b=Math.min(1.42,.86*(picked.d?.sc||1));
   boltFx([[first.x,a,first.z],[picked.x,b,picked.z]],0xb6d7ff,.15,false);
  }
 }
 return {scope,arm,launch,impact};
})();
`;
 edit(start,runtime+'\n'+"function spawnProj(o){ashSparkChain.launch(o);netEmitFX('proj',o);");
 const hit="dealHit(hitE,p.s,p.mult||1,{fx:p.x-p.vx,fz:p.z-p.vz,kb:3,cue262:true,arrow281:p.kind});";
 edit(hit,"const realDamage= "+hit+"ashSparkChain.impact(p,hitE,realDamage);");
 edit("startCd44();uCast(s);fire();comboCheck(sk,s,t);","startCd44();uCast(s);ashSparkChain.arm(s,idx);fire();comboCheck(sk,s,t);");
 edit("if(q.chargeAt==null||charge>=.96)q.chargeAt=now;",
      "if(q.chargeAt==null||charge>=(q.key==='c_kivilcim'&&ashSparkChain.scope()?1:.96))q.chargeAt=now;");
 edit('</head>',`<style id="ashSparkFull633">html body button > .ashSparkFull633{display:grid!important;position:absolute;place-items:center;z-index:3;inset:3px 4px auto auto;width:12px;height:12px;line-height:1;font-size:11px;font-family:system-ui,sans-serif;color:#e9faff;background:#173041;border:1px solid #83c8ff;border-radius:50%;pointer-events:none;box-shadow:0 0 5px #7ec3ff8c}</style></head>`);
 return s;
}
