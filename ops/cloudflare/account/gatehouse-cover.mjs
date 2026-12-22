/* Protected solo pilot: the existing shield knight can provide directional
 * projectile cover for one existing archer in the Collapsed Gatehouse. */
export function patchGatehouseCover(s){
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Gatehouse cover anchor mismatch');s=s.replace(a,()=>b);};
 const spawn="for(const[t,x,y,rar,aff]of F.mobs){const p=cellAt(z,Math.floor(x),Math.floor(y))===0?{x,z:y}:freeSpot(z,x,y);spawnEnemy(z,t,p.x,p.z,rar||0,aff?{aff}:{});}";
 edit(spawn,`for(const[t,x,y,rar,aff]of F.mobs){
  const moved=ashGatehouse.place(z,t,x,y);
  const p=moved||(cellAt(z,Math.floor(x),Math.floor(y))===0?{x,z:y}:freeSpot(z,x,y));
  const actor=spawnEnemy(z,t,p.x,p.z,rar||0,aff?{aff}:{});
  ashGatehouse.register(z,t,x,y,actor,!!moved);
 }`);
 const nativeElite="function eliteTick(e,dt,d){if(!e.aff.length)return;const t=e.tm;";
 edit(nativeElite,nativeElite+"ashGatehouse.prime(e,dt);");
 const launch="o.tr=0;scene.add(o.m);SPELL282.trail(o);PROJ.push(o);return o;";
 edit(launch,launch.replace("o.tr=0;","o.tr=0;ashGatehouse.launch(o);"));
 const plane="if(p.own==='p'){if(p.light)DL.length<4&&0;";
 edit(plane,plane+"if(ashGatehouse.block(p,dt)){killProj(i);continue;}");
 const anchor="function spawn557(z){";
 const impl=`
const ashGatehouse=(()=>{
 const pairs=new WeakMap(),origins=new WeakMap();let mark=null;
 const room=(x,z)=>x>=25&&x<45&&z>=39&&z<54;
 const scope=z=>SET.gatehouseCover634!==false&&!NET.on&&!NET.cosm&&
  z?.kind==='dungeon'&&z.act===0&&z.floor===1&&z.hand557===1&&!z.prolog10&&!z.boss&&realFloor(z);
 const alive=e=>e&&!e.dead&&e.hp>0&&!e.gone&&!e.hidden&&e.rig?.root?.visible!==false;
 function place(z,t,x,y){
  if(!scope(z)||t!=='archer'||x!==43.5||y!==45.5)return null;
  // Existing roster and seed are unchanged; move only the authored spawn before combat.
  const px=36.2,pz=42.8;
  for(const [dx,dz] of [[0,0],[.42,0],[-.42,0],[0,.42],[0,-.42]])
   if(cellAt(z,Math.floor(px+dx),Math.floor(pz+dz))!==0)return null;
  return {x:px,z:pz};
 }
 function register(z,t,x,y,e,moved){
  if(!e||!scope(z))return;
  const guard=t==='knight'&&x===35&&y===46.5&&e.aff?.includes('kalkan');
  if(!guard&&!moved)return;
  let q=pairs.get(z);if(!q){q={};pairs.set(z,q);}
  if(guard)q.g=e;else q.a=e;
 }
 function linked(q){
  const g=q?.g,a=q?.a;
  if(!alive(g)||!alive(a)||!g.aggro||!a.aggro||!room(g.x,g.z)||!room(a.x,a.z))return false;
  const x=g.x-a.x,z=g.z-a.z;
  return x*x+z*z<=4.75*4.75&&losClear(g.x,g.z,a.x,a.z);
 }
 function between(q,x,z,margin){
  const a=q.a,g=q.g,ax=a.x-x,az=a.z-z,gx=g.x-x,gz=g.z-z,s=ax*ax+az*az;
  if(s<.1||s>14*14)return false;
  const t=(gx*ax+gz*az)/s;
  if(t<=.05||t>=.95)return false;
  const u=gx-ax*t,v=gz-az*t,d=(g.r||.35)+margin;
  return u*u+v*v<=d*d&&losClear(x,z,g.x,g.z);
 }
 function prime(e,dt){
  const q=pairs.get(Z);
  if(q?.g!==e||q.primed||!(dt>0)||!P||P.dead||MODE!=='play'||!scope(Z)||
     !room(P.x,P.z)||!linked(q)||!between(q,P.x,P.z,.80))return;
  // Start the existing affix once on a clear approach. Native duration, audio and cooldown own everything thereafter.
  q.primed=true;if(!(e.shieldT>0))e.tm.kal=Math.min(e.tm.kal||dt*.65,dt*.65);
 }
 function usable(p){
  return p?.own==='p'&&p.s?.key&&p.s.sk?.a==='proj'&&!p.s.call&&!p.s.cosm&&
   !p.expl&&!(p.pierce>0)&&!(p.bounce>0)&&p.kind!=='ember';
 }
 function launch(p){
  if(usable(p)&&P&&!P.dead&&MODE==='play'&&scope(Z)&&pairs.get(Z)?.a)
   origins.set(p,{player:P,z:Z,x:p.x,z0:p.z});
 }
 function shield(q,x,z){
  return q?.g?.ashEliteShield===true&&q.g.shieldT>0&&!q.g.ail?.frozen&&!q.g.ail?.stunned&&
   linked(q)&&between(q,x,z,.83);
 }
 function block(p,dt){
  const o=origins.get(p);if(!o||o.z!==Z||o.player!==P||P.dead||MODE!=='play'||!usable(p))return false;
  const q=pairs.get(Z),g=q?.g,a=q?.a;
  if(!g||!a||!(g.shieldT>0)||Math.abs(g.x-p.x)>2||Math.abs(g.z-p.z)>2||p.hit.has(a))return false;
  const vx=p.vx,vz=p.vz,v=vx*vx+vz*vz;
  if(!(v>0)||!(dt>0))return false;
  const dtSince=((p.x-g.x)*vx+(p.z-g.z)*vz)/v;
  if(dtSince<0||dtSince>dt)return false; // Sweep the actual projectile through the live shield plane.
  const cx=p.x-vx*dtSince,cz=p.z-vz*dtSince,w=(g.r||.35)+.83;
  if((cx-g.x)**2+(cz-g.z)**2>w*w)return false;
  const future=((a.x-p.x)*vx+(a.z-p.z)*vz)/v,r=(a.r||.32)+p.r;
  if(future<=0||future>p.life||(p.x+future*vx-a.x)**2+(p.z+future*vz-a.z)**2>r*r||
    !scope(Z)||!room(P.x,P.z)||!shield(q,o.x,o.z0))return false;
  origins.delete(p);
  const hit={fx:o.x,fz:o.z0,kb:3,cue262:true,arrow281:p.kind,gatehouseCover634:true};
  // Reuse native shield feedback. No player/enemy damage is synthesized or redirected.
  if(!surface265.blocked(g,p.s,hit,FOLEY281.block(p.s,hit)))
   sparks(g.x,1,g.z,[[.97,.84,.55]],LOW?3:4,2,.24,.078);
  return true;
 }
 function draw(q){
  if(!mark){
   const c=document.createElement('canvas');c.width=c.height=32;const ctx=c.getContext('2d');
   if(!ctx)return;
   ctx.beginPath();ctx.moveTo(16,3);ctx.lineTo(26,7);ctx.lineTo(24,19);ctx.lineTo(16,28);ctx.lineTo(8,19);ctx.lineTo(6,7);ctx.closePath();
   ctx.fillStyle='#2c221aed';ctx.fill();ctx.strokeStyle='#d8b77f';ctx.lineWidth=2;ctx.stroke();
   ctx.beginPath();ctx.moveTo(11,12);ctx.lineTo(16,16);ctx.lineTo(21,12);ctx.stroke();
   const t=new THREE.CanvasTexture(c);
   mark=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,opacity:.84,depthTest:true,depthWrite:false}));
   mark.name='Gatehouse cover · archer';mark.position.set(.36,1.40,0);mark.scale.setScalar(.27);
  }
  if(mark.parent!==q.a.rig.root)q.a.rig.root.add(mark);
  mark.visible=true;
 }
 function paint(){
  const q=pairs.get(Z);
  if(!q||!P||P.dead||MODE!=='play'||PANEL||!scope(Z)||!room(P.x,P.z)||
    !shield(q,P.x,P.z)){if(mark){mark.visible=false;mark.parent?.remove(mark);}return;}
  draw(q);
 }
 XTICK.push(paint);
 return {place,register,prime,launch,block,paint};
})();
`;
 edit(anchor,impl+'\n'+anchor);
 return s;
}
