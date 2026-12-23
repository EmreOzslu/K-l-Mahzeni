/* Share a short intention window across the existing keyboard and aimed-touch routes. */
export function patchSkillBuffer631(html){
 function edit(old,next){
  if(html.split(old).length!==2)throw Error('Skill buffer anchor: '+old.slice(0,72));
  html=html.replace(old,()=>next);
 }
 edit('const TQ26={i:-1,t:0};',`const TQ26={i:-1,t:0};
function skillScope631(){
 return Z?.kind==='dungeon'&&!Z.pvp&&(P?.cls==='sovalye'||P?.cls==='cadi');
}
function skillValid631(){
 return MODE==='play'&&!PANEL&&!document.hidden&&
  !P.dead&&!IN27.on&&!PRO10.on&&!PRO10.intro&&!BT77.on&&
  !(DLG.on&&!dlgPassive146())&&!LOADCARD297.paused();
}
function skillReady631(key){
 return !P.pend&&!P.leap&&!P.dashS&&!P.whirl&&!(P.roll>0)&&!(P.busy>0)&&
  !(P.ail.frozen>0)&&!(P.ail.stunned>0)&&!((P.cds[key]||0)>0);
}
function skillClear631(){TQ26.i=-1;AIMO.queue=null;}
{const p=openPanel;openPanel=function(){if(skillScope631())skillClear631();return p.apply(this,arguments);};}
{const z=switchZone;switchZone=function(){if(skillScope631())skillClear631();return z.apply(this,arguments);};}
`);
 edit('if(r===false&&busy&&!IBUF.run','if(r===false&&busy&&!skillScope631()&&!IBUF.run');
 edit('if(r===false&&!P.dead&&P.busy>0&&P.busy<=.14','if(r===false&&!P.dead&&!skillScope631()&&P.busy>0&&P.busy<=.14');
 edit(' TQ26.i=i;TQ26.t=performance.now();TQ26.p=P;TQ26.z=Z;TQ26.key=P.load[i];',
      ' if(skillScope631()){if(!skillValid631())return;AIMO.queue=null;}\n TQ26.i=i;TQ26.t=performance.now();TQ26.p=P;TQ26.z=Z;TQ26.key=P.load[i];');
 edit('performance.now()-TQ26.t>450','performance.now()-TQ26.t>(skillScope631()?120:450)');
 edit("if(PANEL||Z.kind==='town'){TQ26.i=-1;return;}const i=TQ26.i;try{if(useSkill(i))TQ26.i=-1;}catch(e){TQ26.i=-1;}",
      "if(PANEL||Z.kind==='town'||(skillScope631()&&!skillValid631())){TQ26.i=-1;return;}const i=TQ26.i;try{if(skillScope631()){if(!skillReady631(TQ26.key))return;TQ26.i=-1;}if(useSkill(i))TQ26.i=-1;}catch(e){TQ26.i=-1;}");
 // 954 (60_final): tek dokunuş kuyruğu clearQueue ile boşalır; bekleme çerçevesi pencere bitince her durumda kalkar.
 edit('clearQueue();\n  const r=b.getBoundingClientRect()', 'clearQueue();if(skillScope631())TQ26.i=-1;\n  const r=b.getBoundingClientRect()');
 edit("roll:P.roll||0,until:performance.now()+ttl};\n   q.b.classList.add('aimWait954');runTap();",
      "roll:P.roll||0,until:performance.now()+(skillScope631()?120:ttl)};\n   q.b.classList.add('aimWait954');setTimeout(()=>q.b.classList.remove('aimWait954'),ttl);runTap();");
 edit('if(!ready(q))return;\n  clearQueue();cast(q,q.aim);',
      'if(skillScope631()&&!skillValid631()){clearQueue();return;}\n  if(!ready(q)||(skillScope631()&&!skillReady631(q.key)))return;\n  clearQueue();cast(q,q.aim);');
 return html;
}
