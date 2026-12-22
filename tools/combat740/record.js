(()=>{
 const A=COMBAT740,clock=performance.now.bind(performance),d=1/60;
 let t=3000;Object.defineProperty(performance,'now',{value:()=>t,configurable:true});last=t;T=3;
 const room=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h)[0],result=[],starter=P.eq.weapon;
 INP.mouse=INP.auto0=INP.mDown=INP.forceAtk=false;
 // Exercise camera narrowing with two synthetic walls in a temporary local grid.
 const originalGrid=Z.grid,oldM=CAM7.m,oldX=CAM7.x,oldZone=CAM7.zone;
 const grid=Z.grid=originalGrid.slice(),cx=Math.floor(P.x),cz=Math.floor(P.z);
 grid[cz*Z.W+cx-1]=grid[cz*Z.W+cx+1]=1;
 CAM7.zone=Z;CAM7.m=1;A.tick(.05);
 if(A.budget.wall!==1||CAM7.m<=1)throw Error('corridor');
 Z.grid=originalGrid;CAM7.m=oldM;CAM7.x=oldX;CAM7.zone=oldZone;
 const names=['pelvis','spine_03','head','upperarm_l','lowerarm_l','hand_l','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r'];
 const round=x=>Math.round(x*1000)/1000;
 const budget=A.budget;
 A.pressure(31,0,0);if(budget.tier!==2)throw Error('load');
 for(let i=0;i<20;i++)A.pressure(16,0,0);
 if(budget.tier!==0)throw Error('recovery');
 A.pressure(16,0,53);if(budget.tier!==2)throw Error('crowd');
 budget.tier=0;
 let hits=0,areas=[],key='',before=null,after=null,ms=[],reacted=0,reach=0;
 ON.add('hit',(e,s)=>{if(s.key===key&&!s.call&&!s.cosm)hits++;},-90,'lab740');
 const area=hitArea;
 hitArea=function(x,z,r,s){if(s?.key===key)areas.push([round(x-P.x),round(z-P.z),round(r)]);return area.apply(this,arguments);};
 const original=A.pose;
 let bones;
 const vec=new THREE.Vector3();
 function pose(r){
  const a=[];
  for(const bone of bones){
   bone.getWorldPosition(vec).sub(r.root.position);
   a.push(round(vec.x),round(vec.y),round(vec.z));
  }
  if(!a.every(Number.isFinite))throw Error('pose '+key);
  return a;
 }
 A.pose=(r,K,p)=>{
  if(!bones||r!==P.rig)return original(r,K,p);
  const state=[p.x,p.z,p.face,p.hp,p.mp,p.actT];
  before=pose(r);
  const start=clock();original(r,K,p);ms.push(clock()-start);
  after=pose(r);
  if([p.x,p.z,p.face,p.hp,p.mp,p.actT].some((x,i)=>x!==state[i]))throw Error('gameplay drift');
 };
 for(const f of A.profiles.values()){
  const cls=f.mage?'cadi':'sovalye',basic=f.id===(f.mage?'c_kivilcim':'s_yarma');
  for(const [weapon,def] of Object.entries(W498)){
   if(def.cls!==cls||(!basic&&weapon!==(f.mage?'staff':'sword')))continue;
   key=f.id;hits=0;bones=null;
   fixtureRandom();clearTransient();Z.enemies.length=PROJ.length=TIMERS.length=0;
   P.cls=cls;P.lvl=29;P.eq={weapon:{...starter,m:weapon}};
   P.act=P.pend=P.leap=P.dashS=P.whirl=null;
   P.hurt=P.busy=P.roll=P.moving=P.combo=P.comboT=P.pc=0;P.cds={};P.buff={};
   P.load=[f.mage?'c_kivilcim':'s_yarma',key,null,null,null];calcStats();
   P.mp=ST.maxMp;P.hp=ST.maxHp;P.x=room.cx+.5;P.z=room.cy+.5;
   buildPlayerRig();P.face=P.rig.yaw.rotation.y=.85;
   const e=spawnEnemy(Z,'zombie',P.x+Math.sin(.85)*1.94,P.z+Math.cos(.85)*1.94,0,{hpMul:10000});
   INP.lockE=e;
   const r=P.rig,K=r.kg170;
   if(!K||SILAH498.wtype()!==weapon||r.wm10!==(WALIAS498[weapon]||weapon))throw Error('weapon '+weapon+' '+r.wm10);
   bones=names.map(n=>K.bones.find(x=>x.n===n).b);
   if(!result.length){
    for(let i=0;i<18;i++){
     T+=d;last=t+=d;P.x+=.021;P.moving=1;r.yaw.rotation.y+=.035;
     r.root.position.x=P.x;u170(r);
    }
    const state=K.combat740,rows=MOCAP588.by.sovalye['h:hafif'];
    if(!state?.ready||Math.abs(state.sway)<.001||!(A.velocityCost(state.B,rows[0])>0))throw Error('motion history');
    const q=r.yaw.rotation.y;
    SET.nf12=true;A.before();if(A.ribbons.visible||q!==r.yaw.rotation.y)throw Error('reduced motion');SET.nf12=false;
    P.moving=0;P.x=room.cx+.5;P.face=r.yaw.rotation.y=.85;
   }
   const rec={id:key,cls,name:SKILLS[key].n,weapon,label:def.n[0],frames:[],delta:0};
   const n=key==='s_kasirga'?162:key==='c_kar'?213:69;
   for(let i=-6;i<n;i++){
    areas=[];before=after=null;
    if(!i&&!useSkill(basic?0:1))throw Error('cast '+key+' '+weapon);
    last=t+=1000*d;T+=d;
    updatePlayer(d);updateTimers(d);updateProj(d);updateTele(d);updateZoneAnim(d);updateFx(d);
    PA.update(d);PN.update(d);updateCamera(d);updatePlayerVisual(d);u170(r);
    if(i<0)continue;
    const m=K.combat740;
    if(!m||!after)throw Error('no sample '+key);
    const base=e.rig.yaw.quaternion.clone(),body=e.rig.chest||e.rig.body||e.rig.yaw,orig=body.quaternion.clone();
    try{
     A.before();
     if(!body.quaternion.equals(orig))reacted++;
     if(A.ribbons.visible&&(!A.ribbons.geometry.attributes.position.array.every(Number.isFinite)))throw Error('ribbon');
    }finally{A.restore();}
    if(!body.quaternion.equals(orig)||!e.rig.yaw.quaternion.equals(base)||A.ribbons.visible)throw Error('restore');
    for(let j=0;j<after.length;j++)rec.delta=Math.max(rec.delta,Math.abs(after[j]-before[j]));
    reach=Math.max(reach,Math.abs(m.distance));
    rec.frames.push([before,after,hits,areas,round(m.charge),round(m.release),round(m.distance),round(e.x-P.x),round(e.z-P.z)]);
   }
   if(key==='c_kar'&&rec.frames.reduce((n,x)=>n+x[3].length,0)!==14)throw Error('ice count');
   if(key==='s_kasirga'&&hits<2)throw Error('whirl');
   result.push(rec);
  }
 }
 if(!reacted||reach<.005||reach>.161)throw Error('reaction '+reacted+' reach '+reach);
 A.pressure(34,0,60);P.act=P.whirl=null;u170(P.rig);
 if(P.rig.kg170.combat740.ready)throw Error('heavy load idle poses');
 SET.combat740=false;A.before();if(A.ribbons.visible)throw Error('off');
 ms.sort((a,b)=>a-b);
 result[0].metrics={reacted,reach,p95:ms[Math.floor(ms.length*.95)]};
 return result;
})()
