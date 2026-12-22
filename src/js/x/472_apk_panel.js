/* 472 • Native automatic tips, smaller grave/altar signals, no obsolete floor-resume prompt. */
{
 const native472=typeof IS_APK!=='undefined'&&IS_APK;
 if(native472)document.documentElement.classList.add('native-apk472');
 const originalTip472=tip;
 tip=function(){
  // Suppress before constructing the toast or consuming the saved "seen" flag.
  if(native472||(Z&&Z.kind!=='town'))return;
  return originalTip472.apply(this,arguments);
 };
 let tipZone472=null;
 XTICK.push(()=>{
  if(Z===tipZone472)return;
  tipZone472=Z;
  if(!Z||Z.kind==='town')return;
  const e=document.getElementById('xtip');
  if(e){clearTimeout(e._t);e.remove();}
 });
 res6Offer=function(){};
 const oldResume472=document.getElementById('res6');
 if(oldResume472)oldResume472.remove();

 // These are the projected scenery labels, not chest/loot labels or hit geometry.
 const label472=/^(?:✝\s*)?(?:Mezarın|Meydan Sunağı|Your Grave|Challenge Altar)$/;
 const place472=labelPlace08;
 labelPlace08=function(el,x,y){
  if(el._compact472==null){
   el._compact472=label472.test(el.textContent.trim());
   if(el._compact472)el.style.transformOrigin='50% 100%';
  }
  if(!el._compact472)return place472.apply(this,arguments);
  x=x|0;y=y|0;
  if(el._lx08===x&&el._ly08===y&&el._scaled472)return;
  el._scaled472=true;el._lx08=x;el._ly08=y;
  el.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%) scale(.6)';
 };

 const banner472=banner;
 banner=function(t,s){
  const el=document.getElementById('banner');
  if(el)el.classList.toggle('compact-marker472',t==='Mezarını buldun'||t==='Meydan Okuma'||t==='Meydan Sunağı');
  return banner472.apply(this,arguments);
 };
 const big472=bigMsg;
 bigMsg=function(t,c){
  const r=big472.apply(this,arguments);
  if(t==='SUNAK ÖDÜLÜ')document.querySelector('#cmbfx > b')?.classList.add('compact-marker472');
  return r;
 };
 const ctx472=syncCtx146;
 const markerAction472=/^(?:Mezarın|Meydan Sunağı|Your Grave|Challenge Altar)(?:\s*·|$)/;
 const button472=document.getElementById('ctx');
 syncCtx146=function(){
  const r=ctx472.apply(this,arguments);
  if(button472){
   const compact=KUY146.shown&&markerAction472.test(button472.title);
   if(button472.classList.contains('compact-marker472')!==compact)button472.classList.toggle('compact-marker472',compact);
  }
  return r;
 };
}
