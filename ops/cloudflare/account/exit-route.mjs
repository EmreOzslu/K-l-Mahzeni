/* #55 · Protected game only. Reuse HUD/minimap route without changing progression. */
export function patchExitRoute55(s) {
 const edit=(a,b)=>{if(s.split(a).length!==2)throw Error('Exit route 55 anchor mismatch');s=s.replace(a,()=>b);};
 const start='const EDG={pool:[],tot:0,zid:null};';
 edit(start,start+`
const ASHEXIT55=(()=>{
 const eligible=z=>z===Z&&realFloor(z)&&z.floor>=1&&z.floor<=5&&!z.boss&&!z.mid&&!z.lordArena&&
  !lordStopsDescent46(z)&&!z.prolog10&&!NET.on&&!NET.cosm;
 let memo;
 function manual(){
  const d=MAP114.dest,g=CLK.goal;
  return !!(MAP114.on||d&&g&&CLK.kind==='move'&&g.x===d.x&&g.z===d.z);
 }
 function only(list,accept){
  let found=null;
  for(const o of list){if(!accept(o))continue;if(found)return null;found=o;}
  return found;
 }
 const valid=o=>o&&!o.hidden&&!o.used&&o.g?.visible!==false;
 const live=e=>e.guard&&!e.dead&&!e.hidden&&!e.gone&&!e.ally&&!e.summon&&e.hp>0;
 const fit=(z,x,y)=>Number.isFinite(x+y)&&x>=0&&y>=0&&x<z.W&&y<z.H&&!blocked(x,y,.3);
 function goal(z){
  if(!P||P.dead||manual())return null;
  const exit=z.exitIt;
  if(!exit)return null;
  let target,y,x,phase,name,marker;
  if(!exit.hidden){
   if(!valid(exit))return null;
   target=exit;phase='portal';name=T16('Kat çıkışı','Floor exit');marker='down';
  }else{
   target=only(z.inter,it=>it.kind==='gchest'&&valid(it));
   if(target){phase='chest';name=T16('Bekçi Sandığı','Warden’s Chest');marker='chest';}
   else{
    target=only(z.enemies,live);
    if(!target)return null;
    phase='warden';name=T16('Kat Bekçisi','Floor Warden');marker='sword';
    const arena=z.g557?.e===target?z.arena:null;
    if(arena&&Math.hypot(target.x-arena.x,target.z-arena.z)>arena.r+.5)return null;
   }
  }
  x=target.x;y=target.z;
  if(!fit(z,x,y))return null;
  const now=performance.now();
  const old=memo;
  if(old&&old.z===z&&old.p===P&&old.target===target&&old.phase===phase&&now<old.until&&
   Math.hypot(P.x-old.px,P.z-old.pz)<1.1&&Math.hypot(x-old.x,y-old.y)<.75&&
   (!old.result||walkLine(P.x,P.z,old.result.x,old.result.z)))return old.result;
  let point={x,z:y};
  if(!walkLine(P.x,P.z,x,y)){
   const path=astar(P.x,P.z,x,y);
   point=path?.[0]||null;
   const last=path?.[path.length-1];
   if(!point||last.x!==x||last.z!==y||!walkLine(P.x,P.z,point.x,point.z))point=null;
  }
  const result=point?{x:point.x,z:point.z,phase,target,name,marker,guide96:1,exit55:1}:null;
  memo={z,p:P,target,phase,px:P.x,pz:P.z,x,y,until:now+750,result};
  return result;
 }
 return {eligible,goal,manual};
})();`);
 const old=" if(clr>=.7&&!lordStopsDescent46(Z)){const ex=Z.inter.find(i=>(i.kind==='portal'&&(i.pk==='exit'||i.pk==='bossexit'))||i.kind==='bossdoor');if(ex)put(ex.x,ex.z,'ex','');}";
 edit(old,` const exit55=ASHEXIT55.eligible(Z)?ASHEXIT55.goal(Z):null;
 if(ASHEXIT55.eligible(Z)){if(exit55)put(exit55.x,exit55.z,'ex',exit55.name);}
 else{${old}}
`);
 const nav=" if(lordStopsDescent46(z))return lordNav11(z);";
 edit(nav,nav+"\n if(ASHEXIT55.eligible(z))return ASHEXIT55.goal(z);");
 return s;
}
