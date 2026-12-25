export function patchWitchWeapon6(s){
 function once(a,b){if(s.split(a).length!==2)throw Error('weapon6 anchor '+a.slice(0,100));s=s.replace(a,b);}
 once(" const key='c_kivilcim',range2=4.1*4.1;"," const key='c_kivilcim',range2=4.1*4.1,weaponMode=new WeakMap();");
 const scope=" const foe=e=>e&&!e.gone&&!e.hidden&&!e.ally&&!e.dummy&&!e.dummy10&&e.pvp==null;";
 once(scope,` const weaponScope=()=>MODE==='play'&&P?.cls==='cadi'&&!P.dead&&P.lvl<20&&!GOD.dv&&!NET.on&&!NET.cosm&&!NET.tg&&
  Z===DZ&&Z?.kind==='dungeon'&&Z.act===0&&Z.floor>=1&&Z.floor<=5&&!Z.boss&&!Z.mid&&!Z.lordArena&&!Z.prolog10&&realFloor(Z);
`+scope);
 const launch=`  const token=ready.get(o.s);if(!token)return;ready.delete(o.s);
  // An item's existing explosions or bouncing bolt remain the only secondary mechanic.
  if(!o.expl&&!(o.bounce>0)){shots.set(o,{...token,x:o.x,z0:o.z});cueLaunch(token.slot);}`;
 once(launch,`  const charged=ready.get(o.s);
  if(charged)ready.delete(o.s);
  const w=P?.eq?.weapon,s=o.s,base=w?.base;
  const selected=w?.kind==='gear'&&!w.unid&&w.cls==='cadi'&&baseOf(base)?.m==='staff'&&
   (!w.m||w.m==='staff')&&s?.key===key&&s.wt498==='staff'&&s.wk498===0&&!s.call&&!s.cosm&&
   s.proj===1&&o.pierce===1&&!o.expl&&!(o.bounce>0)&&!ST.explAll&&weaponScope();
  // Keep the native fully charged bolt's current single chain rule, never stack staff effects.
  const full=selected&&AIM311.staffShotStage(key)>=1;
  if(selected&&!charged&&!full){
   if(base==='Kül Asası')weaponMode.set(o,'line');
   if(base==='Fırtına Asası'){
    o.pierce=0;weaponMode.set(o,'link');
    shots.set(o,{p:P,z:Z,w,x:o.x,z0:o.z,staff:true});
   }
  }
  // An item's existing explosions or bouncing bolt remain the only secondary mechanic.
  if(charged&&!o.expl&&!(o.bounce>0)){shots.set(o,{...charged,x:o.x,z0:o.z});cueLaunch(charged.slot);}`);
 once("  if(!(dmg>0)||!scope()||P!==token.p||Z!==token.z||",
      "  if(!(dmg>0)||!foe(first)||(token.staff?(!weaponScope()||P.eq.weapon!==token.w||first.boss||first.guard||first.lord):!scope())||P!==token.p||Z!==token.z||");
 once("     e.boss||e.guard||e.lord||e.rig?.root?.visible===false)continue;",
      "     e.boss||e.guard||e.lord||e.rig?.root?.visible===false||(token.staff&&(e.twinOf||e.rar>=2||e.d?.tr12==='mirror'||(ST.stunExplode&&e.ail?.stunned>0))))continue;");
 once("let crit=typeof ON==='undefined'?(chance(s.crit/100)||!!P.buff.olum):ON.critRoll(s);","let crit=!o.ashStaffEcho6&&(typeof ON==='undefined'?(chance(s.crit/100)||!!P.buff.olum):ON.critRoll(s));");
 once("if(P.buff.hirs&&chance(.25))dropGold(","if(!o.ashStaffEcho6&&P.buff.hirs&&chance(.25))dropGold(");
 once("  const n=dealHit(picked,echo,.42*(p.mult||1),{fx:first.x,fz:first.z,kb:.7,noLuck:true});",
      "  const n=dealHit(picked,echo,(token.staff?.58:.42)*(p.mult||1),{fx:first.x,fz:first.z,kb:.7,noLuck:true,ashStaffEcho6:!!token.staff});");
 once(" return {scope,arm,launch,impact};",` function shape(o){
  const mode=weaponMode.get(o);
  if(mode==='line')o.m.scale.set(.72,.72,2.25);
  if(mode==='link')o.m.scale.set(1.18,1.18,.82);
 }
 return {scope,arm,launch,impact,shape};`);
 once("if(o.big)o.m.scale.setScalar(1.4);o.m.position.set(o.x,o.y||1,o.z);","if(o.big)o.m.scale.setScalar(1.4);ashSparkChain.shape(o);o.m.position.set(o.x,o.y||1,o.z);");
 return s;
}
