export function patchTierPatrol8(source){
 const end='})();\n</script>\n<script src="/gameplay-save.mjs" type="module"></script>';
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
  source.split(end).length!==2||!source.includes("const KAT499=")||source.includes("const TIER649="))throw Error('Native world tier patrol anchors changed');
 return source.replace(end,()=>`/* 649 · Solo world tier patrols reuse existing KAT499 idle-walk behavior. */
const TIER649=(()=>{
 const done=new WeakSet(),DELTAS=[[1,0],[-1,0],[0,1],[0,-1]];
 function enable(z){
  const tier=P?.tier||0,p=z?.p499;
  if(z!==Z||NET.on||MODE!=='play'||!P||P.dead||tier<1||!p||z.k499?.on===false||
     z.act!==0||z.floor<3||z.floor>5||z.boss||!realFloor(z)||done.has(z))return 0;
  done.add(z);
  const ignore=new Set([z.rooms[0],z.exitRoom,z.safe268?.r,z.donum268?.r,p.wave?.r,p.risk?.o?.r,p.dark?.o?.r]);
  for(const o of [...p.cages.map(q=>q.o),...p.amb,...p.sleep])if(o?.r)ignore.add(o.r);
  const max=tier===1?1:2,s=z.start;
  let count=0;
  for(const q of p.L){
   const r=q.r;
   if(ignore.has(r)||r.w1k||r.w<5||r.h<5)continue;
   for(const e of z.enemies){
    if(e.dead||e.aggro||e.act||e.boss||e.guard||e.paceGuard07||e.breach||e.ev||e.ally||e.summon||e.rar||
       e.pt499||e.sl499||e.d?.ai!=='melee'||Math.hypot(e.x-s.x,e.z-s.z)<8)continue;
    const margin=.65;
    const inside=(x,y)=>x>r.x+margin&&x<r.x+r.w-margin&&y>r.y+margin&&y<r.y+r.h-margin;
    if(!inside(e.x,e.z))continue;
    const radius=Math.max(.32,Number.isFinite(e.r)?e.r:.32);
    for(const [dx,dy] of DELTAS){
     const x=e.x+dx*2.4,y=e.z+dy*2.4;
     if(!inside(x,y))continue;
     let safe=true;
     for(let i=0;i<=12;i++)if(blocked(e.x+dx*i*.2,e.z+dy*i*.2,radius)){safe=false;break;}
     if(!safe)continue;
     // k=1 chooses b on the very first native idle tick rather than waiting at spawn a.
     e.pt499={a:[e.x,e.z],b:[x,y],k:1};e.patrolTier649=tier;
     count++;break;
    }
    if(count>=max)return count;
   }
  }
  return count;
 }
 ON.add('floor',f=>{if(Number(f)===Z?.floor)enable(Z);},-30,'kademe649');
 return Object.freeze({enable});
})();
`+end);
}
