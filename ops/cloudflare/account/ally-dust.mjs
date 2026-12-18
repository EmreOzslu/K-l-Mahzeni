export function patchAllyDust58(s){
 if(!s.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
    s.includes('function ashAllyDust58('))throw Error('Protected party dust anchors changed');
 const changes=[
 ["function elBurst(x,y,z,el,r){","function elBurst(x,y,z,el,r,dustOpacity=1){"],
 ["smoke(x,.1,z,4*r,[.12,.1,.08],.7*r,1);}}","smoke(x,.1,z,4*r,[.12,.1,.08],.7*r,1,dustOpacity,dustOpacity<1);}}"],
 ["elBurst(x,.2,z,s.sk.el,.5);breakAt(x,z,1);","elBurst(x,.2,z,s.sk.el,.5,ashAllyDust58(s));breakAt(x,z,1);"],
 ["smoke=function(x,y,z,n,col,size,life,opacity){const k=vfxLv10()","smoke=function(x,y,z,n,col,size,life,opacity,allyDust58){const k=vfxLv10()"],
 ["life,y<=.22&&opacity===SURFACE_HAZE276?opacity:undefined);};}","life,(y<=.22&&opacity===SURFACE_HAZE276)||allyDust58===true?opacity:undefined);};}"],
 ["const ARCH={",""]
 ];
 changes[5][1]=`/* #58 · Only decorative floor dust from the remote party replay of Ezici Darbe. */
function ashAllyDust58(s){
 if(s?.key!=='s_ezici'||!s.cosm||!NET.cosm||!NET.on||MODE!=='play'||
    Z?.kind!=='dungeon'||Z.pvp||!NET.peers.some(p=>p.open))return 1;
 const from=COSM39?.id,r=from!=null&&NET.remote[from];
 if(!r?.alive||r.dead||from===NET.pid||r.zk!==zoneKey()||r.cls!=='sovalye')return 1;
 const level=fxLv110();
 return level===0?.30:level===1?.45:1;
}
const ARCH={`;
 for(const [a,b] of changes){
  if(s.split(a).length!==2)throw Error('Ally dust anchor missing: '+a);
  s=s.replace(a,()=>b);
 }
 return s;
}
