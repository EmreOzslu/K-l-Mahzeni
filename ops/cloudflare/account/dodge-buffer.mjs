/* Protected Ashbelow build: one short, contextual dodge intention. */
export function patchDodgeBuffer(html){
 function edit(before,after){
  if(html.split(before).length!==2)throw Error('Dodge buffer anchor: '+before.slice(0,76));
  html=html.replace(before,()=>after);
 }
 edit("{const _dr=doRoll;doRoll=function(){if(!P.dead&&P.rollCd>0&&P.rollCd<=.14){INB10.roll=performance.now();INB10.sk=-1;return;}return _dr.apply(this,arguments);};}",`const dodgeIntent631={value:null};
function dodgeClear631(){dodgeIntent631.value=null;}
function dodgeAllowed631(){
 return MODE==='play'&&P&&!P.dead&&Z&&Z.kind==='dungeon'&&!Z.pvp&&
  (P.cls==='sovalye'||P.cls==='cadi')&&!PANEL&&!document.hidden&&
  !(DLG.on&&!dlgPassive146())&&!IN27.on&&!PRO10.on&&!PRO10.intro&&!BT77.on&&
  !LOADCARD297.paused()&&!(P.ail.frozen>0)&&!(P.ail.stunned>0)&&!P.leap&&!P.dashS;
}
function dodgeDelay631(){
 const charge=RCH2>0?0:Math.max(0,RCHT2||0);
 return Math.max(charge,P.roll||0);
}
{const _dr=doRoll;doRoll=function(){
 if(!P||!Z||Z.kind!=='dungeon'||Z.pvp||(P.cls!=='sovalye'&&P.cls!=='cadi')){
  if(P&&!P.dead&&P.rollCd>0&&P.rollCd<=.14){INB10.roll=performance.now();INB10.sk=-1;return;}
  return _dr.apply(this,arguments);
 }
 if(!dodgeAllowed631()){dodgeClear631();return;}
 const delay=dodgeDelay631();
 if(delay>0){
  if(delay<=.12){
   dodgeIntent631.value={p:P,z:Z,until:performance.now()+120};
   INB10.sk=-1;IBUF.i=-1;
   if(typeof skillClear631==='function')skillClear631();else{TQ26.i=-1;AIMO.queue?.b?.classList.remove('aimWait954');AIMO.queue=null;}
  }else dodgeClear631();
  return;
 }
 dodgeClear631();
 return _dr.apply(this,arguments);
};}
function dodgeTick631(now){
 const i=dodgeIntent631.value;if(!i)return false;
 if(i.p!==P||i.z!==Z||now>i.until||!dodgeAllowed631()){dodgeClear631();return false;}
 if(dodgeDelay631()>0)return false;
 dodgeClear631();doRoll();return P.roll>0;
}
for(const evt of ['blur','pagehide','orientationchange'])addEventListener(evt,dodgeClear631);
document.addEventListener('visibilitychange',()=>{if(document.hidden)dodgeClear631();});
{const zone=switchZone;switchZone=function(){dodgeClear631();return zone.apply(this,arguments);};}
{const panel=openPanel;openPanel=function(){dodgeClear631();return panel.apply(this,arguments);};}
`);
 edit("XTICK.push(()=>{const now=performance.now();if(INB10.roll){if(now-INB10.roll>180)INB10.roll=0;else if(P.rollCd<=0){INB10.roll=0;doRoll();return;}}","XTICK.push(()=>{const now=performance.now();if(dodgeTick631(now))return;if(INB10.roll){if(now-INB10.roll>180)INB10.roll=0;else if(P.rollCd<=0){INB10.roll=0;doRoll();return;}}");
 return html;
}
