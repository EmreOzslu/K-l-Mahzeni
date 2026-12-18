// Beta session visuals only; do not enter movement, damage or reward simulation.
const AshSync=(()=>{
 const MOVE=Object.freeze({idle:0,dash:1,skillDash:2,backflip:3,leap:4,jump:5});
 const now=()=>performance.now(),clamp1=n=>Math.max(0,Math.min(1,n)),finite=Number.isFinite;
 const clean=(m)=>{
  if(!Array.isArray(m)||m.length!==5||!m.every(finite)||!Number.isInteger(m[0])||m[0]<0||m[0]>5||
     !Number.isSafeInteger(m[1])||m[1]<0||m[1]>2147483647||m[2]<0||m[2]>1||m[3]<.08||m[3]>2||m[4]<0||m[4]>1)return null;
  return m;
 };
 function classify(p){
  if(!p||p.dead)return [0,0,.34,0];
  if(p.dashS)return [p.dashS.back?3:2,clamp1(1-p.dashS.t/.24),.24,0];
  if(p.leap)return [4,clamp1((p.leap.a||0)/(p.leap.d||.55)),.55,0];
  if(p.jump)return [5,0,.32,0];
  if(p.roll>0)return [1,clamp1(1-p.roll/.34),.34,0];
  return [0,0,.34,0];
 }
 function poseBounds(a){return Array.isArray(a)&&a.length>=16&&a.length<=600&&a.length%4===0&&a.every(x=>Number.isInteger(x)&&x>=-2047&&x<=2047);}
 function within(distance,visible,party=false){return distance<=(party?(visible?69:60):(visible?55:45));}
 function ahead(current,incoming){return current==null||incoming>current;}
 function delay(age){return Math.min(.55,Math.max(0,age*.001));}
 if(typeof THREE==='undefined')return {MOVE,clean,classify,poseBounds,within,ahead,delay};
 const target=new THREE.Quaternion(), pos=new THREE.Vector3();
 let prior=0,counter=0,lastActor=null,localZone='',stickyUntil=0,stickyId=-1,cache=null,lastPose=0;
 const stamp=(p,zone)=>{
  const [kind,phase,duration]=classify(p),t=now();
  if(lastActor!==p||localZone!==zone){prior=0;lastActor=p;localZone=zone;stickyUntil=0;cache=null;}
  if(kind!==prior){if(kind){counter=(counter+1)%2147483647;stickyId=counter;stickyUntil=t+1150;}prior=kind;}
  return [kind,counter,phase,duration,t<stickyUntil&&stickyId===counter?1:0];
 };
 function source(p,zone,includePose=true){
  const mt=stamp(p,zone),t=now(),r=p?.rig,K=r?.kg170;
  if(!includePose||!K?.bones||K.bones.length>150)return {mt};
  if(!cache||cache.r!==r||t-lastPose>=70){
   cache={r,pose:K.bones.flatMap(e=>e.b.quaternion.toArray().map(n=>Math.max(-2047,Math.min(2047,Math.round(n*2047))))),
    pg:K.s.position.toArray().map(n=>Math.round(n*1000)/1000),
    gb:['armor','helm','gloves','boots','weapon','belt','amulet'].reduce((n,k,i)=>n+(p.eq?.[k]?1<<i:0),0)+(p.eq?.armor?.il===1&&p.eq.armor.rar===0?128:0)};
   lastPose=t;
  }
  return {mt,pose:cache.pose,pg:cache.pg,gb:cache.gb};
 }
 function queueFX(r,m,dt){
  if(!m||!m[0])return;
  const id=m[1];if(r.ashFxId===id)return;
  // Lateness cap avoids playing a fresh burst well after the action ended.
  if(m[2]>.86){r.ashFxId=id;return;}
  r.ashFxId=id;
  const c=r.cls==='cadi'?0x96dcff:0xf5cb82;
  if(m[0]===1||m[0]===2||m[0]===3){
   // Cosmetic effects only. Never replay an ability or move the local player.
   ringFx(r.x,r.z,c,.24,r.cls==='cadi'?1.26:.94,.21);
   if(typeof vSprite==='function')vSprite(r.x,.55,r.z,'flare_01',c,r.cls==='cadi'?1.15:.72,.14);
  }
 }
 function accept(r,m){
  const mt=clean(m.mt);
  if(mt){
   if(r.ashMT?.[1]!==mt[1]||r.ashMT[0]!==mt[0])r.ashPivot=null;
   r.ashMT=mt;r.ashReceived=now();if(mt[0]===1&&!m.a){r.la=null;r.lt=0;r.lt0=0;}
  }else if(!r.ashReceived||now()-r.ashReceived>1600){
   r.ashMT=m.ro>0?[1,0,clamp1(m.ro),.34,0]:null;r.ashReceived=now();
  }
  if(poseBounds(m.pose)){r.ashPose=m.pose;r.ashPoseT=now();
   if(Array.isArray(m.pg)&&m.pg.length===3&&m.pg.every(x=>finite(x)&&Math.abs(x)<=3))r.ashPG=m.pg;
  }
  if(Number.isInteger(m.gb)&&m.gb>=0&&m.gb<=255)r.gear=m.gb;
 }
 function attach(r){
  const g=r.rig;
  if(!g||g.kg170||g.ashLoading||typeof KG170==='undefined'||!KG170.URL[r.cls]||!on170())return;
  g.ashLoading=true;const cls=r.cls;
  load170(cls,()=>{if(r.rig===g&&g.root.parent&&r.cls===cls)try{att170(g,cls);}catch{}});
 }
 const local={ashFxId:null};
 function localFx(p,zone){if(!p||p.dead)return;local.x=p.x;local.z=p.z;local.cls=p.cls;queueFX(local,stamp(p,zone),0);}
 const slots=['armor','helm','gloves','boots','weapon','belt','amulet'];
 function render(r,dt){
  if(!r?.rig?.root.visible||!r.rig.root.parent)return;
  attach(r);const g=r.rig,K=g.kg170,t=now(),mt=r.ashMT;
  const fresh=mt&&t-r.ashReceived<1100;
  if(fresh&&mt[0])queueFX(r,mt,dt);
  if(K){
   hide170(g.root,K,g);
   const exact=r.ashPose?.length===K.bones.length*4&&t-r.ashPoseT<700;
   if(!exact)u170(g);
   if(K.gearBrorest!==r.gear||!exact){
    if(Number.isInteger(r.gear)){const e={};slots.forEach((k,i)=>{if(r.gear&(1<<i))e[k]={il:k==='armor'&&r.gear&128?1:2,rar:0};});
     look170(K.parts,K.kafes,e,false);if(g.weapon)g.weapon.visible=!!e.weapon;
    }else if(g.weapon)g.weapon.visible=true;
    K.gearBrorest=r.gear;
   }
   if(exact){
    for(let i=0,j=0;i<K.bones.length;i++,j+=4){
     target.set(r.ashPose[j]/2047,r.ashPose[j+1]/2047,r.ashPose[j+2]/2047,r.ashPose[j+3]/2047);
     if(target.lengthSq()>.4)K.bones[i].b.quaternion.slerp(target.normalize(),1-Math.exp(-Math.max(.001,dt)*30));
    }
    if(r.ashPG){pos.set(...r.ashPG);K.s.position.lerp(pos,1-Math.exp(-Math.max(.001,dt)*24));}
    K.s.updateMatrixWorld(true);return;
   }

  }
 }
 function motion(r,dt){
  const m=r.ashMT,g=r.rig;if(!m||!g||r.dead||!g.body)return;
  const elapsed=delay(now()-r.ashReceived),u=clamp1(m[2]+elapsed/m[3]);
  // No 360° body rotation for the standard dash, even with lost pose packets.
  const t=m[0]&&elapsed<.52?Math.sin(u*Math.PI):0;
  if(m[0]===3&&t>0)g.body.rotation.x=-2*Math.PI*u;
  else g.body.rotation.x=(m[0]===1||m[0]===2?-.22:m[0]===4?-.13:0)*t;
  g.body.scale.set(1,1,1);g.yaw.position.set(0,0,0);
 }
 return {MOVE,clean,classify,poseBounds,within,ahead,delay,source,accept,attach,render,motion,localFx};
})();
