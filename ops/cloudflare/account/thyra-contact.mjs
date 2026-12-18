export function ashContactProof021(event,actor,zone){
 return !!event&&event.p===actor&&event.z===zone;
}
export function patchThyraContact021(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P021 contact anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function useSkill(idx){const key=P.load[idx];",ashContactProof021.toString()+`
const thyraContact021=new WeakMap();
function useSkill(idx){const key=P.load[idx];`);
 once("if(deferred44?(!ashCanPay007(s.cost,ST.bloodMagic,P.hp,P.mp)):!payCost(s.cost)){short44();return false;}\n P.busy=",
      "if(deferred44?(!ashCanPay007(s.cost,ST.bloodMagic,P.hp,P.mp)):!payCost(s.cost)){short44();return false;}\n if(!P.rehContact96&&!P.reh96&&SET.tut25!==false&&!NET.on&&rehFirstFloor96(Z))thyraContact021.set(s,{p:P,z:Z});\n P.busy=");
 once("if(!(dmg>0)||!s?.key||s.cosm||s.call||!rehHostile96(e)||!Z.enemies.includes(e))return;\n P.rehContact96=1;",
      "if(!(dmg>0)||!s?.key||s.cosm||s.call||!ashContactProof021(thyraContact021.get(s),P,Z)||!rehHostile96(e)||!Z.enemies.includes(e))return;\n P.rehContact96=1;");
 once("// Keep existing saves with credited kills; a newly chosen target needn't be the one hit.\n   if(!P.rehContact96&&!(P.kills>0))",
      "// A companion kill is not proof of the player's hit. Older valid contact credit is preserved.\n   if(!P.rehContact96)");
 return s;
}
