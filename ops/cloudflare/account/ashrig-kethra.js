/* AshRig · Kethra balyozu: mevcut slam'in yalnızca temas SONRASI bilek ve baş toparlanışı. */
{
 const tellC=new WeakMap(),restoreC=new WeakMap();
 const teleBeforeC=tele,applyBeforeC=BOSSPREP285.apply,undoBeforeC=BOSSPREP285.undo;
 function revertC(r){
  const q=r&&restoreC.get(r);if(!q?.active)return;
  q.active=false;r.handR.quaternion.copy(q.hand);r.head.quaternion.copy(q.head);
 }
 function krC(r,e){
  if(!r||r.bestiary635!=='smith'||!r.handR||!r.head||r.gm||!r.root.visible||r.off5||r.lodC5||r.lod99||
      (typeof LOW!=='undefined'&&LOW)||(typeof SET!=='undefined'&&(SET.ashKethraRig===false||SET.nf12||SET.motion180===false))||
      (typeof KOR182!=='undefined'&&KOR182.reduce?.matches)||e.dead||e.ail?.frozen>0||e.ail?.stunned>0||e.stun>0||
      (typeof TEMAS272!=='undefined'&&TEMAS272.held(e)))return;
  const cue=tellC.get(e);
  if(!cue||cue.zone!==Z||!(cue.marker?.t>=cue.impact)||cue.stamp!==e.actStamp||e.act!=='slam')return;
  const age=e.actT-cue.impact, span=Math.min(.19,e.actDur-cue.impact);
  if(!(span>.08&&age>0&&age<span))return;
  const u=age/span, w=16*u*u*(1-u)*(1-u); // Sıfır başlangıç/bitiş eğimi; önce darbeyi gizlemez.
  let q=restoreC.get(r);
  if(!q){q={hand:new THREE.Quaternion(),head:new THREE.Quaternion(),active:false};restoreC.set(r,q);}
  q.hand.copy(r.handR.quaternion);q.head.copy(r.head.quaternion);q.active=true;
  // Balyoz handR grubunun parçası: eklemde esner, metal şekli ve kabza birlikte kalır.
  r.handR.rotation.x-=w*.20;r.handR.rotation.z+=w*.10;
  r.head.rotation.x+=w*.065;r.head.rotation.z-=w*.036;
 }
 tele=function(o){
  const result=teleBeforeC.apply(this,arguments),e=o?.src;
  if(e?.boss&&e.rig?.bestiary635==='smith'&&e.act==='slam'&&o.own==='e'&&o.shape==='circle'&&
     o.x===e.x&&o.z===e.z&&o.delay>=.65&&o.delay<e.actDur){
   tellC.set(e,{stamp:e.actStamp,impact:o.delay,marker:result,zone:Z});
  }
  return result;
 };
 BOSSPREP285.undo=function(r){revertC(r);return undoBeforeC.apply(this,arguments);};
 BOSSPREP285.apply=function(e,r){
  revertC(r);const result=applyBeforeC.apply(this,arguments);krC(r,e);return result;
 };
}
