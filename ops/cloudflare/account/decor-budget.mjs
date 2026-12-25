export function patchDecorationBudget39(source){
 const end='})();\n</script>\n<script src="/gameplay-save.mjs" type="module"></script>';
 const unique=s=>source.split(s).length===2;
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');")||
    !unique(end)||!unique("function decal13(k,x,z,sc,life,o)")||!unique("FX13.dec.push({d,t:life||22,op,spin:o.spin||0})")||
    source.includes('const DECO657='))throw Error('Native decorative blood budget anchors changed');
 return source.replace(end,()=>`/* 657 · Under local mobile Auto pressure retain recent/near combat art.
   Only old ordinary blood stains may lose a draw; all masks are reversible. */
const DECO657=(()=>{
 const blood=new WeakMap(),suppressed=new WeakSet();
 const last=decal13;
 let elapsed=0,masked=false,pressure=false;
 decal13=function(k){
  const list=FX13.dec,previous=list[list.length-1],out=last.apply(this,arguments);
  if(k==='blood'){
   const q=list[list.length-1];
   if(q&&q!==previous)blood.set(q,q.t);
  }
  return out;
 };
 function refresh(){
  const list=FX13.dec;
  const eligible=!!(P&&!P.dead&&Z?.kind==='dungeon'&&MODE==='play'&&(!SET.q||SET.q==='auto')&&
   document.body.classList.contains('hud-mob')&&FGOV.lv>=2);
  const active=pressure=eligible&&FGOV.ema*Math.min(60,FGOV.hz||60)/60>(pressure?17.8:20);
  if(!active&&!masked)return;
  let keep=12,next=false;
  for(let i=list.length-1;i>=0;i--){
   const q=list[i],birth=blood.get(q);
   if(birth===undefined)continue;
   const d=q.d,was=suppressed.has(d);
   let hide=false;
   if(active&&d.userData.z13===Z&&(was||d.visible)&&birth-q.t>=1.5){
    const x=d.position.x-P.x,z=d.position.z-P.z;
    if(x*x+z*z>(was?23.04:28.09)&&keep--<=0)hide=true;
   }
   if(hide){
    if(!was){suppressed.add(d);d.visible=false;}
    next=true;
   }else if(was){
    suppressed.delete(d);
    d.visible=true;
   }
  }
  masked=next;
 }
 XTICK.push(dt=>{
  elapsed+=dt;
  if(elapsed<.18)return;
  elapsed=0;refresh();
 });
 return Object.freeze({refresh});
})();
`+end);
}
