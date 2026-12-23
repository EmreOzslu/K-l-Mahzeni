/* 580 · Device pairs via the existing opt-in profiler. No animation or graphics changes. */
const MOBPROF580=(()=>{
 const rnd=x=>Number.isFinite(x)?Math.round(x*100)/100:null;
 const wh=(w,h)=>[Math.round(w||0),Math.round(h||0)];
 const target=t=>t&&t.width>0&&t.height>0?wh(t.width,t.height):null;
 let initial=null,interrupted=false;
 function device(){
  const cv=renderer.domElement,gl=renderer.getContext(),rect=cv.getBoundingClientRect(),cfg=gl.getContextAttributes();
  const preset=SET.q||'auto',net=mode132(),mobile=mode430()==='m';
  const post=typeof composer!=='undefined'&&composer?target(composer.renderTarget1):null;
  const sharp=!post&&typeof on138==='function'&&on138()&&typeof KL138!=='undefined'?target(KL138.rt):null;
  return {device:IP153.big?'tablet-touch':ANDROID296?'android':MOBILE?'phone-touch':'desktop',
   hud:mobile?'phone':'wide',viewport:wh(innerWidth,innerHeight),screen:wh(screen.width,screen.height),
   css:wh(rect.width,rect.height),nativeDpr:rnd(devicePixelRatio),rendererDpr:rnd(renderer.getPixelRatio()),
   buffer:wh(gl.drawingBufferWidth,gl.drawingBufferHeight),scene:post||sharp||wh(gl.drawingBufferWidth,gl.drawingBufferHeight),
   pass:post?'composer':sharp?'clarity-target':'direct',msaa:cfg?.antialias??null,
   preset,net,governor:FGOV.lv,targetHz:FGOV.hz||60,androidStep:auto474()?AND474.step:null};
 }
 function cadence(buf,n,hz,sorted){
  const used=Math.min(n,buf.length),limit=1000/(hz||60),values=sorted?sorted.filter(x=>Number.isFinite(x)&&x>0):Array.from(buf.subarray(0,used)).filter(x=>Number.isFinite(x)&&x>0).sort((a,b)=>a-b);
  if(!values.length)return null;
  const p=f=>rnd(values[Math.ceil(values.length*f)-1]);let late=0,over2x=0;for(const x of values){if(x>1.25*limit)late++;if(x>2*limit)over2x++;}
  return {n:values.length,p50:p(.5),p95:p(.95),p99:p(.99),budgetMs:rnd(limit),late,over2x};
 }
 const prevStart=prfStart25,prevShow=prfShow25,prevText=prfText25;
 prfStart25=function(){
  const out=prevStart.apply(this,arguments);
  if(out){interrupted=document.hidden;try{initial=device();}catch(e){initial=null;}}
  return out;
 };
 document.addEventListener('visibilitychange',()=>{if(PRF25.on&&document.hidden)interrupted=true;});
 prfShow25=function(r){
  if(r&&initial&&!r.device580)try{
   r.device580={start:initial,end:device(),cadence:cadence(ROTA260.buf,ROTA260.n,initial.targetHz,rotaSorted260()),interrupted};
   r.device580.targetChanged=initial.targetHz!==r.device580.end.targetHz;
  }catch(e){}
  initial=null;return prevShow.apply(this,arguments);
 };
 prfText25=function(r){
  const old=prevText.apply(this,arguments),a=r?.device580;
  if(!a)return old;
  const z=a.end,b=a.cadence, pair=x=>x.join('×');
  const line='\n'+T16('Cihaz karşılaştırması','Device comparison')+': '+z.device+' / '+z.hud+' · viewport '+pair(z.viewport)+' CSS px · canvas CSS '+pair(z.css)+'\n'+
   'DPR '+z.nativeDpr+' → '+z.rendererDpr+' · '+T16('WebGL tamponu','WebGL buffer')+' '+pair(z.buffer)+' px · '+T16('sahne','scene')+' '+pair(z.scene)+' px ('+z.pass+', MSAA '+(z.msaa??'—')+')\n'+
   T16('Kalite','Quality')+' '+z.preset+' / '+z.net+' · governor '+a.start.governor+'→'+z.governor+' · hedef/target '+a.start.targetHz+'→'+z.targetHz+' Hz'+
   (z.androidStep!==null?' · Android '+a.start.androidStep+'→'+z.androidStep:'')+
   ' · '+T16('başlangıç tamponu','start buffer')+' '+pair(a.start.buffer)+' px\n';
  const timing=b?'p50/p95/p99 '+b.p50+'/'+b.p95+'/'+b.p99+' ms · '+T16('geç','late')+' '+b.late+'/'+b.n+' (>1.25× '+b.budgetMs+' ms) · >2× '+b.over2x+'\n':'';
  return old+line+timing+(a.interrupted||a.targetChanged?T16('Not: ölçüm kesildi veya hedef değişti; cihaz kıyası için tekrarla.','Note: sample interrupted or target changed; repeat for comparison.')+'\n':'');
 };
 return Object.freeze({device,cadence});
})();
