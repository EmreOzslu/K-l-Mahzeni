/* Kafes Ağzı · önce yürü, sonra karşılaş: ilk inişte rastgele pusu yok. */
const KAFES598=(()=>{
 const visits=new WeakMap(),safe=new Set(['altinFici','ozan','kristal']);
 const roll=fevRoll;
 function opening(z,p){
  return SET.kafesRitmi598!==false&&z?.kind==='dungeon'&&z.floor===1&&z.hand557&&
   !z.boss&&!z.pvp&&!z.train&&!z.kuyu&&!z.prolog10&&!NET.on&&p&&(p.maxFloor||1)<=1;
 }
 fevRoll=function(){
  const z=Z,p=P;
  if(!opening(z,p))return roll.apply(this,arguments);
  if(visits.has(z))return;
  F();document.body.classList.remove('redmoon');
  // First visit is curator-led: pick at most one optional, non-hostile discovery
  // from the original roll. Other floors and return visits use the complete pool.
  const keys=shuffle(Object.keys(FEV)),n=1+(chance(.5)?1:0)+(chance(.2)?1:0);
  const key=keys.slice(0,n).find(k=>safe.has(k));
  if(key)visits.set(z,{p,kills:p.kills||0,key,done:false});
  else visits.set(z,{done:true});
 };
 function tick(){
  const z=Z,q=z&&visits.get(z),p=P;
  if(!q||q.done||!p||p!==q.p||MODE!=='play'||p.dead||document.hidden)return;
  if(NET.on||z.g557?.st||z.g557?.e?.dead){q.done=true;q.p=null;return;}
  // Don't introduce a second task before the two corridor scouts are gone;
  // wait for calm, then enable the encounter without locking movement.
  if((p.kills||0)<q.kills+2||p.z>64||p.z<36||p.busy>0||p.pend||p.roll>0||p.dashS||
     p.lastHit<1.1||panelOpen()||(DLG.on&&!dlgPassive146()))return;
  q.done=true;q.p=null;
  try{FEV[q.key](z);}catch(e){console.warn('Kafes Ağzı yan karşılaşması',e);}
 }
 XTICK.push(tick);
 return {tick};
})();
