/* 338 · Same logical size, exact DPR/drawing buffer and viewport => raw
   canvas already configured. Keep CSS writes, real changes, XR and restores. */
const FRAME338=(()=>{
 const sz=new THREE.Vector2(),vp=new THREE.Vector4(),cv=renderer.domElement;
 let rebuild=false;const stats={sizeSkipped:0,ratioSkipped:0,ms:[],prev:null};
 const ratio=renderer.setPixelRatio,size=renderer.setSize;
 const screen=r=>r===renderer&&!r.xr?.isPresenting&&r.getRenderTarget()===null;
 function intact(r,w,h){
  if(rebuild||!screen(r)||!(w>0&&h>0))return false;
  r.getSize(sz);if(w!==sz.x||h!==sz.y)return false;
  const d=r.getPixelRatio();
  if(cv.width!==Math.floor(w*d)||cv.height!==Math.floor(h*d))return false;
  r.getViewport(vp);
  return vp.x===0&&vp.y===0&&vp.z===w&&vp.w===h;
 }
 renderer.setSize=function(w,h,style){
  if(intact(this,w,h)&&(style===false||(cv.style.width===w+'px'&&cv.style.height===h+'px'))){
   stats.sizeSkipped++;return;
  }
  const out=size.apply(this,arguments);
  if(this===renderer&&w>0&&h>0&&(!this.getContext().isContextLost()))rebuild=false;
  return out;
 };
 renderer.setPixelRatio=function(v){
  if(screen(this)&&!rebuild&&v===this.getPixelRatio()){
   this.getSize(sz);if(intact(this,sz.x,sz.y)){stats.ratioSkipped++;return;}
  }
  return ratio.apply(this,arguments);
 };
 cv.addEventListener('webglcontextlost',()=>{rebuild=true;});
 cv.addEventListener('webglcontextrestored',()=>{rebuild=true;});
 function summary(values){
  if(!values.length)return null;
  const a=values.slice().sort((x,y)=>x-y),n=a.length,tail=Math.max(1,Math.ceil(n*.01));
  let slow=0,long=0;
  for(let i=0;i<n;i++){if(i>=n-tail)slow+=a[i];if(a[i]>1000/30)long++;}
  return {n,p95:a[Math.ceil(.95*n)-1],low:1000/(slow/tail),long};
 }
 return {stats,summary};
})();
{
 const start=prfStart25,frame=prfFrame25,format=prfText25,S=FRAME338.stats;
 prfStart25=function(){
  const r=start.apply(this,arguments);
  if(r){S.ms.length=0;S.prev=null;}
  return r;
 };
 prfFrame25=function(){
  if(PRF25.on){
   const now=performance.now();
   if(S.prev!==null&&now>S.prev&&S.ms.length<4096)S.ms.push(now-S.prev);
   S.prev=now;
  }
  return frame.apply(this,arguments);
 };
 prfText25=function(r){
  const o=format.apply(this,arguments),x=FRAME338.summary(S.ms);
  if(!x)return o;
  return o+'\nKare süresi p95: '+x.p95.toFixed(1)+' ms · en yavaş %1: '+x.low.toFixed(1)+' FPS · >33,3 ms: '+x.long+'/'+x.n+'\n';
 };
}
