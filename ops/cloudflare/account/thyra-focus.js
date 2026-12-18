/* Protected beta: a single first-step cue, never painted through another active UI. */
{
 const beforeThyraFocus=rehTick96;
 const lookForThyraFocus=[
  '#map114.on','#rest457.on','#rcO:not(.hide)','#rcV:not(.hide)',
  '#cmdO','#slotO:not(.hide)','dialog[open]'
 ].join(',');
 function overlapsThyraFocus(){
  for(const element of document.querySelectorAll(lookForThyraFocus)){
   if(element.closest('[hidden],[inert],.hide,[aria-hidden="true"]')||!element.getClientRects().length)continue;
   if(getComputedStyle(element).visibility==='visible')return true;
  }
  return false;
 }
 rehTick96=function(){
  if(P&&MODE==='play'&&!P.reh96&&SET.tut25!==false&&overlapsThyraFocus()){
   // Keep owner, stage, skip and guide preferences intact; normal tick restores the same goal.
   REH96.goal=null;
   rehShow96(false);
   return;
  }
  return beforeThyraFocus.apply(this,arguments);
 };
}
