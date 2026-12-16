export function ashEnemyRole011(d){
 if(!d)return -1;
 switch(d.ai){
 case 'melee':case 'flank':case 'leaper':case 'blink':return 0; // pursuer
 case 'ranged':return d.bow?1:3; // archer / elemental control
 case 'slammer':case 'charger':return 2; // line-holder
 case 'summoner':return 3; // controller
 default:return -1; // authored explosives never queued
 }
}
export function ashPackDecision011(last,waiting,now,gap){
 return now>=last+gap||waiting!=null&&now-waiting>=.58&&now>=last+.17;
}
export function patchPackRoles011(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P011 pack anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function basicAI(e,dt,d,dx,dz,slow){",[ashEnemyRole011,ashPackDecision011].join('\n')+`
const packRoleZones011=new WeakMap(),packRoleGaps011=[.30,.34,.46,.41];
function packTurn011(e,tg){
 if(NET.on||tg!==P||e.rar>=2||e.guard||e.boss||e.summon||e.dummy||e.dummy10||
   Z.floor>3||!realFloor(Z)||!ashBasicEligible642(Z))return true;
 const role=ashEnemyRole011(e.d);if(role<0)return true;
 let lanes=packRoleZones011.get(Z);
 if(!lanes){lanes=[null,null,null,null];packRoleZones011.set(Z,lanes);}
 const last=lanes[role],dx=last?P.x-last.x:Infinity,dz=last?P.z-last.z:Infinity;
 if(last&&dx*dx+dz*dz<36&&!ashPackDecision011(last.t,e.roleWait011,T,packRoleGaps011[role])){
  e.roleWait011??=T;
  return false;
 }
 if(last){last.t=T;last.x=P.x;last.z=P.z;}else lanes[role]={t:T,x:P.x,z:P.z};
 e.roleWait011=null;
 return true;
}
function basicAI(e,dt,d,dx,dz,slow){`);
 once("if(e.tm.sum<=0&&d<11){e.tm.sum=R(6,8);","if(e.tm.sum<=0&&d<11&&packTurn011(e,tg)){e.tm.sum=R(6,8);");
 once("}else if(e.cd<=0){enemyAct(e,e.d.bow?'shoot':'cast',.7);}","}else if(e.cd<=0&&packTurn011(e,tg)){enemyAct(e,e.d.bow?'shoot':'cast',.7);}");
 once("d>2.8&&d<8.5&&los&&tg===P){e.tm.lp", "d>2.8&&d<8.5&&los&&tg===P&&packTurn011(e,tg)){e.tm.lp");
 once("d>3&&d<10&&los&&tg===P){e.tm.ch", "d>3&&d<10&&los&&tg===P&&packTurn011(e,tg)){e.tm.ch");
 once("else if(e.cd<=0){\n  if(ai==='slammer')","else if(e.cd<=0&&packTurn011(e,tg)){\n  if(ai==='slammer')");
 return s;
}
