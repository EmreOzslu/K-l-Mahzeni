/* AshEngine · combat direction. Visual poses only, before equipment sampling.
   Shared by the packaged demo, main game and the local Combat Lab. */
const COMBAT740=(()=>{
 // yaw, pitch, arm lift, apex of anticipation, end of follow-through, recoil, impact region
 // Regions inferred from move anatomy, never used to determine damage.
 const profiles=new Map();
 function add(id,y,x,arm,peak,end,kick,region){
  const sk=SKILLS[id];
  if(sk)profiles.set(sk,{id,y,x,arm,peak,end,kick,region,mage:id[0]==='c'});
 }
 add('s_yarma',.21,.06,0,.59,.62,.8,'side');
 add('s_ezici',.13,.19,0,.74,.93,1.2,'high');
 add('s_nara',0,-.18,.31,.65,.8,.45,'center');
 add('s_hamle',.12,.16,.14,.44,.92,1.1,'low');
 add('s_kasirga',.19,.05,.07,.34,.92,.77,'side');
 add('s_alev',-.24,.09,.08,.55,.8,.94,'side');
 add('s_kalkan',-.14,.22,0,.42,.56,1,'center');
 add('s_deprem',-.1,.18,0,.76,.98,1.15,'low');
 add('s_kanli',-.27,.08,0,.43,.58,.75,'side');
 add('s_demir',.06,-.12,.24,.61,.71,.5,'center');
 add('s_kilic',.24,.09,.07,.49,.54,.72,'high');
 add('s_yeryarigi',.11,.23,0,.7,.85,1.1,'low');
 add('s_totem',-.18,.12,.12,.6,.88,.7,'center');
 add('s_gok',.09,-.21,.23,.71,.94,1.12,'high');
 add('s_zincir',-.23,.09,.16,.35,.63,.65,'center');
 add('s_kiyamet',.18,-.19,.31,.78,.97,1.24,'low');
 add('c_kivilcim',.13,.055,.12,.39,.44,.55,'center');
 add('c_atestopu',-.18,.11,.17,.68,.85,.94,'center');
 add('c_buzhalka',.07,-.12,.26,.58,.88,.77,'low');
 add('c_zincir',.22,.055,.13,.43,.61,.58,'side');
 add('c_buzmizrak',-.23,.12,.16,.59,.7,.84,'center');
 add('c_alevduvar',.25,-.11,.19,.61,.82,.78,'low');
 add('c_isin',-.19,.13,.11,.35,.51,.4,'center');
 add('c_kar',.15,-.14,.27,.68,.9,.65,'high');
 add('c_yorunge',-.29,.03,.16,.47,.79,.63,'side');
 add('c_goktasi',.11,-.21,.29,.73,.98,1.15,'high');
 add('c_ejder',-.1,.16,.18,.65,.9,1,'center');
 add('c_buzkalkan',-.15,-.05,.32,.49,.62,.5,'center');
 add('c_tesla',.18,.15,.17,.62,.81,.69,'low');
 add('c_yildirim',.08,-.19,.3,.57,.69,.98,'high');
 add('c_atesyag',-.18,-.13,.26,.69,.89,.88,'high');
 add('c_sifir',0,-.2,.33,.79,.99,1.18,'low');
 const V=()=>new THREE.Vector3(),Q=()=>new THREE.Quaternion(),temp=V(),shift=V(),inverse=new THREE.Matrix3();
 const q=Q(),old=Q(),next=Q(),delta=Q(),up=V().set(0,1,0),right=V(),forward=V();
 const budget={tier:0,clock:0,good:0,zone:null,wall:0,wide:0};
 const enabled=()=>SET.combat740!==false&&SET.motion675!==false&&MODE==='play'&&Z?.kind==='dungeon'&&
  !LOW&&!SET.nf12&&!KOR182.reduce.matches&&P&&!P.dead&&(P.cls==='sovalye'||P.cls==='cadi');
 function init(K){
  const bone=name=>K.bones.find(b=>b.n===name)?.b;
  const spine=bone('spine_01'),chest=bone('spine_03'),head=bone('head'),hips=bone('pelvis');
  const arms=[bone('upperarm_l'),bone('upperarm_r')],hand=bone('hand_r');
  const legs=['l','r'].map(side=>({link:leg180(K,side),point:V(),pole:V(),shoe:Q()}));
  return {spine,chest,head,hips,arms,hand,legs,ok:!!(spine&&chest&&head&&hips&&hand&&arms.every(Boolean)&&legs.every(l=>l.link?.direct)),
   time:-1,speed:0,yaw:0,turn:0,look:0,acc:0,lag:0,sway:0,vy:0,stamp:-1,zone:null,history:null,foot:0};
 }
 // Predict one sample from measured local angular velocity. Compare it with
 // the second candidate key and favour the opposing arm on a planted stride.
 function velocityCost(B,row){
  const m=P?.rig?.kg170?.combat740;
  if(!m?.ready||m.zone!==Z||!enabled()||m.B!==B||T-m.time>.12||row[4]<2)return 0;
  const raw=MOCAP588.raw,n=B.length;
  let sum=0;
  for(let j=0,i=row[5]+n*4;j<n;j++,i+=4){
   const p=m.history[j].pred;
   const d=Math.abs(p.x*raw[i]+p.y*raw[i+1]+p.z*raw[i+2]+p.w*raw[i+3])/32767;
   sum+=1-Math.min(1,d);
  }
  return sum*(.23+.21*m.speed);
 }
 function history(K,m,dt){
  const B=MOCAP455.bones(K);
  if(!B.length)return;
  if(m.B!==B){
   m.B=B;m.history=B.map(b=>({last:b.quaternion.clone(),pred:Q()}));dt=0;
  }
  m.ready=dt>0&&dt<.11;
  const horizon=m.ready?Math.min(1.4,.024/dt):0;
  for(let j=0;j<B.length;j++){
   const h=m.history[j],b=B[j],a=b.quaternion;
   h.pred.copy(a);
   if(m.ready){
    delta.copy(h.last).invert().multiply(a);
    if(delta.w<0)delta.set(-delta.x,-delta.y,-delta.z,-delta.w);
    if(delta.w>.97)h.pred.multiply(next.identity().slerp(delta,horizon));
    if(m.foot&&m.speed&&(b.name==='upperarm_l'||b.name==='upperarm_r')){
     const side=b.name==='upperarm_l'?1:-1;
     h.pred.multiply(next.setFromAxisAngle(right.set(1,0,0),m.foot*side*m.speed*.075));
    }
   }
   h.last.copy(a);
  }
 }
 function turn(b,y,x,z=0){
  b.parent.getWorldQuaternion(old).invert();
  q.setFromAxisAngle(up,y).multiply(next.setFromAxisAngle(right,x)).multiply(next.setFromAxisAngle(forward,z));
  b.quaternion.premultiply(q.premultiply(old).multiply(old.invert()));
  b.updateWorldMatrix(false,false);
 }
 function reach(K,m,dist,step){
  for(const l of m.legs){
   const {u,l:k,f}=l.link;
   l.point.setFromMatrixPosition(f.matrixWorld);
   l.pole.setFromMatrixPosition(k.matrixWorld).sub(temp.setFromMatrixPosition(u.matrixWorld)).normalize();
   readQuat180(f,l.shoe,true);
  }
  const lead=m.legs[m.support===0?1:0];
  lead.point.addScaledVector(forward,dist*.65);
  lead.point.y+=Math.abs(dist)*step*.29;
  shift.copy(forward).multiplyScalar(dist);shift.y=-Math.abs(dist)*.54;
  K.s.position.add(shift.applyMatrix3(inverse.setFromMatrix4(K.s.parent.matrixWorld).invert()));
  for(const l of m.legs){
   l.link.u.updateWorldMatrix(true,true);
   solveLeg180(l.link,l.point,1,.24,l.pole,l.shoe);
  }
 }
 function eligible(e){return e&&!e.gone&&!e.dead&&!e.ally&&e.pvp==null&&e.hp>0&&!(e.rise>0);}
 function lock(m,p,s,c){
  let best=Infinity;m.target=null;
  for(const e of Z.enemies){
   if(!eligible(e))continue;
   const x=e.x-p.x,z=e.z-p.z,d=x*x+z*z,f=x*s+z*c;
   if(d>20||f<.1||f*f<d*.56)continue;
   const cost=e===INP.lockE?-1:d+(x*c-z*s)**2;
   if(cost>=best||!losClear(p.x,p.z,e.x,e.z))continue;
   best=cost;m.target=e;
  }
 }
 function pose(r,K,p){
  if(!enabled()||!K.s?.visible||K!==r.kg170||p.riding||p.roll>0||p.hurt>0||p.ail?.frozen>0||
     r.gm||CHG10.on||VK72.cur||VK72.preview||SET.motion180===false)return;
  if(budget.tier===2&&!p.act&&!p.whirl){
   if(K.combat740){K.combat740.ready=false;K.combat740.time=-1;}
   return;
  }
  const m=K.combat740||(K.combat740=init(K));
  if(!m.ok)return;
  const yaw=r.yaw.rotation.y,s=Math.sin(yaw),c=Math.cos(yaw);
  const dx=p.x-m.x,dz=p.z-m.z,dt=T-m.time;
  if(m.zone!==Z||dt<0||dt>.125||dx*dx+dz*dz>2.25){
   m.zone=Z;m.speed=m.turn=m.look=m.acc=m.lag=m.sway=m.vy=0;m.stamp=-1;m.target=null;m.ready=false;m.history=null;m.B=null;
  }else if(dt>0){
   const gain=1-Math.exp(-dt*14),speed=Math.min(1,Math.hypot(dx,dz)/(5.6*dt));
   m.acc+=(clamp((speed-m.speed)*2,-1,1)-m.acc)*gain;
   m.speed+=(speed-m.speed)*gain;
   m.turn+=(clamp(angDiff(yaw,m.yaw)/dt,-5,5)-m.turn)*gain;
   const side=clamp((dx*c-dz*s)/dt,-5,5);
   m.lag+=(clamp(-m.turn*.042-side*.022,-.26,.26)-m.lag)*gain;
   const h=Math.min(.033,dt);
   m.vy+=((m.lag-m.sway)*151-18*m.vy)*h;m.sway+=m.vy*h;
   const side180=K.motion180?.side;
   if(side180===0||side180===1)m.foot=side180===0?-1:1;
   const e=INP.lockE;
   let goal=0;
   if(eligible(e)){
    const x=e.x-p.x,z=e.z-p.z;
    if(x*x+z*z<105&&x*s+z*c>0)goal=clamp(Math.atan2(x*c-z*s,x*s+z*c),-.46,.46);
   }
   m.look+=(goal-m.look)*gain;
  }
  m.x=p.x;m.z=p.z;m.yaw=yaw;m.time=T;
  right.set(c,0,-s);forward.set(s,0,c);
  const f=p.whirl?profiles.get(SKILLS.s_kasirga):p.act&&profiles.get(p.actSk);
  let twist=0,bend=0,arm=0,aim=0;
  m.charge=m.release=m.distance=0;
  if(f&&p.actDur>0){
   if(m.stamp!==p.actStamp){
    m.stamp=p.actStamp;m.support=m.foot===1?1:0;
    lock(m,p,s,c);
   }
   const time=TEMAS272.phase(p),at=p.actContactStamp07===p.actStamp&&p.actContact07>0?p.actContact07:p.actDur*.46;
   const a=time/at,b=(time-at)/Math.max(.05,p.actDur-at);
   const load=m.charge=ease180(a/f.peak)*(1-ease180((a-f.peak)/(1-f.peak)));
   const wave=m.release=ease180(b/.19)*(1-ease180((b-.19)/(f.end-.19)));
   const dir=f.id==='s_yarma'&&p.combo===1?-1:1;
   twist=f.y*(load-wave*.76)*dir;bend=f.x*(load-wave*.85);arm=f.arm*(load-wave*.56);
   if(p.whirl){
    const t=p.whirl.t;
    twist=.17*Math.sin(t*14)*ease180(t/.18);bend=.08*ease180(t/.25);arm=.1*Math.cos(t*14);
   }
   const e=m.target;
   if(eligible(e)&&!f.mage&&!p.whirl&&!p.dashS&&!p.leap&&!p.jump&&gate180(p,r)&&
      (p.actSk.a==='arc'||p.actSk.a==='line'||p.actSk.a==='cone')&&!(f.id==='s_yarma'&&p.combo>=2)){
    const x=e.x-p.x,z=e.z-p.z,d=Math.hypot(x,z),along=x*s+z*c;
    const drive=ease180((a-.42)/.58)*(1-ease180(b/.87));
    if(along>d*.68&&d<3.8&&drive>0&&losClear(p.x,p.z,e.x,e.z)){
     aim=clamp(Math.atan2(x*c-z*s,along),-.34,.34)*drive;
     const gap=d-(r.wm10==='great'?2:r.wm10==='spear'?2.25:1.65);
     m.distance=clamp(gap*.135,-.083,.16)*drive;
     if(Math.abs(m.distance)>.003)reach(K,m,m.distance,1-drive);
    }
   }
  }
  const move=f ? .38 : 1,lag=m.turn*.019*move;
  if(Math.abs(twist)+Math.abs(bend)+Math.abs(arm)+Math.abs(aim)+Math.abs(lag)+Math.abs(m.look)+Math.abs(m.acc)>.002){
   turn(m.hips,lag*.56,0);
   turn(m.spine,twist*.38+aim*.5-lag,bend*.41+m.acc*.046,-lag*.36);
   turn(m.chest,twist*.62+aim*.5-lag*.47,bend*.59);
   turn(m.head,m.look*.72-twist*.84+lag*.89-aim*.67,-bend*.66);
   if(arm&&(!TWOH10[r.wm10]||f.mage)){
    turn(m.arms[0],0,-arm*.54,-arm);
    turn(m.arms[1],0,-arm,arm*.74);
   }
   m.hips.updateWorldMatrix(true,true);
  }
  if(dt!==0&&budget.tier<2&&MOCAP588.st===2)history(K,m,dt);
  else if(budget.tier===2){m.B=null;m.ready=false;}
 }
 // Shared transient ribbon buffer. Absolute positions, one draw, no new lights.
 const geom=new THREE.BufferGeometry(),points=new THREE.BufferAttribute(new Float32Array(6*64*3),3),
  colors=new THREE.BufferAttribute(new Float32Array(6*64*3),3);
 geom.setAttribute('position',points.setUsage(THREE.DynamicDrawUsage));
 geom.setAttribute('color',colors.setUsage(THREE.DynamicDrawUsage));
 const ribbons=new THREE.Mesh(geom,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,depthWrite:false}));
 ribbons.visible=false;ribbons.frustumCulled=false;ribbons.castShadow=false;ribbons.renderOrder=31;/* zemin 30'da çizilir */
 const anchor=V(),tint=new THREE.Color();
 let count=0;
 function vertex(x,y,z){
  points.setXYZ(count,x,y,z);colors.setXYZ(count++,tint.r,tint.g,tint.b);
 }
 function strip(x,y,z,u,v,w,d){
  const a=d*Math.cos(.52),b=d*Math.sin(.52);
  vertex(x-a,y,z+b);vertex(x+a,y,z-b);vertex(u-a,v,w+b);
  vertex(u-a,v,w+b);vertex(x+a,y,z-b);vertex(u+a,v,w-b);
 }
 function strand(bone,len,width,offset,back,color,m,s,c){
  anchor.setFromMatrixPosition(bone.matrixWorld);
  let x=anchor.x+c*offset-s*back,y=anchor.y,z=anchor.z-s*offset-c*back;
  tint.setHex(color);
  for(let i=1;i<=5;i++){
   const f=i/5,h=f*f,side=m.sway*h*len,trail=(m.speed*.32+Math.abs(m.lag)*.34)*h*len;
   const u=anchor.x+c*(offset+side)-s*(back+trail),w=anchor.z-s*(offset+side)-c*(back+trail);
   const v=anchor.y-f*len+trail*.25;
   strip(x,y,z,u,v,w,width*(1-.58*f));
   x=u;y=v;z=w;
  }
 }
 function draw(K,m,p){
  count=0;
  const yaw=p.rig.yaw.rotation.y,s=Math.sin(yaw),c=Math.cos(yaw),witch=p.cls==='cadi';
  if(!budget.tier){
   // Existing cloth 407 owns the cape. The narrow ties follow the belt and nape.
   strand(m.hips,.32,.023,.19,-.119,witch?0x445078:0x643627,m,s,c);
   if(witch&&!p.eq?.helm)strand(m.head,.45,.031,.026,.151,0x33253e,m,s,c);
  }
  const f=p.act&&profiles.get(p.actSk);
  if(f&&m.charge>.01&&budget.tier<2){
   const power=m.charge;
   anchor.setFromMatrixPosition(m.hand.matrixWorld);
   const ice=p.actSk.el==='cold',electric=p.actSk.el==='light';
   tint.setHex(ice?0x99e5ff:electric?0xcda6ff:f.mage?0xff8e40:0xfad297);
   const n=budget.tier?6:12;
   for(let j=0;j<(f.mage?2:1);j++){
    let x=anchor.x,y=anchor.y,z=anchor.z;
    for(let i=1;i<=n;i++){
     const t=i/n,a=t*5+T*(ice?4:12)+j*Math.PI;
     const r=power*t*(electric?(i%2 ? .23 : .1):.17);
     const u=anchor.x+Math.sin(a)*r,v=anchor.y+r*(ice?-1:1.35),w=anchor.z+Math.cos(a)*r;
     strip(x,y,z,u,v,w,power*(ice?.018:.012)*(1-.6*t));
     x=u;y=v;z=w;
    }
   }
  }
  if(!count)return;
  geom.setDrawRange(0,count);points.needsUpdate=colors.needsUpdate=true;
  if(ribbons.parent!==scene)scene.add(ribbons);
  ribbons.visible=true;
 }
 const slots=Array.from({length:10},()=>({a:Q(),b:Q(),c:Q()}));
 let cursor=0,until=-1,lastPunch=-1,lastTone=-1;
 function hit(e,s,dmg,crit,o){
  if(!enabled()||NET.on||NET.cosm||!eligible(e)||!e.rig?.yaw||e.boss||e.lord||e.rise>0||
     !(dmg>0)||s?.cosm||s?.call||o?.fin436)return;
  const f=profiles.get(s?.sk);if(!f||!s.key||s.key!==f.id)return;
  let m=null;
  for(const slot of slots)if(slot.e===e){m=slot;break;}
  if(!m)m=slots[cursor++%slots.length];
  const angle=Math.atan2(e.x-P.x,e.z-P.z);
  m.e=e;m.zone=Z;m.start=T;m.angle=angle;m.region=f.region;
  m.power=f.kick*(crit?1.2:1)/Math.max(1,e.d?.sc||1);m.life=.16+.13*f.kick;
  m.sign=s.combo===1?-1:1;until=Math.max(until,T+m.life);
  if(f.kick>=1&&T-lastPunch>.32&&SET.shake!==false&&SET.his681!==false&&!o?.cue262){
   lastPunch=T;camPunch(Math.sin(angle),Math.cos(angle),MOBILE?.026:.055);
  }
  if(f.mage&&T-lastTone>.15&&SET.sound&&AU.ctx?.state==='running'&&AU.m){
   lastTone=T;
   const hz=s.sk.el==='light'?390:s.sk.el==='cold'?510:146;
   tone(hz,.095+.05*f.kick,'triangle',.024,hz*.44);
  }
 }
 ON.add('hit',hit,-27,'combat740');
 function before(){
  if(!enabled())return;
  const K=P.rig?.kg170,m=K?.combat740;
  if(m?.ok&&K.s.visible&&m.zone===Z&&m.time===T&&budget.tier<2&&!P.riding&&!P.roll&&!P.hurt)draw(K,m,P);
  if(until<0)return;
  for(const slot of slots){
   const e=slot.e;if(!e)continue;
   const u=(T-slot.start)/slot.life;
   if(u>=1||u<0||slot.zone!==Z||!eligible(e)||!e.rig?.yaw){slot.e=slot.zone=null;continue;}
   if(e.act||e.charging||e.ail?.frozen>0||!e.rig.root.visible||
      (budget.tier>0&&(e.x-P.x)**2+(e.z-P.z)**2>(budget.tier===2?25:64)))continue;
   const r=e.rig,dir=slot.angle-r.yaw.rotation.y;
   const w=Math.sin(Math.PI*Math.sqrt(u))*(1-u)*slot.power;
   const left=slot.region==='side'?slot.sign<0:Math.sin(dir)<0;
   const low=slot.region==='low';
   slot.body=r.chest||r.body||r.yaw;
   slot.limb=low?(left?r.legL:r.legR):(left?r.armL:r.armR);
   slot.head=budget.tier<2?r.head:null;
   slot.a.copy(slot.body.quaternion);
   slot.body.rotateX((low?.32:-.19)*w*Math.cos(dir));
   slot.body.rotateY(w*(slot.region==='side'?.39*slot.sign:.13*Math.sin(dir)));
   if(slot.limb){
    slot.b.copy(slot.limb.quaternion);
    slot.limb.rotateX((low?-.58:.32)*w);slot.limb.rotateZ((left?-1:1)*w*.24);
   }
   if(slot.head){
    slot.c.copy(slot.head.quaternion);
    slot.head.rotateX((slot.region==='high'?-.42:.13)*w);
   }
  }
  if(T>until)until=-1;
 }
 function restore(){
  ribbons.visible=false;
  if(until<0)return;
  for(const m of slots)if(m.body){
   m.head?.quaternion.copy(m.c);m.limb?.quaternion.copy(m.b);m.body.quaternion.copy(m.a);
   m.body=m.limb=m.head=null;
  }
 }
 // One nonblocking GPU sample every 16 draws, only where supported.
 // The existing profiler 632 takes priority and the FPS governor still owns DPR.
 let gl=null,ext=null,pending=null,frame=0,gpuMs=0;
 function sample(){
  if(++frame%16||window.KO632?.on||!enabled())return false;
  try{
   if(!gl){
    gl=renderer.getContext();
    ext=gl.createQuery&&gl.getExtension('EXT_disjoint_timer_query_webgl2');
   }
   if(!ext||gl.isContextLost())return false;
   if(pending){
    if(!gl.getQueryParameter(pending,gl.QUERY_RESULT_AVAILABLE))return false;
    gpuMs=gl.getParameter(ext.GPU_DISJOINT_EXT)?0:gl.getQueryParameter(pending,gl.QUERY_RESULT)/1e6;
    gl.deleteQuery(pending);pending=null;
   }
   if(gl.getQuery(ext.TIME_ELAPSED_EXT,gl.CURRENT_QUERY))return false;
   pending=gl.createQuery();
   if(!pending)return false;
   gl.beginQuery(ext.TIME_ELAPSED_EXT,pending);
   return true;
  }catch{ext=null;gpuMs=0;return false;}
 }
 renderer.domElement.addEventListener('webglcontextrestored',()=>{gl=ext=pending=null;gpuMs=0;});
 const render=renderer.render;
 renderer.render=function(sc,cam){
  if(sc!==scene||!enabled()||(!P?.rig?.kg170?.combat740&&until<0))return render.apply(this,arguments);
  const measuring=sample();
  if(!measuring&&budget.tier===2&&until<0)return render.apply(this,arguments);
  try{before();return render.apply(this,arguments);}
  finally{
   restore();
   if(measuring)gl.endQuery(ext.TIME_ELAPSED_EXT);
  }
 };
 function pressure(ms,level,crowd){
  const goal=FGOV.hz>0&&FGOV.hz<59?1000/FGOV.hz:16.67;/* 1112: 30 hedefinde 33 ms gecikme değildir */
  const tier=level>=3||ms>goal*1.58||crowd>52?2:
   level>=1||ms>goal*1.15||crowd>24?1:0;
  if(tier>=budget.tier){budget.good=0;budget.tier=tier;}
  else if(++budget.good>=10){budget.tier--;budget.good=0;}
 }
 function tick(dt){
  if(!enabled()){budget.zone=null;return;}
  if(!(dt>0))return;
  if(budget.zone!==Z){
   budget.zone=Z;budget.tier=budget.good=budget.clock=budget.wide=budget.wall=0;
   until=lastPunch=lastTone=-1;
   for(const m of slots)m.e=m.zone=null;
  }
  budget.clock-=dt;
  if(budget.clock<=0){
   budget.clock=.2;
   let n=0;
   for(const e of Z.enemies)if(eligible(e)&&e.rig?.root.visible&&(e.x-P.x)**2+(e.z-P.z)**2<144)n++;
   budget.gpuMs=gpuMs;
   pressure(Math.max(FGOV.ema,gpuMs*1.22),FGOV.lv,n);
   const x=P.x,z=P.z;
   const width=wallDist10(Z,x,z,-1,0)+wallDist10(Z,x,z,1,0);
   const depth=wallDist10(Z,x,z,0,1)+wallDist10(Z,x,z,0,-1);
   budget.wall=Math.min(width,depth)<=3?1:0;
  }
  budget.wide+=(budget.wall-budget.wide)*(1-Math.exp(-dt*4));
  if(CAM7.zone===Z&&SET.shake!==false&&SET.his681!==false&&!NET.on&&budget.wide>.01){
   CAM7.m+=Math.max(0,1.075-CAM7.m)*budget.wide*(1-Math.exp(-dt*6));
   CAM7.x*=Math.exp(-dt*3*budget.wide);
  }
 }
 XTICK.push(tick);
 return {profiles,pose,velocityCost,hit,before,restore,pressure,budget,tick,ribbons};
})();
