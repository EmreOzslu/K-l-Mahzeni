export function patchResizeBudget(s){
 const once=(a,b)=>{if(s.split(a).length!==2)throw Error('Unexpected native renderer sizing path');s=s.replace(a,b);};
 once("const VP03={w:innerWidth,h:innerHeight};","const VP03={w:innerWidth,h:innerHeight};\nlet ashApplyPairedResize=null;");
 once("const size=renderer.getSize(FG_SIZE69);if(renderer.getPixelRatio()!==pr)renderer.setPixelRatio(pr);if(size.x!==w||size.y!==h)renderer.setSize(w,h,false);if(composer)",
 `const size=renderer.getSize(FG_SIZE69),ratioChanged=renderer.getPixelRatio()!==pr,sizeChanged=size.x!==w||size.y!==h;
  if(!(ratioChanged&&sizeChanged&&ashApplyPairedResize?.(w,h,pr))){
   if(ratioChanged)renderer.setPixelRatio(pr);if(sizeChanged)renderer.setSize(w,h,false);
  }
  if(composer)`);
 once(" const screen=r=>r===renderer&&!r.xr?.isPresenting&&r.getRenderTarget()===null;\n function intact",
 ` const screen=r=>r===renderer&&!r.xr?.isPresenting&&r.getRenderTarget()===null;
 // Three r147's setPixelRatio also resizes the backing buffer. When both
 // values change, set them together, using this path's context guards.
 ashApplyPairedResize=(w,h,pr)=>{
  if(rebuild||!screen(renderer)||!(w>0&&h>0&&pr>0)||renderer.getContext().isContextLost()||
   typeof renderer.setDrawingBufferSize!=='function')return false;
  renderer.setDrawingBufferSize(w,h,pr);
  return true;
 };
 function intact`);
 return s;
}
