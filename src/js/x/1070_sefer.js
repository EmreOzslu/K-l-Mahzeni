/* D1 · One tutor, real contacts, optional practice. No simulated input or progress. */
const SEFER1070=(()=>{
 const tr=T16,prior=rehTick96,box=rehBox96;
 const S={owner:null,zone:null,roll:false,skill:false,at:0,lesson:''};
 const active=()=>P&&!P.dead&&SET.tut25!==false&&!P.reh96&&!NET.on&&MODE==='play'&&Z?.kind==='dungeon'&&Z.floor===2&&realFloor(Z);
 function reset(){
  if(S.owner!==P){S.owner=P;S.roll=S.skill=false;}
  if(S.zone!==Z){S.zone=Z;S.at=0;S.lesson='';}
 }
 if(!acik710(1070))return {S};
 ON.add('roll',()=>{if(active()){reset();S.roll=true;REH96.next=0}},-80,'sefer1070');
 ON.add('skill',slot=>{if(active()&&slot>0){reset();S.skill=true;REH96.next=0}},-80,'sefer1070');
 const names={
  walk:['Kuyuya yürü','Walk to the well'],well:['Kuyuya gir','Enter the well'],
  attack:['İlk vuruş','Land a hit'],guard:['Bekçiyi yen','Defeat the guardian'],
  chest:['Sandığı aç','Open the chest'],portal:['Alt kata in','Descend']
 };
 rehBox96=function(key,label,line,control,action,fn){
  const type=key.split(':')[0],name=names[type];
  if(name&&P&&!P.reh96&&SET.tut25!==false){
   label=tr(...name);
   if(control==='s0')line=tr('Vurmak için basılı tut.','Hold to attack.');
   if(control==='ctx'&&!key.endsWith(':true:true'))line=tr('İşaretli tuşa dokun.','Tap the marked button.');
   if(type==='walk'&&tch131()&&dev131()==='ptr')line=tr('Çubuğu oka doğru sürükle.','Drag the stick toward the arrow.');
  }
  const r=box.call(this,key,label,line,control,action,fn);
  if(REH96.el)REH96.el.dataset.lesson1070=type==='practice'?'2':name?'1':'';
  return r;
 };
 function prompt(id,title,text,button,obj){
  if(S.lesson!==id){S.lesson=id;S.at=performance.now();}
  rehGoal96(obj,title,1.6);
  if(performance.now()-S.at>=12000){rehShow96(false);return;}
  rehBox96('practice:'+id,title,text,button);
 }
 function guide(){
  reset();
  if(!active())return prior.apply(this,arguments);
  if(REH96.owner!==P){rehClear96();REH96.owner=P;REH96.voiced.clear();REH96.tour=-1;}
  if(PANEL||BOON_OPEN||document.hidden||DLG.on||MAP114.on||document.querySelector('.modal')||document.getElementById('kmWellLoad297')?.hidden===false||document.getElementById('w4intro')?.classList.contains('on')){
   rehShow96(false);return;
  }
  REH96.on=true;
  const pad=dev131()==='pad',touch=!pad&&tch131();
  const near=nearestInter(),door=Z.exitIt,chest=Z.inter.find(o=>o.kind==='gchest'&&!o.hidden&&!o.used);
  const dst=door&&!door.hidden&&!door.used?door:chest;
  if(dst){
   const close=near===dst,confirm=close&&CONFP?.it===dst&&performance.now()-CONFP.t<2800;
   const label=dst===door?tr('3. kata in','Descend to Floor 3'):tr('Sandığı aç','Open the chest');
   return prompt((dst===door?'door':'chest')+close+confirm,label,!close?tr('Oku izle.','Follow the arrow.'):confirm?tr('Bir kez daha bas.','Press again.'):pad?'A / ×':touch?tr('Dokun.','Tap.'):'F',close?'ctx':null,dst);
  }
  const danger=Z.tele.some(o=>YON965.valid(o,P));
  if(danger&&!S.roll&&!P.rollCd)return prompt('roll',tr('Çizgiyi aş','Dodge clear'),pad?'B / ○':touch?tr('Kaçışa dokun.','Tap dodge.'):'Shift','sR',null);
  const slot=P.load.findIndex((k,i)=>i>0&&i<5&&k&&SKILLS[k]&&!P.cds[k]&&P.mp>=SKILLS[k].cost*ST.costMul);
  const enemy=Z.enemies.find(e=>rehLive96(e)&&e.aggro&&Math.hypot(P.x-e.x,P.z-e.z)<7);
  if(!danger&&!S.skill&&slot>0&&enemy&&!(S.lesson==='skill'&&performance.now()-S.at>6000)){
   return prompt('skill',tr('Becerini dene','Try a skill'),pad?['','X / □','Y / △','RB / R1','RT / R2'][slot]:touch?tr('İşaretli tuşa dokun.','Tap the marked button.'):String(slot),'s'+slot,null);
  }
  const guard=Z.enemies.find(e=>e.guard&&rehLive96(e));
  if(!enemy&&!danger&&guard)return prompt('guard',tr('Kat Bekçisi','Floor Guardian'),tr('Oku izle.','Follow the arrow.'),null,guard);
  rehGoal96(null);rehShow96(false);
 }
 rehTick96=guide;
 return {S,guide,active};
})();
