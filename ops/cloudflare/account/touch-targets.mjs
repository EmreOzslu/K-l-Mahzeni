// Web touch placement respects invisible pointer hits as well as the drawn buttons.
export function patchTouchTargets(html){
 const matches=[...html.matchAll(/function placeCtx146\(\)\{[\s\S]*?(?=function syncCtx146\(\))/g)];
 if(matches.length!==1)throw new Error('Touch placement hook changed: '+matches.length);
 const {0: original,index}=matches[0];
 let next=original;
 for(const [before,after] of [[" const rects=[];\n for(let i=0;i<KUY146.obs.length;i++){"," const rects=[];\n if(mob){const social=visRect146('kmBrorestToggle',W,H);if(social)rects.push(social);}\n for(let i=0;i<KUY146.obs.length;i++){"],["   if(rects.some(r=>x+sz+6>r.left&&x-6<r.right&&y+sz+6>r.top&&y-6<r.bottom))continue;","   // Include up to 7px of neighboring touch halo and 4px of interaction halo.\n   if(rects.some(r=>x+sz+11>r.left&&x-11<r.right&&y+sz+11>r.top&&y-11<r.bottom))continue;"]]){
  if(next.split(before).length!==2)throw new Error('Touch target geometry changed');
  next=next.replace(before,()=>after);
 }
 return html.slice(0,index)+next+html.slice(index+original.length);
}
