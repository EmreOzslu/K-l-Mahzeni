/* 604 · Enemy reaction direction, material and wound recovery. Presentation only. */
const YARA604=(()=>{
 const live=[],fragments=[],map=new WeakMap(),world=new THREE.Vector3(),inv=new THREE.Matrix4();
 const caps=()=>LOW?4:MOBILE||MID?7:12;
 const wounds=()=>LOW?1:MOBILE||MID?2:3;
 const quiet=()=>SET.nf12||KOR182.reduce.matches||SET.impact===false||+(SET.impact??1)<=0;
 const enabled=()=>MODE==='play'&&Z?.kind==='dungeon'&&!Z.train&&!Z.pvp&&!NET.on&&!NET.cosm;
 const full=()=>SET.gore437!==false&&+(SET.gore437??2)>=2&&!quiet()&&FX13.on&&fxLv110()>0;
 let zone=null,lastCut=-Infinity,seq=0x599a4b01;
 const ease=t=>Math.max(0,Math.min(1,t));
 function visual(make){
  const old=Math.random;Math.random=()=>((seq=Math.imul(1664525,seq)+1013904223>>>0)/4294967296);
  try{return make();}finally{Math.random=old;}
 }
 function direct(s,o){
  return s?.key&&!s.call&&!s.cosm&&!o?.echo&&!o?.dot&&(o?.cue262||o?.landing272||
   ['c_zincir','c_atestopu','c_kivilcim','c_buzhalka','c_goktasi','c_ejder'].includes(s.key));
 }
 function target(e){
  const r=e?.rig;
  return e?.hp>0&&!e.dead&&!e.rise&&!e.ally&&!e.owner&&!e.dummy10&&e.pvp==null&&
   r?.root?.parent===Z.group&&r.root.visible&&
   (e.x-P.x)**2+(e.z-P.z)**2<23**2;
 }
 function profile(e,s,o,dmg,crit){
  const el=s.sk?.el||'phys',ratio=dmg/Math.max(1,e.max);
  const heavy=!!(s.big||s.fin436||s.combo>=2||o?.landing272||o?.kb>=5||crit&&ratio>=.16||ratio>=.34);
  const hard=e.d?.rig==='golem'||e.rig.kind==='golem'||(e.res?.phys||0)>=17;
  // Only these native Knight contacts opt in. Keep the damage-based
  // weight for the wound gate; screen weight should express the move.
  const knight=P?.cls==='sovalye'&&o?.cue262&&el==='phys'&&!s.fin436;
  const beat=knight&&(s.key==='s_ezici'||s.key==='s_yarma'&&s.combo>=2)?2:
    knight&&s.key==='s_yarma'?1:0;
  const feel=beat?beat===2:heavy;
  const mode=el==='fire'?'fire':el==='cold'?'frost':el==='light'?'light':hard?'brace':feel?'fold':'tap';
  return {mode,heavy,ratio,beat};
 }
 function cuttable(e,s,o,p){
  const r=e.rig,weapon=P.rig?.wm10;
  return full()&&!e.boss&&!e.lord&&!e.gone&&e.rar<2&&!(e.ail?.frozen>0)&&
   (e.d?.ai==='melee'||e.d?.ai==='flank')&&!e.d?.wpn&&!r.weapon&&
   (s.sk.el==='phys'||!s.sk.el)&&r.kind==='hum'&&!r.gm&&!r.sk17v&&!r.vkr72&&s.sk?.tags?.includes('melee')&&
   s.sk.tags.includes('attack')&&['great','sword','axe','spear','dagger'].includes(weapon)&&
   o?.cue262&&p.heavy&&p.ratio>=.22&&e.hp/e.max<=.49;
 }
 function detach(b,part){
  const {e,r}=b;
  if(!part?.parent||!part.visible||fragments.length>=wounds())return false;
  const meshes=[],sources=[];
  part.traverseVisible(m=>{if(m.isMesh){meshes.push(m);
   if(!m.isSkinnedMesh&&!m.isInstancedMesh&&!m.userData.ol&&!m.userData.ol17&&!Array.isArray(m.material))sources.push(m);
  }});
  if(!sources.length||sources.length>24)return false;
  const g=visual(()=>{
   const g=new THREE.Group();g.name='yara604-fragment';
   part.updateWorldMatrix(true,true);part.getWorldPosition(world);g.position.copy(world);
   inv.makeTranslation(-world.x,-world.y,-world.z);
   for(const m of sources){const v=new THREE.Mesh(m.geometry,m.material);
    v.matrixAutoUpdate=false;v.matrix.multiplyMatrices(inv,m.matrixWorld);v.matrixWorldNeedsUpdate=true;g.add(v);}
   return g;
  });
  // The shared-material batch must not keep drawing the removed arm.
  const merged=!!r.sk17,outlineArgs=r.ol17c;
  if(merged)unsk17(r);
  part.visible=false;for(const m of meshes)m.visible=false;
  b.wound={part,meshes,merged,outlineArgs,side:part===r.armL?-1:1,at:T,anger:0};
  if(merged)visual(()=>{sk17(r);if(outlineArgs&&r.sk17){r.ol=null;outline(r,outlineArgs[0],outlineArgs[1]);}});
  scene.add(g);fragments.push({g,x:g.position.x,y:g.position.y,z:g.position.z,dx:b.dx,dz:b.dz,t:0});
  lastCut=T;
  SND580.wound(e,false);
  return true;
 }
 function restore(b){
  const w=b.wound,r=b.r;if(!w||b.e.rig!==r)return;
  if(w.merged&&r.sk17)unsk17(r);
  w.part.visible=true;for(const m of w.meshes)m.visible=true;
  if(w.merged&&r.root.parent===zone?.group)visual(()=>{
   sk17(r);if(w.outlineArgs&&r.sk17){r.ol=null;outline(r,w.outlineArgs[0],w.outlineArgs[1]);}
  });
  b.wound=null;
 }
 function discard(b){if(!b.e.dead)restore(b);map.delete(b.e);}
 function clear(){
  for(const b of live)discard(b);live.length=0;
  for(const f of fragments)scene.remove(f.g);fragments.length=0;
  zone=Z;lastCut=-Infinity;
 }
 function onHit(e,s,dmg,crit,o){
  if(!enabled()||quiet()||!(dmg>0)||!direct(s,o)||!target(e))return;
  if(zone!==Z)clear();
  const p=profile(e,s,o,dmg,crit),r=e.rig;
  let b=map.get(e);
  if(!b){if(live.length>=caps())return;
   b={e,r,at:-Infinity,parts:[],wound:null};map.set(e,b);live.push(b);
  }
  if(!p.heavy&&T-b.at<.095)return;
  const ax=Number.isFinite(o?.fx)?o.fx:P.x,az=Number.isFinite(o?.fz)?o.fz:P.z;
  const dx=e.x-ax,dz=e.z-az,d=Math.hypot(dx,dz);
  b.dx=d>.035?dx/d:Math.sin(P.face||0);b.dz=d>.035?dz/d:Math.cos(P.face||0);
  b.at=T;b.mode=p.mode;b.heavy=p.heavy;b.beat=p.beat;
  b.span=p.beat===1?.14:p.beat===2?.46:p.mode==='frost'?.33:p.heavy?.41:.18;
  if(!b.wound&&T-lastCut>.32&&cuttable(e,s,o,p)&&live.filter(x=>x.wound).length<wounds()){
   const yaw=r.yaw.rotation.y,impactSide=b.dx*Math.cos(yaw)-b.dz*Math.sin(yaw);
   const part=Math.abs(impactSide)<.085?(s.combo===1?r.armR:r.armL):(impactSide>0?r.armL:r.armR);
   if(detach(b,part)){b.mode='fold';b.span=.58;b.beat=0;}
  }
 }
 function pose(b){
  const {e,r}=b,w=b.wound,age=Math.max(0,T-b.at);
  if(e.dead||!r.root.visible||e.rise||e.rig!==r||r.root.parent!==Z.group)return;
  const boss=e.boss||e.lord||e.rar>=2;
  // Attacks keep their original tells: only minor torso feedback while winding up.
  const tell=(e.act&&!e.hitDone) ? .22 : 1,scale=(boss?.36:1)*tell*Math.min(1,+(SET.impact??1));
  const u=ease(age/b.span),kick=Math.sin(Math.PI*Math.min(1,u*2.35)),tail=(1-u)*(1-u);
  const yaw=r.yaw.rotation.y,f=b.dx*Math.sin(yaw)+b.dz*Math.cos(yaw),side=b.dx*Math.cos(yaw)-b.dz*Math.sin(yaw);
  let pitch=0,roll=0,turn=0,head=0,shoulder=0;
  if(u<1)switch(b.mode){
   case 'tap':pitch=-.20*f*kick;roll=-.23*side*kick;head=-.13*kick;break;
   case 'brace':{
    const mass=b.beat===2?1.28:b.beat===1?.56:1;
    pitch=(.23*kick-.12*f*tail)*mass;roll=-.18*side*kick*mass;shoulder=.22*kick*mass;head=.15*kick*mass;break;
   }
   case 'fold':{
    const mass=b.beat===2?1.22:1,settle=Math.sin(Math.PI*u);
    pitch=(-.32*f*kick+.27*settle)*mass;roll=-.42*side*kick*mass;turn=.23*side*kick;
    shoulder=.25*kick*mass;head=.24*settle;break;
   }
   case 'fire':pitch=-.19*kick;turn=.26*side*Math.sin(Math.PI*u);roll=-.19*side*tail;shoulder=.32*tail;head=-.19*tail;break;
   case 'frost':pitch=.13*tail;roll=-.20*side*tail;shoulder=.15*tail;head=.18*tail;break;
   case 'light':{const t=Math.sin(age*60)*tail;pitch=.18*t;roll=-.27*side*t;head=.15*t;shoulder=.23*t;break;}
  }
  function add(j,x,y,z){
   if(!j?.rotation||Math.abs(x)+Math.abs(y)+Math.abs(z)<.001)return;
   const rot=j.rotation;
   b.parts.push(j,rot.x,rot.y,rot.z);
   rot.set(rot.x+x,rot.y+y,rot.z+z,rot.order);
  }
  const chest=r.gm?.obj||r.chest||r.body;
  if(w&&full()){
   const injured=Math.max(0,T-w.at),shock=ease(1-injured/.62);
   const moving=(e.moving>0||e.aggro&&Math.hypot(e.x-P.x,e.z-P.z)>2)&&!e.act;
   const stride=moving?Math.sin((r.ph||T*6)*2):0;
   const action=e.act?Math.sin(Math.PI*ease(e.actT/Math.max(.04,e.actDur||.5))):0;
   // Clutch and waver, then lower the shoulder and throw the remaining arm.
   // Root/feet do not shift; the actual attack keeps its native hit window.
   const clutch=!e.act?shock+(1-shock)*.26:0;
   add(chest,.27*shock+.10*(1+stride)+.22*action,-w.side*.17*action,w.side*(.20+.09*stride)*tell);
   add(r.head,.29*shock+.1*stride,-w.side*.26*clutch,0);
   add(w.side<0?r.armR:r.armL,-.76*clutch-1.33*action,w.side*.27*clutch,
    w.side*(-.66*clutch-.27*action));
  }
  // A planted knee yields briefly when bracing or recovering from a heavy hit.
  // Avoid native walking cycles and leave attack feet/telegraph timing untouched.
  if(!boss&&!e.act&&!e.moving&&u<1&&(b.mode==='brace'||b.mode==='fold')){
   const front=side>0?r.legL:r.legR,back=side>0?r.legR:r.legL;
   const bend=.12*Math.sin(Math.PI*u)*scale;
   add(front,-bend,0,0);add(back,bend*.36,0,0);
  }
  add(chest,pitch*scale,turn*scale,roll*scale);
  if(!boss&&(tell===1||w)){
   add(r.head,head*scale,0,-roll*.23*scale);
   if(!w){add(r.armL,-shoulder*scale,0,.6*shoulder*scale);add(r.armR,-shoulder*scale,0,-.6*shoulder*scale);}
  }
 }
 function tick(dt){
  if(zone!==Z||!enabled()||quiet()){if(live.length||fragments.length||zone!==Z)clear();return;}
  const gore=full();
  for(let i=live.length-1;i>=0;i--){
   const b=live[i],e=b.e;
   if(e.dead||e.rig!==b.r||b.r.root.parent!==Z.group||(!b.wound&&T-b.at>b.span)||(!gore&&b.wound)){
    discard(b);live.splice(i,1);continue;
   }
   const w=b.wound;
   if(w&&!w.anger&&T-w.at>1.2&&e.act&&e.hp>0){
    w.anger=1;SND580.wound(e,true);
   }
  }
  for(let i=fragments.length-1;i>=0;i--){
   const f=fragments[i],t=f.t+=Math.max(0,dt);
   if(!gore||t>=.78){scene.remove(f.g);fragments.splice(i,1);continue;}
   const flight=Math.min(t,.53),fall=3.45*flight*flight;
   f.g.position.set(f.x+f.dx*1.95*flight,Math.max(.08,f.y+1.23*flight-fall),f.z+f.dz*1.95*flight);
   f.g.rotation.x=flight*5.6;f.g.rotation.z=flight*4.5;
   f.g.scale.setScalar(Math.max(.05,1-Math.max(0,t-.54)/.24));
  }
 }
 const priorZone=switchZone;
 switchZone=function(){if(live.length||fragments.length)clear();return priorZone.apply(this,arguments);};
 const priorKill=killFX;
 killFX=function(e){
  // Existing fatal effect must still see the original rig and consume its
  // normal RNG sequence. Re-hide the same arm afterwards if it is still there.
  const b=map.get(e),w=b?.wound;
  if(w)restore(b);
  try{return priorKill.apply(this,arguments);}
  finally{
   if(w&&w.part.parent&&w.part.visible&&!e.gone){
    const r=b.r;if(w.merged&&r.sk17)unsk17(r);
    w.part.visible=false;for(const m of w.meshes)m.visible=false;
    if(w.merged)visual(()=>{sk17(r);if(w.outlineArgs&&r.sk17){r.ol=null;outline(r,w.outlineArgs[0],w.outlineArgs[1]);}});
   }
  }
 };
 ON.add('hit',onHit,-100,'yara604');
 XTICK.push(tick);
 const prev=render;
 render=function(){
  if(!live.length||zone!==Z||!enabled()||quiet())return prev.apply(this,arguments);
  try{
   for(const b of live)pose(b);
   return prev.apply(this,arguments);
  }finally{
   for(const b of live){const p=b.parts;
    for(let i=p.length-4;i>=0;i-=4){const rot=p[i].rotation;rot.set(p[i+1],p[i+2],p[i+3],rot.order);}
    if(p.length)b.r.root.updateMatrixWorld(true);
    p.length=0;
   }
  }
 };
 return {profile,inspect:()=>({live:live.length,fragments:fragments.length,wounded:live.filter(b=>b.wound).length})};
})();
