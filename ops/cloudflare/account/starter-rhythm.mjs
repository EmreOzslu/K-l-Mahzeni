export function ashRecoveryBonus010(p,z,e,n,already,dist){
 return p.lvl<=4&&(p.cls==='sovalye'||p.cls==='cadi')&&z.floor===1&&n<2&&!already&&dist<=4.25&&e.rar===0&&
  !e.guard&&!e.boss&&!e.summon&&!e.dummy&&!e.dummy10&&e.d.ai==='melee'&&e.hitAt==null&&
  (e.act==='swing'||e.act==='claw'||e.act==='bite') ? .35 : 0;
}
export function patchStarterRhythm010(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P010 opening anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function basicAI(e,dt,d,dx,dz,slow){",ashRecoveryBonus010.toString()+`
const rhythm010=new WeakMap(),resourceTip010=new WeakSet();
function starterScope010(){
 return !NET.on&&ashBasicEligible642(Z)&&Z.kind==='dungeon'&&Z.floor===1&&P.lvl<=4&&
  (P.cls==='sovalye'||P.cls==='cadi');
}
function recovery010(e,tg,d){
 if(tg!==P||!starterScope010()||e.rar!==0||e.d.ai!=='melee')return 0;
 let m=rhythm010.get(Z);
 if(m&&m.p!==P)m=null;
 const extra=ashRecoveryBonus010(P,Z,e,m?.n||0,!!m?.seen.has(e),d);
 if(extra){
  if(!m){m={p:P,n:0,seen:new WeakSet()};rhythm010.set(Z,m);}
  m.n++;m.seen.add(e);
 }
 return extra;
}
function resourceMessage010(key){
 const old=(ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor';
 if(!starterScope010()||ST.bloodMagic||resourceTip010.has(P)||key!==(P.cls==='sovalye'?'s_ezici':'c_atestopu'))return old;
 resourceTip010.add(P);
 return P.cls==='sovalye'
  ?T16('Öfke yetmiyor. Düşman vuruşunu bitirince Yarma ile öfke topla.','Not enough Rage. Use Cleave after the enemy swings to build Rage.')
  :T16('Mana yetmiyor. Düşman vuruşunu bitirince Kıvılcım Oku ile mana topla.','Not enough Mana. Use Spark Bolt after the enemy swings to build Mana.');
}
function basicAI(e,dt,d,dx,dz,slow){`);
 once("if(e.actT>=e.actDur){e.act=null;e.onAct=null;e.hitAt=null;e.cd=R(.9,1.4)/hz;}",
 "if(e.actT>=e.actDur){const room010=recovery010(e,tg,td);e.act=null;e.onAct=null;e.hitAt=null;e.cd=R(.9,1.4)/hz+room010;}");
 once("const short44=()=>{if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor');sfx('ui_ashResource');","const short44=()=>{if(P.noMana<=0){msg(resourceMessage010(key));sfx('ui_ashResource');");
 return s;
}
