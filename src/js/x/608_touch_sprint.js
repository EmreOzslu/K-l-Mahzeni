/* 608 · Mobil Takla: kısa dokunma eski kaçış, tutunca joystick ile koşu. */
const SPR608=(()=>{
 const button=$('#sR'), delay=260;
 let held=null,lit=false;
 function paint(on){
  if(on===lit)return;
  lit=on;button?.classList.toggle('sprint608',on);
 }
 function reset(){held=null;paint(false);}
 function hardBlocked(){
  return MODE!=='play'||!P||P.dead||!Z||Z.pvp||document.hidden||PANEL||BOON_OPEN||
    IN27.on||PRO10.on||PRO10.intro||(DLG.on&&!dlgPassive146())||BT77.on;
 }
 function press(e){
  // Non-touch controls keep their exact existing button path.
  if(!document.body.classList.contains('hud-mob')||(e.pointerType!=='touch'&&e.pointerType!=='pen'))return;
  if(Z?.pvp)return; // Arena keeps the old dodge, never sprint.
  if(held||hardBlocked())return false;
  held={id:e.pointerId,p:P,z:Z,at:performance.now()};
  try{button?.setPointerCapture(e.pointerId);}catch(_){}
  return true;
 }
 function end(e){if(held?.id===e.pointerId)reset();}
 function run(spd){
  if(!held)return false;
  if(held.p!==P||held.z!==Z||hardBlocked()||!document.body.classList.contains('hud-mob')){reset();return false;}
  const moving=INP.joy&&!INP.pad&&(INP.mv.x!==0||INP.mv.z!==0);
  const ok=!!(performance.now()-held.at>=delay&&moving&&spd>0&&!P.riding&&
    !(P.roll>0)&&!P.dashS&&!P.leap&&!P.whirl&&!P.pend&&!(P.busy>0)&&!P.act&&
    !(P.ail.stunned>0)&&!(P.ail.frozen>0)&&!(P.rushT>0)&&!INP.hold.some(Boolean)&&
    !(P.mountCast>0)&&!(P.tpCast>0)&&!(P.tpBack>0));
  paint(ok);return ok;
 }
 for(const type of ['pointerup','pointercancel','lostpointercapture'])addEventListener(type,end,true);
 for(const type of ['blur','pagehide','orientationchange'])addEventListener(type,reset,true);
 for(const type of ['touchend','touchcancel'])addEventListener(type,e=>{if(e.touches.length===0)reset();},{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset();});
 const release=resetTransient9;resetTransient9=function(){reset();return release.apply(this,arguments);};
 const open=openPanel;openPanel=function(){reset();return open.apply(this,arguments);};
 const zone=switchZone;switchZone=function(){reset();return zone.apply(this,arguments);};
 if(button){
  const tip=T16('Dokun: Takla · Basılı tut ve yönlendir: Koş','Tap: Dodge · Hold and steer: Sprint');
  button.title=tip;button.setAttribute('aria-label',tip);
 }
 const style=document.createElement('style');
 style.textContent='html body.hud-mob #hud #slots #sR.sprint608 {outline:1px solid #a7e6d7;outline-offset:3px;}';
 document.head.appendChild(style);
 return {press,run};
})();
