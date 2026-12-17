export function ashGuardDirection013(face,dx,dz,opening,heavy){
 const l2=dx*dx+dz*dz;
 if(!(l2>.0001)||!Number.isFinite(face))return false;
 const dot=dx*Math.sin(face)+dz*Math.cos(face);
 return dot<=-.5*Math.sqrt(l2)||heavy&&opening;
}
export function patchEliteGuard013(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P013 guard anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("const ashGuardBreach=(()=>{",ashGuardDirection013.toString()+`
let ashShieldShell013=null;
function ashEliteScope013(e){
 return e.rar===2&&e.ashEliteShield===true&&e.shieldT>0&&e.aff?.includes('kalkan')&&
  !e.boss&&!e.guard&&!e.lord&&!e.bm?.pil&&!e.ltot&&!e.bshT&&!e.phT&&
  !e.dummy&&!e.dummy10&&!e.ally&&!e.hidden&&!e.gone&&e.pvp==null&&
  MODE==='play'&&P&&!P.dead&&(P.cls==='sovalye'||P.cls==='cadi')&&!NET.on&&!NET.cosm&&
  Z.floor<=5&&realFloor(Z)&&ashBasicEligible642(Z);
}
function ashEliteOpen013(e){
 return !!(e.act&&e.hitDone&&e.actT<e.actDur&&!e.onAct&&!(e.hitAt>1));
}
function ashShieldRule013(e,tr){
 if(!e||e.dead||PANEL||LOADCARD297.paused()||P?.cls!=='sovalye'||!ashEliteScope013(e))return '';
 return ashEliteOpen013(e)?(tr?'Açık · ağır beceri':'Open · heavy skill'):(tr?'Kalkan · arkaya geç':'Shield · flank');
}
function ashGuardImpact013(e,s,o){
 if(!ashEliteScope013(e)||!s||s.call||s.cosm||s.fin436||
    (s.key!=='s_yarma'&&s.key!=='c_kivilcim'&&s.key!=='s_ezici'&&s.key!=='c_atestopu')||
    (s.key==='c_kivilcim'&&o.arrow281!=='bolt')||(s.key==='c_atestopu'&&o.arrow281!=='fireball'))return false;
 const x=o.ashFromX013??o.fx,z=o.ashFromZ013??o.fz;
 if(!Number.isFinite(x)||!Number.isFinite(z)||!ashGuardDirection013(e.face,x-e.x,z-e.z,ashEliteOpen013(e),!ashBasicKey642(s.key)))return false;
 e.shieldT=0;e.ashEliteShield=false;if(e.shieldM)e.shieldM.visible=false;
 sfx('shatter');
 return true;
}
function ashShieldPose013(e){
 const m=e.shieldM;if(!m)return;
 if(ashEliteScope013(e)){
  // Reuse the native shield mesh: protect 240°, leave the rear 120° open.
  if(!ashShieldShell013)ashShieldShell013=new THREE.SphereGeometry(1,16,10,-Math.PI/6,Math.PI*4/3);
  if(m.geometry!==ashShieldShell013)m.geometry=ashShieldShell013;
  m.rotation.y=e.face||0;
  m.material.opacity=ashEliteOpen013(e)?.15:.25;
 }else if(m.geometry===ashShieldShell013){m.geometry=FXG.sph;m.rotation.y=0;m.material.opacity=.25;}
}
const ashGuardBreach=(()=>{`);
 once("if(e.shieldT>0&&e.ashEliteShield)ashGuardBreach(e,s,o);",
      "if(e.shieldT>0&&e.ashEliteShield&&!ashGuardBreach(e,s,o))ashGuardImpact013(e,s,o);");
 once("e.rig.root.add(e.shieldM);}e.shieldM.visible=true;","e.rig.root.add(e.shieldM);}ashShieldPose013(e);e.shieldM.visible=true;");
 once("arrow281:e===direct?p.kind:null});","arrow281:e===direct?p.kind:null,ashFromX013:e===direct?p.x-p.vx:undefined,ashFromZ013:e===direct?p.z-p.vz:undefined});");

 // Support both the existing context readout and the independent top target strip.
 const combined="shown009=it?.label?null:resistanceTarget009(),mark009=!!(shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10));";
 const separated="drawTargetReadout009(shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10)?shown009:null,!!tg);";
 if(s.includes(separated)){
  once(separated,"drawTargetReadout009(shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10||ashShieldRule013(shown009,SET.lang!=='en'))?shown009:null,!!tg);");
  once("res=ashResistanceCopy009(ashBasicRes642(Z,e,P.tier),SET.lang!=='en');","res=ashShieldRule013(e,SET.lang!=='en')||ashResistanceCopy009(ashBasicRes642(Z,e,P.tier),SET.lang!=='en');");
 }else{
  once(combined,"shown009=it?.label?null:resistanceTarget009(),hint013=it?.label?'':ashShieldRule013(shown009||tg,SET.lang!=='en'),mark009=!!(hint013||shown009&&(shown009!==tg||shown009.dummy||shown009.dummy10));");
  once("else if(mark009){setT('#ctx',(shown009.name||T16('Hedef','Target'))+' · '+ashResistanceCopy009(ashBasicRes642(Z,shown009,P.tier),SET.lang!=='en'));","else if(mark009){setT('#ctx',hint013||((shown009.name||T16('Hedef','Target'))+' · '+ashResistanceCopy009(ashBasicRes642(Z,shown009,P.tier),SET.lang!=='en')));");
 }
 return s;
}
