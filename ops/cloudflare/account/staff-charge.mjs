export function ashChargeProgress002(start,now,duration=950){
 return Number.isFinite(start)&&Number.isFinite(now)&&duration>0?Math.max(0,Math.min(1,(now-start)/duration)):0;
}
export function patchStaffCharge002(s){
 /* V9-MESALE (999): oyunun kendi şarjı var; dokunuş kibrit, basılı tutuş atış. Eski beta şarjı üstüne binmesin. */
 if(s.includes('const MES999='))return s;
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P002 charge anchor '+a.slice(0,135));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once('const AIM311=(()=>{',ashChargeProgress002+'\nconst AIM311=(()=>{');
 once('holdDelay=115,staffChargeMs=950','holdDelay=115,staffChargeMs=925');
 once(' let staffRelease=null;',' let staffRelease=null,desk002=null;');
 once(" const isStaffCast=k=>P?.cls==='cadi'&&staffKeys.has(k)&&['staff','wand','orb'].includes(P.rig?.wm10);",` const isStaffCast=k=>P?.cls==='cadi'&&staffKeys.has(k)&&['staff','wand','orb'].includes(P.rig?.wm10);
 function clearStaff002(){
  desk002=null;staffRelease=null;
  if(typeof cancelStaff44==='function')cancelStaff44();
 }
 function staffInterrupted002(){
  return !P||P.dead||P.roll>0||P.dashS||P.leap||P.riding||P.ail?.frozen>0||P.ail?.stunned>0||LOADCARD297.paused();
 }
 function desktop002(now=performance.now()){
  const held=INP.keys.Space||(INP.mDown&&INP.forceAtk);
  if(!held||AIMO.grab||AIMO.fire||!locOK()||staffInterrupted002()||P.load[0]!=='c_kivilcim'||!isStaffCast(P.load[0])){
   desk002=null;return null;
  }
  if(!desk002||desk002.p!==P||desk002.zone!==Z)desk002={p:P,zone:Z,since:now};
  return desk002;
 }
 function acceptDesktop002(key,idx){
  if(idx!==0||key!=='c_kivilcim'||AIMO.fire)return;
  const now=performance.now(),q=desktop002(now);if(!q)return;
  const charge=ashChargeProgress002(q.since,now,staffChargeMs);
  staffRelease={p:P,zone:Z,key,stamp:P.actStamp,charge};
  if(charge>=1)q.since=now;
 }`);
 once(`  const q=AIMO.grab;
  if(!q?.staff||!valid(q)||q.cancel||!isStaffCast(q.key)||P.roll>0||P.dashS||P.leap||P.riding||P.ail?.frozen>0)return null;
  return {key:q.key,charge:q.chargeAt==null?0:clamp01((performance.now()-q.chargeAt)/staffChargeMs)};`,
 `  const q=AIMO.grab;
  if(!q){const d=desktop002();return d?{key:'c_kivilcim',charge:ashChargeProgress002(d.since,performance.now(),staffChargeMs)}:null;}
  if(!q.staff||!valid(q)||q.cancel||!isStaffCast(q.key)||staffInterrupted002())return null;
  return {key:q.key,charge:ashChargeProgress002(q.chargeAt,performance.now(),staffChargeMs)};`);
 once("  if(e.type!=='pointerup'||!valid(q)){cancelAll();return;}","  if(e.type!=='pointerup'||!valid(q)){if(q.staff)clearStaff002();cancelAll();return;}");
 once(" for(const evt of ['blur','pagehide','orientationchange','resize'])addEventListener(evt,cancelAll);\n document.addEventListener('visibilitychange',()=>{if(document.hidden)cancelAll();});",
 ` for(const evt of ['blur','pagehide','orientationchange','resize'])addEventListener(evt,()=>{clearStaff002();cancelAll();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){clearStaff002();cancelAll();}});`);
 once(`  if(q){
   if(!valid(q))cancelAll();
   else{if(q.preview)draw(q);repeat(q,performance.now());}
  }
  runTap();`,`  if(q){
   if(!valid(q)||q.staff&&staffInterrupted002()){if(q.staff)clearStaff002();cancelAll();}
   else{if(q.preview)draw(q);repeat(q,performance.now());}
  }else desktop002();
  runTap();`);
 once('return {targeted,tick,staffCast,staffShotStage,cancel:cancelAll};','return {targeted,tick,staffCast,staffShotStage,cancel:cancelAll,acceptDesktop002};');
 once(' P.actContact07=dl+firstSkillImpact07(s);P.actContactStamp07=P.actStamp;',
 ' P.actContact07=dl+firstSkillImpact07(s);P.actContactStamp07=P.actStamp;\n if(deferred44&&key==="c_kivilcim")AIM311.acceptDesktop002(key,idx);');
 once('   startCd44();uCast(s);ashSparkChain.arm(s,idx);fire();comboCheck(sk,s,t);',`   startCd44();uCast(s);
   if(key==='c_kivilcim'&&AIM311.staffShotStage(key)>=1&&!ashSparkChain.scope()){
    for(const el of ELS)s.pk[el]*=1.18;
    s.total*=1.18;
   }
   ashSparkChain.arm(s,idx);fire();comboCheck(sk,s,t);`);
 once('CHG10.on=true;CHG10.i=i;CHG10.t=0;CHG10.c=0;return false;','CHG10.on=true;CHG10.i=i;CHG10.t=0;CHG10.c=0;CHG10.p=P;CHG10.zone=Z;CHG10.key=key;return false;');
 once(" sk.mult=m0*k;sk.p=np;CHG10.fire=true;try{useSkill(i);}finally{sk.mult=m0;sk.p=p0;CHG10.fire=false;}\n if(full){",
 " sk.mult=m0*k;sk.p=np;let used002=false;CHG10.fire=true;try{used002=!!useSkill(i);}finally{sk.mult=m0;sk.p=p0;CHG10.fire=false;}\n if(full&&used002){");
 once('function chgEnd10(){CHG10.on=false;CHG10.i=-1;CHG10.t=0;CHG10.c=0;if(CHG10.orb)CHG10.orb.visible=false;}',
 'function chgEnd10(){CHG10.on=false;CHG10.i=-1;CHG10.t=0;CHG10.c=0;CHG10.p=null;CHG10.zone=null;CHG10.key=null;if(CHG10.orb)CHG10.orb.visible=false;}\nfor(const ev of ["blur","pagehide"])addEventListener(ev,chgEnd10);\ndocument.addEventListener("visibilitychange",()=>{if(document.hidden)chgEnd10();});');
 once("if(!P||P.dead||P.roll>0||panelOpen()||!Z||Z.kind==='town'){chgEnd10();return;}",
 "if(!P||P!==CHG10.p||Z!==CHG10.zone||P.load[CHG10.i]!==CHG10.key||P.dead||P.roll>0||P.ail?.frozen>0||P.ail?.stunned>0||panelOpen()||document.hidden||!Z||Z.kind==='town'||LOADCARD297.paused()){chgEnd10();return;}");
 return s;
}
