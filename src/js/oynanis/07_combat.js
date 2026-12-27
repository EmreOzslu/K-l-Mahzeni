/* ================= SAVAŞ: mermiler, düşman doğuşu (spawnEnemy/spawnZone), düşman yapay zekâsı, patron kalıpları, durum etkileri, beceri kullanımı (useSkill), vuruş (dealHit) ================= */
const PROJ=[],TIMERS=[];
function after(t,fn){TIMERS.push({t,fn,z:Z});}
function updateTimers(dt){for(let i=TIMERS.length-1;i>=0;i--){const o=TIMERS[i];o.t-=dt;if(o.t<=0){TIMERS.splice(i,1);if(o.z===Z)try{o.fn();}catch(e){console.error(e);}}}}
function zoneMul(z){const a=z.alvl-1,Ti=TIERS[P.tier],m=z.mods||{},dp=z.depth||1,pm=typeof partyMul==='function'?partyMul():1;return{hp:(1+.3*a+.02*a*a)*Ti.hp*(1+(m.mlife||0)/100)*dp*pm,dmg:(1+.17*a+.005*a*a)*Ti.dmg*(1+(m.mdmg||0)/100)*Math.pow(dp,.62)*Math.sqrt(pm),spd:1+(m.mspd||0)/100};}

/* ---------- flow field ---------- */
let FLOW=null,flowT=0,flowQueue07=null;
// Flow field is immutable between rebuilds. Cache direction (not position/vector) in original priority order.
let flowDirCache07=null,flowDirEpoch07=1,flowDirField07=null,flowDirWidth07=0;
const flowDX07=[1,-1,0,0,1,1,-1,-1],flowDZ07=[0,0,1,-1,1,-1,1,-1];
function updateFlow(dt){flowT-=dt;if(flowT>0||!Z||Z.kind==='town')return;flowT=.4;const W=Z.W,H=Z.H;if(!flowDirCache07||flowDirCache07.length!==W*H)flowDirCache07=new Uint32Array(W*H);if(++flowDirEpoch07===0x10000000){flowDirEpoch07=1;flowDirCache07.fill(0);}if(!FLOW||FLOW.length!==W*H)FLOW=new Int16Array(W*H);FLOW.fill(9999);flowDirField07=FLOW;flowDirWidth07=W;
 const sx=Math.floor(P.x),sy=Math.floor(P.z);if(cellAt(Z,sx,sy)!==0)return;if(!flowQueue07||flowQueue07.length!==W*H)flowQueue07=new Int32Array(W*H);const q=flowQueue07;let h=0,t=0;q[t++]=sy*W+sx;FLOW[sy*W+sx]=0;
 while(h<t){const c=q[h++],cx=c%W,cy=(c/W)|0,d=FLOW[c];if(d>40)continue;
  for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k];const nx=cx+ax,ny=cy+ay;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(Z.grid[n]!==0||FLOW[n]<=d+1)continue;
   if(ax&&ay&&(Z.grid[cy*W+nx]!==0||Z.grid[ny*W+cx]!==0))continue;FLOW[n]=d+1;q[t++]=n;}}}
function flowDir(e){const W=Z.W,cx=Math.floor(e.x),cy=Math.floor(e.z),cell=cy*W+cx;
 const ok=flowDirCache07&&FLOW===flowDirField07&&W===flowDirWidth07&&cx>=0&&cx<W&&cy>=0&&cy<Z.H&&cell<FLOW.length;
 const word=ok?flowDirCache07[cell]:0;let code=0;
 if(ok&&(word>>>4)===flowDirEpoch07)code=word&15;
 else{
  let best=FLOW?FLOW[cell]:9999;
  for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k];const n=(cy+ay)*W+cx+ax;if(n<0||n>=FLOW.length)continue;if(FLOW[n]<best){best=FLOW[n];code=k+1;}}
  if(ok)flowDirCache07[cell]=(flowDirEpoch07<<4)|code;
 }
 if(!code)return null;const bx=flowDX07[code-1],by=flowDZ07[code-1],tx=cx+bx+.5,ty=cy+by+.5,l=Math.hypot(tx-e.x,ty-e.z)||1;return[(tx-e.x)/l,(ty-e.z)/l];}

/* ---------- enemies ---------- */
const barGeo=new THREE.PlaneGeometry(1,.08).translate(.5,0,0),barBg=new THREE.MeshBasicMaterial({color:0x140000,depthTest:false,transparent:true,opacity:.85});
const barMats={0:new THREE.MeshBasicMaterial({color:0xc82020,depthTest:false,transparent:true}),1:new THREE.MeshBasicMaterial({color:0x5a6aff,depthTest:false,transparent:true}),2:new THREE.MeshBasicMaterial({color:0xe8c020,depthTest:false,transparent:true}),3:new THREE.MeshBasicMaterial({color:0xff6020,depthTest:false,transparent:true}),stun:new THREE.MeshBasicMaterial({color:0xf0e8c0,depthTest:false,transparent:true})};
// Solo story encounters: length comes from life, not more damage or shorter tells.
function paceLife07(z,rar,o={},role=''){
 if(NET.on||!realFloor(z)||!Number.isInteger(z.floor)||z.floor<1||z.prolog10||
    o.summon||o.ally||o.breach||o.ev||z.drill416||z.trial||z.wave)return 1;
 if(role==='handGuard')return z.hand557&&(P.tier||0)>0?(z.floor===1?1.20:z.floor===2?1.23:1):1;
 if(z.hand557||(!o.boss&&rar!==2))return 1;
 if(o.boss)return z.floor<=5?1.42:1.50;
 return role==='guard'?1.35:(z.floor<=5?1.22:1.30);
}
function controlLife07(e){return e.paceLife07?e.max/e.paceLife07:e.max;}
function spawnEnemy(z,t,x,y,rar,o){o=o||{};const d=o.boss?BOSS[t]:ENEMY[t];if(!d)return null;const zm=zoneMul(z);const sz=rar===2?1.15:rar===1?1.06:1;
 const rig=buildRig({rig:d.rig,col:d.col,skin:d.skin,eye:d.eye,sc:(d.sc||1)*sz,pose:d.pose,horns:d.horns,bow:d.bow,crown:d.crown,bloat:d.bloat,tusks:d.tusks,antlers:d.antlers,wpn:d.wpn==='sword'?'great':d.wpn||(t==='caster'||t==='shade'?'staff':(t==='brute'?'mace':null)),wcol:d.eye});
 if(d.wpn==='staff'||t==='caster'||t==='shade')rig.holdStaff=1;rig.root.position.set(x,0,y);z.group.add(rig.root);
 const hpm=rar===3?1:rar===2?3.5:rar===1?1.8:1;
 const e={t,d,rig,x,z:y,r:.32*(d.sc||1)*sz,hp:d.hp*zm.hp*hpm*(o.hpMul||1),dmg:d.dmg*zm.dmg*(rar===2?1.35:rar===1?1.12:1),spd:d.spd*zm.spd*R(.92,1.08),rar,aff:[],name:d.n,
  res:Object.assign({phys:0,fire:0,cold:0,light:0},d.res||{}),ail:{ign:0,ignD:0,frz:0,frozen:0,shock:0,stunB:0,stunned:0,vuln:0},aggro:!!o.aggro,cd:R(.5,1.5),act:null,actT:0,actDur:0,
  face:R(0,6),flash:0,hurt:0,dead:0,boss:!!o.boss,breach:!!o.breach,ev:!!o.ev,summon:!!o.summon,xpm:o.xpm==null?1:o.xpm,tm:{sk:R(2,5),lane:z.enemies.length%2?1:-1},kb:[0,0]};
 const pace=t==='pvpd'?1:paceLife07(z,rar,o,o.paceGuard07?'guard':'');
 if(pace!==1){e.hp*=pace;e.paceLife07=pace;}
 e.max=e.hp;
 if(rar===1&&o.aff)e.aff=o.aff.slice();
 if(rar===2){e.aff=shuffle(Object.keys(ELITE)).slice(0,RI(2,3));e.name=pick(RN1)+' '+pick(RN2);}
 if(o.boss)e.name=d.n;
 if(e.aff.includes('hiz'))e.spd*=1.45;if(e.aff.includes('dirc'))for(const k in e.res)e.res[k]+=35;
 const mm=z.mods||{};if(mm.fireAdd)e.fireAdd=mm.fireAdd/100;
 if(rar===1||rar===2){const rr=new THREE.Mesh(FXG.ring,new THREE.MeshBasicMaterial({color:rar===2?0xffd84a:0x6a7aff,transparent:true,opacity:.75,depthWrite:false}));rr.rotation.x=-Math.PI/2;rr.position.y=.03;rr.scale.setScalar(.7*(d.sc||1)*sz);rig.root.add(rr);}
 if(e.breach){rig.mats.forEach(m=>{m.emissive&&m.emissive.setHex(0x5a1080);});}
 if(!o.boss){const bar=new THREE.Group(),bg=new THREE.Mesh(barGeo,barBg),fg=new THREE.Mesh(barGeo,barMats[rar]||barMats[0]),sb=new THREE.Mesh(barGeo,barMats.stun);
  bg.renderOrder=20;fg.renderOrder=21;sb.renderOrder=21;fg.position.z=.001;sb.position.set(0,-.07,.001);sb.scale.set(0,.45,1);bar.add(bg,fg,sb);
  bar.position.set(-.45,(d.rig==='golem'?2.2:1.8)*(d.sc||1)*sz+.15,0);bar.scale.x=.9;bar.visible=false;rig.root.add(bar);e.bar=bar;e.fg=fg;e.sb=sb;}
 z.enemies.push(e);netOnSpawn(z,e);return e;}
function spawnZone(z){if(z.kind==='town'||z.boss)return;const h8=ON.has('havuz')?ON.first('havuz',z,ACTS[z.act].mobs):0,A=h8?Object.assign({},ACTS[z.act],{mobs:h8}):ACTS[z.act]/* 1078: nüfusa göre ağırlıklı düşman havuzu */,m=z.mods||{};
 z.rooms.forEach((r,i)=>{if(i===0)return;let n=RI(3,6)+Math.floor(Math.min(z.alvl,30)/9);n=Math.min(13,Math.round(n*1.6*(1+(m.packs||0)/100)*(1+Math.min(.3,(z.ff||0)*.006))));if(r===z.exitRoom)n+=2;if(z.enemies.length>(LOW?110:150))return;
  const magic=chance(.18),aff=magic?[pick(['vamp','hiz','ates','dirc','kalkan'])]:null,mainT=pick(A.mobs);
  for(let k=0;k<n;k++){const p=randIn(z,r);if(!p)continue;spawnEnemy(z,chance(.65)?mainT:packPick266(A.mobs,mainT),p.x,p.z,magic?1:0,{aff});}});
 const nr=RI(1,2)+(m.rares||0)+(z.alvl>10?1:0);
 for(let i=0;i<nr;i++){const r=pick(z.rooms.slice(1)),p=randIn(z,r);if(!p)continue;const t=pick(A.mobs);spawnEnemy(z,t,p.x,p.z,2);for(let k=0;k<2;k++){const q=randIn(z,r);if(q)spawnEnemy(z,t,q.x,q.z,1,{aff:['hiz']});}}
 if(z.kind==='dungeon'){const er=z.exitRoom;const p=randIn(z,er,1.5)||{x:er.cx+.5,z:er.cy+.5};const big=A.mobs.filter(m=>ENEMY[m]&&(ENEMY[m].sc||1)>=1.1);const t=pick(big.length?big:A.mobs);
  const g=spawnEnemy(z,t,p.x,p.z,2,{hpMul:1.8+(z.ff||1)*.02,paceGuard07:true}/* denge-15 · 9: önce 2.2+ff*.04 */);if(g){g.guard=1;g.name='Kat Bekçisi · '+g.name;g.rig.root.scale.setScalar(1.3);g.r*=1.3;g.dmg*=1.15;g.xpm=(g.xpm||1)*3;}
  for(let k=0;k<3;k++){const q=randIn(z,er);if(q)spawnEnemy(z,t,q.x,q.z,1);}}
 if(z.kind==='map'){const er=z.exitRoom,bk=ACTS[z.act].boss;const p=randIn(z,er,2)||{x:er.cx+.5,z:er.cy+.5};const b=spawnEnemy(z,bk,p.x,p.z,3,{boss:true,hpMul:.55});b.mapBoss=1;}
}
function aggro(e){if(e.aggro)return;e.aggro=true;for(const o of Z.enemies)if(!o.aggro&&!o.dead){const dx=o.x-e.x,dz=o.z-e.z;if(Math.abs(dx)>6||Math.abs(dz)>6)continue;if(Math.hypot(dx,dz)<6)o.aggro=true;}}
/* Only actual equal Three Color values can skip a redundant emissive write.
   Compare components, not a per-rig timestamp: materials may be shared or
   changed by a different effect. Respect the renderer's current colour mode. */
const EMIT07={mode:null,fn:null,convert:null,pal:new Map()};
function enemyGlow07(r,hex){
 const cm=THREE.ColorManagement,mode=cm?.legacyMode,fn=THREE.Color.prototype.setHex,convert=cm?.toWorkingColorSpace;
 if(EMIT07.mode!==mode||EMIT07.fn!==fn||EMIT07.convert!==convert){EMIT07.mode=mode;EMIT07.fn=fn;EMIT07.convert=convert;EMIT07.pal.clear();}
 let wanted=null;
 const mats=r.mats,n=mats.length;for(let i=0;i<n;i++){if(!(i in mats))continue;const c=mats[i].emissive;if(!c)continue;
  // Custom materials retain the original method call, even on equal RGB.
  if(c.constructor!==THREE.Color||c.setHex!==fn){c.setHex(hex);continue;}
  if(!wanted){wanted=EMIT07.pal.get(hex);if(!wanted){wanted=new THREE.Color().setHex(hex);EMIT07.pal.set(hex,wanted);}}
  if(!Object.is(c.r,wanted.r)||!Object.is(c.g,wanted.g)||!Object.is(c.b,wanted.b))c.setHex(hex);
 }
}
function enemyAct(e,act,dur){e.actStamp=(e.actStamp||0)+1;e.act=act;e.actT=0;e.actDur=dur;e.hitDone=0;}
function shootAt(e,kind,spdP,dmgM){const lead=.35,tx=P.x+(INP.mv.x*ST.move*lead),tz=P.z+(INP.mv.z*ST.move*lead);const a=Math.atan2(tx-e.x,tz-e.z);
 spawnProj({kind,x:e.x+Math.sin(a)*.5,z:e.z+Math.cos(a)*.5,y:1.1*(e.d.sc||1),ang:a,spd:spdP||7.5,life:2.4,own:'e',dmg:e.dmg*(dmgM||1),el:e.d.el,src:e,r:.25});}
function updateEnemies(dt){const L=Z.enemies;let SW=null;const unswap=()=>{if(SW){P.x=SW.x;P.z=SW.z;P.dead=SW.d;NET.tg=null;SW=null;}};
 try{for(let i=L.length-1;i>=0;i--){unswap();const e=L[i];if(e.boss)BOSSPREP285?.undo(e.rig);
  if(NET.on&&NET.host&&!e.dead&&Object.keys(NET.remote).length){const r=nearestPlayerFor(e);if(r){SW={x:P.x,z:P.z,d:P.dead};P.x=r.x;P.z=r.z;P.dead=false;NET.tg=r;}}
  if(e.dead){e.dead+=dt;if(e.gone&&e.dead>.1){Z.group.remove(e.rig.root);disposeRig(e.rig);L.splice(i,1);continue;}const k=Math.min(1,e.dead/.35);if(e.rig.gm)gmEnemy(e,dt,0);else e.rig.body.rotation.x=-easeOut(k)*1.45;
   if(e.dvx||e.dvz){moveEnt(e,e.dvx*dt,e.dvz*dt,e.r);e.dvx*=1-dt*5;e.dvz*=1-dt*5;e.rig.root.position.x=e.x;e.rig.root.position.z=e.z;}
   if(e.ash){e.rig.body.scale.y=Math.max(.05,e.rig.body.scale.y-dt*.5*(e.rig.sc||1));if(chance(.3))PA.emit(e.x+R(-.3,.3),.4,e.z+R(-.3,.3),0,R(.5,1.5),0,.6,.08,pick(C_FIRE),-.3,0,0);}
   if(e.dead>2.2){e.rig.root.position.y=-(e.dead-2.2)*.3;}if(e.dead>4){Z.group.remove(e.rig.root);disposeRig(e.rig);L.splice(i,1);}continue;}
  const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz)||.001;const vis=d<36||e.boss;e.rig.root.visible=vis;if(!vis)continue;
  if(e.rise){e.rig.root.position.y=Math.min(0,e.rig.root.position.y+dt*1.8);if(chance(.3))smoke(e.x,.1,e.z,1,[.15,.12,.1]);if(e.rig.root.position.y>=0)e.rise=0;else continue;}
  ailTick(e,dt);if(e.dead)continue;
  e.flash-=dt;e.hurt=Math.max(0,e.hurt-dt*4);e.cd-=dt;if(e.sq>0){if(e.bs==null)e.bs=e.rig.root.scale.x;e.sq=Math.max(0,e.sq-dt*7);const k=Math.sin(e.sq*Math.PI)*.5;e.rig.root.scale.set(e.bs*(1+k*.16),e.bs*(1-k*.14),e.bs*(1+k*.16));}
  const cc=e.ail.frozen>0||e.ail.stunned>0;let mvSpd=0;
  let slow=1-Math.min(.5,e.ail.frz*.6);if(ST.chillAura&&d<4.5)slow*=.7;if(e.ail.cslow>0)slow*=.6;
  if(cc){e.act=null;}
  else if(isPuppet(e)){mvSpd=puppetStep(e,dt);}
  else if(!P.dead&&!(Z.kind==='town')){
   if(!e.aggro&&(d<8.5||(e.boss&&d<14))){e.tm.al=(e.tm.al||0)-dt;if(e.tm.al<=0){e.tm.al=.3;if(losClear(e.x,e.z,P.x,P.z))aggro(e);}}
   if(e.aggro){eliteTick(e,dt,d);
    if(e.boss)mvSpd=bossAI(e,dt,d,dx,dz,slow);
    else mvSpd=basicAI(e,dt,d,dx,dz,slow);}
   else{e.tm.w=(e.tm.w||0)-dt;if(e.tm.w<=0){e.tm.w=R(2,5);e.tm.wa=chance(.5)?R(0,6.28):null;}if(e.tm.wa!=null){moveEnt(e,Math.sin(e.tm.wa)*.6*dt,Math.cos(e.tm.wa)*.6*dt,e.r);e.face=e.tm.wa;mvSpd=.6;}}
  }
  if(!isPuppet(e)&&(e.kb[0]||e.kb[1])){moveEnt(e,e.kb[0]*dt,e.kb[1]*dt,e.r);e.kb[0]*=1-dt*9;e.kb[1]*=1-dt*9;if(Math.abs(e.kb[0])+Math.abs(e.kb[1])<.05)e.kb[0]=e.kb[1]=0;}
  if(d<14)for(const o of (SG6.on?sgNear6(e):L)){if(o===e||o.dead)continue;const ox=e.x-o.x,oz=e.z-o.z;if(Math.abs(ox)>1.5||Math.abs(oz)>1.5)continue;const od=Math.hypot(ox,oz),mn=e.r+o.r+.05;if(od<mn&&od>.001){const p=(mn-od)*.5;moveEnt(e,ox/od*p,oz/od*p,e.r);}}
  // Yapay zekâ adımından sonraki gerçek konum; aynı noktada yön yine tanımlı.
  if(dt>0&&d<e.r+.8){
   const ox=e.x-P.x,oz=e.z-P.z,contact=e.r+.32;
   if(!(Math.abs(ox)>contact||Math.abs(oz)>contact)){const gap=Math.hypot(ox,oz);if(gap<contact){const push=(contact-gap)*.5,deg=Number.isFinite(e.face)?e.face:0;
    moveEnt(e,(gap>.0001?ox/gap:Math.sin(deg))*push,(gap>.0001?oz/gap:Math.cos(deg))*push,e.r);}}
  }
  const R0=e.rig;R0.root.position.set(e.x,R0.root.position.y,e.z);R0.yaw.rotation.y+=angDiff(e.face,R0.yaw.rotation.y)*Math.min(1,dt*10);
  enemyGlow07(R0,e.ail.frozen>0?0x3080b0:e.flash>.06?0xffffff:e.flash>0?0x803020:e.ail.shock>0&&Math.sin(T*30)>0?0x403060:e.breach?0x5a1080:e.ail.stunned>0?0x302810:0);
  if(!TEMAS272.held(e)&&!gmEnemy(e,dt,mvSpd)&&e.ail.frozen<=0)animRig(R0,e.ail.stunned>0?0:dt,{spd:mvSpd,act:e.act,actT:e.boss?(BOSSPREP285?.clock(e)??e.actT):e.actT,actDur:e.actDur,hurt:e.hurt,T});else if(R0.gm)gmFlash(R0,e.flash>.06?0xffffff:e.ail.frozen>0?0x3080b0:e.flash>0?0x803020:null);
  if(e.boss)BOSSPREP285?.apply(e,R0);
  if(e.ail.stunned>0&&chance(.15))PA.emit(e.x+R(-.3,.3),(1.9*(e.d.sc||1)),e.z+R(-.3,.3),R(-.5,.5),.3,R(-.5,.5),.4,.08,[1,1,.6],0,0,0);
  if(e.bar){e.bar.visible=e.hp<e.max||e.ail.stunB>0;if(e.bar.visible){e.fg.scale.x=Math.max(0,e.hp/e.max);e.sb.scale.x=Math.min(1,e.ail.stunB);e.bar.quaternion.copy(camera.quaternion);}}
  if(e.shieldT>0){e.shieldT-=dt;if(!e.shieldM){e.shieldM=new THREE.Mesh(FXG.sph,fadeMat(0xffe080,.25));e.shieldM.scale.setScalar(1.1*(e.d.sc||1));e.shieldM.position.y=.9*(e.d.sc||1);e.rig.root.add(e.shieldM);}e.shieldM.visible=true;}else if(e.shieldM)e.shieldM.visible=false;
 }}finally{unswap();}
}
function pickTarget(e,d){
 if(!Z.allies.length)return[P,d];
 let t=P,td=d,range=Math.min(6,td-1.2);
 if(range<=0)return[t,td];
 const x=e.x,z=e.z;
 for(const a of Z.allies){
  if(a.kind==='trap')continue;
  // A single axis beyond both legacy acceptance radii proves this ally cannot win.
  if(Math.abs(a.x-x)>range||Math.abs(a.z-z)>range)continue;
  const ad=dist(a.x,a.z,x,z);
  if(ad<td-1.2&&ad<6){t=a;td=ad;range=Math.min(6,td-1.2);if(range<=0)break;}
 }
 return[t,td];
}
function hitTarget(e,t,dmg,el){if(t===P)enemyHitPlayer(e,dmg,el,'attack');else{t.hp-=dmg*(t.kind==='totem'?0:1);if(t.rig)t.rig.root.children[0]&&0;sparks(t.x,1,t.z,[[.9,.8,.7]],4,2,.3,.08);}}
function basicAI(e,dt,d,dx,dz,slow){let[tg,td]=pickTarget(e,d);const tx=tg.x-e.x,tz=tg.z-e.z;const reach=e.d.reach*(e.d.sc||1)*(e.rar===2?1.1:1)+.3;let spd=0;const ai=e.d.ai;const hz=e.aff.includes('hiz')?1.35:1;
 if(e.act){e.actT+=dt*hz;if(e.onAct)e.onAct(dt,e.actT);
  if(!e.hitDone&&e.actT>=e.actDur*(e.hitAt||.55)){e.hitDone=1;
   if(ai==='ranged'||ai==='summoner'){if(e.act==='cast'&&ai==='summoner'&&e.sumNow){e.sumNow=0;}else shootAt(e,e.d.proj,e.d.proj==='arrow'?12:7.5);}
   else if(ai==='exploder'){}
   else if(!['slammer','leaper','charger'].includes(ai)||e.act==='claw'||e.act==='swing'||e.act==='bite'){if(td<reach+.6)hitTarget(e,tg,e.dmg,e.d.el);}}
  if(e.actT>=e.actDur){e.act=null;e.onAct=null;e.hitAt=null;e.cd=R(.9,1.4)/hz;}
  return e.moving||0;}
 e.face=Math.atan2(tx,tz);
 e.tm.lt=(e.tm.lt||0)-dt;if(e.tm.lt<=0){e.tm.lt=R(.2,.35);e.los=td<13&&losClear(e.x,e.z,tg.x,tg.z);}const los=e.los;
 if(ai==='ranged'||ai==='summoner'){
  if(ai==='summoner'){e.tm.sum=(e.tm.sum==null?R(1,3):e.tm.sum)-dt;if(e.tm.sum<=0&&d<11){e.tm.sum=R(6,8);const mine=Z.enemies.filter(o=>o.owner===e&&!o.dead).length;if(mine<4){enemyAct(e,'cast',.9);e.sumNow=1;sfx('summon');
    for(let k=0;k<2;k++){const a=R(0,6.28),x=e.x+Math.sin(a)*1.8,z=e.z+Math.cos(a)*1.8;if(blocked(x,z,.4))continue;ringFx(x,z,0x60ff80,.2,1.3,.6);decal(TEX.rune,x,z,1.6,0x60ff80,.6,1.5,true);
     after(.6,()=>{if(e.dead)return;const m=spawnEnemy(Z,'zombie',x,z,0,{summon:1,aggro:1,xpm:.4});if(m){m.owner=e;m.rig.root.position.y=-1;m.rise=1;}});}return 0;}}}
  if(los&&td<9.5){if(td<3.5&&e.cd>.3){
   // Retreat diagonally when cornered; never slide through dungeon walls.
   const ux=tx/(td||1),uz=tz/(td||1),s=e.spd*slow*dt;
   if(!blocked(e.x-ux*.65,e.z-uz*.65,e.r))mvAway(e,tx,tz,td||1,s);
   else{
    let lane=e.tm.lane||1;
    if(blocked(e.x+lane*uz*.55,e.z-lane*ux*.55,e.r))lane=-lane;
    e.tm.lane=lane;moveEnt(e,uz*lane*s,-ux*lane*s,e.r);
   }
   spd=e.spd;
  }else if(e.cd<=0){enemyAct(e,e.d.bow?'shoot':'cast',.7);}}
  else{chase(e,dx,dz,d,e.spd*slow*dt,los);spd=e.spd;}return spd;}
 if(ai==='blink'){e.tm.bl=(e.tm.bl||R(3,5))-dt;if(e.tm.bl<=0&&d>2.5&&d<11){e.tm.bl=R(3.5,5.5);blinkTo(e,P.x+R(-1.5,1.5),P.z+R(-1.5,1.5));}}
 if(ai==='leaper'){e.tm.lp=(e.tm.lp==null?R(1,2.5):e.tm.lp)-dt;if(e.tm.lp<=0&&d>2.8&&d<8.5&&los&&tg===P){e.tm.lp=R(3,4.5);const x1=P.x,z1=P.z,x0=e.x,z0=e.z;enemyAct(e,'claw',.75);e.hitAt=2;
   tele({shape:'circle',x:x1,z:z1,r:1.3,delay:.62,dmg:e.dmg*1.2,el:e.d.el,own:'e',src:e,col:0xff5030,onRes:()=>{smoke(x1,.1,z1,6);sfx('slam');shake(.12);}});
   e.onAct=(d2,at)=>{const k=clamp(at/.62,0,1);if(k<1){e.x=lerp(x0,x1,k);e.z=lerp(z0,z1,k);e.rig.root.position.y=Math.sin(k*Math.PI)*1.6;}else e.rig.root.position.y=0;};return 0;}}
 if(ai==='charger'){e.tm.ch=(e.tm.ch==null?R(1,2):e.tm.ch)-dt;if(e.tm.ch<=0&&d>3&&d<10&&los&&tg===P){e.tm.ch=R(4,6);const an=Math.atan2(dx,dz),len=Math.min(11,d+2);enemyAct(e,'bite',.6+len/14);e.hitAt=5;sfx('roar');
   tele({shape:'line',x:e.x,z:e.z,ang:an,len,w:1.5,warnKind264:'rush',delay:.65,dmg:e.dmg*1.5,el:'phys',own:'e',src:e,col:0xff4020});let moved=0;
   e.onAct=(d2,at)=>{if(at>.6&&moved<len){const st=d2*15;moved+=st;e.moving=7;moveEnt(e,Math.sin(an)*st,Math.cos(an)*st,e.r);smoke(e.x,.1,e.z,1,[.15,.12,.1]);}else e.moving=0;};return 0;}}
 if(ai==='exploder'){if(d<1.8&&!e.fuse){e.fuse=1;enemyAct(e,'claw',.9);e.hitAt=5;sfx('summon');const ex=e;
   tele({shape:'circle',x:e.x,z:e.z,r:2.3,delay:.85,dmg:e.dmg*1.6,el:'fire',own:'e',src:e,col:0xffa020,onRes:()=>{if(ex.dead)return;fireBurst(ex.x,.8,ex.z,1.6);sfx('boom');shake(.4);impactDecal(TEX.scorch,ex.x,ex.z,3.5,0xffffff,.9,20);
    for(const o of Z.enemies)if(o!==ex&&!o.dead&&dist(o.x,o.z,ex.x,ex.z)<2.3){o.hp-=ex.dmg;if(o.hp<=0)killEnemy(o);}ex.xpm=1;killEnemy(ex,null,{dx:0,dz:0,over:1,el:'fire',big:1});}});
   e.onAct=()=>{const s=1+Math.sin(T*30)*.06;e.rig.body.scale.setScalar((e.d.sc||1)*s*1.08);enemyGlow07(e.rig,Math.sin(T*25)>0?0x804000:0x200000);};return 0;}}
 let gx=dx,gz=dz,gd=d;if(tg!==P){gx=tx;gz=tz;gd=td;}
 if(ai==='flank'&&gd>reach&&tg===P&&los){
  const a=(e.tm.lane||1)*.86*clamp((gd-reach)/2,0,1),sn=Math.sin(a),cs=Math.cos(a);
  const x=dx*cs+dz*sn,z=dz*cs-dx*sn;
  if(!blocked(e.x+x*.72/d,e.z+z*.72/d,e.r)){gx=x;gz=z;}
 }
 if(gd>reach){chase(e,gx,gz,Math.hypot(gx,gz)||1,e.spd*slow*dt,los);spd=e.spd;}
 else if(e.cd<=0){
  if(ai==='slammer'){enemyAct(e,'slam',1);const a=e.face,sx=e.x+Math.sin(a)*1.1*(e.d.sc||1),sz=e.z+Math.cos(a)*1.1*(e.d.sc||1);
   tele({shape:'circle',x:sx,z:sz,r:1.7*(e.d.sc||1)*.8,delay:.62,dmg:e.dmg*1.35,el:e.d.el,own:'e',src:e,onRes:()=>{shake(.2);smoke(sx,.1,sz,6,null,.3,.6,SURFACE_HAZE276);impactDecal(TEX.crack,sx,sz,2,0xffffff,.7,12);sfx('slam');for(const a2 of Z.allies)if(dist(a2.x,a2.z,sx,sz)<1.6)hitTarget(e,a2,e.dmg,e.d.el);}});}
  else enemyAct(e,e.rig.kind==='beast'?'bite':(e.rig.weapon?'swing':'claw'),.55);}
 return spd;}
function chase(e,dx,dz,d,step,los){if(los&&d<12){moveEnt(e,dx/d*step,dz/d*step,e.r);return;}const f=FLOW&&flowDir(e);if(f){moveEnt(e,f[0]*step,f[1]*step,e.r);e.face=Math.atan2(f[0],f[1]);}else moveEnt(e,dx/d*step,dz/d*step,e.r);}
function mvAway(e,dx,dz,d,step){moveEnt(e,-dx/d*step,-dz/d*step,e.r);}
function blinkTo(e,x,z){if(blocked(x,z,e.r))return;sparks(e.x,1,e.z,[[.8,.6,1]],14,3,.5,.12,0);smoke(e.x,.5,e.z,4,[.2,.1,.25]);e.x=x;e.z=z;sparks(x,1,z,[[.8,.6,1]],14,3,.5,.12,0);sfx('tele');}
function eliteTick(e,dt,d){if(!e.aff.length)return;const t=e.tm;
 if(e.aff.includes('buz')){t.buz=(t.buz||R(2,4))-dt;if(t.buz<=0&&d<11){t.buz=R(5,7);for(let i=0;i<3;i++){const x=P.x+R(-2.5,2.5),z=P.z+R(-2.5,2.5);tele({shape:'circle',x,z,r:1.5,delay:1.1,dmg:e.dmg*.9,el:'cold',own:'e',src:e,col:0x60c0ff,onRes:()=>frostBurst(x,.3,z,.8)});}}}
 if(e.aff.includes('ates')){t.ates=(t.ates||0)-dt;if(t.ates<=0){t.ates=.7;hazard({x:e.x,z:e.z,r:.75,t:4,dps:e.dmg*.45,el:'fire',own:'e',kind:'fire'});}}
 if(e.aff.includes('kalkan')){t.kal=(t.kal||R(3,6))-dt;if(t.kal<=0){t.kal=R(8,10);e.shieldT=2.5;sfx('shield');}}
 if(e.aff.includes('isin')){t.isin=(t.isin||R(3,5))-dt;if(t.isin<=0&&d>3&&d<13){t.isin=R(5,7);const a=R(0,6.28);blinkTo(e,P.x+Math.sin(a)*1.6,P.z+Math.cos(a)*1.6);}}
}
function bossAI(e,dt,d,dx,dz,slow){const t=e.tm;if(e.phT>0){e.phT-=dt;e.shieldT=Math.max(e.shieldT||0,.1);if(chance(.5))PA.emit(e.x+R(-1,1),R(.2,3),e.z+R(-1,1),0,2,0,.5,.4,[[1,.3,.15]],-.2,1,-.5);return 0;}
 if(!e.ph2&&e.hp<e.max*.5){e.ph2=1;bossPhase(e,2);}
 if(!e.ph3&&e.hp<e.max*.22){e.ph3=1;bossPhase(e,3);after(1.4,()=>{if(!e.dead)doPattern(e,'summon',d,dx,dz);});}
 if(e.act){e.actT+=dt;if(e.onAct)e.onAct(dt,e.actT);if(e.actT>=e.actDur){e.act=null;e.onAct=null;}return e.charging?e.spd*4:0;}
 e.face=Math.atan2(dx,dz);let spd=0;
 if(d>2.8){chase(e,dx,dz,d,e.spd*slow*dt,true);spd=e.spd;}
 t.pat=(t.pat==null?1.5:t.pat)-dt;
 if(t.pat<=0){
  const pool=e.d.pat;let p=pick(pool);
  if(p===t.previous277&&!t.retry277){
   const start=pool.indexOf(p);
   for(let i=1;i<pool.length&&p===t.previous277;i++)p=pool[(start+i)%pool.length];
  }
  if(doPattern(e,p,d,dx,dz)){
   t.previous277=p;t.retry277=false;t.pat=(e.ph3?1.1:e.ph2?1.5:2.3)*R(.85,1.15);
  }else{t.retry277=true;t.pat=.3;}
 }
 return spd;}
function doPattern(e,p,d,dx,dz){const a=Math.atan2(dx,dz),el=e.d.el,dm=e.dmg,col=el==='fire'?0xff5020:el==='cold'?0x50a0ff:el==='light'?0xc060ff:0xff3020,sc=e.d.sc||2;
 switch(p){
  case'cleave':if(d>4.5)return false;enemyAct(e,'swing',.95);tele({shape:'cone',x:e.x,z:e.z,r:3.6,ang:a,arc:1.9,delay:.7,dmg:dm*1.25,el,own:'e',src:e,onRes:()=>{sparks(e.x+Math.sin(a)*2,.8,e.z+Math.cos(a)*2,[[1,.9,.7]],14,4,.4,.1);shake(.2);}});return true;
  case'slam':enemyAct(e,'slam',1.15);tele({shape:'circle',x:e.x,z:e.z,r:3.8,delay:.95,dmg:dm*1.5,el,own:'e',src:e,col,onRes:()=>{shake(.5);smoke(e.x,.2,e.z,14,null,1.2,1.4,SURFACE_HAZE276);impactDecal(TEX.crack,e.x,e.z,5,0xffffff,.8,20);sfx('slam');}});
   if(e.ph2)tele({shape:'ring',x:e.x,z:e.z,r:7,r2:4,warnKind264:'annulus',delay:1.45,dmg:dm*1.1,el,own:'e',src:e,col});return true;
  case'summon':{if(Z.enemies.filter(o=>o.summon&&!o.dead).length>7)return false;enemyAct(e,'cast',1);const n=e.ph2?4:3;
   for(let i=0;i<n;i++){const an=i/n*6.28+R(0,1),x=e.x+Math.sin(an)*2.5,z=e.z+Math.cos(an)*2.5;if(blocked(x,z,.4))continue;ringFx(x,z,0x9040ff,.2,1.4,.6);after(.5,()=>{const s=spawnEnemy(Z,e.d.summon,x,z,0,{summon:1,aggro:1,xpm:.3});if(s)smoke(x,.3,z,6,[.2,.1,.25]);});}return true;}
  case'rain':{enemyAct(e,'cast',1.1);const n=e.ph2?8:5;for(let i=0;i<n;i++){const x=P.x+(i?R(-3.5,3.5):0),z=P.z+(i?R(-3.5,3.5):0),dl=.9+i*.12;
   tele({shape:'circle',x,z,r:1.45,delay:dl,dmg:dm*.95,el,own:'e',src:e,col,onRes:()=>{if(el==='fire')fireBurst(x,.2,z,.8);else if(el==='cold')frostBurst(x,.2,z,.8);else{boltFx([[x,9,z],[x,0,z]],0xd0a0ff);sparks(x,.2,z,C_LIT,12,4,.4,.1);}sfx(el==='fire'?'boom':'zap');}});}return true;}
  case'ring':{enemyAct(e,'cast',.85);after(.6,()=>{if(e.dead)return;const n=e.ph2?22:15;for(let i=0;i<n;i++)spawnProj({kind:'orb'+el,x:e.x,z:e.z,y:1.2,ang:i/n*6.283,spd:6,life:3,own:'e',dmg:dm*.75,el,src:e,r:.28,big:1});});return true;}
  case'spiral':{enemyAct(e,'cast',2.3);let acc=0,an=R(0,6);e.onAct=(dt2)=>{acc+=dt2;while(acc>.11){acc-=.11;an+=.38;for(let k=0;k<(e.ph2?3:2);k++)spawnProj({kind:'orb'+el,x:e.x,z:e.z,y:1.2,ang:an+k*Math.PI*2/(e.ph2?3:2),spd:5.5,life:3,own:'e',dmg:dm*.6,el,src:e,r:.25,big:1});}};return true;}
  case'blink':{const an=R(0,6.28),r=R(5,7);const x=P.x+Math.sin(an)*r,z=P.z+Math.cos(an)*r;if(blocked(x,z,e.r))return false;blinkTo(e,x,z);enemyAct(e,'cast',.6);
   after(.35,()=>{if(e.dead)return;for(let i=0;i<10;i++)spawnProj({kind:'orb'+el,x:e.x,z:e.z,y:1.2,ang:i/10*6.283,spd:6.5,life:2.5,own:'e',dmg:dm*.7,el,src:e,r:.26,big:1});});return true;}
  case'nova':enemyAct(e,'cast',1.1);tele({shape:'circle',x:e.x,z:e.z,r:4.8,delay:1,dmg:dm*1.2,el,own:'e',src:e,col,onRes:()=>{if(el==='cold')frostBurst(e.x,.5,e.z,2);else sparks(e.x,.5,e.z,C_LIT,30,7,.5,.14);ringFx(e.x,e.z,col,.5,5,.4);}});return true;
  case'line':{enemyAct(e,'slam',1.05);const spread=e.ph2?[-.5,-.25,0,.25,.5]:[-.35,0,.35];spread.forEach(o=>{const an=a+o;tele({shape:'line',x:e.x,z:e.z,ang:an,len:10,w:1.3,delay:.85,dmg:dm*1.2,el,own:'e',src:e,col,
    onRes:()=>{for(let k=1;k<10;k+=1.5){const x=e.x+Math.sin(an)*k,z=e.z+Math.cos(an)*k;fireBurst(x,.2,z,.45);if(e.ph2&&k>2&&chance(.5))hazard({x,z,r:.8,t:3,dps:dm*.4,el,own:'e',kind:'fire'});}sfx('boom');}});});return true;}
  case'leap':{if(d<3)return false;const x1=P.x,z1=P.z,x0=e.x,z0=e.z;enemyAct(e,'slam',1.1);sfx('leap');
   tele({shape:'circle',x:x1,z:z1,r:3.2,delay:.95,dmg:dm*1.5,el,own:'e',src:e,col,onRes:()=>{shake(.7);hitstop(.08);sfx('slam');smoke(x1,.2,z1,16,null,1.3,1.4,SURFACE_HAZE276);impactDecal(TEX.crack,x1,z1,5,0xffffff,.85,20);elBurst(x1,.3,z1,el,1.5);}});
   e.onAct=(d2,at)=>{const k=clamp(at/.95,0,1);if(!blocked(lerp(x0,x1,k),lerp(z0,z1,k),e.r)){e.x=lerp(x0,x1,k);e.z=lerp(z0,z1,k);}e.rig.root.position.y=k<1?Math.sin(k*Math.PI)*4:0;};return true;}
  case'wave':{enemyAct(e,'cast',1.3);for(let w=0;w<(e.ph2?3:2);w++)after(.5+w*.55,()=>{if(e.dead)return;const n=30,gap=RI(0,n-1),off=w*.1;sfx('fire');for(let i=0;i<n;i++){if(Math.abs(i-gap)<3)continue;spawnProj({kind:'orb'+el,x:e.x,z:e.z,y:1.1,ang:i/n*6.283+off,spd:5.2,life:3.2,own:'e',dmg:dm*.7,el,src:e,r:.28,big:1});}});return true;}
  case'pools':{enemyAct(e,'cast',.9);for(let i=0;i<(e.ph2?5:3);i++){const x=P.x+(i?R(-4,4):0),z=P.z+(i?R(-4,4):0);tele({shape:'circle',x,z,r:1.8,delay:.9,dmg:dm*.5,el,own:'e',src:e,col,onRes:()=>{hazard({x,z,r:1.6,t:6,dps:dm*.55,el,own:'e',kind:el==='fire'?'fire':'pool'});elBurst(x,.2,z,el,.8);}});}return true;}
  case'charge':{const an=a;tele({shape:'line',x:e.x,z:e.z,ang:an,len:10,w:1.8,delay:.8,dmg:dm*1.4,el,own:'e',src:e,col});enemyAct(e,'slam',1.25);let moved=0;
   e.onAct=(dt2,at)=>{if(at>.8&&moved<9.5){const st=dt2*16;moved+=st;e.charging=1;moveEnt(e,Math.sin(an)*st,Math.cos(an)*st,e.r);smoke(e.x,.2,e.z,1);}else e.charging=0;};return true;}
 }return false;}

/* ---------- ailments / hits ---------- */
function ailTick(e,dt){const A=e.ail;
 if(A.ign>0){A.ign-=dt;e.hp-=A.ignD*dt;e.tm.ig=(e.tm.ig||0)+dt;if(e.tm.ig>.5){e.tm.ig=0;dmgNum(e.x,e.z,Math.round(A.ignD*.5),'fire',false,1);}
  if(chance(.5*QF))PA.emit(e.x+R(-.25,.25),R(.4,1.4)*(e.d.sc||1),e.z+R(-.25,.25),0,R(.8,1.6),0,R(.3,.5),R(.12,.22),pick(C_FIRE),-.3,1,-.5);
  if(e.hp<=0){killEnemy(e);return;}}
 if(A.frozen>0)A.frozen-=dt;A.frz=Math.max(0,A.frz-dt*.22);
 if(A.frz>=1){A.frozen=e.boss?.7:1.7;A.frz=0;frostBurst(e.x,1,e.z,.7);dmgNum(e.x,e.z,'Dondu','cold',false,2);sfx('ice');}
 if(A.shock>0)A.shock-=dt;if(A.vuln>0)A.vuln-=dt;if(A.curse>0){A.curse-=dt;if(chance(.08))PA.emit(e.x,1.9*(e.d.sc||1),e.z,0,.3,0,.6,.15,[.8,.2,.9],0,0,0);}if(A.cslow>0)A.cslow-=dt;
 if(A.stunned>0)A.stunned-=dt;A.stunB=Math.max(0,A.stunB-dt*.12);
 if(A.stunB>=1){A.stunned=e.boss?3:2;A.stunB=0;dmgNum(e.x,e.z,e.boss?'SERSEMLEDİ':'Sersemledi','stun',false,2);shake(.15);if(e.boss){shake(.5);hitstop(.12);}}
}
const LEECH07={t:0,u:0};
function dealHit(e,s,mult,o){if(!e||e.dead||NET.cosm||(s&&s.cosm))return 0;o=o||{};if(e.shieldT>0){if(!surface265.blocked(e,s,o,FOLEY281.block(s,o)))sparks(e.x,1,e.z,[[1,.9,.5]],4,2,.3,.08);return 0;}
 mult=mult||1;const p={};let crit=typeof ON==='undefined'?(chance(s.crit/100)||!!P.buff.olum):ON.critRoll(s);let more=1;const A=e.ail;
 if(A.shock>0)more*=1.2;if(A.curse>0)more*=1.25;if(A.vuln>0)more*=1.2*(1+ST.vsVuln/100);if(A.stunned>0)more*=1.3*(1+ST.vsStun/100);if(A.frozen>0)more*=1+ST.vsFrozen/100;if(A.ign>0)more*=1+ST.vsIgnited/100;
 let tot=0,top='phys',tv=0;for(const el of ELS){const v0=s.pk[el]*mult;if(!v0){p[el]=0;continue;}let v=v0*(1-clamp(e.res[el],-100,90)/100)*more;if(crit)v*=ST.critM;p[el]=v;tot+=v;if(v>tv){tv=v;top=el;}}
 tot=Math.max(1,Math.round(tot*R(.93,1.07)));e.hp-=tot;if(NET.on&&!NET.host&&e.nid!=null)sendP(NET.peers[0],{k:'dm',z:zoneKey(),n:e.nid,v:tot});e.flash=.11;e.hurt=Math.min(1,e.hurt+.5);aggro(e);if(e.bar)e.bar.visible=true;
 {const fx0=o.fx!=null?o.fx:P.x,fz0=o.fz!=null?o.fz:P.z,l0=Math.hypot(e.x-fx0,e.z-fz0)||1;dmgNum(e.x,e.z,tot,top,crit,0,(e.x-fx0)/l0,(e.z-fz0)/l0);}
 e.sq=1;const melee=s.sk&&s.sk.tags&&s.sk.tags.includes('melee');if(!o.local272&&s.key&&(melee||crit))camPunch(e.x-P.x,e.z-P.z,(crit?.16:.06)*feel());if(crit&&s.key){critFlash();vSprite(e.x,1.2,e.z,'star_06',0xfff0b0,2.2,.25,1.5);}if(melee){if(!o.local272)hitstop(Math.min(.075,(crit?.065:.04)*feel()));rumble(crit?.7:.15,crit?.5:.35,crit?120:45);if(navigator.vibrate&&MOBILE)try{navigator.vibrate(crit?25:10);}catch(_){}}
 if(p.fire>0&&chance(s.ign+(crit?.25:0))){const dps=p.fire*.28,dur=4*(1+ST.igniteDur/100);if(dps*dur>A.ignD*A.ign){A.ignD=dps;A.ign=dur;}}
 if(p.cold>0)A.frz+=p.cold/(controlLife07(e)*(e.boss?1.3:.4))*s.frz;
 if(p.light>0&&chance(s.shk+(crit?.2:0)))A.shock=4;
 if(p.phys>0)A.stunB+=p.phys/(controlLife07(e)*(e.boss?1.4:.55))*s.stun;
 if(s.vuln)A.vuln=4;
 const lc=(s.leech||0)+(P.buff.vamp||0);if(lc&&p.phys){/* denge-15 · 7: emme saniyede en çok maks canın %6'sı */const L=LEECH07,n=performance.now();if(n-L.t>1000){L.t=n;L.u=0;}const g=Math.min(p.phys*lc,Math.max(0,ST.maxHp*.06-L.u));L.u+=g;P.hp=Math.min(ST.maxHp,P.hp+g);}
 if(!o.noLuck)luckyHit(e,s);
 if(P.buff.hirs&&chance(.25))dropGold(RI(1,4)*(1+Z.alvl*.3),e.x+R(-.5,.5),e.z+R(-.5,.5));
 const kd=o.kb||(s.atk?2.5:1.2);if(!e.boss&&o.fx!=null){const l=Math.hypot(e.x-o.fx,e.z-o.fz)||1;e.kb[0]+=(e.x-o.fx)/l*kd;e.kb[1]+=(e.z-o.fz)/l*kd;}
 if(top==='phys'||s.atk)blood(e.x,.9,e.z,crit?10:5);
 TRACE271.hit(s,o);EPIC266.hit(e,s,o);
 const part393=e.hp<=0?DARBE393.plan(e,s,o,top):null;
 DARBE393.hit(e,s,o,top,crit,part393);if(o.local272)TEMAS272.hit(e,s,o);
 const foley=FOLEY281.contact(e,s,o,crit,top),metalVoice=surface265.armor(e,s,o,top,foley);
 const voiced=cue262.hit(e,s,crit,o,foley||metalVoice)||foley||metalVoice;
 if(crit){if(!voiced)sfx('crit');if(!o.local272){hitstop(.05);if(melee)shake(.12);}}else if(!voiced)sfx(melee?'flesh':'hit');if(!voiced&&melee&&(e.max>60||e.res.phys>0))sfx('clang');
 if(e.hp>0&&s.key)mOnHit(e,s,tot,crit,melee);if(e.hp>0&&s.key&&!e.dead)uHit(e,s,tot,crit);
 if(e.hp<=0&&!e.dead){const dx=e.x-(o.fx!=null?o.fx:P.x),dz=e.z-(o.fz!=null?o.fz:P.z);killEnemy(e,s,{dx,dz,crit,over:-e.hp/e.max,el:top,force:(o.kb||2)/3,big:o.kb>=5&&chance(.5),part393});}return tot;}
function luckyHit(e,s){const c=(s.coef||.5)*(1+ST.luck/100);
 if(ST.luckMana&&chance(ST.luckMana/100*c))P.mp=Math.min(ST.maxMp,P.mp+6);
 if(ST.luckVuln&&chance(ST.luckVuln/100*c))e.ail.vuln=4;
 if(ST.luckyChain&&s.sk&&s.sk.a!=='chain'&&chance(ST.luckyChain/100*c)){const cs=skillInst('c_zincir');for(const el of ELS)cs.pk[el]*=.6;chainFrom(e.x,e.z,1.2,cs,new Set(),true);}}
function killEnemy(e,s,info){if(e.dead)return;if(NET.on&&!NET.host&&e.nid!=null&&NET.peers[0])sendP(NET.peers[0],{k:'kl',z:zoneKey(),n:e.nid});e.dead=.001;e.hp=0;if(e.bar)e.bar.visible=false;sfx('die');deathCry(e);if(e.rar>=2&&!e.boss&&!e.summon){sfx('elitekill');koFx(e);vSprite(e.x,1.2,e.z,'flare_01',0xffc060,5,.45);vRune(e.x,e.z,'magic_02',0xff9a40,5,.8,2);}P.kills++;info=info||{dx:e.x-P.x,dz:e.z-P.z,over:0,el:'phys'};
 killFX(e,info);if(info.big||info.over>.6||e.rar>=2||info.crit&&chance(.3))slowmo(e.rar>=2?.35:.18);if(!e.summon&&!e.breach||chance(.5))addStreak();xpWisp(e.x,e.z);if(!e.gone&&!e.boss)Z.corpses.push({x:e.x,z:e.z,max:e.max,col:e.d.col,t:10,rig:e.rig});if(Z.corpses.length>40)Z.corpses.shift();if(ST.rage)P.mp=Math.min(ST.maxMp,P.mp+3);
 const xp=e.d.xp*(1+.25*(Z.alvl-1))*TIERS[P.tier].xp*(e.rar===3?20:e.rar===2?4:e.rar===1?1.6:1)*e.xpm;gainXp(Math.round(xp));
 const ch=e.rar>=2?1:e.rar===1?.4:.2;for(let f=0;f<2;f++)P.flp[f]=(P.flp[f]||0)+ch;for(let f=0;f<2;f++)while(P.flp[f]>=1){P.flp[f]-=1;if(P.fl[f]<P.flMax)P.fl[f]++;}
 P.charmCh=P.charmCh.map(c=>Math.min(1,c+(e.rar>=2?.5:.12)));
 blood(e.x,.8,e.z,14);decal(pick(TEX.blood),e.x,e.z,R(.9,1.6),0xffffff,.85*SURFACE_HAZE276,30);
 if(e.ail.ign>0&&ST.igniteSpread){for(const o of Z.enemies)if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<3.2){o.ail.ign=Math.max(o.ail.ign,3);o.ail.ignD=Math.max(o.ail.ignD,e.ail.ignD);}fireBurst(e.x,.6,e.z,.8);}
 if(e.ail.stunned>0&&ST.stunExplode){const dmg=e.max*.12;flashFx(e.x,.8,e.z,0xffd090,2.6,.3);shake(.25);for(const o of Z.enemies)if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<2.8){o.hp-=dmg;dmgNum(o.x,o.z,Math.round(dmg),'phys');if(o.hp<=0)killEnemy(o);}}
 if(ST.killNova&&chance(ST.killNova))novaAt(e.x,e.z,skillInst('c_buzhalka'),.7);
 if(ST.manaOrb&&chance(ST.manaOrb))dropOrb(e.x,e.z,'mana');
 if(e.breach){const n=e.rar>=2?RI(4,8):RI(1,3);for(let i=0;i<n;i++)dropCur('splinter',e.x+R(-.6,.6),e.z+R(-.6,.6));}
 if(!e.summon&&!e.mapBoss&&!e.boss&&!e.noDrop12)enemyLoot08(e);
 else if(e.summon&&!e.noDrop12&&chance(.15))dropGold(RI(2,6),e.x,e.z);
 if(e.boss)bossDefeated(e);
 mOnKill(e,info);uKill(e);
 // This chest opens the exit. Place it in the owning floor before a town warp can clear timers.
 if(e.guard)addGuardChest(Z,e.x,e.z);
}
function bossDefeated(e){shake(1);hitstop(.25);sfx('boss');after(.9,()=>sfx('vo_win'));for(let i=0;i<4;i++)after(i*.15,()=>fireBurst(e.x+R(-1,1),1,e.z+R(-1,1),1.2));
 dropLoot(e.x,e.z,3,true);
 for(const o of Z.enemies)if(o.summon&&!o.dead)killEnemy(o);
 if(e.mapBoss){Z.cleared=true;msg(t18('Harita tamamlandı.','Map cleared.'));const n=RI(1,2);for(let i=0;i<n;i++)dropItem(makeWaystone(Math.min(16,(Z.tier||1)+(chance(.4)?1:0)),RI(0,2)),e.x+R(-1,1),e.z+R(-1,1));
  addExit(Z,e.x,e.z+2.5,'town');P.mapsDone=(P.mapsDone||0)+1;save();return;}
 const act=Z.act;
 {const bu=BUNI.find(b=>b.boss===act),first=P.acts<act+1;
  if(bu){
   const reward=()=>{const u=makeUnique(Z.alvl,null,bu.id);u.bound=1;const tell=()=>banner(bu.name,'Yalnızca '+e.name+' düşürür');
    if(first){CAD418.fixed(u,e.x,e.z+1.2,true);after(.6,tell);}else CAD418.announce(u,e.x,e.z+1.2,tell);};
   // Place the first guaranteed item before saving victory; changing zone clears timers.
   if(first)reward();else after(.6,reward);
  }
  dropGold(Math.round(400*(1+Z.alvl*.6)*TIERS[P.tier].drop),e.x-1,e.z);for(let i=0;i<4;i++)after(.2+i*.1,()=>dropCur(rollCurrency(),e.x+R(-1.5,1.5),e.z+R(-1.5,1.5)));}
 if(Z.floor===MAXFLOOR&&P.tier===3&&!P.mythic){P.mythic=true;after(3,()=>{sfx('myth');banner('MİTİK','Kül Mahzeni İşkence zorluğunda fethedildi');sfx('vo_win');shake(.6);msg('<b class="myt">MİTİK</b> rozeti kazanıldı · adın artık parlıyor');});}if(act+1<ACTS.length)after(4,()=>msg(`Sıradaki bölge: <b>${ACTS[act+1].n}</b>`));
 if(P.acts<act+1){P.acts=act+1;P.ascPts+=2;
  if(P.acts===1)msg('<span style="color:#ff8a3c">Yükseliş açıldı</span> · Pasif panelinden bir sınıf seç');else msg('+2 yükseliş puanı');
  if(P.acts>=2)P.tiersOpen=Math.max(P.tiersOpen,3);msg('+15 ruh');
  if(P.acts===ACTS.length){P.atlas=true;P.tiersOpen=4;dropItem(makeWaystone(1,1),e.x+1,e.z);dropItem(makeWaystone(1,0),e.x-1,e.z);after(1.5,()=>banner('Atlas açıldı','Kasabadaki Harita Cihazı artık çalışıyor'));}
  calcStats();}
 if(Z.floor<MAXFLOOR)addExit(Z,Z.arena.x,Z.arena.z,'bossexit');else addExit(Z,Z.arena.x,Z.arena.z,'town');setAmbience(ACTS[Z.act].amb);save();}
function gainXp(n){if(P.lvl>=100){ilahXp(n);return;}P.xp+=n;while(P.xp>=xpNeed(P.lvl)&&P.lvl<100){P.xp-=xpNeed(P.lvl);P.lvl++;P.treePts++;calcStats();P.hp=ST.maxHp;P.mp=ST.maxMp;P.es=ST.maxEs;
 sfx('lvl');levelUpFx(true);masteryLevelUp();
 const myS=(CLASSES[P.cls]&&CLASSES[P.cls].sk)||[];/* V8-12: yalnız kendi sınıfının becerisi duyurulur (önceden tüm sınıflarınki) */for(const k in SKILLS)if(SKILLS[k].lvl===P.lvl&&myS.includes(k))msg(`Yeni beceri: <span style="color:#ffd890">${SKILLS[k].n}</span>`);for(const k in AURAS)if(AURAS[k].lvl===P.lvl)msg(`Yeni aura: <span style="color:#7fe0ff">${AURAS[k].n}</span>`);}}
/* seviye eğrisi: 20'ye kadar hızlı; 20'den sonra kademeli zorlaşır (80'de ×2,5); 80'den sonra ciddi zorlaşır; 95+ en ağır */
const xpNeed=l=>Math.floor(45*Math.pow(l,1.62)*(l>20?1+(l-20)*.032:1)*(l>=80?Math.pow(1+(l-79)*.15,2):1)*(l>=95?1.6:1));

/* ---------- player damage ---------- */
function evadeChance(){return Math.min(.7,ST.eva/(ST.eva+90+22*(Z?Z.alvl:1)+4*((P&&P.lvl)||1)));}/* denge-15 · 8: payda oyuncu seviyesiyle büyür */
function enemyHitPlayer(src,dmg,el,kind){if(NET.tg&&!(src&&src.net)){if(!NET.tg.alive||NET.tg.zk!==zoneKey())return;toPid(NET.tg.i,{k:'hit',to:NET.tg.i,d:dmg,el,nm:src&&src.name,kd:kind,z:zoneKey(),n:src&&src.nid!=null?src.nid:null});return;}if(P.dead||P.ifr>0)return;
 if(P.buff.koruma){sparks(P.x,1,P.z,[[1,.9,.5]],6,2,.3,.08);return;}
 if((kind==='attack'||kind==='proj')&&chance(evadeChance())){dmgNum(P.x,P.z,'Kaçındı','evade',false,2);sfx('evade');return;}
 let a=dmg*R(.9,1.1);if(P.ail.shock>0)a*=1.15;
 if(src&&src.fireAdd&&el==='phys'){const f=dmg*src.fireAdd*(1-ST.res.fire/100);a+=f;}
 if(el==='phys'){const arm=ST.armor*(ST.asp.kemik&&P.es>=ST.maxEs-1&&ST.maxEs>0?1+ST.asp.kemik/100:1);const red=Math.min(.85,arm/(arm+7*a+30));a*=(1-red)*(1-ST.physRed);}
 else a*=1-ST.res[el]/100;
 a=Math.max(1,a);let left=a,shieldVoice=false;if(P.shield>0){const ab=Math.min(P.shield,left);P.shield-=ab;left-=ab;const cue=ab>0?surface265.absorb(src,P.shield<=0):0;shieldVoice=!!(cue&1);if(!(cue&2))sparks(P.x,1,P.z,[hexArr(P.shieldC||0xffffff)],4,2,.3,.08);}if(P.es>0){const ab=Math.min(P.es,left);P.es-=ab;left-=ab;}if(P.riding)dismount();if(ST.rage)P.mp=Math.min(ST.maxMp,P.mp+2);
 P.hp-=left;P.lastHit=0;if(src&&src.name)P.lastKiller=src.name;dmgNum(P.x,P.z,Math.round(a),'hurt');if(!shieldVoice||left>0)sfx('hurt');P.hurt=.6;shake(Math.min(.35,a/ST.maxHp*2.5));$('#lowhp').style.opacity=.9;
 if(src&&src.aff&&src.aff.includes('vamp'))src.hp=Math.min(src.max,src.hp+src.max*.08*DAY1081.sifa(src));
 if(el==='cold'&&!P.buff.buzB){P.ail.chill=2.2;if(a>ST.maxHp*.12&&chance(.4)){P.ail.frozen=.7;}charmTrigger('chill');}
 if(el==='fire'&&!P.buff.kor&&chance(.35)){P.ail.ign=3;P.ail.ignD=a*.12;charmTrigger('ign');}
 if(el==='light'&&!P.buff.topB&&chance(.4)){P.ail.shock=3;charmTrigger('shock');}
 if(src&&src.rar>=2)charmTrigger('elite');
 if(P.hp<ST.maxHp*.35)charmTrigger('low');
 rumble(clamp(a/ST.maxHp*4,.25,1),.5,140);uHurt(src,a);if(P.hp<=0&&!uLethal()&&!ilahLethal())playerDie();}
function charmTrigger(trig){for(let i=0;i<ST.charm;i++){const c=P.charms[i];if(!c||CHARMS[c.ck].trig!==trig||P.charmCh[i]<1/c.uses-.001)continue;P.charmCh[i]-=1/c.uses;const dur=4*(1+(c.dur||0)/100);
  if(trig==='chill'){P.ail.chill=0;P.ail.frozen=0;buff('buzB',dur,'Soğuk bağışıklığı','#8fe0ff');}
  else if(trig==='ign'){P.ail.ign=0;buff('kor',dur,'Kor Tılsımı','#ff9a4a');calcStats();}
  else if(trig==='shock'){P.ail.shock=0;buff('topB',dur,'Şok bağışıklığı','#f0e070');}
  else if(trig==='low'){P.hot=Math.max(P.hot,2);P.hotA=ST.maxHp*.3/2;}
  else if(trig==='elite'){buff('kac',dur,'Kaçış','#9fff9f');calcStats();}
  msg(`<span class="rch">${esc(c.name)}</span> tetiklendi`);sfx('shield');ringFx(P.x,P.z,0xa9bd8c,.4,2,.5);return;}}
function buff(k,t,n,c){P.buff[k]=t;P.buffN[k]={n,c,max:t};}

/* ---------- telegraphs & hazards ---------- */
const coneGeoCache={};
// Even where the fill meets the rim, normal alpha blending stays below .25.
const WARN_GROUND390={edge:.185,fill:.075};
function tele(o){netEmitFX('tele',o);if(o.own==='e'&&o.src&&o.src.d)growl(o.src);const g=new THREE.Group();g.position.set(o.x,.045,o.z);const col=o.col||(o.own==='p'?0xff8a30:0xff3020);let fill,out;
 const enemy=o.own==='e';
 const om=fadeMat(col,enemy?WARN_GROUND390.edge:.55,enemy?false:undefined),
       fm=fadeMat(col,enemy?WARN_GROUND390.fill:.28,enemy?false:undefined);
 if(o.shape==='circle'){out=new THREE.Mesh(FXG.ring,om);out.scale.setScalar(o.r);fill=new THREE.Mesh(FXG.disc,fm);fill.scale.setScalar(.01);}
 else if(o.shape==='ring'){out=new THREE.Group();const a=new THREE.Mesh(FXG.ring,om);a.scale.setScalar(o.r);const b=new THREE.Mesh(FXG.ring,om.clone());b.scale.setScalar(o.r2);out.add(a,b);fill=new THREE.Mesh(FXG.ring,fm);fill.scale.setScalar(o.r2);}
 else if(o.shape==='cone'){const key=o.arc.toFixed(2);if(!coneGeoCache[key])coneGeoCache[key]=new THREE.CircleGeometry(1,24,-o.arc/2,o.arc);out=new THREE.Mesh(coneGeoCache[key],om);out.scale.setScalar(o.r);fill=new THREE.Mesh(coneGeoCache[key],fm);fill.scale.setScalar(.01);g.rotation.y=o.ang-Math.PI/2;}
 else{const pg=new THREE.PlaneGeometry(1,1).translate(0,.5,0);out=new THREE.Mesh(pg,om);out.scale.set(o.w,o.len,1);out.userData.own=1;fill=new THREE.Mesh(pg,fm);fill.scale.set(o.w,.01,1);g.rotation.y=o.ang+Math.PI;}
 const inner=new THREE.Group();inner.rotation.x=-Math.PI/2;inner.add(out,fill);g.add(inner);Z.group.add(g);o.g=g;o.fill=fill;o.t=0;Z.tele.push(o);return o;}
function teleHits(o,x,z,r){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);r=r||.3;
 if(o.shape==='circle')return d<o.r+r;if(o.shape==='ring')return d<o.r+r&&d>o.r2-r;
 if(o.shape==='cone')return d<o.r+r&&Math.abs(angDiff(Math.atan2(dx,dz),o.ang))<o.arc/2+.1;
 const al=dx*Math.sin(o.ang)+dz*Math.cos(o.ang),pe=Math.abs(dx*Math.cos(o.ang)-dz*Math.sin(o.ang));return al>-r&&al<o.len+r&&pe<o.w/2+r;}
function updateTele(dt){const z=Z,L=z.tele;let pending=null;for(let i=L.length-1;i>=0;i--){if(Z!==z||z.tele!==L)return;const o=pending?pending[i]:L[i];if(!o)continue;const at=pending?L.indexOf(o):i;if(at<0)continue;o.t+=dt;const k=Math.min(1,o.t/o.delay);
  if(o.shape==='circle'||o.shape==='cone')o.fill.scale.setScalar(Math.max(.01,o.r*k));else if(o.shape==='ring')o.fill.scale.setScalar(lerp(o.r2,o.r,k));else o.fill.scale.set(o.w,Math.max(.01,o.len*k),1);
  if(o.t>=o.delay){L.splice(at,1);/* Çözülme vuruş/ölüm zinciri diğer işaretleri silebilir. Yalnız ilk çözülmede, kalan eski işaretleri sırayla sakla. */if(!pending&&i>0)pending=L.slice(0,i);z.group.remove(o.g);o.g.traverse(m=>{if(m.material)m.material.dispose();if(m.userData.own&&m.geometry)m.geometry.dispose();});
   if(Z!==z||z.tele!==L)return;
   if(o.own==='e'){if(!(o.src&&o.src.dead&&o.cancelOnDeath)&&teleHits(o,P.x,P.z)&&(!o.los545||KMYAR545.clearHit(o,P.x,P.z)))enemyHitPlayer(o.src,o.dmg,o.el,'aoe');}
   else{for(const e of z.enemies.slice()){if(!e.dead&&teleHits(o,e.x,e.z,e.r))dealHit(e,o.s,o.mult||1,{fx:o.x,fz:o.z,kb:4,cue262:o.cue262});if(Z!==z||z.tele!==L)return;}breakAt(o.x,o.z,o.r||1);}
   if(Z!==z||z.tele!==L)return;if(o.onRes)o.onRes();}}}
function hazard(o){o.tick=0;o.age=0;if((o.kind==='fire'||o.kind==='pool')&&Z.hazards.length<60){decal(o.kind==='pool'?TEX.rune:TEX.scorch,o.x,o.z,o.r*2.2,o.kind==='pool'?({cold:0x60c0ff,light:0xc060ff,fire:0xff6020}[o.el]||0x9020c0):0xffffff,.7,o.t+1,o.kind==='pool');}Z.hazards.push(o);return o;}
function updateHaz(dt){for(let i=Z.hazards.length-1;i>=0;i--){const h=Z.hazards[i];h.age+=dt;h.tick-=dt;
  if(h.kind==='fire'&&chance(.5*QF))PA.emit(h.x+R(-h.r,h.r)*.7,.1,h.z+R(-h.r,h.r)*.7,0,R(.8,1.8),0,R(.3,.6),R(.15,.3),pick(C_FIRE),-.5,1,-.4);
  if(h.kind==='pool'&&chance(.3*QF))PA.emit(h.x+R(-h.r,h.r)*.7,.1,h.z+R(-h.r,h.r)*.7,0,R(.3,.8),0,R(.5,.9),R(.15,.3),h.el==='cold'?pick(C_ICE):h.el==='light'?pick(C_LIT):[.6,.1,.6],0,1,0);
  if(h.kind==='blood'&&chance(.3*QF))PN.emit(h.x+R(-h.r,h.r)*.7,.1,h.z+R(-h.r,h.r)*.7,0,R(.3,.8),0,R(.4,.7),R(.1,.2),C_BLOOD,2,1,0);
  if(h.mesh){if(h.grow)h.mesh.scale.y=Math.min(.9,h.mesh.scale.y+dt*8);if(h.age>h.t-.3)h.mesh.scale.y*=.8;if(h.age>=h.t)Z.group.remove(h.mesh);}
  if(h.tick<=0){h.tick=.25;if(h.own==='e'){if(dist(P.x,P.z,h.x,h.z)<h.r+.25)enemyHitPlayer(null,h.dps*.25,h.el,'aoe');}
   else for(const e of Z.enemies)if(!e.dead&&dist(e.x,e.z,h.x,h.z)<h.r+e.r)dealHit(e,h.s,h.mult*.25,{noLuck:chance(.8)});}
  if(h.age>=h.t)Z.hazards.splice(i,1);}}

/* ---------- projectiles ---------- */
const PRJ={};
function prjMesh(kind){const g=new THREE.Group();
 if(kind==='fireball'||kind==='ember'){mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffc070}),g,0,0,0,kind==='ember'?.08:.18);mesh(FXG.sph,fadeMat(0xff6010,.55),g,0,0,0,kind==='ember'?.15:.32);}
 else if(kind==='spear'||kind==='bone'){const c=mesh(FXG.cone,new THREE.MeshBasicMaterial({color:0xf0e8d0}),g,0,0,0,.08,kind==='bone'?.4:.9,.08);c.rotation.x=Math.PI/2;mesh(FXG.sph,fadeMat(0xffffff,.3),g,0,0,0,.16);}
 else if(kind==='arrow'||kind==='arrowf'||kind==='arrowi'||kind==='arrowbig'){const big=kind==='arrowbig'?1.8:1;mesh(RG.box,new THREE.MeshBasicMaterial({color:0xc8a878}),g,0,0,0,.03*big,.03*big,.7*big);const tip=mesh(FXG.cone,new THREE.MeshBasicMaterial({color:kind==='arrowf'?0xff8030:kind==='arrowi'?0x9fe8ff:0xe0e0e0}),g,0,0,.38*big,.05*big,.14*big,.05*big);tip.rotation.x=Math.PI/2;
  if(kind!=='arrow')mesh(FXG.sph,fadeMat(kind==='arrowf'?0xff6010:kind==='arrowi'?0x60c0ff:0xffffff,.4),g,0,0,.3,.18*big);}
 else if(kind==='ice'){const c=mesh(RG.oct,new THREE.MeshBasicMaterial({color:0xc8f0ff}),g,0,0,0,.1,.1,.45);mesh(FXG.sph,fadeMat(0x60c0ff,.45),g,0,0,0,.25);}
 else if(kind==='bolt'){mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffffff}),g,0,0,0,.1);mesh(FXG.sph,fadeMat(0x9080ff,.6),g,0,0,0,.26);}
 else if(kind==='sword'){mesh(RG.box,mkMat(0xd0c8c0,{m:.8,r:.3,e:0x602000}),g,0,0,0,.08,.9,.03);mesh(FXG.sph,fadeMat(0xff6010,.4),g,0,0,0,.4);}
 else if(kind==='blade'){mesh(RG.box,mkMat(0xd0d0d8,{m:.9,r:.2}),g,0,0,0,.4,.03,.1);mesh(FXG.sph,fadeMat(0xffffff,.25),g,0,0,0,.2);}
 else{const col={cold:0x80e0ff,fire:0xff8a30,light:0xd090ff,orbcold:0x80e0ff,orbfire:0xff7a20,orblight:0xd070ff,orbphys:0xff4040}[kind]||0xffffff;mesh(FXG.sph,new THREE.MeshBasicMaterial({color:0xffffff}),g,0,0,0,.09);mesh(FXG.sph,fadeMat(col,.6),g,0,0,0,.22);g.userData.c=hexArr(col);}
 return g;}
function spawnProj(o){netEmitFX('proj',o);o.m=prjMesh(o.kind);if(o.big)o.m.scale.setScalar(1.4);o.m.position.set(o.x,o.y||1,o.z);o.m.rotation.y=o.ang;o.vx=Math.sin(o.ang)*o.spd;o.vz=Math.cos(o.ang)*o.spd;o.hit=o.hit||new Set();o.tr=0;scene.add(o.m);SPELL282.trail(o);PROJ.push(o);return o;}
function killProj(i){const p=PROJ[i];if(!p)return;scene.remove(p.m);p.m.traverse(m=>m.material&&m.material.dispose());PROJ.splice(i,1);}
/* Bir vuruş patronu öldürünce 90_flow10 eski düşman mermilerini anında
   siliyor. Sabit kimlik sırası + yalnız değişen indekste arama: komşu mermi
   silinmez, yeni doğan mermi sonraki kareye kalır. Normal sıra aynı. */
function updateProj(dt){
 const zone=Z,hero=P,n=PROJ.length;if(!n)return;
 // Nested calls (if a hook ever makes one) must not reuse the active buffer.
 const step=PROJSTEP07.length?[]:PROJSTEP07;for(let j=0;j<n;j++)step[j]=PROJ[j];
 try{for(let j=n-1;j>=0;j--){if(Z!==zone||P!==hero)break;const p=step[j];if(!p)continue;const i=projIndex07(p,j);if(i<0)continue;p.x+=p.vx*dt;p.z+=p.vz*dt;p.life-=dt;p.m.position.set(p.x,p.y||1,p.z);SPELL282.track(p,dt);if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;p.tr-=dt;
  if(p.tr<=0){p.tr=.03/QF;if(p.kind==='fireball'||p.kind==='ember'){PA.emit(p.x,p.y,p.z,R(-.3,.3),R(0,.5),R(-.3,.3),R(.2,.4),p.kind==='ember'?.12:p.fire282?.085:.3,pick(C_FIRE),-.5,2,-.3);}
   else if(p.kind==='spear'||p.kind==='arrowbig'||p.kind==='bone')PA.emit(p.x,p.y,p.z,0,0,0,.2,.12,[.9,.88,.8],0,0,0);
   else if(p.kind==='sword'){p.m.rotation.x+=.6;PA.emit(p.x,p.y,p.z,0,.3,0,.3,.25,pick(C_FIRE),0,0,0);}
   else if(p.kind==='arrowf')PA.emit(p.x,p.y,p.z,0,.2,0,.25,.18,pick(C_FIRE),0,0,0);else if(p.kind==='arrowi'||p.kind==='ice')PA.emit(p.x,p.y,p.z,0,0,0,.3,.14,pick(C_ICE),0,0,0);
   else if(p.kind==='bolt')PA.emit(p.x+R(-.1,.1),p.y+R(-.1,.1),p.z+R(-.1,.1),0,0,0,.18,.16,pick(C_LIT),0,0,0);else if(p.m.userData.c)PA.emit(p.x,p.y,p.z,R(-.2,.2),R(-.2,.2),R(-.2,.2),.3,.15,p.m.userData.c,0,1,0);}
  if(p.own==='p'){if(p.light)DL.length<4&&0;
   let hitE=null;for(const e of Z.enemies){if(e.dead||p.hit.has(e))continue;const rr=e.r+p.r,dx=e.x-p.x,dz=e.z-p.z;if(rr>0&&Math.abs(dx)<rr&&Math.abs(dz)<rr&&dx*dx+dz*dz<rr*rr){hitE=e;break;}}
   if(hitE){p.hit.add(hitE);if(p.expl||p.kind==='ember'){explode(p,hitE);if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;if(p.bounce>0)bounceProj(p,hitE);else{killProjRef07(p,i);}continue;}
    dealHit(hitE,p.s,p.mult||1,{fx:p.x-p.vx,fz:p.z-p.vz,kb:3,cue262:true,arrow281:p.kind});if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;sparks(p.x,p.y,p.z,[[1,1,.9]],5,3,.3,.08);
    if(p.own==='p'&&ST.explAll&&!p.expl&&p.s){fireBurst(p.x,.8,p.z,.7);for(const o of Z.enemies)if(!o.dead&&o!==hitE&&dist(o.x,o.z,p.x,p.z)<1.6){dealHit(o,p.s,.35*(p.mult||1),{fx:p.x,fz:p.z,kb:2});if(Z!==zone||P!==hero)break;}if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;}
    if(p.pierce>0){p.pierce--;continue;}if(p.bounce>0){bounceProj(p,hitE);continue;}killProjRef07(p,i);continue;}
   const hitProp=hitBreakable(p.x,p.z,.4);if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;if(hitProp&&!p.pierce){FOLEY281.wall(p);if(p.expl)explode(p,null);if(Z!==zone||P!==hero)break;killProjRef07(p,i);continue;}
   const wall=projWall(p.x,p.z);if(wall||p.life<=0){if(wall)FOLEY281.wall(p);if(p.expl||p.kind==='ember')explode(p,null);else sparks(p.x,p.y,p.z,[[.9,.85,.7]],5,2,.3,.06);if(Z!==zone||P!==hero)break;killProjRef07(p,i);continue;}}
  else{if(dist(P.x,P.z,p.x,p.z)<.42+p.r){enemyHitPlayer(p.src,p.dmg,p.el,'proj');if(Z!==zone||P!==hero)break;if(projIndex07(p,i)<0)continue;sparks(p.x,p.y,p.z,p.m.userData.c?[p.m.userData.c]:[[1,.9,.7]],8,3,.3,.1);killProjRef07(p,i);continue;}
   if(projWall(p.x,p.z)||p.life<=0){killProjRef07(p,i);continue;}}}}finally{step.length=0;}}
const PROJSTEP07=[];
function projIndex07(p,i){return PROJ[i]===p?i:PROJ.indexOf(p);}
function killProjRef07(p,i){const j=projIndex07(p,i);if(j>=0)killProj(j);}
function bounceProj(p,from){let best=null,bd=7;for(const e of Z.enemies){if(e.dead||p.hit.has(e))continue;const d=dist(e.x,e.z,from.x,from.z);if(d<bd){bd=d;best=e;}}
 if(!best){p.bounce=0;return;}p.bounce--;const a=Math.atan2(best.x-p.x,best.z-p.z);p.ang=a;p.vx=Math.sin(a)*p.spd;p.vz=Math.cos(a)*p.spd;p.life=Math.max(p.life,1);}
function explode(p,direct){const zone=Z,ex=p.expl||p.s.p&&p.s.p.expl||1.55;const r=(p.kind==='ember'?.8:ex)*Math.sqrt(p.s.area);fireBurst(p.x,.7,p.z,p.kind==='ember'?.4:r/1.55);if(!FOLEY281.blast(p,p.s.sk.el))sfx(p.kind==='ember'?'fire':'boom');
 if(p.kind!=='ember'){impactDecal(TEX.scorch,p.x,p.z,r*1.6,0xffffff,.8,18);addLight(p.x,1.2,p.z,0xff8030,3,.25);shake(.08);}
 for(const e of Z.enemies.slice())if(!e.dead&&dist(e.x,e.z,p.x,p.z)<r+e.r){dealHit(e,p.s,(p.mult||1)*(p.kind==='ember'?.4:1),{fx:p.x,fz:p.z,kb:3,noLuck:e!==direct,cue262:e===direct,arrow281:e===direct?p.kind:null});if(Z!==zone)return;}
 breakAt(p.x,p.z,r);if(Z!==zone)return;
 if(p.kind==='fireball'&&ST.asp.kivilcim){for(let k=0;k<ST.asp.kivilcim;k++)spawnProj({kind:'ember',x:p.x,z:p.z,y:.8,ang:R(0,6.28),spd:R(6,9),life:.5,own:'p',s:p.s,r:.2,pierce:0,bounce:0});}}
/* ---------- player skills ---------- */
function aimTarget(range){if(INP.lockE&&!INP.lockE.dead)return{x:INP.lockE.x,z:INP.lockE.z,e:INP.lockE};if(INP.mouse&&INP.mAim){const m=INP.mw;let best=null,bd=1.8;for(const e of Z.enemies){if(e.dead)continue;const d=dist(e.x,e.z,m.x,m.z);if(d<bd){bd=d;best=e;}}return best?{x:best.x,z:best.z,e:best}:{x:m.x,z:m.z};}
 let best=null,bd=range;for(const e of Z.enemies){if(e.dead||!e.rig.root.visible)continue;const d=dist(e.x,e.z,P.x,P.z);if(d<bd&&(d<2.5||losClear(P.x,P.z,e.x,e.z))){bd=d;best=e;}}return best?{x:best.x,z:best.z,e:best}:null;}
function payCost(c){if(c<=0)return true;if(ST.bloodMagic){if(P.hp<=c*1.2+1)return false;P.hp-=c*1.2;return true;}if(P.mp<c)return false;P.mp-=c;return true;}
/* Görsel vurgunun ilk temas/atış salımıyla ortak saati. Hasar kararı ARCH'ta kalır. */
function firstSkillImpact07(s){
 switch(s.sk.a){
  case 'arc': return (s.combo===2?.16:.08)/s.speed;
  case 'line': return .22/s.speed;
  case 'circle': return .12/s.speed;
  case 'cone': return .1;
  case 'proj': return s.sk.anim==='shoot'?.1/s.speed:0;
  default: return 0;
 }
}
// A short, cancellable step, not a dash. Only the player's basic sword
// chain owns this state. No references to an enemy go into the save.
const DUEL279=(()=>{
 let q=null;
 const manual=()=>INP.padAim||INP.mouse&&INP.mAim&&!INP.lockE;
 function sword(){
  const m=P.rig?.wm10;
  return P.cls==='sovalye'&&(m==='sword'||m==='great')&&Z?.kind==='dungeon'&&MODE==='play';
 }
 function valid(e){
  return e&&!e.dead&&!e.ally&&e.pvp==null&&e.rig?.root?.visible!==false&&
   Math.hypot(e.x-P.x,e.z-P.z)<4.25&&losClear(P.x,P.z,e.x,e.z);
 }
 function active(){
  return q&&MODE==='play'&&q.p===P&&q.zone===Z&&q.stamp===P.actStamp&&P.act&&!P.dead&&!(P.roll>0)&&!P.whirl&&
   !P.dashS&&!P.leap&&!P.jump&&!P.riding&&!P.ail?.frozen&&P.eq.weapon===q.weapon;
 }
 return {
  begin(s,t){
   const prev=q;q=null;
   if(!sword()||s.sk!==SKILLS.s_yarma||s.combo==null||P.act==='rollstrike')return;
   let e=t?.e;
   const retain=s.combo>0&&!manual()&&!INP.lockE&&prev?.p===P&&prev.zone===Z&&prev.stamp+1===P.actStamp;
   if(retain&&valid(prev.e)&&Z.enemies.includes(prev.e)&&
      (!e||Math.hypot(prev.e.x-P.x,prev.e.z-P.z)<Math.hypot(e.x-P.x,e.z-P.z)+.7))e=prev.e;
   if(!valid(e)||manual())e=null;
   const i=Math.min(2,s.combo);
   q={p:P,zone:Z,stamp:P.actStamp,weapon:P.eq.weapon,e,i,progress:0,c:P.actContact07,
      reach:i===2?1.28:i===1?.52:.86,side:i===1?-.51:i===2?.19:.22};
   if(e)P.face=Math.atan2(e.x-P.x,e.z-P.z);
  },
  clear(){q=null;},
  owns(){return !!active();},
  tick(dt){
   if(!active()){q=null;return;}
   const e=q.e;
   if(!e)return;
   if(manual()||INP.lockE&&INP.lockE!==e||!valid(e)||P.hurt>0||P.tpCast>0||P.mountCast>0){q.e=null;return;}
   const dx=e.x-P.x,dz=e.z-P.z,d=Math.hypot(dx,dz);
   if(d<.05)return;
   const x=dx/d,z=dz/d,stick=Math.hypot(INP.mv.x,INP.mv.z);
   // Release immediately to the player's retreat, sidestep or dodge.
   if(stick>.18&&(x*INP.mv.x+z*INP.mv.z)<stick*.45){q.e=null;return;}
   const turn=angDiff(Math.atan2(dx,dz),P.face);
   if(Math.abs(turn)>1.35){q.e=null;return;}
   if(P.actT<=q.c+.06)P.face+=clamp(turn,-dt*11,dt*11);
   const u=clamp((P.actT/q.c-.07)/.86,0,1),f=u*u*(3-2*u),df=f-q.progress;
   q.progress=f;
   if(df<=0||SET.nf12||KOR182.reduce.matches)return;
   const gap=Math.max(1.12,(e.r||.3)+.83);
   const forward=Math.min(q.reach*df*(stick>.18?.4:1),Math.max(0,d-gap)),side=q.side*df*(stick>.18?.55:1);
   const mx=x*forward+z*side,mz=z*forward-x*side;
   if(!blocked(P.x+mx,P.z+mz,.3))moveEnt(P,mx,mz,.3);
   else if(forward>0)moveEnt(P,x*forward,z*forward,.3);
  },
  lift(){
   if(!active()||SET.nf12||KOR182.reduce.matches||P.hurt>0)return 0;
   const u=clamp((TEMAS272.phase(P)/q.c-.09)/.89,0,1);
   return 4*u*(1-u)*(q.i===2?.52:q.i===1?.105:.035);
  }
 };
})();
function useSkill(idx){const key=P.load[idx];if(!key||P.dead||P.roll>0||P.ail.frozen>0||Z.kind==='town'||P.leap||P.dashS)return false;if(P.riding){dismount(true);}
 if(P.busy>0||P.whirl||P.pend)return false;const sk=SKILLS[key];if((P.cds[key]||0)>0)return false;
 const s=skillInst(key);if(!payCost(s.cost)){if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor');P.noMana=1.5;}return false;}
 P.busy=s.atk?1/(1.6*s.rate):1/s.rate;/* denge-15 · 3: önce 1,45 */
 if(sk.cd){P.cds[key]=sk.cd*(s.cdM||1)*(1-ST.cdr/100)*(P.buff.kanal?.5:1);P.cdMax[key]=P.cds[key];}
 const t=aimTarget(s.range||12);if(t)P.face=Math.atan2(t.x-P.x,t.z-P.z);
 P.act=sk.anim;P.actSk=sk;P.actStamp=(P.actStamp||0)+1;P.actT=0;P.actDur=Math.max(.3,Math.min(P.busy*1.15,.62));
 P.busy*=mBusy()*uBusy();uCast(s);
 if(idx===0&&sk.a==='proj'){P.pc=(P.comboT>0?((P.pc||0)+1)%3:0);P.comboT=1.1;if(P.pc===2){for(const el of ELS)s.pk[el]*=2.3;s.pierce+=3;s.big=1;P.busy*=1.3;after(.06,()=>{flashFx(P.x+Math.sin(P.face),1.2,P.z+Math.cos(P.face),0xfff0c0,1.6,.18);shake(.25*feel());camPunch(-Math.sin(P.face),-Math.cos(P.face),.12);});}}
 if(idx===0&&P.rollAtkT>0){P.rollAtkT=0;for(const el of ELS)s.pk[el]*=2;P.act='rollstrike';const[fx,fz]=fwd();moveEnt(P,fx*1.4,fz*1.4,.3);smoke(P.x,.1,P.z,5,null,.6,.8);sfx('swing');}
 else if(idx===0&&sk.a==='arc'){P.combo=(P.comboT>0?(P.combo+1)%(hasM('combo4')?4:3):0);P.comboT=1.1;s.combo=P.combo;if(P.combo===1)P.act='combo1';if(P.combo===3){P.act='combo3';P.actDur*=1.35;for(const el of ELS)s.pk[el]*=2.4;s.stun*=2.5;P.busy*=1.5;}if(P.combo===2){P.act='combo2';P.actDur*=1.2;for(const el of ELS)s.pk[el]*=1.8;s.stun*=2;P.busy*=1.35;}}
 const melee=(['arc','line','cone','circle'].includes(sk.a)&&sk.tags.includes('attack'))||(sk.a==='ground'&&s.p.self);
 const fire=()=>{if(melee&&(!TRACE271.will(s)||sk.a==='arc')){const c=parseInt((ELC[sk.el]||'#ffffff').slice(1),16);const sz=(s.p.r||2.4)*2.1*(P.combo===2||P.combo===3?1.35:1);slashFx(P.x,P.z,P.face,c,sz,P.combo===1);if(P.combo>=2)after(.06,()=>slashFx(P.x,P.z,P.face+.4,0xffd080,sz*1.1,true));}ARCH[sk.a](s,t);if(s.echo)after(.4,()=>{if(P.dead)return;const s2=Object.assign({},s,{pk:{}});for(const el of ELS)s2.pk[el]=s.pk[el]*.7;ARCH[sk.a](s2,aimTarget(s.range||12));});};
 const dl=melee?Math.min(.17,P.actDur*.32):['proj','chain'].includes(sk.a)?Math.min(.1,P.actDur*.27):0;
 P.actContact07=dl+firstSkillImpact07(s);P.actContactStamp07=P.actStamp;
 DUEL279.begin(s,t);TEMAS272.begin(s);surface265.accept(s);cue262.begin(s,idx);EPIC266.accept(s,idx);TRACE271.accept(s);TRACE271.focus(s);EFFORT276.accept(s,idx);
 if(dl>0)P.pend={t:dl,fn:fire};else fire();if(P.cls==='arbalet'&&(sk.tags.includes('projectile')||sk.a==='cone'))after(.05,()=>{if(!cue262.released(s))sfx('xb');});netUseSkill(key,t);
 if(idx===0&&s.combo!=null)mOnCombo(s,s.combo);comboCheck(sk,s,t);
 if(sk.gen&&!ST.bloodMagic)P.mp=Math.min(ST.maxMp,P.mp+sk.gen);
 return true;}
const fwd=()=>[Math.sin(P.face),Math.cos(P.face)];
function tpos(t,d){if(t)return[t.x,t.z];const[f1,f2]=fwd();return[P.x+f1*d,P.z+f2*d];}
function hitBreakable(x,z,r){for(const b of Z.brk)if(!b.dead&&dist(b.x,b.z,x,z)<b.r+r){breakProp(b);return true;}return false;}
function breakAt(x,z,r){for(const b of Z.brk)if(!b.dead&&dist(b.x,b.z,x,z)<b.r+r)breakProp(b);}
function chainFrom(x,z,y,s,hit,proc,first){let cur=first||null;if(!cur){let bd=6;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,x,z);if(d<bd){bd=d;cur=e;}}}if(!cur)return;
 const pts=[[x,y,z]],imp=[];let n=s.chains+1;while(cur&&n-->0){hit.add(cur);pts.push([cur.x,1,cur.z]);const hp=cur.hp,land=dealHit(cur,s,1,{noLuck:proc||n<s.chains-1});imp.push(land>0&&cur.hp<hp);sparks(cur.x,1,cur.z,C_LIT,8,3,.35,.08,2);
  let nx=null,bd=5.5;for(const e of Z.enemies){if(e.dead||hit.has(e))continue;const d=dist(e.x,e.z,cur.x,cur.z);if(d<bd){bd=d;nx=e;}}cur=nx;}
 boltFx(pts,0xb8a8ff,null,true,ZINCIR459.play(s,proc,pts,imp));addLight(pts[1][0],1.5,pts[1][2],0xa090ff,2,.12);}
function doRoll(){if(P.dead||P.roll>0||P.rollCd>0||P.ail.frozen>0)return;let dx=INP.mv.x,dz=INP.mv.z;if(Math.hypot(dx,dz)<.1){dx=Math.sin(P.face);dz=Math.cos(P.face);}const l=Math.hypot(dx,dz);
 mOnRoll();uRoll();ilahRoll();P.rdx=dx/l;P.rdz=dz/l;P.roll=.34;P.ifr=.3;P.rollCd=.6;P.busy=0;P.act=null;P.face=Math.atan2(P.rdx,P.rdz);sfx('roll');smoke(P.x,.1,P.z,4,[.12,.1,.08],.5,.8);}

function bossPhase(e,n){e.phT=1.3;cine(1.4);sfx('phase');vRune(e.x,e.z,'magic_02',n===3?0xff2010:0xff7a20,10,1.6,3);banner(e.name,n===2?'FAZ II · öfkeleniyor':'SON FAZ · ölüm dansı');sfx('roar');after(.5,()=>sfx('bgrowl'));shake(.8);hitstop(.12);rumble(1,1,600);
 enemyAct(e,'slam',1.2);flashFx(e.x,1.5,e.z,n===3?0xff2010:0xff7a20,5,.5);for(let i=0;i<4;i++)after(.25+i*.18,()=>ringFx(e.x,e.z,n===3?0xff2010:0xff8030,.5,4+i*2.5,.6));
 after(1.1,()=>{if(e.dead)return;shake(.6);for(const o of [P])if(dist(o.x,o.z,e.x,e.z)<6){const l=dist(o.x,o.z,e.x,e.z)||1;moveEnt(P,(P.x-e.x)/l*2.2,(P.z-e.z)/l*2.2,.3);}impactDecal(TEX.crack,e.x,e.z,7,0xffffff,.9,20);});
 e.spd*=n===2?1.2:1.15;e.dmg*=n===2?1.12:1.18;e.rig.mats.forEach(m=>{if(m.emissive){m.emissive.setHex(n===3?0x5a0800:0x3a1400);}});
 if(n===3)e.rig.root.scale.multiplyScalar(1.08);}
