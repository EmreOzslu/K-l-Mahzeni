/* C2's trusted, local QA interpreter. Input is validated by the Python driver before
 * this function enters the game's private test evaluator. Never load script from a trace.
 * No rendering, network, persistence or browser event replay is implied. */
function replayC2(actions, expanded=false) {
  const step = 1 / 60, keys = {north:'KeyW',south:'KeyS',west:'KeyA',east:'KeyD'};
  const n = x => typeof x==='number' && Number.isFinite(x) ? Math.round(x*1e7)/1e7 : null;
  const seq = a => Array.isArray(a) ? a : [];
  const nums = (obj, fields) => fields.map(k => n(obj?.[k]));
  const vals = o => Object.entries(o||{}).sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,n(v)]);
  let frame=0;
  const state = () => {
    let grid=2166136261;
    for(const v of Z.grid) grid=Math.imul(grid^v,16777619);
    return {
      map:[Z.kind,Z.floor,Z.seed,Z.W,Z.H,grid>>>0], rng:window.c2RngCount, frame,
      hero:nums(P,['x','z','hp','mp','es','shield','lvl','xp','gold','kills','busy','roll','ifr','dead','comboT']),
      cds:vals(P.cds), buff:vals(P.buff), ail:vals(P.ail),
      inventory:seq(P.inv).map(i=>[i.slot,i.base,i.rar,n(i.lvl),seq(i.mods).length]),
      enemies:Z.enemies.map(e=>[e.t,e.rar,...nums(e,['x','z','hp','max','dead','atk','stun','ifr'])]),
      projectiles:PROJ.map(p=>nums(p,['x','z','vx','vz','life'])),
      time:nums({T,HS,SLOW},['T','HS','SLOW']),
      ...(expanded?{reward:JSON.parse(JSON.stringify({eq:P.eq,inv:P.inv,cur:P.cur,mats:P.mats,ground:Z.ground.map(o=>({kind:o.kind,x:n(o.x),z:n(o.z),n:o.n??null,ck:o.ck??null,mk:o.mk??null,ot:o.ot??null,it:o.it??null}))}))}:{})
    };
  };
  const tick = direction => {
    frame++; window.c2Clock(100000+frame*1000/60);
    INP.keys=direction ? {[keys[direction]]:true} : {};
    let dt=step;
    if(P.dead)dt=0;
    if(HS>0){HS-=step;dt*=.08;}else if(SLOW>0){SLOW-=step;dt*=.3;}
    if(P.comboT>0)P.comboT-=step;
    T+=dt;
    if(dt>0){
      updatePlayer(dt);updateFlow(dt);updateEnemies(dt);updateAllies(dt);
      updateOrbits(dt);updateProj(dt);updateTele(dt);updateHaz(dt);
      updateEvents(dt);updateTimers(dt);updatePickups(dt);updateDebris(dt);updateDecals(dt);ambTick(dt);
    }
    INP.keys={};
  };
  const checks=[{action:-1,frame,status:'OK',state:state()}];
  for(let i=0;i<actions.length;i++){
    const a=actions[i];
    let status='OK';
    try {
      if(a.op==='step'||a.op==='move'){
        for(let k=0;k<a.frames;k++){tick(a.op==='move'?a.dir:null);checks.push({action:i,frame,status,state:state()});}
        continue;
      }else if(a.op==='skill'){
        const target=Z.enemies.filter(e=>!e.dead).reduce((best,e)=>!best||
          Math.hypot(e.x-P.x,e.z-P.z)<Math.hypot(best.x-P.x,best.z-P.z)?e:best,null);
        INP.lockE=target;
        if(target){INP.mw.x=target.x;INP.mw.z=target.z;}
        useSkill(a.slot);
      }else if(a.op==='check-enemies'){
        if(Z.enemies.filter(e=>!e.dead).length>a.max)status='QA_ENEMY_LIMIT';
      }else throw Error('Unknown trusted action');
    }catch(_){status='ENGINE_EXCEPTION';}
    checks.push({action:i,frame,status,state:state()});
    if(status!=='OK')break;
  }
  return checks;
}
if(typeof module!=='undefined')module.exports=replayC2;
